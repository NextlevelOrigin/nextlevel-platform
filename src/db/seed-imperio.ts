import { and, eq } from "drizzle-orm";
import type { Database } from "./client";
import * as s from "./schema";
import { newId } from "@/lib/ids";

export const IMPERIO = {
  orgSlug: "imperio-maia",
  storeSlug: "imperio-maia-semi-joias",
  themeKey: "imperio-maia",
  name: "Império Maia Semijoias",
  tagline: "Semijoias com brilho de joia, para todos os dias.",
  primaryColor: "#B8935A",
  accentColor: "#B8935A",
  contactEmail: "contato@imperiomaia.com.br",
  address: "São Paulo - SP",
};

const CATEGORIES = [
  { name: "Colares", slug: "colares" },
  { name: "Brincos", slug: "brincos" },
  { name: "Anéis", slug: "aneis" },
  { name: "Pulseiras", slug: "pulseiras" },
  { name: "Tornozeleiras", slug: "tornozeleiras" },
  { name: "Kits e Conjuntos", slug: "kits" },
];

const PRODUCTS = [
  { slug: "colar-lua-prata-925", name: "Colar Lua em Prata 925", description: "Colar delicado com pingente de lua em prata 925 e banho de ródio. Corrente ajustável.", category: "colares", priceCents: 12990, images: "https://picsum.photos/seed/colar-lua/800/800" },
  { slug: "colar-coracao-banho-ouro", name: "Colar Coração Banho de Ouro", description: "Colar com pingente de coração em banho de ouro 18k, acabamento polido e resistente.", category: "colares", priceCents: 9990, images: "https://picsum.photos/seed/colar-coracao/800/800" },
  { slug: "colar-ponto-de-luz-zirconia", name: "Colar Ponto de Luz com Zircônia", description: "Colar minimalista com zircônia cúbica que capta a luz em todos os ângulos.", category: "colares", priceCents: 8990, images: "https://picsum.photos/seed/colar-zirconia/800/800" },
  { slug: "brinco-argola-dourada-clasico", name: "Brinco Argola Dourada Clássico", description: "Par de argolas douradas clássicas com fecho de pressão e banho de ouro.", category: "brincos", priceCents: 5990, images: "https://picsum.photos/seed/brinco-argola/800/800" },
  { slug: "brinco-perola-banho-ouro", name: "Brinco Pérola Banho de Ouro", description: "Brinco com pérola sintética e banho de ouro, elegante para o dia a dia.", category: "brincos", priceCents: 6990, images: "https://picsum.photos/seed/brinco-perola/800/800" },
  { slug: "brinco-gota-zirconia", name: "Brinco Gota com Zircônia", description: "Brinco em gota com zircônias cravadas, banho de ródio e brilho intenso.", category: "brincos", priceCents: 7990, images: "https://picsum.photos/seed/brinco-gota/800/800" },
  { slug: "anel-solitario-zirconia", name: "Anel Solitário Zircônia", description: "Anel solitário com zircônia cúbica em aro de prata 925 com banho de ródio.", category: "aneis", priceCents: 8990, images: "https://picsum.photos/seed/anel-solitario/800/800" },
  { slug: "anel-alianca-prata-925", name: "Aliança Prata 925", description: "Aliança clássica em prata 925 com acabamento fosco e conforto interno.", category: "aneis", priceCents: 10990, images: "https://picsum.photos/seed/anel-alianca/800/800" },
  { slug: "pulseira-berloque-borboleta", name: "Pulseira Berloque Borboleta", description: "Pulseira com berloques de borboleta em banho de ouro, fecho em coração.", category: "pulseiras", priceCents: 7990, images: "https://picsum.photos/seed/pulseira-borboleta/800/800" },
  { slug: "pulseira-bracelete-rigida", name: "Pulseira Bracelete Rígida", description: "Bracelete rígido em banho de ouro com detalhe geométrico minimalista.", category: "pulseiras", priceCents: 9990, images: "https://picsum.photos/seed/pulseira-rigida/800/800" },
  { slug: "tornozeleira-pingo-de-luz", name: "Tornozeleira Pingo de Luz", description: "Tornozeleira delicada com pingente de zircônia, ajustável e confortável.", category: "tornozeleiras", priceCents: 4990, images: "https://picsum.photos/seed/tornozeleira/800/800" },
  { slug: "kit-presente-basico", name: "Kit Presente Essencial", description: "Kit com colar, brincos e pulseira em banho de ouro, em embalagem para presente.", category: "kits", priceCents: 19990, images: null },
];

