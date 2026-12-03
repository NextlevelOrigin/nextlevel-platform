import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { ForbiddenError } from "@/lib/domain/errors";

/**
 * GET /api/erp/bling/auth
 * Gera a URL de autorização do Bling OAuth2 e redireciona o usuário.
 * Escopos necessários: pedidos, notas fiscais, clientes, produtos, estoque.
 */
export async function GET() {
  try {
    const session = await getSession();
    if (!session) throw new ForbiddenError("Sessão expirada.");

    const clientId = process.env.BLING_CLIENT_ID;
    const redirectUri = process.env.BLING_REDIRECT_URI ?? `${process.env.APP_URL}/api/erp/bling/callback`;

    if (!clientId) {
      return NextResponse.json({ error: "BLING_CLIENT_ID não configurado" }, { status: 500 });
    }

    // Escopos do Bling v3 para e-commerce com NF-e
    // https://developer.bling.com.br/referencia/#autenticacao-escopos
    const scopes = [
      "pedidos",
      "notas_fiscais",
      "clientes",
      "produtos",
      "estoque",
    ].join(" ");

    const params = new URLSearchParams({
      response_type: "code",
      client_id: clientId,
      redirect_uri: redirectUri,
      scope: scopes,
      state: session.actor.storeId ?? "default", // guardamos o storeId no state para validar no callback
    });

    const authUrl = `https://www.bling.com.br/oauth/authorize?${params.toString()}`;
    return NextResponse.redirect(authUrl);
  } catch (err) {
    console.error("[bling auth]", err);
    return NextResponse.json({ error: "Não foi possível iniciar a autorização do Bling" }, { status: 500 });
  }
}