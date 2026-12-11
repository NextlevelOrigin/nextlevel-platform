"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/app/form-field";
import { Input } from "@/components/ui/input";
import { saveShippingSenderAction } from "@/app/actions/merchant";
import type { ShippingSender } from "@/lib/shipping/quote";

export function ShippingSenderForm({ initial, name, document, originZip }: { initial?: ShippingSender; name: string; document: string; originZip: string }) {
  const router = useRouter();
  const [form, setForm] = React.useState<ShippingSender>(initial ?? { address: "", number: "", complement: "", district: "", city: "", state: "", stateRegister: "" });
  const [pending, start] = React.useTransition();
  return (
    <form
      className="space-y-3 border-t border-border pt-4"
      aria-label="Dados do remetente para envio"
      onSubmit={(event) => {
        event.preventDefault();
        start(async () => {
          const result = await saveShippingSenderAction(form);
          if (result.ok) { toast.success("Dados do remetente salvos"); router.refresh(); }
          else toast.error(result.error);
        });
      }}
    >
      <div>
        <h3 className="font-semibold">Dados do remetente</h3>
        <p className="mt-1 text-xs text-muted-foreground">Usados para preencher o envio na transportadora. Nome, documento e CEP vêm dos dados da loja e da conexão.</p>
        <p className="mt-1 text-xs text-muted-foreground">{name} · {document || "CPF/CNPJ pendente"} · CEP {originZip || "pendente"}</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <FormField label="Rua / avenida" htmlFor="sender-address"><Input id="sender-address" autoComplete="address-line1" required value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} /></FormField>
        <FormField label="Número" htmlFor="sender-number"><Input id="sender-number" autoComplete="address-line2" value={form.number} onChange={(event) => setForm({ ...form, number: event.target.value })} /></FormField>
        <FormField label="Complemento" htmlFor="sender-complement"><Input id="sender-complement" value={form.complement} onChange={(event) => setForm({ ...form, complement: event.target.value })} /></FormField>
        <FormField label="Bairro" htmlFor="sender-district"><Input id="sender-district" required value={form.district} onChange={(event) => setForm({ ...form, district: event.target.value })} /></FormField>
        <FormField label="Cidade" htmlFor="sender-city"><Input id="sender-city" autoComplete="address-level2" required value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} /></FormField>
        <FormField label="UF" htmlFor="sender-state"><Input id="sender-state" autoComplete="address-level1" maxLength={2} required value={form.state} onChange={(event) => setForm({ ...form, state: event.target.value.toUpperCase() })} /></FormField>
        <FormField label="Inscrição Estadual" htmlFor="sender-ie" hint="Para NF-e no Melhor Envio; informe ISENTO quando não houver."><Input id="sender-ie" value={form.stateRegister} onChange={(event) => setForm({ ...form, stateRegister: event.target.value })} /></FormField>
      </div>
      <Button type="submit" loading={pending}>Salvar dados do remetente</Button>
    </form>
  );
}
