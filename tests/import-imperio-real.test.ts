import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { eq } from "drizzle-orm";
import { createDatabase } from "@/db/client";
import { runMigrations } from "@/db/migrate";
import * as s from "@/db/schema";
import { seedImperioStore, IMPERIO } from "@/db/seed-imperio";
import { importImperioReal } from "@/db/import-imperio-real";

const PUBLIC_BASE = join(process.cwd(), "public");

describe("import do catálogo real Império Maia", { timeout: 120_000 }, () => {
  it("cria 27 produtos com imagens existentes e é idempotente", async () => {
    const { db } = await createDatabase("pglite://memory");
    await runMigrations(db);
    await seedImperioStore(db);

    const result = await importImperioReal(db);
    expect(result.products).toBe(27);
    expect(result.images).toBeGreaterThanOrEqual(27);

    const store = await db.query.stores.findFirst({ where: eq(s.stores.slug, IMPERIO.storeSlug) });
    expect(store).toBeTruthy();

    const prods = await db.select().from(s.products).where(eq(s.products.storeId, store!.id));
    expect(prods).toHaveLength(27);

    for (const p of prods) {
      expect(p.status).toBe("ACTIVE");
      expect(p.distribution).toBe("ALL_NETWORK");
      expect(p.images.length).toBeGreaterThanOrEqual(1);
      for (const url of p.images) {
        expect(url).toMatch(/^\/products\/imperio-maia\//);
        const rel = url.replace(/^\//, "");
        expect(existsSync(join(PUBLIC_BASE, rel))).toBe(true);
      }
    }

    const active = await db.select().from(s.storeProducts).where(eq(s.storeProducts.storeId, store!.id));
    expect(active.filter((sp) => sp.active)).toHaveLength(27);
    for (const sp of active) expect(sp.priceCents).toBeGreaterThan(0);

    // Idempotente: rodar de novo não duplica.
    const again = await importImperioReal(db);
    expect(again.products).toBe(27);
    expect(await db.select().from(s.products).where(eq(s.products.storeId, store!.id))).toHaveLength(27);
    expect(await db.select().from(s.storeProducts).where(eq(s.storeProducts.storeId, store!.id))).toHaveLength(27);
  });

  it("preserva o preço existente ao reimportar", async () => {
    const { db } = await createDatabase("pglite://memory");
    await runMigrations(db);
    await seedImperioStore(db);
    await importImperioReal(db);

    const store = await db.query.stores.findFirst({ where: eq(s.stores.slug, IMPERIO.storeSlug) });
    const first = (await db.select().from(s.products).where(eq(s.products.storeId, store!.id)))[0]!;
    const sp = await db.query.storeProducts.findFirst({
      where: eq(s.storeProducts.productId, first.id),
    });
    expect(sp).toBeTruthy();

    // Força um preço diferente e reimporta: deve manter.
    await db.update(s.storeProducts).set({ priceCents: 12345 }).where(eq(s.storeProducts.productId, first.id));
    await importImperioReal(db);
    const after = await db.query.storeProducts.findFirst({
      where: eq(s.storeProducts.productId, first.id),
    });
    expect(after?.priceCents).toBe(12345);
  });
});
