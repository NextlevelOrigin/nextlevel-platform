import Link from "next/link";
import { requireRole } from "@/lib/require-session";
import { assertCanAccess } from "@/lib/domain/access";
import { getDb } from "@/db/client";
import { plans, subscriptions } from "@/db/schema";
import { eq } from "drizzle-orm";
import { DataTable, type Column } from "@/components/app/data-table";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/app/empty-state";
import { formatBRL } from "@/lib/money";

export const dynamic = "force-dynamic";

export default async function MinhasAssinaturas() {
  const session = await requireRole("STORE_OWNER");
  if (!session.actor.storeId) throw new Error("Loja não encontrada");
  assertCanAccess(session.actor, { storeId: session.actor.storeId });

  const db = await getDb();
  const storeId = session.actor.storeId;

  const subs = await db.select({
    id: subscriptions.id,
    planId: subscriptions.planId,
    planName: plans.name,
    planPriceCents: plans.priceCents,
    status: subscriptions.status,
    currentPeriodEnd: subscriptions.currentPeriodEnd,
    createdAt: subscriptions.createdAt,
  }).from(subscriptions)
    .innerJoin(plans, eq(plans.id, subscriptions.planId))
    .where(eq(subscriptions.storeId, storeId))
    .orderBy(subscriptions.createdAt);

  if (subs.length === 0) {
    return (
      <div className="ds-card ds-card--flush p-6">
        <EmptyState title="Nenhuma assinatura ativa" description="Você ainda não possui assinaturas cadastradas." action={<Link href="/business/assinaturas?novo=1" className="ds-btn ds-btn--secondary">Adicionar assinatura</Link>} />
      </div>
    );
  }

  const columns: Column<(typeof subs)[number]>[] = [
    { key: "planName", header: "Plano", cell: (s) => <span className="font-medium">{s.planName}</span> },
    { key: "planPriceCents", header: "Preço", cell: (s) => <span className="font-mono text-success">{formatBRL(s.planPriceCents)}</span> },
    { key: "status", header: "Status", cell: (s) => <Badge tone={s.status === "ACTIVE" ? "success" : s.status === "PAST_DUE" ? "warning" : "danger"}>{s.status}</Badge> },
    { key: "currentPeriodEnd", header: "Próximo Vencimento", cell: (s) => <span>{new Date(s.currentPeriodEnd).toLocaleDateString("pt-BR")}</span> },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Minhas Assinaturas à Venda</h2>
      <p className="text-sm text-muted-foreground">Planos que você oferece aos seus clientes.</p>
      <DataTable rows={subs} columns={columns} rowKey={(s) => s.id} />
    </div>
  );
}
