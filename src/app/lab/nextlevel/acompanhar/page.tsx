import type { Metadata } from "next";
import Link from "next/link";
import { LojaProvider } from "@/components/storefront-kit/shop-store";
import { AparenciaProvider } from "@/components/storefront-kit/aparencia";
import { CartDrawer } from "@/components/storefront-kit/cart-drawer";
import { HeaderNextlevel } from "@/components/storefront-kit/nextlevel-ui";

export const metadata: Metadata = {
  title: "Acompanhar pedido — Nextlevel (demonstração)",
  description: "Acompanhe o status do seu pedido na Nextlevel. Demonstração do tema.",
  robots: { index: false, follow: false },
};

export default function AcompanharPage() {
  return (
    <LojaProvider>
      <AparenciaProvider>
        <CartDrawer />
        <HeaderNextlevel />

        <main className="nl-wrap" style={{ minHeight: "60vh", paddingBlock: "46px" }}>
          <div className="nl-title">
            <h2>Acompanhar pedido</h2>
            <p>Consulte o status do seu pedido</p>
          </div>

          <div className="nl-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}>
            <div className="nl-card" style={{ padding: 28 }}>
              <h3 style={{ marginBottom: 12 }}>Como acompanhar</h3>
              <ol style={{ margin: 0, paddingLeft: 20, color: "var(--nl-muted)" }}>
                <li style={{ marginBottom: 8 }}>Depois de fechar o pedido, você recebe um e-mail com o número de rastreamento.</li>
                <li style={{ marginBottom: 8 }}>Use o número de pedido ou o link do e-mail para ver o status.</li>
                <li>O status atualiza automaticamente com o frete e a entrega.</li>
              </ol>
              <div style={{ marginTop: 20, display: "flex", gap: 10, flexWrap: "wrap" }}>
                <input type="text" placeholder="Número do pedido" style={{ flex: 1, minWidth: 200, padding: "10px 12px", border: "1px solid var(--nl-line)", background: "var(--nl-surface)", color: "var(--nl-ink)", borderRadius: 4 }} />
                <button type="button" className="nl-btn-black">Consultar</button>
              </div>
              <p className="nl-small" style={{ marginTop: 14, opacity: 0.7 }}>
                Demonstração: a consulta é ilustrativa. Em produção, o rastreamento vem do freteiro real.
              </p>
            </div>

            <div className="nl-card" style={{ padding: 28 }}>
              <h3 style={{ marginBottom: 12 }}>Status típicos</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: ".9rem" }}>
                  <span style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--nl-destaque)" }} />
                  <span><b>Confirmado</b> — Pagamento recebido</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: ".9rem" }}>
                  <span style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--nl-destaque)" }} />
                  <span><b>Preparando</b> — Separação da encomenda</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: ".9rem" }}>
                  <span style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--nl-destaque)" }} />
                  <span><b>Enviado</b> — Rastreamento disponível</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: ".9rem" }}>
                  <span style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--nl-destaque)" }} />
                  <span><b>Entregue</b> — Confirmado pelo cliente</span>
                </div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 24, textAlign: "center" }}>
            <Link className="nl-btn-outline" href="/lab/nextlevel">Voltar à loja</Link>
          </div>
        </main>
      </AparenciaProvider>
    </LojaProvider>
  );
}