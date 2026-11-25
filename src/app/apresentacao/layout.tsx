import "./apresentacao.css";

/** Página comercial de apresentação da agência — rota pública (sem login). */
export const dynamic = "force-dynamic";

export default function ApresentacaoLayout({ children }: { children: React.ReactNode }) {
  return <main className="min-h-dvh bg-slate-50">{children}</main>;
}
