/**
 * tests/theme-engine/store.test.ts
 * Fase 3 — Testes Vitest do sistema de loja de temas.
 * Zero `any`. Cobre catálogo, fatura, instalação.
 */

import { describe, it, expect, beforeEach } from "vitest";

import {
  getPublicCatalog,
  getThemeByKey,
  isThemeFree,
  generateThemeInvoice,
} from "@/lib/theme-engine/store/catalog";

import {
  createInvoice,
  markInvoicePaid,
  markInvoiceFailed,
  isPixExpired,
} from "@/lib/theme-engine/store/invoice";

import {
  installTheme,
  activateTheme,
  deactivateTheme,
  uninstallTheme,
  listInstalledThemes,
  getActiveTheme,
  updateInstalledThemeState,
  syncInstalledThemeWithEngine,
  __clearInstallationsStore,
} from "@/lib/theme-engine/store/installation";

import type { EditorState } from "@/lib/theme-engine/types";
import { STARTER_DEFAULT_STATE } from "@/lib/theme-engine/themes/starter";

describe("Theme Store - Catálogo", () => {
  it("retorna catálogo público apenas com temas released", () => {
    const catalog = getPublicCatalog();
    expect(catalog.length).toBeGreaterThan(0);
    catalog.forEach((t) => expect(t.release).toBe("released"));
  });

  it("encontra tema por chave", () => {
    const theme = getThemeByKey("starter");
    expect(theme).toBeDefined();
    expect(theme?.key).toBe("starter");
    expect(theme?.priceCents).toBe(0);
  });

  it("retorna undefined para tema inexistente", () => {
    const theme = getThemeByKey("inexistente");
    expect(theme).toBeUndefined();
  });

  it("identifica tema gratuito corretamente", () => {
    expect(isThemeFree("starter")).toBe(true);
  });
});

describe("Theme Store - Faturas", () => {
  it("cria fatura para tema gratuito com status paid", () => {
    const invoice = createInvoice({ storeId: "store-1", themeKey: "starter", amountCents: 0, paymentMethod: "pix" });
    expect(invoice.amountCents).toBe(0);
    expect(invoice.status).toBe("paid");
    expect(invoice.paidAt).toBeDefined();
    expect(invoice.pixCode).toBeUndefined();
  });

  it("cria fatura PIX com código e expiração", () => {
    const invoice = createInvoice({ storeId: "store-1", themeKey: "starter", amountCents: 29900, paymentMethod: "pix" });
    expect(invoice.amountCents).toBe(29900);
    expect(invoice.status).toBe("pending");
    expect(invoice.pixCode).toBeDefined();
    expect(invoice.pixExpiresAt).toBeDefined();
    expect(isPixExpired(invoice)).toBe(false);
  });

  it("marca fatura como paga", () => {
    const invoice = createInvoice({ storeId: "store-1", themeKey: "starter", amountCents: 29900, paymentMethod: "pix" });
    const paid = markInvoicePaid(invoice, { cardLast4: "1234" });
    expect(paid.status).toBe("paid");
    expect(paid.paidAt).toBeDefined();
    expect(paid.cardLast4).toBe("1234");
  });

  it("marca fatura como falhada", () => {
    const invoice = createInvoice({ storeId: "store-1", themeKey: "starter", amountCents: 29900, paymentMethod: "pix" });
    const failed = markInvoiceFailed(invoice);
    expect(failed.status).toBe("failed");
  });

  it("detecta PIX expirado", () => {
    const invoice = createInvoice({ storeId: "store-1", themeKey: "starter", amountCents: 29900, paymentMethod: "pix" });
    const expired = { ...invoice, pixExpiresAt: new Date(Date.now() - 1000).toISOString() };
    expect(isPixExpired(expired)).toBe(true);
  });
});

describe("Theme Store - Instalação", () => {
  beforeEach(() => {
    __clearInstallationsStore();
  });

  it("instala tema gratuito na loja", () => {
    const result = installTheme({ storeId: "store-1", themeKey: "starter" });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.installed.storeId).toBe("store-1");
      expect(result.installed.themeKey).toBe("starter");
      expect(result.installed.licenseKey).toBeDefined();
      expect(result.installed.activatedAt).toBeDefined();
      expect(result.editorState).toBeDefined();
    }
  });

  it("não permite instalar mesmo tema duas vezes", () => {
    installTheme({ storeId: "store-1", themeKey: "starter" });
    const result = installTheme({ storeId: "store-1", themeKey: "starter" });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error).toContain("já instalado");
    }
  });

  it("ativa tema instalado", () => {
    installTheme({ storeId: "store-1", themeKey: "starter" });
    const result = activateTheme("store-1", "starter");
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.installed.activatedAt).toBeDefined();
    }
  });

  it("desativa tema ativo", () => {
    installTheme({ storeId: "store-1", themeKey: "starter" });
    const result = deactivateTheme("store-1", "starter");
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.installed.activatedAt).toBeUndefined();
    }
  });

  it("lista temas instalados na loja", () => {
    installTheme({ storeId: "store-1", themeKey: "starter" });
    const themes = listInstalledThemes("store-1");
    expect(themes.length).toBe(1);
    expect(themes[0]?.themeKey).toBe("starter");
  });

  it("retorna tema ativo da loja", () => {
    installTheme({ storeId: "store-1", themeKey: "starter" });
    const active = getActiveTheme("store-1");
    expect(active).not.toBeNull();
    if (active) expect(active.themeKey).toBe("starter");
  });

  it("retorna null se nenhum tema ativo", () => {
    const active = getActiveTheme("store-vazia");
    expect(active).toBeNull();
  });

  it("atualiza estado do editor do tema instalado", () => {
    installTheme({ storeId: "store-1", themeKey: "starter" });
    const newState = { ...STARTER_DEFAULT_STATE, topo: { ...STARTER_DEFAULT_STATE.topo, storeName: "Nova Loja" } };
    const result = updateInstalledThemeState("store-1", "starter", newState as EditorState);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.installed.editorState).toBeDefined();
    }
  });

  it("desinstala tema da loja", () => {
    installTheme({ storeId: "store-1", themeKey: "starter" });
    const result = uninstallTheme("store-1", "starter");
    expect(result.ok).toBe(true);
    expect(listInstalledThemes("store-1").length).toBe(0);
  });
});

describe("Theme Store - Integração Catálogo + Instalação", () => {
  beforeEach(() => {
    __clearInstallationsStore();
  });

  it("fluxo completo: catálogo -> fatura -> instalação", () => {
    // 1. Catálogo
    const catalog = getPublicCatalog();
    expect(catalog.some((t) => t.key === "starter")).toBe(true);

    // 2. Fatura (gratuita)
    const result = generateThemeInvoice("store-1", "starter", "pix");
    if ("invoice" in result && result.invoice) {
      expect(result.invoice.status).toBe("paid");

      // 3. Instalação
      const result2 = installTheme({ storeId: "store-1", themeKey: "starter", invoiceId: result.invoice.id });
      expect(result2.ok).toBe(true);
      if (result2.ok) {
        expect(result2.installed.invoiceId).toBe(result.invoice.id);
      }
    } else {
      throw new Error("generateThemeInvoice deveria retornar invoice");
    }
  });
});
