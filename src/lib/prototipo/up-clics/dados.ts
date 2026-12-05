/**
 * Dados mockados realistas da agência piloto Up Clics.
 * Produção de conteúdo audiovisual e tráfego pago.
 * Protótipo isolado: não depende de banco de dados nem autenticação.
 */

export type Departamento = "ROTEIRO" | "GRAVACAO" | "EDICAO" | "SOCIAL_MEDIA" | "TRÁFEGO_PAGO" | "ATENDIMENTO" | "FINANCEIRO";

export type EtapaPeca = "PLANEJAMENTO" | "ROTEIRO" | "CAPTACAO" | "EDICAO" | "REVISAO" | "APROVACAO" | "FINALIZADA" | "PUBLICADA";

export type StatusPeca = "AGUARDANDO" | "EM_PRODUCAO" | "REVISAO" | "APROVADA" | "REQUER_AJUSTE" | "CONCLUIDA" | "ATRASADA";

export type StatusCobranca = "ABERTA" | "VENCIDA" | "PAGA" | "ATRASADA";

export interface MembroEquipe {
  id: string;
  nome: string;
  funcao: string;
  departamento: Departamento;
  avatar: string;
  cargaAtual: number;
  cargaMaxima: number;
  isCoordenador?: boolean;
}

export interface Cliente {
  id: string;
  nome: string;
  segmento: string;
  pacote: string;
  valorMensalCents: number;
  vencimentoDia: number;
  status: "ATIVO" | "PAUSADO" | "ENCERRADO";
  responsavelId: string;
  whatsapp: string;
  email: string;
  cidade: string;
  estado: string;
}

export interface Peca {
  id: string;
  clienteId: string;
  clienteNome: string;
  titulo: string;
  tipo: string;
  etapa: EtapaPeca;
  status: StatusPeca;
  departamento: Departamento;
  responsavelId: string;
  responsavelNome: string;
  prazo: string;
  atrasada: boolean;
  versao: number;
  linkPreview?: string;
  descricao: string;
}

export interface Cobranca {
  id: string;
  clienteId: string;
  clienteNome: string;
  descricao: string;
  valorCents: number;
  vencimento: string;
  status: StatusCobranca;
  checkoutUrl?: string;
  pixCopiaCola?: string;
  pagaEm?: string;
}

export interface SolicitacaoCliente {
  id: string;
  clienteId: string;
  clienteNome: string;
  tipo: "PEDIDO" | "IDEIA" | "DUVIDA";
  texto: string;
  situacao: "ABERTA" | "EM_ANDAMENTO" | "RESPONDIDA";
  resposta?: string;
  createdAt: string;
  mensagens: Array<{ id: string; autor: "AGENCIA" | "CLIENTE"; texto: string; createdAt: string }>;
}

/** Membros da equipe por departamento (Up Clics) - inclui Coordenador */
export const EQUIPE: MembroEquipe[] = [
  { id: "m1", nome: "Ana Souza", funcao: "Roteirista", departamento: "ROTEIRO", avatar: "AS", cargaAtual: 4, cargaMaxima: 6 },
  { id: "m2", nome: "Carlos Lima", funcao: "Operador de Câmera", departamento: "GRAVACAO", avatar: "CL", cargaAtual: 3, cargaMaxima: 5 },
  { id: "m3", nome: "Beatriz Mendes", funcao: "Editora de Vídeo", departamento: "EDICAO", avatar: "BM", cargaAtual: 5, cargaMaxima: 6 },
  { id: "m4", nome: "Daniel Rocha", funcao: "Social Media", departamento: "SOCIAL_MEDIA", avatar: "DR", cargaAtual: 4, cargaMaxima: 6 },
  { id: "m5", nome: "Fernanda Alves", funcao: "Especialista de Tráfego", departamento: "TRÁFEGO_PAGO", avatar: "FA", cargaAtual: 3, cargaMaxima: 5 },
  { id: "m6", nome: "Gustavo Nunes", funcao: "Atendimento ao Cliente", departamento: "ATENDIMENTO", avatar: "GN", cargaAtual: 5, cargaMaxima: 8 },
  { id: "m7", nome: "Helena Costa", funcao: "Analista Financeiro", departamento: "FINANCEIRO", avatar: "HC", cargaAtual: 2, cargaMaxima: 4 },
  { id: "m8", nome: "Roberto Marquez", funcao: "Coordenador", departamento: "TRÁFEGO_PAGO", avatar: "RM", cargaAtual: 1, cargaMaxima: 3, isCoordenador: true },
];

