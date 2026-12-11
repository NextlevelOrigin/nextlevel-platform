"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ImagePlus, Save } from "lucide-react";
import { toast } from "sonner";
import { updateLuisStorefrontAction } from "@/app/actions/merchant";
import { setStoreLogoAction } from "@/app/actions/assets";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MediaLibraryProvider, useMediaLibrary } from "@/components/theme-editor/media-library";
import type { ThemeSettingsData } from "@/db/schema";

export type LuisStorefrontValues = {
  name: string;
  tagline: string;
  primaryColor: string;
  accentColor: string;
  backgroundColor: string;
  surfaceColor: string;
  textColor: string;
  mutedColor: string;
  announcement: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCta: string;
  heroCtaHref: string;
  heroImageUrl: string;
};

export function luisStorefrontValues(
  store: { name: string; tagline: string | null; primaryColor: string; accentColor: string },
  settings: ThemeSettingsData,
): LuisStorefrontValues {
  return {
    name: store.name,
    tagline: store.tagline ?? "",
    primaryColor: store.primaryColor,
    accentColor: store.accentColor,
    backgroundColor: settings.luis?.backgroundColor ?? "#F8FAFC",
    surfaceColor: settings.luis?.surfaceColor ?? "#FFFFFF",
    textColor: settings.luis?.textColor ?? "#0F172A",
    mutedColor: settings.luis?.mutedColor ?? "#64748B",
    announcement: settings.announcement,
    heroBadge: settings.luis?.heroBadge ?? "Campanha de Fim de Ano • Loja L2099 (Brás)",
    heroTitle: settings.heroTitle || "Boas festas com Luis fornecedor",
    heroSubtitle: settings.heroSubtitle || "Luis e Andreza desejam excelentes vendas e um fim de ano próspero.",
    heroCta: settings.heroCta || "Ver Árabes, Cremes & Bodysplash",
    heroCtaHref: settings.luis?.heroCtaHref ?? "#departments-container",
    heroImageUrl: settings.luis?.heroImageUrl ?? "",
  };
}

export function LuisStorefrontPanel({
  mode,
  initial,
  logoUrl,
  slug,
}: {
  mode: "appearance" | "banners";
  initial: LuisStorefrontValues;
  logoUrl: string | null;
  slug: string;
}) {
  return <MediaLibraryProvider><Panel mode={mode} initial={initial} logoUrl={logoUrl} slug={slug} /></MediaLibraryProvider>;
}

