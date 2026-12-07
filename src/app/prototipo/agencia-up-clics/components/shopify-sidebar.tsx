"use client";

import { LayoutDashboard, Users, HandCoins, UserCircle, Monitor, ChevronLeft, ChevronRight } from "lucide-react";

type Visao = "dono" | "equipe" | "financeiro" | "portal";

interface ShopifySidebarProps {
  visaoAtual: Visao;
  setVisaoAtual: (v: Visao) => void;
  collapsed: boolean;
  setCollapsed: (c: boolean) => void;
}

const NAV_ITEMS: { chave: Visao; label: string; icon: React.ElementType; atalho: string }[] = [
  { chave: "dono", label: "Visão Geral", icon: LayoutDashboard, atalho: "1" },
  { chave: "equipe", label: "Equipe", icon: Users, atalho: "2" },
  { chave: "financeiro", label: "Financeiro", icon: HandCoins, atalho: "3" },
  { chave: "portal", label: "Portal do Cliente", icon: UserCircle, atalho: "4" },
];

export function ShopifySidebar({ visaoAtual, setVisaoAtual, collapsed, setCollapsed }: ShopifySidebarProps) {
  return (
    <aside className={`shop-sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="shop-sidebar-header">
        <div className="shop-sidebar-logo">UC</div>
        {!collapsed && <span className="shop-sidebar-brand">Up Clics</span>}
      </div>

      <nav className="shop-sidebar-nav">
        <div className="shop-sidebar-section">{collapsed ? "·" : "Navegação"}</div>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.chave}
            onClick={() => setVisaoAtual(item.chave)}
            className={`shop-sidebar-item ${visaoAtual === item.chave ? "active" : ""}`}
            title={collapsed ? item.label : undefined}
          >
            <span className="icon">
              <item.icon size={18} />
            </span>
            {!collapsed && (
              <>
                <span className="label">{item.label}</span>
                <span className="shop-text-muted" style={{ fontSize: "11px", fontFamily: "var(--shop-mono)" }}>{item.atalho}</span>
              </>
            )}
          </button>
        ))}

        <div className="shop-sidebar-section" style={{ marginTop: "8px" }}>{collapsed ? "·" : "Acesso"}</div>
        <button
          className="shop-sidebar-item"
          title={collapsed ? "Portal Origin" : undefined}
        >
          <span className="icon"><Monitor size={18} /></span>
          {!collapsed && (
            <>
              <span className="label">Portal Origin</span>
              <span className="shop-badge shop-badge.danger" style={{ fontSize: "10px", padding: "1px 4px" }}>restrito</span>
            </>
          )}
        </button>
      </nav>

      <div className="shop-sidebar-footer">
        <button
          className="shop-sidebar-collapse"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Expandir sidebar" : "Colapsar sidebar"}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
        {!collapsed && (
          <span className="shop-text-muted" style={{ fontSize: "11px" }}>
            v1.0.0 · protótipo
          </span>
        )}
      </div>
    </aside>
  );
}
