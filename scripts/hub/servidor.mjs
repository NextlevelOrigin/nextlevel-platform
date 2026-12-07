import { execFile } from "node:child_process";
import { createServer } from "node:http";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  realpathSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, extname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";

import {
  aprovarTarefaAutonomia,
  atualizarAssinatura,
  atualizarFrente,
  atualizarOrcamentoAutonomia,
  avancarEtapa,
  checarPortasIa,
  checarServico,
  criarSessao,
  decidirAprovacao,
  gravarAprovacoes,
  lerAprovacoes,
  lerJsonSeguro,
  montarLaboratorio,
  montarPassosCompass,
  montarSinais,
  normalizarEntradaLogAutonomia,
  normalizarLead,
  normalizarServico,
  normalizarTarefaAutonomia,
  novoItemAprovacao,
  pausarAutonomia,
  registrarLogAutonomia,
  rejeitarTarefaAutonomia,
  resumirAutonomia,
  resumirCompass,
  resumirFinanceiro,
  resumirNegocios,
  retomarAutonomia,
  validarLead,
  verificarSessao,
} from "./nucleo.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url));
const RAIZ = resolve(AQUI, "..", "..");
const PUBLICO = join(AQUI, "public");
const ARQUIVO_SERVICOS = join(AQUI, "servicos.json");
const ARQUIVO_APROVACOES = join(RAIZ, "docs", "aprovacoes", "aprovacoes.json");
const ARQUIVO_FINANCEIRO = join(RAIZ, "docs", "financeiro", "assinaturas.json");
const ARQUIVO_FRENTES = join(RAIZ, "docs", "estado", "frentes.json");
const DIRETORIO_LABORATORIO = join(RAIZ, "docs", "laboratorio");
const ARQUIVO_LAB_ORCAMENTO = join(DIRETORIO_LABORATORIO, "orcamento.json");
const ARQUIVO_LAB_RADAR = join(DIRETORIO_LABORATORIO, "radar.json");
const ARQUIVO_BASELINE = join(RAIZ, "docs", "relatorios", "BASELINE-TESTES.md");
const ARQUIVO_DIARIO = join(RAIZ, "docs", "relatorios", "DIARIO.md");
const ARQUIVO_SEGREDO = join(RAIZ, ".kilo", "hub-secret");
const ARQUIVO_AUTONOMIA_ESTADO = join(RAIZ, "docs", "autonomia", "estado.json");
const ARQUIVO_AUTONOMIA_LOG = join(RAIZ, "docs", "autonomia", "log.jsonl");
const ARQUIVO_AUTONOMIA_SEGREDO = join(RAIZ, ".kilo", "autonomia-secret");
const DIRETORIO_NEGOCIO = join(RAIZ, "docs", "negocio");
const ARQUIVO_NEGOCIO_OPORTUNIDADES = join(DIRETORIO_NEGOCIO, "oportunidades.json");
const ARQUIVO_NEGOCIO_METAS = join(DIRETORIO_NEGOCIO, "metas.json");
const ARQUIVO_NEGOCIO_PIPELINE = join(DIRETORIO_NEGOCIO, "pipeline.json");
const ARQUIVO_NEGOCIO_RESULTADOS = join(DIRETORIO_NEGOCIO, "resultados.json");
const DIRETORIO_DOCS = join(RAIZ, "docs");

const SESSAO_MS = 12 * 60 * 60 * 1000;
const TIMEOUT_SERVICO_MS = 1200;
const TIMEOUT_GIT_MS = 1500;
const TIMEOUT_IA_MS = 800;
const LIMITE_CORPO_JSON = 100 * 1024;
const LIMITE_DOCUMENTO_BYTES = 512 * 1024;
const LIMITE_CORPO_LOGIN = 10 * 1024;
const MAX_TENTATIVAS_LOGIN = 5;
const JANELA_LOGIN_MS = 60 * 1000;

const CABECALHOS_SEGURANCA = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
  "Content-Security-Policy":
    "default-src 'self'; style-src 'self'; script-src 'self'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'",
};

const TIPOS = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".map": "application/json; charset=utf-8",
};

class ErroHttp extends Error {
  constructor(status, mensagem) {
    super(mensagem);
    this.status = status;
  }
}

const PORTA = (() => {
  const bruta = Number.parseInt(process.env.HUB_PORTA ?? "8787", 10);
  return Number.isInteger(bruta) && bruta > 0 && bruta <= 65535 ? bruta : 8787;
})();

const SENHA = process.env.HUB_SENHA ?? "190289";
if (!process.env.HUB_SENHA) {
  console.warn("[hub] senha local padrão em uso; defina HUB_SENHA em produção.");
}

function carregarSegredo() {
  if (process.env.HUB_SECRET) return process.env.HUB_SECRET;
  try {
    if (existsSync(ARQUIVO_SEGREDO)) {
      const existente = readFileSync(ARQUIVO_SEGREDO, "utf8").trim();
      if (existente) return existente;
    }
    const novo = randomBytes(32).toString("hex");
    mkdirSync(dirname(ARQUIVO_SEGREDO), { recursive: true });
    writeFileSync(ARQUIVO_SEGREDO, `${novo}\n`, { mode: 0o600 });
    return novo;
  } catch (erro) {
    console.warn(
      "[hub] não foi possível gravar .kilo/hub-secret; usando segredo em memória (sessões caem ao reiniciar).",
      erro?.message ?? erro,
    );
    return randomBytes(32).toString("hex");
  }
}

const SEGREDO = carregarSegredo();

const tentativasLogin = new Map();

function responder(res, status, corpo = "", cabecalhos = {}) {
  const headers = {
    ...CABECALHOS_SEGURANCA,
    "Cache-Control": "no-store",
    ...cabecalhos,
  };
  res.writeHead(status, headers);
  res.end(corpo);
}

function responderJson(res, status, dados, cabecalhos = {}) {
  responder(res, status, JSON.stringify(dados), {
    "Content-Type": "application/json; charset=utf-8",
    ...cabecalhos,
  });
}

function redirecionar(res, local, cabecalhos = {}) {
  responder(res, 302, "", { Location: local, ...cabecalhos });
}

function metodoNaoPermitido(res, permitidos) {
  responder(res, 405, "Método não permitido.", {
    Allow: permitidos,
    "Content-Type": "text/plain; charset=utf-8",
  });
}

function lerCookies(req) {
  const mapa = {};
  const bruto = req.headers.cookie ?? "";
  for (const parte of bruto.split(";")) {
    const separador = parte.indexOf("=");
    if (separador === -1) continue;
    const nome = parte.slice(0, separador).trim();
    const valor = parte.slice(separador + 1).trim();
    try {
      mapa[nome] = decodeURIComponent(valor);
    } catch {
      mapa[nome] = valor;
    }
  }
  return mapa;
}

