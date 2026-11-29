const DATA_URL = /^data:image\/(?:png|jpe?g|webp);base64,/i;

/**
 * Imagem enviada como data URI (base64) vira uma URL cacheável e redimensionável.
 * Sem isso, a foto inteira entra no HTML e a vitrine fica com vários MB.
 * O conteúdo continua no banco; /api/img/<produto>/<índice> serve os bytes.
 */
export function urlDaImagem(produtoId: string, index: number, imagem: string, largura = 960): string {
  if (!imagem || !DATA_URL.test(imagem)) return imagem;
  return `/api/img/${encodeURIComponent(produtoId)}/${index}?w=${largura}`;
}
