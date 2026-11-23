/**
 * Otimiza as fotos de uma pasta de demonstração para a vitrine do laboratório.
 * Gera 3 larguras em WebP e um manifesto com largura REAL de cada versão.
 * Uso: node scripts/otimizar-demos.mjs joias
 */
import sharp from "sharp";
import { mkdir, readdir, writeFile } from "node:fs/promises";

const pasta = process.argv[2];
if (!pasta) { console.error("informe a pasta: node scripts/otimizar-demos.mjs joias"); process.exit(1); }

const DIR = `public/demos/${pasta}`;
const OUT = `${DIR}/opt`;
const ALVOS = [400, 800, 1200];

await mkdir(OUT, { recursive: true });
await mkdir("src/lib/demos", { recursive: true });

const arquivos = (await readdir(DIR)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();
const manifesto = [];

let n = 0;
for (const arquivo of arquivos) {
  const id = `${pasta.slice(0, 1)}${String(++n).padStart(2, "0")}`;
  const meta = await sharp(`${DIR}/${arquivo}`).metadata();
  const versoes = [];
  for (const alvo of ALVOS) {
    if (meta.width && meta.width < Math.min(...ALVOS)) break;
    const nome = `${id}-${alvo}.webp`;
    const info = await sharp(`${DIR}/${arquivo}`).rotate().resize({ width: alvo, withoutEnlargement: true }).webp({ quality: 82 }).toFile(`${OUT}/${nome}`);
    if (!versoes.some((v) => v.w === info.width)) versoes.push({ w: info.width, arq: nome });
  }
  if (!versoes.length) {
    const nome = `${id}-full.webp`;
    const info = await sharp(`${DIR}/${arquivo}`).rotate().webp({ quality: 82 }).toFile(`${OUT}/${nome}`);
    versoes.push({ w: info.width, arq: nome });
  }
  manifesto.push({ id, origem: arquivo, largura: meta.width, altura: meta.height, versoes });
  console.log(`${id}  ${meta.width}x${meta.height}  ${arquivo.slice(0, 46)}`);
}

await writeFile(`src/lib/demos/${pasta}.json`, JSON.stringify(manifesto, null, 2));
console.log(`prontas: ${n} · manifesto em src/lib/demos/${pasta}.json`);
