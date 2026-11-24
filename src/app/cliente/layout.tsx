/**
 * Área do cliente (chamados, faturas, contratos e dados): mesma casca do painel do lojista, para o cliente da agência
 * ver o próprio menu, os avisos e o portão de acesso. Sem esta casca, /cliente/* abria sem menu e sem as regras de sessão.
 */
export { default } from "../merchant/layout";
