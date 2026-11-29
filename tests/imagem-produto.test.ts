import { describe, it, expect } from "vitest";
import { urlDaImagem } from "@/lib/storefront/imagem";

describe("imagem do produto servida por URL", () => {
  it("data URI vira /api/img com a largura; endereço normal passa igual", () => {
    expect(urlDaImagem("prd_1", 2, "data:image/jpeg;base64,AAAA")).toBe("/api/img/prd_1/2?w=960");
    expect(urlDaImagem("prd_1", 0, "/assets/ast_1")).toBe("/assets/ast_1");
    expect(urlDaImagem("prd_1", 0, "https://x/1.png")).toBe("https://x/1.png");
  });
});
