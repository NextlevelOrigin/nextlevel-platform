"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PrintDeclarationButton() {
  return <Button className="print:hidden" onClick={() => window.print()}><Printer /> Imprimir declaração</Button>;
}
