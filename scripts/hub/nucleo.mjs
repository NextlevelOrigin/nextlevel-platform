import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TTL_PADRAO_MS = 12 * 60 * 60 * 1000;

function paraBase64Url(buffer) {
  return Buffer.from(buffer).toString("base64url");
}

function assinar(payload, segredo) {
  return createHmac("sha256", segredo).update(payload, "utf8").digest("base64url");
}

function agoraEmMs(agora) {
  const valor = agora instanceof Date ? agora.getTime() : Number(agora ?? Date.now());
  if (!Number.isFinite(valor)) throw new Error("Instante inválido.");
  return valor;
}

function agoraIso(agora) {
  return new Date(agoraEmMs(agora)).toISOString();
}

export function criarSessao({ segredo, ttlMs = TTL_PADRAO_MS, agora = Date.now() } = {}) {
  if (typeof segredo !== "string" || segredo.length === 0) {
    throw new Error("Segredo da sessão é obrigatório.");
  }
  const ttl = Number(ttlMs);
  if (!Number.isFinite(ttl) || ttl <= 0) throw new Error("ttlMs inválido.");
  const exp = agoraEmMs(agora) + ttl;
  const payload = paraBase64Url(JSON.stringify({ exp }));
  return `${payload}.${assinar(payload, segredo)}`;
}

export function verificarSessao({ cookie, segredo, agora = Date.now() } = {}) {
  try {
    if (typeof cookie !== "string" || cookie.length === 0) return false;
    if (typeof segredo !== "string" || segredo.length === 0) return false;
    const partes = cookie.split(".");
    if (partes.length !== 2) return false;
    const [payload, assinatura] = partes;
    if (!payload || !assinatura) return false;
    const esperada = Buffer.from(assinar(payload, segredo), "utf8");
    const recebida = Buffer.from(assinatura, "utf8");
    if (esperada.length !== recebida.length) return false;
    if (!timingSafeEqual(esperada, recebida)) return false;
    const conteudo = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!conteudo || typeof conteudo.exp !== "number" || !Number.isFinite(conteudo.exp)) {
      return false;
    }
    return conteudo.exp > agoraEmMs(agora);
  } catch {
    return false;
  }
}

function texto(valor, campo, { obrigatorio = false, padrao = "" } = {}) {
  if (valor === undefined || valor === null) {
    if (obrigatorio) throw new Error(`Campo "${campo}" é obrigatório.`);
    return padrao;
  }
  if (typeof valor !== "string") throw new Error(`Campo "${campo}" deve ser texto.`);
  return valor.trim();
}

export function normalizarServico(servico) {
  if (!servico || typeof servico !== "object" || Array.isArray(servico)) {
    throw new Error("Serviço inválido.");
  }

  const id = texto(servico.id, "id", { obrigatorio: true });
  if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) {
    throw new Error('Campo "id" deve usar apenas letras minúsculas, números e hífen.');
  }

  const nome = texto(servico.nome, "nome", { obrigatorio: true });
  const categoria = texto(servico.categoria, "categoria", { obrigatorio: true, padrao: "Ferramentas" });
  const descricao = texto(servico.descricao, "descricao");
  const comando = texto(servico.comando, "comando");
  const url = texto(servico.url, "url");
  if (url && !/^https?:\/\//i.test(url)) {
    throw new Error('Campo "url" deve começar com http:// ou https://.');
  }

  const porta = Number(servico.porta ?? 0);
  if (!Number.isInteger(porta) || porta < 0 || porta > 65535) {
    throw new Error('Campo "porta" deve ser um inteiro entre 0 e 65535.');
  }

  if (servico.emBreve !== undefined && typeof servico.emBreve !== "boolean") {
    throw new Error('Campo "emBreve" deve ser booleano.');
  }

  return {
    id,
    nome,
    descricao,
    categoria,
    porta,
    url,
    emBreve: servico.emBreve === true,
    comando,
  };
}

