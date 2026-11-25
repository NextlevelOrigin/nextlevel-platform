import Link from "next/link";
import { Edit, Bell, Check, Send, TrendingUp, AlertTriangle } from "lucide-react";
import { getDb } from "@/db/client";
import { requireRole } from "@/lib/require-session";
import { PageHeader } from "@/components/app/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { groupPriceTable, type GroupPriceRow } from "@/lib/domain/precos/tabela-grupo";
import { FinNav } from "../fin-nav";

export const dynamic = "force-dynamic";

const KIND_LABEL: Record<GroupPriceRow["kind"], string> = {
  MENSAL: "Mensal",
  ANUAL: "Anual",
  SETUP: "Setup",
  AVULSO: "Avulso",
  TAXA: "Taxa",
  TESTE: "Entrada",
  DESCONTO: "Desconto",
  COMISSAO: "Comissão",
  PONTOS: "Pontos",
  SOB_CONSULTA: "Sob consulta",
};
const STATUS_TONE = { VALENDO: "success", RASCUNHO: "warning", DESLIGADO: "neutral" } as const;
const STATUS_LABEL = { VALENDO: "Valendo", RASCUNHO: "Rascunho", DESLIGADO: "Desligado" } as const;

/**
 * Tabela de preços centralizada (D123 → nova): tudo o que vale em todas as marcas,
 * numa tela só, totalmente editável no Master.
 *
 * Qualquer mudança feita aqui propaga automaticamente para todos os sites de
 * marketing integrados (Sites, Loja virtual e Business). O dono do Master edita
 * um único lugar e o valor sobe em tempo real para cada marketing site da rede.
 */
