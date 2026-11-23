"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { APARENCIA_PADRAO, BANNERS, CHAVE_APARENCIA, PALETAS, paletaPorId, precoBR, type Aparencia, type BannerConteudo } from "@/lib/themes/nextlevel";

const campo = "h-11 w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm outline-none focus:border-neutral-900";
const rotulo = "text-xs font-medium uppercase tracking-wide text-neutral-500";
const card = "rounded-2xl border border-neutral-200 bg-white p-4";

/** Escolha de arquivo do próprio computador: vira data URL e já aparece na prévia. */
function lerArquivo(arquivo: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const leitor = new FileReader();
    leitor.onload = () => resolve(String(leitor.result));
    leitor.onerror = () => reject(new Error("não foi possível ler o arquivo"));
    leitor.readAsDataURL(arquivo);
  });
}

export default function EditorAparenciaNextlevel() {
  const [a, setA] = useState<Aparencia>(APARENCIA_PADRAO);
  const [aba, setAba] = useState<"marca" | "banners" | "regras">("marca");
  const [tela, setTela] = useState<"celular" | "desktop">("celular");
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    const carregar = () => {
      try {
        const bruto = window.localStorage.getItem(CHAVE_APARENCIA);
        if (bruto) setA({ ...APARENCIA_PADRAO, ...JSON.parse(bruto) });
      } catch { /* começa no padrão */ }
    };
    carregar();
  }, []);

  const mudar = <K extends keyof Aparencia>(chave: K, valor: Aparencia[K]) => setA((atual) => ({ ...atual, [chave]: valor }));
  const mudarBanner = (id: string, campoBanner: keyof BannerConteudo, valor: string | number) =>
    setA((atual) => {
      const base = atual.banners[id] ?? APARENCIA_PADRAO.banners[id] ?? APARENCIA_PADRAO.banners.abertura!;
      const proximo = { ...base, [campoBanner]: valor } as BannerConteudo;
      return { ...atual, banners: { ...atual.banners, [id]: proximo } };
    });

  const salvar = () => {
    try {
      window.localStorage.setItem(CHAVE_APARENCIA, JSON.stringify(a));
      setAviso("Aparência aplicada na prévia e salva neste navegador.");
    } catch {
      setAviso("O navegador bloqueou o armazenamento — a prévia não guarda a mudança.");
    }
  };

  const restaurar = () => {
    window.localStorage.removeItem(CHAVE_APARENCIA);
    setA({ ...APARENCIA_PADRAO });
    setAviso("Voltou ao padrão de fábrica do tema.");
  };

  const paleta = paletaPorId(a.paletaId);
  const specAbertura = BANNERS[0]!;
  const abertura = a.banners.abertura ?? APARENCIA_PADRAO.banners.abertura!;
  const outros = useMemo(() => BANNERS.filter((b) => b.id !== "abertura" && a.banners[b.id]), [a]);

  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-neutral-500">Tema Nextlevel · editor de aparência</p>
            <h1 className="text-lg font-semibold">A cara da sua loja, sem programar</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={restaurar} className="h-11 rounded-lg border border-neutral-300 px-4 text-sm">Restaurar padrão</button>
            <button type="button" onClick={salvar} className="h-11 rounded-lg bg-neutral-900 px-5 text-sm font-medium text-white">Aplicar</button>
            <Link href="/lab/nextlevel" className="h-11 rounded-lg border border-neutral-300 px-4 text-sm leading-[2.75rem]">Ver a loja</Link>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div className="grid gap-4">
          <div className="flex flex-wrap gap-2">
            {([["marca", "Marca e cores"], ["banners", "Banners"], ["regras", "Regras da loja"]] as const).map(([id, nome]) => (
              <button key={id} type="button" onClick={() => setAba(id)} aria-pressed={aba === id}
                className={`h-10 rounded-full border px-4 text-sm ${aba === id ? "border-neutral-900 bg-neutral-900 text-white" : "border-neutral-300 bg-white"}`}>{nome}</button>
            ))}
          </div>

          {aviso ? <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{aviso}</p> : null}
          {aba === "marca" ? (
            <>
              <section className={card}>
                <h2 className="mb-3 text-sm font-semibold">Identidade</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="grid gap-1"><span className={rotulo}>Nome da loja</span>
                    <input className={campo} value={a.marca} onChange={(e) => mudar("marca", e.target.value)} /></label>
                  <label className="grid gap-1"><span className={rotulo}>Slogan</span>
                    <input className={campo} value={a.slogan} onChange={(e) => mudar("slogan", e.target.value)} /></label>
                  <label className="grid gap-1"><span className={rotulo}>Instagram</span>
                    <input className={campo} value={a.instagram} onChange={(e) => mudar("instagram", e.target.value)} /></label>
                  <label className="grid gap-1"><span className={rotulo}>WhatsApp (só números)</span>
                    <input className={campo} value={a.whatsapp} onChange={(e) => mudar("whatsapp", e.target.value.replace(/\D/g, ""))} /></label>
                </div>
              </section>

              <section className={card}>
                <h2 className="mb-3 text-sm font-semibold">Paleta</h2>
                <div className="grid gap-2 sm:grid-cols-2">
                  {PALETAS.map((p) => (
                    <button key={p.id} type="button" onClick={() => { mudar("paletaId", p.id); mudar("destaque", p.destaque); mudar("ink", p.ink); }}
                      aria-pressed={a.paletaId === p.id}
                      className={`flex items-center gap-3 rounded-xl border p-3 text-left text-sm ${a.paletaId === p.id ? "border-neutral-900 ring-1 ring-neutral-900" : "border-neutral-200"}`}>
                      <span className="flex gap-1">
                        <span className="h-6 w-6 rounded-full" style={{ background: p.destaque }} />
                        <span className="h-6 w-6 rounded-full" style={{ background: p.ink }} />
                        <span className="h-6 w-6 rounded-full" style={{ background: p.creme }} />
                      </span>
                      {p.nome}
                    </button>
                  ))}
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <label className="grid gap-1"><span className={rotulo}>Cor de destaque</span>
                    <span className="flex items-center gap-2">
                      <input type="color" value={a.destaque} onChange={(e) => mudar("destaque", e.target.value)} className="h-11 w-14 rounded border border-neutral-300" aria-label="Cor de destaque" />
                      <input className={campo} value={a.destaque} onChange={(e) => mudar("destaque", e.target.value)} aria-label="Código da cor de destaque" />
                    </span></label>
                  <label className="grid gap-1"><span className={rotulo}>Cor do texto</span>
                    <span className="flex items-center gap-2">
                      <input type="color" value={a.ink} onChange={(e) => mudar("ink", e.target.value)} className="h-11 w-14 rounded border border-neutral-300" aria-label="Cor do texto" />
                      <input className={campo} value={a.ink} onChange={(e) => mudar("ink", e.target.value)} aria-label="Código da cor do texto" />
                    </span></label>
                </div>
                <p className="mt-2 text-xs text-neutral-500">Paleta atual: {paleta.nome}. O tema aplica em botões, preços, ícones e links.</p>
              </section>
            </>
          ) : null}

          {aba === "regras" ? (
            <section className={card}>
              <h2 className="mb-3 text-sm font-semibold">Regras que o tema mostra ao cliente</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="grid gap-1"><span className={rotulo}>Frete grátis a partir de (R$)</span>
                  <input className={campo} inputMode="decimal" value={(a.freteGratisCents / 100).toFixed(2)}
                    onChange={(e) => mudar("freteGratisCents", Math.round(Number(e.target.value.replace(",", ".")) * 100) || 0)} /></label>
                <label className="grid gap-1"><span className={rotulo}>Parcelas no cartão</span>
                  <input className={campo} inputMode="numeric" value={a.parcelas} onChange={(e) => mudar("parcelas", Number(e.target.value.replace(/\D/g, "")) || 1)} /></label>
                <label className="grid gap-1"><span className={rotulo}>Desconto no PIX (%)</span>
                  <input className={campo} inputMode="numeric" value={a.pixOffPercent} onChange={(e) => mudar("pixOffPercent", Number(e.target.value.replace(/\D/g, "")) || 0)} /></label>
                <label className="grid gap-1"><span className={rotulo}>Cidade | Estado</span>
                  <input className={campo} value={a.cidade} onChange={(e) => mudar("cidade", e.target.value)} /></label>
                <label className="grid gap-1"><span className={rotulo}>Horário de atendimento</span>
                  <input className={campo} value={a.horario} onChange={(e) => mudar("horario", e.target.value)} /></label>
                <label className="grid gap-1"><span className={rotulo}>E-mail de contato</span>
                  <input className={campo} value={a.emailContato} onChange={(e) => mudar("emailContato", e.target.value)} /></label>
              </div>
              <p className="mt-3 text-sm text-neutral-600">A faixa de confiança da home mostra: frete acima de {precoBR(a.freteGratisCents)}, até {a.parcelas}x e {a.pixOffPercent}% off no PIX.</p>
            </section>
          ) : null}

          {aba === "banners" ? (
            <>
              <section className={card}>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-semibold">Banner de abertura</h2>
                  <span className="text-xs text-neutral-500">{specAbertura.desktop} no PC · {specAbertura.mobile} no celular · {specAbertura.peso}</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="grid gap-1"><span className={rotulo}>Imagem do PC (URL)</span>
                    <input className={campo} value={abertura.desktop} onChange={(e) => mudarBanner("abertura", "desktop", e.target.value)} /></label>
                  <label className="grid gap-1"><span className={rotulo}>Imagem do celular (URL)</span>
                    <input className={campo} value={abertura.mobile} onChange={(e) => mudarBanner("abertura", "mobile", e.target.value)} /></label>
                  <label className="grid gap-1 sm:col-span-2"><span className={rotulo}>Enviar do computador (vale para PC e celular)</span>
                    <input type="file" accept="image/*" className="text-sm"
                      onChange={async (e) => {
                        const f = e.target.files?.[0]; if (!f) return;
                        const url = await lerArquivo(f);
                        mudarBanner("abertura", "desktop", url); mudarBanner("abertura", "mobile", url);
                        setAviso(`Imagem carregada (${Math.round(f.size / 1024)} KB). Recomendado: ${specAbertura.desktop} no PC e ${specAbertura.mobile} no celular.`);
                      }} /></label>
                  <label className="grid gap-1"><span className={rotulo}>Descrição da imagem</span>
                    <input className={campo} value={abertura.alt} onChange={(e) => mudarBanner("abertura", "alt", e.target.value)} /></label>
                  <label className="grid gap-1"><span className={rotulo}>Link do botão</span>
                    <input className={campo} value={abertura.link ?? ""} onChange={(e) => mudarBanner("abertura", "link", e.target.value)} /></label>
                  <label className="grid gap-1"><span className={rotulo}>Sobretítulo</span>
                    <input className={campo} value={abertura.sobretitulo ?? ""} onChange={(e) => mudarBanner("abertura", "sobretitulo", e.target.value)} /></label>
                  <label className="grid gap-1"><span className={rotulo}>Título</span>
                    <input className={campo} value={abertura.titulo ?? ""} onChange={(e) => mudarBanner("abertura", "titulo", e.target.value)} /></label>
                  <label className="grid gap-1"><span className={rotulo}>Subtítulo</span>
                    <input className={campo} value={abertura.sub ?? ""} onChange={(e) => mudarBanner("abertura", "sub", e.target.value)} /></label>
                  <label className="grid gap-1"><span className={rotulo}>Texto do botão</span>
                    <input className={campo} value={abertura.botao ?? ""} onChange={(e) => mudarBanner("abertura", "botao", e.target.value)} /></label>
                  <label className="grid gap-1"><span className={rotulo}>Foco horizontal ({abertura.focoX}%)</span>
                    <input type="range" min={0} max={100} value={abertura.focoX} onChange={(e) => mudarBanner("abertura", "focoX", Number(e.target.value))} /></label>
                  <label className="grid gap-1"><span className={rotulo}>Foco vertical ({abertura.focoY}%)</span>
                    <input type="range" min={0} max={100} value={abertura.focoY} onChange={(e) => mudarBanner("abertura", "focoY", Number(e.target.value))} /></label>
                </div>
              </section>

              <section className={card}>
                <h2 className="mb-3 text-sm font-semibold">Outros banners</h2>
                <div className="grid gap-4">
                  {outros.map((b) => (
                    <div key={b.id} className="grid gap-2 rounded-xl border border-neutral-200 p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-medium">{b.nome}</p>
                        <span className="text-xs text-neutral-500">{b.desktop} · {b.mobile} · {b.peso}</span>
                      </div>
                      <p className="text-xs text-neutral-500">{b.onde}</p>
                      <div className="flex flex-wrap items-center gap-2">
                        <input className={campo} style={{ maxWidth: 320 }} value={a.banners[b.id]!.desktop} onChange={(e) => mudarBanner(b.id, "desktop", e.target.value)} aria-label={`Imagem de ${b.nome}`} />
                        <input type="file" accept="image/*" className="text-xs" aria-label={`Enviar imagem de ${b.nome}`}
                          onChange={async (e) => {
                            const f = e.target.files?.[0]; if (!f) return;
                            const url = await lerArquivo(f);
                            mudarBanner(b.id, "desktop", url); mudarBanner(b.id, "mobile", url);
                            setAviso(`${b.nome}: imagem carregada (${Math.round(f.size / 1024)} KB).`);
                          }} />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </>
          ) : null}
        </div>

        <aside className="lg:sticky lg:top-4 lg:h-fit">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs uppercase tracking-widest text-neutral-500">Prévia ao vivo</p>
            <div className="flex gap-1">
              <button type="button" onClick={() => setTela("celular")} aria-pressed={tela === "celular"} className={`h-9 rounded-lg border px-3 text-xs ${tela === "celular" ? "border-neutral-900 bg-neutral-900 text-white" : "border-neutral-300"}`}>Celular</button>
              <button type="button" onClick={() => setTela("desktop")} aria-pressed={tela === "desktop"} className={`h-9 rounded-lg border px-3 text-xs ${tela === "desktop" ? "border-neutral-900 bg-neutral-900 text-white" : "border-neutral-300"}`}>PC</button>
            </div>
          </div>
          <div className={`mx-auto overflow-hidden rounded-2xl border-4 border-neutral-900 bg-white ${tela === "celular" ? "h-[720px] w-[344px]" : "h-[480px] w-full"}`}>
            <iframe key={`${tela}-${a.paletaId}`} src="/lab/nextlevel" title="Prévia do tema" className="h-full w-full" style={{ width: tela === "celular" ? 430 : "100%" }} />
          </div>
          <p className="mt-2 text-xs text-neutral-500">Clique em <b>Aplicar</b> e a prévia atualiza na hora. O site publicado só muda quando você publicar.</p>
        </aside>
      </div>
    </div>
  );
}

