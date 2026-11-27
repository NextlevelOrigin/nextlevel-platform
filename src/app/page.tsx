import Link from "next/link";

export const metadata = {
  title: "NextLevel Commerce — Hub de Demonstração",
  description: "Acesse as superfícies de demonstração: loja Império Maia (Twig), painel do lojista e login.",
};

export default function HubPage() {
  const links = [
    {
      label: "Loja Império Maia (Twig)",
      href: "/store/imperio-maia-semi-joias/twig",
      desc: "Catálogo de semi-joias com o tema Império Maia em Twig.",
    },
    {
      label: "Painel do Lojista",
      href: "/merchant",
      desc: "Configuração da loja, temas e visualizações antecipadas.",
    },
    {
      label: "Login",
      href: "/login",
      desc: "Área de autenticação do cliente.",
    },
  ];

  return (
    <main
      style={{
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        background: "#F6F7F9",
        color: "#0B1220",
        fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
      }}
    >
      <div style={{ maxWidth: 720, width: "100%", textAlign: "center" }}>
        <p style={{ margin: "0 0 12px", color: "#1E7BFF", fontSize: 11, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase" }}>
          NextLevel Commerce
        </p>
        <h1 style={{ margin: "0 0 16px", fontSize: 26, letterSpacing: "-.02em", fontWeight: 800 }}>
          Hub de Demonstração
        </h1>
        <p style={{ margin: "0 0 28px", color: "#5B6B85", fontSize: 15, lineHeight: 1.6 }}>
          Visite as superfícies de demonstração da NextLevel Commerce. Escolha uma superfície abaixo.
        </p>

        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                  padding: "16px 20px",
                  borderRadius: 12,
                  border: "1px solid #E6E8EC",
                  background: "#FFFFFF",
                  color: "#0B1220",
                  textDecoration: "none",
                  fontSize: 15,
                  fontWeight: 600,
                  boxShadow: "0 1px 2px rgba(11,18,32,.04)",
                }}
              >
                <span>{link.label}</span>
                <span style={{ color: "#1E7BFF", fontSize: 12 }}>{link.href}</span>
              </a>
              <p style={{ margin: "4px 0 0", color: "#5B6B85", fontSize: 13, lineHeight: 1.5 }}>
                {link.desc}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
