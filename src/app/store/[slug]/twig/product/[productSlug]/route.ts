import { renderStorePage } from "@/lib/twig/store-render";
export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export async function GET(request: Request, { params }: { params: Promise<{ slug: string; productSlug: string }> }) {
  const { slug, productSlug } = await params;
  return renderStorePage({ slug, page: "product", productSlug, requestedTheme: new URL(request.url).searchParams.get("theme") });
}
