import Link from "next/link";
import { requireRole } from "@/lib/require-session";
import { assertCanAccess } from "@/lib/domain/access";
import { getDb } from "@/db/client";
import { agenciaSolicitacoes, agenciaClientes } from "@/db/schema";
import { eq } from "drizzle-orm";
import { DataTable, type Column } from "@/components/app/data-table";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/app/empty-state";

export const dynamic = "force-dynamic";

export default async function MeusChamados() {
  const session = await requireRole("STORE_OWNER");
  if (!session.actor.storeId) throw new Error("Loja não encontrada");
  assertCanAccess(session.actor, { storeId: session.actor.storeId });

  const db = await getDb();
  const storeId = session.actor.storeId;

  const solicitacoesList = await db.select({
    id: agenciaSolicitacoes.id,
    tipo: agenciaSolicitacoes.tipo,
    texto: agenciaSolicitacoes.texto,
    autorEmail: agenciaSolicitacoes.autorEmail,
    situacao: agenciaSolicitacoes.situacao,
    resposta: agenciaSolicitacoes.resposta,
    respondidaEm: agenciaSolicitacoes.respondidaEm,
    createdAt: agenciaSolicitacoes.createdAt,
  }).from(agenciaSolicitacoes)
    .innerJoin(agenciaClientes, eq(agenciaClientes.id, agenciaSolicitacoes.clienteId))
    .where(eq(agenciaClientes.storeId, storeId))
    .orderBy(agenciaSolicitacoes.createdAt);

  if (solicitacoesList.length === 0) {
    return (
      <div className="ds-card ds-card--flush p-6">
        <EmptyState title="Nenhum chamado aberto" description="Acompanhe solicitações e mensagens dos clientes." action={<Link href="/cliente/chamados?novo=1" className="ds-btn ds-btn--secondary">Nova solicitação</Link>} />
      </div>
    );
  }

  const columns: Column<(typeof solicitacoesList)[number]>[] = [
    { key: "tipo", header: "Tipo", cell: (s) => <Badge tone={s.tipo === "PEDIDO" ? "info" : s.tipo === "IDEIA" ? "success" : "warning"}>{s.tipo}</Badge> },
    { key: "texto", header: "Descrição", cell: (s) => <span className="truncate max-w-xs">{s.texto}</span> },
    { key: "situacao", header: "Situação", cell: (s) => <Badge tone={s.situacao === "ABERTA" ? "warning" : s.situacao === "EM_ANDAMENTO" ? "info" : s.situacao === "RESPONDIDA" ? "success" : "neutral"}>{s.situacao}</Badge> },
    { key: "respondidaEm", header: "Respondida", cell: (s) => <span>{s.respondidaEm ? new Date(s.respondidaEm).toLocaleDateString("pt-BR") : "—"}</span> },
    { key: "createdAt", header: "Aberto em", cell: (s) => <span>{new Date(s.createdAt).toLocaleDateString("pt-BR")}</span> },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Meus Chamados</h2>
      <p className="text-sm text-muted-foreground">Solicitações e mensagens dos clientes.</p>
      <DataTable rows={solicitacoesList} columns={columns} rowKey={(s) => s.id} />
    </div>
  );
}
