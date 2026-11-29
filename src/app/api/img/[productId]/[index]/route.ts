import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { createHash } from "node:crypto";
import { getDb } from "@/db/client";
import { products } from "@/db/schema";

export const dynamic = "force-dynamic";

/** Larguras permitidas (as mesmas da biblioteca), para o cache não crescer sem limite. */
const WIDTHS = [160, 320, 480, 640, 800, 960, 1280, 1600, 1920];
const DATA_URL = /^data:image\/(png|jpe?g|webp);base64,([A-Za-z0-9+/=]+)$/i;

/**
 * Serve a foto do produto que está guardada como data URI no cadastro, sem ela entrar no HTML.
 * Público (a foto da vitrine é pública), com ETag e cache; `?w=` reduz e converte para WebP.
 */
export async function GET(req: Request, { params }: { params: Promise<{ productId: string; index: string }> }) {
  const { productId, index } = await params;
  const i = Number(index);
  if (!productId || !Number.isInteger(i) || i < 0 || i > 20) return new Response("Não encontrado", { status: 404 });
  const row = await (await getDb()).query.products.findFirst({ where: eq(products.id, productId) });
  const imagem = row?.images?.[i];
  if (!imagem) return new Response("Não encontrado", { status: 404 });
  const m = DATA_URL.exec(imagem);
  if (!m) return /^https?:\/\//.test(imagem) ? NextResponse.redirect(imagem) : new Response("Não encontrado", { status: 404 });
  const mime = m[1]!.toLowerCase().replace("jpg", "jpeg");
  const bytes = Buffer.from(m[2]!, "base64");
  const etag = `W/"${createHash("sha1").update(imagem).digest("hex").slice(0, 16)}"`;
  if (req.headers.get("if-none-match") === etag) return new Response(null, { status: 304, headers: { ETag: etag } });
  const w = Number(new URL(req.url).searchParams.get("w"));
  if (w && WIDTHS.includes(w)) {
    try {
      const sharp = (await import("sharp")).default;
      const out = await sharp(bytes).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toBuffer();
      return new Response(new Uint8Array(out), { headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800", ETag: etag, "X-Content-Type-Options": "nosniff" } });
    } catch { /* se a redução falhar, serve o original */ }
  }
  return new Response(new Uint8Array(bytes), { headers: { "Content-Type": `image/${mime}`, "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800", ETag: etag, "X-Content-Type-Options": "nosniff" } });
}
