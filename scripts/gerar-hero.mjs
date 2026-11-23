/**
 * Gera o banner de abertura a partir da foto da modelo, cortando a faixa de texto
 * que vinha queimada no topo da imagem original (evita título duplicado no hero).
 * Uso: node scripts/gerar-hero.mjs
 */
import sharp from "sharp";
import manifesto from "../src/lib/demos/joias.json" with { type: "json" };

const entrada = manifesto.find((e) => e.id === "j01");
if (!entrada) { console.error("j01 não encontrado no manifesto"); process.exit(1); }

const origem = `public/demos/joias/${entrada.origem}`;
const meta = await sharp(origem).metadata();
const corteTopo = Math.round((meta.height ?? 1500) * 0.18); // tira a arte com o texto do topo
const altura = (meta.height ?? 1500) - corteTopo;

for (const largura of [800, 1200]) {
  const saida = `public/demos/joias/opt/hero-modelo-${largura}.webp`;
  await sharp(origem)
    .extract({ left: 0, top: corteTopo, width: meta.width ?? 1080, height: altura })
    .resize({ width: largura })
    .webp({ quality: 82 })
    .toFile(saida);
  const info = await sharp(saida).metadata();
  console.log(`${saida} → ${info.width}x${info.height}`);
}
