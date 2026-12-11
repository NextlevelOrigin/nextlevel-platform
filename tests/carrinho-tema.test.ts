import { describe, it, expect } from "vitest";
import { linhasDoCarrinhoDoTema } from "@/lib/storefront/carrinho-tema";

describe("carrinho dos temas Twig → carrinho do motor", () => {
  it("converte produto, preço em centavos e quantidade", () => {
    const l = linhasDoCarrinhoDoTema(JSON.stringify([{ id: "prd_1", name: "Camisa", price: "12990", qty: 2, image: "https://x/1.png" }]));
    expect(l).toEqual([{ key: "prd_1::", productId: "prd_1", name: "Camisa", label: "", unitPriceCents: 12990, quantity: 2, images: ["https://x/1.png"], max: 999 }]);
  });

  it("junta o mesmo produto e ignora item inválido", () => {
    const l = linhasDoCarrinhoDoTema(JSON.stringify([
      { id: "prd_1", name: "A", price: "1000", qty: 1 },
      { id: "prd_1", name: "A", price: "1000", qty: 2 },
      { id: "", name: "X", price: "1", qty: 1 },
    ]));
    expect(l).toHaveLength(1);
    expect(l[0]?.quantity).toBe(3);
  });

  it("migra o carrinho atual do tema Luis preservando variante, pacote, preço e imagem", () => {
    const l = linhasDoCarrinhoDoTema(JSON.stringify([
      { prodId: "prd_2", qty: 2, variantId: "var_1", snapshot: { id: "prd_2", name: "Camisa", baseCost: 70.25, imageUrl: "https://x/2.png" } },
      { prodId: "prd_2", qty: 1, variantId: "var_2", packId: "pack_1", snapshot: { id: "prd_2", name: "Camisa", baseCost: 70.25 } },
    ]));
    expect(l).toEqual([
      { key: "prd_2:var_1:", productId: "prd_2", variantId: "var_1", name: "Camisa", label: "", unitPriceCents: 7025, quantity: 2, images: ["https://x/2.png"], max: 999 },
      { key: "prd_2:var_2:pack_1", productId: "prd_2", variantId: "var_2", packId: "pack_1", name: "Camisa", label: "", unitPriceCents: 7025, quantity: 1, images: [], max: 999 },
    ]);
  });

  it("carrinho vazio ou inválido devolve lista vazia", () => {
    expect(linhasDoCarrinhoDoTema("[]")).toEqual([]);
    expect(linhasDoCarrinhoDoTema("não é json")).toEqual([]);
    expect(linhasDoCarrinhoDoTema("{}")).toEqual([]);
  });
});