export async function checarServico(servico, { fetchImpl = globalThis.fetch, timeoutMs = 1200 } = {}) {
  const id = servico?.id ?? "";
  const inicio = Date.now();
  const verificadoEm = new Date(inicio).toISOString();
  const concluir = (status) => ({
    id,
    status,
    latenciaMs: Date.now() - inicio,
    verificadoEm,
  });

  if (servico?.emBreve) return concluir("em_breve");

  const url = typeof servico?.url === "string" ? servico.url.trim() : "";
  if (!/^https?:\/\//i.test(url)) return concluir("interno");
  if (typeof fetchImpl !== "function") throw new Error("fetchImpl inválido.");

  const limite = Number.isFinite(timeoutMs) && timeoutMs > 0 ? timeoutMs : 1200;
  const prazo = inicio + limite;

  const buscar = (metodo) => {
    const restante = Math.max(1, prazo - Date.now());
    return fetchImpl(url, {
      method: metodo,
      redirect: "manual",
      signal: AbortSignal.timeout(restante),
    });
  };

  try {
    let resposta = await buscar("HEAD");
    if (resposta?.status === 405 || resposta?.status === 501) {
      resposta = await buscar("GET");
    }
    if (resposta?.body && typeof resposta.body.cancel === "function") {
      resposta.body.cancel().catch(() => {});
    }
    return concluir("no_ar");
  } catch {
    return concluir("fora");
  }
}

export function lerJsonSeguro(caminho, fallback = null) {
  try {
    const bruto = readFileSync(caminho, "utf8");
    const dados = JSON.parse(bruto);
    return dados ?? fallback;
  } catch {
    return fallback;
  }
}

function listaDeAssinaturas(dados) {
  if (Array.isArray(dados)) return dados;
  if (dados && typeof dados === "object" && Array.isArray(dados.assinaturas)) {
    return dados.assinaturas;
  }
  return [];
}

function dataParaMs(valor) {
  if (typeof valor !== "string") return null;
  const limpo = valor.trim();
  if (limpo === "") return null;

  const somenteData = /^(\d{4})-(\d{2})-(\d{2})$/.exec(limpo);
  if (somenteData) {
    const data = new Date(Number(somenteData[1]), Number(somenteData[2]) - 1, Number(somenteData[3]));
    return Number.isNaN(data.getTime()) ? null : data.getTime();
  }

  const data = new Date(limpo);
  return Number.isNaN(data.getTime()) ? null : data.getTime();
}

export function resumirFinanceiro(dados, { agora = Date.now() } = {}) {
  const assinaturas = listaDeAssinaturas(dados);
  const base = new Date(agoraEmMs(agora));
  const inicioHoje = new Date(base.getFullYear(), base.getMonth(), base.getDate()).getTime();
  const fimJanela = new Date(base.getFullYear(), base.getMonth(), base.getDate() + 8).getTime() - 1;

  let totalMensalCentavos = 0;
  let aVencer7d = 0;
  let vencidas = 0;
  let aConfirmar = 0;

  for (const assinatura of assinaturas) {
    if (!assinatura || typeof assinatura !== "object" || Array.isArray(assinatura)) continue;

    if (typeof assinatura.valorMensalCentavos === "number" && Number.isFinite(assinatura.valorMensalCentavos)) {
      totalMensalCentavos += assinatura.valorMensalCentavos;
    }

    const status = typeof assinatura.status === "string" ? assinatura.status.trim().toLowerCase() : "";
    if (status === "vencida") vencidas += 1;
    if (status === "a_confirmar") aConfirmar += 1;

    const cobrancaEm = dataParaMs(assinatura.proximaCobranca);
    if (cobrancaEm !== null && cobrancaEm >= inicioHoje && cobrancaEm <= fimJanela) {
      aVencer7d += 1;
    }
  }

  return {
    totalMensalCentavos,
    aVencer7d,
    vencidas,
    aConfirmar,
    totalAssinaturas: assinaturas.length,
  };
}

function textoOuVazio(valor) {
  return typeof valor === "string" ? valor.trim() : "";
}

function numeroCentavos(valor) {
  return typeof valor === "number" && Number.isFinite(valor) && valor >= 0
    ? Math.round(valor)
    : null;
}

function primeiroNumeroCentavos(...valores) {
  for (const valor of valores) {
    const numero = numeroCentavos(valor);
    if (numero !== null) return numero;
  }
  return null;
}

function listaDeProvedores(dados) {
  if (!dados || typeof dados !== "object" || Array.isArray(dados)) return [];
  return Array.isArray(dados.provedores) ? dados.provedores : [];
}

export function resumirOrcamento(dados) {
  const base = dados && typeof dados === "object" && !Array.isArray(dados) ? dados : {};
  const tetoMensalCentavos = numeroCentavos(base.tetoMensalCentavos);
  const gastoMesCentavos = primeiroNumeroCentavos(base.gastoMesCentavos, base.gastoCentavos) ?? 0;
  const creditosDisponiveisCentavos =
    primeiroNumeroCentavos(base.creditosDisponiveisCentavos, base.creditosCentavos) ?? 0;
  const percentual =
    tetoMensalCentavos !== null && tetoMensalCentavos > 0
      ? (gastoMesCentavos / tetoMensalCentavos) * 100
      : null;
  const nivel =
    percentual === null
      ? "sem_teto"
      : percentual < 70
        ? "verde"
        : percentual <= 90
          ? "amarelo"
          : "vermelho";

  const provedores = listaDeProvedores(base)
    .filter((provedor) => provedor && typeof provedor === "object" && !Array.isArray(provedor))
    .map((provedor, indice) => ({
      id: textoOuVazio(provedor.id) || `provedor-${indice + 1}`,
      nome: textoOuVazio(provedor.nome) || "Provedor sem nome",
      custoMensalCentavos: primeiroNumeroCentavos(
        provedor.custoMensalCentavos,
        provedor.custoCentavos,
      ),
      limite: textoOuVazio(provedor.limite),
      status: textoOuVazio(provedor.status).toLowerCase() || "desconhecido",
    }));

  return {
    atualizadoEm: textoOuVazio(base.atualizadoEm) || null,
    tetoMensalCentavos,
    gastoMesCentavos,
    creditosDisponiveisCentavos,
    percentual,
    nivel,
    observacao: textoOuVazio(base.observacao),
    provedores,
  };
}

function listaDeItensRadar(dados) {
  if (!dados || typeof dados !== "object" || Array.isArray(dados)) return [];
  return Array.isArray(dados.itens) ? dados.itens : [];
}

export function normalizarRadar(dados) {
  const base = dados && typeof dados === "object" && !Array.isArray(dados) ? dados : {};
  const itens = listaDeItensRadar(base)
    .filter((item) => item && typeof item === "object" && !Array.isArray(item))
    .map((item, indice) => ({
      id: textoOuVazio(item.id) || `item-${indice + 1}`,
      nome: textoOuVazio(item.nome) || "Item sem nome",
      pais: textoOuVazio(item.pais),
      tipo: textoOuVazio(item.tipo),
      licenca: textoOuVazio(item.licenca),
      custo: textoOuVazio(item.custo),
      status: textoOuVazio(item.status).toLowerCase() || "avaliar",
      nota: textoOuVazio(item.nota),
    }));
  return { atualizadoEm: textoOuVazio(base.atualizadoEm) || null, itens };
}

export function montarLaboratorio({
  orcamento = null,
  radar = null,
  modelos = {},
  documentos = [],
  aviso = "",
} = {}) {
  const orcamentoValido =
    orcamento !== null && typeof orcamento === "object" && !Array.isArray(orcamento);
  const resultado = {
    orcamento: orcamentoValido ? resumirOrcamento(orcamento) : null,
    radar: normalizarRadar(radar),
    modelos: {
      ollama: modelos?.ollama === "no_ar" ? "no_ar" : "fora",
      lmstudio: modelos?.lmstudio === "no_ar" ? "no_ar" : "fora",
    },
    documentos: Array.isArray(documentos)
      ? documentos
          .filter((nome) => typeof nome === "string")
          .map((nome) => nome.trim())
          .filter(Boolean)
      : [],
  };

  const textoAviso = textoOuVazio(aviso);
  if (textoAviso) resultado.aviso = textoAviso;
  return resultado;
}

export async function checarPortasIa({ fetchImpl = globalThis.fetch, timeoutMs = 800 } = {}) {
  const limite = Number.isFinite(timeoutMs) && timeoutMs > 0 ? timeoutMs : 800;

  const verificar = async (url) => {
    if (typeof fetchImpl !== "function") return "fora";
    try {
      const resposta = await fetchImpl(url, {
        method: "GET",
        redirect: "manual",
        signal: AbortSignal.timeout(Math.max(1, Math.round(limite))),
      });
      if (resposta?.body && typeof resposta.body.cancel === "function") {
        resposta.body.cancel().catch(() => {});
      }
      return "no_ar";
    } catch {
      return "fora";
    }
  };

  const [ollama, lmstudio] = await Promise.all([
    verificar("http://127.0.0.1:11434/api/tags"),
    verificar("http://127.0.0.1:1234/v1/models"),
  ]);
  return { ollama, lmstudio };
}

function normalizarServicosSinal(servicosStatus) {
  if (!Array.isArray(servicosStatus)) return [];

  return servicosStatus
    .filter((servico) => servico && typeof servico === "object" && servico.id !== undefined && servico.id !== null)
    .map((servico) => ({
      id: String(servico.id),
      nome: typeof servico.nome === "string" ? servico.nome.trim() : "",
      status: typeof servico.status === "string" ? servico.status : "fora",
      latenciaMs: Number.isFinite(servico.latenciaMs) ? servico.latenciaMs : null,
      verificadoEm: typeof servico.verificadoEm === "string" ? servico.verificadoEm : null,
    }));
}

function extrairDataBaseline(texto) {
  const encontrada = /\b(\d{4}-\d{2}-\d{2})\b/.exec(texto);
  return encontrada ? encontrada[1] : null;
}

function extrairVermelhosBaseline(texto) {
  const padroes = [
    /(\d+)\s*(?:testes?\s*)?(?:vermelhos?|falh(?:as|ando|aram))/i,
    /(?:vermelhos?|falhas?|falhando)\s*[:=-]?\s*(\d+)/i,
    /(?:failed|failures?)\s*[:=-]?\s*(\d+)/i,
  ];

  for (const padrao of padroes) {
    const encontrado = padrao.exec(texto);
    if (encontrado) {
      const numero = Number.parseInt(encontrado[1], 10);
      if (Number.isInteger(numero) && numero >= 0) return numero;
    }
  }

  return null;
}

function ultimaLinhaDoDiario(texto) {
  if (typeof texto !== "string") return null;
  const linhas = texto
    .split(/\r?\n/)
    .map((linha) => linha.trim())
    .filter(Boolean);
  if (linhas.length === 0) return null;
  return linhas[linhas.length - 1].slice(0, 200);
}

export function montarSinais({ servicosStatus = [], gitInfo = null, baseline = "", diario = "" } = {}) {
  const textoBaseline = typeof baseline === "string" ? baseline : "";
  const textoDiario = typeof diario === "string" ? diario : "";

  const testes =
    baseline && typeof baseline === "object" && !Array.isArray(baseline)
      ? {
          data: typeof baseline.data === "string" ? baseline.data : null,
          vermelhos: Number.isInteger(baseline.vermelhos) ? baseline.vermelhos : null,
        }
      : {
          data: extrairDataBaseline(textoBaseline),
          vermelhos: extrairVermelhosBaseline(textoBaseline),
        };

  const ultimaLinha =
    diario && typeof diario === "object" && !Array.isArray(diario) && typeof diario.ultimaLinha === "string"
      ? diario.ultimaLinha.trim().slice(0, 200)
      : ultimaLinhaDoDiario(textoDiario);

  return {
    geradoEm: new Date().toISOString(),
    servicos: normalizarServicosSinal(servicosStatus),
    git: {
      hash: typeof gitInfo?.hash === "string" && gitInfo.hash.trim() !== "" ? gitInfo.hash.trim() : null,
      data: typeof gitInfo?.data === "string" && gitInfo.data.trim() !== "" ? gitInfo.data.trim() : null,
    },
    testes,
    diario: { ultimaLinha: ultimaLinha || null },
  };
}

export function lerAprovacoes(caminhoArquivo) {
  try {
    const dados = JSON.parse(readFileSync(caminhoArquivo, "utf8"));
    if (!dados || typeof dados !== "object" || !Array.isArray(dados.itens)) {
      throw new Error("Arquivo de aprovações inválido.");
    }
    return dados;
  } catch (erro) {
    if (erro && erro.code === "ENOENT") {
      const vazio = { itens: [] };
      gravarAprovacoes(caminhoArquivo, vazio);
      return vazio;
    }
    throw erro;
  }
}

export function gravarAprovacoes(caminhoArquivo, dados) {
  if (!dados || typeof dados !== "object" || !Array.isArray(dados.itens)) {
    throw new Error("Dados de aprovações inválidos.");
  }
  mkdirSync(dirname(caminhoArquivo), { recursive: true });
  writeFileSync(caminhoArquivo, `${JSON.stringify(dados, null, 2)}\n`, "utf8");
}

export function decidirAprovacao(dados, { id, decisao, observacao = "", agora = Date.now() } = {}) {
  if (!dados || typeof dados !== "object" || !Array.isArray(dados.itens)) {
    throw new Error("Dados de aprovações inválidos.");
  }

  const indice = dados.itens.findIndex((item) => item?.id === id);
  if (indice === -1) return { erro: `Aprovação "${id}" não encontrada.` };

  const status =
    decisao === "aprovar" || decisao === "aprovado"
      ? "aprovado"
      : decisao === "rejeitar" || decisao === "ajuste"
        ? "ajuste"
        : null;
  if (!status) return { erro: 'Decisão inválida: use "aprovar" ou "rejeitar".' };

  const decididoEm = agoraIso(agora);
  const itens = dados.itens.map((item, posicao) =>
    posicao === indice
      ? {
          ...item,
          status,
          decididoEm,
          observacao: String(observacao ?? "").trim(),
        }
      : item,
  );

  return { ...dados, itens };
}

const CICLOS_ASSINATURA = new Set(["mensal", "anual", "por_uso"]);
const STATUS_ASSINATURA = new Set(["ativa", "a_vencer", "vencida", "cancelada", "a_confirmar"]);
const ESTADOS_FRENTE = new Set(["planejada", "em_andamento", "bloqueada", "em_aprovacao", "concluida"]);
const CAMPOS_ASSINATURA = new Set([
  "valorMensalCentavos",
  "ciclo",
  "proximaCobranca",
  "formaPagamento",
  "status",
  "observacao",
]);
const CAMPOS_FRENTE = new Set(["dono", "estado", "portao", "proximoPasso", "bloqueio"]);

function erroValidacao(campo) {
  return { erro: "validacao", campo };
}

function dataIsoValida(valor) {
  if (typeof valor !== "string") return false;
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(valor);
  if (!partes) return false;
  const ano = Number(partes[1]);
  const mes = Number(partes[2]);
  const dia = Number(partes[3]);
  const data = new Date(Date.UTC(ano, mes - 1, dia));
  return (
    data.getUTCFullYear() === ano &&
    data.getUTCMonth() === mes - 1 &&
    data.getUTCDate() === dia
  );
}

function validarCamposAssinatura(campos) {
  if (!campos || typeof campos !== "object" || Array.isArray(campos)) {
    return erroValidacao("campos");
  }

  const validos = {};
  for (const [campo, valor] of Object.entries(campos)) {
    if (!CAMPOS_ASSINATURA.has(campo)) return erroValidacao(campo);

    if (campo === "valorMensalCentavos") {
      if (valor !== null && !(Number.isInteger(valor) && valor >= 0)) {
        return erroValidacao(campo);
      }
      validos[campo] = valor;
      continue;
    }

    if (campo === "ciclo") {
      if (!CICLOS_ASSINATURA.has(valor)) return erroValidacao(campo);
      validos[campo] = valor;
      continue;
    }

    if (campo === "proximaCobranca") {
      if (valor !== null && !dataIsoValida(valor)) return erroValidacao(campo);
      validos[campo] = valor;
      continue;
    }

    if (campo === "status") {
      if (!STATUS_ASSINATURA.has(valor)) return erroValidacao(campo);
      validos[campo] = valor;
      continue;
    }

    const limite = campo === "formaPagamento" ? 80 : 300;
    if (typeof valor !== "string" || valor.trim().length > limite) {
      return erroValidacao(campo);
    }
    validos[campo] = valor.trim();
  }

  return { campos: validos };
}

function validarCamposFrente(campos) {
  if (!campos || typeof campos !== "object" || Array.isArray(campos)) {
    return erroValidacao("campos");
  }

  const validos = {};
  for (const [campo, valor] of Object.entries(campos)) {
    if (!CAMPOS_FRENTE.has(campo)) return erroValidacao(campo);

    if (campo === "estado") {
      if (!ESTADOS_FRENTE.has(valor)) return erroValidacao(campo);
      validos[campo] = valor;
      continue;
    }

    if (campo === "bloqueio" && valor === null) {
      validos[campo] = null;
      continue;
    }

    const limite = campo === "dono" ? 60 : campo === "portao" ? 40 : 200;
    if (typeof valor !== "string" || valor.trim().length > limite) {
      return erroValidacao(campo);
    }
    validos[campo] = valor.trim();
  }

  return { campos: validos };
}

function listaDeFrentes(dados) {
  if (Array.isArray(dados)) return dados;
  if (dados && typeof dados === "object" && Array.isArray(dados.frentes)) {
    return dados.frentes;
  }
  return [];
}

export function atualizarAssinatura(dados, { id, campos, agora = Date.now() } = {}) {
  if (typeof id !== "string" || id.trim() === "") return erroValidacao("id");

  const lista = listaDeAssinaturas(dados);
  const indice = lista.findIndex(
    (assinatura) => assinatura && typeof assinatura === "object" && !Array.isArray(assinatura) && assinatura.id === id,
  );
  if (indice === -1) return { erro: "nao_encontrada" };

  const validos = validarCamposAssinatura(campos);
  if (validos.erro) return validos;

  const assinatura = {
    ...lista[indice],
    ...validos.campos,
    atualizadoEm: agoraIso(agora),
  };
  const novasAssinaturas = lista.map((item, posicao) => (posicao === indice ? assinatura : item));
  const novosDados = Array.isArray(dados) ? novasAssinaturas : { ...dados, assinaturas: novasAssinaturas };

  return { dados: novosDados, assinatura };
}

export function atualizarFrente(dados, { id, campos, agora = Date.now() } = {}) {
  if (typeof id !== "string" || id.trim() === "") return erroValidacao("id");

  const lista = listaDeFrentes(dados);
  const indice = lista.findIndex(
    (frente) => frente && typeof frente === "object" && !Array.isArray(frente) && frente.id === id,
  );
  if (indice === -1) return { erro: "nao_encontrada" };

  const validos = validarCamposFrente(campos);
  if (validos.erro) return validos;

  const frente = {
    ...lista[indice],
    ...validos.campos,
    atualizadoEm: agoraIso(agora),
  };
  const novasFrentes = lista.map((item, posicao) => (posicao === indice ? frente : item));
  const novosDados = Array.isArray(dados) ? novasFrentes : { ...dados, frentes: novasFrentes };

  return { dados: novosDados, frente };
}

export function novoItemAprovacao(dados, { titulo, descricao = "", url = "", checklist = [] } = {}, agora = Date.now()) {
  if (!dados || typeof dados !== "object" || !Array.isArray(dados.itens)) {
    throw new Error("Dados de aprovações inválidos.");
  }

  const tituloLimpo = String(titulo ?? "").trim();
  if (!tituloLimpo) throw new Error("Título é obrigatório.");

  if (!Array.isArray(checklist) || checklist.some((linha) => typeof linha !== "string")) {
    throw new Error("Checklist deve ser uma lista de textos.");
  }

  const item = {
    id: randomUUID(),
    titulo: tituloLimpo,
    descricao: String(descricao ?? "").trim(),
    url: String(url ?? "").trim(),
    checklist: checklist.map((linha) => linha.trim()).filter(Boolean),
    status: "pendente",
    criadoEm: agoraIso(agora),
    decididoEm: null,
    observacao: "",
  };

  return { ...dados, itens: [...dados.itens, item] };
}

const RISCOS_AUTONOMIA = new Set(["baixo", "medio", "alto", "critico"]);
const NIVEIS_RETOMADA = new Set(["l2", "l3", "supervisionado", "delegado"]);
const CAMPOS_SENSIVEIS_AUTONOMIA =
  /^(?:chave|api[_-]?key|authorization|secret|segredo|senha|password|token|access[_-]?token|refresh[_-]?token)$/i;

function normalizarTextoAutonomia(valor) {
  return String(valor ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

function textoAutonomia(valor, campo, limite, padrao = "") {
  if (valor === undefined || valor === null) return padrao;
  if (typeof valor !== "string") throw new Error(`Campo "${campo}" deve ser texto.`);
  return valor.trim().slice(0, limite);
}

function limparSegredosAutonomia(valor) {
  return String(valor)
    .replace(/\bBearer\s+[A-Za-z0-9._~+/-]+=*/gi, "Bearer ***")
    .replace(/\b(sk|pk|rk)-[A-Za-z0-9_-]{6,}\b/g, "$1-***")
    .replace(/\b(?:gsk_[A-Za-z0-9_-]{10,}|AIza[0-9A-Za-z_-]{10,})\b/g, "[removido]");
}

function idTarefaAutonomia(fornecido) {
  const limpo = typeof fornecido === "string" ? fornecido.trim() : "";
  if (!limpo) return randomUUID();
  const slug = normalizarTextoAutonomia(limpo)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug || randomUUID();
}

export function normalizarTarefaAutonomia(dados, agora = Date.now()) {
  if (!dados || typeof dados !== "object" || Array.isArray(dados)) {
    throw new Error("Tarefa inválida.");
  }

  const titulo = textoAutonomia(dados.titulo, "titulo", 120);
  if (!titulo) throw new Error('Campo "titulo" é obrigatório.');

  const risco = normalizarTextoAutonomia(dados.risco);
  if (!RISCOS_AUTONOMIA.has(risco)) {
    throw new Error('Campo "risco" deve ser baixo, médio, alto ou crítico.');
  }

  const em = agoraIso(agora);
  return {
    id: idTarefaAutonomia(dados.id),
    titulo,
    descricao: textoAutonomia(dados.descricao, "descricao", 1000),
    tipo: textoAutonomia(dados.tipo, "tipo", 40) || "geral",
    risco,
    status: "proposta",
    criadoEm: em,
    atualizadoEm: em,
    resultado: null,
    aprovadoPor: null,
  };
}

export function podeAprovarTarefa(tarefa) {
  if (!tarefa || typeof tarefa !== "object" || Array.isArray(tarefa)) return false;
  const risco = normalizarTextoAutonomia(tarefa.risco);
  return risco === "baixo" || risco === "medio";
}

export function validarTeto(valorCentavos) {
  return (
    typeof valorCentavos === "number" &&
    Number.isInteger(valorCentavos) &&
    valorCentavos >= 0 &&
    valorCentavos <= 100000
  );
}

function normalizarAcaoAutonomia(linha) {
  const base = linha && typeof linha === "object" && !Array.isArray(linha) ? linha : {};
  return {
    quando: textoOuVazio(base.quando) || textoOuVazio(base.em) || null,
    acao:
      textoOuVazio(base.acao) ||
      textoOuVazio(base.status) ||
      textoOuVazio(base.motivo) ||
      "registro",
    resultado:
      textoOuVazio(base.resultado) ||
      textoOuVazio(base.motivo) ||
      textoOuVazio(base.status) ||
      "",
    custoCentavos: numeroCentavos(base.custoCentavos) ?? numeroCentavos(base.custo),
  };
}

export function resumirAutonomia(estado, log = []) {
  const base = estado && typeof estado === "object" && !Array.isArray(estado) ? estado : {};
  const orcamentoBruto =
    base.orcamento && typeof base.orcamento === "object" && !Array.isArray(base.orcamento)
      ? base.orcamento
      : {};

  const tetoDiario = numeroCentavos(orcamentoBruto.tetoDiarioCentavos);
  const gastoHoje = numeroCentavos(orcamentoBruto.gastoHojeCentavos) ?? 0;
  const tetoMensal = numeroCentavos(orcamentoBruto.tetoMensalCentavos);
  const gastoMes = numeroCentavos(orcamentoBruto.gastoMesCentavos) ?? 0;

  const tarefas = Array.isArray(base.tarefas)
    ? base.tarefas.filter(
        (tarefa) => tarefa && typeof tarefa === "object" && !Array.isArray(tarefa),
      )
    : [];
  const tarefasPorStatus = {};
  for (const tarefa of tarefas) {
    const status = textoOuVazio(tarefa.status) || "sem_status";
    tarefasPorStatus[status] = (tarefasPorStatus[status] ?? 0) + 1;
  }

  const linhas = Array.isArray(log) ? log : [];
  const ultimasAcoes = linhas
    .slice(-10)
    .reverse()
    .map((linha) => normalizarAcaoAutonomia(linha));

  return {
    pausado:
      base.pausado === true || base.pausado === 1 || base.pausado === "true",
    nivel: textoOuVazio(base.nivel) || textoOuVazio(base.modo) || "assistido",
    modo: textoOuVazio(base.modo) || textoOuVazio(base.nivel) || "supervisionado",
    orcamento: {
      tetoDiario,
      gastoHoje,
      tetoMensal,
      gastoMes,
      restanteDia: tetoDiario === null ? null : Math.max(0, tetoDiario - gastoHoje),
      restanteMes: tetoMensal === null ? null : Math.max(0, tetoMensal - gastoMes),
    },
    tarefasPorStatus,
    totalTarefas: tarefas.length,
    ultimasAcoes,
  };
}

export function normalizarEntradaLogAutonomia(entrada) {
  const base =
    entrada && typeof entrada === "object" && !Array.isArray(entrada)
      ? entrada
      : { mensagem: entrada };
  const saida = {};
  for (const [campo, valor] of Object.entries(base)) {
    if (CAMPOS_SENSIVEIS_AUTONOMIA.test(campo)) continue;
    if (valor === null || typeof valor === "boolean" || typeof valor === "number") {
      saida[campo] = valor;
      continue;
    }
    if (typeof valor === "string") {
      saida[campo] = limparSegredosAutonomia(valor).slice(0, 500);
    }
  }
  return saida;
}

export function registrarLogAutonomia(caminho, entrada, agora = Date.now()) {
  if (typeof caminho !== "string" || caminho.trim() === "") {
    throw new Error("Caminho do log é obrigatório.");
  }
  const linha = { ...normalizarEntradaLogAutonomia(entrada), em: agoraIso(agora) };
  mkdirSync(dirname(caminho), { recursive: true });
  appendFileSync(caminho, `${JSON.stringify(linha)}\n`, { encoding: "utf8", mode: 0o600 });
  return linha;
}

export function pausarAutonomia(estado, { motivo = "", agora = Date.now() } = {}) {
  if (!estado || typeof estado !== "object" || Array.isArray(estado)) {
    throw new Error("Estado inválido.");
  }
  const motivoLimpo = typeof motivo === "string" ? motivo.trim().slice(0, 300) : "";
  return {
    ...estado,
    pausado: true,
    motivo: motivoLimpo || "Pausada pelo dono",
    atualizadoEm: agoraIso(agora),
  };
}

export function avaliarRetomada(estado) {
  const resumo = resumirAutonomia(estado, []);
  if (!NIVEIS_RETOMADA.has(normalizarTextoAutonomia(resumo.nivel))) {
    return {
      ok: false,
      motivo: `Nível ${resumo.nivel} não permite retomar. Use L2 ou L3.`,
    };
  }

  const { tetoDiario, gastoHoje, tetoMensal, gastoMes } = resumo.orcamento;
  if (tetoDiario !== null && gastoHoje >= tetoDiario) {
    return {
      ok: false,
      motivo: `Orçamento diário esgotado (${gastoHoje} de ${tetoDiario} centavos).`,
    };
  }
  if (tetoMensal !== null && gastoMes >= tetoMensal) {
    return {
      ok: false,
      motivo: `Orçamento mensal esgotado (${gastoMes} de ${tetoMensal} centavos).`,
    };
  }

  return { ok: true, motivo: "Permitida." };
}

export function retomarAutonomia(estado, { agora = Date.now() } = {}) {
  if (!estado || typeof estado !== "object" || Array.isArray(estado)) {
    return { ok: false, motivo: "Estado inválido." };
  }
  const avaliacao = avaliarRetomada(estado);
  if (!avaliacao.ok) return avaliacao;
  return {
    ok: true,
    estado: {
      ...estado,
      pausado: false,
      motivo: "Retomada pelo dono",
      atualizadoEm: agoraIso(agora),
    },
  };
}

export function aprovarTarefaAutonomia(estado, { id, agora = Date.now() } = {}) {
  if (!estado || typeof estado !== "object" || Array.isArray(estado)) {
    return { ok: false, codigo: "estado_invalido", motivo: "Estado inválido." };
  }

  const tarefas = Array.isArray(estado.tarefas) ? estado.tarefas : [];
  const indice = tarefas.findIndex(
    (tarefa) => tarefa && textoOuVazio(tarefa.id) === textoOuVazio(id),
  );
  if (indice === -1) {
    return { ok: false, codigo: "nao_encontrada", motivo: "Tarefa não encontrada." };
  }

  const tarefa = tarefas[indice];
  if (textoOuVazio(tarefa.status) !== "proposta") {
    return {
      ok: false,
      codigo: "status_invalido",
      motivo: "Tarefa não está mais na fila.",
    };
  }
  if (!podeAprovarTarefa(tarefa)) {
    return {
      ok: false,
      codigo: "risco_bloqueado",
      motivo: "Risco alto ou crítico exige aprovação humana fora do painel.",
    };
  }

  const em = agoraIso(agora);
  const atualizada = {
    ...tarefa,
    status: "aprovada",
    aprovadoPor: "dono",
    atualizadoEm: em,
  };
  const novasTarefas = tarefas.map((item, posicao) =>
    posicao === indice ? atualizada : item,
  );
  return {
    ok: true,
    estado: { ...estado, tarefas: novasTarefas, atualizadoEm: em },
    tarefa: atualizada,
  };
}

export function rejeitarTarefaAutonomia(estado, { id, observacao = "", agora = Date.now() } = {}) {
  if (!estado || typeof estado !== "object" || Array.isArray(estado)) {
    return { ok: false, codigo: "estado_invalido", motivo: "Estado inválido." };
  }

  const tarefas = Array.isArray(estado.tarefas) ? estado.tarefas : [];
  const indice = tarefas.findIndex(
    (tarefa) => tarefa && textoOuVazio(tarefa.id) === textoOuVazio(id),
  );
  if (indice === -1) {
    return { ok: false, codigo: "nao_encontrada", motivo: "Tarefa não encontrada." };
  }

  const em = agoraIso(agora);
  const atualizada = {
    ...tarefas[indice],
    status: "cancelada",
    observacao: typeof observacao === "string" ? observacao.trim().slice(0, 300) : "",
    atualizadoEm: em,
  };
  const novasTarefas = tarefas.map((item, posicao) =>
    posicao === indice ? atualizada : item,
  );
  return {
    ok: true,
    estado: { ...estado, tarefas: novasTarefas, atualizadoEm: em },
    tarefa: atualizada,
  };
}

export function atualizarOrcamentoAutonomia(
  estado,
  { tetoDiarioCentavos, tetoMensalCentavos, agora = Date.now() } = {},
) {
  if (!estado || typeof estado !== "object" || Array.isArray(estado)) {
    return { ok: false, codigo: "estado_invalido", motivo: "Estado inválido." };
  }
  if (!validarTeto(tetoDiarioCentavos)) {
    return {
      ok: false,
      campo: "tetoDiarioCentavos",
      motivo: "Teto diário deve ser um inteiro entre 0 e 100000 centavos.",
    };
  }
  if (!validarTeto(tetoMensalCentavos)) {
    return {
      ok: false,
      campo: "tetoMensalCentavos",
      motivo: "Teto mensal deve ser um inteiro entre 0 e 100000 centavos.",
    };
  }

  const orcamentoAtual =
    estado.orcamento && typeof estado.orcamento === "object" && !Array.isArray(estado.orcamento)
      ? estado.orcamento
      : {};
  const orcamento = {
    ...orcamentoAtual,
    tetoDiarioCentavos,
    tetoMensalCentavos,
  };
  return {
    ok: true,
    orcamento,
    estado: { ...estado, orcamento, atualizadoEm: agoraIso(agora) },
  };
}

const CHECKLIST_EVIDENCIA_PADRAO = [
  "Impressão antes",
  "Impressão depois",
  "Acessibilidade AA",
  "360 px sem rolagem",
];

function listaDeItensAprovacao(dados) {
  if (Array.isArray(dados)) return dados;
  if (dados && typeof dados === "object" && Array.isArray(dados.itens)) return dados.itens;
  return [];
}

function listaDeTarefasAutonomia(dados) {
  if (Array.isArray(dados)) return dados;
  if (dados && typeof dados === "object" && Array.isArray(dados.tarefas)) return dados.tarefas;
  return [];
}

function checklistEvidencia(valor) {
  if (!Array.isArray(valor)) return [...CHECKLIST_EVIDENCIA_PADRAO];

  const itens = [];
  for (const entrada of valor) {
    if (typeof entrada === "string") {
      const limpo = entrada.trim();
      if (limpo) itens.push(limpo);
      continue;
    }
    if (entrada && typeof entrada === "object" && !Array.isArray(entrada)) {
      const limpo = textoOuVazio(entrada.label);
      if (limpo) itens.push(limpo);
    }
  }

  const checklist = itens.slice(0, 4);
  for (const padrao of CHECKLIST_EVIDENCIA_PADRAO) {
    if (checklist.length >= 4) break;
    if (!checklist.includes(padrao)) checklist.push(padrao);
  }
  return checklist;
}

function riscoCompass(valor, padrao) {
  const chave = normalizarTextoAutonomia(valor);
  return RISCOS_AUTONOMIA.has(chave) ? chave : padrao;
}

export function montarPassosCompass(aprovacoes, tarefas) {
  const passos = [];

  for (const item of listaDeItensAprovacao(aprovacoes)) {
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    if (normalizarTextoAutonomia(item.status) !== "pendente") continue;

    const id = textoOuVazio(item.id);
    if (!id) continue;

    const url = textoOuVazio(item.url);
    passos.push({
      tipo: "aprovacao",
      id,
      contexto: "Forge",
      titulo: textoOuVazio(item.titulo) || "Entrega sem título",
      descricao: textoOuVazio(item.descricao) || "Sem descrição.",
      url: /^https?:\/\//i.test(url) ? url : "",
      checklist: checklistEvidencia(item.checklist),
      risco: riscoCompass(item.risco, "medio"),
      custoEstimadoCentavos: null,
    });
  }

  for (const tarefa of listaDeTarefasAutonomia(tarefas)) {
    if (!tarefa || typeof tarefa !== "object" || Array.isArray(tarefa)) continue;
    if (normalizarTextoAutonomia(tarefa.status) !== "proposta") continue;

    const risco = riscoCompass(tarefa.risco, "alto");
    if (risco !== "baixo" && risco !== "medio") continue;

    const id = textoOuVazio(tarefa.id);
    if (!id) continue;

    passos.push({
      tipo: "tarefa",
      id,
      contexto: "Autopilot",
      titulo: textoOuVazio(tarefa.titulo) || "Tarefa sem título",
      descricao: textoOuVazio(tarefa.descricao) || "Sem descrição.",
      url: "",
      checklist: [],
      risco,
      custoEstimadoCentavos: primeiroNumeroCentavos(
        tarefa.custoEstimadoCentavos,
        tarefa.custoCentavos,
        tarefa.custo,
      ),
      tipoTarefa: textoOuVazio(tarefa.tipo) || "geral",
    });
  }

  return passos;
}

export function resumirCompass(passos) {
  const lista = Array.isArray(passos)
    ? passos.filter((passo) => passo && typeof passo === "object" && !Array.isArray(passo))
    : [];
  const resumo = {
    total: lista.length,
    aprovacoes: 0,
    tarefas: 0,
    porRisco: { baixo: 0, medio: 0, alto: 0, critico: 0 },
    porContexto: { Forge: 0, Autopilot: 0 },
  };

  for (const passo of lista) {
    if (passo.tipo === "aprovacao") resumo.aprovacoes += 1;
    if (passo.tipo === "tarefa") resumo.tarefas += 1;

    const risco = normalizarTextoAutonomia(passo.risco);
    if (Object.prototype.hasOwnProperty.call(resumo.porRisco, risco)) {
      resumo.porRisco[risco] += 1;
    }

    const contexto = textoOuVazio(passo.contexto);
    if (Object.prototype.hasOwnProperty.call(resumo.porContexto, contexto)) {
      resumo.porContexto[contexto] += 1;
    }
  }

  return resumo;
}

const SEGMENTOS_LEAD = new Set(["agencias", "servicos-locais", "nicho-recompra", "outro"]);
const ETAPAS_LEAD = ["lead", "qualificado", "proposta", "cliente", "perdido"];
const TRANSICOES_LEAD = {
  lead: ["qualificado", "perdido"],
  qualificado: ["proposta", "perdido"],
  proposta: ["cliente", "perdido"],
  cliente: [],
  perdido: [],
};

function inteiroNaoNegativo(valor) {
  return Number.isInteger(valor) && valor >= 0 ? valor : null;
}

function percentualDeMeta(atual, alvo) {
  const valorAtual = inteiroNaoNegativo(atual) ?? 0;
  const valorAlvo = inteiroNaoNegativo(alvo) ?? 0;
  if (valorAlvo <= 0) return 0;
  return Math.round((valorAtual / valorAlvo) * 1000) / 10;
}

function normalizarPilotosNegocio(lista) {
  if (!Array.isArray(lista)) return [];
  return lista
    .filter((piloto) => piloto && typeof piloto === "object" && !Array.isArray(piloto))
    .map((piloto, indice) => ({
      id: textoOuVazio(piloto.id) || `piloto-${indice + 1}`,
      nome: textoOuVazio(piloto.nome) || "Piloto sem nome",
      prazo: textoOuVazio(piloto.prazo),
      meta: textoOuVazio(piloto.meta),
      status: textoOuVazio(piloto.status).toLowerCase() || "planejado",
    }));
}

export function resumirNegocios({ oportunidades, metas, pipeline, resultados } = {}) {
  const itens = Array.isArray(oportunidades?.itens)
    ? oportunidades.itens.filter(
        (item) => item && typeof item === "object" && !Array.isArray(item),
      )
    : [];
  const porStatus = {};
  let qualificadas = 0;
  for (const item of itens) {
    const status = textoOuVazio(item.status).toLowerCase() || "sem_status";
    porStatus[status] = (porStatus[status] ?? 0) + 1;
    if (status === "qualificada") qualificadas += 1;
  }

  const leads = Array.isArray(pipeline?.leads)
    ? pipeline.leads.filter(
        (lead) => lead && typeof lead === "object" && !Array.isArray(lead),
      )
    : [];
  const porEtapa = { lead: 0, qualificado: 0, proposta: 0, cliente: 0, perdido: 0 };
  for (const lead of leads) {
    const etapa = textoOuVazio(lead.etapa).toLowerCase() || "lead";
    porEtapa[etapa] = (porEtapa[etapa] ?? 0) + 1;
  }

  const metasBase =
    metas?.metas && typeof metas.metas === "object" && !Array.isArray(metas.metas)
      ? metas.metas
      : {};
  const resultadosBase =
    resultados && typeof resultados === "object" && !Array.isArray(resultados)
      ? resultados
      : {};

  const clientes90d = inteiroNaoNegativo(metasBase.clientes90d) ?? 0;
  const clientesAtuais = inteiroNaoNegativo(resultadosBase.clientesAtivos) ?? 0;
  const mrrAlvo = numeroCentavos(metasBase.mrrAlvoCentavos) ?? 0;
  const mrrAtual = numeroCentavos(resultadosBase.mrrCentavos) ?? 0;
  const setupAlvo = numeroCentavos(metasBase.setupAlvoCentavos) ?? 0;
  const setupAtual = numeroCentavos(resultadosBase.setupRecebidoCentavos) ?? 0;

  return {
    oportunidades: {
      total: itens.length,
      qualificadas,
      porStatus,
    },
    pipeline: {
      porEtapa,
      total: leads.length,
    },
    metas: {
      clientes90d,
      clientesAtuais,
      progressoClientesPercent: percentualDeMeta(clientesAtuais, clientes90d),
      mrrAlvo,
      mrrAtual,
      progressoMrrPercent: percentualDeMeta(mrrAtual, mrrAlvo),
      setupAlvo,
      setupAtual,
    },
    pilotos: normalizarPilotosNegocio(metas?.pilotos),
  };
}

export function validarLead(dados) {
  if (!dados || typeof dados !== "object" || Array.isArray(dados)) {
    return { ok: false, erro: "Lead inválido." };
  }

  const nome = textoOuVazio(dados.nome);
  if (nome === "") return { ok: false, erro: "Informe o nome do lead." };
  if (nome.length > 80) {
    return { ok: false, erro: "O nome do lead deve ter até 80 caracteres." };
  }

  const segmento = textoOuVazio(dados.segmento).toLowerCase();
  if (!SEGMENTOS_LEAD.has(segmento)) {
    return { ok: false, erro: "Escolha um segmento válido para o lead." };
  }

  const contato = textoOuVazio(dados.contato);
  if (contato.length > 120) {
    return { ok: false, erro: "O contato deve ter até 120 caracteres." };
  }

  const etapa = textoOuVazio(dados.etapa).toLowerCase() || "lead";
  if (!ETAPAS_LEAD.includes(etapa)) {
    return { ok: false, erro: "Escolha uma etapa válida para o lead." };
  }

  const valorEstimadoCentavos = dados.valorEstimadoCentavos ?? 0;
  if (!Number.isInteger(valorEstimadoCentavos) || valorEstimadoCentavos < 0) {
    return {
      ok: false,
      erro: "O valor estimado deve ser um inteiro em centavos, maior ou igual a zero.",
    };
  }

  const proximoPasso = textoOuVazio(dados.proximoPasso);
  if (proximoPasso.length > 200) {
    return { ok: false, erro: "O próximo passo deve ter até 200 caracteres." };
  }

  const observacao = textoOuVazio(dados.observacao);
  if (observacao.length > 300) {
    return { ok: false, erro: "A observação deve ter até 300 caracteres." };
  }

  return { ok: true };
}

function idLead(fornecido, nome) {
  const bruto = textoOuVazio(fornecido) || textoOuVazio(nome);
  const slug = normalizarTextoAutonomia(bruto)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug || randomUUID();
}

export function normalizarLead(dados, agora = Date.now()) {
  if (!dados || typeof dados !== "object" || Array.isArray(dados)) {
    throw new Error("Lead inválido.");
  }

  const validacao = validarLead(dados);
  if (!validacao.ok) throw new Error(validacao.erro);

  const nome = textoOuVazio(dados.nome);
  const em = agoraIso(agora);

  return {
    id: idLead(dados.id, nome),
    nome,
    segmento: textoOuVazio(dados.segmento).toLowerCase(),
    contato: textoOuVazio(dados.contato),
    etapa: textoOuVazio(dados.etapa).toLowerCase() || "lead",
    valorEstimadoCentavos: dados.valorEstimadoCentavos ?? 0,
    proximoPasso: textoOuVazio(dados.proximoPasso),
    observacao: textoOuVazio(dados.observacao),
    criadoEm: textoOuVazio(dados.criadoEm) || em,
    atualizadoEm: em,
  };
}

export function avancarEtapa(lead, novaEtapa, agora = Date.now()) {
  if (!lead || typeof lead !== "object" || Array.isArray(lead)) {
    throw new Error("Lead inválido.");
  }

  const etapaAtual = textoOuVazio(lead.etapa).toLowerCase();
  const destino = textoOuVazio(novaEtapa).toLowerCase();
  if (!ETAPAS_LEAD.includes(etapaAtual)) {
    throw new Error("A etapa atual do lead é inválida.");
  }
  if (!ETAPAS_LEAD.includes(destino)) {
    throw new Error("A nova etapa do lead é inválida.");
  }

  const permitidas = TRANSICOES_LEAD[etapaAtual];
  if (!permitidas.includes(destino)) {
    throw new Error(`Transição inválida: ${etapaAtual} não avança para ${destino}.`);
  }

  return {
    ...lead,
    etapa: destino,
    atualizadoEm: agoraIso(agora),
  };
}
