import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/db/client";
import { getSession } from "@/lib/auth";
import { conectarErp } from "@/lib/domain/erp";

/**
 * GET /api/erp/bling/callback
 * Recebe o código de autorização do Bling, troca por tokens e salva no banco.
 * Redireciona de volta para o painel de ERP.
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const code = searchParams.get("code");
    const state = searchParams.get("state");
    const error = searchParams.get("error");
    const errorDescription = searchParams.get("error_description");

    if (error) {
      console.error("[bling callback] Erro do Bling:", error, errorDescription);
      const redirectUrl = new URL("/merchant/erp?error=bling_auth_failed", request.url);
      redirectUrl.searchParams.set("details", errorDescription ?? error);
      return NextResponse.redirect(redirectUrl);
    }

    if (!code) {
      return NextResponse.redirect(new URL("/merchant/erp?error=no_code", request.url));
    }

    // Valida o state (storeId)
    const session = await getSession();
    if (!session) {
      return NextResponse.redirect(new URL("/merchant/erp?error=session_expired", request.url));
    }

    if (state && state !== session.actor.storeId) {
      console.warn("[bling callback] State mismatch:", { expected: session.actor.storeId, received: state });
      return NextResponse.redirect(new URL("/merchant/erp?error=invalid_state", request.url));
    }

    // Troca o código por tokens e salva via conectarErp
    const db = await getDb();
    const actor = session.actor;

    await conectarErp(db, actor, { provider: "BLING", code }, fetch);

    // Sucesso → redireciona para o painel de ERP
    return NextResponse.redirect(new URL("/merchant/erp?connected=bling", request.url));
  } catch (err) {
    console.error("[bling callback]", err);
    const redirectUrl = new URL("/merchant/erp?error=bling_callback_failed", request.url);
    if (err instanceof Error) {
      redirectUrl.searchParams.set("details", err.message.slice(0, 200));
    }
    return NextResponse.redirect(redirectUrl);
  }
}