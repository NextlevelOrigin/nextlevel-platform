import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export async function GET() {
  const LUIS_SLUG = process.env.LUIS_SLUG ?? "luis-fornecedor";
  redirect(`/store/${LUIS_SLUG}`);
}
