import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: 72, margin: 0 }}>404</h1>
        <p style={{ color: "#5b6472" }}>Página não encontrada.</p>
        <Link href="/" style={{ color: "#1d5bff" }}>Voltar ao início</Link>
      </div>
    </div>
  );
}
