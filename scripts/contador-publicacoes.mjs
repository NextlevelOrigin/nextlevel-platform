#!/usr/bin/env node
// Conta quantas publicações de CÓDIGO já foram feitas hoje na branch de publicação.
// Publicação de código = push que faz o Render publicar. Commit só de documento
// (assunto com "[skip render]") não conta e não gasta minutos.
//
// Uso:
//   node scripts/contador-publicacoes.mjs                 → texto em português
//   node scripts/contador-publicacoes.mjs --json          → { publicacoes, limite, fonte, branch }
//   node scripts/contador-publicacoes.mjs --exigir-vaga   → sai com código 2 se a cota do dia acabou
//
// Fonte preferida: GitHub (gh run list, evento "push"). Se o gh não estiver
// disponível ou sem rede, cai para a contagem de commits por data no remoto.

import { spawnSync } from "node:child_process";

const BRANCH_PADRAO = "claude/wonderful-cannon-5o38v5";
const LIMITE_PADRAO = 10;

const args = process.argv.slice(2);
const flag = (nome) => args.some((a) => a === `--${nome}` || a.startsWith(`--${nome}=`));
const valor = (nome, padrao) => {
  const comIgual = args.find((a) => a.startsWith(`--${nome}=`));
  return comIgual ? comIgual.slice(nome.length + 3) : padrao;
};

const branch = valor("branch", "") || branchAtual() || BRANCH_PADRAO;
const limite = Number(valor("limite", String(LIMITE_PADRAO))) || LIMITE_PADRAO;

function rodar(comando, parametros) {
  const r = spawnSync(comando, parametros, { encoding: "utf8", shell: false });
  if (r.error || r.status !== 0) return null;
  return (r.stdout || "").trim();
}

function branchAtual() {
  const r = rodar("git", ["rev-parse", "--abbrev-ref", "HEAD"]);
  return r && r !== "HEAD" ? r : null;
}

function inicioDoDiaLocal() {
  const agora = new Date();
  return new Date(agora.getFullYear(), agora.getMonth(), agora.getDate(), 0, 0, 0);
}

function mesmoDiaLocal(iso) {
  const d = new Date(iso);
  const a = inicioDoDiaLocal();
  const b = new Date(a.getTime() + 24 * 60 * 60 * 1000);
  return d >= a && d < b;
}

// Fonte 1: GitHub — cada execução do fluxo disparada por push = uma publicação.
function contarPeloGitHub() {
  const saida = rodar("gh", [
    "run",
    "list",
    "--branch",
    branch,
    "--limit",
    "100",
    "--json",
    "event,createdAt,conclusion",
  ]);
  if (!saida) return null;
  let execucoes;
  try {
    execucoes = JSON.parse(saida);
  } catch {
    return null;
  }
  if (!Array.isArray(execucoes)) return null;
  const pushes = execucoes.filter((e) => e.event === "push" && e.createdAt && mesmoDiaLocal(e.createdAt));
  return pushes.length;
}

// Fonte 2 (reserva): commits de código no remoto com data de hoje.
function contarPeloGit() {
  const saida = rodar("git", [
    "log",
    `origin/${branch}`,
    `--since=${inicioDoDiaLocal().toISOString().slice(0, 10)}T00:00:00`,
    "--pretty=format:%s",
  ]);
  if (saida === null) return null;
  const assuntos = saida.split("\n").map((l) => l.trim()).filter(Boolean);
  return assuntos.filter((s) => !s.includes("[skip render]")).length;
}

let fonte = "github";
let publicacoes = contarPeloGitHub();
if (publicacoes === null) {
  fonte = "git";
  publicacoes = contarPeloGit();
}
if (publicacoes === null) {
  // Sem gh e sem remoto: não inventa número; assume zero e avisa.
  fonte = "indisponivel";
  publicacoes = 0;
}

const restantes = Math.max(0, limite - publicacoes);
const passou = publicacoes < limite;

if (flag("json")) {
  console.log(JSON.stringify({ publicacoes, limite, restantes, passou, fonte, branch }, null, 2));
  process.exit(0);
}

if (flag("exigir-vaga") && !passou) {
  console.log(
    `✖ Cota do dia usada: ${publicacoes} de ${limite} publicações em ${branch}.\n` +
      `  Espere o dia seguinte ou peça autorização ao dono para publicar mesmo assim.`
  );
  process.exit(2);
}

const aviso =
  fonte === "indisponivel"
    ? " (não consegui falar com o GitHub nem com o remoto; contei zero)"
    : ` (fonte: ${fonte})`;
console.log(`Publicações de código hoje: ${publicacoes} de ${limite}${aviso}`);
if (passou) {
  console.log(restantes === 1 ? "Resta 1 publicação hoje." : `Restam ${restantes} publicações hoje.`);
} else {
  console.log("Cota do dia esgotada — não publique sem o dono autorizar.");
}
process.exit(0);
