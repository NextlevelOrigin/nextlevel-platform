import type { Metadata } from "next";
import { StorePage } from "@/components/storefront/store-page";
import { permanentRedirect } from "next/navigation";
import { twigThemeForStore } from "@/lib/twig/store-render";

export const metadata: Metadata = { title: "Carrinho", robots: { index: false, follow: false } };

export default async function CartPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tema = await twigThemeForStore(slug);
  if (tema) return permanentRedirect(`/store/${slug}/twig/cart`);
  return <StorePage slug={slug} page="cart" />;
}
