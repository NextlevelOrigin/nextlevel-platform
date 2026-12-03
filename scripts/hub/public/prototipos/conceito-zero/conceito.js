(function () {
  "use strict";

  var TODAS_AS_AREAS = ["hoje", "operacao", "dinheiro", "equipe", "crescimento"];

  var UNIVERSOS = {
    internos: {
      nome: "Internos NextLevel (Master)",
      papeis: [
        { id: "admin", curto: "Administrador", nome: "Administrador da plataforma", casa: "Master · visão geral", titulo: "Vê todos os negócios e o que está travado em cada um.", ve: ["Todos os negócios e seus indicadores", "Planos, contratos e financeiro", "Suporte e diagnóstico"], naoVe: "Segredos, senhas e dados de cartão.", acao: "Ver o que está travado em cada negócio.", areas: [] },
        { id: "financeiro", curto: "Financeiro", nome: "Financeiro da plataforma", casa: "Master · financeiro", titulo: "Cuida da cobrança, das faturas e dos repasses.", ve: ["Faturas, cobrança e inadimplência", "Repasses a lojistas, agências e parceiros", "Fechamento do mês"], naoVe: "Configuração técnica e catálogo dos clientes.", acao: "Cobrar o que venceu e fechar o mês.", areas: [] },
        { id: "suporte", curto: "Suporte", nome: "Suporte", casa: "Master · suporte", titulo: "Resolve o chamado e enxerga o histórico do negócio.", ve: ["Negócios, pedidos e diagnóstico", "Histórico de atendimento", "Permissões de leitura para ajudar"], naoVe: "Financeiro sigiloso e permissões de administrador.", acao: "Responder o chamado mais antigo.", areas: [] },
        { id: "comercial", curto: "Comercial", nome: "Comercial", casa: "Master · comercial", titulo: "Leva o lead até o contrato assinado.", ve: ["Leads, propostas e contratos", "Ativação de novos negócios", "Metas comerciais"], naoVe: "Dados de outros clientes além do necessário.", acao: "Retomar a proposta parada há mais tempo.", areas: [] }
      ]
    },
    negocio: {
      nome: "Negócio do cliente (lojista)",
      papeis: [
        { id: "dono", curto: "Dono", nome: "Dono do negócio", casa: "Hoje", titulo: "Vê o negócio inteiro e decide o que merece atenção.", ve: ["As cinco áreas, com dinheiro e equipe por inteiro", "Metas, margem, cobrança e contratos", "Permissões de todas as pessoas"], naoVe: "Implantação técnica, logs internos e configuração de servidor.", acao: "Escolher a prioridade que destrava o resto.", areas: TODAS_AS_AREAS },
        { id: "gestor", curto: "Gestor", nome: "Gestor do negócio", casa: "Operação", titulo: "Destrava a fila, distribui capacidade e cobra o combinado.", ve: ["Operação e equipe por inteiro", "Dinheiro em leitura: receita, a receber e margem", "Tarefas, foco e tempo de resposta"], naoVe: "Configuração de cobrança, contratos e permissões do dono.", acao: "Tirar da fila o que está parado há mais tempo.", areas: ["operacao", "dinheiro", "equipe"] },
        { id: "operador", curto: "Operador", nome: "Operador", casa: "Operação", titulo: "Faz o pedido andar, do recebido ao enviado.", ve: ["Pedidos, separação, embalagem e envio", "Tarefas do dia e exceções", "O que o cliente precisa saber"], naoVe: "Margem, fatura, metas da empresa e equipe.", acao: "Separar o que já está pago e avisar o cliente.", areas: ["operacao"] },
        { id: "atendimento", curto: "Atendimento", nome: "Atendimento", casa: "Operação · conversas", titulo: "Responde quem está esperando e resolve na primeira mensagem.", ve: ["Conversas e clientes", "Pedido do cliente e situação da entrega", "Respostas prontas e histórico"], naoVe: "Dinheiro, catálogo e equipe.", acao: "Responder a conversa mais antiga sem resposta.", areas: ["operacao"] }
      ]
    },
    parceiros: {
      nome: "Parceiros (agência e indicador)",
      papeis: [
        { id: "agencia-gestor", curto: "Agência · gestor", nome: "Agência · gestor", casa: "Agência · carteira", titulo: "Cuida da carteira, da entrega e do repasse dos clientes.", ve: ["Clientes da carteira", "Produção, contratos e prazos", "Comissão e repasse"], naoVe: "Financeiro da NextLevel e outros negócios fora da carteira.", acao: "Destravar a entrega atrasada de um cliente.", areas: [] },
        { id: "agencia-membro", curto: "Agência · membro", nome: "Agência · membro", casa: "Agência · tarefas", titulo: "Executa as tarefas dos clientes atribuídos.", ve: ["Clientes atribuídos e tarefas", "Histórico do que foi entregue"], naoVe: "Cobrança, contratos e a carteira inteira.", acao: "Concluir a tarefa do cliente atribuído.", areas: [] },
        { id: "parceiro", curto: "Parceiro · indicador", nome: "Parceiro · indicador", casa: "Parceiro · links", titulo: "Acompanha links, indicações e comissão.", ve: ["Links, indicações e comissão", "Saques e histórico"], naoVe: "Dados dos clientes indicados.", acao: "Ver a comissão disponível para saque.", areas: [] }
      ]
    },
    fornecedor: {
      nome: "Fornecedor",
      papeis: [
        { id: "fornecedor", curto: "Fornecedor", nome: "Fornecedor", casa: "Fornecedor · catálogo", titulo: "Cuida do catálogo, do estoque e da expedição.", ve: ["Catálogo, estoque e expedição", "Pedidos que envolvem seus produtos"], naoVe: "Dados do lojista além do necessário para entregar.", acao: "Expedir o pedido que está parado.", areas: [] }
      ]
    },
    cliente: {
      nome: "Cliente final",
      papeis: [
        { id: "cliente", curto: "Cliente", nome: "Cliente final", casa: "Portal do pedido · sem painel", titulo: "Acompanha o próprio pedido e a entrega.", ve: ["O próprio pedido, pagamento e entrega", "Histórico de compras"], naoVe: "Qualquer painel interno, catálogo de custo ou dado de outro cliente.", acao: "Acompanhar a entrega do pedido.", areas: [] }
      ]
    }
  };

  var grupos = Array.prototype.slice.call(document.querySelectorAll(".grupo[data-grupo]"));
  var lista = document.getElementById("papeis-lista");
  var card = document.getElementById("papel-card");
  var areas = Array.prototype.slice.call(document.querySelectorAll(".area-card[data-area]"));
  var grupoAtual = "internos";
  var papelAtual = "admin";

  function escapar(texto) {
    return String(texto).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function aplicarAreas(papel) {
    var visiveis = papel ? papel.areas : [];
    areas.forEach(function (area) {
      area.classList.toggle("ativo", visiveis.indexOf(area.getAttribute("data-area")) !== -1);
    });
  }

  function mostrarPapel(id) {
    var universo = UNIVERSOS[grupoAtual];
    var papel = universo.papeis.filter(function (p) { return p.id === id; })[0] || universo.papeis[0];
    papelAtual = papel.id;
    Array.prototype.slice.call(lista.querySelectorAll(".papel")).forEach(function (botao) {
      var ativo = botao.getAttribute("data-papel") === papel.id;
      botao.classList.toggle("ativo", ativo);
      botao.setAttribute("aria-pressed", ativo ? "true" : "false");
      botao.tabIndex = ativo ? 0 : -1;
    });
    card.innerHTML =
      '<div class="papel-topo"><span class="papel-selo">' + escapar(papel.nome) + '</span><span class="papel-casa">' + escapar(papel.casa) + "</span></div>" +
      "<h3>" + escapar(papel.titulo) + "</h3>" +
      '<ul class="area-lista">' + papel.ve.map(function (item) { return "<li>" + escapar(item) + "</li>"; }).join("") + "</ul>" +
      '<p class="papel-nao"><b>Não vê:</b> ' + escapar(papel.naoVe) + "</p>" +
      '<p class="papel-acao">Primeira ação: ' + escapar(papel.acao) + "</p>";
    card.setAttribute("aria-label", "Visão de " + papel.nome);
    aplicarAreas(papel);
  }

  function renderizarPapeis() {
    var universo = UNIVERSOS[grupoAtual];
    lista.textContent = "";
    universo.papeis.forEach(function (papel) {
      var botao = document.createElement("button");
      botao.type = "button";
      botao.className = "papel";
      botao.setAttribute("data-papel", papel.id);
      botao.setAttribute("aria-pressed", "false");
      botao.innerHTML = escapar(papel.curto) + " <small>" + escapar(papel.casa) + "</small>";
      botao.addEventListener("click", function () { mostrarPapel(papel.id); });
      botao.addEventListener("keydown", function (evento) {
        var indice = universo.papeis.indexOf(papel);
        var destino = null;
        if (evento.key === "ArrowDown" || evento.key === "ArrowRight") destino = (indice + 1) % universo.papeis.length;
        if (evento.key === "ArrowUp" || evento.key === "ArrowLeft") destino = (indice - 1 + universo.papeis.length) % universo.papeis.length;
        if (destino !== null) {
          evento.preventDefault();
          var proximo = universo.papeis[destino];
          mostrarPapel(proximo.id);
          lista.querySelector('[data-papel="' + proximo.id + '"]').focus();
        }
      });
      lista.appendChild(botao);
    });
    mostrarPapel(universo.papeis[0].id);
  }

  grupos.forEach(function (botao) {
    botao.addEventListener("click", function () {
      grupoAtual = botao.getAttribute("data-grupo");
      grupos.forEach(function (g) {
        var ativo = g === botao;
        g.classList.toggle("ativo", ativo);
        g.setAttribute("aria-pressed", ativo ? "true" : "false");
      });
      renderizarPapeis();
    });
  });

  grupos.forEach(function (botao, indice) {
    botao.addEventListener("keydown", function (evento) {
      var destino = null;
      if (evento.key === "ArrowRight" || evento.key === "ArrowDown") destino = (indice + 1) % grupos.length;
      if (evento.key === "ArrowLeft" || evento.key === "ArrowUp") destino = (indice - 1 + grupos.length) % grupos.length;
      if (destino !== null) {
        evento.preventDefault();
        grupos[destino].click();
        grupos[destino].focus();
      }
    });
  });

  renderizarPapeis();
})();
