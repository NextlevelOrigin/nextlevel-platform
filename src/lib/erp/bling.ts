import type { FetchLike } from "@/lib/payments/mercadopago";
import { timeoutSignal } from "@/lib/http-timeout";
import { dataBR, ErpError, reais, type ErpCliente, type SaldoErp } from "./tipos";

/**
 * Bling v3 (OAuth2) — emissão de NF-e para pedidos de e-commerce.
 * Documentação: https://developer.bling.com.br/referencia/
 * Limites: 3 req/s, 120.000 req/dia por conta; excesso retorna 429.
 * Credencial guardada: { accessToken, refreshToken, expiresAt, clientId } em JSON, criptografada.
 */
export const BLING_BASE = process.env.ERP_BLING_BASE ?? "https://www.bling.com.br/api/v3";

export type CredencialBling = {
  accessToken: string;
  refreshToken: string;
  expiresAt: number; // epoch ms
  clientId: string;
};

export function lerCredencialBling(s: string): CredencialBling | null {
  try {
    const c = JSON.parse(s) as Partial<CredencialBling>;
    return c.accessToken?.trim() && c.refreshToken?.trim() && c.clientId?.trim() && typeof c.expiresAt === "number"
      ? { accessToken: c.accessToken.trim(), refreshToken: c.refreshToken.trim(), expiresAt: c.expiresAt, clientId: c.clientId.trim() }
      : null;
  } catch {
    return null;
  }
}

async function renovarToken(credencial: CredencialBling, clientSecret: string, fetchImpl: FetchLike): Promise<CredencialBling> {
  if (!clientSecret) throw new ErpError("BLING_CLIENT_SECRET não configurado no servidor.", true);

  const params = new URLSearchParams({
    grant_type: "refresh_token",
    refresh_token: credencial.refreshToken,
    client_id: credencial.clientId,
    client_secret: clientSecret,
  });

  let res: Response;
  try {
    res = await fetchImpl("https://www.bling.com.br/oauth/token", {
      method: "POST",
      signal: timeoutSignal(),
      headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
      body: params.toString(),
    });
  } catch {
    throw new ErpError("Não foi possível renovar o token do Bling. Tentaremos de novo.");
  }

  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new ErpError(`Bling OAuth: falha ao renovar token (${res.status}) ${txt}`, res.status === 400 || res.status === 401);
  }

  const data = (await res.json().catch(() => ({}))) as {
    access_token?: string;
    refresh_token?: string;
    expires_in?: number;
  };

  if (!data.access_token || !data.refresh_token || !data.expires_in) {
    throw new ErpError("Bling OAuth: resposta de refresh inválida.", true);
  }

  return {
    ...credencial,
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
    expiresAt: Date.now() + data.expires_in * 1000,
  };
}

async function garantirTokenValido(credencial: CredencialBling, clientSecret: string, fetchImpl: FetchLike): Promise<CredencialBling> {
  // Renova 5 minutos antes de expirar
  if (credencial.expiresAt - Date.now() > 5 * 60 * 1000) return credencial;
  return renovarToken(credencial, clientSecret, fetchImpl);
}

