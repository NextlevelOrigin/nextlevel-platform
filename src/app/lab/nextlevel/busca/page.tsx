import type { Metadata } from "next";
import Link from "next/link";
import { LojaProvider } from "@/components/storefront-kit/shop-store";
import { AparenciaProvider } from "@/components/storefront-kit/aparencia";
import { CartDrawer } from "@/components/storefront-kit/cart-drawer";
import { CardNextlevel } from "@/components/storefront-kit/card-nextlevel";
import { HeaderNextlevel } from "@/components/storefront-kit/nextlevel-ui";
import { JOIAS } from "@/lib/demos/joias";

export const metadata: Metadata = {
  title: "Buscar — Nextlevel (demonstração)",
  description: "Resultados da busca na loja Nextlevel — demonstração de tema.",
  robots: { index: false, follow: false },
};

export default async function BuscaPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const sp = await searchParams;
  const termo = (sp.q ?? "").trim();
  const resultados = termo ? JOIAS.filter((j) => j.nome.toLowerCase().includes(termo.toLowerCase())) : JOIAS;

  return (
    <LojaProvider>
      <AparenciaProvider>
        <CartDrawer />
        <HeaderNextlevel />

        <main className="nl-wrap" style={{ minHeight: "60vh" }}>
          <div style={{ paddingBlock: "46px" }}>
            <div className="nl-title">
              <h2>{termo ? `Resultados para “${termo}”` : "Buscar"}</h2>
              <p>{termo ? `Encontramos ${resultados.length} ${resultados.length === 1 ? "peça" : "peças"}` : ""}</p>
            </div>

            {resultados.length > 0 ? (
              <div className="nl-grid">
                {resultados.map((j) => (
                  <CardNextlevel key={j.id} joia={j} />
                ))}
              </div>
            ) : termo ? (
              <div style={{ padding: 32, textAlign: "center" }}>
                <p style={{ marginBottom: 16, fontSize: "1.1rem", color: "var(--nl-muted)" }}>
                  Nenhuma joia corresponde a “{termo}”. Tente outra palavra ou veja as categorias.
                </p>
                <Link className="nl-btn-black" href="/lab/nextlevel">Voltar à home</Link>
              </div>
            ) : null}
          </div>
        </main>
      </AparenciaProvider>
    </LojaProvider>
  );
}