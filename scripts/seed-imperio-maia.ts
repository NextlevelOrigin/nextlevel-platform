import { prisma } from "@/lib/db/prisma";
import { applyThemeToStore } from "@/lib/themes/install";

const THEME_ID = "imperio-maia";
const STORE_SLUG = "imperio-maia-semi-joias";

const db = {
  store: {
    findUnique: (args: { where: { id: string } }) => prisma.store.findUnique(args),
    update: (args: { where: { id: string }; data: { themeKey: string; templates: string } }) =>
      prisma.store.update(args),
  },
};

const CATEGORIES = [
  { name: "Colares", slug: "colares" },
  { name: "Brincos", slug: "brincos" },
  { name: "Anéis", slug: "aneis" },
  { name: "Pulseiras", slug: "pulseiras" },
  { name: "Tornozeleiras", slug: "tornozeleiras" },
  { name: "Kits e Conjuntos", slug: "kits" },
];

const PRODUCTS: Array<{
  slug: string;
  name: string;
  description: string;
  category: string;
  priceCents: number;
  compareAtPriceCents: number | null;
  images: Array<{ url: string; alt: string }>;
}> = [
  {
    slug: "colar-lua-prata-925",
    name: "Colar Lua em Prata 925",
    description: "Colar delicado com pingente de lua em prata 925 e banho de ródio. Corrente ajustável.",
    category: "colares",
    priceCents: 12990,
    compareAtPriceCents: 17990,
    images: [{ url: "https://picsum.photos/seed/colar-lua/800/800", alt: "Colar Lua em Prata 925" }],
  },
  {
    slug: "colar-coracao-banho-ouro",
    name: "Colar Coração Banho de Ouro",
    description: "Colar com pingente de coração em banho de ouro 18k, acabamento polido e resistente.",
    category: "colares",
    priceCents: 9990,
    compareAtPriceCents: 13990,
    images: [{ url: "https://picsum.photos/seed/colar-coracao/800/800", alt: "Colar Coração Banho de Ouro" }],
  },
  {
    slug: "colar-ponto-de-luz-zirconia",
    name: "Colar Ponto de Luz com Zircônia",
    description: "Colar minimalista com zircônia cúbica que capta a luz em todos os ângulos.",
    category: "colares",
    priceCents: 8990,
    compareAtPriceCents: null,
    images: [{ url: "https://picsum.photos/seed/colar-zirconia/800/800", alt: "Colar Ponto de Luz com Zircônia" }],
  },
  {
    slug: "brinco-argola-dourada-clasico",
    name: "Brinco Argola Dourada Clássico",
    description: "Par de argolas douradas clássicas com fecho de pressão e banho de ouro.",
    category: "brincos",
    priceCents: 5990,
    compareAtPriceCents: 7990,
    images: [{ url: "https://picsum.photos/seed/brinco-argola/800/800", alt: "Brinco Argola Dourada Clássico" }],
  },
  {
    slug: "brinco-perola-banho-ouro",
    name: "Brinco Pérola Banho de Ouro",
    description: "Brinco com pérola sintética e banho de ouro, elegante para o dia a dia.",
    category: "brincos",
    priceCents: 6990,
    compareAtPriceCents: null,
    images: [{ url: "https://picsum.photos/seed/brinco-perola/800/800", alt: "Brinco Pérola Banho de Ouro" }],
  },
  {
    slug: "brinco-gota-zirconia",
    name: "Brinco Gota com Zircônia",
    description: "Brinco em gota com zircônias cravadas, banho de ródio e brilho intenso.",
    category: "brincos",
    priceCents: 7990,
    compareAtPriceCents: 10990,
    images: [{ url: "https://picsum.photos/seed/brinco-gota/800/800", alt: "Brinco Gota com Zircônia" }],
  },
  {
    slug: "anel-solitario-zirconia",
    name: "Anel Solitário Zircônia",
    description: "Anel solitário com zircônia cúbica em aro de prata 925 com banho de ródio.",
    category: "aneis",
    priceCents: 8990,
    compareAtPriceCents: 12990,
    images: [{ url: "https://picsum.photos/seed/anel-solitario/800/800", alt: "Anel Solitário Zircônia" }],
  },
  {
    slug: "anel-alianca-prata-925",
    name: "Aliança Prata 925",
    description: "Aliança clássica em prata 925 com acabamento fosco e conforto interno.",
    category: "aneis",
    priceCents: 10990,
    compareAtPriceCents: null,
    images: [{ url: "https://picsum.photos/seed/anel-alianca/800/800", alt: "Aliança Prata 925" }],
  },
  {
    slug: "pulseira-berloque-borboleta",
    name: "Pulseira Berloque Borboleta",
    description: "Pulseira com berloques de borboleta em banho de ouro, fecho em coração.",
    category: "pulseiras",
    priceCents: 7990,
    compareAtPriceCents: 11990,
    images: [{ url: "https://picsum.photos/seed/pulseira-borboleta/800/800", alt: "Pulseira Berloque Borboleta" }],
  },
  {
    slug: "pulseira-bracelete-rigida",
    name: "Pulseira Bracelete Rígida",
    description: "Bracelete rígido em banho de ouro com detalhe geométrico minimalista.",
    category: "pulseiras",
    priceCents: 9990,
    compareAtPriceCents: null,
    images: [{ url: "https://picsum.photos/seed/pulseira-rigida/800/800", alt: "Pulseira Bracelete Rígida" }],
  },
  {
    slug: "tornozeleira-pingo-de-luz",
    name: "Tornozeleira Pingo de Luz",
    description: "Tornozeleira delicada com pingente de zircônia, ajustável e confortável.",
    category: "tornozeleiras",
    priceCents: 4990,
    compareAtPriceCents: 6990,
    images: [{ url: "https://picsum.photos/seed/tornozeleira/800/800", alt: "Tornozeleira Pingo de Luz" }],
  },
  {
    slug: "kit-presente-basico",
    name: "Kit Presente Essencial",
    description: "Kit com colar, brincos e pulseira em banho de ouro, em embalagem para presente.",
    category: "kits",
    priceCents: 19990,
    compareAtPriceCents: 27990,
    images: [{ url: "https://picsum.photos/seed/kit-presente/800/800", alt: "Kit Presente Essencial" }],
  },
];

