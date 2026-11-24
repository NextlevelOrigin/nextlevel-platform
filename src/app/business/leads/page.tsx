import Link from "next/link";
import { requireRole } from "@/lib/require-session";
import { assertCanAccess } from "@/lib/domain/access";
import { getDb } from "@/db/client";
import { agenciaClientes, agenciaOportunidades } from "@/db/schema";
import { eq } from "drizzle-orm";
import { DataTable, type Column } from "@/components/app/data-table";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/app/empty-state";
import { formatBRL } from "@/lib/money";

export const dynamic = "force-dynamic";

export default async function Leads() {
  const session = await requireRole("STORE_OWNER");
  if (!session.actor.storeId) throw new Error("Loja não encontrada");
  assertCanAccess(session.actor, { storeId: session.actor.storeId });

  const db = await getDb();
  const storeId = session.actor.storeId;

  const leadsList = await db.select({
    id: agenciaOportunidades.id,
    agenciaId: agenciaOportunidades.agenciaId,
    empresa: agenciaOportunidades.empresa,
    contatoNome: agenciaOportunidades.contatoNome,
    whatsapp: agenciaOportunidades.whatsapp,
    email: agenciaOportunidades.email,
    segmento: agenciaOportunidades.segmento,
    origem: agenciaOportunidades.origem,
    servicos: agenciaOportunidades.servicos,
    valorPropostoCents: agenciaOportunidades.valorPropostoCents,
    etapa: agenciaOportunidades.etapa,
    motivoPerda: agenciaOportunidades.motivoPerda,
    responsavelId: agenciaOportunidades.responsavelId,
    ultimoContatoEm: agenciaOportunidades.ultimoContatoEm,
    proximaAtividade: agenciaOportunidades.proximaAtividade,
    proximaAtividadeEm: agenciaOportunidades.proximaAtividadeEm,
    observacoes: agenciaOportunidades.observacoes,
    clienteId: agenciaOportunidades.clienteId,
    canal: agenciaOportunidades.canal,
    utmSource: agenciaOportunidades.utmSource,
    utmMedium: agenciaOportunidades.utmMedium,
    utmCampaign: agenciaOportunidades.utmCampaign,
    clickIds: agenciaOportunidades.clickIds,
    origemSite: agenciaOportunidades.origemSite,
    pagina: agenciaOportunidades.pagina,
    mensagem: agenciaOportunidades.mensagem,
    chaveEnvio: agenciaOportunidades.chaveEnvio,
    createdAt: agenciaOportunidades.createdAt,
    updatedAt: agenciaOportunidades.updatedAt,
  }).from(agenciaOportunidades)
    .innerJoin(agenciaClientes, eq(agenciaClientes.agenciaId, agenciaOportunidades.agenciaId))
    .where(eq(agenciaClientes.storeId, storeId))
    .orderBy(agenciaOportunidades.createdAt);

  if (leadsList.length === 0) {
    return (
      <div className="ds-card ds-card--flush p-6">
        <EmptyState title="Nenhuma lead registrada" description="Contatos capturados pela página de captação." action={<Link href="/business/leads?novo=1" className="ds-btn ds-btn--secondary">Novos contatos</Link>} />
      </div>
    );
  }

  const columns: Column<(typeof leadsList)[number]>[] = [
    { key: "estado", header: "Estado", cell: (l) => <Badge tone={l.etapa === "PROSPECCAO" ? "info" : l.etapa === "CONTATO" ? "warning" : l.etapa === "PROPOSTA" || l.etapa === "FECHADO" ? "success" : "danger"}>{l.etapa}</Badge> },
    { key: "contatoNome", header: "Contato", cell: (c) => <span>{c.contatoNome || c.empresa || "—"}</span> },
    { key: "valorPropostoCents", header: "Valor proposto", cell: (c) => <span>{formatBRL(c.valorPropostoCents ?? 0)}</span> },
    { key: "origem", header: "Origem", cell: (c) => <span>{c.origem}</span> },
    { key: "responsavelId", header: "Responsável", cell: (c) => <span>{c.responsavelId || "—"}</span> },
    { key: "proximaAtividadeEm", header: "Próximo atividade", cell: (c) => <span>{c.proximaAtividadeEm || "—"}</span> },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Leads</h2>
      <p className="text-sm text-muted-foreground">Kanban simples: novo ? contato ? proposta ? cliente.</p>
      <DataTable rows={leadsList} columns={columns} rowKey={(l) => l.id} />
    </div>
  );
}
