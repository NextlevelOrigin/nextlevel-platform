/**
 * Modelos alternativos por entidade — equivalente aos `product.<modelo>.json` / `collection.<modelo>.json` da Shopify.
 *
 * REGRA DO SISTEMA: a chave é o **id** da entidade (não o endereço): renomear a categoria ou o produto não perde o modelo.
 * Sem variante, ou com variante vazia/inválida, vale o modelo padrão da página — nunca quebra a loja.
 * Puro (sem React/Next).
 */
import type { Template } from "./types";

/** Variantes de uma página: id da entidade → modelo. */
export type VariantMap = Record<string, Template>;

export type VariantResolution = {
  template: Template;
  /** `variant` quando a entidade tem modelo próprio; `base` quando herda o padrão da página. */
  source: "variant" | "base";
};

/** Modelo utilizável: tem seções e ordem. Modelo vazio conta como "sem modelo" (herda). */
export function isUsableTemplate(t: Template | null | undefined): t is Template {
  return !!t && !!t.sections && Array.isArray(t.order) && t.order.some((id) => !!t.sections[id]);
}

/**
 * Resolve o modelo de uma entidade: variante própria, senão o padrão da página.
 * `entityId` ausente (lista geral, busca, carrinho) sempre usa o padrão.
 */
export function resolveVariant(
  base: Template,
  variants: VariantMap | null | undefined,
  entityId: string | null | undefined
): VariantResolution {
  if (!entityId || !variants) return { template: base, source: "base" };
  const own = variants[entityId];
  if (!isUsableTemplate(own)) return { template: base, source: "base" };
  return { template: own, source: "variant" };
}

/** Ids das entidades que têm modelo próprio (para o editor mostrar "modelo definido"). */
export function variantIds(variants: VariantMap | null | undefined): string[] {
  if (!variants) return [];
  return Object.keys(variants).filter((id) => isUsableTemplate(variants[id]));
}

/** Define (ou substitui) o modelo de uma entidade, sem mutar o mapa recebido. */
export function setVariant(variants: VariantMap | null | undefined, entityId: string, template: Template): VariantMap {
  return { ...(variants ?? {}), [entityId]: template };
}

/** Remove o modelo da entidade (volta a herdar o padrão), sem mutar o mapa recebido. */
export function removeVariant(variants: VariantMap | null | undefined, entityId: string): VariantMap {
  const next = { ...(variants ?? {}) };
  delete next[entityId];
  return next;
}

/** Herda do padrão? Útil no editor para rotular a opção "usar o modelo padrão". */
export const inheritsBase = (resolution: VariantResolution) => resolution.source === "base";
