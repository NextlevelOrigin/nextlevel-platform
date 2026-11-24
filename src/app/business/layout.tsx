/**
 * NextLevel Business (D306): as telas do negócio usam a mesma casca do painel do lojista (menu, avisos de teste/termos
 * e o portão de acesso). Sem esta casca, /business/* abria sem menu e fora das regras de sessão e de loja bloqueada.
 */
export { default } from "../merchant/layout";
