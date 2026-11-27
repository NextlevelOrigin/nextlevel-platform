import { eq } from "drizzle-orm";
import type { Database } from "@/db/client";
import { stores } from "@/db/schema";
import { themeQuote } from "@/lib/domain/nextlevel-billing";
import type { Quote } from "@/lib/finance/pricing";
import { THEME_BY_KEY, THEME_CATALOG, type ThemeInfo } from "./catalog";
import { showcaseSlug, themeLogo } from "./showcase";
import { TEMPLATES_FILTER, TEMPLATES_STORE_OPEN } from "./portfolio";
import { presetKeys } from "./presets";

export type PublicTheme = ThemeInfo & { quote: Quote | null; demoReady: boolean; logo: string | null };

/** Temas à venda, para a página pública. O preço sai do catálogo e da tabela de preços, nunca de texto fixo. */
export async function publicThemes(db: Database): Promise<PublicTheme[]> {
  // Loja de temas fechada: a página fica zerada de propósito até existir tema aprovado da nova geração.
  if (!TEMPLATES_STORE_OPEN) return [];
  // Portfólio V2: tema fora de linha não aparece na vitrine (segue acessível por link direto para quem já tem licença).
  let list = THEME_CATALOG.filter((t) => t.release === "released" && !t.retired);
  if (TEMPLATES_FILTER !== null) { const keys = TEMPLATES_FILTER; list = list.filter((t) => keys.includes(t.key)); }
  return Promise.all(list.map((t) => publicTheme(db, t.key) as Promise<PublicTheme>));
}

/** Um tema pelo endereço, vendido ou em aprovação (este só abre por link, sem entrar na galeria). */
export async function publicTheme(db: Database, key: string): Promise<PublicTheme | null> {
  const info = THEME_BY_KEY[key]; if (!info) return null;
  const demo = await db.query.stores.findFirst({ where: eq(stores.slug, showcaseSlug(key)) });
  return { ...info, quote: info.priceCents > 0 ? await themeQuote(db, key) : null, demoReady: presetKeys.includes(key) && !!demo?.showcaseTheme, logo: themeLogo(key) };
}

export { themeShot } from "./shots";
