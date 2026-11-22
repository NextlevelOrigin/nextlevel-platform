/**
 * Versão do contrato do motor de temas.
 *
 * Serve para o caminho de atualização: quem lê o motor (storefront, editor, pacotes de tema) pode conferir a versão
 * e saber quais capacidades existem, sem adivinhar pela data do deploy. Mudança incompatível sobe `version` (semver).
 * Puro: sem React/Next, seguro para importar em qualquer camada.
 */
export const THEME_ENGINE = {
  /** semver do contrato: MAJOR quebra pacote antigo, MINOR adiciona capacidade, PATCH corrige. */
  version: "1.1.0",
  /** Capacidades já disponíveis no motor (usadas por pacotes de tema e pelo editor). */
  capabilities: [
    "sections",
    "blocks",
    "presets",
    "section-groups",
    "draft-publish",
    "versions",
    "dynamic-sources",
    "entity-variants",
  ],
} as const;

export type ThemeEngineCapability = (typeof THEME_ENGINE.capabilities)[number];

/** Um pacote de tema declara o que usa; instalar num motor sem a capacidade precisa avisar, não quebrar. */
export function hasEngineCapability(capability: string): capability is ThemeEngineCapability {
  return (THEME_ENGINE.capabilities as readonly string[]).includes(capability);
}

/** Capacidades pedidas pelo pacote que este motor ainda não tem. */
export function missingCapabilities(required: readonly string[]): string[] {
  return required.filter((c) => !hasEngineCapability(c));
}
