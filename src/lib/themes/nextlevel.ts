/**
 * Tema Nextlevel — configuração de aparência e conteúdo.
 *
 * Regra: nada que o lojista troca fica escrito no componente. Cor, marca, banner,
 * frete grátis, parcelas e PIX vivem aqui (ou no banco, quando instalado), e o
 * tema inteiro obedece. É o mesmo contrato que o editor de aparência usa.
 */

export type Paleta = {
  id: string;
  nome: string;
  destaque: string;
  destaqueEscuro: string;
  ink: string;
  papel: string;
  creme: string;
  suave: string;
};

/** Paletas prontas: o lojista escolhe uma e o tema inteiro acompanha. */
export const PALETAS: Paleta[] = [
  { id: "ouro", nome: "Ouro sobre marfim", destaque: "#b08d57", destaqueEscuro: "#8f7043", ink: "#171512", papel: "#ffffff", creme: "#f7f3ec", suave: "#efe7da" },
  { id: "rosa", nome: "Rosé sobre blush", destaque: "#c58a80", destaqueEscuro: "#a06c63", ink: "#1d1718", papel: "#fffdfd", creme: "#fbf1ef", suave: "#f3e2de" },
  { id: "prata", nome: "Prata sobre gelo", destaque: "#8d9299", destaqueEscuro: "#6b7076", ink: "#14171a", papel: "#ffffff", creme: "#f3f5f7", suave: "#e6eaee" },
  { id: "esmeralda", nome: "Esmeralda sobre areia", destaque: "#2f6f57", destaqueEscuro: "#23543f", ink: "#12181a", papel: "#ffffff", creme: "#f2f5f0", suave: "#e2ebe3" },
  { id: "grafite", nome: "Grafite sobre linho", destaque: "#1f1f1f", destaqueEscuro: "#000000", ink: "#111111", papel: "#ffffff", creme: "#f4f2ef", suave: "#e8e4de" },
  { id: "vinho", nome: "Vinho sobre champanhe", destaque: "#7a2335", destaqueEscuro: "#5c1a28", ink: "#1a1214", papel: "#ffffff", creme: "#faf3ef", suave: "#f0dfda" },
];

export const paletaPorId = (id: string): Paleta => PALETAS.find((p) => p.id === id) ?? PALETAS[0]!;

/** Tamanhos recomendados de cada banner — é o que o editor mostra ao cliente. */
export type BannerSpec = {
  id: string;
  nome: string;
  onde: string;
  desktop: string;
  mobile: string;
  proporcao: string;
  peso: string;
};

export const BANNERS: BannerSpec[] = [
  { id: "abertura", nome: "Abertura (hero)", onde: "Topo da home, texto sobre a imagem", desktop: "1920×1050", mobile: "1080×1350", proporcao: "1.83:1 no PC · 4:5 no celular", peso: "até 300 KB" },
  { id: "faixa", nome: "Faixa fina", onde: "Barra de aviso abaixo do cabeçalho", desktop: "1800×360", mobile: "1080×300", proporcao: "5:1", peso: "até 120 KB" },
  { id: "duplo", nome: "Banner duplo", onde: "Dois banners lado a lado", desktop: "1200×600 cada", mobile: "800×600 cada", proporcao: "2:1", peso: "até 180 KB" },
  { id: "trio", nome: "Trio de banners", onde: "Três banners lado a lado", desktop: "800×400 cada", mobile: "600×400 cada", proporcao: "2:1", peso: "até 120 KB" },
  { id: "colecao", nome: "Coleção em destaque", onde: "Blocos com marca e imagem lateral", desktop: "800×800", mobile: "800×600", proporcao: "1:1", peso: "até 180 KB" },
  { id: "categoria", nome: "Círculo de categoria", onde: "Carrossel de categorias", desktop: "600×600", mobile: "400×400", proporcao: "1:1 (assunto no centro)", peso: "até 80 KB" },
  { id: "produto", nome: "Foto de produto", onde: "Vitrine, cartão e página do produto", desktop: "1000×1000", mobile: "1000×1000", proporcao: "1:1", peso: "até 150 KB" },
  { id: "logo", nome: "Logo", onde: "Cabeçalho e rodapé", desktop: "SVG ou PNG 600×200", mobile: "480×160", proporcao: "3:1, fundo transparente", peso: "até 40 KB" },
  { id: "favicon", nome: "Ícone / favicon", onde: "Aba do navegador e atalho", desktop: "512×512", mobile: "512×512", proporcao: "1:1", peso: "até 30 KB" },
];

