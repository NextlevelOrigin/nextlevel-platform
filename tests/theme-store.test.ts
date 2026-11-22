import { beforeAll, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import { runMigrations } from "@/db/migrate";
import { stores, themeSettings } from "@/db/schema";
import { DomainError, ForbiddenError } from "@/lib/domain/errors";
import { discardDraft, listVersions, publishAllDrafts, publishGlobals, publishTemplate, resolveGlobals, resolveTemplate, restoreVersion, saveGlobalsDraft, saveTemplateDraft } from "@/lib/themes/store";
import { addSection, moveSection, setSetting, templateFromLegacy } from "@/lib/themes/template";
import { sectionSchema } from "@/lib/themes/sections";
import type { Template } from "@/lib/themes/types";
import { freshDb } from "./setup";

let ctx: Awaited<ReturnType<typeof freshDb>>;
beforeAll(async () => { ctx = await freshDb(); });
const store = async (id: string) => (await ctx.db.query.stores.findFirst({ where: eq(stores.id, id) }))!;

/**
 * A composição da home muda conforme a família do tema (destaque pode ser `hero`, `hero-banner`,
 * `jersey-hero`…) e alguns destaques guardam o texto em **blocos**, não em ajustes da seção.
 * Os testes de gravação não podem depender de um id específico: escolhem a primeira seção que tenha,
 * de fato, um campo de texto/URL no schema dela.
 */
function textTarget(t: Template): { id: string; field: string; max: number } {
  for (const id of t.order) {
    const s = t.sections[id]!;
    const def = sectionSchema(s.type)?.settings.find((d) => d.type === "text" || d.type === "textarea");
    if (def) return { id, field: def.id, max: def.maxLength ?? 120 };
  }
  throw new Error("A página não tem campo de texto para testar.");
}
function urlTarget(t: Template): { id: string; field: string } {
  for (const id of t.order) {
    const s = t.sections[id]!;
    const def = sectionSchema(s.type)?.settings.find((d) => d.type === "url");
    if (def) return { id, field: def.id };
  }
  throw new Error("A página não tem campo de URL para testar.");
}
/** Lê e grava o texto de teste sempre no mesmo alvo, sem depender da composição do tema. */
const textoDaHome = (t: Template) => { const x = textTarget(t); return String(t.sections[x.id]!.settings[x.field] ?? ""); };
const comTexto = (t: Template, valor: string) => { const x = textTarget(t); return setSetting(t, x.id, x.field, valor); };

describe("motor de temas: leitura", () => {
  it("loja nova nasce com o tema grátis da família instalado, e o modelo legado continua convertível", async () => {
    const s = await store(ctx.seed.stores.mantos.id);
    const legacy = (await ctx.db.query.themeSettings.findFirst({ where: eq(themeSettings.storeId, s.id) }))!.settings;
    const r = await resolveTemplate(ctx.db, s, "home");
    // D237: loja Commerce sem nada salvo recebe o tema grátis completo, publicado — não cai no modelo legado.
    expect(r.source).toBe("published"); expect(r.template.order.length).toBeGreaterThan(0);
    expect(templateFromLegacy(legacy).order.length).toBeGreaterThan(0);
    const g = await resolveGlobals(ctx.db, s);
    expect(g.source).toBe("published"); expect(g.globals.header.order).toEqual(expect.arrayContaining(["announcement", "header"]));
  });
  it("a migração pode rodar de novo sem efeito", async () => { await runMigrations(ctx.db); await runMigrations(ctx.db); });
  it("o carrinho padrão tem sua seção e a página sem seções cadastradas cai no padrão", async () => { expect((await resolveTemplate(ctx.db, await store(ctx.seed.stores.mantos.id), "cart")).template.order).toEqual(["cart", "seals"]); });
});

describe("rascunho, publicação e histórico (Loja própria)", () => {
  const A = () => ctx.actors.mantos; const id = () => ctx.seed.stores.mantos.id;
  it("rascunho só aparece na prévia; publicar troca o que o público vê", async () => {
    const s = await store(id()); const base = (await resolveTemplate(ctx.db, s, "home")).template;
    const edited = comTexto(base, "Coleção nova 25/26");
    await saveTemplateDraft(ctx.db, A(), id(), "home", edited);
    expect(textoDaHome((await resolveTemplate(ctx.db, s, "home")).template)).not.toBe("Coleção nova 25/26");
    const preview = await resolveTemplate(ctx.db, s, "home", { draft: true }); expect(preview.source).toBe("draft"); expect(textoDaHome(preview.template)).toBe("Coleção nova 25/26");
    expect((await publishTemplate(ctx.db, A(), id(), "home")).published).toBe(true);
    const live = await resolveTemplate(ctx.db, s, "home"); expect(live.source).toBe("published"); expect(textoDaHome(live.template)).toBe("Coleção nova 25/26"); expect(live.hasDraft).toBe(false);
    expect((await publishTemplate(ctx.db, A(), id(), "home")).published).toBe(false);
  });
  it("Loja própria pode mudar a estrutura (adicionar e reordenar seções)", async () => {
    const s = await store(id()); const cur = (await resolveTemplate(ctx.db, s, "home")).template;
    const { template } = addSection(cur, "rich-text", { region: "content", page: "home", index: 1 });
    const moved = moveSection(template, "grid", 0);
    const r = await saveTemplateDraft(ctx.db, A(), id(), "home", moved);
    expect(r.template.order[0]).toBe("grid"); expect(r.template.order).toContain("rich-text");
  });
  it("o histórico guarda as publicações e uma versão antiga volta para o rascunho", async () => {
    const s = await store(id());
    for (const t of ["Um", "Dois"]) { const cur = (await resolveTemplate(ctx.db, s, "home", { draft: true })).template; await saveTemplateDraft(ctx.db, A(), id(), "home", comTexto(cur, t)); await publishTemplate(ctx.db, A(), id(), "home", `Título ${t}`); }
    const versions = await listVersions(ctx.db, A(), id(), "home"); expect(versions.length).toBeGreaterThanOrEqual(3);
    const old = versions.find((v) => v.label === "Título Um")!; await restoreVersion(ctx.db, A(), id(), old.id);
    const draft = await resolveTemplate(ctx.db, s, "home", { draft: true }); expect(draft.source).toBe("draft"); expect(textoDaHome(draft.template)).toBe("Um");
    expect(textoDaHome((await resolveTemplate(ctx.db, s, "home")).template)).toBe("Dois");
    await discardDraft(ctx.db, A(), id(), "home"); expect((await resolveTemplate(ctx.db, s, "home", { draft: true })).source).toBe("published");
  });
  it("guarda só as últimas 20 versões", async () => {
    const s = await store(id());
    for (let i = 0; i < 24; i++) { const cur = (await resolveTemplate(ctx.db, s, "home", { draft: true })).template; await saveTemplateDraft(ctx.db, A(), id(), "home", comTexto(cur, `v${i}`)); await publishTemplate(ctx.db, A(), id(), "home"); }
    expect((await listVersions(ctx.db, A(), id(), "home")).length).toBe(20);
  });
  it("estilo global: publicar atualiza as cores da loja", async () => {
    const s = await store(id()); const g = (await resolveGlobals(ctx.db, s)).globals;
    await saveGlobalsDraft(ctx.db, A(), id(), { ...g, style: { ...g.style, primary: "#7c2d12", accent: "#ca8a04", radius: 8 } });
    await publishGlobals(ctx.db, A(), id());
    const after = await store(id()); expect(after.primaryColor).toBe("#7c2d12"); expect(after.accentColor).toBe("#ca8a04");
    expect((await resolveGlobals(ctx.db, after)).globals.style.radius).toBe(8);
  });
});

describe("regras por oferta e por dono", () => {
  const A = () => ctx.actors.arena; const id = () => ctx.seed.stores.arena.id;
  it("Loja SuperDrop com o tema grátis (N1) edita textos, cores e fontes, mas não a estrutura nem cantos/botões", async () => {
    const s = await store(id()); const cur = (await resolveTemplate(ctx.db, s, "home")).template;
    await saveTemplateDraft(ctx.db, A(), id(), "home", comTexto(cur, "Arena 10 oficial"));
    await expect(saveTemplateDraft(ctx.db, A(), id(), "home", addSection(cur, "rich-text", { region: "content", page: "home" }).template)).rejects.toMatchObject({ code: "THEME_LOCKED" });
    await expect(saveTemplateDraft(ctx.db, A(), id(), "home", moveSection(cur, "grid", 0))).rejects.toBeInstanceOf(DomainError);
    const g = (await resolveGlobals(ctx.db, s)).globals;
    await saveGlobalsDraft(ctx.db, A(), id(), { ...g, style: { ...g.style, primary: "#1d4ed8" } });
    await saveGlobalsDraft(ctx.db, A(), id(), { ...g, style: { ...g.style, primary: "#1d4ed8", headingFont: "elegante" } });
    await expect(saveGlobalsDraft(ctx.db, A(), id(), { ...g, style: { ...g.style, primary: "#1d4ed8", headingFont: "elegante", radius: 4 } })).rejects.toMatchObject({ code: "THEME_LOCKED" });
  });
  it("outra loja não edita o tema alheio; o Master pode", async () => {
    const mantos = ctx.seed.stores.mantos.id; const cur = (await resolveTemplate(ctx.db, await store(mantos), "home")).template;
    await expect(saveTemplateDraft(ctx.db, ctx.actors.arena, mantos, "home", cur)).rejects.toBeInstanceOf(ForbiddenError);
    await expect(publishTemplate(ctx.db, ctx.actors.arena, mantos, "home")).rejects.toBeInstanceOf(ForbiddenError);
    await saveTemplateDraft(ctx.db, ctx.actors.master, mantos, "home", cur);
  });
  it("o fornecedor não edita tema de loja", async () => {
    const cur = (await resolveTemplate(ctx.db, await store(id()), "home")).template;
    await expect(saveTemplateDraft(ctx.db, ctx.actors.supplier, id(), "home", cur)).rejects.toBeInstanceOf(ForbiddenError);
  });
  it("conteúdo malicioso é corrigido, nunca gravado", async () => {
    const cur = (await resolveTemplate(ctx.db, await store(id()), "home", { draft: true })).template;
    const tx = textTarget(cur); const ux = urlTarget(cur);
    const evil = structuredClone(cur);
    evil.sections[ux.id]!.settings[ux.field] = "javascript:alert(1)";
    evil.sections[tx.id]!.settings[tx.field] = "x".repeat(5000);
    const r = await saveTemplateDraft(ctx.db, A(), id(), "home", evil);
    const url = String(r.template.sections[ux.id]!.settings[ux.field]);
    expect(url).not.toContain("javascript:"); expect(url.startsWith("/") || url.startsWith("https://")).toBe(true);
    expect(String(r.template.sections[tx.id]!.settings[tx.field]).length).toBeLessThanOrEqual(tx.max);
  });
});

describe("FV: publicação atômica de todos os rascunhos", () => {
  const A = () => ctx.actors.mantos; const id = () => ctx.seed.stores.mantos.id;
  it("publica páginas e estilo juntos, com histórico; sem rascunho não faz nada", async () => {
    const s = await store(id());
    const home = (await resolveTemplate(ctx.db, s, "home")).template; const cart = (await resolveTemplate(ctx.db, s, "cart")).template;
    await saveTemplateDraft(ctx.db, A(), id(), "home", comTexto(home, "Atômico 1"));
    await saveTemplateDraft(ctx.db, A(), id(), "cart", cart);
    const g = (await resolveGlobals(ctx.db, s, { draft: true })).globals; await saveGlobalsDraft(ctx.db, A(), id(), { ...g, style: { ...g.style, accent: "#123456" } });
    const r = await publishAllDrafts(ctx.db, A(), id(), "Teste");
    expect(r).toEqual({ pages: 2, globals: true });
    const live = await resolveTemplate(ctx.db, s, "home"); expect(live.source).toBe("published"); expect(textoDaHome(live.template)).toBe("Atômico 1"); expect(live.hasDraft).toBe(false);
    expect((await resolveGlobals(ctx.db, s)).globals.style.accent).toBe("#123456"); expect((await store(id())).accentColor).toBe("#123456");
    expect((await listVersions(ctx.db, A(), id(), "home")).some((v) => v.label === "Teste")).toBe(true);
    expect(await publishAllDrafts(ctx.db, A(), id())).toEqual({ pages: 0, globals: false });
  });
  it("quem não é editor da loja não publica nada", async () => {
    await expect(publishAllDrafts(ctx.db, ctx.actors.supplier, id())).rejects.toBeInstanceOf(ForbiddenError);
  });
});
