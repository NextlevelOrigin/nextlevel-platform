import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { applyThemeToStore } from "@/lib/themes/install";

const db = {
  store: {
    findUnique: (args: { where: { id: string } }) => prisma.store.findUnique(args),
    update: (args: { where: { id: string }; data: { themeKey: string; templates: string } }) =>
      prisma.store.update(args),
  },
};

export async function GET(req: Request) {
  const token = new URL(req.url).searchParams.get("token");
  if (!token || token !== process.env.SEED_TOKEN) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  try {
    const store = await prisma.store.findUnique({ where: { slug: "imperio-maia-semi-joias" } });
    if (!store) return NextResponse.json({ error: "store not found" }, { status: 404 });
    await applyThemeToStore(db, store.id, "imperio-maia");
    return NextResponse.json({ ok: true, storeId: store.id });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