/** Clientes da agência Up Clics - 30 clientes fictícios */
export const CLIENTES: Cliente[] = [
  { id: "c1", nome: "Sabor da Casa", segmento: "Gastronomia", pacote: "Conteúdo Mensal", valorMensalCents: 450000, vencimentoDia: 10, status: "ATIVO", responsavelId: "m6", whatsapp: "+55 11 99999-1111", email: "contato@sabordacasa.com.br", cidade: "São Paulo", estado: "SP" },
  { id: "c2", nome: "FitLife Suplementos", segmento: "Saúde e Bem-estar", pacote: "Tráfego Pago + Conteúdo", valorMensalCents: 890000, vencimentoDia: 5, status: "ATIVO", responsavelId: "m6", whatsapp: "+55 11 98888-2222", email: "olá@fitlife.com.br", cidade: "Campinas", estado: "SP" },
  { id: "c3", nome: "Studio Zen Yoga", segmento: "Bem-estar", pacote: "Conteúdo Básico", valorMensalCents: 320000, vencimentoDia: 15, status: "ATIVO", responsavelId: "m6", whatsapp: "+55 11 97777-3333", email: "contato@studiozen.com.br", cidade: "São Paulo", estado: "SP" },
  { id: "c4", nome: "AutoCenter Veloz", segmento: "Automotivo", pacote: "Conteúdo Completo", valorMensalCents: 620000, vencimentoDia: 20, status: "ATIVO", responsavelId: "m6", whatsapp: "+55 11 96666-4444", email: "comercial@autocenterveloz.com.br", cidade: "São Bernardo do Campo", estado: "SP" },
  { id: "c5", nome: "Boutique Flor de Lis", segmento: "Moda", pacote: "Conteúdo Mensal", valorMensalCents: 480000, vencimentoDia: 12, status: "PAUSADO", responsavelId: "m6", whatsapp: "+55 11 95555-5555", email: "contato@boutiqueflor.com.br", cidade: "São Paulo", estado: "SP" },
  { id: "c6", nome: "TechPro Informática", segmento: "Tecnologia", pacote: "Tráfego Pago", valorMensalCents: 720000, vencimentoDia: 8, status: "ATIVO", responsavelId: "m6", whatsapp: "+55 11 94444-6666", email: "vendas@techpro.com.br", cidade: "Osasco", estado: "SP" },
  { id: "c7", nome: "Pet Amor Clínica", segmento: "Veterinária", pacote: "Conteúdo Básico", valorMensalCents: 290000, vencimentoDia: 18, status: "ATIVO", responsavelId: "m6", whatsapp: "+55 11 93333-7777", email: "contato@petamor.com.br", cidade: "Guarulhos", estado: "SP" },
  { id: "c8", nome: "Casa Verde Decor", segmento: "Decoração", pacote: "Conteúdo Mensal", valorMensalCents: 380000, vencimentoDia: 14, status: "ATIVO", responsavelId: "m1", whatsapp: "+55 11 92222-8888", email: "olá@casaverde.com.br", cidade: "São Paulo", estado: "SP" },
  { id: "c9", nome: "MedLife Clinics", segmento: "Saúde", pacote: "Tráfego Pago + Conteúdo", valorMensalCents: 950000, vencimentoDia: 3, status: "ATIVO", responsavelId: "m2", whatsapp: "+55 11 91111-2233", email: "contato@medlifeclins.com.br", cidade: "São Paulo", estado: "SP" },
  { id: "c10", nome: "Nexo Tech", segmento: "Tecnologia", pacote: "Conteúdo Completo", valorMensalCents: 670000, vencimentoDia: 22, status: "ATIVO", responsavelId: "m3", whatsapp: "+55 11 95555-4477", email: "oi@nexo.tech", cidade: "São Paulo", estado: "SP" },
  { id: "c11", nome: "Gourmet Express", segmento: "Gastronomia", pacote: "Conteúdo Básico", valorMensalCents: 310000, vencimentoDia: 16, status: "PAUSADO", responsavelId: "m4", whatsapp: "+55 11 93333-2244", email: "contato@gourmetexpress.com.br", cidade: "Campinas", estado: "SP" },
  { id: "c12", nome: "EcoPulse Sustentabilidade", segmento: "Meio Ambiente", pacote: "Social Media", valorMensalCents: 250000, vencimentoDia: 28, status: "ATIVO", responsavelId: "m5", whatsapp: "+55 11 97777-3355", email: "contato@ecopulse.com.br", cidade: "São Paulo", estado: "SP" },
  { id: "c13", nome: "FitFast Treinos", segmento: "Fitness", pacote: "Tráfego Pago", valorMensalCents: 520000, vencimentoDia: 9, status: "ATIVO", responsavelId: "m5", whatsapp: "+55 11 94444-8866", email: "contato@fitfast.com.br", cidade: "São Paulo", estado: "SP" },
  { id: "c14", nome: "Luxo Autos", segmento: "Automotivo", pacote: "Conteúdo Completo", valorMensalCents: 750000, vencimentoDia: 25, status: "ATIVO", responsavelId: "m4", whatsapp: "+55 11 96666-1199", email: "comercial@luxoautos.com.br", cidade: "São Bernardo do Campo", estado: "SP" },
  { id: "c15", nome: "Ritmo Music", segmento: "Música e Entretenimento", pacote: "Conteúdo Mensal", valorMensalCents: 410000, vencimentoDia: 11, status: "ATIVO", responsavelId: "m3", whatsapp: "+55 11 95555-2288", email: "contato@ritmomusic.com.br", cidade: "Rio de Janeiro", estado: "RJ" },
  { id: "c16", nome: "Saúde Total", segmento: "Saúde", pacote: "Conteúdo Básico", valorMensalCents: 280000, vencimentoDia: 27, status: "ENCERRADO", responsavelId: "m7", whatsapp: "+55 11 93333-1177", email: "contato@saudetotal.com.br", cidade: "São Paulo", estado: "SP" },
  { id: "c17", nome: "Drona Tech", segmento: "Tecnologia", pacote: "Conteúdo Completo", valorMensalCents: 820000, vencimentoDia: 1, status: "ATIVO", responsavelId: "m2", whatsapp: "+55 11 94444-9900", email: "contato@dronatech.com.br", cidade: "São Paulo", estado: "SP" },
  { id: "c18", nome: "Cozinha Delícia", segmento: "Gastronomia", pacote: "Conteúdo Mensal", valorMensalCents: 360000, vencimentoDia: 21, status: "PAUSADO", responsavelId: "m1", whatsapp: "+55 11 92222-3344", email: "contato@cozinhadelicia.com.br", cidade: "São Paulo", estado: "SP" },
  { id: "c19", nome: "Wellness Hub", segmento: "Bem-estar", pacote: "Social Media + Tráfego", valorMensalCents: 680000, vencimentoDia: 7, status: "ATIVO", responsavelId: "m5", whatsapp: "+55 11 97777-4455", email: "contato@wellnesshub.com.br", cidade: "São Paulo", estado: "SP" },
  { id: "c20", nome: "Estilo Puro", segmento: "Moda", pacote: "Conteúdo Básico", valorMensalCents: 295000, vencimentoDia: 13, status: "ATIVO", responsavelId: "m3", whatsapp: "+55 11 95555-1166", email: "contato@estilopuro.com.br", cidade: "São Paulo", estado: "SP" },
  { id: "c21", nome: "Run Fast", segmento: "Fitness", pacote: "Tráfego Pago + Conteúdo", valorMensalCents: 590000, vencimentoDia: 6, status: "ATIVO", responsavelId: "m2", whatsapp: "+55 11 94444-5577", email: "contato@runfast.com.br", cidade: "São Paulo", estado: "SP" },
  { id: "c22", nome: "BioVida Suplementos", segmento: "Saúde", pacote: "Conteúdo Mensal", valorMensalCents: 430000, vencimentoDia: 19, status: "ATIVO", responsavelId: "m4", whatsapp: "+55 11 93333-2299", email: "contato@biovida.com.br", cidade: "São Paulo", estado: "SP" },
  { id: "c23", nome: "Nuvem Digital", segmento: "Tecnologia", pacote: "Conteúdo Completo", valorMensalCents: 710000, vencimentoDia: 2, status: "ATIVO", responsavelId: "m3", whatsapp: "+55 11 94444-3300", email: "oi@nuvemdigital.com.br", cidade: "São Paulo", estado: "SP" },
  { id: "c24", nome: "Foco Puro", segmento: "Gastronomia", pacote: "Social Media", valorMensalCents: 220000, vencimentoDia: 30, status: "PAUSADO", responsavelId: "m5", whatsapp: "+55 11 92222-1122", email: "contato@focopuro.com.br", cidade: "São Paulo", estado: "SP" },
  { id: "c25", nome: "Ação Pura", segmento: "Automotivo", pacote: "Conteúdo Completo", valorMensalCents: 690000, vencimentoDia: 17, status: "ATIVO", responsavelId: "m4", whatsapp: "+55 11 96666-2211", email: "contato@acaopura.com.br", cidade: "São Bernardo do Campo", estado: "SP" },
  { id: "c26", nome: "Mente Sã", segmento: "Bem-estar", pacote: "Conteúdo Básico", valorMensalCents: 330000, vencimentoDia: 15, status: "ATIVO", responsavelId: "m1", whatsapp: "+55 11 93333-4455", email: "contato@mentesae.com.br", cidade: "São Paulo", estado: "SP" },
  { id: "c27", nome: "Impacto Digital", segmento: "Tecnologia", pacote: "Tráfego Pago", valorMensalCents: 880000, vencimentoDia: 4, status: "ATIVO", responsavelId: "m2", whatsapp: "+55 11 94444-7788", email: "contato@impactodigital.com.br", cidade: "São Paulo", estado: "SP" },
  { id: "c28", nome: "Viva Viagens", segmento: "Viagens e Turismo", pacote: "Conteúdo Mensal", valorMensalCents: 550000, vencimentoDia: 24, status: "ATIVO", responsavelId: "m5", whatsapp: "+55 11 97777-5566", email: "contato@vivaviagens.com.br", cidade: "Rio de Janeiro", estado: "RJ" },
  { id: "c29", nome: "Luz Pura", segmento: "Energia Solar", pacote: "Social Media", valorMensalCents: 300000, vencimentoDia: 26, status: "ENCERRADO", responsavelId: "m7", whatsapp: "+55 11 93333-6699", email: "contato@luzpura.com.br", cidade: "São Paulo", estado: "SP" },
  { id: "c30", nome: "Estelar Cosméticos", segmento: "Beleza e Estética", pacote: "Conteúdo Completo", valorMensalCents: 470000, vencimentoDia: 23, status: "ATIVO", responsavelId: "m3", whatsapp: "+55 11 95555-3322", email: "contato@estalercosmeticos.com.br", cidade: "São Paulo", estado: "SP" },
];

