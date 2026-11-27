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
