/**
 * Cria/atualiza a loja Império Maia (semijoias), catálogo e tema no banco configurado.
 * Uso: npx tsx scripts/seed-imperio-maia.ts
 * Idempotente: pode rodar quantas vezes quiser.
 */
import { createDatabase, resolveDatabaseUrl } from "../src/db/client";
import { runMigrations } from "../src/db/migrate";
import { seedImperioStore, IMPERIO } from "../src/db/seed-imperio";

async function main() {
  const url = resolveDatabaseUrl();
  console.log(`→ banco: ${url.replace(/:\/\/[^@]+@/, "://***@")}`);
  const handle = await createDatabase(url);
  await runMigrations(handle.db);
  const log = await seedImperioStore(handle.db);
  for (const line of log) console.log(`✔ ${line}`);
  console.log(`✔ vitrine: /store/${IMPERIO.storeSlug}`);
  await handle.close();
}

main().catch((e) => { console.error(e); process.exit(1); });
