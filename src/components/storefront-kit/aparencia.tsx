"use client";

import { createContext, useContext, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { APARENCIA_PADRAO, CHAVE_APARENCIA, paletaPorId, type Aparencia } from "@/lib/themes/nextlevel";

type Contexto = {
  aparencia: Aparencia;
  salvar: (a: Aparencia) => void;
  restaurar: () => void;
  alterado: boolean;
};

const Ctx = createContext<Contexto | null>(null);

export function useAparencia() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAparencia precisa estar dentro de <AparenciaProvider>");
  return v;
}

/**
 * Aplica a marca do cliente no tema inteiro por variáveis CSS.
 * Lê o que o editor salvou; escuta `storage` para a prévia em iframe atualizar na hora.
 */
export function AparenciaProvider({ children, inicial = APARENCIA_PADRAO }: { children: ReactNode; inicial?: Aparencia }) {
  const [aparencia, setAparencia] = useState<Aparencia>(inicial);
  const [salvo, setSalvo] = useState<string>(JSON.stringify(inicial));

  useEffect(() => {
    const ler = () => {
      try {
        const bruto = window.localStorage.getItem(CHAVE_APARENCIA);
        if (!bruto) return;
        const guardado = JSON.parse(bruto) as Partial<Aparencia>;
        setAparencia({
          ...inicial,
          ...guardado,
          banners: { ...inicial.banners, ...(guardado.banners ?? {}) },
          slides: Array.isArray(guardado.slides) && guardado.slides.length ? guardado.slides : inicial.slides,
        });
        setSalvo(bruto);
      } catch {
        /* prévia nunca quebra a loja: em caso de dado inválido, fica o padrão */
      }
    };
    ler();
    const aoMudar = (e: StorageEvent) => { if (e.key === CHAVE_APARENCIA) ler(); };
    window.addEventListener("storage", aoMudar);
    return () => window.removeEventListener("storage", aoMudar);
  }, [inicial]);

  const salvar = (a: Aparencia) => {
    setAparencia(a);
    const bruto = JSON.stringify(a);
    setSalvo(bruto);
    try { window.localStorage.setItem(CHAVE_APARENCIA, bruto); } catch { /* modo privado: só a sessão atual */ }
  };

  const restaurar = () => {
    setAparencia(inicial);
    setSalvo(JSON.stringify(inicial));
    try { window.localStorage.removeItem(CHAVE_APARENCIA); } catch { /* nada a limpar */ }
  };

  const paleta = paletaPorId(aparencia.paletaId);
  const valor = useMemo<Contexto>(
    () => ({ aparencia, salvar, restaurar, alterado: salvo !== JSON.stringify(inicial) }),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- salvar/restaurar são estáveis por construção
    [aparencia, salvo, inicial],
  );

  const estilo = {
    "--nl-gold": aparencia.destaque,
    "--nl-gold-dark": paleta.destaqueEscuro,
    "--nl-ink": aparencia.ink,
    "--nl-bg": paleta.papel,
    "--nl-cream": paleta.creme,
    "--nl-sand": paleta.suave,
  } as CSSProperties;

  return (
    <Ctx.Provider value={valor}>
      <div className="nl" style={estilo}>{children}</div>
    </Ctx.Provider>
  );
}
