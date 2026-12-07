"use client";

import { Bell, Sun, Moon } from "lucide-react";
import { useState } from "react";

interface ShopifyTopbarProps {
  tema: "claro" | "escuro";
  setTema: (t: "claro" | "escuro") => void;
  simulado: boolean;
  setSimulado: (s: boolean) => void;
  modoDemo: "ligado" | "desligado";
  setModoDemo: (m: "ligado" | "desligado") => void;
}

export function ShopifyTopbar({ tema, setTema, simulado, setSimulado, modoDemo, setModoDemo }: ShopifyTopbarProps) {
  const [busca, setBusca] = useState("");

  return (
    <header className="shop-topbar">
      <div className="shop-topbar-search">
        <span className="icon">⌕</span>
        <input
          type="text"
          placeholder="Buscar ou executar…"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
        <span className="kbd">⌘K</span>
      </div>

      <div className="shop-topbar-right">
        {/* Plano badge */}
        <button className="shop-plan-badge" title="Gerenciar assinatura">
          <span className="dot" />
          <span>Crescer (R$ 297/mês)</span>
        </button>

        {/* Modo simulado */}
        <button
          className="shop-topbar-icon"
          onClick={() => setSimulado(!simulado)}
          title={simulado ? "Modo simulado ativo" : "Modo simulado desativado"}
          style={{ background: simulado ? "var(--shop-warning-bg)" : undefined, color: simulado ? "var(--shop-warning)" : undefined }}
        >
          {simulado ? "▶" : "⏸"}
        </button>

        {/* Modo demonstração */}
        <button
          className="shop-topbar-icon"
          onClick={() => setModoDemo("ligado" === modoDemo ? "desligado" : "ligado")}
          title={modoDemo === "ligado" ? "Desligar modo demonstração" : "Ligar modo demonstração"}
        >
          {modoDemo === "ligado" ? <span className="animate-ping size-4 bg-green-500 rounded-full" /> : <span className="size-4 bg-gray-600 rounded-full" />}
        </button>

        {/* Tema */}
        <button
          className="shop-topbar-icon"
          onClick={() => setTema(tema === "escuro" ? "claro" : "escuro")}
          title={tema === "escuro" ? "Mudar para modo claro" : "Mudar para modo escuro"}
        >
          {tema === "escuro" ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Notificações */}
        <button className="shop-topbar-icon" title="Notificações (3 não lidas)">
          <Bell size={16} />
          <span
            style={{
              position: "absolute",
              top: "-2px",
              right: "-2px",
              width: "16px",
              height: "16px",
              borderRadius: "50%",
              background: "var(--shop-danger)",
              color: "#fff",
              fontSize: "10px",
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            3
          </span>
        </button>

        {/* Portal Origin access */}
        <button className="shop-origin-access" title="Acessar Portal Origin (indisponível neste plano)">
          <span>Origin</span>
          <span className="badge restricted">restrito</span>
        </button>

        {/* Avatar */}
        <div className="shop-topbar-avatar" title="Conta de Up Clics">UC</div>
      </div>
    </header>
  );
}
