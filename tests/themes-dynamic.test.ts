import { describe, it, expect } from "vitest";
import {
  DYNAMIC_SOURCES, isDynamic, isDynamicSource, resolveSettingValue, resolveSettings, sourcesForKind,
} from "@/lib/themes/dynamic";

const ctx = {
  store: { name: "Loja da Vila", logo: "/assets/logo.png", phone: "5511999999999" },
  product: { name: "Camisa Oficial", priceCents: 29990, slug: "camisa-oficial", images: ["/assets/frente.png", "/assets/costa.png"] },
  collection: { name: "Lançamentos", slug: "lancamentos", image: "/assets/capa.png" },
};

describe("fontes dinâmicas de ajuste", () => {
  it("valor literal passa direto, sem tocar no contexto", () => {
    expect(resolveSettingValue("Comprar agora", "x", ctx)).toBe("Comprar agora");
    expect(resolveSettingValue(42, 0, ctx)).toBe(42);
    expect(resolveSettingValue(false, true, ctx)).toBe(false);
  });

  it("reconhece o formato da fonte e recusa nome inventado", () => {
    expect(isDynamic({ $source: "store.name" })).toBe(true);
    expect(isDynamic("store.name")).toBe(false);
    expect(isDynamic(null)).toBe(false);
    expect(isDynamic({ value: "x" })).toBe(false);
    expect(isDynamicSource("store.name")).toBe(true);
    expect(isDynamicSource("store.desconhecida")).toBe(false);
  });

  it("resolve dados da loja", () => {
    expect(resolveSettingValue({ $source: "store.name" }, "padrão", ctx)).toBe("Loja da Vila");
    expect(resolveSettingValue({ $source: "store.logo" }, "", ctx)).toBe("/assets/logo.png");
    expect(resolveSettingValue({ $source: "store.phone" }, "", ctx)).toBe("5511999999999");
  });

  it("resolve dados do produto aberto, com preço formatado e número puro", () => {
    expect(resolveSettingValue({ $source: "product.title" }, "", ctx)).toBe("Camisa Oficial");
    expect(String(resolveSettingValue({ $source: "product.price" }, "", ctx))).toContain("299,90");
    expect(resolveSettingValue({ $source: "product.priceCents" }, 0, ctx)).toBe(29990);
    expect(resolveSettingValue({ $source: "product.image" }, "", ctx)).toBe("/assets/frente.png");
    expect(resolveSettingValue({ $source: "product.url" }, "", ctx)).toBe("/product/camisa-oficial");
  });

  it("resolve dados da categoria, com endereço escapado", () => {
    expect(resolveSettingValue({ $source: "collection.title" }, "", ctx)).toBe("Lançamentos");
    expect(resolveSettingValue({ $source: "collection.image" }, "", ctx)).toBe("/assets/capa.png");
    expect(resolveSettingValue({ $source: "collection.url" }, "", ctx)).toBe("/catalog?category=lancamentos");
  });

  it("sem contexto, cai no padrão do schema — nunca lança", () => {
    expect(resolveSettingValue({ $source: "product.title" }, "Nossos produtos", {})).toBe("Nossos produtos");
    expect(resolveSettingValue({ $source: "store.name" }, "Loja", { store: {} })).toBe("Loja");
    expect(resolveSettingValue({ $source: "product.image" }, "", { product: { name: "x", priceCents: 1, slug: "x" } })).toBe("");
  });

  it("fonte desconhecida ou valor vazio cai no padrão", () => {
    expect(resolveSettingValue({ $source: "product.desconhecido" }, "padrão", ctx)).toBe("padrão");
    expect(resolveSettingValue({ $source: "store.name" }, "padrão", { store: { name: "" } })).toBe("padrão");
    expect(resolveSettingValue({ $source: "store.name" }, "padrão", { store: { name: null } })).toBe("padrão");
  });

  it("resolve o mapa inteiro sem mutar a entrada", () => {
    const input = {
      title: { $source: "product.title" },
      note: "texto do lojista",
      count: 3,
      unknown: { foo: "bar" },
    };
    const before = JSON.stringify(input);
    const out = resolveSettings(input, ctx);
    expect(out.title).toBe("Camisa Oficial");
    expect(out.note).toBe("texto do lojista");
    expect(out.count).toBe(3);
    expect(out.unknown).toEqual({ foo: "bar" });
    expect(JSON.stringify(input)).toBe(before);
  });

  it("só oferece a fonte para os tipos de campo compatíveis", () => {
    expect(sourcesForKind("text")).toContain("store.name");
    expect(sourcesForKind("text")).toContain("product.title");
    expect(sourcesForKind("number")).toEqual(["product.priceCents"]);
    expect(sourcesForKind("image")).toEqual(["store.logo", "product.image", "collection.image"]);
    expect(sourcesForKind("range")).toEqual([]);
    expect(Object.keys(DYNAMIC_SOURCES).length).toBe(11);
  });
});
