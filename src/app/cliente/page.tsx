import Link from "next/link";
import { requireRole } from "@/lib/require-session";
import { assertCanAccess } from "@/lib/domain/access";
import { getDb } from "@/db/client";
import { agenciaClientes, financeInvoices, contratos } from "@/db/schema";
import { eq, count } from "drizzle-orm";
import { MetricCard, MetricGrid } from "@/components/app/metric-card";

export const dynamic = "force-dynamic";

export default async function Cliente() {
  const session = await requireRole("STORE_OWNER");
  if (!session.actor.storeId) throw new Error("Loja não encontrada");
  assertCanAccess(session.actor, { storeId: session.actor.storeId });

  const db = await getDb();
  const storeId = session.actor.storeId;

  const clientesCount = await db.select({ count: count() }).from(agenciaClientes).where(eq(agenciaClientes.storeId, storeId));
  const faturasCount = await db.select({ count: count() }).from(financeInvoices).where(eq(financeInvoices.storeId, storeId));
  const contratosCount = await db.select({ count: count() }).from(contratos).where(eq(contratos.storeId, storeId));

  return (
    <section className="p-4 sm:p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold">Visão Geral</h2>
        <Link href="/cliente/dados" className="ds-btn ds-btn--secondary">Editar perfil</Link>
      </div>
      <MetricGrid className="mb-6">
        <MetricCard label="Clientes" value={clientesCount[0]?.count ?? 0} hint="Total de clientes cadastrados" />
        <MetricCard label="Faturas" value={faturasCount[0]?.count ?? 0} hint="Faturas emitidas para você" />
        <MetricCard label="Contratos" value={contratosCount[0]?.count ?? 0} hint="Contratos enviados" />
      </MetricGrid>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link href="/cliente/contratos" className="ds-card ds-card--flush p-4 hover:ds-bg-primary/5 transition">
          <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Contratos</h3>
          <p className="mt-1 text-lg font-semibold">{contratosCount[0]?.count ?? 0}</p>
        </Link>
        <Link href="/cliente/faturas" className="ds-card ds-card--flush p-4 hover:ds-bg-primary/5 transition">
          <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Faturas</h3>
          <p className="mt-1 text-lg font-semibold">{faturasCount[0]?.count ?? 0}</p>
        </Link>
        <Link href="/cliente/chamados" className="ds-card ds-card--flush p-4 hover:ds-bg-primary/5 transition">
          <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Chamados</h3>
          <p className="mt-1 text-lg font-semibold">Ver chamados</p>
        </Link>
        <Link href="/cliente/dados" className="ds-card ds-card--flush p-4 hover:ds-bg-primary/5 transition">
          <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Meus Dados</h3>
          <p className="mt-1 text-lg font-semibold">Editar perfil</p>
        </Link>
      </div>
    </section>
  );
}
