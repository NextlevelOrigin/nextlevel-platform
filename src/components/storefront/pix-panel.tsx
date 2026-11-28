"use client";
import * as React from "react";
import { Check, Copy, QrCode } from "lucide-react";
import { toast } from "sonner";

/**
 * Pix transparente: o cliente paga sem sair da loja. Mostra o QR Code e o copia-e-cola
 * devolvidos pelo Mercado Pago; a confirmação é feita pelo PaymentWatcher na mesma tela.
 */
export function PixPanel({ qrBase64, codigo, ticketUrl }: { qrBase64: string; codigo: string; ticketUrl: string | null }) {
  const [copiado, setCopiado] = React.useState(false);
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(codigo);
      setCopiado(true);
      toast.success("Código Pix copiado");
      window.setTimeout(() => setCopiado(false), 2500);
    } catch {
      toast.error("Não foi possível copiar. Selecione o código e copie manualmente.");
    }
  };
  return (
    <section aria-labelledby="pix-titulo" className="mt-6 rounded-2xl border border-neutral-200 bg-white p-5 text-neutral-900 shadow-sm">
      <h2 id="pix-titulo" className="flex items-center gap-2 text-base font-semibold"><QrCode className="size-4" aria-hidden /> Pague com Pix</h2>
      <p className="mt-1 text-sm text-neutral-600">Abra o app do seu banco, escolha Pix e escaneie o código abaixo. A confirmação é automática.</p>
      <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row sm:items-start">
        {/* eslint-disable-next-line @next/next/no-img-element -- QR vem do Mercado Pago em base64, sem otimização de imagem */}
        {qrBase64 ? <img src={`data:image/png;base64,${qrBase64}`} alt="QR Code do Pix" width={224} height={224} className="size-56 shrink-0 rounded-xl border border-neutral-200 bg-white p-2" /> : null}
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">Pix copia e cola</p>
          <code className="mt-1 block max-h-28 overflow-auto break-all rounded-lg bg-neutral-100 p-3 text-xs">{codigo}</code>
          <button type="button" onClick={copiar} className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-lg bg-neutral-900 px-4 text-sm font-medium text-white">
            {copiado ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />} {copiado ? "Copiado" : "Copiar código Pix"}
          </button>
          {ticketUrl ? <a href={ticketUrl} target="_blank" rel="noreferrer" className="mt-3 block text-xs text-neutral-500 underline">Abrir no Mercado Pago</a> : null}
        </div>
      </div>
    </section>
  );
}
