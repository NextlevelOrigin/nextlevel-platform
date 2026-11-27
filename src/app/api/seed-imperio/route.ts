import { NextResponse } from "next/server";
import { getDb } from "@/db/client";
import { seedImperioStore, IMPERIO } from "@/db/seed-imperio";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** Prepara a loja Império Maia no banco atual. Idempotente; protegida por SEED_TOKEN quando ele existe. */
export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token");
  const expected = process.env.SEED_TOKEN;
  if (expected && token !== expected) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  try {
    const db = await getDb();
    const log = await seedImperioStore(db);
    return NextResponse.json({ ok: true, log, storeUrl: `/store/${IMPERIO.storeSlug}` });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : String(error) }, { status: 500 });
  }
}