function autenticado(req) {
  const cookie = lerCookies(req).hub_sessao;
  return verificarSessao({ cookie, segredo: SEGREDO, agora: Date.now() });
}

function senhaConfere(fornecida) {
  const recebida = createHash("sha256").update(String(fornecida ?? "")).digest();
  const esperada = createHash("sha256").update(SENHA).digest();
  return timingSafeEqual(recebida, esperada);
}

function excedeuLimiteLogin(ip) {
  const agora = Date.now();
  const marcas = (tentativasLogin.get(ip) ?? []).filter((marca) => agora - marca < JANELA_LOGIN_MS);
  if (marcas.length >= MAX_TENTATIVAS_LOGIN) {
    tentativasLogin.set(ip, marcas);
    return true;
  }
  marcas.push(agora);
  tentativasLogin.set(ip, marcas);

  if (tentativasLogin.size > 1000) {
    for (const [chave, registro] of tentativasLogin) {
      if (!registro.some((marca) => agora - marca < JANELA_LOGIN_MS)) tentativasLogin.delete(chave);
    }
  }
  return false;
}

async function lerCorpo(req, limite) {
  const pedacos = [];
  let total = 0;
  for await (const pedaco of req) {
    total += pedaco.length;
    if (total > limite) throw new ErroHttp(413, "Corpo da requisição muito grande.");
    pedacos.push(pedaco);
  }
  return Buffer.concat(pedacos).toString("utf8");
}

async function lerJson(req) {
  const bruto = await lerCorpo(req, LIMITE_CORPO_JSON);
  if (bruto.trim() === "") return {};
  try {
    const dados = JSON.parse(bruto);
    if (!dados || typeof dados !== "object" || Array.isArray(dados)) {
      throw new ErroHttp(400, "O corpo deve ser um objeto JSON.");
    }
    return dados;
  } catch (erro) {
    if (erro instanceof ErroHttp) throw erro;
    throw new ErroHttp(400, "JSON inválido.");
  }
}

const executarArquivo = promisify(execFile);

function lerServicos() {
  const dados = JSON.parse(readFileSync(ARQUIVO_SERVICOS, "utf8"));
  if (!dados || !Array.isArray(dados.servicos)) {
    throw new Error("servicos.json inválido.");
  }
  return dados.servicos.map(normalizarServico);
}

function lerTexto(caminho) {
  try {
    return readFileSync(caminho, "utf8");
  } catch {
    return null;
  }
}

async function lerGitInfo() {
  try {
    const { stdout } = await executarArquivo("git", ["log", "-1", "--format=%h|%cd", "--date=iso"], {
      cwd: RAIZ,
      timeout: TIMEOUT_GIT_MS,
      maxBuffer: 64 * 1024,
    });
    const linha = String(stdout ?? "").trim();
    const separador = linha.indexOf("|");
    if (separador === -1) return { hash: linha || null, data: null };
    return {
      hash: linha.slice(0, separador).trim() || null,
      data: linha.slice(separador + 1).trim() || null,
    };
  } catch {
    return { hash: null, data: null };
  }
}

function listarDocumentosLaboratorio() {
  try {
    return readdirSync(DIRETORIO_LABORATORIO, { withFileTypes: true })
      .filter((entrada) => entrada.isFile() && entrada.name.toLowerCase().endsWith(".md"))
      .map((entrada) => entrada.name)
      .sort((a, b) => a.localeCompare(b, "pt-BR"));
  } catch {
    return [];
  }
}

const ROTULOS_CONTEXTO_DOCS = {
  design: "Design",
  constituicao: "Constituição",
  processo: "Processo",
  financeiro: "Financeiro",
  laboratorio: "Laboratório",
  autonomia: "Autonomia",
  conhecimento: "Conhecimento",
  agentes: "Agentes",
  contextos: "Contextos",
  negocio: "Negócio",
  aprovacoes: "Aprovações",
  relatorios: "Relatórios",
  educacao: "Educação",
  abacus: "Abacus",
  estado: "Estado",
  arquivo: "Arquivo",
};

const PASTAS_IGNORADAS_DOCS = new Set(["node_modules", ".git", ".next"]);

function rotuloContextoDocs(pasta) {
  if (!pasta) return "Geral";
  return ROTULOS_CONTEXTO_DOCS[pasta] ?? "Geral";
}