/** Peças em produção (up clics) */
export const PECAS: Peca[] = [
  { id: "p1", clienteId: "c1", clienteNome: "Sabor da Casa", titulo: "Reels Bastidores da Cozinha + CTA Oferta", tipo: "Vídeo", etapa: "EDICAO", status: "EM_PRODUCAO", departamento: "EDICAO", responsavelId: "m3", responsavelNome: "Beatriz Mendes", prazo: "05/12/2026", atrasada: false, versao: 2, descricao: "Bastidores da preparação dos pratos com chamada para o delivery." },
  { id: "p2", clienteId: "c2", clienteNome: "FitLife Suplementos", titulo: "Campanha Black Friday - Anúncios Instagram", tipo: "Imagem", etapa: "APROVACAO", status: "AGUARDANDO", departamento: "TRÁFEGO_PAGO", responsavelId: "m5", responsavelNome: "Fernanda Alves", prazo: "04/12/2026", atrasada: false, versao: 1, linkPreview: "https://preview.upclics.com.br/fitlife-bf", descricao: "Criativos de anúncios para campanha de Black Friday." },
  { id: "p3", clienteId: "c3", clienteNome: "Studio Zen Yoga", titulo: "Vídeo Aula Yoga Matinal", tipo: "Vídeo", etapa: "ROTEIRO", status: "EM_PRODUCAO", departamento: "ROTEIRO", responsavelId: "m1", responsavelNome: "Ana Souza", prazo: "07/12/2026", atrasada: false, versao: 1, descricao: "Roteiro e gravação de aula de yoga para iniciantes." },
  { id: "p4", clienteId: "c4", clienteNome: "AutoCenter Veloz", titulo: "Reels Promoção Revisão de Fim de Ano", tipo: "Vídeo", etapa: "CAPTACAO", status: "ATRASADA", departamento: "GRAVACAO", responsavelId: "m2", responsavelNome: "Carlos Lima", prazo: "02/12/2026", atrasada: true, versao: 1, descricao: "Gravação em estúdio para promoção de revisão veicular." },
  { id: "p5", clienteId: "c6", clienteNome: "TechPro Informática", titulo: "Posts Lançamento Notebook", tipo: "Imagem", etapa: "EDICAO", status: "EM_PRODUCAO", departamento: "SOCIAL_MEDIA", responsavelId: "m4", responsavelNome: "Daniel Rocha", prazo: "06/12/2026", atrasada: false, versao: 1, descricao: "Posts sociais para lançamento de linha de notebooks." },
  { id: "p6", clienteId: "c7", clienteNome: "Pet Amor Clínica", titulo: "Vídeo Dicas de Verão para Pets", tipo: "Vídeo", etapa: "REVISAO", status: "REVISAO", departamento: "EDICAO", responsavelId: "m3", responsavelNome: "Beatriz Mendes", prazo: "05/12/2026", atrasada: false, versao: 2, descricao: "Revisão final do vídeo de dicas de verão para pets." },
  { id: "p7", clienteId: "c1", clienteNome: "Sabor da Casa", titulo: "Fotos Cardápio de Natal", tipo: "Foto", etapa: "EDICAO", status: "REQUER_AJUSTE", departamento: "EDICAO", responsavelId: "m3", responsavelNome: "Beatriz Mendes", prazo: "05/12/2026", atrasada: false, versao: 1, descricao: "Fotos dos pratos especiais de Natal. Requer ajuste de iluminação." },
];

