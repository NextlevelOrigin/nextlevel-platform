"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { JOIAS, type Joia } from "@/lib/demos/joias";

const brl = (cents: number) =>
  (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const IconSearch = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

export function SearchBox({ autoFocus }: { autoFocus?: boolean } = {}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(-1);

  useEffect(() => {
    if (autoFocus && inputRef.current) inputRef.current.focus();
  }, [autoFocus]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const sugestoes = JOIAS.filter((j) =>
    j.nome.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 6);

  const irParaBusca = () => {
    const q = query.trim();
    if (!q) {
      setOpen(false);
      return;
    }
    router.push(`/lab/nextlevel/busca?q=${encodeURIComponent(q)}`);
    setOpen(false);
    setQuery("");
  };

  const selecionar = (j: Joia) => {
    setQuery("");
    setOpen(false);
    router.push(`/lab/nextlevel/produto/${j.id}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const max = sugestoes.length;
    if (max === 0 && e.key !== "Enter" && e.key !== "Escape") return;
    if (e.key === "Enter") {
      e.preventDefault();
      irParaBusca();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlight((h) => (h + 1) % max);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => (h - 1 + max) % max);
    } else if (e.key === "Escape") {
      setOpen(false);
      inputRef.current?.blur();
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    if (!e.relatedTarget?.closest?.("[data-search-result]")) {
      setTimeout(() => setOpen(false), 120);
    }
  };

  return (
    <div className="nl-search-container" style={{ position: "relative", display: "inline-flex", flexDirection: "column", alignItems: "start", width: "100%" }}>
      <label className={`nl-search ${open ? "nl-search--aberto" : ""}`} onClick={() => setOpen(true)}>
        <input
          ref={inputRef}
          autoFocus={autoFocus}
          type="search"
          placeholder="Buscar Produtos"
          aria-label="Buscar produtos"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setHighlight(-1);
          }}
          onFocus={() => setOpen(true)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
        />
        <IconSearch />
      </label>

      {open && query.trim() && (
        <ul role="listbox" aria-label="Sugestões da busca" data-search-result
          style={{
            margin: 0,
            padding: 0,
            listStyle: "none",
            position: "absolute",
            top: "calc(100% + 2px)",
            left: 0,
            right: 0,
            border: "1px solid var(--nl-line)",
            borderTop: "none",
            background: "var(--nl-papel)",
            borderRadius: "0 0 4px 4px",
            overflow: "hidden",
            maxHeight: 280,
            overflowY: "auto",
            zIndex: 50,
            boxShadow: "0 4px 12px rgba(0,0,0,.08)",
          }}
        >
          {query.trim() && (
            <li role="option" key="todos" data-search-result aria-selected={false}
              onMouseDown={(e) => { e.preventDefault(); irParaBusca(); }}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "8px 12px",
                fontSize: "0.85rem",
                borderBottom: "1px solid var(--nl-line)",
                background: "var(--nl-suave)",
                cursor: "pointer",
              }}
            >
              <span>Ver todos “{query}”</span>
              <span style={{ opacity: 0.5 }}>todos os resultados</span>
            </li>
          )}
          {sugestoes.map((j, i) => (
            <li
              key={j.id}
              role="option"
              data-search-result
              aria-selected={highlight === i}
              onMouseDown={(e) => { e.preventDefault(); selecionar(j); }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 12px",
                fontSize: ".9rem",
                borderBottom: "1px solid var(--nl-line)",
                background: highlight === i ? "var(--nl-suave)" : "transparent",
                cursor: "pointer",
              }}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {j.nome}
                </div>
                <div style={{ fontSize: ".8rem", opacity: 0.7 }}>
                  {j.categoria} · {brl(j.precoCents)}
                </div>
              </div>
              <span style={{ fontWeight: 600, color: "var(--nl-destaque)" }}>Ver</span>
            </li>
          ))}
          {sugestoes.length === 0 && query.trim() && (
            <li style={{ padding: "10px 12px", fontSize: ".85rem", opacity: 0.7 }}>
              Nenhuma joia corresponde a “{query}”
            </li>
          )}
        </ul>
      )}
    </div>
  );
}