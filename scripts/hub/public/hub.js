(() => {
  "use strict";

  const INTERVALO_STATUS_MS = 15000;
  const TEMPO_COPIA_MS = 1500;
  const CATEGORIAS = ["Marketing", "Painéis", "Ferramentas"];
  const STATUS_VALIDOS = new Set(["no_ar", "fora", "em_breve", "interno"]);
  const CHECKLIST_PADRAO = [
    "Impressão antes",
    "Impressão depois",
    "Acessibilidade AA",
    "360 px sem rolagem",
  ];
  const ROTULOS_STATUS = {
    no_ar: "No ar",
    fora: "Fora do ar",
    em_breve: "Em breve",
    interno: "Interno",
    aprovado: "Aprovado",
    ajuste: "Ajuste pedido",
    a_vencer: "A vencer",
    vencida: "Vencida",
    a_confirmar: "A confirmar",
    ativa: "Ativa",
    a_configurar: "A configurar",
    reserva: "Reserva",
    avaliar: "Avaliar",
    monitorar: "Monitorar",
    descartado: "Descartado",
    desconhecido: "Status não informado",
  };
  const ESTADOS_FECHADOS = new Set([
    "concluido",
    "concluida",
    "encerrado",
    "encerrada",
    "cancelado",
    "cancelada",
  ]);
  const formatadorData = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  });
  const formatadorDataCurta = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
  });
  const formatadorMoeda = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
  const formatadorValor = new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const formatadorPercentual = new Intl.NumberFormat("pt-BR", {
    maximumFractionDigits: 1,
  });
  const OPCOES_CICLO = [
    ["mensal", "Mensal"],
    ["anual", "Anual"],
    ["por_uso", "Por uso"],
  ];
  const OPCOES_STATUS_ASSINATURA = [
    ["ativa", "Ativa"],
    ["a_vencer", "A vencer"],
    ["vencida", "Vencida"],
    ["cancelada", "Cancelada"],
    ["a_confirmar", "A confirmar"],
  ];
  const OPCOES_ESTADO_FRENTE = [
    ["planejada", "Planejada"],
    ["em_andamento", "Em andamento"],
    ["bloqueada", "Bloqueada"],
    ["em_aprovacao", "Em aprovação"],
    ["concluida", "Concluída"],
  ];
  const ROTULOS_RISCO_AUTONOMIA = {
    baixo: "Risco baixo",
    medio: "Risco médio",
    alto: "Risco alto",
    critico: "Risco crítico",
  };
  const ROTULOS_STATUS_AUTONOMIA = {
    proposta: "Proposta",
    aprovada: "Aprovada",
    bloqueada: "Bloqueada",
    em_execucao: "Em execução",
    concluida: "Concluída",
    cancelada: "Cancelada",
    erro: "Erro",
  };
  const ROTULOS_ACAO_AUTONOMIA = {
    pausar_autonomia: "Pausar autonomia",
    retomar_autonomia: "Retomar autonomia",
    criar_tarefa: "Criar tarefa",
    aprovar_tarefa: "Aprovar tarefa",
    rejeitar_tarefa: "Rejeitar tarefa",
    atualizar_orcamento: "Atualizar orçamento",
  };
  const ROTULOS_CAMPOS_EDICAO = {
    valorMensalCentavos: "valor mensal",
    ciclo: "ciclo",
    proximaCobranca: "próxima cobrança",
    formaPagamento: "forma de pagamento",
    status: "status",
    observacao: "observação",
    dono: "dono",
    estado: "estado",
    portao: "portão",
    proximoPasso: "próximo passo",
    bloqueio: "bloqueio",
  };
  const OPCOES_SEGMENTO_LEAD = [
    ["agencias", "Agências"],
    ["servicos-locais", "Serviços locais"],
    ["nicho-recompra", "Nicho de recompra"],
    ["outro", "Outro"],
  ];
  const OPCOES_ETAPA_LEAD = [
    ["lead", "Lead"],
    ["qualificado", "Qualificado"],
    ["proposta", "Proposta"],
    ["cliente", "Cliente"],
    ["perdido", "Perdido"],
  ];
  const ROTULOS_SEGMENTO_LEAD = {
    agencias: "Agências",
    "servicos-locais": "Serviços locais",
    "nicho-recompra": "Nicho de recompra",
    outro: "Outro",
  };
  const ROTULOS_ETAPA_LEAD = {
    lead: "Lead",
    qualificado: "Qualificado",
    proposta: "Proposta",
    cliente: "Cliente",
    perdido: "Perdido",
  };
  const ROTULOS_STATUS_NEGOCIO = {
    qualificada: "Qualificada",
    proposta: "Proposta",
    monitorar: "Monitorar",
    descartada: "Descartada",
  };
  const ROTULOS_STATUS_PILOTO = {
    planejado: "Planejado",
    em_andamento: "Em andamento",
    concluido: "Concluído",
    concluida: "Concluída",
    pausado: "Pausado",
  };
  const ETAPAS_PIPELINE = ["lead", "qualificado", "proposta", "cliente", "perdido"];
  const PROXIMA_ETAPA_LEAD = {
    lead: "qualificado",
    qualificado: "proposta",
    proposta: "cliente",
  };

  const estado = {
    servicos: [],
    status: new Map(),
    servicosCarregados: false,
    statusCarregado: false,
    projetosDesenhados: false,
    assinaturaProjetos: "",
    aprovacoesCarregadas: false,
    sinais: null,
    sinaisCarregados: false,
    financeiro: null,
    financeiroCarregado: false,
    frentes: null,
    frentesCarregadas: false,
    laboratorio: null,
    laboratorioCarregado: false,
    autonomia: null,
    autonomiaCarregada: false,
    negocios: null,
    negociosCarregados: false,
    documentos: [],
    documentosCarregados: false,
  };
  const el = {};
  const temporizadoresCopia = new WeakMap();

  let contadorIds = 0;
  let redirecionando = false;
  let atualizandoStatus = false;
  let atualizandoTudo = false;
  let atualizandoSinais = false;
  let atualizandoFinanceiro = false;
  let atualizandoFrentes = false;
  let atualizandoLaboratorio = false;
  let atualizandoAutonomia = false;
  let atualizandoNegocios = false;
  let atualizandoDocumentos = false;
  let documentosLeitorOrigem = null;
  let processandoAutonomia = false;
  let dialogoEdicao = null;
  const compass = {
    dialogo: null,
    conteudo: null,
    progresso: null,
    contagem: null,
    barra: null,
    preenchimento: null,
    aviso: null,
    passos: [],
    indice: 0,
    decisoes: new Map(),
    ocupado: false,
    resumoVisivel: false,
    ajusteEl: null,
    erroEl: null,
  };

  class ErroSessao extends Error {
    constructor() {
      super("Sessão expirada.");
      this.name = "ErroSessao";
    }
  }

  class ErroResposta extends Error {
    constructor(status) {
      super(`Resposta HTTP ${status}.`);
      this.name = "ErroResposta";
      this.status = status;
    }
  }

  const pagina = document.body?.dataset.pagina;
  const raiz = document.documentElement;
  const ESTADOS_APARENCIA = new Set(["indigo", "ciano", "esmeralda", "violeta"]);

  if (pagina === "login") {
    iniciarLogin();
    return;
  }

  if (pagina !== "hub") return;
  iniciarHub();

  function iniciarLogin() {
    const parametros = new URLSearchParams(window.location.search);
    if (parametros.get("erro") !== "1") return;

    const alerta = document.getElementById("login-erro");
    const senha = document.getElementById("senha");

    if (alerta) alerta.hidden = false;
    if (senha) {
      senha.setAttribute("aria-invalid", "true");
      senha.setAttribute("aria-describedby", "login-erro");
      senha.focus();
    }
  }

  function iniciarHub() {
    Object.assign(el, {
      faixaRede: document.getElementById("faixa-rede"),
      indicador: document.getElementById("indicador-no-ar"),
      botaoCompass: document.getElementById("botao-compass"),
      botaoAtualizar: document.getElementById("botao-atualizar"),
      projetos: document.getElementById("projetos"),
      aprovacoesPendentes: document.getElementById("aprovacoes-pendentes"),
      aprovacoesHistorico: document.getElementById("aprovacoes-historico"),
      avisoAcao: document.getElementById("aviso-acao"),
      avisoCopia: document.getElementById("aviso-copia"),
      sinaisCartoes: document.getElementById("sinais-cartoes"),
      sinaisServicos: document.getElementById("sinais-servicos"),
      custosAviso: document.getElementById("custos-aviso"),
      custosResumo: document.getElementById("custos-resumo"),
      custosLista: document.getElementById("custos-lista"),
      frentesAlerta: document.getElementById("frentes-alerta"),
      frentesAviso: document.getElementById("frentes-aviso"),
      frentesLista: document.getElementById("frentes-lista"),
      labAviso: document.getElementById("lab-aviso"),
      labModelos: document.getElementById("lab-modelos"),
      labOrcamento: document.getElementById("lab-orcamento"),
      labRadar: document.getElementById("lab-radar"),
      labDocumentos: document.getElementById("lab-documentos"),
      autonomiaAviso: document.getElementById("autonomia-aviso"),
      autonomiaResumo: document.getElementById("autonomia-resumo"),
      autonomiaOrcamento: document.getElementById("autonomia-orcamento"),
      autonomiaFila: document.getElementById("autonomia-fila"),
      autonomiaAcoes: document.getElementById("autonomia-acoes"),
      negociosAviso: document.getElementById("negocios-aviso"),
      negociosMetas: document.getElementById("negocios-metas"),
      negociosRadar: document.getElementById("negocios-radar"),
      negociosPipeline: document.getElementById("negocios-pipeline"),
      negociosPilotos: document.getElementById("negocios-pilotos"),
      botaoNovoLead: document.getElementById("botao-novo-lead"),
      botaoResultados: document.getElementById("botao-resultados"),
      avisoEdicao: document.getElementById("aviso-edicao"),
      documentosAviso: document.getElementById("documentos-aviso"),
      documentosBusca: document.getElementById("documentos-busca"),
      documentosContexto: document.getElementById("documentos-contexto"),
      documentosContagem: document.getElementById("documentos-contagem"),
      documentosRecentes: document.getElementById("documentos-recentes"),
      documentosLista: document.getElementById("documentos-lista"),
      documentosLeitorBloco: document.getElementById("documentos-leitor-bloco"),
      documentosLeitorMeta: document.getElementById("documentos-leitor-meta"),
      documentosLeitorAviso: document.getElementById("documentos-leitor-aviso"),
      documentosConteudo: document.getElementById("documentos-conteudo"),
      documentosFecharLeitor: document.getElementById("documentos-fechar-leitor"),
      botaoTema: document.getElementById("botao-tema"),
      botaoGaveta: document.getElementById("botao-gaveta"),
      gaveta: document.getElementById("gaveta"),
      gavetaOlho: document.getElementById("gaveta-olho"),
      gavetaTitulo: document.getElementById("gaveta-titulo"),
      gavetaCorpo: document.getElementById("gaveta-corpo"),
      gavetaFechar: document.getElementById("gaveta-fechar"),
      aparencia: document.getElementById("aparencia"),
      barraPonto: document.getElementById("barra-ponto"),
      barraEstado: document.getElementById("barra-estado"),
      barraLatencia: document.getElementById("barra-latencia"),
      barraSync: document.getElementById("barra-sync"),
      barraNoar: document.getElementById("barra-noar"),
    });

    if (
      !el.botaoAtualizar ||
      !el.projetos ||
      !el.aprovacoesPendentes ||
      !el.aprovacoesHistorico
    ) {
      return;
    }

    el.botaoAtualizar.addEventListener("click", atualizarTudo);
    if (el.botaoCompass) {
      el.botaoCompass.addEventListener("click", () => {
        void abrirModoGuiado();
      });
    }
    if (el.botaoNovoLead) {
      el.botaoNovoLead.addEventListener("click", () => abrirDialogoNovoLead(el.botaoNovoLead));
    }
    if (el.botaoResultados) {
      el.botaoResultados.addEventListener("click", () => abrirDialogoResultados(el.botaoResultados));
    }
    if (el.documentosBusca) {
      el.documentosBusca.addEventListener("input", desenharDocumentos);
    }
    if (el.documentosContexto) {
      el.documentosContexto.addEventListener("change", desenharDocumentos);
    }
    if (el.documentosFecharLeitor) {
      el.documentosFecharLeitor.addEventListener("click", fecharLeitorDocumentos);
    }
    iniciarAbas();
    iniciarAparencia();
    iniciarBrilho();
    iniciarGaveta();
    iniciarAtualizacaoAutomatica();
    carregarTudo();
  }

  async function carregarTudo() {
    await Promise.allSettled([carregarProjetos(), carregarAprovacoes()]);
  }

  async function atualizarTudo() {
    if (atualizandoTudo) return;
    atualizandoTudo = true;

    const rotuloOriginal = el.botaoAtualizar.textContent;
    el.botaoAtualizar.disabled = true;
    el.botaoAtualizar.textContent = "Atualizando…";

    try {
      await Promise.allSettled([
        carregarProjetos(),
        carregarAprovacoes(),
        carregarDadosDaAba(abaAtivaId(), { forcar: true }),
      ]);
    } finally {
      el.botaoAtualizar.disabled = false;
      el.botaoAtualizar.textContent = rotuloOriginal;
      atualizandoTudo = false;
    }
  }

  function iniciarAtualizacaoAutomatica() {
    window.setInterval(() => {
      if (document.visibilityState === "visible") atualizarStatus();
    }, INTERVALO_STATUS_MS);

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") atualizarStatus();
    });
  }

  /* ------------------------------------------- aparência (tema/cor/densidade) */
  function lerPreferencia(chave, padrao) {
    try {
      return window.localStorage.getItem(chave) || padrao;
    } catch {
      return padrao;
    }
  }

  function gravarPreferencia(chave, valor) {
    try {
      window.localStorage.setItem(chave, valor);
    } catch {
      /* modo privado: segue sem persistir */
    }
  }

  function aplicarTema(tema) {
    const novo = tema === "claro" ? "claro" : "escuro";
    raiz.setAttribute("data-tema", novo);
    if (el.botaoTema) {
      const claro = novo === "claro";
      el.botaoTema.setAttribute("aria-pressed", claro ? "true" : "false");
      el.botaoTema.setAttribute("aria-label", claro ? "Ativar tema escuro" : "Ativar tema claro");
    }
    gravarPreferencia("nl-hub-tema", novo);
  }

  function alternarTema() {
    const atual = raiz.getAttribute("data-tema") === "claro" ? "claro" : "escuro";
    aplicarTema(atual === "claro" ? "escuro" : "claro");
  }

  function aplicarCor(cor) {
    const valor = ESTADOS_APARENCIA.has(cor) ? cor : "indigo";
    raiz.setAttribute("data-acento", valor);
    for (const botao of document.querySelectorAll("button[data-cor]")) {
      const ativo = botao.getAttribute("data-cor") === valor;
      botao.classList.toggle("ativa", ativo);
      botao.setAttribute("aria-pressed", ativo ? "true" : "false");
    }
    gravarPreferencia("nl-hub-cor", valor);
  }

  function aplicarDensidade(densidade) {
    const valor = densidade === "compacto" ? "compacto" : "conforto";
    raiz.setAttribute("data-densidade", valor);
    for (const botao of document.querySelectorAll("button[data-densidade]")) {
      const ativo = botao.getAttribute("data-densidade") === valor;
      botao.classList.toggle("ativa", ativo);
      botao.setAttribute("aria-pressed", ativo ? "true" : "false");
    }
    gravarPreferencia("nl-hub-densidade", valor);
  }

  function iniciarAparencia() {
    aplicarTema(lerPreferencia("nl-hub-tema", "escuro"));
    aplicarCor(lerPreferencia("nl-hub-cor", "indigo"));
    aplicarDensidade(lerPreferencia("nl-hub-densidade", "conforto"));

    if (el.botaoTema) el.botaoTema.addEventListener("click", alternarTema);

    for (const botao of document.querySelectorAll("button[data-cor]")) {
      botao.addEventListener("click", () => {
        aplicarCor(botao.getAttribute("data-cor"));
        if (el.aparencia) el.aparencia.open = false;
      });
    }

    for (const botao of document.querySelectorAll("button[data-densidade]")) {
      botao.addEventListener("click", () => {
        aplicarDensidade(botao.getAttribute("data-densidade"));
        if (el.aparencia) el.aparencia.open = false;
      });
    }
  }

  /* ------------------------------------------- brilho que segue o ponteiro */
  function iniciarBrilho() {
    const ponteiroFino = window.matchMedia("(pointer: fine)").matches;
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ponteiroFino || reduzir) return;

    const alvos = document.querySelectorAll(
      ".cartao-projeto,.cartao-sinal,.cartao-aprovacao,.cartao-frente,.cartao-assinatura,.cartao-infra,.cartao-contexto,.cartao-modelo,.cartao-radar,.cartao-programa,.negocios-cartao,.cartao-atalho-negocio,.cartao-autonomia,.cartao-tarefa,.item-historico",
    );
    if (!alvos.length) return;

    document.addEventListener("pointermove", (evento) => {
      const alvo = evento.target instanceof Element ? evento.target.closest(
        ".cartao-projeto,.cartao-sinal,.cartao-aprovacao,.cartao-frente,.cartao-assinatura,.cartao-infra,.cartao-contexto,.cartao-modelo,.cartao-radar,.cartao-programa,.negocios-cartao,.cartao-atalho-negocio,.cartao-autonomia,.cartao-tarefa,.item-historico",
      ) : null;
      if (!alvo) return;
      const retangulo = alvo.getBoundingClientRect();
      const x = ((evento.clientX - retangulo.left) / retangulo.width) * 100;
      const y = ((evento.clientY - retangulo.top) / retangulo.height) * 100;
      alvo.style.setProperty("--mx", `${x.toFixed(1)}%`);
      alvo.style.setProperty("--my", `${y.toFixed(1)}%`);
    }, { passive: true });
  }

  /* ------------------------------------------------ gaveta (avisos e IA) */
  function iniciarGaveta() {
    if (el.botaoGaveta) {
      el.botaoGaveta.addEventListener("click", () => abrirGaveta("avisos"));
    }
    if (el.gavetaFechar) {
      el.gavetaFechar.addEventListener("click", () => el.gaveta.close());
    }
    if (el.gaveta) {
      el.gaveta.addEventListener("click", (evento) => {
        if (evento.target === el.gaveta) el.gaveta.close();
      });
    }
  }

  function abrirGaveta(vista) {
    if (!el.gaveta) return;
    if (vista === "ia") montarGavetaIA();
    else montarGavetaAvisos();
    if (!el.gaveta.open) el.gaveta.showModal();
  }

  function criarNo(tag, classe, texto) {
    const no = document.createElement(tag);
    if (classe) no.className = classe;
    if (texto !== undefined && texto !== null) no.textContent = texto;
    return no;
  }

  function montarGavetaAvisos() {
    if (!el.gavetaCorpo) return;
    el.gavetaOlho.textContent = "Central";
    el.gavetaTitulo.textContent = "Avisos e IA";
    el.gavetaCorpo.replaceChildren();

    const total = estado.servicos.length;
    const noAr = estado.servicos.filter((s) => obterStatus(s).chave === "no_ar").length;
    const fora = estado.servicos.filter((s) => obterStatus(s).chave === "fora").length;

    const bloco = criarNo("div", "gaveta-bloco");
    const itens = [
      ["ok", `${noAr} de ${total} no ar`, "Projetos que responderam agora."],
      fora > 0
        ? ["warn", `${fora} ${fora === 1 ? "projeto fora" : "projetos fora"} do ar`, "Abra a aba Projetos para copiar o comando."]
        : ["info", "Tudo no ar", "Nenhum projeto parado no momento."],
      ["info", "Modo Guiado", "Use o botão Modo Guiado para decidir uma pendência por vez."],
    ];
    for (const [tipo, titulo, detalhe] of itens) {
      const linha = criarNo("div", "notif-item");
      linha.append(
        criarNo("span", `notif-icone ${tipo}`, tipo === "ok" ? "✓" : tipo === "warn" ? "!" : "◔"),
      );
      const texto = criarNo("span", "notif-texto");
      texto.append(criarNo("b", null, titulo), criarNo("span", null, detalhe));
      linha.append(texto);
      bloco.append(linha);
    }
    el.gavetaCorpo.append(bloco);

    const acoes = criarNo("div", "gaveta-acoes");
    const botaoIA = criarNo("button", "botao botao-primario", "Perguntar à IA");
    botaoIA.type = "button";
    botaoIA.addEventListener("click", () => montarGavetaIA());
    const botaoAtualizar = criarNo("button", "botao botao-secundario", "Atualizar status");
    botaoAtualizar.type = "button";
    botaoAtualizar.addEventListener("click", () => {
      void atualizarTudo();
      montarGavetaAvisos();
    });
    acoes.append(botaoIA, botaoAtualizar);
    el.gavetaCorpo.append(acoes);
  }

  function montarGavetaIA() {
    if (!el.gavetaCorpo) return;
    el.gavetaOlho.textContent = "Assistente NextLevel";
    el.gavetaTitulo.textContent = "Pergunte sobre o servidor";
    el.gavetaCorpo.replaceChildren();

    el.gavetaCorpo.append(
      criarNo("p", "gaveta-nota", "Assistente local: resume o estado do hub sem sair do seu computador. Escolha uma pergunta."),
    );

    const sugestoes = criarNo("div", "ia-sugestoes");
    const perguntas = [
      ["O que está no ar?", "noar"],
      ["O que está fora do ar?", "fora"],
      ["Qual o custo do mês?", "custos"],
    ];
    const resposta = criarNo("div", "gaveta-bloco");
    resposta.setAttribute("aria-live", "polite");
    resposta.append(criarNo("p", "gaveta-nota", "A resposta aparece aqui."));

    for (const [rotulo, chave] of perguntas) {
      const botao = criarNo("button", "ia-sugestao", rotulo);
      botao.type = "button";
      botao.addEventListener("click", () => responderIA(resposta, chave));
      sugestoes.append(botao);
    }

    el.gavetaCorpo.append(sugestoes, resposta);
  }

  function responderIA(alvo, chave) {
    alvo.replaceChildren();
    let texto;
    if (chave === "noar") {
      const nomes = estado.servicos
        .filter((s) => obterStatus(s).chave === "no_ar")
        .map((s) => texto(s.nome) || s.id);
      texto = nomes.length
        ? `No ar agora: ${nomes.join(", ")}.`
        : "Nenhum projeto respondeu na última verificação.";
    } else if (chave === "fora") {
      const nomes = estado.servicos
        .filter((s) => obterStatus(s).chave === "fora")
        .map((s) => texto(s.nome) || s.id);
      texto = nomes.length
        ? `Fora do ar: ${nomes.join(", ")}. Copie o comando na aba Projetos para iniciar.`
        : "Nenhum projeto fora do ar. Tudo certo por aqui.";
    } else {
      const resumo = estado.financeiro?.resumo;
      texto = resumo
        ? `Custo mensal somado: ${formatadorMoeda.format((resumo.totalMensalCentavos || 0) / 100)}. ${resumo.vencidas || 0} vencida(s), ${resumo.aConfirmar || 0} a confirmar.`
        : "Abra a aba Custos para ver as assinaturas e o total do mês.";
    }
    alvo.append(criarNo("p", null, texto));
  }

  /* ------------------------------------------- status técnico (barra) */
  function atualizarBarraTecnica() {
    if (!el.barraEstado) return;
    const total = estado.servicos.length;
    const noAr = estado.servicos.filter((s) => obterStatus(s).chave === "no_ar").length;

    const latencias = [...estado.status.values()]
      .map((registro) => registro.latenciaMs)
      .filter((valor) => Number.isFinite(valor) && valor >= 0);
    const media = latencias.length
      ? Math.round(latencias.reduce((a, b) => a + b, 0) / latencias.length)
      : null;

    if (!estado.servicosCarregados || !estado.statusCarregado) {
      el.barraEstado.textContent = "status indisponível";
      if (el.barraPonto) el.barraPonto.dataset.estado = "carregando";
    } else {
      el.barraEstado.textContent = total === 0 ? "sem projetos" : `${noAr} de ${total} no ar`;
      if (el.barraPonto) {
        el.barraPonto.dataset.estado = total === 0 ? "carregando" : noAr > 0 ? "ok" : "zero";
      }
    }

    if (el.barraLatencia) el.barraLatencia.textContent = media === null ? "—" : String(media);
    if (el.barraNoar) el.barraNoar.textContent = `${noAr}/${total}`;
    if (el.barraSync) el.barraSync.textContent = "agora";
  }

  async function carregarServicos() {
    const dados = await pedirJson("/api/servicos");
    if (!dados || !Array.isArray(dados.servicos)) {
      throw new Error("Formato inesperado em /api/servicos.");
    }
    estado.servicos = normalizarServicos(dados.servicos);
    estado.servicosCarregados = true;
  }

  async function carregarStatus() {
    const dados = await pedirJson("/api/status");
    if (!dados || !Array.isArray(dados.servicos)) {
      throw new Error("Formato inesperado em /api/status.");
    }
    estado.status = normalizarStatus(dados.servicos);
    estado.statusCarregado = true;
  }

  async function carregarProjetos() {
    const resultados = await Promise.allSettled([carregarServicos(), carregarStatus()]);
    let erroDeSessao = false;
    let erroDeRede = false;

    for (const resultado of resultados) {
      if (resultado.status !== "rejected") continue;
      if (resultado.reason instanceof ErroSessao) erroDeSessao = true;
      if (resultado.reason instanceof TypeError) erroDeRede = true;
    }

    if (erroDeSessao) return;
    if (erroDeRede) mostrarFaixaRede();
    else esconderFaixaRede();

    atualizarIndicador();

    if (estado.servicosCarregados && estado.statusCarregado) {
      desenharProjetos();
      return;
    }

    if (estado.projetosDesenhados) return;

    const mensagem =
      estado.servicosCarregados && !estado.statusCarregado
        ? "Os projetos carregaram, mas não consegui verificar o status. Clique em Atualizar para tentar de novo."
        : "Não consegui carregar os projetos. Clique em Atualizar para tentar de novo.";
    mostrarErroProjetos(mensagem);
  }

  async function atualizarStatus() {
    if (atualizandoStatus) return;
    atualizandoStatus = true;

    try {
      await carregarStatus();
      esconderFaixaRede();

      if (!estado.servicosCarregados) {
        try {
          await carregarServicos();
        } catch (erro) {
          if (erro instanceof ErroSessao) return;
          if (erro instanceof TypeError) mostrarFaixaRede();
        }
      }

      atualizarIndicador();
      if (estado.servicosCarregados) desenharProjetos();
    } catch (erro) {
      if (erro instanceof ErroSessao) return;
      if (erro instanceof TypeError) mostrarFaixaRede();
    } finally {
      atualizandoStatus = false;
    }
  }

  function normalizarServicos(lista) {
    return lista
      .filter(
        (servico) =>
          servico &&
          typeof servico === "object" &&
          servico.id !== undefined &&
          servico.id !== null,
      )
      .map((servico) => ({ ...servico, id: String(servico.id) }));
  }

  function normalizarStatus(lista) {
    const mapa = new Map();

    for (const item of lista) {
      if (!item || typeof item !== "object") continue;
      if (item.id === undefined || item.id === null) continue;
      const status = STATUS_VALIDOS.has(item.status) ? item.status : "fora";
      mapa.set(String(item.id), {
        status,
        latenciaMs: item.latenciaMs,
        verificadoEm: item.verificadoEm,
      });
    }

    return mapa;
  }

  function obterStatus(servico) {
    const registro = estado.status.get(servico.id);
    const chave = registro
      ? registro.status
      : servico.emBreve
        ? "em_breve"
        : "fora";

    return { chave, registro };
  }

  function atualizarIndicador() {
    atualizarBarraTecnica();

    if (!el.indicador) return;

    if (!estado.servicosCarregados) {
      definirIndicador("Projetos indisponíveis", "erro");
      return;
    }

    if (!estado.statusCarregado) {
      definirIndicador("Status indisponível", "erro");
      return;
    }

    const total = estado.servicos.length;
    const noAr = estado.servicos.filter(
      (servico) => obterStatus(servico).chave === "no_ar",
    ).length;
    const visual = total === 0 ? "vazio" : noAr > 0 ? "ok" : "zero";

    definirIndicador(`${noAr} de ${total} no ar`, visual);
  }

  function definirIndicador(texto, estadoVisual) {
    if (!el.indicador) return;
    if (el.indicador.textContent !== texto) el.indicador.textContent = texto;
    if (el.indicador.dataset.estado !== estadoVisual) {
      el.indicador.dataset.estado = estadoVisual;
    }
  }

  function desenharProjetos() {
    if (!el.projetos || !estado.servicosCarregados || !estado.statusCarregado) return;

    const assinatura = JSON.stringify(
      estado.servicos.map((servico) => ({
        id: servico.id,
        nome: servico.nome,
        descricao: servico.descricao,
        categoria: servico.categoria,
        porta: servico.porta,
        url: servico.url,
        emBreve: servico.emBreve,
        comando: servico.comando,
        status: obterStatus(servico).chave,
      })),
    );

    if (estado.projetosDesenhados && assinatura === estado.assinaturaProjetos) {
      el.projetos.setAttribute("aria-busy", "false");
      atualizarIndicador();
      return;
    }

    const foco = capturarFocoProjetos();
    const fragmento = document.createDocumentFragment();

    if (estado.servicos.length === 0) {
      fragmento.append(
        criarEstado(
          "Nenhum projeto configurado ainda. Edite scripts/hub/servicos.json e clique em Atualizar.",
          "estado-vazio",
        ),
      );
    } else {
      const grade = document.createElement("div");
      grade.className = "grade-cards";

      for (const servico of ordenarServicos(estado.servicos)) {
        grade.append(criarCartaoServico(servico));
      }

      fragmento.append(grade);
    }

    el.projetos.replaceChildren(fragmento);
    el.projetos.setAttribute("aria-busy", "false");
    estado.projetosDesenhados = true;
    estado.assinaturaProjetos = assinatura;
    atualizarIndicador();
    restaurarFocoProjetos(foco);
  }

  function ordenarServicos(servicos) {
    const posicoes = new Map(CATEGORIAS.map((categoria, indice) => [categoria, indice]));

    return [...servicos].sort((a, b) => {
      const categoriaA = categoriaCanonica(a.categoria);
      const categoriaB = categoriaCanonica(b.categoria);
      const posicaoA = posicoes.has(categoriaA) ? posicoes.get(categoriaA) : CATEGORIAS.length;
      const posicaoB = posicoes.has(categoriaB) ? posicoes.get(categoriaB) : CATEGORIAS.length;
      if (posicaoA !== posicaoB) return posicaoA - posicaoB;
      if (categoriaA !== categoriaB) return categoriaA.localeCompare(categoriaB, "pt-BR");
      return 0;
    });
  }

  function criarCartaoServico(servico) {
    const status = obterStatus(servico);
    const nome = texto(servico.nome) || "Projeto sem nome";
    const descricao = texto(servico.descricao) || "Sem descrição.";
    const comando = texto(servico.comando);
    const url = urlSegura(servico.url);
    const porta = Number(servico.porta);
    const abrirDesabilitado =
      status.chave === "fora" || status.chave === "em_breve" || !url;

    const categoria = categoriaCanonica(servico.categoria);

    const artigo = document.createElement("article");
    artigo.className = "cartao-projeto";
    artigo.dataset.servicoId = servico.id;
    artigo.dataset.categoria = categoria;

    const topo = document.createElement("div");
    topo.className = "cartao-topo";

    const identidade = document.createElement("div");
    identidade.className = "cartao-identidade";

    const icone = document.createElement("span");
    icone.className = "cartao-icone";
    icone.setAttribute("aria-hidden", "true");
    icone.append(criarIconeCategoria(categoria));

    const blocoTexto = document.createElement("div");
    blocoTexto.className = "cartao-texto";

    const titulo = document.createElement("h4");
    titulo.className = "cartao-nome";
    titulo.textContent = nome;

    const categoriaEl = document.createElement("span");
    categoriaEl.className = "cartao-categoria";
    categoriaEl.textContent = categoria;

    blocoTexto.append(titulo, categoriaEl);
    identidade.append(icone, blocoTexto);
    topo.append(identidade, criarSeloStatus(status.chave));

    const descricaoEl = document.createElement("p");
    descricaoEl.className = "cartao-descricao";
    descricaoEl.textContent = descricao;
    descricaoEl.title = descricao;

    const selos = document.createElement("div");
    selos.className = "cartao-selos";

    const seloPorta = document.createElement("span");
    seloPorta.className = "selo selo-porta";
    seloPorta.textContent = `porta ${
      Number.isInteger(porta) && porta > 0 ? porta : "—"
    }`;
    selos.append(seloPorta);

    const acoes = document.createElement("div");
    acoes.className = "cartao-acoes";

    let abrir;
    if (abrirDesabilitado) {
      abrir = document.createElement("button");
      abrir.type = "button";
      abrir.disabled = true;
      abrir.className = "botao botao-primario";
      abrir.textContent = "Abrir";
      abrir.title =
        status.chave === "em_breve"
          ? "Este projeto ainda está em breve."
          : status.chave === "fora"
            ? comando
              ? "Projeto fora do ar. Use o comando abaixo para iniciar."
              : "Projeto fora do ar no momento."
            : "Este projeto não abre no navegador.";
    } else {
      abrir = document.createElement("a");
      abrir.className = "botao botao-primario";
      abrir.href = url;
      abrir.target = "_blank";
      abrir.rel = "noopener";
      abrir.textContent = "Abrir";
      abrir.setAttribute("aria-label", `Abrir ${nome} em nova aba`);
    }
    abrir.dataset.acao = "abrir";
    abrir.dataset.servicoId = servico.id;

    const copiar = document.createElement("button");
    copiar.type = "button";
    copiar.className = "botao botao-secundario";
    copiar.textContent = "Copiar endereço";
    copiar.dataset.acao = "copiar-endereco";
    copiar.dataset.servicoId = servico.id;
    copiar.setAttribute("aria-label", `Copiar endereço de ${nome}`);

    if (url) {
      copiar.addEventListener("click", () => {
        void copiarTexto(url, copiar);
      });
    } else {
      copiar.disabled = true;
      copiar.title = "Este projeto não tem endereço para copiar.";
    }

    acoes.append(abrir, copiar);
    artigo.append(topo, descricaoEl, selos, acoes);

    if (status.chave === "fora" && comando) {
      artigo.append(criarBlocoComando(servico.id, nome, comando));
    }

    return artigo;
  }

  function criarBlocoComando(servicoId, nome, comando) {
    const bloco = document.createElement("div");
    bloco.className = "bloco-comando";

    const rotulo = document.createElement("p");
    rotulo.className = "bloco-comando-titulo";
    rotulo.textContent = "Para iniciar, copie e cole no terminal:";

    const codigo = document.createElement("code");
    codigo.textContent = comando;

    const copiar = document.createElement("button");
    copiar.type = "button";
    copiar.className = "botao botao-primario";
    copiar.textContent = "Copiar comando";
    copiar.dataset.acao = "copiar-comando";
    copiar.dataset.servicoId = servicoId;
    copiar.setAttribute("aria-label", `Copiar comando para iniciar ${nome}`);
    copiar.addEventListener("click", () => {
      void copiarTexto(comando, copiar);
    });

    bloco.append(rotulo, codigo, copiar);
    return bloco;
  }

  function criarSeloStatus(chave) {
    const rotulo =
      ROTULOS_STATUS[chave] ??
      (typeof chave === "string" && chave.trim() !== ""
        ? chave.replace(/_/g, " ")
        : "Status desconhecido");
    const selo = document.createElement("span");
    selo.className = "selo selo-status";
    selo.dataset.status = chave;
    selo.textContent = rotulo;
    selo.setAttribute("aria-label", `Status: ${rotulo}`);
    return selo;
  }

  function capturarFocoProjetos() {
    const ativo = document.activeElement;
    if (!ativo || !el.projetos || !el.projetos.contains(ativo)) return null;
    if (!ativo.dataset.acao) return null;

    return {
      acao: ativo.dataset.acao,
      servicoId: ativo.dataset.servicoId ?? "",
    };
  }

  function restaurarFocoProjetos(foco) {
    if (!foco || !el.projetos) return;

    const candidatos = el.projetos.querySelectorAll("[data-acao]");
    for (const candidato of candidatos) {
      if (
        candidato.dataset.acao === foco.acao &&
        (candidato.dataset.servicoId ?? "") === foco.servicoId
      ) {
        candidato.focus({ preventScroll: true });
        return;
      }
    }
  }

  function mostrarErroProjetos(mensagem) {
    if (!el.projetos) return;
    el.projetos.replaceChildren(criarEstado(mensagem, "estado-erro"));
    el.projetos.setAttribute("aria-busy", "false");
  }

  async function carregarAprovacoes() {
    if (el.aprovacoesPendentes) el.aprovacoesPendentes.setAttribute("aria-busy", "true");
    if (el.aprovacoesHistorico) el.aprovacoesHistorico.setAttribute("aria-busy", "true");

    try {
      const dados = await pedirJson("/api/aprovacoes");
      const itens = dados && Array.isArray(dados.itens) ? normalizarItens(dados.itens) : [];
      desenharAprovacoes(itens);
      estado.aprovacoesCarregadas = true;
      esconderFaixaRede();
    } catch (erro) {
      if (erro instanceof ErroSessao) return;
      if (erro instanceof TypeError) mostrarFaixaRede();
      if (!estado.aprovacoesCarregadas) mostrarErroAprovacoes();
    } finally {
      if (el.aprovacoesPendentes) el.aprovacoesPendentes.setAttribute("aria-busy", "false");
      if (el.aprovacoesHistorico) el.aprovacoesHistorico.setAttribute("aria-busy", "false");
    }
  }

  function normalizarItens(lista) {
    return lista
      .filter(
        (item) =>
          item &&
          typeof item === "object" &&
          item.id !== undefined &&
          item.id !== null,
      )
      .map((item) => ({ ...item, id: String(item.id) }));
  }

  function desenharAprovacoes(itens) {
    if (!el.aprovacoesPendentes || !el.aprovacoesHistorico) return;

    const pendentes = itens.filter((item) => item.status === "pendente");
    const historico = itens
      .filter((item) => item.status === "aprovado" || item.status === "ajuste")
      .sort((a, b) => dataOrdenacao(b) - dataOrdenacao(a));

    if (pendentes.length === 0) {
      el.aprovacoesPendentes.replaceChildren(
        criarEstado(
          "Nenhuma entrega aguardando aprovação. Quando o chefe criar uma, ela aparece aqui.",
          "estado-vazio",
        ),
      );
    } else {
      const fragmento = document.createDocumentFragment();
      for (const item of pendentes) fragmento.append(criarCartaoAprovacao(item));
      el.aprovacoesPendentes.replaceChildren(fragmento);
    }

    if (historico.length === 0) {
      el.aprovacoesHistorico.replaceChildren(
        criarEstado("Nenhuma decisão registrada ainda.", "estado-vazio"),
      );
    } else {
      const fragmento = document.createDocumentFragment();
      for (const item of historico) fragmento.append(criarItemHistorico(item));
      el.aprovacoesHistorico.replaceChildren(fragmento);
    }
  }

  function criarCartaoAprovacao(item) {
    const tituloTexto = texto(item.titulo) || "Entrega sem título";
    const descricaoTexto = texto(item.descricao) || "Sem descrição.";
    const url = urlSegura(item.url);
    const checklist = normalizarChecklist(item.checklist);

    const artigo = document.createElement("article");
    artigo.className = "cartao-aprovacao";

    const titulo = document.createElement("h4");
    titulo.id = idUnico("aprovacao");
    titulo.textContent = tituloTexto;
    artigo.setAttribute("aria-labelledby", titulo.id);

    const descricao = document.createElement("p");
    descricao.className = "aprovacao-descricao";
    descricao.textContent = descricaoTexto;

    const link = document.createElement("a");
    link.className = "link-revisar";
    link.textContent = "Abrir para revisar";
    if (url) {
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener";
      link.setAttribute("aria-label", `Abrir para revisar: ${tituloTexto} (nova aba)`);
    } else {
      link.classList.add("link-desabilitado");
      link.setAttribute("aria-disabled", "true");
      link.title = "Esta entrega não tem endereço para revisar.";
    }

    const fieldset = document.createElement("fieldset");
    fieldset.className = "checklist";

    const legenda = document.createElement("legend");
    legenda.textContent = "Checklist antes de aprovar";
    fieldset.append(legenda);

    const caixas = [];
    for (const entrada of checklist) {
      const rotulo = document.createElement("label");
      rotulo.className = "checklist-item";

      const caixa = document.createElement("input");
      caixa.type = "checkbox";
      caixa.checked = entrada.feito === true;
      caixa.dataset.checklist = "1";
      caixas.push(caixa);

      const textoCaixa = document.createElement("span");
      textoCaixa.textContent = entrada.label;

      rotulo.append(caixa, textoCaixa);
      fieldset.append(rotulo);
    }

    const campoObservacao = document.createElement("div");
    campoObservacao.className = "campo-observacao";

    const idObservacao = idUnico("observacao");
    const rotuloObservacao = document.createElement("label");
    rotuloObservacao.htmlFor = idObservacao;
    rotuloObservacao.textContent = "Observação (opcional)";

    const observacao = document.createElement("textarea");
    observacao.id = idObservacao;
    observacao.rows = 2;
    observacao.placeholder = "Escreva o que precisa mudar ou deixe em branco ao aprovar.";
    observacao.value =
      typeof item.observacao === "string" ? item.observacao : "";

    campoObservacao.append(rotuloObservacao, observacao);

    const acoes = document.createElement("div");
    acoes.className = "acoes-aprovacao";

    const aprovar = document.createElement("button");
    aprovar.type = "button";
    aprovar.className = "botao botao-primario";
    aprovar.textContent = "Aprovar";
    aprovar.setAttribute("aria-label", `Aprovar ${tituloTexto}`);

    const rejeitar = document.createElement("button");
    rejeitar.type = "button";
    rejeitar.className = "botao botao-secundario botao-perigo";
    rejeitar.textContent = "Pedir ajuste";
    rejeitar.setAttribute("aria-label", `Pedir ajuste em ${tituloTexto}`);

    acoes.append(aprovar, rejeitar);

    const mensagem = document.createElement("p");
    mensagem.className = "mensagem-item";
    mensagem.setAttribute("role", "status");
    mensagem.hidden = true;

    let enviando = false;

    async function decidir(decisao) {
      if (enviando) return;

      const valorObservacao = observacao.value.trim();

      if (decisao === "rejeitar" && valorObservacao === "") {
        window.alert("Escreva uma observação para pedir o ajuste.");
        observacao.focus();
        return;
      }

      if (decisao === "aprovar") {
        const checklistIncompleto = caixas.some((caixa) => !caixa.checked);
        if (
          checklistIncompleto &&
          !window.confirm("O checklist não está completo. Aprovar mesmo assim?")
        ) {
          return;
        }
      }

      enviando = true;
      aprovar.disabled = true;
      rejeitar.disabled = true;
      mensagem.hidden = false;
      mensagem.dataset.tipo = "neutro";
      mensagem.textContent = "Registrando decisão…";

      try {
        await enviarDecisao(item.id, decisao, valorObservacao);
        esconderFaixaRede();

        mensagem.dataset.tipo = "sucesso";
        mensagem.textContent =
          decisao === "aprovar"
            ? "Aprovado. Atualizando o histórico…"
            : "Ajuste pedido. Atualizando o histórico…";
        mostrarAvisoAcao(
          decisao === "aprovar"
            ? "Aprovação registrada. O item foi para o histórico."
            : "Pedido de ajuste registrado. O item foi para o histórico.",
        );

        observacao.readOnly = true;
        for (const caixa of caixas) caixa.disabled = true;

        await carregarAprovacoes();
      } catch (erro) {
        if (erro instanceof ErroSessao) return;
        if (erro instanceof TypeError) mostrarFaixaRede();

        mensagem.dataset.tipo = "erro";
        mensagem.textContent =
          "Não consegui registrar a decisão. Verifique se o hub está rodando e tente de novo.";
        enviando = false;
        aprovar.disabled = false;
        rejeitar.disabled = false;
      }
    }

    aprovar.addEventListener("click", () => {
      void decidir("aprovar");
    });
    rejeitar.addEventListener("click", () => {
      void decidir("rejeitar");
    });

    artigo.append(titulo, descricao, link, fieldset, campoObservacao, acoes, mensagem);
    return artigo;
  }

  function normalizarChecklist(valor) {
    if (!Array.isArray(valor) || valor.length === 0) {
      return CHECKLIST_PADRAO.map((label) => ({ label, feito: false }));
    }

    const itens = [];
    valor.forEach((entrada, indice) => {
      if (typeof entrada === "string") {
        const label = entrada.trim();
        if (label) itens.push({ label, feito: false });
        return;
      }

      if (entrada && typeof entrada === "object") {
        const label = texto(entrada.label) || `Item ${indice + 1}`;
        itens.push({ label, feito: entrada.feito === true });
      }
    });

    return itens.length > 0
      ? itens
      : CHECKLIST_PADRAO.map((label) => ({ label, feito: false }));
  }

  function criarItemHistorico(item) {
    const tituloTexto = texto(item.titulo) || "Entrega sem título";
    const decisao = item.status === "aprovado" ? "aprovado" : "ajuste";
    const data = formatarData(item.decididoEm) || formatarData(item.criadoEm);

    const artigo = document.createElement("article");
    artigo.className = "item-historico";

    const topo = document.createElement("div");
    topo.className = "historico-topo";

    const titulo = document.createElement("h4");
    titulo.id = idUnico("historico");
    titulo.className = "historico-titulo";
    titulo.textContent = tituloTexto;
    artigo.setAttribute("aria-labelledby", titulo.id);

    topo.append(titulo, criarSeloStatus(decisao));

    const dataEl = document.createElement(data ? "time" : "span");
    dataEl.className = "historico-data";
    if (data) {
      dataEl.dateTime = data.iso;
      dataEl.textContent = data.texto;
    } else {
      dataEl.textContent = "Data não registrada";
    }

    const observacao = document.createElement("p");
    observacao.className = "historico-observacao";
    observacao.textContent = texto(item.observacao) || "Sem observação.";

    artigo.append(topo, dataEl, observacao);
    return artigo;
  }

  function formatarData(valor) {
    if (typeof valor !== "string" || valor.trim() === "") return null;
    const data = new Date(valor);
    if (Number.isNaN(data.getTime())) return null;

    return {
      texto: formatadorData.format(data),
      iso: data.toISOString(),
    };
  }

  function dataOrdenacao(item) {
    const data = new Date(item.decididoEm || item.criadoEm || 0);
    return Number.isNaN(data.getTime()) ? 0 : data.getTime();
  }

  function mostrarErroAprovacoes() {
    if (el.aprovacoesPendentes) {
      el.aprovacoesPendentes.replaceChildren(
        criarEstado(
          "Não consegui carregar as aprovações. Clique em Atualizar para tentar de novo.",
          "estado-erro",
        ),
      );
    }
    if (el.aprovacoesHistorico) {
      el.aprovacoesHistorico.replaceChildren(
        criarEstado("Não consegui carregar o histórico.", "estado-erro"),
      );
    }
  }

  function mostrarAvisoAcao(mensagem) {
    if (!el.avisoAcao) return;
    el.avisoAcao.textContent = mensagem;
    el.avisoAcao.hidden = false;
  }

  async function copiarTexto(valor, botao) {
    const conteudo = String(valor ?? "");
    if (!conteudo) return;

    let copiado = false;
    let usouFallback = false;

    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
        throw new Error("Clipboard indisponível.");
      }
      await navigator.clipboard.writeText(conteudo);
      copiado = true;
    } catch {
      usouFallback = true;
      copiado = copiarComSelecao(conteudo);
    }

    if (!copiado) {
      window.alert("Não consegui copiar automaticamente. Selecione e copie manualmente.");
      return;
    }

    if (usouFallback) botao.focus({ preventScroll: true });
    feedbackCopiado(botao);
  }

  function copiarComSelecao(conteudo) {
    const area = document.createElement("textarea");
    area.className = "campo-copia-oculto";
    area.value = conteudo;
    area.setAttribute("readonly", "");
    area.setAttribute("aria-hidden", "true");
    document.body.append(area);

    let copiado = false;
    try {
      area.select();
      area.setSelectionRange(0, area.value.length);
      copiado =
        typeof document.execCommand === "function" && document.execCommand("copy");
    } catch {
      copiado = false;
    } finally {
      area.remove();
    }

    return copiado;
  }

  function feedbackCopiado(botao) {
    if (!botao.dataset.rotuloOriginal) {
      botao.dataset.rotuloOriginal = botao.textContent;
    }

    botao.textContent = "Copiado!";

    const anterior = temporizadoresCopia.get(botao);
    if (anterior) window.clearTimeout(anterior);

    const temporizador = window.setTimeout(() => {
      botao.textContent = botao.dataset.rotuloOriginal;
      temporizadoresCopia.delete(botao);
    }, TEMPO_COPIA_MS);

    temporizadoresCopia.set(botao, temporizador);

    if (el.avisoCopia) el.avisoCopia.textContent = "Copiado!";
  }

  function mostrarFaixaRede() {
    if (el.faixaRede) el.faixaRede.hidden = false;
  }

  function esconderFaixaRede() {
    if (el.faixaRede) el.faixaRede.hidden = true;
  }

  async function pedirJson(caminho) {
    const resposta = await pedir(caminho);
    if (!resposta.ok) throw new ErroResposta(resposta.status);
    return resposta.json();
  }

  async function enviarDecisao(id, decisao, observacao) {
    const resposta = await pedir(
      `/api/aprovacoes/${encodeURIComponent(id)}/${decisao}`,
      {
        method: "POST",
        body: JSON.stringify({ observacao }),
      },
    );

    if (!resposta.ok) throw new ErroResposta(resposta.status);
    return resposta.json().catch(() => null);
  }

  async function pedir(caminho, opcoes = {}) {
    const cabecalhos = {
      Accept: "application/json",
      ...(opcoes.headers || {}),
    };

    if (
      opcoes.body !== undefined &&
      !Object.keys(cabecalhos).some(
        (chave) => chave.toLowerCase() === "content-type",
      )
    ) {
      cabecalhos["Content-Type"] = "application/json";
    }

    const resposta = await fetch(caminho, {
      credentials: "same-origin",
      ...opcoes,
      headers: cabecalhos,
    });

    if (resposta.status === 401) {
      redirecionarParaLogin();
      throw new ErroSessao();
    }

    return resposta;
  }

  function redirecionarParaLogin() {
    if (redirecionando) return;
    redirecionando = true;
    window.location.replace("/login");
  }

  const NS_SVG = "http://www.w3.org/2000/svg";
  const CAMINHOS_CATEGORIA = {
    Marketing: [
      "M4 11v2a1 1 0 0 0 1 1h2l5 4V6L7 10H5a1 1 0 0 0-1 1Z",
      "M15.5 8.5a4 4 0 0 1 0 7",
    ],
    "Painéis": ["M4 4h16v16H4z", "M4 9h16", "M10 9v11"],
    Ferramentas: ["M4 6h16v12H4z", "M8 10l2 2-2 2", "M13 14h4"],
    Outros: ["M4 4h6v6H4z", "M14 4h6v6h-6z", "M4 14h6v6H4z", "M14 14h6v6h-6z"],
  };

  function criarIconeCategoria(categoria) {
    const svg = document.createElementNS(NS_SVG, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");

    const desenhos = CAMINHOS_CATEGORIA[categoria] ?? CAMINHOS_CATEGORIA.Outros;
    for (const desenho of desenhos) {
      const caminho = document.createElementNS(NS_SVG, "path");
      caminho.setAttribute("d", desenho);
      caminho.setAttribute("fill", "none");
      caminho.setAttribute("stroke", "currentColor");
      caminho.setAttribute("stroke-width", "1.7");
      caminho.setAttribute("stroke-linecap", "round");
      caminho.setAttribute("stroke-linejoin", "round");
      svg.append(caminho);
    }

    return svg;
  }

  function categoriaCanonica(valor) {
    const categoria = texto(valor) || "Outros";
    const chave = normalizarTexto(categoria);
    const conhecida = CATEGORIAS.find(
      (candidata) => normalizarTexto(candidata) === chave,
    );
    return conhecida || categoria;
  }

  function normalizarTexto(valor) {
    return String(valor)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function urlSegura(valor) {
    if (typeof valor !== "string") return null;
    const limpo = valor.trim();
    if (limpo === "") return null;
    if (limpo.startsWith("/") && !limpo.startsWith("//")) return limpo;

    try {
      const endereco = new URL(limpo);
      if (endereco.protocol === "http:" || endereco.protocol === "https:") {
        return endereco.href;
      }
    } catch {
      return null;
    }

    return null;
  }

  function texto(valor) {
    return typeof valor === "string" ? valor.trim() : "";
  }

  function idUnico(prefixo) {
    contadorIds += 1;
    return `${prefixo}-${contadorIds}`;
  }

  function criarEstado(mensagem, classe) {
    const paragrafo = document.createElement("p");
    paragrafo.className = classe || "estado-vazio";
    paragrafo.textContent = mensagem;
    return paragrafo;
  }

  function iniciarAbas() {
    el.abas = Array.from(document.querySelectorAll('[role="tab"]'));
    el.paineis = new Map();

    for (const aba of el.abas) {
      const painel = document.getElementById(aba.getAttribute("aria-controls") || "");
      if (painel) el.paineis.set(aba.id, painel);

      aba.addEventListener("click", () => {
        ativarAba(aba, false);
      });

      aba.addEventListener("keydown", (evento) => {
        const atual = el.abas.indexOf(aba);
        if (atual === -1) return;

        let destino = -1;
        if (evento.key === "ArrowRight") destino = (atual + 1) % el.abas.length;
        else if (evento.key === "ArrowLeft") destino = (atual - 1 + el.abas.length) % el.abas.length;
        else if (evento.key === "Home") destino = 0;
        else if (evento.key === "End") destino = el.abas.length - 1;

        if (destino === -1) return;
        evento.preventDefault();
        ativarAba(el.abas[destino], true);
      });
    }

    for (const botao of document.querySelectorAll("[data-abrir-aba]")) {
      botao.addEventListener("click", () => {
        const destino = document.getElementById(botao.dataset.abrirAba || "");
        if (destino && destino.getAttribute("role") === "tab") {
          ativarAba(destino, true);
        }
      });
    }
  }

  function ativarAba(aba, focar) {
    if (!el.abas) return;

    for (const candidata of el.abas) {
      const ativa = candidata === aba;
      candidata.setAttribute("aria-selected", ativa ? "true" : "false");
      candidata.tabIndex = ativa ? 0 : -1;
      const painel = el.paineis.get(candidata.id);
      if (painel) painel.hidden = !ativa;
    }

    if (focar) aba.focus();
    void carregarDadosDaAba(aba.id);
  }

  function abaAtivaId() {
    const ativa = document.querySelector('[role="tab"][aria-selected="true"]');
    return ativa?.id || "aba-projetos";
  }

  function carregarDadosDaAba(id, { forcar = false } = {}) {
    if (id === "aba-sinais" && (forcar || !estado.sinaisCarregados)) return carregarSinais();
    if (id === "aba-custos" && (forcar || !estado.financeiroCarregado)) return carregarFinanceiro();
    if (id === "aba-frentes" && (forcar || !estado.frentesCarregadas)) return carregarFrentes();
    if (id === "aba-negocios" && (forcar || !estado.negociosCarregados)) return carregarNegocios();
    if (id === "aba-laboratorio" && (forcar || !estado.laboratorioCarregado)) {
      return carregarLaboratorio();
    }
    if (id === "aba-autonomia" && (forcar || !estado.autonomiaCarregada)) {
      return carregarAutonomia();
    }
    if (id === "aba-documentos" && (forcar || !estado.documentosCarregados)) {
      return carregarDocumentos();
    }
    return Promise.resolve();
  }

  async function carregarSinais() {
    if (atualizandoSinais) return;
    atualizandoSinais = true;
    if (el.sinaisCartoes) el.sinaisCartoes.setAttribute("aria-busy", "true");
    if (el.sinaisServicos) el.sinaisServicos.setAttribute("aria-busy", "true");

    try {
      const dados = await pedirJson("/api/sinais");
      estado.sinais = normalizarSinais(dados);
      estado.sinaisCarregados = true;
      desenharSinais();
      esconderFaixaRede();
    } catch (erro) {
      if (erro instanceof ErroSessao) return;
      if (erro instanceof TypeError) mostrarFaixaRede();
      mostrarErroSinais();
    } finally {
      atualizandoSinais = false;
      if (el.sinaisCartoes) el.sinaisCartoes.setAttribute("aria-busy", "false");
      if (el.sinaisServicos) el.sinaisServicos.setAttribute("aria-busy", "false");
    }
  }

  function normalizarSinais(dados) {
    const servicos = Array.isArray(dados?.servicos)
      ? dados.servicos
          .filter(
            (servico) =>
              servico &&
              typeof servico === "object" &&
              servico.id !== undefined &&
              servico.id !== null,
          )
          .map((servico) => ({
            id: String(servico.id),
            nome: texto(servico.nome),
            status: STATUS_VALIDOS.has(servico.status) ? servico.status : "fora",
            latenciaMs: Number.isFinite(servico.latenciaMs) ? servico.latenciaMs : null,
            verificadoEm: texto(servico.verificadoEm),
          }))
      : [];

    return {
      servicos,
      git: {
        hash: texto(dados?.git?.hash),
        data: texto(dados?.git?.data),
      },
      testes: {
        data: texto(dados?.testes?.data),
        vermelhos: Number.isInteger(dados?.testes?.vermelhos) ? dados.testes.vermelhos : null,
      },
      diario: {
        ultimaLinha: texto(dados?.diario?.ultimaLinha),
      },
    };
  }

  function desenharSinais() {
    if (!estado.sinais || !el.sinaisCartoes || !el.sinaisServicos) return;

    const sinais = estado.sinais;
    const total = sinais.servicos.length;
    const noAr = sinais.servicos.filter((servico) => servico.status === "no_ar").length;
    const baselineData = formatarDataCurta(sinais.testes.data);
    const baselineDetalhe =
      sinais.testes.vermelhos === null
        ? "Contagem de testes vermelhos indisponível."
        : sinais.testes.vermelhos === 0
          ? "Nenhum teste vermelho no baseline."
          : `${sinais.testes.vermelhos} ${
              sinais.testes.vermelhos === 1 ? "teste vermelho" : "testes vermelhos"
            } no baseline.`;
    const gitData = formatarDataHora(sinais.git.data);

    const cartoes = [
      criarCartaoResumo(
        "Último commit",
        sinais.git.hash || "Sem commit",
        gitData ? `Registrado em ${gitData}.` : "Data do commit indisponível.",
        { mono: Boolean(sinais.git.hash) },
      ),
      criarCartaoResumo(
        "Serviços no ar",
        `${noAr} de ${total}`,
        total === 0 ? "Nenhum serviço configurado." : "Verificação feita agora há pouco.",
      ),
      criarCartaoResumo(
        "Baseline de testes",
        baselineData || "Sem baseline",
        baselineData ? baselineDetalhe : "O arquivo docs/relatorios/BASELINE-TESTES.md ainda não existe.",
      ),
      criarCartaoResumo(
        "Última entrada do diário",
        sinais.diario.ultimaLinha || "Diário ainda sem entradas.",
        sinais.diario.ultimaLinha ? "Trecho da última linha do diário." : "O arquivo docs/relatorios/DIARIO.md ainda não existe.",
        { longo: true },
      ),
    ];

    const fragmentoCartoes = document.createDocumentFragment();
    for (const cartao of cartoes) fragmentoCartoes.append(cartao);
    el.sinaisCartoes.replaceChildren(fragmentoCartoes);

    if (sinais.servicos.length === 0) {
      el.sinaisServicos.replaceChildren(
        criarEstado("Nenhum serviço configurado em scripts/hub/servicos.json.", "estado-vazio"),
      );
      return;
    }

    const fragmentoServicos = document.createDocumentFragment();
    for (const servico of sinais.servicos) {
      fragmentoServicos.append(criarLinhaSinalServico(servico));
    }
    el.sinaisServicos.replaceChildren(fragmentoServicos);
  }

  function criarLinhaSinalServico(servico) {
    const artigo = document.createElement("article");
    artigo.className = "linha-sinal-servico";

    const bloco = document.createElement("div");
    bloco.className = "linha-sinal-servico-info";

    const nome = document.createElement("h4");
    nome.className = "linha-sinal-servico-nome";
    nome.textContent = servico.nome || "Serviço sem nome";

    const identificador = document.createElement("span");
    identificador.className = "linha-sinal-servico-id";
    identificador.textContent = servico.id;

    bloco.append(nome, identificador);

    const direito = document.createElement("div");
    direito.className = "linha-sinal-servico-status";

    const latencia = document.createElement("span");
    latencia.className = "sinal-latencia";
    latencia.textContent = formatarLatencia(servico);

    direito.append(criarSeloStatus(servico.status), latencia);
    artigo.append(bloco, direito);
    return artigo;
  }

  function mostrarErroSinais() {
    if (el.sinaisCartoes) {
      el.sinaisCartoes.replaceChildren(
        criarEstado(
          "Não consegui carregar os sinais vitais. Clique em Atualizar para tentar de novo.",
          "estado-erro",
        ),
      );
    }
    if (el.sinaisServicos) {
      el.sinaisServicos.replaceChildren(
        criarEstado("Não consegui carregar os serviços.", "estado-erro"),
      );
    }
  }

  async function carregarFinanceiro() {
    if (atualizandoFinanceiro) return;
    atualizandoFinanceiro = true;
    if (el.custosResumo) el.custosResumo.setAttribute("aria-busy", "true");
    if (el.custosLista) el.custosLista.setAttribute("aria-busy", "true");

    try {
      const dados = await pedirJson("/api/financeiro");
      estado.financeiro = normalizarFinanceiro(dados);
      estado.financeiroCarregado = true;
      desenharFinanceiro();
      esconderFaixaRede();
    } catch (erro) {
      if (erro instanceof ErroSessao) return;
      if (erro instanceof TypeError) mostrarFaixaRede();
      mostrarErroFinanceiro();
    } finally {
      atualizandoFinanceiro = false;
      if (el.custosResumo) el.custosResumo.setAttribute("aria-busy", "false");
      if (el.custosLista) el.custosLista.setAttribute("aria-busy", "false");
    }
  }

  function normalizarFinanceiro(dados) {
    const lista = Array.isArray(dados?.assinaturas)
      ? dados.assinaturas.filter(
          (assinatura) => assinatura && typeof assinatura === "object" && !Array.isArray(assinatura),
        )
      : [];
    const resumo = dados?.resumo && typeof dados.resumo === "object" ? dados.resumo : {};

    return {
      atualizadoEm: texto(dados?.atualizadoEm),
      aviso: texto(dados?.aviso),
      assinaturas: lista,
      resumo: {
        totalMensalCentavos: numeroOuZero(resumo.totalMensalCentavos),
        aVencer7d: inteiroOuZero(resumo.aVencer7d),
        vencidas: inteiroOuZero(resumo.vencidas),
        aConfirmar: inteiroOuZero(resumo.aConfirmar),
        totalAssinaturas: Number.isInteger(resumo.totalAssinaturas)
          ? resumo.totalAssinaturas
          : lista.length,
      },
    };
  }

  function desenharFinanceiro() {
    if (!estado.financeiro || !el.custosResumo || !el.custosLista) return;

    const financeiro = estado.financeiro;

    if (el.custosAviso) {
      el.custosAviso.textContent = financeiro.aviso;
      el.custosAviso.hidden = financeiro.aviso === "";
    }

    const totalAssinaturas = financeiro.resumo.totalAssinaturas;
    const cartoes = [
      criarCartaoResumo(
        "Total mensal",
        formatarCentavos(financeiro.resumo.totalMensalCentavos),
        `${totalAssinaturas} ${totalAssinaturas === 1 ? "assinatura" : "assinaturas"} registradas.`,
        { classe: "cartao-custo-total" },
      ),
      criarCartaoResumo(
        "A vencer em 7 dias",
        String(financeiro.resumo.aVencer7d),
        "Cobranças com data entre hoje e os próximos 7 dias.",
        { classe: "cartao-contador" },
      ),
      criarCartaoResumo(
        "Vencidas",
        String(financeiro.resumo.vencidas),
        "Assinaturas com pagamento atrasado.",
        { classe: "cartao-contador" },
      ),
      criarCartaoResumo(
        "A confirmar",
        String(financeiro.resumo.aConfirmar),
        "Assinaturas que ainda precisam de confirmação.",
        { classe: "cartao-contador" },
      ),
    ];

    const fragmentoResumo = document.createDocumentFragment();
    for (const cartao of cartoes) fragmentoResumo.append(cartao);
    el.custosResumo.replaceChildren(fragmentoResumo);

    if (financeiro.assinaturas.length === 0) {
      el.custosLista.replaceChildren(
        criarEstado(
          financeiro.aviso
            ? "Quando o chefe preencher docs/financeiro/assinaturas.json, cada assinatura aparece aqui com serviço, plano, valor e próxima cobrança."
            : "Nenhuma assinatura registrada por enquanto. O arquivo docs/financeiro/assinaturas.json está vazio.",
          "estado-vazio",
        ),
      );
      return;
    }

    const fragmentoLista = document.createDocumentFragment();
    for (const assinatura of financeiro.assinaturas) {
      fragmentoLista.append(criarCartaoAssinatura(assinatura));
    }
    el.custosLista.replaceChildren(fragmentoLista);
  }

  function criarCartaoAssinatura(assinatura) {
    const servico = texto(assinatura.servico) || texto(assinatura.nome) || "Serviço sem nome";
    const plano = texto(assinatura.plano) || "Plano não informado";
    const valor = formatarCentavos(assinatura.valorMensalCentavos);
    const cobranca = formatarDataCurta(assinatura.proximaCobranca);
    const status = normalizarChaveStatus(assinatura.status);
    const url = urlDoPainel(assinatura);

    const artigo = document.createElement("article");
    artigo.className = "cartao-assinatura";

    const topo = document.createElement("div");
    topo.className = "cartao-assinatura-topo";

    const titulo = document.createElement("h4");
    titulo.className = "cartao-assinatura-nome";
    titulo.textContent = servico;
    titulo.id = idUnico("assinatura");
    artigo.setAttribute("aria-labelledby", titulo.id);

    topo.append(titulo, criarSeloStatus(status));

    const dados = document.createElement("dl");
    dados.className = "dados-assinatura";
    dados.append(
      criarParDados("Plano", plano),
      criarParDados("Valor mensal", valor),
      criarParDados("Próxima cobrança", cobranca || "Não informada"),
    );

    artigo.append(topo, dados);

    const acoes = document.createElement("div");
    acoes.className = "acoes-cartao";

    if (url) {
      const link = document.createElement("a");
      link.className = "botao botao-secundario link-painel";
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Abrir painel";
      link.setAttribute("aria-label", `Abrir painel de ${servico} em nova aba`);
      acoes.append(link);
    } else {
      const semLink = document.createElement("p");
      semLink.className = "assinatura-sem-link";
      semLink.textContent = "Painel não informado.";
      acoes.append(semLink);
    }

    const idAssinatura = texto(assinatura.id);
    const editar = document.createElement("button");
    editar.type = "button";
    editar.className = "botao botao-secundario";
    editar.textContent = "Editar";
    editar.setAttribute("aria-label", `Editar assinatura ${servico}`);
    if (idAssinatura) {
      editar.dataset.editarAssinatura = idAssinatura;
      editar.addEventListener("click", () => abrirDialogoAssinatura(assinatura, editar));
    } else {
      editar.disabled = true;
      editar.title = "Esta assinatura não tem identificador para editar.";
    }
    acoes.append(editar);
    artigo.append(acoes);

    return artigo;
  }

  function mostrarErroFinanceiro() {
    if (el.custosResumo) {
      el.custosResumo.replaceChildren(
        criarEstado(
          "Não consegui carregar os custos. Clique em Atualizar para tentar de novo.",
          "estado-erro",
        ),
      );
    }
    if (el.custosLista) {
      el.custosLista.replaceChildren(
        criarEstado("Não consegui carregar as assinaturas.", "estado-erro"),
      );
    }
    if (el.custosAviso) el.custosAviso.hidden = true;
  }

  async function carregarFrentes() {
    if (atualizandoFrentes) return;
    atualizandoFrentes = true;
    if (el.frentesLista) el.frentesLista.setAttribute("aria-busy", "true");

    try {
      const dados = await pedirJson("/api/frentes");
      estado.frentes = normalizarFrentes(dados);
      estado.frentesCarregadas = true;
      desenharFrentes();
      esconderFaixaRede();
    } catch (erro) {
      if (erro instanceof ErroSessao) return;
      if (erro instanceof TypeError) mostrarFaixaRede();
      mostrarErroFrentes();
    } finally {
      atualizandoFrentes = false;
      if (el.frentesLista) el.frentesLista.setAttribute("aria-busy", "false");
    }
  }

  function normalizarFrentes(dados) {
    const lista = Array.isArray(dados?.frentes)
      ? dados.frentes.filter(
          (frente) => frente && typeof frente === "object" && !Array.isArray(frente),
        )
      : [];

    return {
      atualizadoEm: texto(dados?.atualizadoEm),
      aviso: texto(dados?.aviso),
      frentes: lista.map((frente, indice) => ({
        id: texto(frente.id) || `frente-${indice + 1}`,
        nome: texto(frente.nome) || "Frente sem nome",
        dono: texto(frente.dono),
        estado: texto(frente.estado) || "estado_nao_informado",
        portao: texto(frente.portao),
        proximoPasso: texto(frente.proximoPasso),
        bloqueio: texto(frente.bloqueio) || null,
        atualizadoEm: texto(frente.atualizadoEm),
      })),
    };
  }

  function desenharFrentes() {
    if (!estado.frentes || !el.frentesLista) return;

    const frentes = estado.frentes.frentes;
    const abertas = frentes.filter(frenteEstaAberta).length;

    if (el.frentesAlerta) {
      if (abertas > 3) {
        el.frentesAlerta.textContent = `Atenção: ${abertas} frentes abertas. O combinado é no máximo 3 frentes por vez. Feche uma antes de abrir outra.`;
        el.frentesAlerta.hidden = false;
      } else {
        el.frentesAlerta.hidden = true;
        el.frentesAlerta.textContent = "";
      }
    }

    if (el.frentesAviso) {
      el.frentesAviso.textContent = estado.frentes.aviso;
      el.frentesAviso.hidden = estado.frentes.aviso === "";
    }

    if (frentes.length === 0) {
      el.frentesLista.replaceChildren(
        criarEstado(
          estado.frentes.aviso
            ? "Quando o chefe preencher docs/estado/frentes.json, cada frente aparece aqui com dono, estado, portão e próximo passo."
            : "Nenhuma frente registrada por enquanto.",
          "estado-vazio",
        ),
      );
      return;
    }

    const fragmento = document.createDocumentFragment();
    for (const frente of frentes) fragmento.append(criarCartaoFrente(frente));
    el.frentesLista.replaceChildren(fragmento);
  }

  function frenteEstaAberta(frente) {
    return !ESTADOS_FECHADOS.has(normalizarTexto(frente.estado).replace(/\s+/g, "_"));
  }

  function criarCartaoFrente(frente) {
    const artigo = document.createElement("article");
    artigo.className = "cartao-frente";

    const topo = document.createElement("div");
    topo.className = "cartao-frente-topo";

    const titulo = document.createElement("h4");
    titulo.className = "cartao-frente-nome";
    titulo.textContent = frente.nome;
    titulo.id = idUnico("frente");

    const selo = document.createElement("span");
    selo.className = "selo selo-estado-frente";
    selo.dataset.estado = normalizarTexto(frente.estado).replace(/\s+/g, "_");
    selo.textContent = frente.estado.replace(/_/g, " ");
    selo.setAttribute("aria-label", `Estado: ${frente.estado.replace(/_/g, " ")}`);

    topo.append(titulo, selo);

    const dados = document.createElement("dl");
    dados.className = "dados-frente";
    dados.append(
      criarParDados("Dono", frente.dono || "Dono não informado"),
      criarParDados("Portão", frente.portao || "Portão não informado"),
      criarParDados("Próximo passo", frente.proximoPasso || "Próximo passo não informado."),
      criarParDados("Bloqueio", frente.bloqueio || "Nenhum bloqueio."),
    );

    const acoes = document.createElement("div");
    acoes.className = "acoes-cartao";

    const atualizar = document.createElement("button");
    atualizar.type = "button";
    atualizar.className = "botao botao-secundario";
    atualizar.textContent = "Atualizar";
    atualizar.dataset.atualizarFrente = frente.id;
    atualizar.setAttribute("aria-label", `Atualizar frente ${frente.nome}`);
    atualizar.addEventListener("click", () => abrirDialogoFrente(frente, atualizar));
    acoes.append(atualizar);

    artigo.append(topo, dados, acoes);
    artigo.setAttribute("aria-labelledby", titulo.id);
    return artigo;
  }

  function mostrarErroFrentes() {
    if (el.frentesLista) {
      el.frentesLista.replaceChildren(
        criarEstado(
          "Não consegui carregar as frentes. Clique em Atualizar para tentar de novo.",
          "estado-erro",
        ),
      );
    }
    if (el.frentesAlerta) el.frentesAlerta.hidden = true;
    if (el.frentesAviso) el.frentesAviso.hidden = true;
  }

  async function carregarNegocios() {
    if (atualizandoNegocios) return;
    atualizandoNegocios = true;
    definirBusyNegocios(true);

    try {
      const dados = await pedirJson("/api/negocios");
      estado.negocios = normalizarNegocios(dados);
      estado.negociosCarregados = true;
      desenharNegocios();
      limparAvisoNegocios();
      esconderFaixaRede();
    } catch (erro) {
      if (erro instanceof ErroSessao) return;
      if (erro instanceof TypeError) mostrarFaixaRede();
      estado.negocios = null;
      estado.negociosCarregados = false;
      mostrarErroNegocios();
    } finally {
      atualizandoNegocios = false;
      definirBusyNegocios(false);
    }
  }

  function definirBusyNegocios(ocupado) {
    const valor = ocupado ? "true" : "false";
    for (const alvo of [
      el.negociosMetas,
      el.negociosRadar,
      el.negociosPipeline,
      el.negociosPilotos,
    ]) {
      if (alvo) alvo.setAttribute("aria-busy", valor);
    }
  }

  function normalizarNegocios(dados) {
    const bruto = dados && typeof dados === "object" && !Array.isArray(dados) ? dados : {};
    const metasBase =
      bruto.metas && typeof bruto.metas === "object" && !Array.isArray(bruto.metas)
        ? bruto.metas
        : {};
    const metasNumero =
      metasBase.metas && typeof metasBase.metas === "object" && !Array.isArray(metasBase.metas)
        ? metasBase.metas
        : {};
    const resultadosBase =
      bruto.resultados && typeof bruto.resultados === "object" && !Array.isArray(bruto.resultados)
        ? bruto.resultados
        : {};
    const resumo =
      bruto.resumo && typeof bruto.resumo === "object" && !Array.isArray(bruto.resumo)
        ? bruto.resumo
        : {};
    const resumoMetas =
      resumo.metas && typeof resumo.metas === "object" && !Array.isArray(resumo.metas)
        ? resumo.metas
        : {};
    const resumoPipeline =
      resumo.pipeline && typeof resumo.pipeline === "object" && !Array.isArray(resumo.pipeline)
        ? resumo.pipeline
        : {};
    const resumoPorEtapa =
      resumoPipeline.porEtapa &&
      typeof resumoPipeline.porEtapa === "object" &&
      !Array.isArray(resumoPipeline.porEtapa)
        ? resumoPipeline.porEtapa
        : {};

    const oportunidades = Array.isArray(bruto.oportunidades?.itens)
      ? bruto.oportunidades.itens
          .filter((item) => item && typeof item === "object" && !Array.isArray(item))
          .map((item, indice) => ({
            id: texto(item.id) || `oportunidade-${indice + 1}`,
            titulo: texto(item.titulo) || "Oportunidade sem título",
            segmento: texto(item.segmento),
            dor: texto(item.dor),
            evidencia: texto(item.evidencia),
            scoreTotal: totalScoreOportunidade(item.score),
            ofertaSugerida: texto(item.ofertaSugerida),
            status: texto(item.status).toLowerCase() || "monitorar",
            proximoPasso: texto(item.proximoPasso),
          }))
      : [];

    const leads = Array.isArray(bruto.pipeline?.leads)
      ? bruto.pipeline.leads
          .filter((lead) => lead && typeof lead === "object" && !Array.isArray(lead))
          .map((lead) => {
            const etapa = texto(lead.etapa).toLowerCase();
            return {
              id: texto(lead.id),
              nome: texto(lead.nome) || "Lead sem nome",
              segmento: texto(lead.segmento).toLowerCase(),
              contato: texto(lead.contato),
              etapa: ETAPAS_PIPELINE.includes(etapa) ? etapa : "lead",
              valorEstimadoCentavos: inteiroOuZero(lead.valorEstimadoCentavos),
              proximoPasso: texto(lead.proximoPasso),
              observacao: texto(lead.observacao),
            };
          })
          .filter((lead) => lead.id !== "")
      : [];

    const pilotos = Array.isArray(metasBase.pilotos)
      ? metasBase.pilotos
          .filter((piloto) => piloto && typeof piloto === "object" && !Array.isArray(piloto))
          .map((piloto, indice) => ({
            id: texto(piloto.id) || `piloto-${indice + 1}`,
            nome: texto(piloto.nome) || "Piloto sem nome",
            prazo: texto(piloto.prazo),
            meta: texto(piloto.meta),
            status: texto(piloto.status).toLowerCase() || "planejado",
          }))
      : [];

    const clientes90d = inteiroOuZero(resumoMetas.clientes90d ?? metasNumero.clientes90d);
    const clientesAtuais = inteiroOuZero(
      resumoMetas.clientesAtuais ?? resultadosBase.clientesAtivos,
    );
    const mrrAlvo = numeroOuZero(resumoMetas.mrrAlvo ?? metasNumero.mrrAlvoCentavos);
    const mrrAtual = numeroOuZero(resumoMetas.mrrAtual ?? resultadosBase.mrrCentavos);
    const setupAlvo = numeroOuZero(
      resumoMetas.setupAlvo ?? metasNumero.setupAlvoCentavos,
    );
    const setupAtual = numeroOuZero(
      resumoMetas.setupAtual ?? resultadosBase.setupRecebidoCentavos,
    );
    const agencias90d = inteiroOuZero(metasNumero.agencias90d);
    const agenciasAtuais = inteiroOuZero(resultadosBase.agenciasAtivas);

    const porEtapa = { lead: 0, qualificado: 0, proposta: 0, cliente: 0, perdido: 0 };
    for (const etapa of ETAPAS_PIPELINE) {
      porEtapa[etapa] = Number.isInteger(resumoPorEtapa[etapa])
        ? resumoPorEtapa[etapa]
        : leads.filter((lead) => lead.etapa === etapa).length;
    }

    return {
      oportunidades,
      pipeline: {
        porEtapa,
        total: leads.length,
        leads,
      },
      metas: {
        clientes90d,
        clientesAtuais,
        progressoClientesPercent:
          typeof resumoMetas.progressoClientesPercent === "number" &&
          Number.isFinite(resumoMetas.progressoClientesPercent)
            ? resumoMetas.progressoClientesPercent
            : calcularProgresso(clientesAtuais, clientes90d),
        mrrAlvo,
        mrrAtual,
        progressoMrrPercent:
          typeof resumoMetas.progressoMrrPercent === "number" &&
          Number.isFinite(resumoMetas.progressoMrrPercent)
            ? resumoMetas.progressoMrrPercent
            : calcularProgresso(mrrAtual, mrrAlvo),
        setupAlvo,
        setupAtual,
        progressoSetupPercent: calcularProgresso(setupAtual, setupAlvo),
        agencias90d,
        agenciasAtuais,
        progressoAgenciasPercent: calcularProgresso(agenciasAtuais, agencias90d),
        pilotos,
      },
      resultados: {
        atualizadoEm: texto(resultadosBase.atualizadoEm),
        clientesAtivos: clientesAtuais,
        agenciasAtivas: agenciasAtuais,
        mrrCentavos: mrrAtual,
        setupRecebidoCentavos: setupAtual,
        churnPercent: numeroOuNulo(resultadosBase.churnPercent),
        observacao: texto(resultadosBase.observacao),
      },
    };
  }

  function totalScoreOportunidade(score) {
    if (!score || typeof score !== "object" || Array.isArray(score)) return 0;
    return Object.values(score).reduce(
      (soma, valor) => soma + (Number.isFinite(valor) ? valor : 0),
      0,
    );
  }

  function desenharNegocios() {
    if (!estado.negocios) return;
    desenharMetasNegocio();
    desenharRadarNegocios();
    desenharPipelineNegocios();
    desenharPilotosNegocio();
  }

  function calcularProgresso(atual, alvo) {
    const valorAtual = Number.isFinite(atual) && atual >= 0 ? atual : 0;
    const valorAlvo = Number.isFinite(alvo) && alvo >= 0 ? alvo : 0;
    if (valorAlvo <= 0) return 0;
    return Math.round((valorAtual / valorAlvo) * 1000) / 10;
  }

  function nivelProgresso(percentual) {
    if (percentual >= 100) return "concluido";
    if (percentual >= 50) return "medio";
    if (percentual > 0) return "iniciado";
    return "zerado";
  }

  function criarBarraMeta(rotulo, percentual) {
    const barra = document.createElement("div");
    barra.className = "barra-meta";
    barra.dataset.nivel = nivelProgresso(percentual);
    barra.setAttribute("role", "progressbar");
    barra.setAttribute("aria-label", rotulo);
    barra.setAttribute("aria-valuemin", "0");
    barra.setAttribute("aria-valuemax", "100");
    barra.setAttribute("aria-valuenow", String(Math.max(0, Math.min(100, Math.round(percentual)))));
    barra.setAttribute(
      "aria-valuetext",
      `${formatadorPercentual.format(percentual)}% da meta`,
    );

    const preenchimento = document.createElement("span");
    preenchimento.className = "barra-meta-preenchimento";
    preenchimento.style.width = `${Math.max(0, Math.min(100, percentual))}%`;
    barra.append(preenchimento);
    return barra;
  }

  function criarItemMetaNegocio({ rotulo, atualTexto, alvoTexto, percentual, detalhe }) {
    const artigo = document.createElement("article");
    artigo.className = "meta-negocio";

    const topo = document.createElement("div");
    topo.className = "meta-topo";

    const rotuloEl = document.createElement("p");
    rotuloEl.className = "meta-rotulo";
    rotuloEl.textContent = rotulo;

    const valorEl = document.createElement("p");
    valorEl.className = "meta-valor";
    valorEl.textContent = `${atualTexto} de ${alvoTexto}`;

    topo.append(rotuloEl, valorEl);

    const barra = criarBarraMeta(`Progresso de ${rotulo}`, percentual);

    const detalheEl = document.createElement("p");
    detalheEl.className = "meta-detalhe";
    detalheEl.textContent = `${formatadorPercentual.format(percentual)}% da meta. ${detalhe}`;

    artigo.append(topo, barra, detalheEl);
    return artigo;
  }

  function desenharMetasNegocio() {
    if (!el.negociosMetas || !estado.negocios) return;
    const metas = estado.negocios.metas;

    const itens = [
      criarItemMetaNegocio({
        rotulo: "Clientes em 90 dias",
        atualTexto: String(metas.clientesAtuais),
        alvoTexto: String(metas.clientes90d),
        percentual: metas.progressoClientesPercent,
        detalhe: "Meta de clientes pagantes em 90 dias.",
      }),
      criarItemMetaNegocio({
        rotulo: "MRR",
        atualTexto: formatarCentavos(metas.mrrAtual),
        alvoTexto: formatarCentavos(metas.mrrAlvo),
        percentual: metas.progressoMrrPercent,
        detalhe: "Meta de receita recorrente mensal.",
      }),
      criarItemMetaNegocio({
        rotulo: "Setup recebido",
        atualTexto: formatarCentavos(metas.setupAtual),
        alvoTexto: formatarCentavos(metas.setupAlvo),
        percentual: metas.progressoSetupPercent,
        detalhe: "Meta de implantação recebida no período.",
      }),
      criarItemMetaNegocio({
        rotulo: "Agências em 90 dias",
        atualTexto: String(metas.agenciasAtuais),
        alvoTexto: String(metas.agencias90d),
        percentual: metas.progressoAgenciasPercent,
        detalhe: "Meta de agências ativas em 90 dias.",
      }),
    ];

    const fragmento = document.createDocumentFragment();
    for (const item of itens) fragmento.append(item);

    if (
      metas.clientesAtuais === 0 &&
      metas.mrrAtual === 0 &&
      metas.setupAtual === 0 &&
      metas.agenciasAtuais === 0
    ) {
      const nota = document.createElement("p");
      nota.className = "meta-observacao";
      nota.textContent =
        "Ainda não medido: os resultados estão zerados de propósito. Clique em Atualizar resultados quando houver dado real.";
      fragmento.append(nota);
    }

    el.negociosMetas.replaceChildren(fragmento);
  }

  function desenharRadarNegocios() {
    if (!el.negociosRadar || !estado.negocios) return;

    if (estado.negocios.oportunidades.length === 0) {
      el.negociosRadar.replaceChildren(
        criarEstado(
          "Nenhuma oportunidade no radar. O radar é lido de docs/negocio/oportunidades.json, sem edição por aqui.",
          "estado-vazio",
        ),
      );
      return;
    }

    const fragmento = document.createDocumentFragment();
    for (const oportunidade of estado.negocios.oportunidades) {
      const artigo = document.createElement("article");
      artigo.className = "cartao-negocio-radar";

      const topo = document.createElement("div");
      topo.className = "negocio-radar-topo";

      const titulo = document.createElement("h4");
      titulo.className = "negocio-radar-titulo";
      titulo.id = idUnico("oportunidade");
      titulo.textContent = oportunidade.titulo;
      artigo.setAttribute("aria-labelledby", titulo.id);

      const segmento = document.createElement("span");
      segmento.className = "selo selo-segmento";
      segmento.dataset.segmento = oportunidade.segmento;
      segmento.textContent =
        ROTULOS_SEGMENTO_LEAD[oportunidade.segmento] || "Segmento não informado";

      topo.append(titulo, segmento);

      const dor = document.createElement("p");
      dor.className = "negocio-dor";
      dor.textContent = oportunidade.dor || "Dor não descrita no radar.";

      const dados = document.createElement("dl");
      dados.className = "dados-negocio";
      dados.append(
        criarParDados("Score total", `${oportunidade.scoreTotal} de 30`),
        criarParDados(
          "Status",
          ROTULOS_STATUS_NEGOCIO[oportunidade.status] ||
            oportunidade.status.replace(/_/g, " "),
        ),
        criarParDados(
          "Oferta sugerida",
          oportunidade.ofertaSugerida || "Oferta não informada.",
        ),
        criarParDados(
          "Próximo passo",
          oportunidade.proximoPasso || "Próximo passo não informado.",
        ),
      );

      artigo.append(topo, dor, dados);
      fragmento.append(artigo);
    }

    el.negociosRadar.replaceChildren(fragmento);
  }

  function criarEtapasPipeline(porEtapa) {
    const grade = document.createElement("div");
    grade.className = "pipeline-etapas";

    for (const etapa of ETAPAS_PIPELINE) {
      const caixa = document.createElement("div");
      caixa.className = "pipeline-etapa";
      caixa.dataset.etapa = etapa;

      const contagem = document.createElement("span");
      contagem.className = "pipeline-etapa-contagem";
      contagem.textContent = String(porEtapa[etapa] ?? 0);

      const rotulo = document.createElement("span");
      rotulo.className = "pipeline-etapa-rotulo";
      rotulo.textContent = ROTULOS_ETAPA_LEAD[etapa];

      const quantidade = porEtapa[etapa] ?? 0;
      caixa.setAttribute(
        "aria-label",
        `${ROTULOS_ETAPA_LEAD[etapa]}: ${quantidade} ${quantidade === 1 ? "lead" : "leads"}`,
      );

      caixa.append(contagem, rotulo);
      grade.append(caixa);
    }

    return grade;
  }

  function desenharPipelineNegocios() {
    if (!el.negociosPipeline || !estado.negocios) return;
    const pipeline = estado.negocios.pipeline;

    const fragmento = document.createDocumentFragment();
    fragmento.append(criarEtapasPipeline(pipeline.porEtapa));

    if (pipeline.leads.length === 0) {
      fragmento.append(
        criarEstado(
          "Nenhum lead ainda. Clique em Novo lead para registrar o primeiro contato. As cinco etapas acima mostram onde cada lead está.",
          "estado-vazio",
        ),
      );
      el.negociosPipeline.replaceChildren(fragmento);
      return;
    }

    const lista = document.createElement("div");
    lista.className = "negocios-leads";
    for (const lead of pipeline.leads) lista.append(criarCartaoLead(lead));
    fragmento.append(lista);

    el.negociosPipeline.replaceChildren(fragmento);
  }

  function criarCartaoLead(lead) {
    const artigo = document.createElement("article");
    artigo.className = "cartao-lead";
    artigo.dataset.leadId = lead.id;

    const topo = document.createElement("div");
    topo.className = "lead-topo";

    const titulo = document.createElement("h4");
    titulo.className = "lead-nome";
    titulo.id = idUnico("lead");
    titulo.textContent = lead.nome;
    artigo.setAttribute("aria-labelledby", titulo.id);

    const selo = document.createElement("span");
    selo.className = "selo selo-etapa";
    selo.dataset.etapa = lead.etapa;
    selo.textContent = ROTULOS_ETAPA_LEAD[lead.etapa] || "Etapa não informada";
    selo.setAttribute("aria-label", `Etapa: ${selo.textContent}`);

    topo.append(titulo, selo);

    const dados = document.createElement("dl");
    dados.className = "dados-lead";
    dados.append(
      criarParDados(
        "Segmento",
        ROTULOS_SEGMENTO_LEAD[lead.segmento] || "Segmento não informado",
      ),
      criarParDados("Valor estimado", formatarCentavos(lead.valorEstimadoCentavos)),
      criarParDados("Próximo passo", lead.proximoPasso || "Sem próximo passo definido."),
    );
    if (lead.contato) dados.append(criarParDados("Contato", lead.contato));
    if (lead.observacao) dados.append(criarParDados("Observação", lead.observacao));

    artigo.append(topo, dados);

    const acoes = document.createElement("div");
    acoes.className = "acoes-lead";

    const proximaEtapa = PROXIMA_ETAPA_LEAD[lead.etapa];
    if (proximaEtapa) {
      const avancar = document.createElement("button");
      avancar.type = "button";
      avancar.className = "botao botao-secundario";
      avancar.textContent = "Avançar";
      avancar.setAttribute(
        "aria-label",
        `Avançar ${lead.nome} para ${ROTULOS_ETAPA_LEAD[proximaEtapa]}`,
      );
      avancar.addEventListener("click", () => avancarLead(lead, avancar));
      acoes.append(avancar);
    }

    if (lead.etapa !== "cliente" && lead.etapa !== "perdido") {
      const perder = document.createElement("button");
      perder.type = "button";
      perder.className = "botao botao-perigo";
      perder.textContent = "Marcar perdido";
      perder.setAttribute("aria-label", `Marcar ${lead.nome} como perdido`);
      perder.addEventListener("click", () => abrirDialogoPerderLead(lead, perder));
      acoes.append(perder);
    }

    if (acoes.childElementCount > 0) artigo.append(acoes);

    if (lead.etapa === "cliente") {
      const final = document.createElement("p");
      final.className = "lead-etapa-final";
      final.textContent = "Cliente fechado: etapa final do pipeline.";
      artigo.append(final);
    } else if (lead.etapa === "perdido") {
      const final = document.createElement("p");
      final.className = "lead-etapa-final";
      final.textContent = "Lead perdido: fica no histórico para não repetir a abordagem.";
      artigo.append(final);
    }

    return artigo;
  }

  async function avancarLead(lead, botao) {
    const proximaEtapa = PROXIMA_ETAPA_LEAD[lead.etapa];
    if (!proximaEtapa) return;

    botao.disabled = true;
    try {
      await enviarAcaoNegocios(
        `/api/negocios/leads/${encodeURIComponent(lead.id)}`,
        "PUT",
        { etapa: proximaEtapa },
      );
      esconderFaixaRede();
      anunciarEdicao(
        `Lead ${lead.nome} avançou para ${ROTULOS_ETAPA_LEAD[proximaEtapa]}.`,
      );
      await carregarNegocios();
      restaurarFocoLead(lead.id);
    } catch (erro) {
      if (erro instanceof ErroSessao) return;
      if (erro instanceof TypeError) mostrarFaixaRede();
      mostrarAvisoNegocios(
        mensagemErroNegocios(erro, "Não consegui avançar o lead. Tente de novo."),
      );
      botao.disabled = false;
    }
  }

  function restaurarFocoLead(id) {
    for (const artigo of document.querySelectorAll("[data-lead-id]")) {
      if (artigo.dataset.leadId !== id) continue;
      const titulo = artigo.querySelector(".lead-nome");
      if (titulo) {
        titulo.tabIndex = -1;
        titulo.focus({ preventScroll: true });
      }
      return;
    }
  }

  function desenharPilotosNegocio() {
    if (!el.negociosPilotos || !estado.negocios) return;
    const pilotos = estado.negocios.metas.pilotos;

    if (pilotos.length === 0) {
      el.negociosPilotos.replaceChildren(
        criarEstado(
          "Nenhum piloto registrado. Os pilotos são lidos de docs/negocio/metas.json.",
          "estado-vazio",
        ),
      );
      return;
    }

    const fragmento = document.createDocumentFragment();
    for (const piloto of pilotos) {
      const artigo = document.createElement("article");
      artigo.className = "cartao-piloto";

      const topo = document.createElement("div");
      topo.className = "piloto-topo";

      const titulo = document.createElement("h4");
      titulo.className = "piloto-nome";
      titulo.id = idUnico("piloto");
      titulo.textContent = piloto.nome;
      artigo.setAttribute("aria-labelledby", titulo.id);

      const selo = document.createElement("span");
      selo.className = "selo selo-status-piloto";
      selo.dataset.status = piloto.status;
      selo.textContent = ROTULOS_STATUS_PILOTO[piloto.status] || "Status não informado";

      topo.append(titulo, selo);

      const dados = document.createElement("dl");
      dados.className = "dados-piloto";
      dados.append(
        criarParDados("Prazo", piloto.prazo || "Prazo não informado."),
        criarParDados("Meta", piloto.meta || "Meta não informada."),
        criarParDados("Status", selo.textContent),
      );

      artigo.append(topo, dados);
      fragmento.append(artigo);
    }

    el.negociosPilotos.replaceChildren(fragmento);
  }

  function mostrarErroNegocios() {
    const mensagem = "Não consegui carregar os negócios. Clique em Atualizar para tentar de novo.";
    for (const alvo of [
      el.negociosMetas,
      el.negociosRadar,
      el.negociosPipeline,
      el.negociosPilotos,
    ]) {
      if (alvo) alvo.replaceChildren(criarEstado(mensagem, "estado-erro"));
    }
    if (el.negociosAviso) el.negociosAviso.hidden = true;
  }

  function mostrarAvisoNegocios(mensagem) {
    if (!el.negociosAviso) return;
    el.negociosAviso.textContent = mensagem;
    el.negociosAviso.hidden = false;
    anunciarEdicao(mensagem);
  }

  function limparAvisoNegocios() {
    if (!el.negociosAviso) return;
    el.negociosAviso.textContent = "";
    el.negociosAviso.hidden = true;
  }

  function mensagemErroNegocios(erro, fallback) {
    const mensagem = typeof erro?.message === "string" ? erro.message.trim() : "";
    if (mensagem !== "" && !/^Resposta HTTP/.test(mensagem) && mensagem !== "validacao") {
      return mensagem;
    }
    return fallback;
  }

  async function enviarAcaoNegocios(caminho, metodo, corpo) {
    const resposta = await pedir(caminho, {
      method: metodo,
      body: JSON.stringify(corpo),
    });

    let dados = null;
    try {
      dados = await resposta.json();
    } catch {
      dados = null;
    }

    if (!resposta.ok) {
      const erro = new Error(
        typeof dados?.erro === "string" ? dados.erro : `Resposta HTTP ${resposta.status}.`,
      );
      erro.status = resposta.status;
      erro.campo = typeof dados?.campo === "string" ? dados.campo : null;
      throw erro;
    }

    return dados;
  }

  function aplicarMascaraInteiro(entrada, limite) {
    entrada.addEventListener("input", () => {
      entrada.value = entrada.value.replace(/\D/g, "").slice(0, limite);
      entrada.removeAttribute("aria-invalid");
    });
  }

  function abrirDialogoNovoLead(origem) {
    const { dialogo, form, feedback } = criarBaseDialogo(
      "Novo lead",
      "Registre o contato. O lead começa na etapa escolhida e pode avançar depois.",
    );

    const campoNome = criarEntrada("text", idUnico("lead-nome"));
    campoNome.maxLength = 80;
    campoNome.required = true;
    campoNome.autocomplete = "off";

    const campoSegmento = criarSelecao(
      idUnico("lead-segmento"),
      OPCOES_SEGMENTO_LEAD,
      "agencias",
      "agencias",
    );

    const campoContato = criarEntrada("text", idUnico("lead-contato"));
    campoContato.maxLength = 120;
    campoContato.autocomplete = "off";

    const campoEtapa = criarSelecao(
      idUnico("lead-etapa"),
      OPCOES_ETAPA_LEAD,
      "lead",
      "lead",
    );

    const campoValor = criarEntrada("text", idUnico("lead-valor"));
    campoValor.inputMode = "numeric";
    campoValor.autocomplete = "off";
    campoValor.placeholder = "0,00";
    aplicarMascaraMoeda(campoValor);

    const campoProximo = criarAreaTexto(idUnico("lead-proximo"), 2, 200);

    form.append(
      criarCampoEdicao("Nome", campoNome, "Até 80 caracteres."),
      criarCampoEdicao("Segmento", campoSegmento),
      criarCampoEdicao(
        "Contato",
        campoContato,
        "Telefone, e-mail ou @. Opcional, até 120 caracteres.",
      ),
      criarCampoEdicao("Etapa", campoEtapa),
      criarCampoEdicao(
        "Valor estimado (R$)",
        campoValor,
        "Opcional. Use vírgula nos centavos.",
      ),
      criarCampoEdicao("Próximo passo", campoProximo, "Até 200 caracteres."),
      feedback,
    );

    const { acoes, salvar, cancelar } = criarAcoesDialogo(dialogo);
    salvar.textContent = "Criar lead";
    form.append(acoes);

    let salvando = false;
    form.addEventListener("submit", (evento) => {
      evento.preventDefault();
      if (salvando) return;

      const nome = campoNome.value.trim();
      if (nome === "") {
        exibirFeedback(feedback, "Informe o nome do lead.");
        marcarCampoInvalido(campoNome);
        return;
      }

      salvando = true;
      salvar.disabled = true;
      cancelar.disabled = true;
      feedback.hidden = true;

      void enviarAcaoNegocios("/api/negocios/leads", "POST", {
        nome,
        segmento: campoSegmento.value,
        contato: campoContato.value.trim(),
        etapa: campoEtapa.value,
        valorEstimadoCentavos: centavosDoCampo(campoValor.value) ?? 0,
        proximoPasso: campoProximo.value.trim(),
      })
        .then(async (dados) => {
          esconderFaixaRede();
          dialogo.close();
          anunciarEdicao(`Lead ${nome} criado.`);
          await carregarNegocios();
          if (texto(dados?.lead?.id)) restaurarFocoLead(dados.lead.id);
        })
        .catch((erro) => {
          if (erro instanceof ErroSessao) return;
          if (erro instanceof TypeError) mostrarFaixaRede();
          exibirFeedback(
            feedback,
            mensagemErroNegocios(erro, "Não consegui criar o lead. Tente de novo."),
          );
          salvar.disabled = false;
          cancelar.disabled = false;
          salvando = false;
        });
    });

    for (const controle of [campoNome, campoContato, campoProximo]) {
      controle.addEventListener("input", () => controle.removeAttribute("aria-invalid"));
    }

    abrirDialogo(dialogo, campoNome, origem);
  }

  function abrirDialogoResultados(origem) {
    if (!estado.negocios) {
      void carregarNegocios();
      mostrarAvisoNegocios("Carregando os resultados atuais antes de editar.");
      return;
    }

    const resultados = estado.negocios.resultados;
    const { dialogo, form, feedback } = criarBaseDialogo(
      "Atualizar resultados",
      "Preencha só o que foi medido. Zero significa ainda não medido; não invente receita.",
    );

    const campoClientes = criarEntrada("text", idUnico("resultado-clientes"));
    campoClientes.inputMode = "numeric";
    campoClientes.autocomplete = "off";
    campoClientes.value = String(inteiroOuZero(resultados.clientesAtivos));
    aplicarMascaraInteiro(campoClientes, 6);

    const campoAgencias = criarEntrada("text", idUnico("resultado-agencias"));
    campoAgencias.inputMode = "numeric";
    campoAgencias.autocomplete = "off";
    campoAgencias.value = String(inteiroOuZero(resultados.agenciasAtivas));
    aplicarMascaraInteiro(campoAgencias, 6);

    const campoMrr = criarEntrada("text", idUnico("resultado-mrr"));
    campoMrr.inputMode = "numeric";
    campoMrr.autocomplete = "off";
    campoMrr.placeholder = "0,00";
    campoMrr.value = valorParaCampo(inteiroOuZero(resultados.mrrCentavos));
    aplicarMascaraMoeda(campoMrr);

    const campoSetup = criarEntrada("text", idUnico("resultado-setup"));
    campoSetup.inputMode = "numeric";
    campoSetup.autocomplete = "off";
    campoSetup.placeholder = "0,00";
    campoSetup.value = valorParaCampo(inteiroOuZero(resultados.setupRecebidoCentavos));
    aplicarMascaraMoeda(campoSetup);

    const campoChurn = criarEntrada("text", idUnico("resultado-churn"));
    campoChurn.inputMode = "decimal";
    campoChurn.autocomplete = "off";
    campoChurn.placeholder = "Deixe em branco se ainda não medido";
    campoChurn.value =
      typeof resultados.churnPercent === "number"
        ? String(resultados.churnPercent).replace(".", ",")
        : "";

    form.append(
      criarCampoEdicao(
        "Clientes ativos",
        campoClientes,
        "Número inteiro de clientes pagantes.",
      ),
      criarCampoEdicao(
        "Agências ativas",
        campoAgencias,
        "Número inteiro de agências ativas.",
      ),
      criarCampoEdicao(
        "MRR (R$)",
        campoMrr,
        "Receita recorrente mensal medida. Use vírgula nos centavos.",
      ),
      criarCampoEdicao(
        "Setup recebido (R$)",
        campoSetup,
        "Implantações recebidas no período. Use vírgula nos centavos.",
      ),
      criarCampoEdicao(
        "Churn (%)",
        campoChurn,
        "Opcional. Deixe em branco para manter como não medido.",
      ),
      feedback,
    );

    const { acoes, salvar, cancelar } = criarAcoesDialogo(dialogo);
    form.append(acoes);

    let salvando = false;
    form.addEventListener("submit", (evento) => {
      evento.preventDefault();
      if (salvando) return;

      const clientes = campoClientes.value === "" ? 0 : Number.parseInt(campoClientes.value, 10);
      const agencias = campoAgencias.value === "" ? 0 : Number.parseInt(campoAgencias.value, 10);
      const mrr = centavosDoCampo(campoMrr.value) ?? 0;
      const setup = centavosDoCampo(campoSetup.value) ?? 0;
      const churnTexto = campoChurn.value.trim();
      let churn = null;
      if (churnTexto !== "") {
        const numero = Number.parseFloat(churnTexto.replace(",", "."));
        if (!Number.isFinite(numero) || numero < 0 || numero > 100) {
          exibirFeedback(feedback, "Confira o churn: use um valor entre 0 e 100 ou deixe em branco.");
          marcarCampoInvalido(campoChurn);
          return;
        }
        churn = Math.round(numero * 10) / 10;
      }

      salvando = true;
      salvar.disabled = true;
      cancelar.disabled = true;
      feedback.hidden = true;

      void enviarAcaoNegocios("/api/negocios/resultados", "PUT", {
        clientesAtivos: clientes,
        agenciasAtivas: agencias,
        mrrCentavos: mrr,
        setupRecebidoCentavos: setup,
        churnPercent: churn,
      })
        .then(async () => {
          esconderFaixaRede();
          dialogo.close();
          anunciarEdicao("Resultados dos negócios atualizados.");
          await carregarNegocios();
        })
        .catch((erro) => {
          if (erro instanceof ErroSessao) return;
          if (erro instanceof TypeError) mostrarFaixaRede();
          exibirFeedback(
            feedback,
            mensagemErroNegocios(erro, "Não consegui salvar os resultados. Tente de novo."),
          );
          salvar.disabled = false;
          cancelar.disabled = false;
          salvando = false;
        });
    });

    for (const controle of [campoClientes, campoAgencias, campoMrr, campoSetup, campoChurn]) {
      controle.addEventListener("input", () => controle.removeAttribute("aria-invalid"));
    }

    abrirDialogo(dialogo, campoClientes, origem);
  }

  function abrirDialogoPerderLead(lead, origem) {
    if (!lead.id) return;
    const { dialogo, form, feedback } = criarBaseDialogo(
      "Marcar lead como perdido",
      lead.nome,
    );

    const campoObservacao = criarAreaTexto(idUnico("lead-perdido"), 3, 300);
    campoObservacao.placeholder = "Explique rapidamente por que o lead foi perdido.";

    form.append(
      criarCampoEdicao(
        "Observação",
        campoObservacao,
        "Até 300 caracteres. O lead continua no pipeline como perdido.",
      ),
      feedback,
    );

    const { acoes, salvar, cancelar } = criarAcoesDialogo(dialogo);
    salvar.textContent = "Marcar perdido";
    form.append(acoes);

    let salvando = false;
    form.addEventListener("submit", (evento) => {
      evento.preventDefault();
      if (salvando) return;

      const observacao = campoObservacao.value.trim();
      if (observacao === "") {
        exibirFeedback(feedback, "Escreva o motivo para marcar o lead como perdido.");
        marcarCampoInvalido(campoObservacao);
        return;
      }

      salvando = true;
      salvar.disabled = true;
      cancelar.disabled = true;
      feedback.hidden = true;

      void enviarAcaoNegocios(
        `/api/negocios/leads/${encodeURIComponent(lead.id)}`,
        "PUT",
        { etapa: "perdido", observacao },
      )
        .then(async () => {
          esconderFaixaRede();
          dialogo.close();
          anunciarEdicao(`Lead ${lead.nome} marcado como perdido.`);
          await carregarNegocios();
          restaurarFocoLead(lead.id);
        })
        .catch((erro) => {
          if (erro instanceof ErroSessao) return;
          if (erro instanceof TypeError) mostrarFaixaRede();
          exibirFeedback(
            feedback,
            mensagemErroNegocios(erro, "Não consegui marcar o lead como perdido. Tente de novo."),
          );
          salvar.disabled = false;
          cancelar.disabled = false;
          salvando = false;
        });
    });

    campoObservacao.addEventListener("input", () =>
      campoObservacao.removeAttribute("aria-invalid"),
    );

    abrirDialogo(dialogo, campoObservacao, origem);
  }

  async function carregarLaboratorio() {
    if (atualizandoLaboratorio) return;
    atualizandoLaboratorio = true;
    definirBusyLaboratorio(true);

    try {
      const dados = await pedirJson("/api/laboratorio");
      estado.laboratorio = normalizarLaboratorio(dados);
      estado.laboratorioCarregado = true;
      desenharLaboratorio();
      esconderFaixaRede();
    } catch (erro) {
      if (erro instanceof ErroSessao) return;
      if (erro instanceof TypeError) mostrarFaixaRede();
      mostrarErroLaboratorio();
    } finally {
      atualizandoLaboratorio = false;
      definirBusyLaboratorio(false);
    }
  }

  function definirBusyLaboratorio(ocupado) {
    const valor = ocupado ? "true" : "false";
    for (const alvo of [el.labModelos, el.labOrcamento, el.labRadar, el.labDocumentos]) {
      if (alvo) alvo.setAttribute("aria-busy", valor);
    }
  }

  function normalizarLaboratorio(dados) {
    const bruto = dados && typeof dados === "object" ? dados : {};
    const orcamentoBruto = bruto.orcamento;
    const orcamento =
      orcamentoBruto && typeof orcamentoBruto === "object" && !Array.isArray(orcamentoBruto)
        ? normalizarOrcamento(orcamentoBruto)
        : null;
    const radarBruto = bruto.radar && typeof bruto.radar === "object" ? bruto.radar : {};
    const itens = Array.isArray(radarBruto.itens)
      ? radarBruto.itens
          .filter((item) => item && typeof item === "object" && !Array.isArray(item))
          .map((item, indice) => {
            const status = normalizarChaveStatus(item.status);
            return {
              id: texto(item.id) || `item-${indice + 1}`,
              nome: texto(item.nome) || "Item sem nome",
              pais: texto(item.pais),
              tipo: texto(item.tipo),
              licenca: texto(item.licenca),
              custo: texto(item.custo),
              status: status === "desconhecido" ? "avaliar" : status,
              nota: texto(item.nota),
            };
          })
      : [];

    return {
      aviso: texto(bruto.aviso),
      modelos: {
        ollama: bruto.modelos?.ollama === "no_ar" ? "no_ar" : "fora",
        lmstudio: bruto.modelos?.lmstudio === "no_ar" ? "no_ar" : "fora",
      },
      orcamento,
      radar: {
        atualizadoEm: texto(radarBruto.atualizadoEm),
        itens,
      },
      documentos: Array.isArray(bruto.documentos)
        ? bruto.documentos
            .filter((nome) => typeof nome === "string")
            .map((nome) => nome.trim())
            .filter(Boolean)
        : [],
    };
  }

  function normalizarOrcamento(dados) {
    const teto = numeroOuNulo(dados.tetoMensalCentavos);
    const gasto = numeroOuNulo(dados.gastoMesCentavos) ?? 0;
    const creditos = numeroOuNulo(dados.creditosDisponiveisCentavos) ?? 0;
    const calculado = teto !== null && teto > 0 ? (gasto / teto) * 100 : null;
    const percentual = numeroOuNulo(dados.percentual) ?? calculado;
    const nivelInformado = texto(dados.nivel);
    const nivel =
      nivelInformado === "verde" ||
      nivelInformado === "amarelo" ||
      nivelInformado === "vermelho" ||
      nivelInformado === "sem_teto"
        ? nivelInformado
        : percentual === null
          ? "sem_teto"
          : percentual < 70
            ? "verde"
            : percentual <= 90
              ? "amarelo"
              : "vermelho";

    const provedores = Array.isArray(dados.provedores)
      ? dados.provedores
          .filter(
            (provedor) =>
              provedor && typeof provedor === "object" && !Array.isArray(provedor),
          )
          .map((provedor, indice) => ({
            id: texto(provedor.id) || `provedor-${indice + 1}`,
            nome: texto(provedor.nome) || "Provedor sem nome",
            custoMensalCentavos: numeroOuNulo(provedor.custoMensalCentavos),
            limite: texto(provedor.limite),
            status: normalizarChaveStatus(provedor.status),
          }))
      : [];

    return {
      atualizadoEm: texto(dados.atualizadoEm),
      tetoMensalCentavos: teto,
      gastoMesCentavos: gasto,
      creditosDisponiveisCentavos: creditos,
      percentual,
      nivel,
      observacao: texto(dados.observacao),
      provedores,
    };
  }

  function desenharLaboratorio() {
    if (!estado.laboratorio) return;

    const laboratorio = estado.laboratorio;

    if (el.labAviso) {
      el.labAviso.textContent = laboratorio.aviso;
      el.labAviso.hidden = laboratorio.aviso === "";
    }

    desenharModelosLocais(laboratorio.modelos);
    desenharOrcamentoLab(laboratorio.orcamento);
    desenharRadarLab(laboratorio.radar);
    desenharDocumentosLab(laboratorio.documentos);
  }

  function desenharModelosLocais(modelos) {
    if (!el.labModelos) return;

    const definicoes = [
      {
        id: "ollama",
        nome: "Ollama",
        porta: 11434,
        site: "https://ollama.com/",
        siteRotulo: "ollama.com",
        descricao: "Roda modelos de linguagem direto na sua máquina.",
      },
      {
        id: "lmstudio",
        nome: "LM Studio",
        porta: 1234,
        site: "https://lmstudio.ai/",
        siteRotulo: "lmstudio.ai",
        descricao: "Aplicativo com servidor local compatível com a API de modelos.",
      },
    ];

    const fragmento = document.createDocumentFragment();

    for (const definicao of definicoes) {
      const status = modelos[definicao.id];
      const artigo = document.createElement("article");
      artigo.className = "cartao-modelo";

      const topo = document.createElement("div");
      topo.className = "modelo-topo";

      const titulo = document.createElement("h4");
      titulo.className = "modelo-nome";
      titulo.textContent = definicao.nome;

      topo.append(titulo, criarSeloStatus(status));

      const descricao = document.createElement("p");
      descricao.className = "modelo-descricao";
      descricao.textContent = definicao.descricao;

      const dica = document.createElement("p");
      dica.className = "modelo-dica";
      dica.textContent = `Porta ${definicao.porta} · só verificamos se o serviço responde`;

      artigo.append(topo, descricao, dica);

      if (status === "no_ar") {
        const pronto = document.createElement("p");
        pronto.className = "modelo-ok";
        pronto.textContent =
          "No ar. O hub só checou a porta; nenhum modelo foi executado.";
        artigo.append(pronto);
      } else {
        const alerta = document.createElement("p");
        alerta.className = "modelo-alerta";

        const link = document.createElement("a");
        link.href = definicao.site;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = definicao.siteRotulo;

        alerta.append("Fora do ar. Dica: instale em ", link, " e deixe o aplicativo aberto.");
        artigo.append(alerta);
      }

      fragmento.append(artigo);
    }

    el.labModelos.replaceChildren(fragmento);
  }

  function criarNumeroOrcamento(rotulo, valor) {
    const caixa = document.createElement("div");
    caixa.className = "orcamento-numero";

    const rotuloEl = document.createElement("p");
    rotuloEl.className = "orcamento-rotulo";
    rotuloEl.textContent = rotulo;

    const valorEl = document.createElement("p");
    valorEl.className = "orcamento-valor";
    valorEl.textContent = valor;

    caixa.append(rotuloEl, valorEl);
    return caixa;
  }

  function desenharOrcamentoLab(orcamento) {
    if (!el.labOrcamento) return;

    if (!orcamento) {
      el.labOrcamento.replaceChildren(
        criarEstado(
          "O chefe ainda não preencheu docs/laboratorio/orcamento.json. Quando preencher, o teto, o gasto, os créditos e os provedores aparecem aqui.",
          "estado-vazio",
        ),
      );
      return;
    }

    const caixa = document.createElement("div");
    caixa.className = "orcamento-caixa";

    const numeros = document.createElement("div");
    numeros.className = "orcamento-numeros";
    numeros.append(
      criarNumeroOrcamento(
        "Teto mensal",
        orcamento.tetoMensalCentavos === null
          ? "Não definido"
          : formatarCentavos(orcamento.tetoMensalCentavos),
      ),
      criarNumeroOrcamento("Gasto no mês", formatarCentavos(orcamento.gastoMesCentavos)),
      criarNumeroOrcamento(
        "Créditos disponíveis",
        formatarCentavos(orcamento.creditosDisponiveisCentavos),
      ),
    );

    caixa.append(numeros);

    if (orcamento.percentual === null) {
      const semTeto = document.createElement("p");
      semTeto.className = "orcamento-sem-teto";
      semTeto.textContent =
        "Sem teto mensal definido. Preencha tetoMensalCentavos em docs/laboratorio/orcamento.json para acompanhar a barra.";
      caixa.append(semTeto);
    } else {
      const blocoBarra = document.createElement("div");
      blocoBarra.className = "barra-bloco";

      const topoBarra = document.createElement("div");
      topoBarra.className = "barra-topo";

      const rotuloBarra = document.createElement("span");
      rotuloBarra.textContent = "Uso do teto mensal";

      const valorBarra = document.createElement("strong");
      valorBarra.textContent = `${formatadorPercentual.format(orcamento.percentual)}%`;

      topoBarra.append(rotuloBarra, valorBarra);

      const largura = Math.max(0, Math.min(100, orcamento.percentual));
      const barra = document.createElement("div");
      barra.className = "barra-progresso";
      barra.setAttribute("role", "progressbar");
      barra.setAttribute("aria-label", "Uso do teto mensal de IA");
      barra.setAttribute("aria-valuemin", "0");
      barra.setAttribute("aria-valuemax", "100");
      barra.setAttribute("aria-valuenow", String(Math.round(largura)));
      barra.setAttribute(
        "aria-valuetext",
        `${formatadorPercentual.format(orcamento.percentual)}% do teto mensal usado`,
      );

      const preenchimento = document.createElement("span");
      preenchimento.className = "barra-progresso-preenchimento";
      preenchimento.dataset.nivel = orcamento.nivel;
      preenchimento.style.width = `${largura}%`;

      barra.append(preenchimento);
      blocoBarra.append(topoBarra, barra);
      caixa.append(blocoBarra);
    }

    if (orcamento.observacao) {
      const observacao = document.createElement("p");
      observacao.className = "orcamento-observacao";
      observacao.textContent = orcamento.observacao;
      caixa.append(observacao);
    }

    if (orcamento.provedores.length === 0) {
      const vazio = document.createElement("p");
      vazio.className = "orcamento-sem-teto";
      vazio.textContent = "Nenhum provedor cadastrado no orçamento ainda.";
      caixa.append(vazio);
    } else {
      const lista = document.createElement("ul");
      lista.className = "lista-provedores";

      for (const provedor of orcamento.provedores) {
        const item = document.createElement("li");
        item.className = "provedor";

        const info = document.createElement("div");
        info.className = "provedor-info";

        const nome = document.createElement("span");
        nome.className = "provedor-nome";
        nome.textContent = provedor.nome;

        const limite = document.createElement("span");
        limite.className = "provedor-limite";
        limite.textContent = provedor.limite
          ? `Limite: ${provedor.limite}`
          : "Limite não informado";

        info.append(nome, limite);

        const lado = document.createElement("div");
        lado.className = "provedor-lado";

        const custo = document.createElement("span");
        custo.className = "provedor-custo";
        custo.textContent =
          provedor.custoMensalCentavos === null
            ? "Custo não informado"
            : `${formatarCentavos(provedor.custoMensalCentavos)}/mês`;

        lado.append(custo, criarSeloStatus(provedor.status));
        item.append(info, lado);
        lista.append(item);
      }

      caixa.append(lista);
    }

    el.labOrcamento.replaceChildren(caixa);
  }

  function desenharRadarLab(radar) {
    if (!el.labRadar) return;

    if (!radar || radar.itens.length === 0) {
      el.labRadar.replaceChildren(
        criarEstado(
          "Radar vazio por enquanto. O chefe ainda não preencheu docs/laboratorio/radar.json.",
          "estado-vazio",
        ),
      );
      return;
    }

    const fragmento = document.createDocumentFragment();

    for (const item of radar.itens) {
      const artigo = document.createElement("article");
      artigo.className = "cartao-radar";

      const topo = document.createElement("div");
      topo.className = "radar-topo";

      const titulo = document.createElement("h4");
      titulo.className = "radar-nome";
      titulo.textContent = item.nome;

      const pais = document.createElement("span");
      pais.className = "selo-pais";
      pais.textContent = item.pais || "País não informado";

      topo.append(titulo, pais);

      const tags = document.createElement("div");
      tags.className = "radar-tags";

      for (const tag of [item.tipo, item.licenca]) {
        if (!tag) continue;
        const selo = document.createElement("span");
        selo.className = "radar-tag";
        selo.textContent = tag;
        tags.append(selo);
      }

      const dados = document.createElement("dl");
      dados.className = "radar-dados";
      dados.append(criarParDados("Custo", item.custo || "Não informado"));

      const termoStatus = document.createElement("dt");
      termoStatus.textContent = "Status";
      const definicaoStatus = document.createElement("dd");
      definicaoStatus.append(criarSeloStatus(item.status));
      dados.append(termoStatus, definicaoStatus);

      const nota = document.createElement("p");
      nota.className = "radar-nota";
      nota.textContent = item.nota || "Sem nota.";

      artigo.append(topo);
      if (tags.childElementCount > 0) artigo.append(tags);
      artigo.append(dados, nota);
      fragmento.append(artigo);
    }

    el.labRadar.replaceChildren(fragmento);
  }

  function desenharDocumentosLab(documentos) {
    if (!el.labDocumentos) return;

    if (documentos.length === 0) {
      const vazio = document.createElement("li");
      vazio.className = "estado-vazio";
      vazio.textContent =
        "Nenhum documento .md em docs/laboratorio ainda. Quando o chefe criar, o caminho aparece aqui para abrir no editor.";
      el.labDocumentos.replaceChildren(vazio);
      return;
    }

    const fragmento = document.createDocumentFragment();
    for (const nome of documentos) {
      const item = document.createElement("li");
      item.textContent = `docs/laboratorio/${nome}`;
      fragmento.append(item);
    }
    el.labDocumentos.replaceChildren(fragmento);
  }

  function mostrarErroLaboratorio() {
    if (el.labAviso) el.labAviso.hidden = true;
    if (el.labModelos) {
      el.labModelos.replaceChildren(
        criarEstado(
          "Não consegui carregar o laboratório. Clique em Atualizar para tentar de novo.",
          "estado-erro",
        ),
      );
    }
    if (el.labOrcamento) {
      el.labOrcamento.replaceChildren(
        criarEstado("Não consegui carregar o orçamento.", "estado-erro"),
      );
    }
    if (el.labRadar) {
      el.labRadar.replaceChildren(
        criarEstado("Não consegui carregar o radar.", "estado-erro"),
      );
    }
    if (el.labDocumentos) {
      const erro = document.createElement("li");
      erro.className = "estado-erro";
      erro.textContent = "Não consegui listar os documentos do laboratório.";
      el.labDocumentos.replaceChildren(erro);
    }
  }

  async function carregarDocumentos() {
    if (atualizandoDocumentos) return;
    atualizandoDocumentos = true;
    definirBusyDocumentos(true);

    try {
      const dados = await pedirJson("/api/documentos");
      estado.documentos = normalizarDocumentos(dados);
      estado.documentosCarregados = true;
      preencherContextosDocumentos();
      desenharDocumentos();
      esconderFaixaRede();
    } catch (erro) {
      if (erro instanceof ErroSessao) return;
      if (erro instanceof TypeError) mostrarFaixaRede();
      mostrarErroDocumentos();
    } finally {
      atualizandoDocumentos = false;
      definirBusyDocumentos(false);
    }
  }

  function definirBusyDocumentos(ocupado) {
    const valor = ocupado ? "true" : "false";
    for (const alvo of [el.documentosRecentes, el.documentosLista]) {
      if (alvo) alvo.setAttribute("aria-busy", valor);
    }
    if (ocupado && el.documentosContagem) {
      el.documentosContagem.textContent = "Carregando documentos…";
    }
  }

  function normalizarDocumentos(dados) {
    const lista = Array.isArray(dados?.documentos) ? dados.documentos : [];

    return lista
      .filter((item) => item && typeof item === "object" && !Array.isArray(item))
      .map((item, indice) => ({
        caminho: texto(item.caminho),
        nome: texto(item.nome) || `documento-${indice + 1}`,
        pasta: texto(item.pasta),
        contexto: texto(item.contexto) || "Geral",
        titulo: texto(item.titulo),
        resumo: texto(item.resumo),
        tamanhoBytes:
          typeof item.tamanhoBytes === "number" && Number.isFinite(item.tamanhoBytes)
            ? item.tamanhoBytes
            : 0,
        modificadoEm: texto(item.modificadoEm),
        arquivado: item.arquivado === true,
      }))
      .filter((item) => item.caminho !== "")
      .sort((a, b) => {
        const dataA = converterData(a.modificadoEm)?.getTime() ?? 0;
        const dataB = converterData(b.modificadoEm)?.getTime() ?? 0;
        if (dataA !== dataB) return dataB - dataA;
        return a.caminho.localeCompare(b.caminho, "pt-BR");
      });
  }

  function preencherContextosDocumentos() {
    if (!el.documentosContexto) return;

    const selecionado = el.documentosContexto.value;
    const contextos = Array.from(
      new Set(estado.documentos.map((documento) => documento.contexto)),
    ).sort((a, b) => a.localeCompare(b, "pt-BR"));

    const fragmento = document.createDocumentFragment();
    const todos = document.createElement("option");
    todos.value = "";
    todos.textContent = "Todos os contextos";
    fragmento.append(todos);

    for (const contexto of contextos) {
      const opcao = document.createElement("option");
      opcao.value = contexto;
      opcao.textContent = contexto;
      fragmento.append(opcao);
    }

    el.documentosContexto.replaceChildren(fragmento);
    el.documentosContexto.value = contextos.includes(selecionado) ? selecionado : "";
  }

  function documentosFiltrados() {
    const termo = normalizarTexto(el.documentosBusca?.value ?? "");
    const contexto = el.documentosContexto?.value ?? "";

    return estado.documentos.filter((documento) => {
      if (contexto && documento.contexto !== contexto) return false;
      if (!termo) return true;
      return normalizarTexto(`${documento.titulo} ${documento.caminho}`).includes(termo);
    });
  }

  function desenharDocumentos() {
    if (!el.documentosLista) return;

    const filtrados = documentosFiltrados();
    const recentes = filtrados.slice(0, 10);

    if (el.documentosContagem) {
      if (!estado.documentosCarregados) {
        el.documentosContagem.textContent = "Carregando documentos…";
      } else if (estado.documentos.length === 0) {
        el.documentosContagem.textContent = "Nenhum documento encontrado em docs/.";
      } else {
        el.documentosContagem.textContent = `${filtrados.length} de ${estado.documentos.length} ${
          estado.documentos.length === 1 ? "documento" : "documentos"
        }`;
      }
    }

    desenharListaDocumentos(el.documentosRecentes, recentes, {
      vazio:
        estado.documentos.length === 0
          ? "Nenhum documento .md encontrado em docs/."
          : "Nenhum documento combina com a busca e o filtro.",
      limite: 10,
    });

    desenharListaDocumentos(el.documentosLista, filtrados, {
      vazio:
        estado.documentos.length === 0
          ? "Nenhum documento .md encontrado em docs/."
          : "Nenhum documento combina com a busca e o filtro.",
    });
  }

  function desenharListaDocumentos(alvo, documentos, { vazio, limite = 0 } = {}) {
    if (!alvo) return;

    if (documentos.length === 0) {
      alvo.replaceChildren(criarEstado(vazio || "Nenhum documento encontrado.", "estado-vazio"));
      return;
    }

    const lista = limite > 0 ? documentos.slice(0, limite) : documentos;
    const fragmento = document.createDocumentFragment();
    for (const documento of lista) {
      fragmento.append(criarItemDocumento(documento));
    }
    alvo.replaceChildren(fragmento);
  }

  function criarItemDocumento(documento) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "documento-item";
    botao.addEventListener("click", () => {
      void abrirDocumento(documento, botao);
    });

    const titulo = document.createElement("span");
    titulo.className = "documento-titulo";
    titulo.textContent = documento.titulo || documento.nome;

    const caminho = document.createElement("span");
    caminho.className = "documento-caminho";
    caminho.textContent = documento.caminho;

    const meta = document.createElement("span");
    meta.className = "documento-meta";
    const data = formatarDataHora(documento.modificadoEm);
    const partes = [
      documento.contexto,
      data || "Data não registrada",
      formatarTamanhoBytes(documento.tamanhoBytes),
    ];
    if (documento.arquivado) partes.push("Arquivado");
    meta.textContent = partes.join(" · ");

    botao.append(titulo, caminho, meta);

    if (documento.resumo) {
      const resumo = document.createElement("span");
      resumo.className = "documento-resumo";
      resumo.textContent = documento.resumo;
      botao.append(resumo);
    }

    return botao;
  }

  async function abrirDocumento(documento, origem) {
    if (!el.documentosLeitorBloco || !el.documentosConteudo) return;

    documentosLeitorOrigem = origem || null;
    el.documentosLeitorBloco.hidden = false;

    if (el.documentosLeitorMeta) {
      el.documentosLeitorMeta.textContent = `${documento.titulo || documento.nome} · ${documento.caminho}`;
    }
    if (el.documentosLeitorAviso) {
      el.documentosLeitorAviso.hidden = true;
      el.documentosLeitorAviso.textContent = "";
    }

    el.documentosConteudo.setAttribute("aria-busy", "true");
    el.documentosConteudo.textContent = "Carregando documento…";
    el.documentosLeitorBloco.scrollIntoView({ behavior: "smooth", block: "start" });

    try {
      const dados = await pedirJson(
        `/api/documentos/conteudo?caminho=${encodeURIComponent(documento.caminho)}`,
      );
      const conteudo = typeof dados?.conteudo === "string" ? dados.conteudo : "";
      el.documentosConteudo.textContent = conteudo || "Documento vazio.";
      el.documentosConteudo.scrollTop = 0;
      el.documentosConteudo.focus({ preventScroll: true });
    } catch (erro) {
      if (erro instanceof ErroSessao) return;
      if (erro instanceof TypeError) mostrarFaixaRede();
      const status = erro instanceof ErroResposta ? erro.status : 0;
      const mensagem =
        status === 404
          ? "Documento não encontrado. Ele pode ter sido movido ou apagado."
          : status === 413
            ? "Documento grande demais para abrir no painel (limite de 512 KB)."
            : status === 400
              ? "Caminho de documento inválido."
              : "Não consegui abrir o documento. Tente de novo.";
      el.documentosConteudo.textContent = "";
      if (el.documentosLeitorAviso) {
        el.documentosLeitorAviso.textContent = mensagem;
        el.documentosLeitorAviso.hidden = false;
      }
    } finally {
      el.documentosConteudo.setAttribute("aria-busy", "false");
    }
  }

  function fecharLeitorDocumentos() {
    if (!el.documentosLeitorBloco) return;
    el.documentosLeitorBloco.hidden = true;
    if (el.documentosConteudo) {
      el.documentosConteudo.textContent = "";
      el.documentosConteudo.setAttribute("aria-busy", "false");
    }
    if (el.documentosLeitorAviso) {
      el.documentosLeitorAviso.hidden = true;
      el.documentosLeitorAviso.textContent = "";
    }
    if (el.documentosLeitorMeta) el.documentosLeitorMeta.textContent = "";
    if (documentosLeitorOrigem && typeof documentosLeitorOrigem.focus === "function") {
      documentosLeitorOrigem.focus({ preventScroll: true });
    }
    documentosLeitorOrigem = null;
  }

  function mostrarErroDocumentos() {
    if (el.documentosAviso) el.documentosAviso.hidden = true;
    if (el.documentosContagem) el.documentosContagem.textContent = "Falha ao carregar os documentos.";
    const mensagem =
      "Não consegui carregar os documentos. Clique em Atualizar para tentar de novo.";
    for (const alvo of [el.documentosRecentes, el.documentosLista]) {
      if (alvo) alvo.replaceChildren(criarEstado(mensagem, "estado-erro"));
    }
  }

  function formatarTamanhoBytes(valor) {
    if (typeof valor !== "number" || !Number.isFinite(valor) || valor < 0) return "—";
    if (valor < 1024) return `${Math.round(valor)} B`;
    if (valor < 1024 * 1024) return `${formatadorValor.format(valor / 1024)} KB`;
    return `${formatadorValor.format(valor / (1024 * 1024))} MB`;
  }

  async function carregarAutonomia() {
    if (atualizandoAutonomia) return;
    atualizandoAutonomia = true;
    marcarAutonomiaOcupada(true);

    try {
      const dados = await pedirJson("/api/autonomia");
      estado.autonomia = normalizarAutonomia(dados);
      estado.autonomiaCarregada = true;
      desenharAutonomia();
      esconderFaixaRede();
    } catch (erro) {
      if (erro instanceof ErroSessao) return;
      if (erro instanceof TypeError) mostrarFaixaRede();
      mostrarErroAutonomia();
    } finally {
      atualizandoAutonomia = false;
      marcarAutonomiaOcupada(false);
    }
  }

  function marcarAutonomiaOcupada(ocupada) {
    for (const alvo of [
      el.autonomiaResumo,
      el.autonomiaOrcamento,
      el.autonomiaFila,
      el.autonomiaAcoes,
    ]) {
      if (alvo) alvo.setAttribute("aria-busy", ocupada ? "true" : "false");
    }
  }

  function normalizarAutonomia(dados) {
    const estadoBruto =
      dados?.estado && typeof dados.estado === "object" && !Array.isArray(dados.estado)
        ? dados.estado
        : null;
    const resumoBruto =
      dados?.resumo && typeof dados.resumo === "object" && !Array.isArray(dados.resumo)
        ? dados.resumo
        : {};
    const orcamentoBruto =
      resumoBruto.orcamento &&
      typeof resumoBruto.orcamento === "object" &&
      !Array.isArray(resumoBruto.orcamento)
        ? resumoBruto.orcamento
        : {};
    const tarefas = Array.isArray(estadoBruto?.tarefas)
      ? estadoBruto.tarefas
          .filter((tarefa) => tarefa && typeof tarefa === "object" && !Array.isArray(tarefa))
          .map(normalizarTarefaAutonomiaTela)
      : [];
    const log = Array.isArray(dados?.log)
      ? dados.log.filter((linha) => linha && typeof linha === "object" && !Array.isArray(linha))
      : [];
    const ultimasAcoes = Array.isArray(resumoBruto.ultimasAcoes)
      ? resumoBruto.ultimasAcoes
          .filter((acao) => acao && typeof acao === "object" && !Array.isArray(acao))
          .map(normalizarAcaoAutonomiaTela)
      : normalizarAcoesDoLog(log);

    return {
      existeEstado: Boolean(estadoBruto),
      estado: estadoBruto,
      resumo: {
        pausado: resumoBruto.pausado === true,
        nivel: texto(resumoBruto.nivel) || "—",
        modo: texto(resumoBruto.modo) || "—",
        orcamento: {
          tetoDiario: numeroOuNulo(orcamentoBruto.tetoDiario),
          gastoHoje: numeroOuZero(orcamentoBruto.gastoHoje),
          tetoMensal: numeroOuNulo(orcamentoBruto.tetoMensal),
          gastoMes: numeroOuZero(orcamentoBruto.gastoMes),
          restanteDia: numeroOuNulo(orcamentoBruto.restanteDia),
          restanteMes: numeroOuNulo(orcamentoBruto.restanteMes),
        },
        tarefasPorStatus:
          resumoBruto.tarefasPorStatus &&
          typeof resumoBruto.tarefasPorStatus === "object" &&
          !Array.isArray(resumoBruto.tarefasPorStatus)
            ? resumoBruto.tarefasPorStatus
            : {},
        totalTarefas: inteiroOuZero(resumoBruto.totalTarefas),
        ultimasAcoes,
      },
      log,
      chave: {
        presente: dados?.chave?.presente === true,
        caminho: texto(dados?.chave?.caminho) || ".kilo/autonomia-secret",
        permissaoOk: dados?.chave?.permissaoOk === true,
      },
      tarefas,
    };
  }

  function normalizarTarefaAutonomiaTela(tarefa, indice) {
    return {
      id: texto(tarefa.id) || `tarefa-${indice + 1}`,
      titulo: texto(tarefa.titulo) || "Tarefa sem título",
      descricao: texto(tarefa.descricao),
      tipo: texto(tarefa.tipo) || "geral",
      risco: chaveRiscoAutonomia(tarefa.risco),
      status: normalizarTexto(tarefa.status) || "proposta",
      criadoEm: texto(tarefa.criadoEm),
      atualizadoEm: texto(tarefa.atualizadoEm),
      aprovadoPor: texto(tarefa.aprovadoPor),
    };
  }

  function chaveRiscoAutonomia(valor) {
    const chave = normalizarTexto(valor);
    return Object.prototype.hasOwnProperty.call(ROTULOS_RISCO_AUTONOMIA, chave)
      ? chave
      : "alto";
  }

  function normalizarAcaoAutonomiaTela(acao) {
    return {
      quando: texto(acao?.quando) || texto(acao?.em),
      acao: texto(acao?.acao) || texto(acao?.status) || "registro",
      resultado: texto(acao?.resultado) || texto(acao?.motivo) || texto(acao?.status),
      custoCentavos: numeroOuNulo(acao?.custoCentavos) ?? numeroOuNulo(acao?.custo),
    };
  }

  function normalizarAcoesDoLog(log) {
    const linhas = Array.isArray(log) ? log : [];
    return linhas
      .slice(-10)
      .reverse()
      .filter((linha) => linha && typeof linha === "object" && !Array.isArray(linha))
      .map(normalizarAcaoAutonomiaTela);
  }

  function desenharAutonomia() {
    if (!estado.autonomia) return;

    const autonomia = estado.autonomia;

    if (el.autonomiaAviso) {
      el.autonomiaAviso.textContent = autonomia.existeEstado
        ? ""
        : "Não encontrei docs/autonomia/estado.json ou o JSON está inválido. O painel não altera nada até o arquivo estar legível.";
      el.autonomiaAviso.hidden = autonomia.existeEstado;
    }

    desenharResumoAutonomia(autonomia);
    desenharOrcamentoAutonomia(autonomia);
    desenharFilaAutonomia(autonomia);
    desenharAcoesAutonomia(autonomia);
  }

  function desenharResumoAutonomia(autonomia) {
    if (!el.autonomiaResumo) return;

    if (!autonomia.existeEstado) {
      el.autonomiaResumo.replaceChildren(
        criarEstado(
          "Sem estado legível. Confira docs/autonomia/estado.json antes de pausar, retomar ou aprovar.",
          "estado-erro",
        ),
      );
      return;
    }

    const resumo = autonomia.resumo;
    const status = document.createElement("article");
    status.className = "cartao-autonomia";

    const topo = document.createElement("div");
    topo.className = "autonomia-topo-linha";

    const titulo = document.createElement("h3");
    titulo.className = "autonomia-nome";
    titulo.id = idUnico("autonomia-status");
    titulo.textContent = "Estado da autonomia";

    const pilula = document.createElement("span");
    pilula.className = "selo selo-autonomia";
    pilula.dataset.estado = resumo.pausado ? "pausada" : "ativa";
    pilula.textContent = resumo.pausado ? "Pausada" : "Ativa";

    topo.append(titulo, pilula);
    status.setAttribute("aria-labelledby", titulo.id);

    const dados = document.createElement("dl");
    dados.className = "autonomia-dados";
    dados.append(
      criarParDados("Nível", resumo.nivel),
      criarParDados("Modo", resumo.modo),
      criarParDados(
        "Tarefas",
        `${resumo.totalTarefas} ${resumo.totalTarefas === 1 ? "tarefa" : "tarefas"} no estado`,
      ),
    );

    const acoes = document.createElement("div");
    acoes.className = "autonomia-acoes-linha";

    const pausar = document.createElement("button");
    pausar.type = "button";
    pausar.className = "botao botao-secundario";
    pausar.textContent = "Pausar";
    pausar.disabled = resumo.pausado;
    if (resumo.pausado) pausar.title = "A autonomia já está pausada.";
    pausar.addEventListener("click", () => solicitarPausaAutonomia(pausar));

    const retomar = document.createElement("button");
    retomar.type = "button";
    retomar.className = "botao botao-primario";
    retomar.textContent = "Retomar";

    const nivelOk = ["l2", "l3", "supervisionado", "delegado"].includes(
      normalizarTexto(resumo.nivel),
    );
    const orcamento = resumo.orcamento;
    const diarioEstourado =
      orcamento.tetoDiario !== null && orcamento.gastoHoje >= orcamento.tetoDiario;
    const mensalEstourado =
      orcamento.tetoMensal !== null && orcamento.gastoMes >= orcamento.tetoMensal;
    const podeRetomar = resumo.pausado && nivelOk && !diarioEstourado && !mensalEstourado;
    retomar.disabled = !podeRetomar;
    retomar.addEventListener("click", () => solicitarRetomadaAutonomia(retomar));

    acoes.append(pausar, retomar);
    status.append(topo, dados, acoes);

    const nota = document.createElement("p");
    nota.className = "autonomia-explicacao";
    if (!resumo.pausado) {
      nota.textContent =
        "Use Pausar para interromper novas tarefas aprovadas. Enquanto estiver pausado, o runner não inicia nada.";
    } else if (!nivelOk) {
      nota.textContent = `O nível ${resumo.nivel} não permite retomar pelo painel. Use L2 ou L3.`;
    } else if (diarioEstourado || mensalEstourado) {
      nota.textContent = diarioEstourado
        ? "O teto diário foi atingido. Ajuste o orçamento antes de retomar."
        : "O teto mensal foi atingido. Ajuste o orçamento antes de retomar.";
    } else {
      nota.textContent =
        "Retomar permite que o runner inicie tarefas aprovadas dentro do teto. A chave nunca aparece aqui.";
    }
    status.append(nota);

    const chave = criarCartaoChaveAutonomia(autonomia.chave);
    el.autonomiaResumo.replaceChildren(status, chave);
  }

  function criarCartaoChaveAutonomia(chave) {
    const artigo = document.createElement("article");
    artigo.className = "cartao-autonomia";

    const titulo = document.createElement("h3");
    titulo.className = "autonomia-nome";
    titulo.textContent = "Chave de API";

    const status = document.createElement("span");
    status.className = "selo selo-chave";
    status.dataset.estado = chave.presente ? "presente" : "ausente";
    status.textContent = chave.presente ? "Presente" : "Ausente";

    const caminho = document.createElement("p");
    caminho.className = "autonomia-caminho";
    const codigo = document.createElement("code");
    codigo.textContent = chave.caminho;
    caminho.append("Arquivo: ", codigo);

    const aviso = document.createElement("p");
    aviso.className = "autonomia-explicacao";
    aviso.textContent = "Nunca cole a chave no chat; crie o arquivo com permissão 600.";

    artigo.append(titulo, status, caminho, aviso);

    if (chave.presente && !chave.permissaoOk) {
      const permissao = document.createElement("p");
      permissao.className = "autonomia-bloqueio";
      permissao.textContent =
        "A permissão do arquivo não está 600. Rode chmod 600 .kilo/autonomia-secret.";
      artigo.append(permissao);
    }

    return artigo;
  }

  function desenharOrcamentoAutonomia(autonomia) {
    if (!el.autonomiaOrcamento) return;

    if (!autonomia.existeEstado) {
      el.autonomiaOrcamento.replaceChildren(
        criarEstado("Sem orçamento legível no estado da autonomia.", "estado-erro"),
      );
      return;
    }

    const orcamento = autonomia.resumo.orcamento;
    const caixa = document.createElement("div");
    caixa.className = "autonomia-orcamento-caixa";

    const grade = document.createElement("div");
    grade.className = "autonomia-orcamento-grade";
    grade.append(
      criarBlocoOrcamentoAutonomia(
        "Teto diário",
        orcamento.tetoDiario,
        orcamento.gastoHoje,
        orcamento.restanteDia,
      ),
      criarBlocoOrcamentoAutonomia(
        "Teto mensal",
        orcamento.tetoMensal,
        orcamento.gastoMes,
        orcamento.restanteMes,
      ),
    );

    const acoes = document.createElement("div");
    acoes.className = "acoes-cartao";

    const editar = document.createElement("button");
    editar.type = "button";
    editar.className = "botao botao-secundario";
    editar.textContent = "Editar teto";
    editar.addEventListener("click", () => abrirDialogoTetoAutonomia(editar));
    acoes.append(editar);

    const nota = document.createElement("p");
    nota.className = "autonomia-explicacao";
    nota.textContent =
      "Limites em centavos, com máximo de R$ 1.000,00 por campo. O teto só muda quando você confirma a edição.";

    caixa.append(grade, acoes, nota);
    el.autonomiaOrcamento.replaceChildren(caixa);
  }

  function criarBlocoOrcamentoAutonomia(rotulo, teto, gasto, restante) {
    const bloco = document.createElement("div");
    bloco.className = "autonomia-orcamento-bloco";

    const topo = document.createElement("div");
    topo.className = "autonomia-orcamento-topo";
    const nome = document.createElement("span");
    nome.textContent = rotulo;
    const valor = document.createElement("strong");
    valor.textContent = teto === null ? "Sem teto" : formatarCentavos(teto);
    topo.append(nome, valor);
    bloco.append(topo);

    const detalhe = document.createElement("p");
    detalhe.className = "autonomia-explicacao";
    detalhe.textContent = `Gasto ${formatarCentavos(gasto)} · Restante ${
      restante === null ? "—" : formatarCentavos(restante)
    }`;
    bloco.append(detalhe);

    if (teto !== null && teto > 0) {
      const percentual = (gasto / teto) * 100;
      const nivel = percentual < 70 ? "verde" : percentual <= 90 ? "amarelo" : "vermelho";
      const barra = document.createElement("div");
      barra.className = "barra-progresso";
      barra.setAttribute("role", "progressbar");
      barra.setAttribute("aria-label", `${rotulo} usado`);
      barra.setAttribute("aria-valuemin", "0");
      barra.setAttribute("aria-valuemax", "100");
      barra.setAttribute("aria-valuenow", String(Math.round(Math.min(100, percentual))));
      barra.setAttribute(
        "aria-valuetext",
        `${formatadorPercentual.format(percentual)}% do ${rotulo.toLowerCase()} usado`,
      );

      const preenchimento = document.createElement("span");
      preenchimento.className = "barra-progresso-preenchimento";
      preenchimento.dataset.nivel = nivel;
      preenchimento.style.width = `${Math.max(0, Math.min(100, percentual))}%`;
      barra.append(preenchimento);
      bloco.append(barra);
    } else {
      const semTeto = document.createElement("p");
      semTeto.className = "autonomia-explicacao";
      semTeto.textContent =
        teto === 0
          ? "Teto zerado: a IA não pode gastar até você definir um valor."
          : "Sem teto definido: a IA não pode gastar até você editar o teto.";
      bloco.append(semTeto);
    }

    return bloco;
  }

  function desenharFilaAutonomia(autonomia) {
    if (!el.autonomiaFila) return;

    if (!autonomia.existeEstado) {
      el.autonomiaFila.replaceChildren(
        criarEstado(
          "Sem fila legível enquanto o estado da autonomia não carregar.",
          "estado-erro",
        ),
      );
      return;
    }

    if (autonomia.tarefas.length === 0) {
      el.autonomiaFila.replaceChildren(
        criarEstado(
          "Nenhuma tarefa na fila. O chefe pode propor pelo runner ou você pode criar uma.",
          "estado-vazio",
        ),
      );
      return;
    }

    const fragmento = document.createDocumentFragment();
    for (const tarefa of autonomia.tarefas) {
      fragmento.append(criarCartaoTarefaAutonomia(tarefa));
    }
    el.autonomiaFila.replaceChildren(fragmento);
  }

  function criarCartaoTarefaAutonomia(tarefa) {
    const artigo = document.createElement("article");
    artigo.className = "cartao-tarefa";

    const topo = document.createElement("div");
    topo.className = "cartao-tarefa-topo";

    const titulo = document.createElement("h4");
    titulo.className = "cartao-tarefa-titulo";
    titulo.id = idUnico("tarefa-autonomia");
    titulo.textContent = tarefa.titulo;
    artigo.setAttribute("aria-labelledby", titulo.id);

    const selos = document.createElement("div");
    selos.className = "cartao-tarefa-selos";

    const risco = document.createElement("span");
    risco.className = "selo selo-risco";
    risco.dataset.risco = tarefa.risco;
    risco.textContent = ROTULOS_RISCO_AUTONOMIA[tarefa.risco];

    const status = document.createElement("span");
    status.className = "selo selo-tarefa-status";
    status.dataset.status = tarefa.status;
    status.textContent =
      ROTULOS_STATUS_AUTONOMIA[tarefa.status] || tarefa.status.replace(/_/g, " ");

    selos.append(risco, status);
    topo.append(titulo, selos);

    const descricao = document.createElement("p");
    descricao.className = "cartao-tarefa-descricao";
    descricao.textContent = tarefa.descricao || "Sem descrição.";

    const meta = document.createElement("p");
    meta.className = "cartao-tarefa-meta";
    meta.textContent = `Tipo: ${tarefa.tipo}`;

    artigo.append(topo, descricao, meta);

    if (tarefa.status === "proposta") {
      if (tarefa.risco === "baixo" || tarefa.risco === "medio") {
        const acoes = document.createElement("div");
        acoes.className = "acoes-cartao";

        const aprovar = document.createElement("button");
        aprovar.type = "button";
        aprovar.className = "botao botao-primario";
        aprovar.textContent = "Aprovar";
        aprovar.setAttribute("aria-label", `Aprovar tarefa ${tarefa.titulo}`);
        aprovar.addEventListener("click", () =>
          solicitarAprovacaoAutonomia(tarefa, aprovar),
        );

        const rejeitar = document.createElement("button");
        rejeitar.type = "button";
        rejeitar.className = "botao botao-perigo";
        rejeitar.textContent = "Rejeitar";
        rejeitar.setAttribute("aria-label", `Rejeitar tarefa ${tarefa.titulo}`);
        rejeitar.addEventListener("click", () =>
          abrirDialogoRejeitarAutonomia(tarefa, rejeitar),
        );

        acoes.append(aprovar, rejeitar);
        artigo.append(acoes);
      } else {
        const bloqueio = document.createElement("p");
        bloqueio.className = "autonomia-bloqueio";
        bloqueio.textContent =
          "Bloqueado: exige humano. Risco alto ou crítico não pode ser aprovado neste painel.";
        artigo.append(bloqueio);
      }
    } else if (tarefa.status === "aprovada") {
      const nota = document.createElement("p");
      nota.className = "autonomia-explicacao";
      nota.textContent = tarefa.aprovadoPor
        ? `Aprovada por ${tarefa.aprovadoPor}.`
        : "Aprovada.";
      artigo.append(nota);
    }

    return artigo;
  }

  function desenharAcoesAutonomia(autonomia) {
    if (!el.autonomiaAcoes) return;

    const acoes = autonomia.resumo.ultimasAcoes;
    if (acoes.length === 0) {
      el.autonomiaAcoes.replaceChildren(
        criarEstado(
          "Nenhuma ação registrada ainda. Cada pausa, retomada, aprovação ou rejeição aparece aqui.",
          "estado-vazio",
        ),
      );
      return;
    }

    const lista = document.createElement("ol");
    lista.className = "lista-acoes-autonomia";

    for (const acao of acoes) {
      const item = document.createElement("li");
      item.className = "acao-autonomia";

      const info = document.createElement("div");
      info.className = "acao-autonomia-info";

      const nome = document.createElement("span");
      nome.className = "acao-autonomia-acao";
      nome.textContent = ROTULOS_ACAO_AUTONOMIA[acao.acao] || acao.acao.replace(/_/g, " ");

      const detalhe = document.createElement("span");
      detalhe.className = "acao-autonomia-detalhe";
      const quando = formatarDataHora(acao.quando);
      detalhe.textContent = [
        quando ? `Quando: ${quando}` : "Quando: não registrado",
        `Resultado: ${acao.resultado || "não informado"}`,
      ].join(" · ");

      info.append(nome, detalhe);

      const custo = document.createElement("span");
      custo.className = "acao-autonomia-custo";
      custo.textContent =
        acao.custoCentavos === null
          ? "Custo: —"
          : `Custo: ${formatarCentavos(acao.custoCentavos)}`;

      item.append(info, custo);
      lista.append(item);
    }

    el.autonomiaAcoes.replaceChildren(lista);
  }

  function mostrarErroAutonomia() {
    if (el.autonomiaAviso) {
      el.autonomiaAviso.textContent =
        "Não consegui carregar a autonomia. Clique em Atualizar para tentar de novo.";
      el.autonomiaAviso.hidden = false;
    }
    if (el.autonomiaResumo) {
      el.autonomiaResumo.replaceChildren(
        criarEstado("Não consegui carregar o estado da autonomia.", "estado-erro"),
      );
    }
    if (el.autonomiaOrcamento) {
      el.autonomiaOrcamento.replaceChildren(
        criarEstado("Não consegui carregar o orçamento da autonomia.", "estado-erro"),
      );
    }
    if (el.autonomiaFila) {
      el.autonomiaFila.replaceChildren(
        criarEstado("Não consegui carregar a fila de tarefas.", "estado-erro"),
      );
    }
    if (el.autonomiaAcoes) {
      el.autonomiaAcoes.replaceChildren(
        criarEstado("Não consegui carregar as últimas ações.", "estado-erro"),
      );
    }
  }

  function solicitarPausaAutonomia(origem) {
    const confirmado = window.confirm(
      "Pausar a autonomia agora? Nenhuma tarefa nova será iniciada até você retomar.",
    );
    if (!confirmado) return;
    void executarPausaAutonomia(origem);
  }

  async function executarPausaAutonomia(origem) {
    if (processandoAutonomia) return;
    processandoAutonomia = true;
    if (origem) origem.disabled = true;

    try {
      await enviarAcaoAutonomia("/api/autonomia/pausar", "POST", {
        motivo: "Pausa solicitada pelo dono no hub",
      });
      await carregarAutonomia();
      anunciarEdicao("Autonomia pausada.");
    } catch (erro) {
      tratarErroAcaoAutonomia(erro, "Não consegui pausar a autonomia.");
    } finally {
      processandoAutonomia = false;
      if (origem && origem.isConnected) origem.disabled = false;
    }
  }

  function solicitarRetomadaAutonomia(origem) {
    const confirmado = window.confirm(
      "Retomar a autonomia agora? O runner poderá executar tarefas aprovadas dentro do teto.",
    );
    if (!confirmado) return;
    void executarRetomadaAutonomia(origem);
  }

  async function executarRetomadaAutonomia(origem) {
    if (processandoAutonomia) return;
    processandoAutonomia = true;
    if (origem) origem.disabled = true;

    try {
      await enviarAcaoAutonomia("/api/autonomia/retomar", "POST", {});
      await carregarAutonomia();
      anunciarEdicao("Autonomia retomada.");
    } catch (erro) {
      tratarErroAcaoAutonomia(erro, "Não consegui retomar a autonomia.");
    } finally {
      processandoAutonomia = false;
      if (origem && origem.isConnected) origem.disabled = false;
    }
  }

  async function solicitarAprovacaoAutonomia(tarefa, origem) {
    if (processandoAutonomia) return;
    processandoAutonomia = true;
    if (origem) origem.disabled = true;

    try {
      await enviarAcaoAutonomia(
        `/api/autonomia/tarefas/${encodeURIComponent(tarefa.id)}/aprovar`,
        "POST",
        {},
      );
      await carregarAutonomia();
      anunciarEdicao(`Tarefa "${tarefa.titulo}" aprovada.`);
    } catch (erro) {
      tratarErroAcaoAutonomia(erro, "Não consegui aprovar a tarefa.");
    } finally {
      processandoAutonomia = false;
      if (origem && origem.isConnected) origem.disabled = false;
    }
  }

  async function enviarAcaoAutonomia(caminho, metodo, corpo) {
    const resposta = await pedir(caminho, {
      method: metodo,
      body: corpo === undefined ? undefined : JSON.stringify(corpo),
    });

    let dados = null;
    try {
      dados = await resposta.json();
    } catch {
      dados = null;
    }

    if (!resposta.ok) {
      const erro = new Error(
        texto(dados?.erro) || texto(dados?.motivo) || `Resposta HTTP ${resposta.status}.`,
      );
      erro.status = resposta.status;
      erro.campo = texto(dados?.campo);
      throw erro;
    }

    return dados;
  }

  function tratarErroAcaoAutonomia(erro, fallback) {
    if (erro instanceof ErroSessao) return;
    if (erro instanceof TypeError) {
      mostrarFaixaRede();
      mostrarAvisoAutonomia("Não consegui falar com o hub. Ele ainda está rodando?");
      return;
    }
    mostrarAvisoAutonomia(mensagemErroAutonomia(erro, fallback));
  }

  function mensagemErroAutonomia(erro, fallback) {
    const mensagem = typeof erro?.message === "string" ? erro.message.trim() : "";
    if (mensagem !== "" && !/^Resposta HTTP/.test(mensagem)) return mensagem;
    return fallback;
  }

  function mostrarAvisoAutonomia(mensagem) {
    if (!el.autonomiaAviso) return;
    el.autonomiaAviso.textContent = mensagem;
    el.autonomiaAviso.hidden = false;
    anunciarEdicao(mensagem);
  }

  function abrirDialogoTetoAutonomia(origem) {
    const autonomia = estado.autonomia;
    if (!autonomia) return;

    const orcamento = autonomia.resumo.orcamento;
    const { dialogo, form, feedback } = criarBaseDialogo(
      "Editar teto",
      "Valores em reais. Cada teto aceita de R$ 0,00 a R$ 1.000,00.",
    );

    const campoDiario = criarEntrada("text", idUnico("teto-diario"));
    campoDiario.inputMode = "numeric";
    campoDiario.autocomplete = "off";
    campoDiario.placeholder = "0,00";
    campoDiario.value = valorParaCampo(orcamento.tetoDiario ?? 0);
    aplicarMascaraMoeda(campoDiario);

    const campoMensal = criarEntrada("text", idUnico("teto-mensal"));
    campoMensal.inputMode = "numeric";
    campoMensal.autocomplete = "off";
    campoMensal.placeholder = "0,00";
    campoMensal.value = valorParaCampo(orcamento.tetoMensal ?? 0);
    aplicarMascaraMoeda(campoMensal);

    form.append(
      criarCampoEdicao(
        "Teto diário (R$)",
        campoDiario,
        "Máximo de R$ 1.000,00. Use vírgula nos centavos.",
      ),
      criarCampoEdicao(
        "Teto mensal (R$)",
        campoMensal,
        "Máximo de R$ 1.000,00. Use vírgula nos centavos.",
      ),
      feedback,
    );

    const { acoes, salvar, cancelar } = criarAcoesDialogo(dialogo);
    form.append(acoes);

    let salvando = false;
    form.addEventListener("submit", (evento) => {
      evento.preventDefault();
      if (salvando) return;

      const diario = centavosDoCampo(campoDiario.value);
      const mensal = centavosDoCampo(campoMensal.value);

      if (diario === null || diario > 100000) {
        exibirFeedback(
          feedback,
          "Confira o teto diário: use um valor entre R$ 0,00 e R$ 1.000,00.",
        );
        marcarCampoInvalido(campoDiario);
        return;
      }
      if (mensal === null || mensal > 100000) {
        exibirFeedback(
          feedback,
          "Confira o teto mensal: use um valor entre R$ 0,00 e R$ 1.000,00.",
        );
        marcarCampoInvalido(campoMensal);
        return;
      }

      salvando = true;
      salvar.disabled = true;
      cancelar.disabled = true;
      feedback.hidden = true;
      void enviarAcaoAutonomia("/api/autonomia/orcamento", "PUT", {
        tetoDiarioCentavos: diario,
        tetoMensalCentavos: mensal,
      })
        .then(async () => {
          esconderFaixaRede();
          dialogo.close();
          anunciarEdicao("Teto da autonomia atualizado.");
          await carregarAutonomia();
        })
        .catch((erro) => {
          if (erro instanceof ErroSessao) return;
          if (erro instanceof TypeError) mostrarFaixaRede();
          exibirFeedback(
            feedback,
            mensagemErroAutonomia(erro, "Não consegui salvar o teto. Tente de novo."),
          );
          salvar.disabled = false;
          cancelar.disabled = false;
          salvando = false;
        });
    });

    for (const controle of [campoDiario, campoMensal]) {
      controle.addEventListener("input", () => controle.removeAttribute("aria-invalid"));
    }

    abrirDialogo(dialogo, campoDiario, origem);
  }

  function aplicarMascaraMoeda(entrada) {
    entrada.addEventListener("input", () => {
      const digitos = entrada.value.replace(/\D/g, "").slice(0, 8);
      entrada.value =
        digitos === ""
          ? ""
          : formatadorValor.format(Number.parseInt(digitos, 10) / 100);
    });
  }

  function abrirDialogoRejeitarAutonomia(tarefa, origem) {
    if (!tarefa.id) return;

    const { dialogo, form, feedback } = criarBaseDialogo("Rejeitar tarefa", tarefa.titulo);
    const campoObservacao = criarAreaTexto(idUnico("observacao-autonomia"), 3, 300);
    campoObservacao.placeholder = "Explique o motivo da rejeição (opcional).";

    form.append(
      criarCampoEdicao(
        "Observação",
        campoObservacao,
        "Até 300 caracteres. A tarefa será cancelada e continuará no histórico.",
      ),
      feedback,
    );

    const { acoes, salvar, cancelar } = criarAcoesDialogo(dialogo);
    form.append(acoes);

    let salvando = false;
    form.addEventListener("submit", (evento) => {
      evento.preventDefault();
      if (salvando) return;

      salvando = true;
      salvar.disabled = true;
      cancelar.disabled = true;
      feedback.hidden = true;
      void enviarAcaoAutonomia(
        `/api/autonomia/tarefas/${encodeURIComponent(tarefa.id)}/rejeitar`,
        "POST",
        { observacao: campoObservacao.value.trim() },
      )
        .then(async () => {
          esconderFaixaRede();
          dialogo.close();
          anunciarEdicao(`Tarefa "${tarefa.titulo}" rejeitada.`);
          await carregarAutonomia();
        })
        .catch((erro) => {
          if (erro instanceof ErroSessao) return;
          if (erro instanceof TypeError) mostrarFaixaRede();
          exibirFeedback(
            feedback,
            mensagemErroAutonomia(erro, "Não consegui rejeitar a tarefa. Tente de novo."),
          );
          salvar.disabled = false;
          cancelar.disabled = false;
          salvando = false;
        });
    });

    abrirDialogo(dialogo, campoObservacao, origem);
  }

  function abrirDialogoAssinatura(assinatura, origem) {
    const id = texto(assinatura.id);
    if (!id) return;

    const servico = texto(assinatura.servico) || texto(assinatura.nome) || "Assinatura";
    const { dialogo, form, feedback } = criarBaseDialogo("Editar assinatura", servico);

    const campoValor = criarEntrada("text", idUnico("valor"));
    campoValor.inputMode = "decimal";
    campoValor.placeholder = "69,90";
    campoValor.autocomplete = "off";
    campoValor.value = valorParaCampo(assinatura.valorMensalCentavos);

    const campoCiclo = criarSelecao(idUnico("ciclo"), OPCOES_CICLO, assinatura.ciclo, "mensal");
    const campoData = criarEntrada("date", idUnico("cobranca"));
    campoData.value = dataParaCampo(assinatura.proximaCobranca);
    const campoForma = criarEntrada("text", idUnico("forma"));
    campoForma.maxLength = 80;
    campoForma.value = texto(assinatura.formaPagamento);
    const campoStatus = criarSelecao(
      idUnico("status"),
      OPCOES_STATUS_ASSINATURA,
      assinatura.status,
      "a_confirmar",
    );
    const campoObservacao = criarAreaTexto(idUnico("observacao"), 3, 300);
    campoObservacao.value = texto(assinatura.observacao);

    const controles = {
      valorMensalCentavos: campoValor,
      ciclo: campoCiclo,
      proximaCobranca: campoData,
      formaPagamento: campoForma,
      status: campoStatus,
      observacao: campoObservacao,
    };

    campoValor.addEventListener("input", () => {
      const digitos = campoValor.value.replace(/\D/g, "").slice(0, 12);
      campoValor.value =
        digitos === "" ? "" : formatadorValor.format(Number.parseInt(digitos, 10) / 100);
    });

    for (const controle of Object.values(controles)) {
      controle.addEventListener("input", () => controle.removeAttribute("aria-invalid"));
    }

    form.append(
      criarCampoEdicao(
        "Valor mensal (R$)",
        campoValor,
        "Use vírgula para os centavos. Deixe em branco para não informar.",
      ),
      criarCampoEdicao("Ciclo", campoCiclo),
      criarCampoEdicao("Próxima cobrança", campoData),
      criarCampoEdicao("Forma de pagamento", campoForma, "Até 80 caracteres."),
      criarCampoEdicao("Status", campoStatus),
      criarCampoEdicao("Observação", campoObservacao, "Até 300 caracteres."),
      feedback,
    );

    const { acoes, salvar, cancelar } = criarAcoesDialogo(dialogo);
    form.append(acoes);

    let salvando = false;
    form.addEventListener("submit", (evento) => {
      evento.preventDefault();
      if (salvando) return;
      salvando = true;
      salvar.disabled = true;
      cancelar.disabled = true;
      feedback.hidden = true;

      const campos = {
        valorMensalCentavos: centavosDoCampo(campoValor.value),
        ciclo: campoCiclo.value,
        proximaCobranca: campoData.value === "" ? null : campoData.value,
        formaPagamento: campoForma.value.trim(),
        status: campoStatus.value,
        observacao: campoObservacao.value.trim(),
      };

      void enviarEdicao(`/api/financeiro/assinaturas/${encodeURIComponent(id)}`, campos)
        .then(async () => {
          esconderFaixaRede();
          dialogo.close();
          anunciarEdicao(`Assinatura ${servico} atualizada.`);
          await carregarFinanceiro();
          restaurarFocoEdicao("[data-editar-assinatura]", "editarAssinatura", id);
        })
        .catch((erro) => {
          if (erro instanceof ErroSessao) return;
          if (erro instanceof TypeError) mostrarFaixaRede();
          const rotulo = erro.campo ? ROTULOS_CAMPOS_EDICAO[erro.campo] || erro.campo : null;
          exibirFeedback(
            feedback,
            rotulo
              ? `Confira o campo “${rotulo}”.`
              : "Não consegui salvar. Verifique se o hub está rodando e tente de novo.",
          );
          marcarCampoInvalido(erro.campo ? controles[erro.campo] : null);
          salvar.disabled = false;
          cancelar.disabled = false;
          salvando = false;
        });
    });

    abrirDialogo(dialogo, campoValor, origem);
  }

  function abrirDialogoFrente(frente, origem) {
    const id = texto(frente.id);
    if (!id) return;

    const nome = texto(frente.nome) || "Frente";
    const { dialogo, form, feedback } = criarBaseDialogo("Atualizar frente", nome);

    const campoDono = criarEntrada("text", idUnico("dono"));
    campoDono.maxLength = 60;
    campoDono.value = texto(frente.dono);

    const campoEstado = criarSelecao(
      idUnico("estado"),
      OPCOES_ESTADO_FRENTE,
      frente.estado,
      "em_andamento",
    );

    const campoPortao = criarEntrada("text", idUnico("portao"));
    campoPortao.maxLength = 40;
    campoPortao.value = texto(frente.portao);

    const campoProximo = criarAreaTexto(idUnico("proximo"), 2, 200);
    campoProximo.value = texto(frente.proximoPasso);

    const campoBloqueio = criarAreaTexto(idUnico("bloqueio"), 2, 200);
    campoBloqueio.placeholder = "Deixe em branco se não houver bloqueio.";
    campoBloqueio.value = texto(frente.bloqueio);

    const controles = {
      dono: campoDono,
      estado: campoEstado,
      portao: campoPortao,
      proximoPasso: campoProximo,
      bloqueio: campoBloqueio,
    };

    for (const controle of Object.values(controles)) {
      controle.addEventListener("input", () => controle.removeAttribute("aria-invalid"));
    }

    form.append(
      criarCampoEdicao("Dono", campoDono, "Até 60 caracteres."),
      criarCampoEdicao("Estado", campoEstado),
      criarCampoEdicao("Portão", campoPortao, "Até 40 caracteres."),
      criarCampoEdicao("Próximo passo", campoProximo, "Até 200 caracteres."),
      criarCampoEdicao("Bloqueio", campoBloqueio, "Até 200 caracteres."),
      feedback,
    );

    const { acoes, salvar, cancelar } = criarAcoesDialogo(dialogo);
    form.append(acoes);

    let salvando = false;
    form.addEventListener("submit", (evento) => {
      evento.preventDefault();
      if (salvando) return;
      salvando = true;
      salvar.disabled = true;
      cancelar.disabled = true;
      feedback.hidden = true;

      const campos = {
        dono: campoDono.value.trim(),
        estado: campoEstado.value,
        portao: campoPortao.value.trim(),
        proximoPasso: campoProximo.value.trim(),
        bloqueio: campoBloqueio.value.trim() || null,
      };

      void enviarEdicao(`/api/frentes/${encodeURIComponent(id)}`, campos)
        .then(async () => {
          esconderFaixaRede();
          dialogo.close();
          anunciarEdicao(`Frente ${nome} atualizada.`);
          await carregarFrentes();
          restaurarFocoEdicao("[data-atualizar-frente]", "atualizarFrente", id);
        })
        .catch((erro) => {
          if (erro instanceof ErroSessao) return;
          if (erro instanceof TypeError) mostrarFaixaRede();
          const rotulo = erro.campo ? ROTULOS_CAMPOS_EDICAO[erro.campo] || erro.campo : null;
          exibirFeedback(
            feedback,
            rotulo
              ? `Confira o campo “${rotulo}”.`
              : "Não consegui salvar. Verifique se o hub está rodando e tente de novo.",
          );
          marcarCampoInvalido(erro.campo ? controles[erro.campo] : null);
          salvar.disabled = false;
          cancelar.disabled = false;
          salvando = false;
        });
    });

    abrirDialogo(dialogo, campoDono, origem);
  }

  function criarBaseDialogo(titulo, subtitulo) {
    const dialogo = document.createElement("dialog");
    dialogo.className = "dialogo-edicao";
    dialogo.setAttribute("role", "dialog");
    dialogo.setAttribute("aria-modal", "true");

    const tituloId = idUnico("dialogo-titulo");
    const tituloEl = document.createElement("h2");
    tituloEl.className = "dialogo-titulo";
    tituloEl.id = tituloId;
    tituloEl.textContent = titulo;
    dialogo.setAttribute("aria-labelledby", tituloId);

    const form = document.createElement("form");
    form.className = "dialogo-form";

    const subtituloEl = document.createElement("p");
    subtituloEl.className = "dialogo-subtitulo";
    subtituloEl.textContent = subtitulo;

    const feedback = document.createElement("p");
    feedback.className = "dialogo-feedback";
    feedback.dataset.tipo = "erro";
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");
    feedback.hidden = true;

    form.append(tituloEl, subtituloEl);
    dialogo.append(form);
    return { dialogo, form, feedback };
  }

  function criarEntrada(tipo, id) {
    const entrada = document.createElement("input");
    entrada.type = tipo;
    entrada.id = id;
    return entrada;
  }

  function criarAreaTexto(id, linhas, limite) {
    const area = document.createElement("textarea");
    area.id = id;
    area.rows = linhas;
    area.maxLength = limite;
    return area;
  }

  function criarSelecao(id, opcoes, valorAtual, padrao) {
    const selecao = document.createElement("select");
    selecao.id = id;
    const valores = new Set();

    for (const [valor, rotulo] of opcoes) {
      valores.add(valor);
      const opcao = document.createElement("option");
      opcao.value = valor;
      opcao.textContent = rotulo;
      selecao.append(opcao);
    }

    selecao.value = valores.has(valorAtual) ? valorAtual : padrao;
    return selecao;
  }

  function criarCampoEdicao(rotulo, controle, dica = "") {
    const campo = document.createElement("div");
    campo.className = "campo-edicao";

    const label = document.createElement("label");
    label.htmlFor = controle.id;
    label.textContent = rotulo;

    campo.append(label, controle);

    if (dica) {
      const dicaEl = document.createElement("p");
      dicaEl.className = "campo-dica";
      dicaEl.id = idUnico("dica");
      dicaEl.textContent = dica;
      controle.setAttribute("aria-describedby", dicaEl.id);
      campo.append(dicaEl);
    }

    return campo;
  }

  function criarAcoesDialogo(dialogo) {
    const acoes = document.createElement("div");
    acoes.className = "dialogo-acoes";

    const salvar = document.createElement("button");
    salvar.type = "submit";
    salvar.className = "botao botao-primario";
    salvar.textContent = "Salvar";

    const cancelar = document.createElement("button");
    cancelar.type = "button";
    cancelar.className = "botao botao-secundario";
    cancelar.textContent = "Cancelar";
    cancelar.addEventListener("click", () => dialogo.close());

    acoes.append(salvar, cancelar);
    return { acoes, salvar, cancelar };
  }

  function abrirDialogo(dialogo, primeiroCampo, origem) {
    if (dialogoEdicao && dialogoEdicao.open) dialogoEdicao.close();
    dialogoEdicao = dialogo;
    document.body.append(dialogo);

    dialogo.addEventListener("close", () => {
      if (dialogoEdicao === dialogo) dialogoEdicao = null;
      dialogo.remove();
      if (origem && origem.isConnected) origem.focus({ preventScroll: true });
    });

    dialogo.addEventListener("click", (evento) => {
      if (evento.target === dialogo) dialogo.close();
    });

    dialogo.showModal();
    primeiroCampo.focus({ preventScroll: true });
  }

  function valorParaCampo(valor) {
    return Number.isInteger(valor) && valor >= 0 ? formatadorValor.format(valor / 100) : "";
  }

  function centavosDoCampo(valor) {
    const digitos = String(valor ?? "").replace(/\D/g, "");
    if (digitos === "") return null;
    const centavos = Number.parseInt(digitos, 10);
    return Number.isInteger(centavos) && centavos >= 0 ? centavos : null;
  }

  function dataParaCampo(valor) {
    const limpo = texto(valor);
    return /^\d{4}-\d{2}-\d{2}$/.test(limpo) ? limpo : "";
  }

  async function enviarEdicao(caminho, corpo) {
    const resposta = await pedir(caminho, {
      method: "PUT",
      body: JSON.stringify(corpo),
    });

    let dados = null;
    try {
      dados = await resposta.json();
    } catch {
      dados = null;
    }

    if (!resposta.ok) {
      const erro = new Error(`Resposta HTTP ${resposta.status}.`);
      erro.status = resposta.status;
      erro.codigo = typeof dados?.erro === "string" ? dados.erro : null;
      erro.campo = typeof dados?.campo === "string" ? dados.campo : null;
      throw erro;
    }

    return dados;
  }

  function exibirFeedback(feedback, mensagem) {
    feedback.dataset.tipo = "erro";
    feedback.textContent = mensagem;
    feedback.hidden = false;
  }

  function marcarCampoInvalido(controle) {
    if (!controle) return;
    controle.setAttribute("aria-invalid", "true");
    controle.focus({ preventScroll: true });
  }

  function restaurarFocoEdicao(seletor, chave, id) {
    for (const botao of document.querySelectorAll(seletor)) {
      if (botao.dataset[chave] === id) {
        botao.focus({ preventScroll: true });
        return;
      }
    }
  }

  function anunciarEdicao(mensagem) {
    if (!el.avisoEdicao) return;
    el.avisoEdicao.textContent = "";
    window.setTimeout(() => {
      if (el.avisoEdicao) el.avisoEdicao.textContent = mensagem;
    }, 30);
  }

  function criarCartaoResumo(rotulo, valor, detalhe, opcoes = {}) {
    const artigo = document.createElement("article");
    artigo.className = "cartao-sinal";
    if (opcoes.classe) artigo.classList.add(opcoes.classe);

    const rotuloEl = document.createElement("p");
    rotuloEl.className = "sinal-rotulo";
    rotuloEl.textContent = rotulo;

    const valorEl = document.createElement("p");
    valorEl.className = "sinal-valor";
    if (opcoes.mono) valorEl.classList.add("sinal-valor-mono");
    if (opcoes.longo) valorEl.classList.add("sinal-valor-longo");
    valorEl.textContent = valor;

    artigo.append(rotuloEl, valorEl);

    if (detalhe) {
      const detalheEl = document.createElement("p");
      detalheEl.className = "sinal-detalhe";
      detalheEl.textContent = detalhe;
      artigo.append(detalheEl);
    }

    return artigo;
  }

  function criarParDados(rotulo, valor) {
    const termo = document.createElement("dt");
    termo.textContent = rotulo;
    const definicao = document.createElement("dd");
    definicao.textContent = valor;
    const par = document.createDocumentFragment();
    par.append(termo, definicao);
    return par;
  }

  function normalizarChaveStatus(valor) {
    const chave = typeof valor === "string" ? valor.trim().toLowerCase() : "";
    return chave || "desconhecido";
  }

  function numeroOuZero(valor) {
    return typeof valor === "number" && Number.isFinite(valor) ? valor : 0;
  }

  function numeroOuNulo(valor) {
    return typeof valor === "number" && Number.isFinite(valor) ? valor : null;
  }

  function inteiroOuZero(valor) {
    return Number.isInteger(valor) && valor >= 0 ? valor : 0;
  }

  function formatarCentavos(valor) {
    return typeof valor === "number" && Number.isFinite(valor)
      ? formatadorMoeda.format(valor / 100)
      : "—";
  }

  function formatarDataCurta(valor) {
    const data = converterData(valor);
    return data ? formatadorDataCurta.format(data) : null;
  }

  function formatarDataHora(valor) {
    const data = converterData(valor);
    return data ? formatadorData.format(data) : null;
  }

  function converterData(valor) {
    if (typeof valor !== "string") return null;
    const limpo = valor.trim();
    if (limpo === "") return null;

    const somenteData = /^(\d{4})-(\d{2})-(\d{2})$/.exec(limpo);
    const data = somenteData
      ? new Date(Number(somenteData[1]), Number(somenteData[2]) - 1, Number(somenteData[3]))
      : new Date(limpo);
    return Number.isNaN(data.getTime()) ? null : data;
  }

  function formatarLatencia(servico) {
    if (servico.status === "em_breve") return "Não se aplica";
    if (servico.status === "interno") return "Interno";
    if (typeof servico.latenciaMs === "number" && Number.isFinite(servico.latenciaMs)) {
      return `${Math.max(0, Math.round(servico.latenciaMs))} ms`;
    }
    return "Latência indisponível";
  }

  function urlDoPainel(assinatura) {
    const candidatos = [
      assinatura.urlPainel,
      assinatura.linkPainel,
      assinatura.painelUrl,
      assinatura.url,
      assinatura.link,
    ];

    for (const candidato of candidatos) {
      const url = urlSegura(candidato);
      if (url) return url;
    }

    return null;
  }

  async function abrirModoGuiado() {
    if (compass.dialogo?.open) return;

    compass.passos = [];
    compass.indice = 0;
    compass.decisoes = new Map();
    compass.ocupado = false;
    compass.resumoVisivel = false;
    compass.ajusteEl = null;
    compass.erroEl = null;

    criarDialogoCompass();
    await carregarPassosCompass();
  }

  function criarDialogoCompass() {
    const dialogo = document.createElement("dialog");
    dialogo.className = "compass-dialogo";
    dialogo.setAttribute("aria-labelledby", "compass-titulo");

    const quadro = document.createElement("div");
    quadro.className = "compass-quadro";

    const topo = document.createElement("div");
    topo.className = "compass-topo";

    const identificacao = document.createElement("div");
    const eyebrow = document.createElement("p");
    eyebrow.className = "compass-eyebrow";
    eyebrow.textContent = "Compass · NextLevel OS";
    const titulo = document.createElement("h2");
    titulo.className = "compass-titulo";
    titulo.id = "compass-titulo";
    titulo.textContent = "Modo Guiado";
    identificacao.append(eyebrow, titulo);

    const fechar = document.createElement("button");
    fechar.type = "button";
    fechar.className = "botao botao-secundario";
    fechar.textContent = "Fechar";
    fechar.addEventListener("click", pedirFechamentoCompass);

    topo.append(identificacao, fechar);

    const progresso = document.createElement("div");
    progresso.className = "compass-progresso";
    progresso.id = "compass-progresso";
    progresso.hidden = true;

    const contagem = document.createElement("p");
    contagem.className = "compass-contagem";
    contagem.id = "compass-contagem";

    const barra = document.createElement("div");
    barra.className = "barra-progresso";
    barra.setAttribute("role", "progressbar");
    barra.setAttribute("aria-label", "Progresso do Modo Guiado");
    barra.setAttribute("aria-valuemin", "0");
    barra.setAttribute("aria-valuemax", "100");
    barra.setAttribute("aria-valuenow", "0");

    const preenchimento = document.createElement("span");
    preenchimento.className = "barra-progresso-preenchimento";
    preenchimento.dataset.nivel = "verde";
    preenchimento.style.width = "0%";
    barra.append(preenchimento);

    progresso.append(contagem, barra);

    const conteudo = document.createElement("div");
    conteudo.className = "compass-conteudo";
    conteudo.id = "compass-conteudo";

    const rodape = document.createElement("div");
    rodape.className = "compass-rodape";
    rodape.id = "compass-rodape";
    rodape.hidden = true;

    const aviso = document.createElement("p");
    aviso.className = "sr-only";
    aviso.id = "compass-aviso";
    aviso.setAttribute("role", "status");
    aviso.setAttribute("aria-live", "polite");

    quadro.append(topo, progresso, conteudo, rodape, aviso);
    dialogo.append(quadro);

    dialogo.addEventListener("cancel", (evento) => {
      evento.preventDefault();
      pedirFechamentoCompass();
    });

    dialogo.addEventListener("close", () => {
      const teveDecisao = [...compass.decisoes.values()].some(
        (decisao) => decisao === "aprovada" || decisao === "ajuste",
      );

      compass.dialogo = null;
      compass.conteudo = null;
      compass.progresso = null;
      compass.rodape = null;
      compass.contagem = null;
      compass.barra = null;
      compass.preenchimento = null;
      compass.aviso = null;
      compass.passos = [];
      compass.decisoes = new Map();
      compass.ajusteEl = null;
      compass.erroEl = null;
      compass.resumoVisivel = false;
      dialogo.remove();

      if (teveDecisao) {
        void carregarAprovacoes();
        if (estado.autonomiaCarregada) void carregarAutonomia();
      }
    });

    document.body.append(dialogo);

    compass.dialogo = dialogo;
    compass.conteudo = conteudo;
    compass.progresso = progresso;
    compass.rodape = rodape;
    compass.contagem = contagem;
    compass.barra = barra;
    compass.preenchimento = preenchimento;
    compass.aviso = aviso;

    dialogo.showModal();
  }

  async function carregarPassosCompass() {
    if (!compass.conteudo) return;
    desenharCarregandoCompass();

    try {
      const dados = await pedirJson("/api/compass");
      compass.passos = normalizarPassosCompass(dados?.passos);
      esconderFaixaRede();

      if (compass.passos.length === 0) {
        desenharVazioCompass();
        return;
      }

      compass.indice = 0;
      desenharPassoCompass();
    } catch (erro) {
      if (erro instanceof ErroSessao) return;
      if (erro instanceof TypeError) mostrarFaixaRede();
      desenharErroCompass(
        "Não consegui carregar as pendências. Verifique se o hub ainda está rodando e tente de novo.",
      );
    }
  }

  function normalizarPassosCompass(lista) {
    if (!Array.isArray(lista)) return [];

    const passos = [];
    for (const bruto of lista) {
      if (!bruto || typeof bruto !== "object" || Array.isArray(bruto)) continue;
      const id = texto(bruto.id);
      if (!id) continue;
      const tipo = bruto.tipo === "tarefa" ? "tarefa" : "aprovacao";

      passos.push({
        tipo,
        id,
        contexto: texto(bruto.contexto) || (tipo === "tarefa" ? "Autopilot" : "Forge"),
        titulo: texto(bruto.titulo) || "Decisão sem título",
        descricao: texto(bruto.descricao) || "Sem descrição.",
        url: urlSegura(bruto.url) || "",
        checklist: Array.isArray(bruto.checklist)
          ? bruto.checklist.map((item) => texto(item)).filter(Boolean)
          : [],
        risco: chaveRiscoAutonomia(bruto.risco),
        custoEstimadoCentavos: numeroOuNulo(bruto.custoEstimadoCentavos),
        tipoTarefa: texto(bruto.tipoTarefa),
      });
    }

    return passos;
  }

  function desenharCarregandoCompass() {
    if (!compass.conteudo) return;
    if (compass.progresso) compass.progresso.hidden = true;
    esconderRodapeCompass();

    const caixa = document.createElement("div");
    caixa.className = "compass-carregando";

    const titulo = document.createElement("h3");
    titulo.className = "compass-vazio-titulo";
    titulo.tabIndex = -1;
    titulo.textContent = "Carregando pendências";

    const textoEl = document.createElement("p");
    textoEl.className = "compass-vazio-texto";
    textoEl.textContent = "Buscando o que precisa da sua decisão no Forge e no Autopilot.";

    caixa.append(titulo, textoEl);
    compass.conteudo.replaceChildren(caixa);
    compass.conteudo.scrollTop = 0;
    titulo.focus({ preventScroll: true });
  }

  function desenharPassoCompass() {
    if (!compass.conteudo) return;

    const passo = compass.passos[compass.indice];
    if (!passo) {
      desenharVazioCompass();
      return;
    }

    compass.resumoVisivel = false;
    compass.ajusteEl = null;
    compass.erroEl = null;
    atualizarProgressoCompass(true);
    if (compass.rodape) {
      compass.rodape.hidden = false;
      compass.rodape.replaceChildren();
    }

    const artigo = document.createElement("article");
    artigo.className = "compass-passo";

    const selos = document.createElement("div");
    selos.className = "compass-selos";

    const seloContexto = document.createElement("span");
    seloContexto.className = "selo selo-contexto";
    seloContexto.dataset.contexto = normalizarTexto(passo.contexto);
    seloContexto.textContent = `Contexto: ${passo.contexto}`;

    const seloRisco = document.createElement("span");
    seloRisco.className = "selo selo-risco";
    seloRisco.dataset.risco = passo.risco;
    seloRisco.textContent = ROTULOS_RISCO_AUTONOMIA[passo.risco] || "Risco médio";

    selos.append(seloContexto, seloRisco);

    const titulo = document.createElement("h3");
    titulo.className = "compass-passo-titulo";
    titulo.id = idUnico("compass-passo");
    titulo.tabIndex = -1;
    titulo.textContent = passo.titulo;
    artigo.setAttribute("aria-labelledby", titulo.id);

    artigo.append(selos, titulo);
    artigo.append(criarBlocoCompass("O que é", passo.descricao));
    artigo.append(criarBlocoCompass("Por que importa", motivoImportaCompass(passo)));
    artigo.append(
      criarBlocoCompass(
        "O que acontece se eu não decidir",
        consequenciaCompass(passo),
        "aviso",
      ),
    );
    artigo.append(
      criarBlocoCompass(
        "Recomendação",
        recomendacaoCompass(passo),
        "recomendacao",
      ),
    );

    if (passo.url) {
      const link = document.createElement("a");
      link.className = "link-revisar";
      link.href = passo.url;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Abrir para revisar";
      link.setAttribute("aria-label", `Abrir ${passo.titulo} para revisar em nova aba`);
      artigo.append(link);
    }

    const caixas = [];
    if (passo.tipo === "aprovacao") {
      const fieldset = document.createElement("fieldset");
      fieldset.className = "checklist compass-checklist";

      const legenda = document.createElement("legend");
      legenda.textContent = "Checklist de evidência";
      fieldset.append(legenda);

      for (const entrada of passo.checklist) {
        const rotulo = document.createElement("label");
        rotulo.className = "checklist-item";

        const caixa = document.createElement("input");
        caixa.type = "checkbox";
        caixas.push(caixa);

        const textoCaixa = document.createElement("span");
        textoCaixa.textContent = entrada;

        rotulo.append(caixa, textoCaixa);
        fieldset.append(rotulo);
      }

      artigo.append(fieldset);
    } else {
      const meta = document.createElement("dl");
      meta.className = "compass-meta";
      meta.append(
        criarParDados("Risco", ROTULOS_RISCO_AUTONOMIA[passo.risco] || "Risco médio"),
        criarParDados(
          "Custo estimado",
          passo.custoEstimadoCentavos === null
            ? "Não informado"
            : formatarCentavos(passo.custoEstimadoCentavos),
        ),
      );
      if (passo.tipoTarefa) meta.append(criarParDados("Tipo", passo.tipoTarefa));
      artigo.append(meta);
    }

    const erro = document.createElement("p");
    erro.className = "compass-erro";
    erro.setAttribute("role", "alert");
    erro.hidden = true;
    compass.erroEl = erro;
    artigo.append(erro);

    const acoes = document.createElement("div");
    acoes.className = "compass-acoes";

    const aprovar = document.createElement("button");
    aprovar.type = "button";
    aprovar.className = "botao botao-primario";
    aprovar.textContent = "Aprovar";
    aprovar.setAttribute("aria-label", `Aprovar ${passo.titulo}`);
    aprovar.addEventListener("click", () => {
      void aprovarPassoCompass(passo, caixas);
    });

    const pedirAjuste = document.createElement("button");
    pedirAjuste.type = "button";
    pedirAjuste.className = "botao botao-secundario";
    pedirAjuste.textContent = "Pedir ajuste";
    pedirAjuste.setAttribute("aria-label", `Pedir ajuste em ${passo.titulo}`);
    pedirAjuste.addEventListener("click", () => {
      abrirAjusteCompass(passo, artigo);
    });

    const adiar = document.createElement("button");
    adiar.type = "button";
    adiar.className = "botao botao-secundario";
    adiar.textContent = "Adiar";
    adiar.setAttribute("aria-label", `Adiar ${passo.titulo} sem gravar`);
    adiar.addEventListener("click", () => {
      adiarPassoCompass(passo);
    });

    acoes.append(aprovar, pedirAjuste, adiar);
    if (compass.rodape) compass.rodape.append(acoes);

    compass.conteudo.replaceChildren(artigo);
    compass.conteudo.scrollTop = 0;
    titulo.focus({ preventScroll: true });
  }

  function criarBlocoCompass(rotulo, mensagem, tipo = "") {
    const bloco = document.createElement("div");
    bloco.className = "compass-bloco";
    if (tipo) bloco.dataset.tipo = tipo;

    const rotuloEl = document.createElement("p");
    rotuloEl.className = "compass-bloco-rotulo";
    rotuloEl.textContent = rotulo;

    const textoEl = document.createElement("p");
    textoEl.className = "compass-bloco-texto";
    textoEl.textContent = mensagem;

    bloco.append(rotuloEl, textoEl);
    return bloco;
  }

  function atualizarProgressoCompass(visivel) {
    if (!compass.progresso) return;
    compass.progresso.hidden = !visivel || compass.passos.length === 0;
    if (compass.progresso.hidden) return;

    const total = compass.passos.length;
    const atual = Math.min(compass.indice + 1, total);
    const percentual = Math.round((atual / total) * 100);

    if (compass.contagem) compass.contagem.textContent = `${atual} de ${total}`;
    if (compass.barra) {
      compass.barra.setAttribute("aria-valuenow", String(percentual));
      compass.barra.setAttribute("aria-valuetext", `Passo ${atual} de ${total}`);
    }
    if (compass.preenchimento) {
      compass.preenchimento.style.width = `${percentual}%`;
    }
  }

  async function aprovarPassoCompass(passo, caixas) {
    if (compass.ocupado) return;

    if (passo.tipo === "aprovacao" && caixas.some((caixa) => !caixa.checked)) {
      const confirmado = window.confirm(
        "O checklist de evidência não está completo. Aprovar mesmo assim?",
      );
      if (!confirmado) return;
    }

    await registrarDecisaoCompass(passo, "aprovar");
  }

  function abrirAjusteCompass(passo, artigo) {
    if (compass.ajusteEl) {
      const existente = compass.ajusteEl.querySelector("textarea");
      if (existente) existente.focus();
      return;
    }

    const caixa = document.createElement("div");
    caixa.className = "compass-ajuste";

    const area = criarAreaTexto(idUnico("compass-ajuste"), 3, 300);
    area.placeholder = "Escreva o que precisa mudar nesta decisão.";

    const campo = criarCampoEdicao(
      "O que precisa mudar?",
      area,
      "A observação vai junto do pedido de ajuste. Até 300 caracteres.",
    );

    const erro = document.createElement("p");
    erro.className = "compass-erro";
    erro.setAttribute("role", "alert");
    erro.hidden = true;

    const acoes = document.createElement("div");
    acoes.className = "compass-ajuste-acoes";

    const enviar = document.createElement("button");
    enviar.type = "button";
    enviar.className = "botao botao-primario";
    enviar.textContent = "Enviar pedido de ajuste";

    const cancelar = document.createElement("button");
    cancelar.type = "button";
    cancelar.className = "botao botao-secundario";
    cancelar.textContent = "Cancelar";
    cancelar.addEventListener("click", () => {
      compass.ajusteEl = null;
      caixa.remove();
      const botoes = compass.rodape
        ? compass.rodape.querySelectorAll(".compass-acoes .botao")
        : [];
      if (botoes[1]) botoes[1].focus();
    });

    enviar.addEventListener("click", () => {
      const observacao = area.value.trim();
      if (observacao === "") {
        erro.hidden = false;
        erro.textContent = "Escreva uma observação para pedir o ajuste.";
        area.setAttribute("aria-invalid", "true");
        area.focus();
        return;
      }
      void registrarDecisaoCompass(passo, "rejeitar", observacao);
    });

    area.addEventListener("input", () => {
      area.removeAttribute("aria-invalid");
      erro.hidden = true;
    });

    acoes.append(enviar, cancelar);
    caixa.append(campo, erro, acoes);
    artigo.append(caixa);
    compass.ajusteEl = caixa;
    caixa.scrollIntoView({ block: "nearest" });
    area.focus();
  }

  async function registrarDecisaoCompass(passo, acao, observacao = "") {
    if (compass.ocupado) return;
    compass.ocupado = true;
    definirAcoesCompassDesabilitadas(true);
    limparErroCompass();

    const base =
      passo.tipo === "aprovacao"
        ? `/api/aprovacoes/${encodeURIComponent(passo.id)}`
        : `/api/autonomia/tarefas/${encodeURIComponent(passo.id)}`;
    const caminho = `${base}/${acao === "aprovar" ? "aprovar" : "rejeitar"}`;

    try {
      const resposta = await pedir(caminho, {
        method: "POST",
        body: JSON.stringify({ observacao }),
      });

      let dados = null;
      try {
        dados = await resposta.json();
      } catch {
        dados = null;
      }

      if (!resposta.ok) {
        const mensagem =
          texto(dados?.erro) ||
          texto(dados?.motivo) ||
          "Não consegui registrar a decisão no hub.";
        const erro = new Error(mensagem);
        erro.status = resposta.status;
        throw erro;
      }

      esconderFaixaRede();
      compass.decisoes.set(
        chavePassoCompass(passo),
        acao === "aprovar" ? "aprovada" : "ajuste",
      );
      anunciarCompass(
        acao === "aprovar"
          ? "Aprovado. Seguindo para o próximo passo."
          : "Ajuste pedido. Seguindo para o próximo passo.",
      );
      avancarCompass();
    } catch (erro) {
      if (erro instanceof ErroSessao) return;
      if (erro instanceof TypeError) mostrarFaixaRede();
      mostrarErroCompass(mensagemErroCompass(erro, acao));
    } finally {
      compass.ocupado = false;
      if (compass.dialogo?.open) definirAcoesCompassDesabilitadas(false);
    }
  }

  function chavePassoCompass(passo) {
    return `${passo.tipo}:${passo.id}`;
  }

  function mensagemErroCompass(erro, acao) {
    const mensagem = typeof erro?.message === "string" ? erro.message.trim() : "";
    if (mensagem !== "" && !/^Resposta HTTP/.test(mensagem)) {
      return `${mensagem} O passo continua aqui; tente de novo.`;
    }
    return acao === "aprovar"
      ? "Não consegui registrar a aprovação. O passo continua aqui; verifique se o hub está rodando e tente de novo."
      : "Não consegui registrar o pedido de ajuste. O passo continua aqui; verifique se o hub está rodando e tente de novo.";
  }

  function mostrarErroCompass(mensagem) {
    if (!compass.erroEl) {
      anunciarCompass(mensagem);
      return;
    }
    compass.erroEl.textContent = mensagem;
    compass.erroEl.hidden = false;
    anunciarCompass("Não consegui concluir a ação. O passo continua aqui.");
  }

  function limparErroCompass() {
    if (!compass.erroEl) return;
    compass.erroEl.hidden = true;
    compass.erroEl.textContent = "";
  }

  function definirAcoesCompassDesabilitadas(desabilitadas) {
    for (const escopo of [compass.conteudo, compass.rodape]) {
      if (!escopo) continue;
      for (const botao of escopo.querySelectorAll(
        ".compass-acoes .botao, .compass-ajuste-acoes .botao",
      )) {
        botao.disabled = desabilitadas;
      }
    }
  }

  function esconderRodapeCompass() {
    if (!compass.rodape) return;
    compass.rodape.hidden = true;
    compass.rodape.replaceChildren();
  }

  function adiarPassoCompass(passo) {
    if (compass.ocupado) return;
    compass.decisoes.set(chavePassoCompass(passo), "adiada");
    anunciarCompass("Adiado. Nada foi gravado.");
    avancarCompass();
  }

  function avancarCompass() {
    compass.ajusteEl = null;
    compass.erroEl = null;

    if (compass.indice + 1 < compass.passos.length) {
      compass.indice += 1;
      desenharPassoCompass();
      return;
    }

    desenharResumoCompass();
  }

  function desenharResumoCompass() {
    if (!compass.conteudo) return;

    compass.resumoVisivel = true;
    atualizarProgressoCompass(true);
    esconderRodapeCompass();

    const decisoes = [...compass.decisoes.entries()];
    const aprovadas = decisoes.filter(([, valor]) => valor === "aprovada").length;
    const ajustes = decisoes.filter(([, valor]) => valor === "ajuste").length;
    const adiadas = decisoes.filter(([, valor]) => valor === "adiada").length;

    const artigo = document.createElement("article");
    artigo.className = "compass-resumo";

    const titulo = document.createElement("h3");
    titulo.className = "compass-resumo-titulo";
    titulo.tabIndex = -1;
    titulo.textContent = "Resumo do Modo Guiado";

    const textoEl = document.createElement("p");
    textoEl.className = "compass-resumo-texto";
    textoEl.textContent = `Você aprovou ${aprovadas}, pediu ajuste em ${ajustes} e adiou ${adiadas} de ${compass.passos.length} ${compass.passos.length === 1 ? "pendência" : "pendências"}.`;

    const registro = document.createElement("p");
    registro.className = "compass-registro";
    registro.textContent =
      aprovadas + ajustes > 0
        ? "Registro: as decisões foram gravadas no hub com data e hora, na sessão local do dono."
        : "Registro: nada foi gravado; todas as pendências continuam abertas.";

    const grade = document.createElement("div");
    grade.className = "compass-resumo-grade";
    grade.append(
      criarNumeroResumoCompass(aprovadas, "aprovadas"),
      criarNumeroResumoCompass(ajustes, "ajustes pedidos"),
      criarNumeroResumoCompass(adiadas, "adiadas"),
    );

    const lista = document.createElement("ul");
    lista.className = "compass-resumo-lista";

    for (const passo of compass.passos) {
      const item = document.createElement("li");
      item.className = "compass-resumo-item";

      const tituloItem = document.createElement("span");
      tituloItem.className = "compass-resumo-item-titulo";
      tituloItem.textContent = passo.titulo;

      const resultado = compass.decisoes.get(chavePassoCompass(passo)) || "adiada";
      const selo = document.createElement("span");
      selo.className = "compass-resultado";
      selo.dataset.resultado = resultado;
      selo.textContent =
        resultado === "aprovada"
          ? "Aprovada"
          : resultado === "ajuste"
            ? "Ajuste pedido"
            : "Adiada";

      item.append(tituloItem, selo);
      lista.append(item);
    }

    const concluir = document.createElement("button");
    concluir.type = "button";
    concluir.className = "botao botao-primario compass-botao-grande";
    concluir.textContent = "Concluir";
    concluir.addEventListener("click", () => {
      if (compass.dialogo) compass.dialogo.close();
    });

    artigo.append(titulo, textoEl, registro, grade, lista, concluir);
    compass.conteudo.replaceChildren(artigo);
    compass.conteudo.scrollTop = 0;
    titulo.focus({ preventScroll: true });
  }

  function criarNumeroResumoCompass(valor, rotulo) {
    const bloco = document.createElement("div");
    bloco.className = "compass-resumo-numero";

    const numero = document.createElement("strong");
    numero.textContent = String(valor);

    const descricao = document.createElement("span");
    descricao.textContent = rotulo;

    bloco.append(numero, descricao);
    return bloco;
  }

  function desenharVazioCompass() {
    if (!compass.conteudo) return;

    compass.resumoVisivel = true;
    if (compass.progresso) compass.progresso.hidden = true;
    esconderRodapeCompass();

    const caixa = document.createElement("div");
    caixa.className = "compass-vazio";

    const titulo = document.createElement("h3");
    titulo.className = "compass-vazio-titulo";
    titulo.tabIndex = -1;
    titulo.textContent = "Tudo em dia";

    const textoEl = document.createElement("p");
    textoEl.className = "compass-vazio-texto";
    textoEl.textContent = "Tudo em dia. Nada precisa da sua decisão agora.";

    const fechar = document.createElement("button");
    fechar.type = "button";
    fechar.className = "botao botao-primario compass-botao-grande";
    fechar.textContent = "Fechar";
    fechar.addEventListener("click", () => {
      if (compass.dialogo) compass.dialogo.close();
    });

    caixa.append(titulo, textoEl, fechar);
    compass.conteudo.replaceChildren(caixa);
    compass.conteudo.scrollTop = 0;
    titulo.focus({ preventScroll: true });
  }

  function desenharErroCompass(mensagem) {
    if (!compass.conteudo) return;

    compass.resumoVisivel = false;
    if (compass.progresso) compass.progresso.hidden = true;
    esconderRodapeCompass();

    const caixa = document.createElement("div");
    caixa.className = "compass-vazio";

    const titulo = document.createElement("h3");
    titulo.className = "compass-vazio-titulo";
    titulo.tabIndex = -1;
    titulo.textContent = "Não consegui carregar";

    const textoEl = document.createElement("p");
    textoEl.className = "compass-vazio-texto";
    textoEl.textContent = mensagem;

    const acoes = document.createElement("div");
    acoes.className = "compass-ajuste-acoes";

    const tentar = document.createElement("button");
    tentar.type = "button";
    tentar.className = "botao botao-primario";
    tentar.textContent = "Tentar de novo";
    tentar.addEventListener("click", () => {
      void carregarPassosCompass();
    });

    const fechar = document.createElement("button");
    fechar.type = "button";
    fechar.className = "botao botao-secundario";
    fechar.textContent = "Fechar";
    fechar.addEventListener("click", pedirFechamentoCompass);

    acoes.append(tentar, fechar);
    caixa.append(titulo, textoEl, acoes);
    compass.conteudo.replaceChildren(caixa);
    compass.conteudo.scrollTop = 0;
    titulo.focus({ preventScroll: true });
  }

  function pedirFechamentoCompass() {
    const dialogo = compass.dialogo;
    if (!dialogo?.open) return;

    if (compass.ocupado) {
      anunciarCompass("Aguarde o registro da decisão terminar.");
      return;
    }

    const temDecisao = compass.decisoes.size > 0;
    const areaAjuste = compass.conteudo?.querySelector(".compass-ajuste textarea") ?? null;
    const textoPendente = areaAjuste ? areaAjuste.value.trim() !== "" : false;

    if (!compass.resumoVisivel && (temDecisao || textoPendente)) {
      const confirmado = window.confirm(
        "Fechar o Modo Guiado? As decisões já registradas continuam salvas. O que você digitou e ainda não enviou será perdido.",
      );
      if (!confirmado) return;
    }

    dialogo.close();
  }

  function anunciarCompass(mensagem) {
    if (!compass.aviso) return;
    compass.aviso.textContent = "";
    window.setTimeout(() => {
      if (compass.aviso) compass.aviso.textContent = mensagem;
    }, 30);
  }

  function motivoImportaCompass(passo) {
    return passo.contexto === "Autopilot"
      ? "A tarefa só entra na fila da autonomia depois da sua aprovação."
      : "A entrega só avança depois da sua aprovação registrada, com evidência.";
  }

  function consequenciaCompass(passo) {
    return passo.contexto === "Autopilot"
      ? "A tarefa continua fora da fila; o trabalho não começa e o custo fica zero."
      : "A entrega continua parada; nada é publicado e o trabalho seguinte espera.";
  }

  function recomendacaoCompass(passo) {
    return passo.contexto === "Autopilot"
      ? "Aprove se o escopo estiver claro; adie se faltar contexto ou orçamento."
      : "Abra para revisar e aprove somente com o checklist de evidência completo.";
  }

})();
