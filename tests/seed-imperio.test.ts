import { describe, it, expect } from "vitest";
import { eq } from "drizzle-orm";
import { createDatabase } from "@/db/client";
import { runMigrations } from "@/db/migrate";
import * as s from "@/db/schema";
import { seedImperioStore, IMPERIO } from "@/db/seed-imperio";

describe("seed da loja Império Maia", { timeout: 120_000 }, () => {
  it("cria loja, catálogo e tema, e é idempotente", async () => {
    const { db } = await createDatabase("pglite://memory");
    await runMigrations(db);
    await seedImperioStore(db);

    const store = await db.query.stores.findFirst({ where: eq(s.stores.slug, IMPERIO.storeSlug) });
    expect(store).toBeTruthy();
    expect(store!.status).toBe("ACTIVE");
    expect(store!.publishedAt).toBeTruthy();

    const cats = await db.select().from(s.categories).where(eq(s.categories.storeId, store!.id));
    expect(cats).toHaveLength(6);

    const prods = await db.select().from(s.products).where(eq(s.products.storeId, store!.id));
    expect(prods).toHaveLength(12);

    const active = await db.select().from(s.storeProducts).where(eq(s.storeProducts.storeId, store!.id));
    expect(active.filter((p) => p.active)).toHaveLength(12);

    const link = await db.select().from(s.storeThemes).where(eq(s.storeThemes.storeId, store!.id));
    expect(link).toHaveLength(1);
    const theme = await db.query.themes.findFirst({ where: eq(s.themes.id, link[0]!.themeId) });
    expect(theme?.key).toBe(IMPERIO.themeKey);

    const settings = await db.query.themeSettings.findFirst({ where: eq(s.themeSettings.storeId, store!.id) });
    expect(settings?.settings.heroTitle).toBeTruthy();

    // Rodar de novo não duplica nada.
    await seedImperioStore(db);
    expect(await db.select().from(s.categories).where(eq(s.categories.storeId, store!.id))).toHaveLength(6);
    expect(await db.select().from(s.products).where(eq(s.products.storeId, store!.id))).toHaveLength(12);
  });
});
