import Link from "next/link";
import { notFound } from "next/navigation";
import { PrintDeclarationButton } from "@/components/shared/print-declaration-button";
import { formatBRL } from "@/lib/money";
import { formatDate } from "@/lib/utils";
import { DomainError } from "@/lib/domain/errors";
import { getContentDeclarationData } from "@/lib/shipping/submission";
import { requireRole } from "@/lib/require-session";

export const dynamic = "force-dynamic";

export default async function ContentDeclarationPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await requireRole("STORE_OWNER");
  const { id } = await params;
  let declaration;
  try {
    declaration = await getContentDeclarationData(session.actor, id);
  } catch (error) {
    if (error instanceof DomainError) notFound();
    throw error;
  }
  const orderDate = typeof declaration.createdAt === "string" ? declaration.createdAt : declaration.createdAt.toISOString();

  return (
    <main className="mx-auto max-w-3xl p-4 sm:p-8">
      <style>{`@page{size:A4;margin:14mm}@media print{html,body{background:#fff!important}.dce-sheet{max-width:none!important;margin:0!important;padding:0!important;border:0!important;box-shadow:none!important}}`}</style>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link href={`/merchant/orders/${id}`} className="text-sm underline">Voltar ao pedido #{declaration.orderNumber}</Link>
        <PrintDeclarationButton />
      </div>
      {declaration.missing.length ? (
        <section className="rounded border border-warning/40 bg-warning-soft p-4 text-sm">
          <h1 className="font-semibold">Não é possível imprimir ainda</h1>
          <p className="mt-1">Complete os dados abaixo e gere novamente a declaração:</p>
          <ul className="mt-2 list-inside list-disc">{declaration.missing.map((item) => <li key={item}>{item}</li>)}</ul>
          <div className="mt-3 flex flex-wrap gap-3">
            <Link href={`/merchant/orders/${id}`} className="underline">Revisar endereço do pedido</Link>
            <Link href="/merchant/settings#shipping-sender" className="underline">Revisar dados do remetente</Link>
          </div>
        </section>
      ) : (
        <article className="dce-sheet border border-border bg-white p-6 text-slate-950 shadow-sm sm:p-10">
          <header className="border-b-2 border-slate-900 pb-4 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em]">Documento para transporte</p>
            <h1 className="mt-1 text-xl font-bold">Declaração de Conteúdo</h1>
            <p className="mt-1 text-sm">Pedido #{declaration.orderNumber} · {formatDate(orderDate)}</p>
          </header>

          <section className="grid gap-4 border-b border-slate-300 py-4 sm:grid-cols-2">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wide">Remetente</h2>
              <p className="mt-1 text-sm font-semibold">{declaration.sender.name}</p>
              <p className="text-sm">CPF/CNPJ: {declaration.sender.document}</p>
              <p className="text-sm">{[declaration.sender.address, declaration.sender.number, declaration.sender.complement].filter(Boolean).join(", ")}</p>
              <p className="text-sm">{[declaration.sender.district, declaration.sender.city, declaration.sender.state].filter(Boolean).join(" · ")} · CEP {declaration.sender.zip}</p>
              {declaration.sender.phone ? <p className="text-sm">Telefone: {declaration.sender.phone}</p> : null}
            </div>
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wide">Destinatário</h2>
              <p className="mt-1 text-sm font-semibold">{declaration.recipient.name}</p>
              <p className="text-sm">CPF/CNPJ: {declaration.recipient.document}</p>
              <p className="text-sm">{[declaration.recipient.address, declaration.recipient.number, declaration.recipient.complement].filter(Boolean).join(", ")}</p>
              <p className="text-sm">{[declaration.recipient.district, declaration.recipient.city, declaration.recipient.state].filter(Boolean).join(" · ")} · CEP {declaration.recipient.zip}</p>
              {declaration.recipient.phone ? <p className="text-sm">Telefone: {declaration.recipient.phone}</p> : null}
              <p className="text-sm">{declaration.recipient.email}</p>
            </div>
          </section>

          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-400 text-left">
                <th className="py-2 pr-2">Conteúdo</th>
                <th className="py-2 px-2 text-right">Quantidade</th>
                <th className="py-2 px-2 text-right">Valor unitário</th>
                <th className="py-2 pl-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {declaration.products.map((item, index) => (
                <tr key={`${item.name}-${index}`} className="border-b border-slate-200">
                  <td className="py-2 pr-2">{item.name}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{item.quantity}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{formatBRL(item.unitValueCents)}</td>
                  <td className="py-2 pl-2 text-right tabular-nums">{formatBRL(item.unitValueCents * item.quantity)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="font-bold">
                <td colSpan={3} className="py-3 text-right">Valor total declarado</td>
                <td className="py-3 pl-2 text-right tabular-nums">{formatBRL(declaration.totalCents)}</td>
              </tr>
            </tfoot>
          </table>

          <p className="mt-5 text-xs leading-relaxed">
            Declaro que não estou realizando operação comercial sujeita à emissão de nota fiscal para os itens descritos
            acima e que as informações desta declaração correspondem ao conteúdo da encomenda.
          </p>
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            <div className="border-t border-slate-700 pt-2 text-center text-xs">Assinatura do remetente</div>
            <div className="border-t border-slate-700 pt-2 text-center text-xs">Local e data</div>
          </div>
          <p className="mt-8 text-center text-[10px] text-slate-500">Documento gerado a partir dos dados do pedido. Confira as informações antes de assinar e anexar à encomenda.</p>
        </article>
      )}
    </main>
  );
}
