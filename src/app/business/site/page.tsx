import Link from "next/link";
import { requireRole } from "@/lib/require-session";
import { assertCanAccess } from "@/lib/domain/access";
import { getDb } from "@/db/client";
import { stores } from "@/db/schema";
import { eq } from "drizzle-orm";
import { EmptyState } from "@/components/app/empty-state";

export const dynamic = "force-dynamic";

export default async function Site() {
  const session = await requireRole("STORE_OWNER");
  if (!session.actor.storeId) throw new Error("Loja não encontrada");
  assertCanAccess(session.actor, { storeId: session.actor.storeId });

  const db = await getDb();
  const storeId = session.actor.storeId;

  const rows = await db.select({
    id: stores.id,
    name: stores.name,
    slug: stores.slug,
    status: stores.status,
    offer: stores.offer,
    formato: stores.formato,
    customDomain: stores.customDomain,
    whatsapp: stores.whatsapp,
    instagram: stores.instagram,
    primaryColor: stores.primaryColor,
    accentColor: stores.accentColor,
    publishedAt: stores.publishedAt,
    trialEndsAt: stores.trialEndsAt,
    paidUntil: stores.paidUntil,
  }).from(stores).where(eq(stores.id, storeId)).limit(1);

  const s = rows[0];

  if (!s) {
    return (
      <div className="ds-card ds-card--flush p-6">
        <EmptyState title="Configuração não encontrada" description="Dados da loja não localizados." action={<Link href="/business/site?config=1" className="ds-btn ds-btn--secondary">Configurar</Link>} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Configurações do Site</h2>
      <p className="text-sm text-muted-foreground">Gerencie domínio, tema e identidade visual.</p>
      <div className="ds-card ds-card--flush p-4 space-y-3">
        <div className="grid gap-2 sm:grid-cols-2">
          <div><label className="text-sm text-muted-foreground">Nome</label><p className="font-medium">{s.name}</p></div>
          <div><label className="text-sm text-muted-foreground">Slug</label><p className="font-mono">{s.slug}</p></div>
          <div><label className="text-sm text-muted-foreground">Domínio</label><p>{s.customDomain || "—"}</p></div>
          <div><label className="text-sm text-muted-foreground">Oferta</label><p>{s.offer}</p></div>
          <div><label className="text-sm text-muted-foreground">Formato</label><p>{s.formato}</p></div>
          <div><label className="text-sm text-muted-foreground">Status</label><p className="capitalize">{s.status}</p></div>
          <div><label className="text-sm text-muted-foreground">Publicado em</label><p>{s.publishedAt ? new Date(s.publishedAt).toLocaleDateString("pt-BR") : "—"}</p></div>
          <div><label className="text-sm text-muted-foreground">Pago até</label><p>{s.paidUntil ? new Date(s.paidUntil).toLocaleDateString("pt-BR") : "—"}</p></div>
        </div>
        <Link href="/business/site?editar=1" className="ds-btn ds-btn--secondary">Editar configurações</Link>
      </div>
    </div>
  );
}
