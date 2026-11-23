/**
 * Prepara os três banners de abertura (1920x640) em versões 1920 e 1200.
 * Uso: node scripts/gerar-heroes.mjs
 */
import sharp from "sharp";
import manifesto from "../src/lib/demos/joias.json" with { type: "json" };

const ids = ["j17", "j18", "j19"];
let n = 0;
for (const id of ids) {
  const entrada = manifesto.find((e) => e.id === id);
  if (!entrada) { console.error("não achei", id); continue; }
  const origem = `public/demos/joias/${entrada.origem}`;
  n += 1;
  for (const largura of [1200, 1920]) {
    const saida = `public/demos/joias/opt/hero-${n}-${largura}.webp`;
    await sharp(origem).resize({ width: largura }).webp({ quality: 84 }).toFile(saida);
    const info = await sharp(saida).metadata();
    console.log(`${saida} → ${info.width}x${info.height}`);
  }
}
