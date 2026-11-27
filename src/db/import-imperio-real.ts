import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { and, eq } from "drizzle-orm";
import type { Database } from "./client";
import * as s from "./schema";
import { newId } from "@/lib/ids";

/**
 * Importa o catálogo real da Império Maia (27 produtos) a partir das imagens
 * já presentes em `public/products/imperio-maia/<dir>/*.webp`.
 *
 * Não depende da planilha CSV (que vive na máquina Windows do dono): cada
 * diretório de imagem vira um produto, com nome derivado do slug e imagens
 * ordenadas. Preços vêm de um padrão (9990) ou são preservados quando o
 * produto já existe. Idempotente: pode rodar a cada boot.
 */

const STORE_SLUG = "imperio-maia-semi-joias";
const IMAGES_BASE = join(process.cwd(), "public", "products", "imperio-maia");
const DEFAULT_PRICE_CENTS = 9990;

type CategoryKey = "colares" | "brincos" | "aneis" | "pulseiras" | "tornozeleiras" | "kits";

const CATEGORY_LABEL: Record<CategoryKey, string> = {
  colares: "Colares",
  brincos: "Brincos",
  aneis: "Anéis",
  pulseiras: "Pulseiras",
  tornozeleiras: "Tornozeleiras",
  kits: "Kits e Conjuntos",
};

/** Palavras-chave do slug → categoria. Ordem importa (mais específico primeiro). */
const CATEGORY_KEYWORDS: Array<[RegExp, CategoryKey]> = [
  [/tornozeleira/, "tornozeleiras"],
  [/bracelete/, "kits"],
  [/pulseira/, "pulseiras"],
  [/brinco|^bri-/, "brincos"],
  [/anel|^ane-/i, "aneis"],
  [/colar|^col-/, "colares"],
  [/corrente|^cor-/, "colares"],
  [/cordao/, "colares"],
];

function categoriaDoSlug(slug: string): CategoryKey {
  for (const [re, key] of CATEGORY_KEYWORDS) if (re.test(slug)) return key;
  return "kits";
}

