/**
 * Ponte entre os carrinhos Twig e o carrinho do motor. O checkout recalcula preços e estoque no servidor.
 */
export type LinhaDoTema = {
  key: string;
  productId: string;
  variantId?: string;
  packId?: string;
  name: string;
  label: string;
  unitPriceCents: number;
  quantity: number;
  images: string[];
  max: number;
};

type ItemDoTema = {
  id?: unknown;
  prodId?: unknown;
  variantId?: unknown;
  packId?: unknown;
  name?: unknown;
  price?: unknown;
  qty?: unknown;
  image?: unknown;
  snapshot?: { id?: unknown; variantId?: unknown; packId?: unknown; name?: unknown; baseCost?: unknown; imageUrl?: unknown };
};

export function linhasDoCarrinhoDoTema(raw: string): LinhaDoTema[] {
  let itens: unknown;
  try {
    itens = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(itens)) return [];
  const porProduto = new Map<string, LinhaDoTema>();
  for (const item of itens as ItemDoTema[]) {
    const snapshot = item?.snapshot;
    const productId = typeof item?.prodId === "string" ? item.prodId : typeof item?.id === "string" ? item.id : "";
    const variantId = typeof item?.variantId === "string" ? item.variantId : typeof snapshot?.variantId === "string" ? snapshot.variantId : undefined;
    const packId = typeof item?.packId === "string" ? item.packId : typeof snapshot?.packId === "string" ? snapshot.packId : undefined;
    const quantity = Math.max(0, Math.floor(Number(item?.qty) || 0));
    if (!productId || quantity < 1) continue;
    const key = `${productId}:${variantId ?? ""}:${packId ?? ""}`;
    const existente = porProduto.get(key);
    if (existente) {
      existente.quantity += quantity;
      continue;
    }
    porProduto.set(key, {
      key,
      productId,
      ...(variantId ? { variantId } : {}),
      ...(packId ? { packId } : {}),
      name: typeof snapshot?.name === "string" ? snapshot.name : typeof item.name === "string" ? item.name : "",
      label: "",
      // O tema atual guarda baseCost em reais; o tema anterior guardava price em centavos.
      unitPriceCents: Math.max(0, Math.round(snapshot?.baseCost !== undefined ? Number(snapshot.baseCost) * 100 : Number(item.price) || 0)),
      quantity,
      images: typeof snapshot?.imageUrl === "string" && snapshot.imageUrl ? [snapshot.imageUrl] : typeof item.image === "string" && item.image ? [item.image] : [],
      max: 999,
    });
  }
  return [...porProduto.values()];
}