const PRODUCT_IMAGE_BY_SLUG: Record<string, string> = {
  "colar-lua-prata-925": "/products/imperio-maia/col-luz-001/01.webp",
  "colar-coracao-banho-ouro": "/products/imperio-maia/colar-redentor/01.webp",
  "colar-ponto-de-luz-zirconia": "/products/imperio-maia/col-luz-001/02.webp",
  "brinco-argola-dourada-clasico": "/products/imperio-maia/bri-arg-borb-mzrc-dou-001/01.webp",
  "brinco-perola-banho-ouro": "/products/imperio-maia/bri-bot-per-dou-001/01.webp",
  "brinco-gota-zircônia": "/products/imperio-maia/bri-bot-001/01.webp",
  "anel-solitario-zircônia": "/products/imperio-maia/col-crav-zir-01/01.webp",
  "pulseira-berloque-borboleta": "/products/imperio-maia/pulseira-corrente-dourado/01.webp",
  "pulseira-bracelete-rigida": "/products/imperio-maia/bra-cor-001/01.webp",
  "tornozeleira-pingo-de-luz": "/products/imperio-maia/tornozeleira-com-o-coracao-cristal/01.webp",
};

const THEME_SETTINGS: s.ThemeSettingsData = {
  heroTitle: "Semijoias que iluminam o seu dia",
  heroSubtitle: "Peças delicadas com banho de ouro e prata 925. Frete grátis acima de R$ 199.",
  heroCta: "Ver a coleção",
  announcement: "Frete grátis acima de R$ 199 · Parcele em até 6x",
  banners: [
    { title: "Lançamento", subtitle: "Novas peças da coleção", tone: "primary" },
    { title: "Kits presente", subtitle: "Prontos para presentear", tone: "accent" },
    { title: "Prata 925", subtitle: "Clássicos que não saem de linha", tone: "neutral" },
  ],
  showCategories: true,
  footerText: "Império Maia Semijoias · São Paulo - SP",
};

