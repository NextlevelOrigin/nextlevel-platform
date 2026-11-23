import type { Metadata } from "next";
import Link from "next/link";
import { LojaProvider } from "@/components/storefront-kit/shop-store";
import { AparenciaProvider } from "@/components/storefront-kit/aparencia";
import { CartDrawer } from "@/components/storefront-kit/cart-drawer";
import { HeaderNextlevel } from "@/components/storefront-kit/nextlevel-ui";
import { CarrinhoNextlevel } from "@/components/storefront-kit/carrinho-nextlevel";

export const metadata: Metadata = {
  title: "Sacola — demonstração",
  robots: { index: false, follow: false },
};

export default function CarrinhoPage() {
  return (
    <LojaProvider>
      <AparenciaProvider>
        <CartDrawer />
        <HeaderNextlevel />
        <main className="nl-wrap nl-pagina">
          <CarrinhoNextlevel />
        </main>
        <footer className="nl-base nl-wrap">
          <span>© 2026 demonstração · <Link href="/lab/nextlevel">voltar para a home</Link></span>
          <span>Nextlevel Commerce · tema Nextlevel</span>
        </footer>
      </AparenciaProvider>
    </LojaProvider>
  );
}
