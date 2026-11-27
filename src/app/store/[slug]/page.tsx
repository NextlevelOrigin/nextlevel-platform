import { StorePage } from "@/components/storefront/store-page";
import { permanentRedirect } from "next/navigation";
import { twigThemeForStore } from "@/lib/twig/store-render";

export default async function StoreHome({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tema = await twigThemeForStore(slug);
  if (tema) return permanentRedirect(`/store/${slug}/twig`);
  return <StorePage slug={slug} page="home" />;
}
