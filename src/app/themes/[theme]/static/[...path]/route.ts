import { readFile } from "node:fs/promises";
import { resolve, sep } from "node:path";

const MIME: Record<string, string> = {
  css: "text/css; charset=utf-8",
  js: "text/javascript; charset=utf-8",
  json: "application/json; charset=utf-8",
  woff2: "font/woff2",
  woff: "font/woff",
  svg: "image/svg+xml",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  avif: "image/avif",
  ico: "image/x-icon",
};

export async function GET(_request: Request, { params }: { params: Promise<{ theme: string; path: string[] }> }) {
  const { theme, path } = await params;
  if (!/^[a-z0-9-]{1,40}$/.test(theme)) return new Response("Tema inválido.", { status: 404 });
  const root = resolve(process.cwd(), "themes", theme, "static");
  const file = resolve(root, ...path);
  if (file !== root && !file.startsWith(root + sep)) return new Response("Caminho inválido.", { status: 404 });
  try {
    const data = await readFile(file);
    const ext = file.slice(file.lastIndexOf(".") + 1).toLowerCase();
    return new Response(data, {
      headers: {
        "content-type": MIME[ext] ?? "application/octet-stream",
        "cache-control": "public, max-age=31536000, immutable",
        "x-content-type-options": "nosniff",
      },
    });
  } catch {
    return new Response("Arquivo não encontrado.", { status: 404 });
  }
}
