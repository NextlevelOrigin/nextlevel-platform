"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type ItemSacola = {
  key: string;
  id: string;
  name: string;
  priceCents: number;
  tamanho: string | null;
  versao: string;
  nome?: string;
  numero?: string;
  qtd: number;
};

type Estado = { itens: ItemSacola[]; favoritos: string[] };
const CHAVE = "nl-lab-sacola-v1";

type Loja = {
  itens: ItemSacola[];
  favoritos: string[];
  qtd: number;
  totalCents: number;
  sacolaAberta: boolean;
  abrirSacola: (aberta: boolean) => void;
  adicionar: (camisa: { id: string; name: string }, opts: { tamanho: string | null; versao: string; nome?: string; numero?: string; precoCents: number; abrir?: boolean }) => void;
  alterarQtd: (key: string, delta: number) => void;
  remover: (key: string) => void;
  limpar: () => void;
  favoritar: (id: string) => void;
  ehFavorito: (id: string) => boolean;
  ultimoAviso: string | null;
  fecharAviso: () => void;
};

const Ctx = createContext<Loja | null>(null);

export function LojaProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<Estado>({ itens: [], favoritos: [] });
  const [carregado, setCarregado] = useState(false);
  const [sacolaAberta, setSacolaAberta] = useState(false);
  const [ultimoAviso, setUltimoAviso] = useState<string | null>(null);

  useEffect(() => {
    // Lê depois da pintura: o servidor não conhece o armazenamento do navegador.
    const id = requestAnimationFrame(() => {
      try {
        const cru = localStorage.getItem(CHAVE);
        if (cru) {
          const lido = JSON.parse(cru) as Partial<Estado>;
          setEstado({ itens: Array.isArray(lido.itens) ? lido.itens : [], favoritos: Array.isArray(lido.favoritos) ? lido.favoritos : [] });
        }
      } catch { /* armazenamento indisponível: começa vazio */ }
      setCarregado(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!carregado) return;
    try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch { /* sem armazenamento, segue em memória */ }
  }, [estado, carregado]);

  const adicionar = useCallback<Loja["adicionar"]>((camisa, opts) => {
    const nome = opts.nome?.trim().toUpperCase() || "";
    const numero = opts.numero?.trim() || "";
    const key = [camisa.id, opts.tamanho ?? "unico", opts.versao, nome, numero].join("|");
    setEstado((s) => {
      const existente = s.itens.find((i) => i.key === key);
      const itens = existente
        ? s.itens.map((i) => (i.key === key ? { ...i, qtd: i.qtd + 1 } : i))
        : [...s.itens, { key, id: camisa.id, name: camisa.name, priceCents: opts.precoCents, tamanho: opts.tamanho, versao: opts.versao, nome: nome || undefined, numero: numero || undefined, qtd: 1 }];
      return { ...s, itens };
    });
    setUltimoAviso(`${camisa.name} · ${opts.tamanho ?? "único"} · ${opts.versao}`);
    if (opts.abrir !== false) setSacolaAberta(true);
  }, []);

  const alterarQtd = useCallback((key: string, delta: number) => {
    setEstado((s) => ({
      ...s,
      itens: s.itens.flatMap((i) => (i.key === key ? (i.qtd + delta <= 0 ? [] : [{ ...i, qtd: i.qtd + delta }]) : [i])),
    }));
  }, []);

  const remover = useCallback((key: string) => setEstado((s) => ({ ...s, itens: s.itens.filter((i) => i.key !== key) })), []);
  const limpar = useCallback(() => setEstado((s) => ({ ...s, itens: [] })), []);
  const favoritar = useCallback((id: string) => setEstado((s) => ({ ...s, favoritos: s.favoritos.includes(id) ? s.favoritos.filter((f) => f !== id) : [...s.favoritos, id] })), []);

  const valor = useMemo<Loja>(() => {
    const qtd = estado.itens.reduce((n, i) => n + i.qtd, 0);
    const totalCents = estado.itens.reduce((n, i) => n + i.qtd * i.priceCents, 0);
    return {
      itens: estado.itens,
      favoritos: estado.favoritos,
      qtd,
      totalCents,
      sacolaAberta,
      abrirSacola: setSacolaAberta,
      adicionar,
      alterarQtd,
      remover,
      limpar,
      favoritar,
      ehFavorito: (id) => estado.favoritos.includes(id),
      ultimoAviso,
      fecharAviso: () => setUltimoAviso(null),
    };
  }, [estado, sacolaAberta, adicionar, alterarQtd, remover, limpar, favoritar, ultimoAviso]);

  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}

export function useLoja() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useLoja precisa estar dentro de <LojaProvider>.");
  return v;
}
