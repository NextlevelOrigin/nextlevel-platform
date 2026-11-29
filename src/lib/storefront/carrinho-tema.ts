/**
 * Ponte entre o carrinho dos temas Twig (`sn_cart_v1_<loja>`) e o carrinho do motor (`nl-cart:<loja>`).
 * O tema guarda o id do produto e o preço em centavos; o checkout do motor usa a mesma base e recalcula
 * o valor no servidor ao criar o pedido. Assim a loja de tema Twig volta a fechar venda no checkout.
 */
export type LinhaDoTema = {
  key: string;
  productId: string;
  name: string;
  label: string;
  unitPriceCents: number;
  quantity: number;
  images: string[];
  max: number;
};

type ItemDoTema = { id?: unknown; name?: unknown; price?: unknown; qty?: unknown; image?: unknown };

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
    const productId = typeof item?.id === "string" ? item.id : "";
    const quantity = Math.max(0, Math.floor(Number(item?.qty) || 0));
    if (!productId || quantity < 1) continue;
    const key = `${productId}::`;
    const existente = porProduto.get(key);
    if (existente) {
      existente.quantity += quantity;
      continue;
    }
    porProduto.set(key, {
      key,
      productId,
      name: typeof item.name === "string" ? item.name : "",
      label: "",
      // No tema, `p.price` é o preço em centavos (String(product.priceCents)).
      unitPriceCents: Math.max(0, Math.round(Number(item.price) || 0)),
      quantity,
      images: typeof item.image === "string" && item.image ? [item.image] : [],
      max: 999,
    });
  }
  return [...porProduto.values()];
}