function Panel({ mode, initial, logoUrl, slug }: { mode: "appearance" | "banners"; initial: LuisStorefrontValues; logoUrl: string | null; slug: string }) {
  const router = useRouter();
  const pick = useMediaLibrary();
  const [values, setValues] = React.useState(initial);
  const [logo, setLogo] = React.useState(logoUrl);
  const [pending, start] = React.useTransition();
  const [previewVersion, setPreviewVersion] = React.useState(0);
  const isAppearance = mode === "appearance";
  const title = isAppearance ? "Marca e aparência do tema Luis" : "Destaque da página inicial";

  const update = (key: keyof LuisStorefrontValues, value: string) => setValues((current) => ({ ...current, [key]: value }));
  const image = async (target: "logo" | "hero") => {
    const url = await pick?.({ minWidth: target === "logo" ? 320 : 960 });
    if (!url) return;
    if (target === "hero") {
      update("heroImageUrl", url);
      return;
    }
    const result = await setStoreLogoAction(url);
    if (!result.ok) { toast.error(result.error); return; }
    setLogo(url);
    toast.success("Logo atualizada");
    router.refresh();
  };

  return (
    <>
    <section className="mb-6 rounded-xl border border-border bg-surface p-4 sm:p-5" aria-labelledby={`luis-panel-${mode}`}>
      <div className="mb-4">
        <h2 id={`luis-panel-${mode}`} className="text-lg font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Estas alterações são aplicadas à vitrine Twig do Luis, sem mexer nos outros temas ou lojas.
        </p>
      </div>
      <form className="grid gap-4 sm:grid-cols-2" onSubmit={(event) => {
        event.preventDefault();
        start(async () => {
          const result = await updateLuisStorefrontAction(values);
          if (!result.ok) { toast.error(result.error); return; }
          toast.success("Vitrine do Luis atualizada");
          setPreviewVersion((version) => version + 1);
          router.refresh();
        });
      }}>
        {isAppearance ? (
          <>
            <label className="grid gap-1 text-sm"><span className="font-medium">Nome da marca</span><Input value={values.name} maxLength={100} onChange={(event) => update("name", event.target.value)} required /></label>
            <label className="grid gap-1 text-sm"><span className="font-medium">Assinatura da unidade</span><Input value={values.tagline} maxLength={80} onChange={(event) => update("tagline", event.target.value)} /></label>
            <div className="sm:col-span-2 flex flex-wrap items-center gap-3 rounded-lg border border-border p-3">
              {logo ? <Image unoptimized src={logo} width={192} height={48} alt={`Logo de ${values.name}`} className="max-h-12 max-w-48 object-contain" /> : <p className="text-sm text-muted-foreground">Sem logo: a loja exibe o nome da marca.</p>}
              <Button type="button" size="sm" variant="secondary" onClick={() => void image("logo")}><ImagePlus aria-hidden />{logo ? "Trocar logo" : "Escolher logo"}</Button>
            </div>
            {([
              ["primaryColor", "Cor principal"],
              ["accentColor", "Cor de destaque"],
              ["backgroundColor", "Fundo da página"],
              ["surfaceColor", "Fundo dos cartões"],
              ["textColor", "Texto principal"],
              ["mutedColor", "Texto secundário"],
            ] as const).map(([key, label]) => (
              <label key={key} className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2 text-sm">
                <span className="font-medium">{label}</span>
                <span className="flex items-center gap-2"><span className="font-mono text-xs text-muted-foreground">{values[key]}</span><input aria-label={label} type="color" value={values[key]} onChange={(event) => update(key, event.target.value)} className="size-9 cursor-pointer rounded border-0 bg-transparent p-0" /></span>
              </label>
            ))}
          </>
        ) : (
          <>
            <label className="grid gap-1 text-sm sm:col-span-2"><span className="font-medium">Aviso no topo</span><Input value={values.announcement} maxLength={120} onChange={(event) => update("announcement", event.target.value)} placeholder="Ex.: Atendimento de segunda a sexta, das 8h às 16h" /></label>
            <label className="grid gap-1 text-sm sm:col-span-2"><span className="font-medium">Chamada curta</span><Input value={values.heroBadge} maxLength={80} onChange={(event) => update("heroBadge", event.target.value)} /></label>
            <label className="grid gap-1 text-sm sm:col-span-2"><span className="font-medium">Título do destaque</span><Input value={values.heroTitle} maxLength={120} onChange={(event) => update("heroTitle", event.target.value)} required /></label>
            <label className="grid gap-1 text-sm sm:col-span-2"><span className="font-medium">Texto de apoio</span><textarea value={values.heroSubtitle} maxLength={500} onChange={(event) => update("heroSubtitle", event.target.value)} rows={4} className="min-h-24 rounded-md border border-input bg-background px-3 py-2 text-sm leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-ring" /></label>
            <label className="grid gap-1 text-sm"><span className="font-medium">Texto do botão</span><Input value={values.heroCta} maxLength={60} onChange={(event) => update("heroCta", event.target.value)} required /></label>
            <label className="grid gap-1 text-sm"><span className="font-medium">Destino do botão (link interno)</span><Input value={values.heroCtaHref} maxLength={200} onChange={(event) => update("heroCtaHref", event.target.value)} placeholder="#dept-arabes" required /></label>
            <div className="sm:col-span-2 flex flex-wrap items-center gap-3 rounded-lg border border-border p-3">
              {values.heroImageUrl ? <Image unoptimized src={`${values.heroImageUrl}?w=480`} width={480} height={270} alt="" className="aspect-video w-40 rounded-md object-cover" /> : <p className="text-sm text-muted-foreground">A arte atual do tema será usada se não escolher uma imagem.</p>}
              <Button type="button" size="sm" variant="secondary" onClick={() => void image("hero")}><ImagePlus aria-hidden />{values.heroImageUrl ? "Trocar imagem" : "Escolher imagem"}</Button>
              {values.heroImageUrl ? <Button type="button" size="sm" variant="ghost" onClick={() => update("heroImageUrl", "")}>Remover imagem</Button> : null}
            </div>
          </>
        )}
        <div className="sm:col-span-2 flex justify-end border-t border-border pt-3">
          <Button type="submit" loading={pending}><Save aria-hidden />Salvar alterações</Button>
        </div>
      </form>
    </section>
    {mode === "banners" ? (
      <div className="mx-auto mt-4 hidden h-[46rem] max-w-sm overflow-hidden rounded-[2rem] border-[10px] border-[#111] bg-white shadow-xl xl:block">
        <iframe key={previewVersion} title="Prévia da loja Luis no celular" src={`/store/${slug}/twig?theme=luis-fornecedor`} className="size-full" />
      </div>
    ) : null}
    </>
  );
}