/** Cobranças dos clientes */
export const COBRANCAS: Cobranca[] = [
  { id: "b1", clienteId: "c1", clienteNome: "Sabor da Casa", descricao: "Mensalidade - Conteúdo Mensal Dez/2026", valorCents: 450000, vencimento: "10/12/2026", status: "ABERTA", checkoutUrl: "https://pag.upclics.com.br/b1", pixCopiaCola: "00020126580014BR.GOV.BCB.PIX01111234567890123456789012345678901234567890123456789052040000530398654054500000005802BR5925Sabor da Casa6009Sao Paulo62250516TxId=ABC123DEF4567896304A1A0", pagaEm: undefined },
  { id: "b2", clienteId: "c2", clienteNome: "FitLife Suplementos", descricao: "Mensalidade - Tráfego Pago + Conteúdo Dez/2026", valorCents: 890000, vencimento: "05/12/2026", status: "PAGA", checkoutUrl: "https://pag.upclics.com.br/b2", pixCopiaCola: "00020126580014BR.GOV.BCB.PIX011198765432101234567890123456789012345678901234567890520400005303986540548900000005802BR5920FitLife Suplementos6009Campinas62250516TxId=XYZ987QWE6543216304B2B0", pagaEm: "04/12/2026" },
  { id: "b3", clienteId: "c3", clienteNome: "Studio Zen Yoga", descricao: "Mensalidade - Conteúdo Básico Dez/2026", valorCents: 320000, vencimento: "15/12/2026", status: "ABERTA", checkoutUrl: "https://pag.upclics.com.br/b3", pixCopiaCola: "00020126580014BR.GOV.BCB.PIX0111111111111111111111111111111111111111111111111111520400005303986540543200000005802BR5916Studio Zen Yoga6009Sao Paulo62250516TxId=ZZZ000AAA1112226304C3C0", pagaEm: undefined },
  { id: "b4", clienteId: "c4", clienteNome: "AutoCenter Veloz", descricao: "Mensalidade - Conteúdo Completo Dez/2026", valorCents: 620000, vencimento: "20/12/2026", status: "ABERTA", checkoutUrl: "https://pag.upclics.com.br/b4", pixCopiaCola: "00020126580014BR.GOV.BCB.PIX0111222222222222222222222222222222222222222222222222520400005303986540546200000005802BR5924AutoCenter Veloz6009Sao Bernardo do Campo62250516TxId=VVV333BBB4445556304D4D0", pagaEm: undefined },
  { id: "b5", clienteId: "c5", clienteNome: "Boutique Flor de Lis", descricao: "Mensalidade - Conteúdo Mensal Nov/2026", valorCents: 480000, vencimento: "12/11/2026", status: "VENCIDA", checkoutUrl: "https://pag.upclics.com.br/b5", pixCopiaCola: "00020126580014BR.GOV.BCB.PIX0111333333333333333333333333333333333333333333333333520400005303986540544800000005802BR5923Boutique Flor de Lis6009Sao Paulo62250516TxId=BBB111CCC2223336304E5E0", pagaEm: undefined },
  { id: "b6", clienteId: "c6", clienteNome: "TechPro Informática", descricao: "Mensalidade - Tráfego Pago Dez/2026", valorCents: 720000, vencimento: "08/12/2026", status: "ATRASADA", checkoutUrl: "https://pag.upclics.com.br/b6", pixCopiaCola: "00020126580014BR.GOV.BCB.PIX0111444444444444444444444444444444444444444444444444520400005303986540547200000005802BR5920TechPro Informática6009Osasco62250516TxId=TTT555DDD6667776304F6F0", pagaEm: undefined },
  { id: "b7", clienteId: "c7", clienteNome: "Pet Amor Clínica", descricao: "Mensalidade - Conteúdo Básico Dez/2026", valorCents: 290000, vencimento: "18/12/2026", status: "ABERTA", checkoutUrl: "https://pag.upclics.com.br/b7", pixCopiaCola: "00020126580014BR.GOV.BCB.PIX0111555555555555555555555555555555555555555555555555520400005303986540542900000005802BR5917Pet Amor Clínica6009Guarulhos62250516TxId=PPP777QQQ8889996304G7G0", pagaEm: undefined },
];

