/**
 * Fontes dinâmicas de ajuste — equivalente aos "dynamic sources" da Shopify.
 *
 * REGRA DO SISTEMA: o componente de seção NUNCA sabe que existe fonte dinâmica. A resolução acontece no servidor,
 * antes de desenhar (um único ponto: `SectionList`), e devolve sempre `string | number | boolean`.
 * Puro (sem React/Next): a mesma regra serve ao render, ao editor e aos testes.
 *
 * Fonte desconhecida, contexto ausente ou valor vazio NUNCA lança: cai no padrão do schema (`fallback`).
 */
import type { SettingType } from "./types";

/** Tipos de campo que aceitam cada fonte (o editor só oferece o que combina). */
export const DYNAMIC_SOURCES = {
  "store.name": { label: "Nome da loja", kinds: ["text", "textarea", "richtext"] },
  "store.logo": { label: "Logo da loja", kinds: ["image"] },
  "store.phone": { label: "WhatsApp da loja", kinds: ["text", "url"] },
  "product.title": { label: "Nome do produto", kinds: ["text", "textarea"] },
  "product.price": { label: "Preço do produto (formatado)", kinds: ["text"] },
  "product.priceCents": { label: "Preço do produto (número)", kinds: ["number"] },
  "product.image": { label: "Imagem principal do produto", kinds: ["image"] },
  "product.url": { label: "Endereço do produto", kinds: ["url"] },
  "collection.title": { label: "Nome da categoria", kinds: ["text", "textarea"] },
  "collection.image": { label: "Imagem da categoria", kinds: ["image"] },
  "collection.url": { label: "Endereço da categoria", kinds: ["url"] },
} as const satisfies Record<string, { label: string; kinds: readonly SettingType[] }>;

export type DynamicSource = keyof typeof DYNAMIC_SOURCES;
export type DynamicValue = { $source: DynamicSource };

/** Dados já resolvidos pelo servidor. Campos ausentes simplesmente não resolvem (cai no padrão). */
export type DynamicContext = {
  store?: { name?: string | null; logo?: string | null; phone?: string | null };
  product?: { name: string; priceCents: number; slug: string; images?: string[] };
  collection?: { name: string; slug: string; image?: string | null };
};

export const isDynamic = (value: unknown): value is DynamicValue =>
  typeof value === "object" && value !== null && typeof (value as { $source?: unknown }).$source === "string";

export const isDynamicSource = (value: unknown): value is DynamicSource =>
  typeof value === "string" && Object.prototype.hasOwnProperty.call(DYNAMIC_SOURCES, value);

/** Tipos de campo compatíveis com uma fonte (vazio = fonte desconhecida). */
export function sourcesForKind(kind: SettingType): DynamicSource[] {
  return (Object.keys(DYNAMIC_SOURCES) as DynamicSource[]).filter((s) =>
    (DYNAMIC_SOURCES[s].kinds as readonly SettingType[]).includes(kind)
  );
}

const money = (cents: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);

/** Lê a fonte no contexto. Devolve `null` quando não há dado (nunca inventa). */
function read(source: DynamicSource, ctx: DynamicContext): string | number | null {
  switch (source) {
    case "store.name": return ctx.store?.name ?? null;
    case "store.logo": return ctx.store?.logo ?? null;
    case "store.phone": return ctx.store?.phone ?? null;
    case "product.title": return ctx.product?.name ?? null;
    case "product.price": return ctx.product ? money(ctx.product.priceCents) : null;
    case "product.priceCents": return ctx.product?.priceCents ?? null;
    case "product.image": return ctx.product?.images?.[0] ?? null;
    case "product.url": return ctx.product ? `/product/${ctx.product.slug}` : null;
    case "collection.title": return ctx.collection?.name ?? null;
    case "collection.image": return ctx.collection?.image ?? null;
    case "collection.url": return ctx.collection ? `/catalog?category=${encodeURIComponent(ctx.collection.slug)}` : null;
  }
}

/**
 * Resolve um ajuste. Valor literal passa direto; fonte dinâmica vira texto/número; nada disso dá resultado,
 * devolve o `fallback` (o padrão do schema).
 */
export function resolveSettingValue(
  value: unknown,
  fallback: string | number | boolean,
  ctx: DynamicContext = {}
): string | number | boolean {
  if (!isDynamic(value)) {
    return typeof value === "string" || typeof value === "number" || typeof value === "boolean" ? value : fallback;
  }
  const source = value.$source;
  if (!isDynamicSource(source)) return fallback;
  const resolved = read(source, ctx);
  return resolved === null || resolved === "" ? fallback : resolved;
}

/** Resolve um mapa inteiro de ajustes (sem mutar a entrada). Chaves desconhecidas passam como estão. */
export function resolveSettings<T extends Record<string, unknown>>(settings: T, ctx: DynamicContext = {}): T {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(settings)) {
    out[key] = isDynamic(value) ? resolveSettingValue(value, "", ctx) : value;
  }
  return out as T;
}
