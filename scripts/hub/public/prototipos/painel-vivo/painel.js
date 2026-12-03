(function () {
  "use strict";

  var raiz = document.documentElement;
  var reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var principal = document.getElementById("conteudo");
  var esqueleto = document.getElementById("esqueleto");
  var progresso = document.getElementById("progresso");
  var anuncio = document.getElementById("anuncio");
  var paineis = Array.prototype.slice.call(document.querySelectorAll(".painel"));
  var botoesPainel = Array.prototype.slice.call(document.querySelectorAll("[data-painel]"));
  var temporizadores = [];
  var painelAtual = "hoje";

  function anunciar(texto) {
    anuncio.textContent = "";
    window.setTimeout(function () { anuncio.textContent = texto; }, 30);
  }

  function limparTemporizadores() {
    temporizadores.forEach(function (t) { window.clearTimeout(t); });
    temporizadores = [];
  }

  function depois(fn, ms) {
    var t = window.setTimeout(fn, ms);
    temporizadores.push(t);
    return t;
  }

  /* ---------------------------------------------------------------- tema */
  var botaoTema = document.getElementById("tema");
  var temaSalvo = null;
  try { temaSalvo = window.localStorage.getItem("nl-painel-tema"); } catch (erro) { temaSalvo = null; }
  var temaInicial = temaSalvo || "escuro"; // a identidade aprovada começa no escuro; o claro é opção
  aplicarTema(temaInicial);

  function aplicarTema(tema) {
    raiz.setAttribute("data-tema", tema);
    botaoTema.setAttribute("aria-pressed", tema === "claro" ? "true" : "false");
    botaoTema.setAttribute("aria-label", tema === "claro" ? "Ativar tema escuro" : "Ativar tema claro");
    try { window.localStorage.setItem("nl-painel-tema", tema); } catch (erro) { /* modo privado */ }
  }

  function alternarTema() {
    var novo = raiz.getAttribute("data-tema") === "claro" ? "escuro" : "claro";
    aplicarTema(novo);
    toast("Tema " + (novo === "claro" ? "claro" : "escuro") + " ativado", "A preferência fica salva neste navegador.", "tema");
  }
  botaoTema.addEventListener("click", alternarTema);

  /* ------------------------------------------------- cor e densidade */
  function lerPref(chave, padrao) {
    try { return window.localStorage.getItem(chave) || padrao; } catch (erro) { return padrao; }
  }
  function gravarPref(chave, valor) {
    try { window.localStorage.setItem(chave, valor); } catch (erro) { /* modo privado */ }
  }

  function aplicarCor(cor) {
    raiz.setAttribute("data-acento", cor);
    Array.prototype.slice.call(document.querySelectorAll("button[data-cor]")).forEach(function (botao) {
      var ativo = botao.getAttribute("data-cor") === cor;
      botao.classList.toggle("ativa", ativo);
      botao.setAttribute("aria-pressed", ativo ? "true" : "false");
    });
    gravarPref("nl-painel-cor", cor);
  }

  function aplicarDensidade(densidade) {
    raiz.setAttribute("data-densidade", densidade);
    Array.prototype.slice.call(document.querySelectorAll("button[data-densidade]")).forEach(function (botao) {
      var ativo = botao.getAttribute("data-densidade") === densidade;
      botao.classList.toggle("ativa", ativo);
      botao.setAttribute("aria-pressed", ativo ? "true" : "false");
    });
    gravarPref("nl-painel-densidade", densidade);
  }

  aplicarCor(lerPref("nl-painel-cor", "indigo"));
  aplicarDensidade(lerPref("nl-painel-densidade", "conforto"));

  Array.prototype.slice.call(document.querySelectorAll("button[data-cor]")).forEach(function (botao) {
    botao.addEventListener("click", function () {
      aplicarCor(botao.getAttribute("data-cor"));
      var painelAparencia = document.getElementById("aparencia");
      if (painelAparencia) painelAparencia.open = false;
      anunciar("Cor de destaque alterada.");
    });
  });

  Array.prototype.slice.call(document.querySelectorAll("button[data-densidade]")).forEach(function (botao) {
    botao.addEventListener("click", function () {
      aplicarDensidade(botao.getAttribute("data-densidade"));
      var painelDensidade = document.getElementById("aparencia");
      if (painelDensidade) painelDensidade.open = false;
      anunciar("Densidade " + botao.getAttribute("data-densidade") + ".");
    });
  });

  /* --------------------------------------- brilho que segue o ponteiro */
  var brilhoFino = window.matchMedia("(pointer: fine)").matches;
  if (brilhoFino && !reduzir) {
    var ultimaClasse = new WeakMap();
    principal.addEventListener("pointermove", function (evento) {
      var alvo = evento.target && evento.target.closest ? evento.target.closest(".kpi,.cartao") : null;
      if (!alvo) return;
      var retangulo = alvo.getBoundingClientRect();
      var coluna = Math.min(4, Math.max(0, Math.floor(((evento.clientX - retangulo.left) / retangulo.width) * 5))) + 1;
      var linha = Math.min(4, Math.max(0, Math.floor(((evento.clientY - retangulo.top) / retangulo.height) * 5))) + 1;
      var nova = "s" + linha + coluna;
      var antiga = ultimaClasse.get(alvo);
      if (antiga === nova) return;
      if (antiga) alvo.classList.remove(antiga);
      alvo.classList.add(nova);
      ultimaClasse.set(alvo, nova);
    });
  }

  /* -------------------------------------------------------------- toasts */
  var areaToasts = document.getElementById("toasts");

  function toast(titulo, corpo, tipo) {
    var caixa = document.createElement("div");
    caixa.className = "toast";
    caixa.setAttribute("role", "status");
    var icone = document.createElement("span");
    icone.className = "toast-icone";
    icone.setAttribute("aria-hidden", "true");
    icone.textContent = tipo === "tema" ? "◐" : tipo === "erro" ? "!" : "✓";
    var texto = document.createElement("span");
    texto.className = "toast-texto";
    var forte = document.createElement("b");
    forte.textContent = titulo;
    var fraco = document.createElement("span");
    fraco.textContent = corpo;
    texto.appendChild(forte);
    texto.appendChild(fraco);
    var fechar = document.createElement("button");
    fechar.type = "button";
    fechar.className = "toast-fechar";
    fechar.setAttribute("aria-label", "Fechar aviso");
    fechar.textContent = "✕";
    caixa.appendChild(icone);
    caixa.appendChild(texto);
    caixa.appendChild(fechar);
    areaToasts.appendChild(caixa);
    while (areaToasts.children.length > 3) areaToasts.removeChild(areaToasts.firstElementChild);
    var sair = function () {
      caixa.classList.add("saindo");
      window.setTimeout(function () { if (caixa.parentNode) caixa.parentNode.removeChild(caixa); }, 220);
    };
    fechar.addEventListener("click", sair);
    window.setTimeout(sair, 4800);
  }

  /* -------------------------------------------------------- progresso/nav */
  function progressoNav(estado) {
    progresso.classList.remove("p30", "p70", "p100");
    if (estado === 0) {
      progresso.classList.remove("ativa");
      return;
    }
    progresso.classList.add("ativa", estado === 30 ? "p30" : estado === 70 ? "p70" : "p100");
  }

  function reiniciarAnimacoes(painel) {
    painel.classList.remove("entrou");
    void painel.offsetWidth;
    painel.classList.add("entrou");
  }

  function contar(valor, formatar) {
    if (reduzir) { formatar(valor); return; }
    var inicio = performance.now();
    var duracao = 650;
    function passo(agora) {
      var t = Math.min(1, (agora - inicio) / duracao);
      var suave = 1 - Math.pow(1 - t, 3);
      formatar(Math.round(valor * suave));
      if (t < 1) window.requestAnimationFrame(passo);
    }
    window.requestAnimationFrame(passo);
  }

  var brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

  function animarNumeros(painel) {
    Array.prototype.slice.call(painel.querySelectorAll("[data-contar]")).forEach(function (el) {
      var alvo = Number(el.getAttribute("data-contar"));
      if (!Number.isFinite(alvo)) return;
      var moeda = el.getAttribute("data-moeda") === "1";
      contar(alvo, function (n) { el.textContent = moeda ? brl.format(n) : String(n); });
    });
    Array.prototype.slice.call(painel.querySelectorAll("[data-minutos]")).forEach(function (el) {
      var minutos = Number(el.getAttribute("data-minutos"));
      if (!Number.isFinite(minutos)) return;
      contar(minutos, function (n) {
        var h = Math.floor(n / 60);
        var m = n % 60;
        el.textContent = h > 0 ? h + "h " + (m < 10 ? "0" + m : m) + "m" : m + "m";
      });
    });
  }

  function navegar(nome, opcoes) {
    if (!nome) return;
    var destino = document.getElementById("painel-" + nome);
    if (!destino) return;
    var inicial = opcoes && opcoes.inicial;
    var inicioCarga = performance.now();
    limparTemporizadores();
    painelAtual = nome;
    progressoNav(30);
    principal.setAttribute("aria-busy", "true");
    botoesPainel.forEach(function (botao) {
      var ativo = botao.getAttribute("data-painel") === nome;
      botao.classList.toggle("ativo", ativo);
      if (botao.hasAttribute("aria-selected")) botao.setAttribute("aria-selected", ativo ? "true" : "false");
    });
    if (!inicial) {
      paineis.forEach(function (p) { p.hidden = true; });
      esqueleto.hidden = false;
    }
    depois(function () {
      progressoNav(70);
      depois(function () {
        esqueleto.hidden = true;
        paineis.forEach(function (p) { p.hidden = p.id !== "painel-" + nome; });
        progressoNav(100);
        principal.setAttribute("aria-busy", "false");
        var carga = document.getElementById("carga");
        if (carga) carga.textContent = String(Math.max(1, Math.round(performance.now() - inicioCarga)));
        reiniciarAnimacoes(destino);
        animarNumeros(destino);
        if (!inicial) anunciar("Tela " + nome + " carregada.");
        depois(function () { progressoNav(0); }, 380);
      }, reduzir ? 30 : 160);
    }, reduzir ? 30 : 90);
  }

  botoesPainel.forEach(function (botao) {
    botao.addEventListener("click", function () {
      var nome = botao.getAttribute("data-painel");
      if (nome && nome !== painelAtual) navegar(nome);
    });
  });

  /* ---------------------------------------------------------- timer foco */
  var TOTAL = 25 * 60;
  var restante = TOTAL;
  var rodando = false;
  var sessao = 1;
  var anel = document.getElementById("timer-anel");
  var hora = document.getElementById("timer-hora");
  var botaoIniciar = document.getElementById("timer-iniciar");
  var botaoZerar = document.getElementById("timer-zerar");
  var sessaoEl = document.getElementById("timer-sessao");
  var caixaTimer = document.querySelector(".timer");

  function dois(n) { return n < 10 ? "0" + n : String(n); }

  function renderTimer() {
    hora.textContent = dois(Math.floor(restante / 60)) + ":" + dois(restante % 60);
    var offset = 100 - (restante / TOTAL) * 100;
    anel.setAttribute("stroke-dashoffset", String(Math.max(0, Math.min(100, offset))));
    sessaoEl.textContent = String(sessao);
  }

  function alternarFoco() {
    rodando = !rodando;
    caixaTimer.classList.toggle("rodando", rodando);
    botaoIniciar.textContent = rodando ? "❚❚" : "▶";
    botaoIniciar.setAttribute("aria-label", rodando ? "Pausar foco" : "Iniciar foco");
    toast(rodando ? "Foco iniciado" : "Foco pausado", rodando ? "25 minutos sem interrupção. A equipe vê o seu status." : "Você pode retomar de onde parou.", "foco");
    anunciar(rodando ? "Foco iniciado. 25 minutos." : "Foco pausado.");
  }

  botaoIniciar.addEventListener("click", alternarFoco);
  botaoZerar.addEventListener("click", function () {
    restante = TOTAL;
    rodando = false;
    caixaTimer.classList.remove("rodando");
    botaoIniciar.textContent = "▶";
    botaoIniciar.setAttribute("aria-label", "Iniciar foco");
    renderTimer();
    toast("Foco zerado", "O cronômetro voltou para 25 minutos.", "foco");
    anunciar("Foco zerado.");
  });

  window.setInterval(function () {
    if (!rodando) return;
    restante -= 1;
    if (restante <= 0) {
      rodando = false;
      caixaTimer.classList.remove("rodando");
      botaoIniciar.textContent = "▶";
      sessao = sessao >= 4 ? 1 : sessao + 1;
      restante = TOTAL;
      renderTimer();
      toast("Sessão concluída", "Levante, beba água e volte para a próxima. Sessão " + sessao + " de 4.", "foco");
      anunciar("Sessão de foco concluída.");
      return;
    }
    renderTimer();
  }, 1000);

  /* ---------------------------------------------------------- fila do dia */
  var tarefas = Array.prototype.slice.call(document.querySelectorAll("#tarefas .tarefa"));
  var resumoFila = document.getElementById("fila-resumo");
  var seloFila = document.getElementById("fila-selo");
  var progressoFila = document.getElementById("fila-progresso");

  function atualizarFila(anunciarMudanca) {
    var feitas = tarefas.filter(function (li) {
      var caixa = li.querySelector("input");
      return caixa && caixa.checked;
    }).length;
    progressoFila.value = feitas;
    progressoFila.textContent = feitas + " de " + tarefas.length;
    resumoFila.textContent = feitas + " de " + tarefas.length + " concluídas";
    seloFila.textContent = feitas + "/" + tarefas.length;
    if (anunciarMudanca) {
      if (feitas === tarefas.length) {
        toast("Fila zerada", "Tudo o que dependia de você hoje está feito. Bom trabalho.", "fila");
        anunciar("Fila zerada.");
      } else {
        anunciar("Tarefa concluída. " + feitas + " de " + tarefas.length + ".");
      }
    }
  }

  tarefas.forEach(function (li) {
    var caixa = li.querySelector("input");
    if (!caixa) return;
    caixa.addEventListener("change", function () {
      li.classList.toggle("feita", caixa.checked);
      atualizarFila(true);
      if (caixa.checked) toast("Tarefa concluída", li.querySelector("b") ? li.querySelector("b").textContent : "Item da fila", "fila");
    });
  });
  atualizarFila(false);

  /* -------------------------------------------------------------- paleta */
  var paleta = document.getElementById("paleta");
  var buscaPaleta = document.getElementById("paleta-busca");
  var itensPaleta = Array.prototype.slice.call(document.querySelectorAll(".paleta-item"));

  function normalizar(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function abrirPaleta() {
    if (!paleta.open) paleta.showModal();
    buscaPaleta.value = "";
    itensPaleta.forEach(function (item) { item.hidden = false; });
    window.setTimeout(function () { buscaPaleta.focus(); }, 20);
  }

  function fecharPaleta() { if (paleta.open) paleta.close(); }

  document.getElementById("abrir-paleta").addEventListener("click", abrirPaleta);
  buscaPaleta.addEventListener("input", function () {
    var termo = normalizar(buscaPaleta.value.trim());
    itensPaleta.forEach(function (item) {
      item.hidden = termo !== "" && normalizar(item.textContent).indexOf(termo) === -1;
    });
  });
  paleta.addEventListener("close", function () { document.getElementById("abrir-paleta").focus(); });

  itensPaleta.forEach(function (item) {
    item.addEventListener("click", function () {
      var comando = item.getAttribute("data-comando");
      fecharPaleta();
      if (comando === "foco") alternarFoco();
      else if (comando === "tema") alternarTema();
      else if (comando === "novo") abrirNovoPedido();
      else if (comando === "ia") abrirGavetaIA();
      else if (comando === "aparencia") { var d = document.getElementById("aparencia"); if (d) { d.open = true; var s = d.querySelector("summary"); if (s) s.focus(); } }
      else if (comando === "densidade") alternarDensidade();
      else if (comando === "atalhos") mostrarAtalhos();
      else navegar(comando);
    });
  });

  /* ------------------------------------------------------------- atalhos */
  function mostrarAtalhos() {
    toast("Atalhos", "Ctrl+K comandos · 1–4 telas · F foco · T tema · I IA · ? atalhos", "atalhos");
    anunciar("Atalhos: Control K para comandos, 1 a 4 para telas, F para foco, T para tema, I para a IA.");
  }

  function abrirNovoPedido() {
    toast("Novo pedido", "A gaveta de criação abre aqui na versão real. Nesta prévia, é só demonstração.", "pedido");
    anunciar("Novo pedido: ação de demonstração.");
  }

  document.addEventListener("keydown", function (evento) {
    var alvo = evento.target;
    var digitando = alvo && (alvo.tagName === "INPUT" || alvo.tagName === "TEXTAREA" || alvo.isContentEditable);
    if ((evento.ctrlKey || evento.metaKey) && normalizar(evento.key) === "k") {
      evento.preventDefault();
      if (paleta.open) fecharPaleta(); else abrirPaleta();
      return;
    }
    if (paleta.open || digitando) return;
    var tecla = normalizar(evento.key);
    if (tecla === "1") navegar("hoje");
    else if (tecla === "2") navegar("pedidos");
    else if (tecla === "3") navegar("dinheiro");
    else if (tecla === "4") navegar("equipe");
    else if (tecla === "f") alternarFoco();
    else if (tecla === "t") alternarTema();
    else if (tecla === "i") abrirGavetaIA();
    else if (evento.key === "?") mostrarAtalhos();
  });

  /* ------------------------------------------------------------- ações */
  var acoes = {
    "novo-pedido": abrirNovoPedido,
    atalhos: mostrarAtalhos,
    catalogo: function () { toast("Catálogo", "Entra na próxima rodada desta prévia.", "acao"); },
    loja: function () { toast("Loja", "A configuração da loja entra na próxima rodada.", "acao"); },
    config: function () { toast("Configurações", "Ajustes da conta e da equipe entram na próxima rodada.", "acao"); },
    exportar: function () { toast("Exportação", "O arquivo começa a ser gerado e chega em instantes.", "acao"); },
    pedido: function (el) { abrirGavetaPedido(el); },
    "fechar-mes": function () { toast("Fechamento", "O mês é fechado com a mesma fonte do extrato.", "acao"); },
    cobrar: function () { toast("Cobrança enviada", "3 clientes receberam o lembrete no WhatsApp.", "acao"); },
    relatorio: function () { toast("Relatório da semana", "Pronto para baixar em PDF e planilha.", "acao"); }
  };

  Array.prototype.slice.call(document.querySelectorAll("[data-acao]")).forEach(function (el) {
    el.addEventListener("click", function () {
      var acao = acoes[el.getAttribute("data-acao")];
      if (acao) acao(el);
    });
  });

  /* -------------------------------------------------- controles nativos */
  Array.prototype.slice.call(document.querySelectorAll("[data-controle]")).forEach(function (botao) {
    botao.addEventListener("click", function () {
      var controle = botao.getAttribute("data-controle");
      toast("Janela do Windows", "O controle \"" + controle + "\" funciona de verdade na versão instalada (PWA). Nesta prévia, é demonstração.", "janela");
    });
  });

  document.getElementById("avatar").addEventListener("click", function () {
    toast("Ana Ribeiro", "Dona da Fio & Linha · sessão segura · 2FA ativo.", "conta");
  });
  document.getElementById("sino").addEventListener("click", abrirGavetaNotificacoes);
  document.getElementById("abrir-ia").addEventListener("click", abrirGavetaIA);

  /* --------------------------------------------- sinais vitais do sistema */
  var latencia = document.getElementById("latencia");
  var sincronia = document.getElementById("sync");
  var ciclos = 0;
  window.setInterval(function () {
    ciclos += 1;
    var ms = 26 + Math.floor(Math.random() * 24);
    latencia.textContent = String(ms);
    var latenciaPaleta = document.getElementById("latencia-paleta");
    if (latenciaPaleta) latenciaPaleta.textContent = String(ms);
    var ttfb = document.getElementById("ttfb");
    if (ttfb) ttfb.textContent = String(6 + Math.floor(Math.random() * 12));
    var cache = document.getElementById("cache");
    if (cache) cache.textContent = String(96 + Math.floor(Math.random() * 4));
    sincronia.textContent = ciclos % 4 === 0 ? "agora" : "há " + (ciclos % 4) + "s";
  }, 4200);


  /* --------------------------------------------------------- aparência */
  function alternarDensidade() {
    var atual = raiz.getAttribute("data-densidade") === "compacto" ? "conforto" : "compacto";
    aplicarDensidade(atual);
    toast("Densidade " + atual, atual === "compacto" ? "Mais linhas por tela, para quem opera rápido." : "Mais respiro entre as linhas.", "aparencia");
  }

  /* ------------------------------------------------------------ gaveta */
  var gaveta = document.getElementById("gaveta");
  var gavetaOlho = document.getElementById("gaveta-olho");
  var gavetaTitulo = document.getElementById("gaveta-titulo");
  var gavetaCorpo = document.getElementById("gaveta-corpo");

  function criar(tag, classe, texto) {
    var no = document.createElement(tag);
    if (classe) no.className = classe;
    if (texto !== undefined && texto !== null) no.textContent = texto;
    return no;
  }

  function abrirGaveta() { if (!gaveta.open) gaveta.showModal(); }

  document.getElementById("gaveta-fechar").addEventListener("click", function () { gaveta.close(); });
  gaveta.addEventListener("click", function (evento) { if (evento.target === gaveta) gaveta.close(); });

  function linhaGaveta(rotulo, valor, total) {
    var linha = criar("div", "gaveta-linha" + (total ? " gaveta-total" : ""));
    linha.appendChild(criar("span", null, rotulo));
    linha.appendChild(criar("b", null, valor));
    return linha;
  }

  function botaoGaveta(texto, principal, aoClicar) {
    var botao = criar("button", "botao " + (principal ? "botao-principal" : "botao-secundario"), texto);
    botao.type = "button";
    botao.addEventListener("click", aoClicar);
    return botao;
  }

  function limparGaveta(olho, titulo) {
    gavetaOlho.textContent = olho;
    gavetaTitulo.textContent = titulo;
    gavetaCorpo.textContent = "";
    gavetaCorpo.scrollTop = 0;
  }

  function abrirGavetaPedido(botao) {
    var numero = (botao && botao.getAttribute("data-numero")) || "1042";
    var cliente = (botao && botao.getAttribute("data-cliente")) || "Ana Souza";
    var valor = (botao && botao.getAttribute("data-valor")) || "R$ 189,90";
    var itens = (botao && botao.getAttribute("data-itens")) || "2 itens · Pix";
    var situacao = (botao && botao.getAttribute("data-situacao")) || "Pago";

    limparGaveta("Pedido", "#" + numero + " · " + cliente);

    var bloco = criar("div", "gaveta-bloco");
    bloco.appendChild(linhaGaveta("Situação", situacao));
    bloco.appendChild(linhaGaveta("Itens", itens));
    bloco.appendChild(linhaGaveta("Total", valor, true));
    gavetaCorpo.appendChild(bloco);

    var passos = [
      ["Pedido criado", true],
      ["Pagamento", situacao !== "Cancelado"],
      ["Separação", situacao === "Pago"],
      ["Enviado", situacao === "Em trânsito"]
    ];
    var linhaTempo = criar("ul", "gaveta-timeline");
    passos.forEach(function (passo) {
      var item = criar("li", passo[1] ? "ok" : "");
      item.appendChild(criar("span", "pt"));
      item.appendChild(criar("span", null, passo[0] + (passo[1] ? " · concluído" : " · pendente")));
      linhaTempo.appendChild(item);
    });
    gavetaCorpo.appendChild(linhaTempo);

    var acoes = criar("div", "gaveta-acoes");
    acoes.appendChild(botaoGaveta("Gerar etiqueta", true, function () {
      toast("Etiqueta gerada", "A etiqueta do pedido #" + numero + " está pronta para imprimir.", "pedido");
      gaveta.close();
    }));
    acoes.appendChild(botaoGaveta("Avisar cliente", false, function () {
      toast("Cliente avisado", cliente + " recebeu a mensagem no WhatsApp.", "pedido");
      gaveta.close();
    }));
    gavetaCorpo.appendChild(acoes);

    var nota = criar("p", "aparencia-nota", "Prévia: a ficha completa, o histórico e as ações reais entram na versão do produto.");
    gavetaCorpo.appendChild(nota);
    abrirGaveta();
  }

  function abrirGavetaNotificacoes() {
    limparGaveta("Central de avisos", "3 notificações");
    var bloco = criar("div", "gaveta-bloco");
    var itens = [
      ["ok", "Pix confirmado", "Pedido #1039 · R$ 210,00 · agora"],
      ["warn", "Estoque baixo", "Jaqueta de couro · tamanho M · há 21 min"],
      ["info", "34 visitas de campanha", "Fim de semana · há 26 min"]
    ];
    itens.forEach(function (item) {
      var linha = criar("div", "notif-item");
      var icone = criar("span", "notif-icone feed-icone " + item[0], item[0] === "ok" ? "✓" : item[0] === "warn" ? "!" : "◔");
      var texto = criar("span", "notif-texto");
      texto.appendChild(criar("b", null, item[1]));
      texto.appendChild(criar("span", null, item[2]));
      linha.appendChild(icone);
      linha.appendChild(texto);
      bloco.appendChild(linha);
    });
    gavetaCorpo.appendChild(bloco);

    var acoes = criar("div", "gaveta-acoes");
    acoes.appendChild(botaoGaveta("Marcar como lidas", true, function () {
      var selo = document.querySelector(".icone-sino .badge");
      if (selo) selo.hidden = true;
      document.getElementById("sino").setAttribute("aria-label", "Notificações, nenhuma não lida");
      toast("Tudo lido", "A central fica limpa até o próximo aviso.", "sino");
      gaveta.close();
    }));
    gavetaCorpo.appendChild(acoes);
    abrirGaveta();
  }

  var RESPOSTAS = {
    dia: "Hoje você vendeu R$ 1.240,00 em 12 pedidos. Dois pedidos estão pagos e prontos para separar; um Pix aguarda confirmação. A margem do mês está em 38%, dois pontos abaixo da meta.\n\nPróxima ação sugerida: confirmar o Pix do #1039 e separar os pedidos #1041 e #1042 antes das 12h.",
    travado: "Juliana está em reunião há 22 minutos e o pedido #1040 vence hoje. O estoque da jaqueta de couro está baixo no tamanho M.\n\nSugiro cobrar o Pix do #1040 e repor o tamanho M antes das 16h, para não perder a campanha de fim de semana.",
    vendeu: "A camiseta verde-musgo lidera a semana, com 18 unidades. O poncho de tricô vem depois, com 12. A jaqueta de couro tem a maior margem por peça, mas o estoque está curto.\n\nSugiro destacar a camiseta na vitrine e repor a jaqueta antes de aumentar o anúncio."
  };

  function responder(alvo, texto) {
    alvo.textContent = "";
    var digitando = criar("span", "ia-digitando");
    digitando.appendChild(criar("i"));
    digitando.appendChild(criar("i"));
    digitando.appendChild(criar("i"));
    alvo.appendChild(digitando);
    window.setTimeout(function () {
      alvo.textContent = "";
      texto.split("\n\n").forEach(function (paragrafo) {
        alvo.appendChild(criar("p", null, paragrafo));
      });
    }, 700);
  }

  function abrirGavetaIA() {
    limparGaveta("Assistente NextLevel", "Pergunte sobre a sua loja");
    var intro = criar("p", "sub", "Posso resumir o dia, apontar o que travou e sugerir a próxima ação. Escolha uma pergunta.");
    gavetaCorpo.appendChild(intro);

    var sugestoes = criar("div", "ia-sugestoes");
    var perguntas = [
      ["Resuma meu dia", "dia"],
      ["Quem está travado?", "travado"],
      ["O que mais vendeu?", "vendeu"]
    ];
    var resposta = criar("div", "ia-resposta");
    resposta.setAttribute("aria-live", "polite");
    resposta.textContent = "A resposta aparece aqui, com os números da sua loja.";

    perguntas.forEach(function (pergunta) {
      var botao = criar("button", "ia-sugestao", pergunta[0]);
      botao.type = "button";
      botao.addEventListener("click", function () { responder(resposta, RESPOSTAS[pergunta[1]]); });
      sugestoes.appendChild(botao);
    });

    gavetaCorpo.appendChild(sugestoes);
    gavetaCorpo.appendChild(criar("div", "gaveta-bloco")).appendChild(resposta);
    gavetaCorpo.appendChild(criar("p", "aparencia-nota", "Prévia: respostas de exemplo. Na versão real, o assistente lê os dados da sua loja com permissão e registra a ação."));
    abrirGaveta();
  }

  /* ------------------------------------------------------- primeira carga */
  renderTimer();
  navegar("hoje", { inicial: true });
  depois(function () {
    toast("Prévia viva", "Clique nas telas, use Ctrl+K, inicie o foco e marque uma tarefa.", "inicio");
  }, reduzir ? 400 : 1200);
})();