/** Solicitações dos clientes pelo portal */
export const SOLICITACOES: SolicitacaoCliente[] = [
  {
    id: "s1", clienteId: "c1", clienteNome: "Sabor da Casa", tipo: "PEDIDO",
    texto: "Precisamos de um vídeo extra para a campanha de Natal, com foco em delivery.",
    situacao: "EM_ANDAMENTO",
    createdAt: "02/12/2026",
    mensagens: [
      { id: "sm1", autor: "CLIENTE", texto: "Precisamos de um vídeo extra para a campanha de Natal, com foco em delivery.", createdAt: "02/12/2026" },
      { id: "sm2", autor: "AGENCIA", texto: "Recebido! Nossa equipe de roteiro já está trabalhando no briefing. Entrega prevista para 08/12.", createdAt: "03/12/2026" },
    ],
  },
  {
    id: "s2", clienteId: "c2", clienteNome: "FitLife Suplementos", tipo: "IDEIA",
    texto: "Gostaríamos de criar uma série de Reels com depoimentos de clientes.",
    situacao: "ABERTA",
    createdAt: "01/12/2026",
    mensagens: [],
  },
  {
    id: "s3", clienteId: "c4", clienteNome: "AutoCenter Veloz", tipo: "DUVIDA",
    texto: "Qual o prazo para publicar o vídeo da promoção de revisão?",
    situacao: "RESPONDIDA",
    resposta: "O vídeo está em gravação atrasada, mas será concluído e publicado até 06/12.",
    createdAt: "30/11/2026",
    mensagens: [
      { id: "sm3", autor: "CLIENTE", texto: "Qual o prazo para publicar o vídeo da promoção de revisão?", createdAt: "30/11/2026" },
    ],
  },
];

