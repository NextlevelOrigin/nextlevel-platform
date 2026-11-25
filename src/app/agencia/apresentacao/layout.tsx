/** Página comercial de apresentação da agência — rota pública (sem login). */
export const dynamic = "force-dynamic";

export default function ApresentacaoLayout({ children }: { children: React.ReactNode }) {
  return <main>{children}</main>;
}