export function blingErp(credencial: string, clientSecret: string, fetchImpl: FetchLike = fetch, base = BLING_BASE): ErpCliente {
  const credInicial = lerCredencialBling(credencial);
  if (!credInicial) throw new ErpError("Credencial do Bling inválida ou ausente.", true);
  let cred: CredencialBling = credInicial;

  async function chamar<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    cred = await garantirTokenValido(cred, clientSecret, fetchImpl);

    let res: Response;
    try {
      res = await fetchImpl(`${base}${endpoint}`, {
        ...options,
        signal: timeoutSignal(),
        headers: {
          "Authorization": `Bearer ${cred.accessToken}`,
          "Accept": "application/json",
          "Content-Type": "application/json",
          ...options.headers,
        },
      });
    } catch {
      throw new ErpError("Não foi possível falar com o Bling. Tentaremos de novo.");
    }

    // 401 = token expirado/inválido → força refresh e tenta uma vez
    if (res.status === 401) {
      cred = await renovarToken(cred, clientSecret, fetchImpl);
      try {
        res = await fetchImpl(`${base}${endpoint}`, {
          ...options,
          signal: timeoutSignal(),
          headers: {
            "Authorization": `Bearer ${cred.accessToken}`,
            "Accept": "application/json",
            "Content-Type": "application/json",
            ...options.headers,
          },
        });
      } catch {
        throw new ErpError("Não foi possível falar com o Bling após renovar token.");
      }
    }

    // 429 = rate limit → não marca credencial como recusada, só erro temporário
    if (res.status === 429) {
      throw new ErpError("Bling: limite de requisições excedido (429).");
    }

    const body = (await res.json().catch(() => ({}))) as T & { error?: string; error_description?: string };

    if (!res.ok) {
      const msg = (body as { error?: string; error_description?: string }).error_description
        || (body as { error?: string }).error
        || `erro ${res.status}`;
      const credencialRecusada = res.status === 401 || res.status === 403;
      throw new ErpError(`Bling: ${msg}`, credencialRecusada);
    }

    return body;
  }

  return {
    async verificar() {
      // GET /lojas para confirmar acesso
      const r = await chamar<{ data: { id: number; nome: string }[] }>("/lojas");
      const loja = r.data?.[0];
      return { conta: loja?.nome || "conta Bling" };
    },

    async enviarPedido(p) {
      // 1. Criar/atualizar cliente no Bling
      const clienteResp = await chamar<{ data: { id: number } }>("/clientes", {
        method: "POST",
        body: JSON.stringify({
          nome: p.cliente.nome,
          email: p.cliente.email,
          telefone: p.cliente.telefone ?? "",
          endereco: p.cliente.endereco ?? "",
          numero: p.cliente.endereco ? "S/N" : "",
          complemento: "",
          bairro: "",
          cidade: p.cliente.cidade ?? "",
          uf: p.cliente.uf ?? "",
          cep: p.cliente.cep?.replace(/\D/g, "") ?? "",
        }),
      });

      const clienteId = clienteResp.data?.id;
      if (!clienteId) throw new ErpError("Bling não devolveu o ID do cliente.");

      // 2. Criar pedido de venda
      const pedidoResp = await chamar<{ data: { id: number; numero: number } }>("/pedidos/vendas", {
        method: "POST",
        body: JSON.stringify({
          cliente: { id: clienteId },
          data: dataBR(new Date(p.dataIso)),
          numeroLoja: String(p.numero),
          situacao: "aberto",
          itens: p.itens.map((i) => ({
            codigo: i.sku,
            descricao: i.nome,
            unidade: "UN",
            quantidade: i.quantidade,
            valorUnitario: reais(i.valorCents),
          })),
          valorFrete: reais(p.freteCents),
          valorDesconto: reais(p.descontoCents),
          observacoes: `Pedido ${p.numero} da loja virtual (pago).`,
        }),
      });

      const pedidoId = pedidoResp.data?.id;
      const pedidoNumero = pedidoResp.data?.numero;
      if (!pedidoId) throw new ErpError("Bling não criou o pedido de venda.");

      // 3. Emitir NF-e (nota fiscal) a partir do pedido
      // O Bling permite emitir NF-e vinculada ao pedido via /notas-fiscais
      const nfeResp = await chamar<{ data: { id: number; chave: string } }>("/notas-fiscais", {
        method: "POST",
        body: JSON.stringify({
          idPedidoVenda: pedidoId,
          naturezaOperacao: "Venda de mercadoria",
          finalidade: "normal",
          modelo: "55", // NF-e
          serie: "1",
        }),
      });

      const nfeId = nfeResp.data?.id;
      const nfeChave = nfeResp.data?.chave;
      if (!nfeId) throw new ErpError("Bling não emitiu a NF-e.");

      // Retorna o ID da NF-e (ou do pedido) como referência externa
      return { externoId: `NFE-${nfeId}-${nfeChave?.slice(-8) || pedidoNumero}` };
    },

    async estoque(desde) {
      // Bling v3 não tem endpoint de "mudanças de estoque" — lista posição atual por depósito
      // Usamos /produtos com filtro de depósito se configurado
      const out: SaldoErp[] = [];
      const params = new URLSearchParams({ limite: "100" });
      if (desde) params.set("dataAlteracaoInicial", dataBR(desde).replace(/\//g, "-"));

      for (let pagina = 1; pagina <= 20; pagina++) {
        params.set("pagina", String(pagina));
        let r: { data: { id: number; codigo: string; saldo: number; deposito?: { id: number } }[]; totalPaginas?: number };
        try {
          r = await chamar(`/produtos?${params.toString()}`);
        } catch (e) {
          if (e instanceof ErpError && /não retornou registros|nenhum registro/i.test(e.message)) break;
          throw e;
        }
        for (const x of r.data ?? []) {
          if (x.codigo && Number.isFinite(x.saldo)) {
            out.push({ sku: x.codigo, saldo: Math.floor(x.saldo) });
          }
        }
        if (pagina >= (r.totalPaginas ?? 1)) break;
      }
      return out;
    },
  };
}