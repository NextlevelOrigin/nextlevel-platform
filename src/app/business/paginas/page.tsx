import Link from "next/link";
import { requireRole } from "@/lib/require-session";
import { assertCanAccess } from "@/lib/domain/access";
import { getDb } from "@/db/client";
import { paginasSite } from "@/db/schema";
import { eq } from "drizzle-orm";
import { DataTable, type Column } from "@/components/app/data-table";
import { EmptyState } from "@/components/app/empty-state";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function Paginas() {
  const session = await requireRole("STORE_OWNER");
  if (!session.actor.storeId) throw new Error("Loja não encontrada");
  assertCanAccess(session.actor, { storeId: session.actor.storeId });

  const db = await getDb();
  const storeId = session.actor.storeId;

  const paginasList = await db.select({
    id: paginasSite.id,
    slug: paginasSite.slug,
    tipo: paginasSite.tipo,
    titulo: paginasSite.titulo,
    publicadaEm: paginasSite.publicadaEm,
    indexar: paginasSite.indexar,
    noMenu: paginasSite.noMenu,
    ordem: paginasSite.ordem,
    createdBy: paginasSite.createdBy,
    createdAt: paginasSite.createdAt,
    updatedAt: paginasSite.updatedAt,
  }).from(paginasSite).where(eq(paginasSite.storeId, storeId)).orderBy(paginasSite.createdAt);

  if (paginasList.length === 0) {
    return (
      <div className="ds-card ds-card--flush p-6">
        <EmptyState title="Nenhuma página registrada" description="Crie páginas de captação e venda para seu negócio." action={<Link href="/business/paginas?novo=1" className="ds-btn ds-btn--secondary">Nova página</Link>} />
      </div>
    );
  }

  const columns: Column<(typeof paginasList)[number]>[] = [
    { key: "titulo", header: "Título", cell: (p) => <span className="font-medium">{p.titulo}</span> },
    { key: "slug", header: "Slug", cell: (p) => <span className="font-mono text-xs">{p.slug}</span> },
    { key: "tipo", header: "Tipo", cell: (p) => <Badge tone={p.tipo === "LIVRE" ? "success" : "info"}>{p.tipo}</Badge> },
    { key: "ordem", header: "Ordem", cell: (p) => <span>{p.ordem}</span> },
    { key: "noMenu", header: "No menu", cell: (p) => <span>{String(p.noMenu) === "true" ? "Sim" : "Não"}</span> },
    { key: "publicadaEm", header: "Publicado em", cell: (p) => <span>{p.publicadaEm ? new Date(String(p.publicadaEm)).toLocaleDateString("pt-BR") : "—"}</span> },
    { key: "createdAt", header: "Criado", cell: (p) => <span>{new Date(String(p.createdAt)).toLocaleDateString("pt-BR")}</span> },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Páginas do Site</h2>
        <Link href="/business/paginas?novo=1" className="ds-btn ds-btn--secondary">Nova página</Link>
      </div>
      <DataTable rows={paginasList} columns={columns} rowKey={(p) => p.id} />
    </div>
  );
}
