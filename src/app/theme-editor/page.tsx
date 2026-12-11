import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { PageHeader } from "@/components/app/page-header";
import { ThemeEditorV2ModeSwitch } from "@/components/theme-editor/v2";
import { perfilAtual } from "@/lib/perfil-loja-server";
import { ThemeEditor } from "@/components/theme-editor/editor";
import { getDb } from "@/db/client";
import { editingContextFor } from "@/lib/themes/license";
import { draftRevisions } from "@/lib/themes/store";
import { serializeContext } from "@/lib/themes/policy";
import { requireStoreAdmin } from "@/lib/require-session";
import { getStorefront, getStorefrontCatalog } from "@/lib/queries/storefront";
import { resolveGlobals, resolveTemplate } from "@/lib/themes/store";
import type { Doc } from "@/lib/themes/editor-state";
import { formatBRL } from "@/lib/money";
import { CHAVE_PAGINA, listarPaginas, modeloDaPagina, revisoesDasPaginas } from "@/lib/business/paginas";
import { lojaFechadaNaVitrine } from "@/lib/business/vitrine";
import { PAGE_LABEL } from "@/lib/themes/types";
import { defaultThemeSettings } from "@/lib/queries/merchant";
import { LuisStorefrontPanel, luisStorefrontValues } from "@/components/theme-editor/luis-storefront-panel";
import { themeSettings } from "@/db/schema";

export const dynamic = "force-dynamic";

const OFFER_NAME = { DROP_MANUAL: "oferta Drop manual", STORE_SUBDOMAIN: "Loja SuperDrop", STORE_OWN: "Loja própria" } as const;

export default async function ThemeEditorPage({ searchParams }: { searchParams: Promise<{ pagina?: string }> }) {
  const session = await requireStoreAdmin();
  const store = session.store!;
  // Drop manual não tem loja virtual: leva para os serviços, onde está o upgrade.
  if (!(await perfilAtual(store.id)).pode.storefront) redirect("/merchant/services?pedir=upgrade-loja-superdrop");
  const isLuisStore = store.slug === (process.env.LUIS_SLUG ?? "luis-fornecedor");
  const db = await getDb();
  if (isLuisStore) {
    const settingsRow = await db.query.themeSettings.findFirst({ where: eq(themeSettings.storeId, store.id) });
    const settings = settingsRow?.settings ?? defaultThemeSettings();
    return (
      <>
        <PageHeader title="Aparência da loja" description="Atualize a marca, o logotipo, as cores e o destaque da vitrine Luis." />
        <LuisStorefrontPanel mode="appearance" initial={luisStorefrontValues(store, settings)} logoUrl={store.logoUrl} slug={store.slug} />
      </>
    );
  }
  const sf = await getStorefront(store.slug);
  const catalog = await getStorefrontCatalog(store.id);
  const gDraft = await resolveGlobals(db, store, { draft: true }); const gPub = await resolveGlobals(db, store);
  const kinds = ["home", "product", "collection", "cart"] as const;
  const drafts = await Promise.all(kinds.map((k) => resolveTemplate(db, store, k, { draft: true })));
  const pubs = await Promise.all(kinds.map((k) => resolveTemplate(db, store, k)));
  const pages = (list: typeof drafts, rascunho: boolean): Doc["pages"] => ({ home: list[0]!.template, product: list[1]!.template, collection: list[2]!.template, cart: list[3]!.template, ...Object.fromEntries(livres.map((p) => [CHAVE_PAGINA(p.id), modeloDaPagina(p, rascunho)])) });
  const ctx = serializeContext(await editingContextFor(db, store));
  // Páginas livres do site (NB2, D307): entram no seletor de páginas com o nome de cada uma (as arquivadas não).
  const livres = (await listarPaginas(db, store.id)).filter((p) => !p.arquivadaEm);
  const revisions = { ...(await draftRevisions(db, store.id)), ...(await revisoesDasPaginas(db, store.id)) };
  const semLoja = await lojaFechadaNaVitrine(store.id);
  const fixas = semLoja ? { home: "Página inicial" } : { ...PAGE_LABEL };
  const pageLabels: Record<string, string> = { ...fixas, ...Object.fromEntries(livres.map((p) => [CHAVE_PAGINA(p.id), `${p.titulo} (/${p.slug})`])) };
  const firstProduct = catalog[0]?.product.slug;
  const previewPaths = { home: `/store/${store.slug}`, product: firstProduct ? `/store/${store.slug}/product/${firstProduct}` : `/store/${store.slug}/catalog`, collection: `/store/${store.slug}/catalog`, cart: `/store/${store.slug}/cart` };
  return (
    <ThemeEditorV2ModeSwitch storeName={store.name} slug={store.slug} whatsapp={store.whatsapp} initialHeroDesktop={null}>
      <ThemeEditor
        logoUrl={store.logoUrl} storeName={store.name} slug={store.slug} offerName={OFFER_NAME[store.offer]}
        initial={{ pages: pages(drafts, true), globals: gDraft.globals }} published={{ pages: pages(pubs, false), globals: gPub.globals }} previewPaths={{ ...previewPaths, ...Object.fromEntries(livres.map((p) => [CHAVE_PAGINA(p.id), `/store/${store.slug}/${p.slug}`])) }}
        pageLabels={pageLabels} initialPage={(await searchParams).pagina}
        policy={ctx} revisions={revisions} upgradeHref="/merchant/templates"
        picker={{ products: catalog.map((c) => ({ id: c.product.id, label: c.product.name, sublabel: formatBRL(c.storeProduct.priceCents) })), categories: (sf?.categories ?? []).map((c) => ({ id: c.id, label: c.name })) }}
      />
    </ThemeEditorV2ModeSwitch>
  );
}
