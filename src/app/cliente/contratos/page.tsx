import Link from "next/link";
import { requireRole } from "@/lib/require-session";
import { assertCanAccess } from "@/lib/domain/access";
import { getDb } from "@/db/client";
import { contratos } from "@/db/schema";
import { eq } from "drizzle-orm";
import { DataTable, type Column } from "@/components/app/data-table";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/app/empty-state";

export const dynamic = "force-dynamic";

export default async function MeusContratos() {
  const session = await requireRole("STORE_OWNER");
  if (!session.actor.storeId) throw new Error("Loja não encontrada");
  assertCanAccess(session.actor, { storeId: session.actor.storeId });

  const db = await getDb();
  const storeId = session.actor.storeId;

  const contratosList = await db.select({
    id: contratos.id,
    numero: contratos.numero,
    modelo: contratos.modelo,
    versaoModelo: contratos.versaoModelo,
    titulo: contratos.titulo,
    status: contratos.status,
    enviadoPor: contratos.enviadoPor,
    enviadoEm: contratos.enviadoEm,
    aceitoEm: contratos.aceitoEm,
    canceladoEm: contratos.canceladoEm,
    transferidoEm: contratos.transferidoEm,
    createdAt: contratos.createdAt,
  }).from(contratos).where(eq(contratos.storeId, storeId)).orderBy(contratos.createdAt);

  if (contratosList.length === 0) {
    return (
      <div className="ds-card ds-card--flush p-6">
        <EmptyState title="Nenhum contrato" description="Contratos enviados para aceitação aparecem aqui." action={<Link href="/cliente/contratos?novo=1" className="ds-btn ds-btn--secondary">Novo contrato</Link>} />
      </div>
    );
  }

  const columns: Column<(typeof contratosList)[number]>[] = [
    { key: "numero", header: "Número", cell: (c) => <span>{c.numero}</span> },
    { key: "titulo", header: "Título", cell: (c) => <span>{c.titulo}</span> },
    { key: "status", header: "Status", cell: (c) => <Badge tone={c.status === "ACEITO" ? "success" : c.status === "CANCELADO" ? "danger" : "warning"}>{c.status}</Badge> },
    { key: "enviadoEm", header: "Enviado", cell: (c) => <span>{new Date(c.enviadoEm).toLocaleDateString("pt-BR")}</span> },
    { key: "aceitoEm", header: "Aceito em", cell: (c) => <span>{c.aceitoEm ? new Date(c.aceitoEm).toLocaleDateString("pt-BR") : "—"}</span> },
    { key: "transferidoEm", header: "Transferido", cell: (c) => <span>{c.transferidoEm ? new Date(c.transferidoEm).toLocaleDateString("pt-BR") : "—"}</span> },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Meus Contratos</h2>
      <p className="text-sm text-muted-foreground">Contratos enviados para você e seu aceite.</p>
      <DataTable rows={contratosList} columns={columns} rowKey={(c) => c.id} />
    </div>
  );
}