/** Cores por departamento */
export const DEPARTAMENTO_COR: Record<Departamento, string> = {
  ROTEIRO: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  GRAVACAO: "bg-purple-500/10 text-purple-600 border-purple-500/20",
  EDICAO: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  SOCIAL_MEDIA: "bg-pink-500/10 text-pink-600 border-pink-500/20",
  TRÁFEGO_PAGO: "bg-orange-500/10 text-orange-600 border-orange-500/20",
  ATENDIMENTO: "bg-indigo-500/10 text-indigo-600 border-indigo-500/20",
  FINANCEIRO: "bg-slate-500/10 text-slate-600 border-slate-500/20",
};

export const DEPARTAMENTO_LABEL: Record<Departamento, string> = {
  ROTEIRO: "Roteiro",
  GRAVACAO: "Gravação",
  EDICAO: "Edição",
  SOCIAL_MEDIA: "Social Media",
  TRÁFEGO_PAGO: "Tráfego Pago",
  ATENDIMENTO: "Atendimento",
  FINANCEIRO: "Financeiro",
};

/** Utilitários */
export function formatBRL(cents: number): string {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);
}

export function clientesAtivos(): Cliente[] {
  return CLIENTES.filter((c) => c.status === "ATIVO");
}

export function receitaMensalCents(): number {
  return CLIENTES.filter((c) => c.status === "ATIVO").reduce((acc, c) => acc + c.valorMensalCents, 0);
}

export function pecasPorDepartamento(departamento: Departamento): Peca[] {
  return PECAS.filter((p) => p.departamento === departamento);
}

export function cobrancasPorCliente(clienteId: string): Cobranca[] {
  return COBRANCAS.filter((b) => b.clienteId === clienteId);
}

export function solicitacoesPorCliente(clienteId: string): SolicitacaoCliente[] {
  return SOLICITACOES.filter((s) => s.clienteId === clienteId);
}
