import Link from "next/link";
import { requireRole } from "@/lib/require-session";
import { assertCanAccess } from "@/lib/domain/access";
import { getDb } from "@/db/client";
import { financeInvoices } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { DataTable, type Column } from "@/components/app/data-table";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/app/empty-state";
import { formatBRL } from "@/lib/money";

export const dynamic = "force-dynamic";

export default async function MinhasFaturas() {
  const session = await requireRole("STORE_OWNER");
  if (!session.actor.storeId) throw new Error("Loja nï¿½o encontrada");
  assertCanAccess(session.actor, { storeId: session.actor.storeId });

  const db = await getDb();
  const storeId = session.actor.storeId;

  const faturasList = await db.select({
    id: financeInvoices.id,
    dedupeKey: financeInvoices.dedupeKey,
    kind: financeInvoices.kind,
    description: financeInvoices.description,
    amountCents: financeInvoices.amountCents,
    status: financeInvoices.status,
    dueDate: financeInvoices.dueDate,
    period: financeInvoices.period,
    createdAt: financeInvoices.createdAt,
  }).from(financeInvoices).where(eq(financeInvoices.storeId, storeId)).orderBy(sql`${financeInvoices.dueDate} DESC`);

  if (faturasList.length === 0) {
    return (
      <div className="ds-card ds-card--flush p-6">
        <EmptyState title="Nenhuma fatura" description="Faturas da NextLevel (setup, mensalidade, taxas) aparecerï¿½o aqui." action={<Link href="/cliente/faturas?novo=1" className="ds-btn ds-btn--secondary">Nova fatura</Link>} />
      </div>
    );
  }

  const columns: Column<(typeof faturasList)[number]>[] = [
    { key: "kind", header: "Tipo", cell: (f) => <Badge tone="info">{f.kind}</Badge> },
    { key: "description", header: "Descriï¿½ï¿½o", cell: (f) => <span>{f.description}</span> },
    { key: "amountCents", header: "Valor", cell: (f) => <span className="font-mono text-success">{formatBRL(f.amountCents)}</span> },
    { key: "status", header: "Status", cell: (f) => <Badge tone={f.status === "PAID" ? "success" : f.status === "OVERDUE" ? "danger" : f.status === "WAIVED" ? "neutral" : "warning"}>{f.status}</Badge> },
    { key: "dueDate", header: "Vencimento", cell: (f) => <span>{f.dueDate}</span> },
    { key: "period", header: "Competï¿½ncia", cell: (f) => <span>{f.period || "ï¿½"}</span> },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Minhas Faturas (NextLevel)</h2>
      <p className="text-sm text-muted-foreground">Setup, mensalidade e taxas da plataforma.</p>
      <DataTable rows={faturasList} columns={columns} rowKey={(f) => f.id} />
    </div>
  );
}
