import type { Metadata } from "next";
import { StorePage } from "@/components/storefront/store-page";
import { permanentRedirect } from "next/navigation";
import { twigThemeForStore } from "@/lib/twig/store-render";

export const metadata: Metadata = { title: "Catálogo", description: "Todos os produtos da loja, com busca e categorias." };

export default async function CatalogPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ category?: string; q?: string; sort?: string; produtos?: string; ate?: string; acima?: string }> }) {
  const { slug } = await params;
  const query = await searchParams;
  const tema = await twigThemeForStore(slug);
  if (tema) {
    const cat = query.category ? `?category=${encodeURIComponent(query.category)}` : "";
    return permanentRedirect(`/store/${slug}/twig/catalog${cat}`);
  }
  return <StorePage slug={slug} page="collection" query={{ category: query.category, q: query.q, sort: query.sort, produtos: query.produtos, ate: query.ate, acima: query.acima }} />;
}
