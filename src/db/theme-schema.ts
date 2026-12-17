/**
 * src/db/theme-schema.ts
 * Fase 3 — Schema Drizzle para temas, instalações e faturas.
 * Zero `any`. Multi-tenant isolado por storeId.
 */

import { pgTable, uuid, varchar, integer, timestamp, jsonb, boolean, text, uniqueIndex, index } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";

/** Temas disponíveis no catálogo (gerenciado pelo admin). */
export const themes = pgTable("themes", {
  id: uuid("id").primaryKey().defaultRandom(),
  key: varchar("key", { length: 64 }).notNull().unique(),
  name: varchar("name", { length: 100 }).notNull(),
  tier: varchar("tier", { length: 20 }).notNull(), // STARTER, PRO, ELITE, SIGNATURE
  priceCents: integer("price_cents").notNull().default(0),
  release: varchar("release", { length: 20 }).notNull().default("draft"), // released, review, draft
  description: text("description"),
  tags: text("tags").array(),
  thumbnailUrl: varchar("thumbnail_url", { length: 500 }),
  previewImages: text("preview_images").array(),
  features: text("features").array(),
  editorSchemaVersion: integer("editor_schema_version").notNull().default(1),
  defaultEditorState: jsonb("default_editor_state"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}, (table) => ({
  idxRelease: index("idx_themes_release").on(table.release),
  idxTier: index("idx_themes_tier").on(table.tier),
}));

/** Temas instalados nas lojas (multi-tenant). */
export const storeThemes = pgTable("store_themes", {
  id: uuid("id").primaryKey().defaultRandom(),
  storeId: uuid("store_id").notNull(),
  themeKey: varchar("theme_key", { length: 64 }).notNull(),
  themeId: uuid("theme_id").references(() => themes.id, { onDelete: "set null" }),
  installedAt: timestamp("installed_at", { withTimezone: true }).notNull().defaultNow(),
  activatedAt: timestamp("activated_at", { withTimezone: true }),
  editorState: jsonb("editor_state"),
  licenseKey: varchar("license_key", { length: 128 }),
  invoiceId: uuid("invoice_id").references(() => themeInvoices.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}, (table) => ({
  idxStoreId: index("idx_store_themes_store_id").on(table.storeId),
  idxThemeKey: index("idx_store_themes_theme_key").on(table.themeKey),
  idxStoreActive: index("idx_store_themes_store_active").on(table.storeId, table.activatedAt),
  uniqueStoreTheme: uniqueIndex("uq_store_theme").on(table.storeId, table.themeKey),
}));

/** Faturas de compra de temas. */
export const themeInvoices = pgTable("theme_invoices", {
  id: uuid("id").primaryKey().defaultRandom(),
  storeId: uuid("store_id").notNull(),
  themeKey: varchar("theme_key", { length: 64 }).notNull(),
  themeId: uuid("theme_id").references(() => themes.id, { onDelete: "set null" }),
  amountCents: integer("amount_cents").notNull(),
  status: varchar("status", { length: 20 }).notNull().default("pending"), // pending, paid, failed, refunded
  paymentMethod: varchar("payment_method", { length: 20 }), // pix, card, boleto
  pixCode: text("pix_code"),
  pixExpiresAt: timestamp("pix_expires_at", { withTimezone: true }),
  cardLast4: varchar("card_last4", { length: 4 }),
  boletoBarcode: text("boleto_barcode"),
  boletoExpiresAt: timestamp("boleto_expires_at", { withTimezone: true }),
  paidAt: timestamp("paid_at", { withTimezone: true }),
  failedAt: timestamp("failed_at", { withTimezone: true }),
  refundedAt: timestamp("refunded_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}, (table) => ({
  idxStoreId: index("idx_theme_invoices_store_id").on(table.storeId),
  idxStatus: index("idx_theme_invoices_status").on(table.status),
  idxThemeKey: index("idx_theme_invoices_theme_key").on(table.themeKey),
}));

/** Zod schemas para inserção/seleção. */
export const insertThemeSchema = createInsertSchema(themes);
export const selectThemeSchema = createSelectSchema(themes);

export const insertStoreThemeSchema = createInsertSchema(storeThemes);
export const selectStoreThemeSchema = createSelectSchema(storeThemes);

export const insertThemeInvoiceSchema = createInsertSchema(themeInvoices);
export const selectThemeInvoiceSchema = createSelectSchema(themeInvoices);

/** Tipos TypeScript inferidos. */
export type Theme = z.infer<typeof selectThemeSchema>;
export type NewTheme = z.infer<typeof insertThemeSchema>;

export type StoreTheme = z.infer<typeof selectStoreThemeSchema>;
export type NewStoreTheme = z.infer<typeof insertStoreThemeSchema>;

export type ThemeInvoice = z.infer<typeof selectThemeInvoiceSchema>;
export type NewThemeInvoice = z.infer<typeof insertThemeInvoiceSchema>;
