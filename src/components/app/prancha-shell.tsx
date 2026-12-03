"use client";

import * as React from "react";

export interface PranchaShellItem {
  href: string;
  label: string;
  icone: React.ReactNode;
  atalho?: number;
  contador?: string;
  acao?: string;
}

export interface PranchaShellProps {
  /** Nome da loja/agência mostrado na lateral e topo. */
  nome?: string;
  /** Plano/modalidade mostrado sob o nome na lateral. */
  plano?: string;
  /** Título da janela (ex.: "NextLevel Commerce — Painel do Lojista"). */
  appNome?: string;
  /** Sessão do usuário (nome, papel). */
  usuario?: { nome: string; papel: string };
  /** Itens de navegação do menu lateral. */
  navItens?: PranchaShellItem[];
  /** Conteúdo da página (filho). */
  children: React.ReactNode;
  /** Se verdadeiro, exibe o botão do Maurício (agente de IA). */
  agenteIA?: boolean;
  /** Notificações para a central de avisos. */
  notificacoes?: { titulo: string; texto: string; tipo: "ok" | "warn" | "info" }[];
}

/**
 * PranchaShell — casca visual fiel ao template "Prancha" (localhost:8787/prancha).
 * Reproduz: janela nativa, barra de título, lateral com marca/menu, topo com busca/IA/tema,
 * conteúdo com painéis abas, KPIs, cartões, status, gaveta (pedido/notificações/IA) e
 * paleta de comandos (Ctrl+K). Tema escuro por índigo, com suporte a claro.
 */
