/**
 * Tempo de verificação dos caches em memória.
 *
 * Em produção os arquivos do tema não mudam durante a execução, então a
 * verificação por mtime pode ser feita uma única vez. Em desenvolvimento,
 * 250 ms mantém a pré-visualização praticamente ao vivo sem repetir `stat`
 * e parse em cada include/render.
 */
export const TEMPLATE_CACHE_TTL_MS =
  process.env.NODE_ENV === "production" ? Number.POSITIVE_INFINITY : 250;

export function isCacheFresh(verifiedAt: number, now = Date.now()): boolean {
  return now - verifiedAt < TEMPLATE_CACHE_TTL_MS;
}