async function main() {
  const existing = await prisma.store.findUnique({ where: { slug: STORE_SLUG } });

  const store =
    existing ??
    (await prisma.store.create({
      data: {
        name: "Império Maia Semi Joias",
        slug: STORE_SLUG,
        logoText: "Império Maia",
        primaryColor: "#B8935A",
        accentColor: "#B8935A",
        showcaseTheme: THEME_ID,
        contactEmail: "contato@imperiomaia.com.br",
        address: "São Paulo - SP",
      },
    }));

  const categoryBySlug = new Map<string, string>();
  for (const category of CATEGORIES) {
    const saved = await prisma.category.upsert({
      where: { storeId_slug: { storeId: store.id, slug: category.slug } },
      create: { name: category.name, slug: category.slug, storeId: store.id },
      update: { name: category.name },
    });
    categoryBySlug.set(category.slug, saved.id);
  }

  for (const product of PRODUCTS) {
    const categoryId = categoryBySlug.get(product.category);
    if (!categoryId) throw new Error(`Categoria não encontrada: ${product.category}`);

    const saved = await prisma.product.upsert({
      where: { storeId_slug: { storeId: store.id, slug: product.slug } },
      create: {
        slug: product.slug,
        name: product.name,
        description: product.description,
        priceCents: product.priceCents,
        compareAtPriceCents: product.compareAtPriceCents,
        available: true,
        freeShipping: product.priceCents >= 19900,
        storeId: store.id,
        categoryId,
      },
      update: {
        name: product.name,
        description: product.description,
        priceCents: product.priceCents,
        compareAtPriceCents: product.compareAtPriceCents,
        available: true,
        freeShipping: product.priceCents >= 19900,
        categoryId,
      },
    });

    await prisma.productImage.deleteMany({ where: { productId: saved.id } });
    await prisma.productImage.createMany({
      data: product.images.map((image, index) => ({
        url: image.url,
        alt: image.alt,
        productId: saved.id,
        sortOrder: index,
      })),
    });
  }

  await applyThemeToStore(db, store.id, THEME_ID);
  console.log(`Tema "${THEME_ID}" aplicado em ${store.slug} (${store.id}).`);
  console.log(`URL da vitrine: /store/${store.slug}/twig`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