export function PranchaShell({
  nome = "Minha loja",
  plano = "Plano Crescer",
  appNome = "NextLevel Commerce — Painel do Lojista",
  usuario = { nome: "Ana Ribeiro", papel: "Dona da loja" },
  navItens = [],
  children,
  agenteIA = false,
  notificacoes = [],
}: PranchaShellProps) {
  const [tema, setTema] = React.useState<"escuro" | "claro">("escuro");
  const [acento, setAcento] = React.useState<"indigo" | "ciano" | "esmeralda" | "violeta">("indigo");
  const [densidade, setDensidade] = React.useState<"conforto" | "compacto">("conforto");
  const [painelAtual, setPainelAtual] = React.useState<string>("hoje");
  const [paletaAberta, setPaletaAberta] = React.useState(false);
  const [gavetaAberta, setGavetaAberta] = React.useState(false);
  const [gavetaOlho, setGavetaOlho] = React.useState("Pedido");
  const [gavetaTitulo, setGavetaTitulo] = React.useState("Detalhes");
  const [gavetaCorpo, setGavetaCorpo] = React.useState<React.ReactNode>(null);
  const [toasts, setToasts] = React.useState<{ id: number; titulo: string; texto: string; tipo: string }[]>([]);
  const [focoRodando, setFocoRodando] = React.useState(false);
  const [focoTempo, setFocoTempo] = React.useState("25:00");
  const [focoSessao, setFocoSessao] = React.useState(1);
  const [notifNaoLidas, setNotifNaoLidas] = React.useState(notificacoes.length);

  const TOTAL = 25 * 60;
  const restanteRef = React.useRef(TOTAL);

  // Toasts
  const adicionarToast = (titulo: string, texto: string, tipo = "info") => {
    const id = Date.now();
    setToasts((ts) => [{ id, titulo, texto, tipo }, ...ts].slice(0, 3));
    setTimeout(() => {
      setToasts((ts) => ts.filter((t) => t.id !== id));
    }, 4800);
  };

  // Tema
  React.useEffect(() => {
    const raiz = document.documentElement;
    raiz.setAttribute("data-tema", tema);
    try { localStorage.setItem("nl-painel-tema", tema); } catch { /* modo privado */ }
  }, [tema]);

  React.useEffect(() => {
    const raiz = document.documentElement;
    raiz.setAttribute("data-acento", acento);
    try { localStorage.setItem("nl-painel-cor", acento); } catch { /* modo privado */ }
  }, [acento]);

  React.useEffect(() => {
    const raiz = document.documentElement;
    raiz.setAttribute("data-densidade", densidade);
    try { localStorage.setItem("nl-painel-densidade", densidade); } catch { /* modo privado */ }
  }, [densidade]);

  const alternarTema = () => setTema((t) => (t === "escuro" ? "claro" : "escuro"));
  const aplicarAcento = (c: string) => setAcento(c as "indigo" | "ciano" | "esmeralda" | "violeta");
  const aplicarDensidade = (d: string) => setDensidade(d as "conforto" | "compacto");

  const [focoOffset, setFocoOffset] = React.useState(0);

  const dois = (n: number) => (n < 10 ? `0${n}` : String(n));

  const renderTimer = () => {
    const h = Math.floor(restanteRef.current / 60);
    const m = restanteRef.current % 60;
    setFocoTempo(`${dois(h)}:${dois(m)}`);
    setFocoSessao(Math.max(1, Math.min(4, focoSessao)));
    setFocoOffset(100 - (restanteRef.current / TOTAL) * 100);
  };

  const alternarFoco = () => {
    setFocoRodando((r) => {
      const novo = !r;
      adicionarToast(novo ? "Foco iniciado" : "Foco pausado", novo ? "25 minutos sem interrupção." : "Você pode retomar de onde parou.", "foco");
      return novo;
    });
  };

  const zerarFoco = () => {
    setFocoRodando(false);
    restanteRef.current = TOTAL;
    renderTimer();
    adicionarToast("Foco zerado", "O cronômetro voltou para 25 minutos.", "foco");
  };

  // Timer de foco
  React.useEffect(() => {
    const id = setInterval(() => {
      if (!focoRodando) return;
      if (restanteRef.current <= 0) {
        setFocoRodando(false);
        setFocoSessao((s) => (s >= 4 ? 1 : s + 1));
        restanteRef.current = TOTAL;
        setFocoTempo("25:00");
        adicionarToast("Sessão concluída", "Levante, beba água e volte para a próxima.", "foco");
        return;
      }
      restanteRef.current -= 1;
      const h = Math.floor(restanteRef.current / 60);
      const m = restanteRef.current % 60;
      setFocoTempo(`${dois(h)}:${dois(m)}`);
    }, 1000);
    return () => clearInterval(id);
  }, [focoRodando]);

  const abrirPaleta = () => setPaletaAberta(true);
  const fecharPaleta = () => setPaletaAberta(false);

  const abrirGavetaNotificacoes = () => {
    setGavetaOlho("Central de avisos");
    setGavetaTitulo(`${notificacoes.length} notificações`);
    setGavetaCorpo(
      <>
        <div className="gaveta-bloco">
          {notificacoes.map((n, i) => (
            <div key={i} className="notif-item">
              <span className={`notif-icone feed-icone ${n.tipo}`}>{n.tipo === "ok" ? "✓" : n.tipo === "warn" ? "!" : "◔"}</span>
              <div className="notif-texto"><b>{n.titulo}</b><span>{n.texto}</span></div>
            </div>
          ))}
        </div>
        <div className="gaveta-acoes">
          <button className="botao botao-principal" onClick={() => { setNotifNaoLidas(0); setGavetaAberta(false); adicionarToast("Tudo lido", "A central fica limpa até o próximo aviso.", "sino"); }}>
            Marcar como lidas
          </button>
        </div>
      </>
    );
    setGavetaAberta(true);
  };

  const responderIA = (chave: string) => {
    const respostas: Record<string, string> = {
      dia: "Hoje você vendeu R$ 1.240,00 em 12 pedidos. Dois pedidos estão pagos e prontos para separar; um Pix aguarda confirmação. A margem do mês está em 38%, dois pontos abaixo da meta.\n\nPróxima ação sugerida: confirmar o Pix do #1039 e separar os pedidos #1041 e #1042 antes das 12h.",
      travado: "Juliana está em reunião há 22 minutos e o pedido #1040 vence hoje. O estoque da jaqueta de couro está baixo no tamanho M.\n\nSugiro cobrar o Pix do #1040 e repor o tamanho M antes das 16h, para não perder a campanha de fim de semana.",
      vendeu: "A camiseta verde-musgo lidera a semana, com 18 unidades. O poncho de tricô vem depois, com 12. A jaqueta de couro tem a maior margem por peça, mas o estoque está curto.\n\nSugiro destacar a camiseta na vitrine e repor a jaqueta antes de aumentar o anúncio.",
    };
    setGavetaCorpo(
      <>
        <p className="sub">Posso resumir o dia, apontar o que travou e sugerir a próxima ação. Escolha uma pergunta.</p>
        <div className="ia-sugestoes">
          <button className="ia-sugestao" onClick={() => responderIA("dia")}>Resuma meu dia</button>
          <button className="ia-sugestao" onClick={() => responderIA("travado")}>Quem está travado?</button>
          <button className="ia-sugestao" onClick={() => responderIA("vendeu")}>O que mais vendeu?</button>
        </div>
        <div className="ia-resposta" aria-live="polite">{respostas[chave]}</div>
      </>
    );
  };

  const abrirGavetaIA = () => {
    setGavetaOlho("Assistente NextLevel");
    setGavetaTitulo("Pergunte sobre a sua loja");
    setGavetaCorpo(
      <>
        <p className="sub">Posso resumir o dia, apontar o que travou e sugerir a próxima ação. Escolha uma pergunta.</p>
        <div className="ia-sugestoes">
          <button className="ia-sugestao" onClick={() => responderIA("dia")}>Resuma meu dia</button>
          <button className="ia-sugestao" onClick={() => responderIA("travado")}>Quem está travado?</button>
          <button className="ia-sugestao" onClick={() => responderIA("vendeu")}>O que mais vendeu?</button>
        </div>
        <div className="ia-resposta" aria-live="polite">A resposta aparece aqui, com os números da sua loja.</div>
      </>
    );
    setGavetaAberta(true);
  };

  // Navegação por painel (abas do prancha)
  const navegar = (nome: string) => {
    setPainelAtual(nome);
    adicionarToast("Tela " + nome, "Carregada.", "acao");
  };

  // Paleta de comandos (Ctrl+K) e atalhos de teclado
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletaAberta((p) => !p);
        return;
      }
      if (paletaAberta) return;
      const tecla = e.key.toLowerCase();
      if (tecla === "1") navegar("hoje");
      else if (tecla === "2") navegar("pedidos");
      else if (tecla === "3") navegar("dinheiro");
      else if (tecla === "4") navegar("equipe");
      else if (tecla === "f") alternarFoco();
      else if (tecla === "t") alternarTema();
      else if (tecla === "i") abrirGavetaIA();
      else if (e.key === "?") adicionarToast("Atalhos", "Ctrl+K comandos · 1–4 telas · F foco · T tema · I IA · ? atalhos", "atalhos");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paletaAberta, abrirGavetaIA, alternarFoco, navegar, adicionarToast]);

  const sigla = (texto: string) => texto.split(/\s+/).map((p) => p.replace(/[^\p{L}\p{N}]/gu, "")).filter(Boolean).slice(0, 2).map((p) => p[0]!.toUpperCase()).join("") || "L";

  // Itens padrão do menu se nada fornecido
  const itensMenu: PranchaShellItem[] = navItens.length ? navItens : [
    { href: "#hoje", label: "Hoje", icone: <span className="mi">◧</span>, atalho: 1 },
    { href: "#pedidos", label: "Pedidos", icone: <span className="mi">▤</span>, contador: "12" },
    { href: "#dinheiro", label: "Dinheiro", icone: <span className="mi">◈</span> },
    { href: "#equipe", label: "Equipe", icone: <span className="mi">◉</span>, atalho: 4 },
    { href: "#catalogo", label: "Catálogo", icone: <span className="mi">▦</span>, acao: "catalogo" },
    { href: "#loja", label: "Loja", icone: <span className="mi">◫</span>, acao: "loja" },
    { href: "#config", label: "Configurações", icone: <span className="mi">⚙</span>, acao: "config" },
  ];

  return (
    <div className="prancha-shell">
      <a className="pular" href="#conteudo-prancha">Ir para o conteúdo</a>

      <div className="barra-progresso" id="progresso-prancha" aria-hidden="true"><span /></div>

      <div className="ambiente" aria-hidden="true" />

      <div className="area">
        <div className="janela" id="janela-prancha">
          <div className="titulo-janela">
            <div className="tj-esq">
              <span className="app-icone" aria-hidden="true">N</span>
              <span className="app-nome">{appNome}</span>
              <span className="app-demo">prévia</span>
            </div>
            <div className="tj-dir">
              <button className="tj-botao" type="button" data-controle="minimizar" aria-label="Minimizar janela">–</button>
              <button className="tj-botao" type="button" data-controle="maximizar" aria-label="Maximizar janela">▢</button>
              <button className="tj-botao tj-fechar" type="button" data-controle="fechar" aria-label="Fechar janela">✕</button>
            </div>
          </div>

          <div className="app">
            <aside className="lateral" aria-label="Navegação principal">
              <div className="lateral-marca">
                <span className="lateral-bol" aria-hidden="true">{sigla(nome)}</span>
                <div className="lateral-loja"><span className="nm">{nome}</span><span className="pl">{plano}</span></div>
              </div>
              <nav className="menu-lista">
                {itensMenu.map((item) => {
                  const ativo = painelAtual === (item.href.replace("#", "") || item.label.toLowerCase());
                  return (
                    <button
                      key={item.href}
                      className={`menu ${ativo ? "ativo" : ""}`}
                      type="button"
                      data-painel={item.href.replace("#", "")}
                      onClick={() => (item.acao ? null : navegar(item.href.replace("#", "")))}
                    >
                      {item.icone}
                      <span>{item.label}</span>
                      {item.atalho !== undefined && <span className="atalho">{item.atalho}</span>}
                      {item.contador && <span className="contador">{item.contador}</span>}
                    </button>
                  );
                })}
                <div className="lateral-pe">
                  <button className="menu" type="button" data-acao="config" onClick={() => navegar("config")}>
                    <span className="mi" aria-hidden="true">⚙</span>Configurações
                  </button>
                  <div className="pulso"><span className="ponto-vivo"></span>Sistema operando</div>
                </div>
              </nav>
            </aside>

            <div className="principal">
              <header className="topo">
                <div className="topo-loja">
                  <span className="loja-nome">{nome}</span>
                  <span className="selo-vivo"><span className="ponto-vivo"></span>Ao vivo</span>
                </div>

                <button className="busca" type="button" id="abrir-paleta-prancha" aria-haspopup="dialog" onClick={abrirPaleta}>
                  <span className="busca-icone" aria-hidden="true">⌕</span>
                  <span className="busca-texto">Buscar ou executar…</span>
                  <kbd>Ctrl</kbd><kbd>K</kbd>
                </button>

                <div className="topo-dir">
                  {agenteIA && (
                    <button className="ia" type="button" id="abrir-ia-prancha" aria-label="Perguntar à IA" onClick={abrirGavetaIA}>
                      <span className="ia-brilho" aria-hidden="true">✦</span><span className="ia-texto">Perguntar à IA</span>
                    </button>
                  )}
                  <details className="aparencia" id="aparencia-prancha">
                    <summary className="icone aparencia-botao" aria-label="Aparência, cor de destaque e densidade"><span aria-hidden="true">Aa</span></summary>
                    <div className="aparencia-pop">
                      <p className="aparencia-rot">Cor de destaque</p>
                      <div className="cores" role="group" aria-label="Cor de destaque">
                        <button className={`cor-opcao cor-indigo ${acento === "indigo" ? "ativa" : ""}`} type="button" data-cor="indigo" aria-label="Índigo" aria-pressed={acento === "indigo"} onClick={() => aplicarAcento("indigo")} />
                        <button className={`cor-opcao cor-ciano ${acento === "ciano" ? "ativa" : ""}`} type="button" data-cor="ciano" aria-label="Ciano" aria-pressed={acento === "ciano"} onClick={() => aplicarAcento("ciano")} />
                        <button className={`cor-opcao cor-esmeralda ${acento === "esmeralda" ? "ativa" : ""}`} type="button" data-cor="esmeralda" aria-label="Esmeralda" aria-pressed={acento === "esmeralda"} onClick={() => aplicarAcento("esmeralda")} />
                        <button className={`cor-opcao cor-violeta ${acento === "violeta" ? "ativa" : ""}`} type="button" data-cor="violeta" aria-label="Violeta" aria-pressed={acento === "violeta"} onClick={() => aplicarAcento("violeta")} />
                      </div>
                      <p className="aparencia-rot">Densidade</p>
                      <div className="densidades" role="group" aria-label="Densidade">
                        <button className={`dens ${densidade === "conforto" ? "ativa" : ""}`} type="button" data-densidade="conforto" aria-pressed={densidade === "conforto"} onClick={() => aplicarDensidade("conforto")}>Conforto</button>
                        <button className={`dens ${densidade === "compacto" ? "ativa" : ""}`} type="button" data-densidade="compacto" aria-pressed={densidade === "compacto"} onClick={() => aplicarDensidade("compacto")}>Compacto</button>
                      </div>
                      <p className="aparencia-nota">A cor vale para botões, foco, gráficos e destaques.</p>
                    </div>
                  </details>
                  <div className="timer" role="group" aria-label="Timer de produtividade">
                    <svg className="timer-anel" viewBox="0 0 36 36" aria-hidden="true">
                      <circle className="timer-trilha" cx="18" cy="18" r="15.9155" pathLength="100" />
                      <circle className="timer-valor" id="timer-anel-prancha" cx="18" cy="18" r="15.9155" pathLength="100" strokeDasharray="100" strokeDashoffset={focoOffset} />
                    </svg>
                    <div className="timer-texto">
                      <span className="timer-rot">Foco · sessão <span id="timer-sessao-prancha">{focoSessao}</span>/4</span>
                      <span className="timer-hora" id="timer-hora-prancha">{focoTempo}</span>
                    </div>
                    <div className="timer-acoes">
                      <button className="timer-botao" type="button" id="timer-iniciar-prancha" aria-label={focoRodando ? "Pausar foco" : "Iniciar foco"} onClick={alternarFoco}>{focoRodando ? "❚❚" : "▶"}</button>
                      <button className="timer-botao" type="button" id="timer-zerar-prancha" aria-label="Zerar foco" onClick={zerarFoco}>↺</button>
                    </div>
                  </div>
                  <button className="icone" type="button" id="tema-prancha" aria-label="Alternar tema claro e escuro" aria-pressed={tema === "claro"} onClick={alternarTema}><span aria-hidden="true">◐</span></button>
                  <button className="icone icone-sino" type="button" id="sino-prancha" aria-label={`Notificações, ${notifNaoLidas} não lidas`} onClick={abrirGavetaNotificacoes}><span aria-hidden="true">◔</span>{notifNaoLidas > 0 && <span className="badge">{notifNaoLidas}</span>}</button>
                  <button className="avatar" type="button" id="avatar-prancha" aria-label={`${sigla(usuario.nome)} — Conta de ${usuario.nome}`}>{sigla(usuario.nome)}</button>
                </div>
              </header>

              <main className="conteudo" id="conteudo-prancha">
                <div className="esqueleto" id="esqueleto-prancha" hidden aria-hidden="true">
                  <div className="esq-linha"><span className="esq esq-titulo" /><span className="esq esq-sub" /></div>
                  <div className="esq-kpis"><span className="esq" /><span className="esq" /><span className="esq" /><span className="esq" /></div>
                  <div className="esq-grade"><span className="esq esq-alto" /><span className="esq esq-alto" /></div>
                </div>

                {React.Children.map(children, (child) => child)}
              </main>

              <footer className="status" aria-label="Status do sistema">
                <div className="status-esq"><span className="status-pronto">Pronto</span><span className="status-sep">·</span><span>Dados de exemplo</span></div>
                <div className="status-dir">
                  <span className="status-item"><span className="ponto-vivo"></span>online</span>
                  <span className="status-item">v1.4.0</span>
                  <span className="status-item">prancha</span>
                </div>
              </footer>
            </div>
          </div>

          <nav className="abas-mobile" aria-label="Navegação rápida">
            {["hoje", "pedidos", "dinheiro", "equipe"].map((p) => (
              <button key={p} className={`aba ${painelAtual === p ? "ativo" : ""}`} type="button" data-painel={p} onClick={() => navegar(p)}>
                <span aria-hidden="true">{p === "hoje" ? "◧" : p === "pedidos" ? "▤" : p === "dinheiro" ? "◈" : "◉"}</span>{p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <dialog className="gaveta" id="gaveta-prancha" aria-label="Detalhes" open={gavetaAberta} onClose={() => setGavetaAberta(false)}>
        <div className="gaveta-topo">
          <div className="gaveta-titulos"><p className="gaveta-olho" id="gaveta-olho-prancha">{gavetaOlho}</p><h2 id="gaveta-titulo-prancha">{gavetaTitulo}</h2></div>
          <button className="icone" type="button" id="gaveta-fechar-prancha" aria-label="Fechar detalhes" onClick={() => setGavetaAberta(false)}>✕</button>
        </div>
        <div className="gaveta-corpo" id="gaveta-corpo-prancha">{gavetaCorpo}</div>
      </dialog>

      <div className="toasts" id="toasts-prancha" aria-live="polite" aria-relevant="additions">
        {toasts.map((t) => (
          <div key={t.id} className="toast" role="status">
            <span className="toast-icone" aria-hidden="true">{t.tipo === "tema" ? "◐" : t.tipo === "erro" ? "!" : "✓"}</span>
            <div className="toast-texto"><b>{t.titulo}</b><span>{t.texto}</span></div>
            <button className="toast-fechar" type="button" aria-label="Fechar aviso" onClick={() => setToasts((ts) => ts.filter((x) => x.id !== t.id))}>✕</button>
          </div>
        ))}
      </div>

      <p className="sr-only" id="anuncio-prancha" role="status" aria-live="polite" />

      <dialog className="paleta" id="paleta-prancha" aria-label="Comandos rápidos" open={paletaAberta} onClose={fecharPaleta}>
        <div className="paleta-topo">
          <span className="paleta-icone" aria-hidden="true">⌕</span>
          <input id="paleta-busca-prancha" type="text" placeholder="Buscar tela, ação ou pessoa…" aria-label="Buscar comando" autoComplete="off" />
          <kbd>esc</kbd>
        </div>
        <div className="paleta-lista" id="paleta-lista-prancha">
          <button className="paleta-item" type="button" data-comando="hoje" onClick={() => { navegar("hoje"); fecharPaleta(); }}><span>Tela · Hoje</span><kbd>1</kbd></button>
          <button className="paleta-item" type="button" data-comando="pedidos" onClick={() => { navegar("pedidos"); fecharPaleta(); }}><span>Tela · Pedidos</span><kbd>2</kbd></button>
          <button className="paleta-item" type="button" data-comando="dinheiro" onClick={() => { navegar("dinheiro"); fecharPaleta(); }}><span>Tela · Dinheiro</span><kbd>3</kbd></button>
          <button className="paleta-item" type="button" data-comando="equipe" onClick={() => { navegar("equipe"); fecharPaleta(); }}><span>Tela · Equipe</span><kbd>4</kbd></button>
          <button className="paleta-item" type="button" data-comando="foco" onClick={alternarFoco}><span>Iniciar ou pausar o foco</span><kbd>F</kbd></button>
          <button className="paleta-item" type="button" data-comando="tema" onClick={alternarTema}><span>Alternar tema claro e escuro</span><kbd>T</kbd></button>
          {agenteIA && <button className="paleta-item" type="button" data-comando="ia" onClick={abrirGavetaIA}><span>Perguntar à IA</span><kbd>I</kbd></button>}
          <button className="paleta-item" type="button" data-comando="aparencia" onClick={() => { const d = document.getElementById("aparencia-prancha"); if (d) { (d as HTMLDetailsElement).open = true; } fecharPaleta(); }}><span>Aparência e cor de destaque</span></button>
          <button className="paleta-item" type="button" data-comando="densidade" onClick={() => setDensidade(densidade === "conforto" ? "compacto" : "conforto")}><span>Alternar densidade</span></button>
          <button className="paleta-item" type="button" data-comando="atalhos" onClick={() => { adicionarToast("Atalhos", "Ctrl+K comandos · 1–4 telas · F foco · T tema · I IA · ? atalhos", "atalhos"); fecharPaleta(); }}><span>Ver atalhos</span><kbd>?</kbd></button>
        </div>
        <div className="paleta-pe">Pré-carregado: Hoje · Pedidos · Dinheiro · Equipe · latência <span id="latencia-paleta-prancha">38</span> ms</div>
      </dialog>
    </div>
  );
}