/** Cria (ou atualiza) a loja Império Maia, seu catálogo e o tema. Idempotente. */
export async function seedImperioStore(db: Database): Promise<string[]> {
  const log: string[] = [];

  let org = await db.query.organizations.findFirst({ where: eq(s.organizations.slug, IMPERIO.orgSlug) });
  if (!org) {
    const id = newId("org");
    await db.insert(s.organizations).values({ id, name: "Império Maia", slug: IMPERIO.orgSlug, type: "MERCHANT", brand: "NEXTLEVEL_COMMERCE" });
    org = await db.query.organizations.findFirst({ where: eq(s.organizations.id, id) });
    log.push("organização Império Maia criada");
  }

  let store = await db.query.stores.findFirst({ where: eq(s.stores.slug, IMPERIO.storeSlug) });
  if (!store) {
    const id = newId("sto");
    await db.insert(s.stores).values({
      id,
      organizationId: org!.id,
      name: IMPERIO.name,
      slug: IMPERIO.storeSlug,
      offer: "STORE_OWN",
      formato: "LOJA",
      status: "ACTIVE",
      tagline: IMPERIO.tagline,
      logoText: "Império Maia",
      primaryColor: IMPERIO.primaryColor,
      accentColor: IMPERIO.accentColor,
      contactEmail: IMPERIO.contactEmail,
      address: IMPERIO.address,
      publishedAt: new Date().toISOString(),
    });
    store = await db.query.stores.findFirst({ where: eq(s.stores.id, id) });
    log.push("loja Império Maia criada");
  } else {
    await db.update(s.stores).set({
      name: IMPERIO.name,
      tagline: IMPERIO.tagline,
      primaryColor: IMPERIO.primaryColor,
      accentColor: IMPERIO.accentColor,
      contactEmail: IMPERIO.contactEmail,
      address: IMPERIO.address,
      status: "ACTIVE",
      publishedAt: store.publishedAt ?? new Date().toISOString(),
    }).where(eq(s.stores.id, store.id));
    log.push("loja Império Maia atualizada");
  }

  const categoryIdBySlug = new Map<string, string>();
  for (const category of CATEGORIES) {
    const existing = await db.query.categories.findFirst({
      where: and(eq(s.categories.storeId, store!.id), eq(s.categories.slug, category.slug)),
    });
    if (existing) {
      categoryIdBySlug.set(category.slug, existing.id);
      continue;
    }
    const id = newId("cat");
    await db.insert(s.categories).values({ id, storeId: store!.id, name: category.name, slug: category.slug });
    categoryIdBySlug.set(category.slug, id);
  }
  log.push(`${categoryIdBySlug.size} categorias garantidas`);

  for (const product of PRODUCTS) {
    const categoryId = categoryIdBySlug.get(product.category) ?? null;
    const costCents = Math.round(product.priceCents * 0.55);
    const minimumPriceCents = Math.round(product.priceCents * 0.85);
    const sku = `IMP-${product.slug.toUpperCase().replace(/[^A-Z0-9]+/g, "-").slice(0, 24)}`;
    const imageUrl = PRODUCT_IMAGE_BY_SLUG[product.slug] ?? (product.images && !/picsum\.photos/i.test(product.images) ? product.images : null);
    const productImages: string[] = imageUrl ? [imageUrl] : [];
    await db.insert(s.products).values({
      id: newId("prd"),
      storeId: store!.id,
      categoryId,
      name: product.name,
      slug: product.slug,
      description: product.description,
      sku,
      images: productImages,
      costCents,
      suggestedPriceCents: product.priceCents,
      minimumPriceCents,
      status: "ACTIVE",
      distribution: "ALL_NETWORK",
      sizeGrid: "UNIQUE",
      weightG: 100,
      lengthCm: 12,
      widthCm: 12,
      heightCm: 4,
      seoTitle: product.name,
      seoDescription: product.description.slice(0, 160),
    }).onConflictDoUpdate({
      target: [s.products.storeId, s.products.slug],
      set: {
        name: product.name,
        description: product.description,
        images: productImages,
        suggestedPriceCents: product.priceCents,
        minimumPriceCents,
        categoryId,
        status: "ACTIVE",
      },
    });
    const saved = await db.query.products.findFirst({
      where: and(eq(s.products.storeId, store!.id), eq(s.products.slug, product.slug)),
    });
    if (!saved) continue;
    await db.insert(s.storeProducts).values({ storeId: store!.id, productId: saved.id, priceCents: product.priceCents, active: true })
      .onConflictDoUpdate({
        target: [s.storeProducts.storeId, s.storeProducts.productId],
        set: { priceCents: product.priceCents, active: true },
      });
  }
  log.push(`${PRODUCTS.length} produtos publicados na vitrine`);

  let theme = await db.query.themes.findFirst({ where: eq(s.themes.key, IMPERIO.themeKey) });
  if (!theme) {
    const themeId = newId("thm");
    await db.insert(s.themes).values({
      id: themeId,
      key: IMPERIO.themeKey,
      name: "Império Maia",
      tier: "SIGNATURE",
      description: "Tema de semijoias com abertura editorial, vitrines enxutas e cuidados com o banho.",
      priceCents: 0,
      features: ["Abertura editorial", "Vitrines de colares, brincos e anéis", "Guia de cuidados", "Depoimentos e kits"],
      previewAccent: IMPERIO.primaryColor,
      available: true,
      family: "beauty",
      level: 4,
      release: "released",
    });
    theme = await db.query.themes.findFirst({ where: eq(s.themes.id, themeId) });
    log.push("tema Império Maia registrado");
  }

  let version = await db.query.themeVersions.findFirst({ where: eq(s.themeVersions.themeId, theme!.id) });
  if (!version) {
    const versionId = newId("thv");
    await db.insert(s.themeVersions).values({ id: versionId, themeId: theme!.id, version: "1.0.0", status: "PUBLISHED" });
    version = await db.query.themeVersions.findFirst({ where: eq(s.themeVersions.id, versionId) });
  }

  await db.insert(s.storeThemes).values({ storeId: store!.id, themeId: theme!.id, themeVersionId: version!.id })
    .onConflictDoUpdate({
      target: s.storeThemes.storeId,
      set: { themeId: theme!.id, themeVersionId: version!.id },
    });

  await db.insert(s.themeSettings).values({ storeId: store!.id, settings: THEME_SETTINGS })
    .onConflictDoUpdate({
      target: s.themeSettings.storeId,
      set: { settings: THEME_SETTINGS },
    });
  log.push("tema Império Maia aplicado à loja");

  return log;
}
