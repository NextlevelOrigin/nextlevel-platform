import manifesto from "@/lib/demos/joias.json";

type Versao = { w: number; arq: string };
type Entrada = { id: string; origem: string; largura: number; altura: number; versoes: Versao[] };
const ARQUIVOS = manifesto as Entrada[];

/** Foto + versões reais (o manifesto evita srcSet mentindo sobre o tamanho). */
export function fotoJoia(id: string) {
  const versoes = ARQUIVOS.find((a) => a.id === id)?.versoes ?? [];
  const maior = versoes[versoes.length - 1];
  return {
    imageUrl: maior ? `/demos/joias/opt/${maior.arq}` : undefined,
    srcSet: versoes.map((v) => `/demos/joias/opt/${v.arq} ${v.w}w`).join(", ") || undefined,
  };
}

export type Banho = "Ouro" | "Prata" | "Rosé";

export type Joia = {
  id: string;
  nome: string;
  categoria: "Anéis" | "Brincos" | "Colares" | "Pulseiras";
  precoCents: number;
  precoAntigoCents?: number;
  parcelas: number;
  nota: number;
  avaliacoes: number;
  selo?: string;
  esgotado?: boolean;
  descricao: string;
  banhos: Banho[];
  /** Anéis têm medida; as demais peças são tamanho único. */
  tamanhos?: string[];
};

const ANEIS = ["16", "18", "20", "22"];

/**
 * Catálogo de demonstração das joias — as fotos vieram da pasta `public/demos/joias`.
 * Nomes, preços e notas são ilustrativos e a tela deixa isso explícito.
 */
export const JOIAS: Joia[] = [
  { id: "j06", nome: "Brinco Argola Cravejada", categoria: "Brincos", precoCents: 24990, precoAntigoCents: 29990, parcelas: 6, nota: 4.9, avaliacoes: 63, selo: "Novo", descricao: "Argola média com zircônias cravejadas à mão. Fecho de pressão reforçado.", banhos: ["Ouro", "Prata", "Rosé"] },
  { id: "j07", nome: "Colar Ponto de Luz", categoria: "Colares", precoCents: 29990, parcelas: 6, nota: 5, avaliacoes: 41, descricao: "Corrente fina com ponto de luz central. Comprimento ajustável com extensor.", banhos: ["Ouro", "Prata"] },
  { id: "j08", nome: "Anel Solitário Zircônia", categoria: "Anéis", precoCents: 19990, parcelas: 4, nota: 4.8, avaliacoes: 128, selo: "Mais vendido", descricao: "Aro fino com zircônia central. Disponível em medidas 16 a 22.", banhos: ["Ouro", "Prata", "Rosé"], tamanhos: ANEIS },
  { id: "j09", nome: "Pulseira Elo Médio", categoria: "Pulseiras", precoCents: 22990, parcelas: 6, nota: 4.7, avaliacoes: 57, descricao: "Elo médio com fecho de segurança. Caimento confortável no pulso.", banhos: ["Ouro", "Prata"] },
  { id: "j10", nome: "Brinco Gota", categoria: "Brincos", precoCents: 18990, precoAntigoCents: 22990, parcelas: 4, nota: 4.9, avaliacoes: 96, descricao: "Gota delicada com movimento. Leve para usar o dia inteiro.", banhos: ["Ouro", "Rosé"] },
  { id: "j11", nome: "Choker Renda", categoria: "Colares", precoCents: 25990, parcelas: 6, nota: 4.6, avaliacoes: 34, descricao: "Choker com detalhe vazado inspirado em renda. Fecho ajustável.", banhos: ["Ouro", "Prata"] },
  { id: "j12", nome: "Anel Aro Duplo", categoria: "Anéis", precoCents: 14990, parcelas: 3, nota: 4.8, avaliacoes: 210, descricao: "Dois aros finos em uma peça só. Empilhável com outros anéis.", banhos: ["Ouro", "Prata", "Rosé"], tamanhos: ANEIS },
  { id: "j13", nome: "Tornozeleira Fio Torcido", categoria: "Pulseiras", precoCents: 12990, parcelas: 3, nota: 4.5, avaliacoes: 22, esgotado: true, descricao: "Fio torcido com extensor de 3 cm. Peça de verão.", banhos: ["Ouro"] },
];

/** Acréscimo por banho (o ouro custa mais). `Prata` é o preço base. */
export const ACRESCIMO_BANHO: Record<Banho, number> = { Prata: 0, Ouro: 3000, Rosé: 1500 };

export const CATEGORIAS_JOIA = ["Anéis", "Brincos", "Colares", "Pulseiras"];

export const joiaPorId = (id: string) => JOIAS.find((j) => j.id === id);
export const joiasPorIds = (ids: string[]) => ids.map((id) => joiaPorId(id)).filter((j): j is Joia => !!j);

export const imagemHero = () => fotoJoia("j21");
export const imagemTopo = () => fotoJoia("j01");
