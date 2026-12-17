/**
 * src/lib/theme-engine/store/invoice.ts
 * Fase 3 — Geração e gestão de faturas de temas.
 * Zero `any`. Integra com PIX, cartão e boleto.
 */

import { z } from "zod";

/** Dados para criar fatura. */
export const CreateInvoiceInputSchema = z.object({
  storeId: z.string().min(1).max(64),
  themeKey: z.string().min(1).max(64),
  amountCents: z.number().int().nonnegative(),
  paymentMethod: z.enum(["pix", "card", "boleto"]),
});

export type CreateInvoiceInput = z.infer<typeof CreateInvoiceInputSchema>;

/** Fatura completa. */
export const ThemeInvoiceSchema = z.object({
  id: z.string().min(1).max(64),
  storeId: z.string().min(1).max(64),
  themeKey: z.string().min(1).max(64),
  amountCents: z.number().int().nonnegative(),
  status: z.enum(["pending", "paid", "failed", "refunded"]),
  paymentMethod: z.enum(["pix", "card", "boleto"]),
  createdAt: z.string().datetime(),
  paidAt: z.string().datetime().optional(),
  pixCode: z.string().optional(),
  pixExpiresAt: z.string().datetime().optional(),
  cardLast4: z.string().length(4).optional(),
  boletoBarcode: z.string().optional(),
  boletoExpiresAt: z.string().datetime().optional(),
});

export type ThemeInvoice = z.infer<typeof ThemeInvoiceSchema>;

/** Gera ID único para fatura. */
function generateInvoiceId(): string {
  const ts = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 8);
  return `inv_${ts}_${rand}`;
}

/** Gera código PIX (mock - em produção usa API do banco). */
function generatePixCode(amountCents: number): { code: string; expiresAt: string } {
  const expiresAt = new Date(Date.now() + 30 * 60 * 1000).toISOString(); // 30 min
  const code = `00020126580014br.gov.bcb.pix0136${generateInvoiceId()}520400005303986540${(amountCents / 100).toFixed(2)}5802BR5925NextLevel Commerce Ltda6009SAO PAULO62070503***6304`;
  return { code, expiresAt };
}

/** Cria nova fatura de tema. */
export function createInvoice(input: CreateInvoiceInput): ThemeInvoice {
  const validated = CreateInvoiceInputSchema.parse(input);
  const now = new Date().toISOString();
  const invoiceId = generateInvoiceId();

  let pixCode: string | undefined;
  let pixExpiresAt: string | undefined;

  if (validated.paymentMethod === "pix" && validated.amountCents > 0) {
    const pix = generatePixCode(validated.amountCents);
    pixCode = pix.code;
    pixExpiresAt = pix.expiresAt;
  }

  const invoice: ThemeInvoice = {
    id: invoiceId,
    storeId: validated.storeId,
    themeKey: validated.themeKey,
    amountCents: validated.amountCents,
    status: validated.amountCents === 0 ? "paid" : "pending",
    paymentMethod: validated.paymentMethod,
    createdAt: now,
    paidAt: validated.amountCents === 0 ? now : undefined,
    pixCode,
    pixExpiresAt,
  };

  return ThemeInvoiceSchema.parse(invoice);
}

/** Marca fatura como paga. */
export function markInvoicePaid(invoice: ThemeInvoice, extra?: { cardLast4?: string }): ThemeInvoice {
  const updated: ThemeInvoice = {
    ...invoice,
    status: "paid",
    paidAt: new Date().toISOString(),
    cardLast4: extra?.cardLast4 ?? invoice.cardLast4,
  };
  return ThemeInvoiceSchema.parse(updated);
}

/** Marca fatura como falhada. */
export function markInvoiceFailed(invoice: ThemeInvoice): ThemeInvoice {
  const updated: ThemeInvoice = { ...invoice, status: "failed" };
  return ThemeInvoiceSchema.parse(updated);
}

/** Verifica se fatura PIX expirou. */
export function isPixExpired(invoice: ThemeInvoice): boolean {
  if (!invoice.pixExpiresAt) return true;
  return new Date(invoice.pixExpiresAt) < new Date();
}