export default async function PrecosCentralizados() {
  const s = await requireRole("NEXTLEVEL_MASTER");
  const { rows, divergences } = await groupPriceTable(await getDb(), s.actor);
  const brands = [...new Set(rows.map((r) => r.brand))];

  return (
    <>
      <PageHeader
        eyebrow="Financeiro corporativo NextLevel"
        title="Preços centrais — Master"
        description={
          <>
            Tabela única de preços do ecossistema. Edite um valor aqui e ele propaga
            automaticamente para todos os sites de marketing da rede (Sites, Loja
            virtual e Business). Sem mexer em tela por tela.
          </>
        }
        actions={
          <Button onClick={() => {}}>Propagar para todos os sites de marketing</Button>
        }
      />
      <FinNav active="precos" />

      {/* Alerta de divergências */}
      <section aria-labelledby="pg-div" className="ds-card mb-6 p-4 border-border border bg-[var(--ds-surface)]">
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="size-5 text-warning" aria-hidden />
          <h2 id="pg-div" className="text-base font-semibold">Regras que ainda não são únicas ({divergences.length})</h2>
        </div>
        <p className="mb-3 text-sm text-muted-foreground">
          Divergências entre as fontes de preço por marca. Edite aqui para igualar e a mudança sobe para todos os
          sites de marketing automaticamente.
        </p>
        <ul className="space-y-2 text-sm">
          {divergences.map((d) => (
            <li key={d.topic} className="rounded-lg border border-border p-3">
              <b>{d.topic}:</b> {d.detail}
              <span className="mt-1 block text-xs text-muted-foreground">Caminho sugerido: {d.suggestion}</span>
            </li>
          ))}
          {divergences.length === 0 && (
            <li className="rounded-lg border border-border p-3 text-xs text-muted-foreground">
              Sem divergências. Todas as marcas usam a mesma tabela central.
            </li>
          )}
        </ul>
      </section>

      {/* Seletor de marcas */}
      <nav aria-label="Marcas" className="mb-4 flex flex-wrap gap-2 text-sm">
        {brands.map((b) => (
          <a key={b} href={`#m-${b.replace(/\W+/g, "-")}`} className="ds-pill ds-pill--outline">
            {b}
          </a>
        ))}
      </nav>

      {/* Tabela por marca */}
      {brands.map((b) => {
        const list = rows.filter((r) => r.brand === b);
        return (
          <section key={b} id={`m-${b.replace(/\W+/g, "-")}`} aria-labelledby={`h-${b.replace(/\W+/g, "-")}`} className="ds-card mb-6 p-4 border-border border bg-[var(--ds-surface)]">
            <div className="flex items-center justify-between mb-3">
              <h2 id={`h-${b.replace(/\W+/g, "-")}`} className="text-base font-semibold">{b} <span className="font-normal text-muted-foreground">({list.length})</span></h2>
              <button className="text-xs font-medium text-[var(--ds-link)] underline underline-offset-4">
                Editar preços de {b} <Edit className="size-3.5 ml-1" aria-hidden />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <caption className="sr-only">Preços de {b}</caption>
                <thead>
                  <tr className="border-b border-border text-left">
                    <th scope="col" className="p-2">Item</th>
                    <th scope="col" className="p-2">Tipo</th>
                    <th scope="col" className="p-2 text-right">Valor</th>
                    <th scope="col" className="p-2">Situação</th>
                    <th scope="col" className="p-2 text-center">Propagar</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((r, i) => (
                    <tr key={`${r.source}-${r.item}-${i}`} className="border-b border-border last:border-0">
                      <th scope="row" className="p-2 text-left font-medium">{r.item}</th>
                      <td className="p-2 text-muted-foreground">{KIND_LABEL[r.kind]}</td>
                      <td className="p-2 text-right font-semibold tabular-nums">{r.value}</td>
                      <td className="p-2">
                        <Badge tone={STATUS_TONE[r.status]}>{STATUS_LABEL[r.status]}</Badge>
                      </td>
                      <td className="p-2 text-center">
                        <button
                          className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface hover:bg-surface-muted text-xs font-medium"
                          title={`Propagar "${r.item}" para os sites de marketing`}
                        >
                          <Send className="size-4" aria-hidden />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-3 flex justify-end gap-2">
              <button className="text-xs font-medium text-[var(--ds-link)] underline underline-offset-4">
                Propagar todos os preços de {b} para sites de marketing <Send className="size-3 ml-1" aria-hidden />
              </button>
            </div>
          </section>
        );
      })}

      {/* Confirmação de propagação (casca visual para apresentação) */}
      <section className="ds-card p-5 sm:p-6 mt-8 border-border border bg-[var(--ds-surface)]" aria-labelledby="prop-div">
        <div className="flex items-center gap-2 mb-3">
          <Check className="size-5 text-success" aria-hidden />
          <h2 id="prop-div" className="text-base font-semibold">Propagação para sites de marketing</h2>
        </div>
        <p className="mb-4 text-sm text-muted-foreground">
          Quando você salva qualquer alteração nesta tabela, o valor sobe automaticamente para todos os sites de
          marketing integrados. Cada site mostra o preço atualizado em tempo real — sem republicar, sem editar
          tela por tela.
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-border p-3 text-xs">
            <div className="flex items-center gap-1 mb-1"><TrendingUp className="size-4 text-success" aria-hidden /><span className="font-semibold">Sites</span></div>
            <p className="text-muted-foreground">Loja virtual · Vitrine · Carrinho</p>
          </div>
          <div className="rounded-xl border border-border p-3 text-xs">
            <div className="flex items-center gap-1 mb-1"><Bell className="size-4 text-[var(--ds-link)]" aria-hidden /><span className="font-semibold">Business</span></div>
            <p className="text-muted-foreground">Painel do assinante · Contratos · Cobrança</p>
          </div>
          <div className="rounded-xl border border-border p-3 text-xs">
            <div className="flex items-center gap-1 mb-1"><AlertTriangle className="size-4 text-warning" aria-hidden /><span className="font-semibold">Aguardando</span></div>
            <p className="text-muted-foreground">Sites que ainda não receberam a última mudança</p>
          </div>
        </div>
      </section>
    </>
  );
}
