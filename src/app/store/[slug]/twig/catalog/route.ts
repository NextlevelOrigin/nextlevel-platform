import { renderStorePage } from "@/lib/twig/store-render";
export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return renderStorePage({ slug, page: "catalog", category: new URL(request.url).searchParams.get("category"), requestedTheme: new URL(request.url).searchParams.get("theme") });
}
