import type { Metadata } from "next";
import { EditorTema } from "@/components/storefront-kit/editor-tema";

export const metadata: Metadata = {
  title: "Editor de aparência — laboratório",
  description: "Mexa nos tokens do tema e veja a loja mudar ao vivo.",
  robots: { index: false, follow: false },
};

export default function EditorPage() {
  return (
    <main className="sfk">
      <div className="sfk-wrap" style={{ paddingTop: "var(--sfk-s-6)", paddingBottom: "var(--sfk-s-5)" }}>
        <p className="sfk-micro">Laboratório · editor de aparência</p>
        <h1 className="sfk-h1" style={{ marginTop: "var(--sfk-s-2)" }}>Editar o tema</h1>
        <p className="sfk-lead" style={{ marginTop: "var(--sfk-s-2)", maxWidth: "52ch" }}>
          Mexa nos tokens e veja mudar na hora. O que muda é o tema, não o componente — por isso vale para todas as páginas.
        </p>
      </div>
      <div className="sfk-wrap" style={{ paddingBottom: "var(--sfk-s-8)" }}>
        <EditorTema />
      </div>
    </main>
  );
}