function limparMarkdownResumo(valor) {
  return String(valor)
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_~`]/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function extrairTituloResumo(conteudo) {
  const linhas = String(conteudo ?? "").split(/\r?\n/);
  let inicio = 0;

  if ((linhas[0] ?? "").trim() === "---") {
    const fim = linhas.findIndex((linha, indice) => indice > 0 && linha.trim() === "---");
    if (fim !== -1) inicio = fim + 1;
  }

  let titulo = "";
  let indiceTitulo = -1;
  let dentroDeCodigo = false;
  for (let i = inicio; i < linhas.length; i += 1) {
    const linha = linhas[i];
    if (/^```/.test(linha.trim())) {
      dentroDeCodigo = !dentroDeCodigo;
      continue;
    }
    if (dentroDeCodigo) continue;
    const achado = /^#\s+(.+?)\s*#*\s*$/.exec(linha);
    if (achado) {
      titulo = limparMarkdownResumo(achado[1]);
      indiceTitulo = i;
      break;
    }
  }

  const trecho = [];
  let iniciado = false;
  dentroDeCodigo = false;
  for (let i = indiceTitulo + 1; i < linhas.length; i += 1) {
    const linha = linhas[i];
    const aparada = linha.trim();
    if (/^```/.test(aparada)) {
      dentroDeCodigo = !dentroDeCodigo;
      continue;
    }
    if (dentroDeCodigo) continue;

    if (aparada === "") {
      if (iniciado) break;
      continue;
    }
    if (/^#{1,6}\s/.test(aparada)) {
      if (iniciado) break;
      continue;
    }
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(aparada)) continue;

    iniciado = true;
    trecho.push(aparada.replace(/^>\s?/, ""));
  }

  const resumoTexto = limparMarkdownResumo(trecho.join(" "));
  const resumo = resumoTexto.length > 200 ? `${resumoTexto.slice(0, 199).trimEnd()}…` : resumoTexto;
  return { titulo, resumo };
}

function caminhoDentroDe(alvo, base) {
  const prefixo = base.endsWith(sep) ? base : `${base}${sep}`;
  return alvo === base || alvo.startsWith(prefixo);
}

function listarDocumentosMd() {
  const documentos = [];

  const visitar = (diretorio) => {
    let entradas;
    try {
      entradas = readdirSync(diretorio, { withFileTypes: true });
    } catch {
      return;
    }

    for (const entrada of entradas) {
      if (entrada.isSymbolicLink()) continue;
      const completo = join(diretorio, entrada.name);

      if (entrada.isDirectory()) {
        if (PASTAS_IGNORADAS_DOCS.has(entrada.name)) continue;
        visitar(completo);
        continue;
      }

      if (!entrada.isFile()) continue;
      if (!entrada.name.toLowerCase().endsWith(".md")) continue;

      let info;
      try {
        info = statSync(completo);
      } catch {
        continue;
      }

      let conteudo = "";
      try {
        conteudo = readFileSync(completo, "utf8");
      } catch {
        conteudo = "";
      }

      const relativo = relative(RAIZ, completo).split(sep).join("/");
      const partes = relative(DIRETORIO_DOCS, completo).split(sep);
      const pasta = partes.length > 1 ? partes[0] : "";
      const { titulo, resumo } = extrairTituloResumo(conteudo);

      documentos.push({
        caminho: relativo,
        nome: entrada.name,
        pasta: pasta || "raiz",
        contexto: rotuloContextoDocs(pasta),
        titulo: titulo || entrada.name,
        resumo,
        tamanhoBytes: info.size,
        modificadoEm: info.mtime.toISOString(),
        arquivado: pasta === "arquivo",
      });
    }
  };

  visitar(DIRETORIO_DOCS);

  documentos.sort((a, b) => {
    const diferenca = b.modificadoEm.localeCompare(a.modificadoEm);
    return diferenca !== 0 ? diferenca : a.caminho.localeCompare(b.caminho, "pt-BR");
  });

  return documentos;
}

function resolverDocumentoDocs(pedido) {
  const valor = typeof pedido === "string" ? pedido.trim() : "";
  if (valor === "") {
    throw new ErroHttp(400, 'Informe o caminho do documento em "caminho".');
  }
  if (valor.includes("\0") || valor.includes("\\") || isAbsolute(valor)) {
    throw new ErroHttp(400, "Caminho de documento inválido.");
  }

  const segmentos = valor.split("/");
  if (segmentos.some((segmento) => segmento === "..")) {
    throw new ErroHttp(400, "Caminho de documento inválido.");
  }
  if (segmentos[0] !== "docs") {
    throw new ErroHttp(400, "O documento precisa estar dentro de docs/.");
  }

  const alvo = resolve(RAIZ, valor);
  if (!caminhoDentroDe(alvo, DIRETORIO_DOCS)) {
    throw new ErroHttp(400, "Caminho de documento inválido.");
  }

  let real;
  try {
    real = realpathSync(alvo);
  } catch (erro) {
    if (erro?.code === "ENOENT") throw new ErroHttp(404, "Documento não encontrado.");
    throw new ErroHttp(400, "Caminho de documento inválido.");
  }

  let docsReal;
  try {
    docsReal = realpathSync(DIRETORIO_DOCS);
  } catch {
    docsReal = DIRETORIO_DOCS;
  }
  if (!caminhoDentroDe(real, docsReal)) {
    throw new ErroHttp(400, "Caminho de documento inválido.");
  }

  let info;
  try {
    info = statSync(real);
  } catch {
    throw new ErroHttp(404, "Documento não encontrado.");
  }
  if (!info.isFile()) throw new ErroHttp(404, "Documento não encontrado.");
  if (info.size > LIMITE_DOCUMENTO_BYTES) {
    throw new ErroHttp(413, "Documento grande demais para abrir no painel (limite de 512 KB).");
  }

  let conteudo;
  try {
    conteudo = readFileSync(real, "utf8");
  } catch {
    throw new ErroHttp(404, "Documento não encontrado.");
  }

  return {
    caminho: relative(RAIZ, real).split(sep).join("/"),
    conteudo,
  };
}

function alvoPublico(caminho) {
  const relativo = caminho.replace(/^\/public\/?/, "");
  if (relativo.includes("\0")) return null;
  let decodificado;
  try {
    decodificado = decodeURIComponent(relativo);
  } catch {
    return null;
  }
  if (decodificado.includes("\0")) return null;
  const alvo = resolve(PUBLICO, decodificado);
  const prefixo = PUBLICO.endsWith(sep) ? PUBLICO : `${PUBLICO}${sep}`;
  if (alvo !== PUBLICO && !alvo.startsWith(prefixo)) return null;
  return alvo;
}

function servirArquivo(res, alvo) {
  let conteudo;
  try {
    if (!statSync(alvo).isFile()) throw new Error("não é arquivo");
    conteudo = readFileSync(alvo);
  } catch {
    responder(res, 404, "Arquivo não encontrado.", {
      "Content-Type": "text/plain; charset=utf-8",
    });
    return;
  }
  const tipo = TIPOS[extname(alvo).toLowerCase()] ?? "application/octet-stream";
  responder(res, 200, conteudo, {
    "Content-Type": tipo,
    "Content-Length": String(conteudo.length),
  });
}

async function tratarLoginPost(req, res) {
  const ip = req.socket.remoteAddress ?? "local";
  if (excedeuLimiteLogin(ip)) {
    responder(res, 429, "Muitas tentativas. Aguarde um minuto.", {
      "Content-Type": "text/plain; charset=utf-8",
      "Retry-After": "60",
    });
    return;
  }

  const bruto = await lerCorpo(req, LIMITE_CORPO_LOGIN);
  const senha = new URLSearchParams(bruto).get("senha") ?? "";

  if (!senhaConfere(senha)) {
    redirecionar(res, "/login?erro=1");
    return;
  }

  tentativasLogin.delete(ip);
  const cookie = criarSessao({ segredo: SEGREDO, ttlMs: SESSAO_MS, agora: Date.now() });
  redirecionar(res, "/", {
    "Set-Cookie": `hub_sessao=${cookie}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${Math.floor(SESSAO_MS / 1000)}`,
  });
}

function lerRegistroJson(caminho, rotulo) {
  let bruto;
  try {
    bruto = readFileSync(caminho, "utf8");
  } catch {
    throw new ErroHttp(500, `Não consegui ler ${rotulo}.`);
  }

  let dados;
  try {
    dados = JSON.parse(bruto);
  } catch {
    throw new ErroHttp(500, `${rotulo} está com JSON inválido.`);
  }

  if (!dados || typeof dados !== "object") {
    throw new ErroHttp(500, `${rotulo} inválido.`);
  }
  return dados;
}

function gravarJsonAtomico(caminho, dados, rotulo) {
  const conteudo = `${JSON.stringify(dados, null, 2)}\n`;
  mkdirSync(dirname(caminho), { recursive: true });

  if (existsSync(caminho)) {
    try {
      copyFileSync(caminho, `${caminho}.bak`);
    } catch {
      throw new ErroHttp(500, `Não consegui criar o backup de ${rotulo}.`);
    }
  }

  const temporario = `${caminho}.${process.pid}.${randomBytes(6).toString("hex")}.tmp`;
  try {
    writeFileSync(temporario, conteudo, "utf8");
    renameSync(temporario, caminho);
  } catch {
    try {
      rmSync(temporario, { force: true });
    } catch {}
    throw new ErroHttp(500, `Não consegui gravar ${rotulo}.`);
  }
}

function dataDeHoje() {
  return new Date().toISOString().slice(0, 10);
}

function lerPipelineNegocios() {
  const dados = lerJsonSeguro(ARQUIVO_NEGOCIO_PIPELINE, null);
  const base = dados && typeof dados === "object" && !Array.isArray(dados) ? dados : {};
  return {
    ...base,
    atualizadoEm: typeof base.atualizadoEm === "string" ? base.atualizadoEm : null,
    leads: Array.isArray(base.leads)
      ? base.leads.filter((lead) => lead && typeof lead === "object" && !Array.isArray(lead))
      : [],
  };
}

function lerNegociosDados() {
  const oportunidades = lerJsonSeguro(ARQUIVO_NEGOCIO_OPORTUNIDADES, null);
  const metas = lerJsonSeguro(ARQUIVO_NEGOCIO_METAS, null);
  const resultados = lerJsonSeguro(ARQUIVO_NEGOCIO_RESULTADOS, null);

  return {
    oportunidades:
      oportunidades && typeof oportunidades === "object" && !Array.isArray(oportunidades)
        ? oportunidades
        : { atualizadoEm: null, itens: [] },
    metas:
      metas && typeof metas === "object" && !Array.isArray(metas)
        ? metas
        : { atualizadoEm: null, metas: {}, pilotos: [] },
    pipeline: lerPipelineNegocios(),
    resultados:
      resultados && typeof resultados === "object" && !Array.isArray(resultados)
        ? resultados
        : {
            atualizadoEm: null,
            clientesAtivos: 0,
            agenciasAtivas: 0,
            mrrCentavos: 0,
            setupRecebidoCentavos: 0,
            churnPercent: null,
            observacao: "",
          },
  };
}

function lerEstadoAutonomia() {
  return lerJsonSeguro(ARQUIVO_AUTONOMIA_ESTADO, null);
}

function lerLogAutonomia(limite = 20) {
  const bruto = lerTexto(ARQUIVO_AUTONOMIA_LOG);
  if (!bruto) return [];
  const linhas = bruto.split(/\r?\n/).filter((linha) => linha.trim() !== "");
  const ultimas = linhas.slice(-Math.max(0, limite));
  const saida = [];
  for (const linha of ultimas) {
    try {
      const dados = JSON.parse(linha);
      if (dados && typeof dados === "object" && !Array.isArray(dados)) {
        saida.push(normalizarEntradaLogAutonomia(dados));
      }
    } catch {}
  }
  return saida;
}

function verificarChaveAutonomia() {
  const caminho = ".kilo/autonomia-secret";
  try {
    const info = statSync(ARQUIVO_AUTONOMIA_SEGREDO);
    const arquivo = info.isFile();
    return {
      presente: arquivo,
      caminho,
      permissaoOk: arquivo && (info.mode & 0o777) === 0o600,
    };
  } catch {
    return { presente: false, caminho, permissaoOk: false };
  }
}

function registrarEventoAutonomia(entrada) {
  try {
    registrarLogAutonomia(ARQUIVO_AUTONOMIA_LOG, {
      quem: "dono",
      custoCentavos: 0,
      ...entrada,
    });
  } catch (erro) {
    console.error("[hub] não consegui registrar no log de autonomia:", erro?.message ?? erro);
  }
}

function responderErroEdicao(res, resultado) {
  if (resultado.erro === "nao_encontrada") {
    responderJson(res, 404, { erro: "nao_encontrada" });
    return true;
  }
  if (resultado.erro === "validacao") {
    responderJson(res, 400, { erro: "validacao", campo: resultado.campo });
    return true;
  }
  return false;
}

async function tratarApi(req, res, caminho, url = null) {
  if (!autenticado(req)) {
    responderJson(res, 401, { erro: "Não autenticado." });
    return;
  }

  if (caminho === "/api/documentos") {
    if (req.method !== "GET") return metodoNaoPermitido(res, "GET");
    const documentos = listarDocumentosMd();
    responderJson(res, 200, {
      geradoEm: new Date().toISOString(),
      total: documentos.length,
      documentos,
    });
    return;
  }

  if (caminho === "/api/documentos/conteudo") {
    if (req.method !== "GET") return metodoNaoPermitido(res, "GET");
    const parametros = url?.searchParams ?? new URL(req.url ?? "/", "http://127.0.0.1").searchParams;
    const documento = resolverDocumentoDocs(parametros.get("caminho"));
    responderJson(res, 200, documento);
    return;
  }

  if (caminho === "/api/autonomia") {
    if (req.method !== "GET") return metodoNaoPermitido(res, "GET");
    const estado = lerEstadoAutonomia();
    const log = lerLogAutonomia(20);
    responderJson(res, 200, {
      estado,
      resumo: resumirAutonomia(estado, log),
      log,
      chave: verificarChaveAutonomia(),
    });
    return;
  }

  if (caminho === "/api/autonomia/pausar") {
    if (req.method !== "POST") return metodoNaoPermitido(res, "POST");
    const corpo = await lerJson(req);
    const estado = lerRegistroJson(ARQUIVO_AUTONOMIA_ESTADO, "docs/autonomia/estado.json");
    const novo = pausarAutonomia(estado, { motivo: corpo.motivo, agora: Date.now() });
    gravarJsonAtomico(ARQUIVO_AUTONOMIA_ESTADO, novo, "docs/autonomia/estado.json");
    registrarEventoAutonomia({
      acao: "pausar_autonomia",
      resultado: "ok",
      motivo: novo.motivo,
    });
    responderJson(res, 200, { ok: true, estado: novo });
    return;
  }

  if (caminho === "/api/autonomia/retomar") {
    if (req.method !== "POST") return metodoNaoPermitido(res, "POST");
    const estado = lerRegistroJson(ARQUIVO_AUTONOMIA_ESTADO, "docs/autonomia/estado.json");
    const resultado = retomarAutonomia(estado, { agora: Date.now() });
    if (!resultado.ok) {
      registrarEventoAutonomia({
        acao: "retomar_autonomia",
        resultado: "bloqueado",
        motivo: resultado.motivo,
      });
      responderJson(res, 400, { erro: resultado.motivo, motivo: resultado.motivo });
      return;
    }
    gravarJsonAtomico(ARQUIVO_AUTONOMIA_ESTADO, resultado.estado, "docs/autonomia/estado.json");
    registrarEventoAutonomia({ acao: "retomar_autonomia", resultado: "ok" });
    responderJson(res, 200, { ok: true, estado: resultado.estado });
    return;
  }

  if (caminho === "/api/autonomia/tarefas") {
    if (req.method !== "POST") return metodoNaoPermitido(res, "POST");
    const corpo = await lerJson(req);
    let tarefa;
    try {
      tarefa = normalizarTarefaAutonomia(
        {
          titulo: corpo.titulo,
          descricao: corpo.descricao,
          tipo: corpo.tipo,
          risco: corpo.risco,
        },
        Date.now(),
      );
    } catch (erro) {
      throw new ErroHttp(400, erro?.message ?? "Tarefa inválida.");
    }
    const estado = lerRegistroJson(ARQUIVO_AUTONOMIA_ESTADO, "docs/autonomia/estado.json");
    const tarefas = Array.isArray(estado.tarefas) ? estado.tarefas : [];
    const novo = {
      ...estado,
      tarefas: [...tarefas, tarefa],
      atualizadoEm: tarefa.criadoEm,
    };
    gravarJsonAtomico(ARQUIVO_AUTONOMIA_ESTADO, novo, "docs/autonomia/estado.json");
    registrarEventoAutonomia({
      acao: "criar_tarefa",
      tarefa: tarefa.id,
      risco: tarefa.risco,
      status: "proposta",
      resultado: "ok",
    });
    responderJson(res, 201, { tarefa, estado: novo });
    return;
  }

  if (caminho === "/api/autonomia/orcamento") {
    if (req.method !== "PUT") return metodoNaoPermitido(res, "PUT");
    const corpo = await lerJson(req);
    const estado = lerRegistroJson(ARQUIVO_AUTONOMIA_ESTADO, "docs/autonomia/estado.json");
    const resultado = atualizarOrcamentoAutonomia(estado, {
      tetoDiarioCentavos: corpo.tetoDiarioCentavos,
      tetoMensalCentavos: corpo.tetoMensalCentavos,
      agora: Date.now(),
    });
    if (!resultado.ok) {
      responderJson(res, 400, {
        erro: resultado.motivo,
        motivo: resultado.motivo,
        campo: resultado.campo ?? null,
      });
      return;
    }
    gravarJsonAtomico(ARQUIVO_AUTONOMIA_ESTADO, resultado.estado, "docs/autonomia/estado.json");
    registrarEventoAutonomia({
      acao: "atualizar_orcamento",
      resultado: "ok",
      tetoDiarioCentavos: resultado.orcamento.tetoDiarioCentavos,
      tetoMensalCentavos: resultado.orcamento.tetoMensalCentavos,
    });
    responderJson(res, 200, {
      ok: true,
      orcamento: resultado.orcamento,
      estado: resultado.estado,
    });
    return;
  }

  const rotaTarefaAutonomia = /^\/api\/autonomia\/tarefas\/([^/]+)\/(aprovar|rejeitar)$/.exec(
    caminho,
  );
  if (rotaTarefaAutonomia) {
    if (req.method !== "POST") return metodoNaoPermitido(res, "POST");
    let id;
    try {
      id = decodeURIComponent(rotaTarefaAutonomia[1]);
    } catch {
      throw new ErroHttp(400, "Identificador inválido.");
    }
    const corpo = await lerJson(req);
    const estado = lerRegistroJson(ARQUIVO_AUTONOMIA_ESTADO, "docs/autonomia/estado.json");
    const acao = rotaTarefaAutonomia[2];
    const resultado =
      acao === "aprovar"
        ? aprovarTarefaAutonomia(estado, { id, agora: Date.now() })
        : rejeitarTarefaAutonomia(estado, {
            id,
            observacao: corpo.observacao,
            agora: Date.now(),
          });
    if (!resultado.ok) {
      const status = resultado.codigo === "nao_encontrada" ? 404 : 400;
      registrarEventoAutonomia({
        acao: `${acao}_tarefa`,
        tarefa: id,
        resultado: "bloqueado",
        motivo: resultado.motivo,
      });
      responderJson(res, status, { erro: resultado.motivo, motivo: resultado.motivo });
      return;
    }
    gravarJsonAtomico(ARQUIVO_AUTONOMIA_ESTADO, resultado.estado, "docs/autonomia/estado.json");
    registrarEventoAutonomia({
      acao: `${acao}_tarefa`,
      tarefa: id,
      risco: resultado.tarefa.risco,
      resultado: "ok",
    });
    responderJson(res, 200, {
      ok: true,
      tarefa: resultado.tarefa,
      estado: resultado.estado,
    });
    return;
  }

  if (caminho === "/api/compass") {
    if (req.method !== "GET") return metodoNaoPermitido(res, "GET");
    const aprovacoes = lerAprovacoes(ARQUIVO_APROVACOES);
    const estado = lerEstadoAutonomia();
    const passos = montarPassosCompass(aprovacoes, estado?.tarefas);
    responderJson(res, 200, {
      geradoEm: new Date().toISOString(),
      passos,
      resumo: resumirCompass(passos),
    });
    return;
  }

  if (caminho === "/api/laboratorio") {
    if (req.method !== "GET") return metodoNaoPermitido(res, "GET");

    const existeOrcamento = existsSync(ARQUIVO_LAB_ORCAMENTO);
    const existeRadar = existsSync(ARQUIVO_LAB_RADAR);
    const orcamento = lerJsonSeguro(ARQUIVO_LAB_ORCAMENTO, null);
    const radar = lerJsonSeguro(ARQUIVO_LAB_RADAR, null);
    const [modelos, documentos] = await Promise.all([checarPortasIa({ timeoutMs: TIMEOUT_IA_MS }), listarDocumentosLaboratorio()]);
    const avisos = [];

    if (!existeOrcamento) {
      avisos.push("O chefe ainda não preencheu docs/laboratorio/orcamento.json.");
    } else if (!orcamento) {
      avisos.push("Não consegui ler docs/laboratorio/orcamento.json. Confira se o JSON está válido.");
    }

    if (!existeRadar) {
      avisos.push("O chefe ainda não preencheu docs/laboratorio/radar.json.");
    } else if (!radar) {
      avisos.push("Não consegui ler docs/laboratorio/radar.json. Confira se o JSON está válido.");
    }

    responderJson(
      res,
      200,
      montarLaboratorio({
        orcamento,
        radar,
        modelos,
        documentos,
        aviso: avisos.join(" "),
      }),
    );
    return;
  }

  if (caminho === "/api/negocios") {
    if (req.method !== "GET") return metodoNaoPermitido(res, "GET");
    const dados = lerNegociosDados();
    responderJson(res, 200, {
      ...dados,
      resumo: resumirNegocios(dados),
    });
    return;
  }

  if (caminho === "/api/negocios/leads") {
    if (req.method !== "POST") return metodoNaoPermitido(res, "POST");
    const corpo = await lerJson(req);
    let lead;
    try {
      lead = normalizarLead(corpo, Date.now());
    } catch (erro) {
      throw new ErroHttp(400, erro?.message ?? "Lead inválido.");
    }

    const pipeline = lerPipelineNegocios();
    const ids = new Set(
      pipeline.leads
        .map((item) => (typeof item.id === "string" ? item.id : ""))
        .filter(Boolean),
    );
    if (ids.has(lead.id)) {
      let sufixo = 2;
      while (ids.has(`${lead.id}-${sufixo}`)) sufixo += 1;
      lead = { ...lead, id: `${lead.id}-${sufixo}` };
    }

    const novo = {
      ...pipeline,
      atualizadoEm: dataDeHoje(),
      leads: [...pipeline.leads, lead],
    };
    gravarJsonAtomico(ARQUIVO_NEGOCIO_PIPELINE, novo, "docs/negocio/pipeline.json");
    responderJson(res, 201, { lead, pipeline: novo });
    return;
  }

  if (caminho === "/api/negocios/resultados") {
    if (req.method !== "PUT") return metodoNaoPermitido(res, "PUT");
    const corpo = await lerJson(req);
    const atual = lerJsonSeguro(ARQUIVO_NEGOCIO_RESULTADOS, null);
    const novo = {
      atualizadoEm: dataDeHoje(),
      clientesAtivos: 0,
      agenciasAtivas: 0,
      mrrCentavos: 0,
      setupRecebidoCentavos: 0,
      churnPercent: null,
      observacao: "Preencher com dados reais; zero aqui significa ainda não medido.",
      ...(atual && typeof atual === "object" && !Array.isArray(atual) ? atual : {}),
    };

    for (const campo of [
      "clientesAtivos",
      "agenciasAtivas",
      "mrrCentavos",
      "setupRecebidoCentavos",
    ]) {
      if (!Object.prototype.hasOwnProperty.call(corpo, campo)) continue;
      const valor = corpo[campo];
      if (!Number.isInteger(valor) || valor < 0) {
        throw new ErroHttp(
          400,
          `Campo "${campo}" deve ser um inteiro maior ou igual a zero.`,
        );
      }
      novo[campo] = valor;
    }

    if (Object.prototype.hasOwnProperty.call(corpo, "churnPercent")) {
      const churn = corpo.churnPercent;
      if (
        churn !== null &&
        !(typeof churn === "number" && Number.isFinite(churn) && churn >= 0 && churn <= 100)
      ) {
        throw new ErroHttp(
          400,
          'Campo "churnPercent" deve ser nulo ou um número entre 0 e 100.',
        );
      }
      novo.churnPercent = churn === null ? null : Math.round(churn * 10) / 10;
    }

    novo.atualizadoEm = dataDeHoje();
    gravarJsonAtomico(ARQUIVO_NEGOCIO_RESULTADOS, novo, "docs/negocio/resultados.json");
    responderJson(res, 200, { resultados: novo });
    return;
  }

  const rotaLead = /^\/api\/negocios\/leads\/([^/]+)$/.exec(caminho);
  if (rotaLead) {
    if (req.method !== "PUT") return metodoNaoPermitido(res, "PUT");
    let id;
    try {
      id = decodeURIComponent(rotaLead[1]);
    } catch {
      throw new ErroHttp(400, "Identificador inválido.");
    }

    const pipeline = lerPipelineNegocios();
    const indice = pipeline.leads.findIndex(
      (item) => typeof item.id === "string" && item.id === id,
    );
    if (indice === -1) throw new ErroHttp(404, "Lead não encontrado.");

    const corpo = await lerJson(req);
    const atual = pipeline.leads[indice];
    const candidato = { ...atual };
    for (const campo of [
      "nome",
      "segmento",
      "contato",
      "etapa",
      "valorEstimadoCentavos",
      "proximoPasso",
      "observacao",
    ]) {
      if (Object.prototype.hasOwnProperty.call(corpo, campo)) {
        candidato[campo] = corpo[campo];
      }
    }

    const validacao = validarLead(candidato);
    if (!validacao.ok) throw new ErroHttp(400, validacao.erro);

    const agora = Date.now();
    let atualizado;
    if (candidato.etapa !== atual.etapa) {
      const alvo = candidato.etapa;
      try {
        atualizado = avancarEtapa(
          { ...candidato, etapa: atual.etapa },
          alvo,
          agora,
        );
      } catch (erro) {
        throw new ErroHttp(400, erro?.message ?? "Transição inválida.");
      }
    } else {
      atualizado = { ...candidato, atualizadoEm: new Date(agora).toISOString() };
    }
    atualizado.id = atual.id;
    atualizado.criadoEm = atual.criadoEm;

    const novo = {
      ...pipeline,
      atualizadoEm: dataDeHoje(),
      leads: pipeline.leads.map((item, posicao) =>
        posicao === indice ? atualizado : item,
      ),
    };
    gravarJsonAtomico(ARQUIVO_NEGOCIO_PIPELINE, novo, "docs/negocio/pipeline.json");
    responderJson(res, 200, { lead: atualizado, pipeline: novo });
    return;
  }

  if (caminho === "/api/financeiro") {
    if (req.method !== "GET") return metodoNaoPermitido(res, "GET");
    const existe = existsSync(ARQUIVO_FINANCEIRO);
    const dados = lerJsonSeguro(ARQUIVO_FINANCEIRO, null);
    const assinaturas = Array.isArray(dados)
      ? dados
      : Array.isArray(dados?.assinaturas)
        ? dados.assinaturas
        : [];
    const resposta = {
      atualizadoEm: typeof dados?.atualizadoEm === "string" ? dados.atualizadoEm : null,
      assinaturas,
      resumo: resumirFinanceiro(dados),
    };
    if (!existe) {
      resposta.aviso = "O chefe ainda não preencheu docs/financeiro/assinaturas.json.";
    } else if (!dados) {
      resposta.aviso = "Não consegui ler docs/financeiro/assinaturas.json. Confira se o JSON está válido.";
    }
    responderJson(res, 200, resposta);
    return;
  }

  if (caminho === "/api/frentes") {
    if (req.method !== "GET") return metodoNaoPermitido(res, "GET");
    const existe = existsSync(ARQUIVO_FRENTES);
    const dados = lerJsonSeguro(ARQUIVO_FRENTES, null);
    const resposta = {
      atualizadoEm: typeof dados?.atualizadoEm === "string" ? dados.atualizadoEm : null,
      frentes: Array.isArray(dados?.frentes) ? dados.frentes : [],
    };
    if (!existe) {
      resposta.aviso = "O chefe ainda não preencheu docs/estado/frentes.json.";
    } else if (!dados) {
      resposta.aviso = "Não consegui ler docs/estado/frentes.json. Confira se o JSON está válido.";
    }
    responderJson(res, 200, resposta);
    return;
  }

  const rotaAssinatura = /^\/api\/financeiro\/assinaturas\/([^/]+)$/.exec(caminho);
  if (rotaAssinatura) {
    if (req.method !== "PUT") return metodoNaoPermitido(res, "PUT");
    let id;
    try {
      id = decodeURIComponent(rotaAssinatura[1]);
    } catch {
      throw new ErroHttp(400, "Identificador inválido.");
    }
    const dados = lerRegistroJson(ARQUIVO_FINANCEIRO, "docs/financeiro/assinaturas.json");
    const corpo = await lerJson(req);
    const resultado = atualizarAssinatura(dados, { id, campos: corpo, agora: Date.now() });
    if (responderErroEdicao(res, resultado)) return;
    gravarJsonAtomico(ARQUIVO_FINANCEIRO, resultado.dados, "docs/financeiro/assinaturas.json");
    responderJson(res, 200, { assinatura: resultado.assinatura });
    return;
  }

  const rotaFrente = /^\/api\/frentes\/([^/]+)$/.exec(caminho);
  if (rotaFrente) {
    if (req.method !== "PUT") return metodoNaoPermitido(res, "PUT");
    let id;
    try {
      id = decodeURIComponent(rotaFrente[1]);
    } catch {
      throw new ErroHttp(400, "Identificador inválido.");
    }
    const dados = lerRegistroJson(ARQUIVO_FRENTES, "docs/estado/frentes.json");
    const corpo = await lerJson(req);
    const resultado = atualizarFrente(dados, { id, campos: corpo, agora: Date.now() });
    if (responderErroEdicao(res, resultado)) return;
    gravarJsonAtomico(ARQUIVO_FRENTES, resultado.dados, "docs/estado/frentes.json");
    responderJson(res, 200, { frente: resultado.frente });
    return;
  }

  if (caminho === "/api/sinais") {
    if (req.method !== "GET") return metodoNaoPermitido(res, "GET");
    const servicos = lerServicos();
    const [resultados, gitInfo] = await Promise.all([
      Promise.allSettled(
        servicos.map((servico) => checarServico(servico, { timeoutMs: TIMEOUT_SERVICO_MS })),
      ),
      lerGitInfo(),
    ]);
    const servicosStatus = resultados.map((resultado, indice) => {
      const base = { id: servicos[indice].id, nome: servicos[indice].nome };
      if (resultado.status === "fulfilled") return { ...base, ...resultado.value };
      return {
        ...base,
        status: "fora",
        latenciaMs: null,
        verificadoEm: new Date().toISOString(),
      };
    });
    responderJson(
      res,
      200,
      montarSinais({
        servicosStatus,
        gitInfo,
        baseline: lerTexto(ARQUIVO_BASELINE),
        diario: lerTexto(ARQUIVO_DIARIO),
      }),
    );
    return;
  }

  if (caminho === "/api/status") {
    if (req.method !== "GET") return metodoNaoPermitido(res, "GET");
    const servicos = lerServicos();
    const resultados = await Promise.allSettled(
      servicos.map((servico) => checarServico(servico, { timeoutMs: TIMEOUT_SERVICO_MS })),
    );
    const respostas = resultados.map((resultado, indice) =>
      resultado.status === "fulfilled"
        ? resultado.value
        : {
            id: servicos[indice].id,
            status: "fora",
            latenciaMs: null,
            verificadoEm: new Date().toISOString(),
          },
    );
    responderJson(res, 200, { servicos: respostas });
    return;
  }

  if (caminho === "/api/servicos") {
    if (req.method !== "GET") return metodoNaoPermitido(res, "GET");
    responderJson(res, 200, { servicos: lerServicos() });
    return;
  }

  if (caminho === "/api/aprovacoes") {
    if (req.method === "GET") {
      responderJson(res, 200, lerAprovacoes(ARQUIVO_APROVACOES));
      return;
    }
    if (req.method === "POST") {
      const corpo = await lerJson(req);
      const dados = lerAprovacoes(ARQUIVO_APROVACOES);
      let novos;
      try {
        novos = novoItemAprovacao(
          dados,
          {
            titulo: corpo.titulo,
            descricao: corpo.descricao,
            url: corpo.url,
            checklist: corpo.checklist,
          },
          Date.now(),
        );
      } catch (erro) {
        throw new ErroHttp(400, erro?.message ?? "Dados inválidos.");
      }
      gravarAprovacoes(ARQUIVO_APROVACOES, novos);
      responderJson(res, 201, novos.itens[novos.itens.length - 1]);
      return;
    }
    return metodoNaoPermitido(res, "GET, POST");
  }

  const decisao = /^\/api\/aprovacoes\/([^/]+)\/(aprovar|rejeitar)$/.exec(caminho);
  if (decisao) {
    if (req.method !== "POST") return metodoNaoPermitido(res, "POST");
    let id;
    try {
      id = decodeURIComponent(decisao[1]);
    } catch {
      throw new ErroHttp(400, "Identificador inválido.");
    }
    const corpo = await lerJson(req);
    const dados = lerAprovacoes(ARQUIVO_APROVACOES);
    const novos = decidirAprovacao(dados, {
      id,
      decisao: decisao[2],
      observacao: corpo.observacao,
      agora: Date.now(),
    });
    if (novos.erro) throw new ErroHttp(404, novos.erro);
    gravarAprovacoes(ARQUIVO_APROVACOES, novos);
    responderJson(res, 200, novos.itens.find((item) => item.id === id));
    return;
  }

  responderJson(res, 404, { erro: "Rota de API não encontrada." });
}

async function tratarRequisicao(req, res, url) {
  const caminho = url.pathname;

  if (caminho === "/health") {
    if (req.method !== "GET" && req.method !== "HEAD") return metodoNaoPermitido(res, "GET, HEAD");
    responderJson(res, 200, { ok: true });
    return;
  }

  if (caminho.startsWith("/api/")) {
    await tratarApi(req, res, caminho, url);
    return;
  }

  if (caminho === "/aprovacoes" || caminho === "/aprovacoes/") {
    res.writeHead(302, { Location: "/" });
    res.end();
    return;
  }

  if (caminho === "/mapa" || caminho === "/mapa/") {
    if (req.method !== "GET" && req.method !== "HEAD") return metodoNaoPermitido(res, "GET, HEAD");
    servirArquivo(res, join(PUBLICO, "prototipos", "mapa-links", "index.html"));
    return;
  }

  if (caminho === "/area-cliente" || caminho === "/area-cliente/") {
    if (req.method !== "GET" && req.method !== "HEAD") return metodoNaoPermitido(res, "GET, HEAD");
    servirArquivo(res, join(PUBLICO, "prototipos", "area-cliente", "index.html"));
    return;
  }

  if (caminho === "/super-agente" || caminho === "/super-agente/") {
    res.writeHead(302, { Location: "/gabinete" });
    res.end();
    return;
  }

  if (caminho === "/gabinete" || caminho === "/gabinete/") {
    if (req.method !== "GET" && req.method !== "HEAD") return metodoNaoPermitido(res, "GET, HEAD");
    servirArquivo(res, join(PUBLICO, "prototipos", "gabinete", "index.html"));
    return;
  }

  if (caminho === "/atelie" || caminho === "/atelie/") {
    res.writeHead(302, { Location: "/origin" });
    res.end();
    return;
  }

  if (caminho === "/origin" || caminho === "/origin/") {
    if (req.method !== "GET" && req.method !== "HEAD") return metodoNaoPermitido(res, "GET, HEAD");
    servirArquivo(res, join(PUBLICO, "prototipos", "origin", "index.html"));
    return;
  }

  if (caminho === "/agencia" || caminho === "/agencia/") {
    if (req.method !== "GET" && req.method !== "HEAD") return metodoNaoPermitido(res, "GET, HEAD");
    servirArquivo(res, join(PUBLICO, "prototipos", "agencia", "index.html"));
    return;
  }

  if (caminho === "/prancha" || caminho === "/prancha/") {
    if (req.method !== "GET" && req.method !== "HEAD") return metodoNaoPermitido(res, "GET, HEAD");
    servirArquivo(res, join(PUBLICO, "prototipos", "painel-vivo", "index.html"));
    return;
  }

  if (caminho === "/conceito" || caminho === "/conceito/") {
    if (req.method !== "GET" && req.method !== "HEAD") return metodoNaoPermitido(res, "GET, HEAD");
    servirArquivo(res, join(PUBLICO, "prototipos", "conceito-zero", "index.html"));
    return;
  }

  if (caminho === "/modulos" || caminho === "/modulos/") {
    if (req.method !== "GET" && req.method !== "HEAD") return metodoNaoPermitido(res, "GET, HEAD");
    servirArquivo(res, join(PUBLICO, "prototipos", "modulos-zero", "index.html"));
    return;
  }

  if (caminho === "/pranchas" || caminho === "/pranchas/") {
    if (req.method !== "GET" && req.method !== "HEAD") return metodoNaoPermitido(res, "GET, HEAD");
    servirArquivo(res, join(PUBLICO, "prototipos", "pranchas-zero", "index.html"));
    return;
  }

  if (caminho === "/p1-home" || caminho === "/p1-home/") {
    if (req.method !== "GET" && req.method !== "HEAD") return metodoNaoPermitido(res, "GET, HEAD");
    servirArquivo(res, join(PUBLICO, "prototipos", "p1-home", "index.html"));
    return;
  }

  if (caminho === "/home-oficial" || caminho === "/home-oficial/") {
    if (req.method !== "GET" && req.method !== "HEAD") return metodoNaoPermitido(res, "GET, HEAD");
    servirArquivo(res, join(PUBLICO, "prototipos", "home-oficial", "index.html"));
    return;
  }

  if (caminho === "/lancamentos" || caminho === "/lancamentos/") {
    if (req.method !== "GET" && req.method !== "HEAD") return metodoNaoPermitido(res, "GET, HEAD");
    servirArquivo(res, join(PUBLICO, "prototipos", "lancamentos-zero", "index.html"));
    return;
  }

  if (caminho === "/monetizacao" || caminho === "/monetizacao/") {
    if (req.method !== "GET" && req.method !== "HEAD") return metodoNaoPermitido(res, "GET, HEAD");
    servirArquivo(res, join(PUBLICO, "prototipos", "monetizacao-zero", "index.html"));
    return;
  }

  if (caminho === "/login") {
    if (req.method === "GET" || req.method === "HEAD") {
      if (autenticado(req)) {
        redirecionar(res, "/");
        return;
      }
      servirArquivo(res, join(PUBLICO, "login.html"));
      return;
    }
    if (req.method === "POST") {
      await tratarLoginPost(req, res);
      return;
    }
    return metodoNaoPermitido(res, "GET, HEAD, POST");
  }

  if (caminho === "/logout") {
    if (req.method !== "POST") return metodoNaoPermitido(res, "POST");
    redirecionar(res, "/login", {
      "Set-Cookie": "hub_sessao=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0",
    });
    return;
  }

  if (caminho === "/") {
    if (req.method !== "GET" && req.method !== "HEAD") return metodoNaoPermitido(res, "GET, HEAD");
    if (!autenticado(req)) {
      redirecionar(res, "/login");
      return;
    }
    servirArquivo(res, join(PUBLICO, "index.html"));
    return;
  }

  if (caminho.startsWith("/public/")) {
    if (req.method !== "GET" && req.method !== "HEAD") return metodoNaoPermitido(res, "GET, HEAD");
    const alvo = alvoPublico(caminho);
    if (!alvo) {
      responder(res, 400, "Caminho inválido.", { "Content-Type": "text/plain; charset=utf-8" });
      return;
    }
    servirArquivo(res, alvo);
    return;
  }

  responder(res, 404, "Não encontrado.", { "Content-Type": "text/plain; charset=utf-8" });
}

const tratarHttp = (req, res) => {
  const inicio = process.hrtime.bigint();
  let caminho = "/";

  res.on("finish", () => {
    const duracaoMs = Number(process.hrtime.bigint() - inicio) / 1e6;
    console.log(`${req.method} ${caminho} ${res.statusCode} ${duracaoMs.toFixed(0)}ms`);
  });

  let url;
  try {
    url = new URL(req.url ?? "/", "http://127.0.0.1");
  } catch {
    responderJson(res, 400, { erro: "Endereço inválido." });
    return;
  }
  caminho = url.pathname;

  tratarRequisicao(req, res, url).catch((erro) => {
    if (erro instanceof ErroHttp) {
      if (!res.headersSent) responderJson(res, erro.status, { erro: erro.message });
      return;
    }
    console.error(`[hub] erro em ${req.method} ${caminho}:`, erro?.message ?? erro);
    if (!res.headersSent) {
      responderJson(res, 500, { erro: "Erro interno do servidor." });
    } else if (!res.writableEnded) {
      res.end();
    }
  });
};

const servidor = createServer(tratarHttp);

servidor.on("error", (erro) => {
  console.error(`[hub] falha ao iniciar na porta ${PORTA}:`, erro?.message ?? erro);
  process.exitCode = 1;
});

function iniciar() {
  servidor.listen(PORTA, "127.0.0.1", () => {
    console.log(`[hub] NextLevel Forge em http://127.0.0.1:${PORTA}`);
    console.log("[hub] aprovações em docs/aprovacoes/aprovacoes.json");
    // Navegador que resolve "localhost" para o IPv6 (::1) também precisa abrir.
    const servidor6 = createServer(tratarHttp);
    servidor6.on("error", (erro) => console.warn("[hub] IPv6 indisponível:", erro?.message ?? erro));
    servidor6.listen(PORTA, "::1", () => console.log(`[hub] também em http://[::1]:${PORTA}`));
  });
}

const executadoDiretamente =
  process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;

if (executadoDiretamente) iniciar();

export { servidor, iniciar };