export type BannerConteudo = {
  desktop: string;
  mobile: string;
  alt: string;
  /** Ponto focal do recorte no celular (0–100). */
  focoX: number;
  focoY: number;
  /** Texto que aparece sobre a imagem (vazio = sem texto). */
  sobretitulo?: string;
  titulo?: string;
  sub?: string;
  botao?: string;
  link?: string;
};

export type SlideHero = { desktop: string; mobile: string; alt: string; link: string };

export type Aparencia = {
  marca: string;
  slogan: string;
  paletaId: string;
  destaque: string;
  ink: string;
  whatsapp: string;
  instagram: string;
  cidade: string;
  horario: string;
  emailContato: string;
  freteGratisCents: number;
  parcelas: number;
  pixOffPercent: number;
  /** Os três banners do topo, na ordem. */
  slides: SlideHero[];
  banners: Record<string, BannerConteudo>;
};

export const CHAVE_APARENCIA = "nl:aparencia-v1";

const foto = (id: string) => `/demos/joias/opt/${id}.webp`;

/** Padrão de fábrica: o tema já abre bonito antes do cliente trocar nada. */
export const APARENCIA_PADRAO: Aparencia = {
  marca: "Áurea Joias",
  slogan: "Feita para quem valoriza todos os detalhes",
  paletaId: "ouro",
  destaque: "#b08d57",
  ink: "#171512",
  whatsapp: "5511999990000",
  instagram: "@aureajoias",
  cidade: "São Paulo | SP",
  horario: "Seg a Sex das 9h às 18h",
  emailContato: "contato@aureajoias.com.br",
  freteGratisCents: 24900,
  parcelas: 6,
  pixOffPercent: 5,
  slides: [
    { desktop: "/demos/joias/opt/hero-1-1920.webp", mobile: "/demos/joias/opt/hero-1-1200.webp", alt: "Nova coleção Âmbar: colar e anel com pedras âmbar", link: "#vitrine" },
    { desktop: "/demos/joias/opt/hero-2-1920.webp", mobile: "/demos/joias/opt/hero-2-1200.webp", alt: "Coleção em destaque", link: "#vitrine" },
    { desktop: "/demos/joias/opt/hero-3-1920.webp", mobile: "/demos/joias/opt/hero-3-1200.webp", alt: "Coleção em destaque", link: "#vitrine" },
  ],
  banners: {
    abertura: { desktop: "/demos/joias/opt/hero-modelo-1200.webp", mobile: "/demos/joias/opt/hero-modelo-800.webp", alt: "Modelo usando brincos de ouro da coleção", focoX: 50, focoY: 45, sobretitulo: "brincos", titulo: "Spiral", sub: "Feita para quem valoriza todos os detalhes", botao: "APROVEITE", link: "#vitrine" },
    faixa: { desktop: foto("j03-800"), mobile: foto("j03-400"), alt: "Ganhe frete grátis", focoX: 50, focoY: 50 },
    duplo: { desktop: foto("j02-800"), mobile: foto("j02-400"), alt: "Banner duplo", focoX: 50, focoY: 50 },
    trio: { desktop: foto("j14-800"), mobile: foto("j14-400"), alt: "Banner trio", focoX: 50, focoY: 50 },
    colecao: { desktop: foto("j17-800"), mobile: foto("j17-400"), alt: "Coleção", focoX: 50, focoY: 50 },
    categoria: { desktop: foto("j08-800"), mobile: foto("j08-400"), alt: "", focoX: 50, focoY: 50 },
  },
};

export const precoBR = (cents: number) => (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/** Versão comparável para saber se o lojista mexeu em algo. */
export const aparenciaSerializada = (a: Aparencia) => JSON.stringify(a);
