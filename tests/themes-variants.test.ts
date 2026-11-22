import { describe, it, expect } from "vitest";
import { inheritsBase, isUsableTemplate, removeVariant, resolveVariant, setVariant, variantIds } from "@/lib/themes/variants";
import { THEME_ENGINE, hasEngineCapability, missingCapabilities } from "@/lib/themes/version";
import type { Template } from "@/lib/themes/types";

const modelo = (titulo: string): Template => ({
  v: 1,
  sections: { s1: { type: "hero", settings: { title: titulo }, blocks: {}, blockOrder: [] } },
  order: ["s1"],
});

const base = modelo("Padrão da página");

describe("modelo alternativo por entidade", () => {
  it("sem entidade (lista, busca, carrinho) usa o padrão da página", () => {
    const variants = { cat1: modelo("Lançamento") };
    expect(resolveVariant(base, variants, null)).toEqual({ template: base, source: "base" });
    expect(resolveVariant(base, variants, undefined)).toEqual({ template: base, source: "base" });
  });

  it("sem mapa de variantes usa o padrão", () => {
    expect(resolveVariant(base, undefined, "cat1").source).toBe("base");
    expect(resolveVariant(base, null, "cat1").source).toBe("base");
  });

  it("entidade com modelo próprio usa a variante", () => {
    const variants = { cat1: modelo("Lançamento") };
    const r = resolveVariant(base, variants, "cat1");
    expect(r.source).toBe("variant");
    expect(r.template.sections.s1?.settings.title).toBe("Lançamento");
  });

  it("entidade sem modelo próprio herda o padrão", () => {
    const variants = { cat1: modelo("Lançamento") };
    const r = resolveVariant(base, variants, "cat2");
    expect(r.source).toBe("base");
    expect(inheritsBase(r)).toBe(true);
  });

  it("variante vazia conta como herança (nunca deixa a página em branco)", () => {
    const vazia: Template = { v: 1, sections: {}, order: [] };
    const orfa: Template = { v: 1, sections: {}, order: ["sumiu"] };
    expect(resolveVariant(base, { cat1: vazia }, "cat1").source).toBe("base");
    expect(resolveVariant(base, { cat1: orfa }, "cat1").source).toBe("base");
    expect(isUsableTemplate(vazia)).toBe(false);
    expect(isUsableTemplate(orfa)).toBe(false);
    expect(isUsableTemplate(base)).toBe(true);
  });

  it("define e remove modelo sem mutar o mapa recebido", () => {
    const original = { cat1: modelo("A") };
    const comNovo = setVariant(original, "cat2", modelo("B"));
    const semCat1 = removeVariant(comNovo, "cat1");
    expect(Object.keys(original)).toEqual(["cat1"]);
    expect(Object.keys(comNovo).sort()).toEqual(["cat1", "cat2"]);
    expect(Object.keys(semCat1)).toEqual(["cat2"]);
  });

  it("lista só entidades com modelo utilizável", () => {
    const vazia: Template = { v: 1, sections: {}, order: [] };
    expect(variantIds({ cat1: modelo("A"), cat2: vazia })).toEqual(["cat1"]);
    expect(variantIds(undefined)).toEqual([]);
  });
});

describe("versão do motor de temas", () => {
  it("declara versão semver e capacidades conhecidas", () => {
    expect(THEME_ENGINE.version).toMatch(/^\d+\.\d+\.\d+$/);
    expect(hasEngineCapability("dynamic-sources")).toBe(true);
    expect(hasEngineCapability("entity-variants")).toBe(true);
    expect(hasEngineCapability("marketplace-apps")).toBe(false);
  });

  it("aponta o que um pacote pede e o motor ainda não tem", () => {
    expect(missingCapabilities(["sections", "entity-variants"])).toEqual([]);
    expect(missingCapabilities(["sections", "marketplace-apps"])).toEqual(["marketplace-apps"]);
  });
});