/** "colar-redentor" → "Colar Redentor"; expande abreviações comuns do catálogo. */
function humanizar(slug: string): string {
  const especiais: Record<string, string> = {
    "bra": "Bracelete",
    "bri": "Brinco",
    "col": "Colar",
    "cor": "Corrente",
    "dou": "Dourado",
    "pra925": "Prata 925",
    "zir": "Zircônia",
    "gtzrc": "Zircônia",
    "mzrc": "Zircônia",
    "plcor": "Placa Colorida",
    "vnz": "Veneziana",
    "est": "Estrela",
    "crav": "Cravejado",
    "grv": "Grão",
    "luz": "Luz",
    "per": "Pérola",
    "ban": "Banho",
    "aft": "Aço",
    "fin": "Fino",
    "lrg": "Longo",
    "nsa": "Nassa",
    "apa": "Apanhador",
    "ovl": "Oval",
    "bot": "Botão",
    "lis": "Lis",
    "coracao": "Coração",
    "cristal": "Cristal",
    "alfinete": "Alfinete",
    "pedras": "Pedras",
    "zirconia": "Zircônia",
    "dourado": "Dourado",
    "corrente": "Corrente",
    "cinto": "Cinto",
  };
  return slug
    .split("-")
    .map((part) => {
      const lower = part.toLowerCase();
      if (especiais[lower]) return especiais[lower];
      if (/^\d+$/.test(part)) return part;
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join(" ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/** Lista arquivos .webp de um diretório, ordenados, como URLs públicas. */
function listarImagens(dirAbs: string, slug: string): string[] {
  let entries: string[];
  try {
    entries = readdirSync(dirAbs);
  } catch {
    return [];
  }
  return entries
    .filter((f) => f.toLowerCase().endsWith(".webp"))
    .filter((f) => statSync(join(dirAbs, f)).isFile())
    .sort()
    .map((f) => `/products/imperio-maia/${slug}/${f}`);
}

export type ImperioRealImportResult = {
  storeId: string;
  products: number;
  images: number;
};

/**
 * Garante categorias da loja e faz upsert de um produto por diretório de imagem.
 * Preserva preço existente; usa DEFAULT_PRICE_CENTS para produtos novos.
 */
export async function importImperioReal(db: Database): Promise<ImperioRealImportResult> {
  const store = await db.query.stores.findFirst({ where: eq(s.stores.slug, STORE_SLUG) });
  if (!store) throw new Error(`Loja não encontrada: ${STORE_SLUG}. Rode seedImperioStore antes.`);

  const categoryIdByKey = new Map<CategoryKey, string>();
  for (const key of Object.keys(CATEGORY_LABEL) as CategoryKey[]) {
    const slug = key;
    const existing = await db.query.categories.findFirst({
      where: and(eq(s.categories.storeId, store.id), eq(s.categories.slug, slug)),
    });
    if (existing) {
      categoryIdByKey.set(key, existing.id);
      continue;
    }
    const id = newId("cat");
    await db.insert(s.categories).values({ id, storeId: store.id, name: CATEGORY_LABEL[key], slug });
    categoryIdByKey.set(key, id);
  }

  let dirs: string[];
  try {
    dirs = readdirSync(IMAGES_BASE);
  } catch {
    throw new Error(`Diretório de imagens não encontrado: ${IMAGES_BASE}`);
  }

  let products = 0;
  let images = 0;

  for (const slug of dirs.sort()) {
    const dirAbs = join(IMAGES_BASE, slug);
    let stat;
    try {
      stat = statSync(dirAbs);
    } catch {
      continue;
    }
    if (!stat.isDirectory()) continue;

    const imgs = listarImagens(dirAbs, slug);
    if (imgs.length === 0) continue;

    const categoryKey = categoriaDoSlug(slug);
    const categoryId = categoryIdByKey.get(categoryKey) ?? null;
    const name = humanizar(slug);
    const description = `${name} da coleção Império Maia Semijoias.`;
    const sku = `IMP-${slug.toUpperCase().replace(/[^A-Z0-9]+/g, "-").slice(0, 24)}`;

    const existing = await db.query.products.findFirst({
      where: and(eq(s.products.storeId, store.id), eq(s.products.slug, slug)),
    });

    const priceCents = existing
      ? (await db.query.storeProducts.findFirst({
          where: and(eq(s.storeProducts.storeId, store.id), eq(s.storeProducts.productId, existing.id)),
        }))?.priceCents ?? DEFAULT_PRICE_CENTS
      : DEFAULT_PRICE_CENTS;

    const costCents = Math.round(priceCents * 0.55);
    const minimumPriceCents = Math.round(priceCents * 0.85);

    await db.insert(s.products).values({
      id: newId("prd"),
      storeId: store.id,
      categoryId,
      name,
      slug,
      description,
      sku,
      images: imgs,
      costCents,
      suggestedPriceCents: priceCents,
      minimumPriceCents,
      status: "ACTIVE",
      distribution: "ALL_NETWORK",
      sizeGrid: "UNIQUE",
      weightG: 100,
      lengthCm: 12,
      widthCm: 12,
      heightCm: 4,
      seoTitle: name,
      seoDescription: description.slice(0, 160),
    }).onConflictDoUpdate({
      target: [s.products.storeId, s.products.slug],
      set: {
        name,
        description,
        images: imgs,
        categoryId,
        suggestedPriceCents: priceCents,
        minimumPriceCents,
        status: "ACTIVE",
        distribution: "ALL_NETWORK",
      },
    });

    const saved = await db.query.products.findFirst({
      where: and(eq(s.products.storeId, store.id), eq(s.products.slug, slug)),
    });
    if (!saved) continue;

    await db.insert(s.storeProducts).values({
      storeId: store.id,
      productId: saved.id,
      priceCents,
      active: true,
    }).onConflictDoUpdate({
      target: [s.storeProducts.storeId, s.storeProducts.productId],
      set: { priceCents, active: true },
    });

    products++;
    images += imgs.length;
  }

  return { storeId: store.id, products, images };
}
