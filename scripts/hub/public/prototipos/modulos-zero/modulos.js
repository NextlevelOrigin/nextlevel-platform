(function () {
  "use strict";

  var PLANOS = {
    launch: { nome: "Launch", rank: 1 },
    momentum: { nome: "Momentum", rank: 2 },
    velocity: { nome: "Velocity", rank: 3 },
    enterprise: { nome: "Enterprise", rank: 4 }
  };

  var MODULOS = [
    { id: "loja-base", cockpit: "Negócio", titulo: "Loja virtual · catálogo e checkout", desc: "Catálogo, variações, carrinho, Pix/cartão e pedido no mesmo lugar.", estado: "incluido", minimo: "launch" },
    { id: "pedidos-linha", cockpit: "Negócio", titulo: "Pedidos com status na linha", desc: "Mudar a situação sem abrir o pedido; favoritos, colunas e impressão.", estado: "novo", minimo: "launch" },
    { id: "visitantes", cockpit: "Negócio", titulo: "Visitantes online e mapa de calor", desc: "Quem está na loja agora e os horários que mais vendem.", estado: "novo", minimo: "momentum" },
    { id: "pdv", cockpit: "Negócio", titulo: "PDV / pedido balcão", desc: "Caixa com código de barras, atalhos e cliente na mesma tela.", estado: "beta", minimo: "momentum" },
    { id: "ia-loja", cockpit: "Negócio", titulo: "Assistente de IA da loja", desc: "Responde dúvidas, sugere a próxima ação e explica o porquê.", estado: "beta", minimo: "momentum" },
    { id: "marketplaces", cockpit: "Negócio", titulo: "Marketplaces e ERP", desc: "Integrações prontas e webhooks, sem depender de loja de apps.", estado: "embreve", data: "15/02", minimo: "velocity" },
    { id: "equipe", cockpit: "Negócio", titulo: "Equipe e foco", desc: "Capacidade, foco e tempo de resposta por pessoa.", estado: "incluido", minimo: "momentum" },
    { id: "master-360", cockpit: "Internos", titulo: "Cockpit 360 do cliente", desc: "Saúde, plano, uso e o que está travado em cada negócio.", estado: "incluido", minimo: "interno" },
    { id: "master-planos", cockpit: "Internos", titulo: "Catálogo de planos e módulos", desc: "Liberar função por plano, com data e estado de lançamento.", estado: "novo", minimo: "interno" },
    { id: "agencia", cockpit: "Parceiros", titulo: "Agência · carteira e produção", desc: "Clientes, prazos, contratos e repasse da carteira.", estado: "embreve", data: "01/03", minimo: "velocity" },
    { id: "parceiro", cockpit: "Parceiros", titulo: "Parceiro · comissão e saque", desc: "Links, indicações, comissão e saque.", estado: "incluido", minimo: "launch" },
    { id: "fornecedor", cockpit: "Fornecedor", titulo: "Fornecedor · expedição", desc: "Catálogo, estoque e pedidos que envolvem seus produtos.", estado: "embreve", data: "01/04", minimo: "enterprise" },
    { id: "cliente", cockpit: "Cliente", titulo: "Cliente · portal do pedido", desc: "Pedido, rastreio e suporte, sem painel interno.", estado: "incluido", minimo: "launch" },
    { id: "api", cockpit: "Negócio", titulo: "API e webhooks", desc: "Integrar o negócio sem pedir acesso ao banco.", estado: "novo", minimo: "velocity" },
    { id: "multiloja", cockpit: "Negócio", titulo: "Multi-loja (franquia)", desc: "Uma conta, várias lojas, com papéis e relatórios.", estado: "embreve", data: "01/05", minimo: "enterprise" },
    { id: "contratos", cockpit: "Negócio", titulo: "Contratos e cobrança", desc: "Plano, fatura e contrato na mesma fonte.", estado: "incluido", minimo: "launch" }
  ];

  var catalogo = document.getElementById("mod-catalogo");
  var resumo = document.getElementById("mod-resumo");
  var botoesPlano = Array.prototype.slice.call(document.querySelectorAll(".plano-btn"));
  var botoesFiltro = Array.prototype.slice.call(document.querySelectorAll(".filtro-mod"));
  var planoAtual = "launch";
  var filtroAtual = "todos";

  function escapar(texto) {
    return String(texto).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function bloqueado(modulo) {
    if (modulo.minimo === "interno") return false;
    return PLANOS[planoAtual].rank < PLANOS[modulo.minimo].rank;
  }

  function rotuloEstado(modulo) {
    if (modulo.estado === "novo") return '<span class="badge-estado be-novo">Novo</span>';
    if (modulo.estado === "beta") return '<span class="badge-estado be-beta">Beta</span>';
    if (modulo.estado === "embreve") return '<span class="badge-estado be-embreve">Em breve · ' + escapar(modulo.data) + "</span>";
    return '<span class="badge-estado be-incluido">Incluído</span>';
  }

  function rodape(modulo) {
    if (modulo.minimo === "interno") {
      return '<div class="mod-incluido">Interno · sempre disponível</div>';
    }
    if (bloqueado(modulo)) {
      return '<div class="mod-lock"><span>Disponível no ' + escapar(PLANOS[modulo.minimo].nome) + '</span><button type="button" data-upgrade="' + escapar(modulo.minimo) + '">Fazer upgrade</button></div>';
    }
    if (modulo.estado === "embreve") {
      return '<div class="mod-lock"><span>Chega em ' + escapar(modulo.data) + '</span><button type="button" data-avisar="' + escapar(modulo.titulo) + '">Avisar-me</button></div>';
    }
    return '<div class="mod-incluido">Incluído no seu plano</div>';
  }

  function renderizar() {
    catalogo.textContent = "";
    var incluidos = 0;
    var bloqueados = 0;
    var emBreve = 0;
    MODULOS.forEach(function (modulo) {
      var travado = bloqueado(modulo);
      if (travado) bloqueados += 1;
      else if (modulo.estado === "embreve") emBreve += 1;
      else incluidos += 1;

      if (filtroAtual === "novo" && modulo.estado !== "novo") return;
      if (filtroAtual === "beta" && modulo.estado !== "beta") return;
      if (filtroAtual === "embreve" && modulo.estado !== "embreve") return;
      if (filtroAtual === "bloqueado" && !travado) return;

      var card = document.createElement("article");
      card.className = "mod-card" + (travado ? " bloqueado" : "");
      card.innerHTML =
        '<div class="mod-topo"><div><p class="mod-cockpit">' + escapar(modulo.cockpit) + "</p><h4>" + escapar(modulo.titulo) + "</h4></div>" + rotuloEstado(modulo) + "</div>" +
        "<p>" + escapar(modulo.desc) + "</p>" +
        rodape(modulo);
      catalogo.appendChild(card);
    });
    resumo.innerHTML = "Plano <b>" + escapar(PLANOS[planoAtual].nome) + "</b> · <b>" + incluidos + "</b> incluídos · <b>" + bloqueados + "</b> para upgrade · <b>" + emBreve + "</b> em breve";
    Array.prototype.slice.call(catalogo.querySelectorAll("[data-upgrade]")).forEach(function (botao) {
      botao.addEventListener("click", function () {
        var alvo = botao.getAttribute("data-upgrade");
        toast("Upgrade para " + PLANOS[alvo].nome, "No produto, abre a troca de plano com o valor e a diferença. Aqui, é demonstração.");
      });
    });
    Array.prototype.slice.call(catalogo.querySelectorAll("[data-avisar]")).forEach(function (botao) {
      botao.addEventListener("click", function () {
        toast("Aviso marcado", "Você será avisado quando \"" + botao.getAttribute("data-avisar") + "\" chegar.");
      });
    });
  }

  var toastAtual = null;
  function toast(titulo, corpo) {
    if (toastAtual) toastAtual.remove();
    var caixa = document.createElement("div");
    caixa.className = "toast-mod";
    caixa.setAttribute("role", "status");
    caixa.innerHTML = "<b>" + escapar(titulo) + "</b><span>" + escapar(corpo) + "</span>";
    document.body.appendChild(caixa);
    toastAtual = caixa;
    window.setTimeout(function () {
      if (caixa.parentNode) caixa.parentNode.removeChild(caixa);
      if (toastAtual === caixa) toastAtual = null;
    }, 4200);
  }

  botoesPlano.forEach(function (botao) {
    botao.addEventListener("click", function () {
      planoAtual = botao.getAttribute("data-plano");
      botoesPlano.forEach(function (b) { b.classList.toggle("ativo", b === botao); });
      renderizar();
    });
  });

  botoesFiltro.forEach(function (botao) {
    botao.addEventListener("click", function () {
      filtroAtual = botao.getAttribute("data-filtro");
      botoesFiltro.forEach(function (b) { b.classList.toggle("ativo", b === botao); });
      renderizar();
    });
  });

  renderizar();
})();
