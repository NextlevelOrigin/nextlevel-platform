"use client";

import { useState, useEffect } from "react";
import "./css/shopify-theme.css";
import { ShopifySidebar } from "./components/shopify-sidebar";
import { ShopifyTopbar } from "./components/shopify-topbar";
import { CockpitDono } from "./visoes/cockpit-dono";
import { CockpitEquipe } from "./visoes/cockpit-equipe";
import { FinanceiroAvancado } from "./visoes/financeiro-avancado";
import { PortalCliente } from "./visoes/portal-cliente";

type Visao = "dono" | "equipe" | "financeiro" | "portal";
type Tema = "claro" | "escuro";
type ModoDemo = "ligado" | "desligado";

export default function PrototipoClient() {
  const [visao, setVisao] = useState<Visao>("dono");
  const [tema, setTema] = useState<Tema>("escuro");
  const [modoDemo, setModoDemo] = useState<ModoDemo>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("modoDemo");
      return stored as ModoDemo;
    }
    return "desligado";
  });
  const [collapsed, setCollapsed] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-shop-tema", tema);
    if (typeof window !== "undefined") {
      localStorage.setItem("modoDemo", modoDemo);
    }
  }, [tema, modoDemo]);

  const toggleModoDemo = () => {
    setModoDemo((prev) => (prev === "ligado" ? "desligado" : "ligado"));
  };

  return (
    <div className="shop-shell animate-fade-in">
      <div className="shop-flex shop-flex-1" style={{ overflow: "hidden" }}>
        <ShopifySidebar
          visaoAtual={visao}
          setVisaoAtual={setVisao}
          collapsed={collapsed}
          setCollapsed={setCollapsed}
        />

        <div className="shop-main">
          <ShopifyTopbar
            tema={tema}
            setTema={setTema}
            simulado={false}
            setSimulado={() => {}}
            modoDemo={modoDemo}
            setModoDemo={setModoDemo}
          />

          <div className="shop-content animate-slide-up" key={visao}>
            <div className="shop-content-header">
              <div>
                <h1 className="shop-content-title">
                  {visao === "dono" && "Visão Geral da Agência"}
                  {visao === "equipe" && "Cockpit da Equipe"}
                  {visao === "financeiro" && "Financeiro Avançado"}
                  {visao === "portal" && "Portal do Cliente Premium"}
                </h1>
                <p className="shop-content-subtitle">
                  {visao === "dono" && "Acompanhe o desempenho em tempo real da agência Up Clics"}
                  {visao === "equipe" && "Gestão de demandas por departamento com 1 clique"}
                  {visao === "financeiro" && "Cobranças, vencimentos e status sincronizado"}
                  {visao === "portal" && "Acompanhamento em tempo real da equipe trabalhando"}
                </p>
              </div>
              <div className="shop-content-actions">
                <button className="shop-btn shop-btn-secondary shop-btn-sm">
                  📸 Screenshot
                </button>
                <button className="shop-btn shop-btn-primary shop-btn-sm">
                  + Novo
                </button>
              </div>
            </div>

            {visao === "dono" && <CockpitDono />}
            {visao === "equipe" && <CockpitEquipe />}
            {visao === "financeiro" && <FinanceiroAvancado />}
            {visao === "portal" && <PortalCliente />}

            {/* Modo Demo Toggle - canto inferior esquerdo */}
            {typeof window !== "undefined" && (
              <div className="absolute bottom-2 left-2 flex items-center gap-2 px-3 py-1 rounded bg-slate-900/80 text-sm shadow-sm z-20">
                <button
                  onClick={toggleModoDemo}
                  className="shop-btn shop-btn-sm shop-btn-ghost"
                  aria-label="Toggle modo demonstração"
                >
                  {modoDemo === "ligado" ? "Modo Demo: Desligado" : "Modo Demo: Ligado"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}