import Link from "next/link";
import { requireRole } from "@/lib/require-session";
import { assertCanAccess } from "@/lib/domain/access";
import { getDb } from "@/db/client";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { EmptyState } from "@/components/app/empty-state";

export const dynamic = "force-dynamic";

export default async function Dados() {
  const session = await requireRole("STORE_OWNER");
  if (!session.actor.storeId) throw new Error("Loja não encontrada");
  assertCanAccess(session.actor, { storeId: session.actor.storeId });

  const db = await getDb();
  const storeId = session.actor.storeId;

  const user = await db.select({
    id: users.id,
    name: users.name,
    email: users.email,
    role: users.role,
  }).from(users).where(eq(users.id, session.actor.userId)).limit(1);

  const u = user[0];

  if (!u) {
    return (
      <div className="ds-card ds-card--flush p-6">
        <EmptyState title="Perfil não encontrado" description="Dados do usuário não localizados." action={<Link href="/cliente/dados?editar=1" className="ds-btn ds-btn--secondary">Editar perfil</Link>} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Meus Dados</h2>
        <Link href="/cliente/dados?editar=1" className="ds-btn ds-btn--secondary">Editar perfil</Link>
      </div>
      <div className="ds-card ds-card--flush p-4 space-y-3">
        <div className="grid gap-2 sm:grid-cols-2">
          <div><label className="text-sm text-muted-foreground">Nome</label><p className="font-medium">{u.name}</p></div>
          <div><label className="text-sm text-muted-foreground">Email</label><p className="font-mono">{u.email}</p></div>
          <div><label className="text-sm text-muted-foreground">Tipo</label><p>{u.role}</p></div>
          <div><label className="text-sm text-muted-foreground">ID da Loja</label><p className="font-mono">{storeId}</p></div>
        </div>
        <Link href="/cliente/dados?editar=1" className="ds-btn ds-btn--secondary">Alterar dados</Link>
      </div>
    </div>
  );
}
