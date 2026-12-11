"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Printer, Truck } from "lucide-react";
import { toast } from "sonner";
import { FormField } from "@/components/app/form-field";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  previewShippingSubmissionAction,
  submitShippingOrderAction,
} from "@/app/actions/orders";
import type { ShippingSubmissionInput, ShippingSubmissionPreview } from "@/lib/shipping/submission";
import { formatBRL } from "@/lib/money";

export function EnvioPlataformaDialog({ orderId, number, submitted = false, transportadora }: { orderId: string; number: number; submitted?: boolean; transportadora?: string | null }) {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [preview, setPreview] = React.useState<ShippingSubmissionPreview | null>(null);
  const [documentType, setDocumentType] = React.useState<"" | "CONTENT" | "INVOICE">("");
  const [invoiceKey, setInvoiceKey] = React.useState("");
  const [recipientDocument, setRecipientDocument] = React.useState("");
  const [serviceId, setServiceId] = React.useState("");
  const [packageData, setPackageData] = React.useState({ height: 0, width: 0, length: 0, weightKg: 0 });
  const [insured, setInsured] = React.useState(false);
  const [confirmRetry, setConfirmRetry] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [loadingPreview, startPreview] = React.useTransition();
  const [submitting, startSubmit] = React.useTransition();

  function openDialog() {
    setOpen(true);
    setPreview(null);
    setError(null);
    setDocumentType("");
    setInvoiceKey("");
    setRecipientDocument("");
    setInsured(false);
    setConfirmRetry(false);
    startPreview(async () => {
      const result = await previewShippingSubmissionAction(orderId);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setPreview(result.data);
      setServiceId(result.data.selectedServiceId ?? result.data.serviceOptions[0]?.serviceId ?? "");
      setPackageData({
        height: result.data.parcel.height,
        width: result.data.parcel.width,
        length: result.data.parcel.length,
        weightKg: Math.max(0.01, Math.round(result.data.parcel.weightG / 10) / 100),
      });
    });
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (!documentType) {
      setError("Escolha declaração de conteúdo ou nota fiscal.");
      return;
    }
    const input: ShippingSubmissionInput = {
      documentType,
      invoiceKey: documentType === "INVOICE" ? invoiceKey : undefined,
      recipientDocument: recipientDocument || undefined,
      serviceId,
      package: packageData,
      insured,
      confirmRetry,
    };
    startSubmit(async () => {
      const result = await submitShippingOrderAction(orderId, input);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      toast.success(`Envio criado no ${result.data.providerName}. A etiqueta ainda precisa ser paga na transportadora.`);
      setOpen(false);
      router.refresh();
    });
  }

  const completed = preview?.submission?.status === "CREATED";
  const inProgress = preview?.submission?.status === "CREATING" && !preview.canRetry;
  const unresolvedMissing = preview?.missing.filter((item) => !(recipientDocument && item === "CPF/CNPJ do destinatário")) ?? [];
  const canSend = !!preview
    && !completed
    && !inProgress
    && !loadingPreview
    && !!serviceId
    && !!documentType
    && unresolvedMissing.length === 0
    && (documentType !== "INVOICE" || invoiceKey.length === 44)
    && packageData.height > 0
    && packageData.width > 0
    && packageData.length > 0
    && packageData.weightKg > 0
    && (!preview.canRetry || confirmRetry);

  return (
    <>
      <Button size="sm" variant="secondary" className="relative z-10" onClick={openDialog}>
        <Truck /> {submitted ? "Ver envio" : transportadora ? `Enviar para ${transportadora}` : "Enviar à transportadora"}
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          title={`Preparar envio · pedido #${number}`}
          description="Confira os dados e crie o envio pendente. A etiqueta só será comprada quando você pagar na plataforma da transportadora."
          className="max-h-[90vh] overflow-y-auto"
        >
          {loadingPreview ? <p className="text-sm text-muted-foreground">Carregando pedido e cotação…</p> : null}
          {error && !preview ? <p role="alert" className="text-sm text-danger">{error}</p> : null}
          {preview ? (
            inProgress ? (
              <p className="text-sm text-warning">O envio ainda está em processamento. Aguarde alguns minutos e confira o painel da transportadora antes de tentar novamente.</p>
            ) : <form className="space-y-4" onSubmit={submit}>
              {completed ? (
                <div className="space-y-3">
                  <p className="text-sm">
                    Envio criado no {preview.providerName}
                    {preview.submission?.externalId ? ` · código ${preview.submission.externalId}` : ""}.
                    {" "}A etiqueta continua pendente de pagamento.
                  </p>
                  {preview.submission?.documentType === "CONTENT" ? (
                    <Link
                      className="inline-flex items-center gap-2 text-sm font-medium underline"
                      href={`/merchant/orders/${orderId}/declaracao`}
                      target="_blank"
                    >
                      <Printer className="size-4" aria-hidden /> Imprimir declaração de conteúdo
                    </Link>
                  ) : null}
                </div>
              ) : (
                <>
                  {unresolvedMissing.length ? (
                    <section className="rounded border border-warning/40 bg-warning-soft p-3 text-sm">
                      <h3 className="font-semibold">Dados que faltam</h3>
                      <ul className="mt-1 list-inside list-disc">
                        {unresolvedMissing.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                      <div className="mt-2 flex flex-wrap gap-3">
                        <Link className="underline" href={`/merchant/orders/${orderId}`}>Revisar endereço do pedido</Link>
                        <Link className="underline" href="/merchant/settings#shipping-sender">Revisar dados do remetente</Link>
                      </div>
                    </section>
                  ) : null}

                  <FormField label="Serviço de envio" htmlFor={`carrier-service-${orderId}`}>
                    <select
                      id={`carrier-service-${orderId}`}
                      value={serviceId}
                      onChange={(event) => setServiceId(event.target.value)}
                      required
                      className="h-10 w-full rounded-(--ds-r-control) border border-border bg-surface px-3 text-sm"
                    >
                      <option value="" disabled>Escolha uma opção</option>
                      {preview.serviceOptions.map((option) => (
                        <option key={option.serviceId} value={option.serviceId}>
                          {option.name} · {formatBRL(option.priceCents)}
                        </option>
                      ))}
                    </select>
                  </FormField>
                  {!preview.serviceOptions.length ? (
                    <p className="text-sm text-danger">Não há cotação disponível para este pedido. Confira CEP, medidas e conexão.</p>
                  ) : null}

                  <fieldset className="space-y-2">
                    <legend className="text-sm font-medium">Documento que acompanhará o envio</legend>
                    <label className="flex items-center gap-2 text-sm">
                      <input type="radio" name={`doc-${orderId}`} checked={documentType === "CONTENT"} onChange={() => setDocumentType("CONTENT")} />
                      Declaração de conteúdo
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                      <input type="radio" name={`doc-${orderId}`} checked={documentType === "INVOICE"} onChange={() => setDocumentType("INVOICE")} />
                      Nota fiscal (NF-e)
                    </label>
                  </fieldset>

                  {!preview.recipientDocumentPresent ? (
                    <FormField label="CPF/CNPJ do destinatário" htmlFor={`recipient-doc-${orderId}`}>
                      <Input id={`recipient-doc-${orderId}`} inputMode="numeric" autoComplete="off" value={recipientDocument} onChange={(event) => setRecipientDocument(event.target.value)} />
                    </FormField>
                  ) : null}

                  {documentType === "INVOICE" ? (
                    <FormField label="Chave de acesso da NF-e" htmlFor={`invoice-key-${orderId}`} hint="Informe os 44 dígitos da nota deste pedido.">
                      <Input id={`invoice-key-${orderId}`} inputMode="numeric" maxLength={44} value={invoiceKey} onChange={(event) => setInvoiceKey(event.target.value.replace(/\D/g, ""))} required />
                    </FormField>
                  ) : null}

                  <fieldset className="space-y-2">
                    <legend className="text-sm font-medium">Volume para cotação</legend>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {([
                        ["height", "Altura (cm)"],
                        ["width", "Largura (cm)"],
                        ["length", "Comprimento (cm)"],
                        ["weightKg", "Peso (kg)"],
                      ] as const).map(([key, label]) => (
                        <FormField key={key} label={label} htmlFor={`${key}-${orderId}`}>
                          <Input
                            id={`${key}-${orderId}`}
                            type="number"
                            min={key === "weightKg" ? 0.01 : 1}
                            max={key === "weightKg" ? 30 : 200}
                            step={key === "weightKg" ? 0.01 : 1}
                            value={packageData[key]}
                            onChange={(event) => setPackageData({ ...packageData, [key]: Number(event.target.value) })}
                            required
                          />
                        </FormField>
                      ))}
                    </div>
                    {preview.parcel.estimated ? <p className="text-xs text-warning">Medidas calculadas com o cadastro atual dos produtos; confira antes de enviar.</p> : null}
                  </fieldset>

                  <label className="flex items-start gap-2 text-sm">
                    <input type="checkbox" checked={insured} onChange={(event) => setInsured(event.target.checked)} />
                    <span>Usar o valor declarado de {formatBRL(preview.declaration.totalCents)} como valor segurado, se disponível.</span>
                  </label>

                  {preview.canRetry ? (
                    <label className="flex items-start gap-2 rounded border border-danger/30 p-3 text-sm">
                      <input type="checkbox" checked={confirmRetry} onChange={(event) => setConfirmRetry(event.target.checked)} />
                      <span>Conferi o painel do {preview.providerName} e não encontrei um envio anterior para este pedido. Entendo que repetir pode criar outro envio.</span>
                    </label>
                  ) : null}

                  <section className="border-t border-border pt-3">
                    <h3 className="text-sm font-semibold">Conteúdo da declaração</h3>
                    <ul className="mt-1 space-y-1 text-sm">
                      {preview.declaration.products.map((item, index) => (
                        <li key={`${item.name}-${index}`} className="flex justify-between gap-3">
                          <span>{item.quantity} × {item.name}</span>
                          <span className="shrink-0 tabular-nums">{formatBRL(item.unitValueCents)}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 text-right text-sm font-semibold">Total declarado: {formatBRL(preview.declaration.totalCents)}</p>
                  </section>
                </>
              )}
              {error && preview ? <p role="alert" className="text-sm text-danger">{error}</p> : null}
              {!completed ? (
                <div className="flex flex-wrap justify-end gap-2 border-t border-border pt-3">
                  <Button type="submit" loading={submitting} disabled={!canSend}>
                    Criar envio pendente
                  </Button>
                </div>
              ) : null}
            </form>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
