import { eq } from "drizzle-orm";
import type { Database } from "@/db/client";
import { platformSettings } from "@/db/schema";
import { z } from "zod";

const BLING_APP_KEY = "bling_app_credentials";

const blingAppCredentialSchema = z.object({
  clientId: z.string().min(1, "clientId é obrigatório"),
  clientSecret: z.string().min(1, "clientSecret é obrigatório"),
});

export type BlingAppCredentials = z.infer<typeof blingAppCredentialSchema>;

export async function getBlingAppCredentials(db: Database): Promise<BlingAppCredentials | null> {
  // 1. Tenta ler das configurações da plataforma (configurável via painel Master)
  const row = await db.query.platformSettings.findFirst({
    where: eq(platformSettings.key, BLING_APP_KEY),
  });
  if (row) {
    const parsed = blingAppCredentialSchema.safeParse(row.value);
    if (parsed.success) return parsed.data;
  }

  // 2. Fallback para variáveis de ambiente (Render)
  const clientId = process.env.BLING_CLIENT_ID;
  const clientSecret = process.env.BLING_CLIENT_SECRET;
  if (clientId && clientSecret) return { clientId, clientSecret };

  return null;
}