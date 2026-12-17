/**
 * Loja de temas (decisão do dono, 22/11/2026).
 *
 * FECHADA: nenhum tema novo é vendido nem aparece na página de templates enquanto a nova geração for
 * construída módulo por módulo, com aprovação visual a cada etapa. O que já está instalado numa loja
 * continua funcionando e editável — nada é removido de lá. Reabrir é uma decisão explícita (virar para `true`)
 * depois de um tema aprovado existir.
 */
export const TEMPLATES_STORE_OPEN = false;

/** Quando definido, só estes temas aparecem na loja (filtro adicional). */
export const TEMPLATES_FILTER: string[] | null = ["nextlevel", "tech", "premium", "essencial", "luis-fornecedor", "luis-fornecedor-tech", "tech-blue-pro"];
