import localFont from "next/font/local";
import "./apresentacao.css";

/** Fonte serif sofisticada para títulos da apresentação (arquivos já em public/fonts/). */
export const playfair = localFont({
  src: [
    { path: "../../../public/fonts/playfair-normal-400.woff2", weight: "400", style: "normal" },
    { path: "../../../public/fonts/playfair-normal-700.woff2", weight: "700", style: "normal" },
    { path: "../../../public/fonts/playfair-italic-400.woff2", weight: "400", style: "italic" },
  ],
  variable: "--nl-font-playfair",
  display: "swap",
});

/** Página comercial de apresentação da agência — rota pública (sem login). */
export const dynamic = "force-dynamic";

export default function ApresentacaoLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className={`${playfair.variable} min-h-dvh bg-[#05050a]`}>{children}</main>
  );
}
