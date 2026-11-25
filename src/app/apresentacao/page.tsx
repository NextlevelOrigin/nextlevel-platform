import Link from "next/link";
import Image from "next/image";
import { Sparkles, Rocket, ShieldCheck, BarChart3, Users, Mail, Phone, ArrowUpRight } from "lucide-react";
import { getBrand } from "@/lib/brand-server";
import PersonaTabs from "./persona-tabs";

export const dynamic = "force-dynamic";

/** Configuração escalável dos módulos da apresentação.
 *  Para adicionar/remover um módulo, basta editar este array.
 *  As imagens ficam em public/apresentacao/ e são referenciadas pelo caminho relativo.
 */
export const MODULOS = [
  {
    id: "dashboard",
    title: "Dashboard da agência",
    subtitle: "Visão unificada de carteira, receita e desempenho",
    image: "/apresentacao/agencia-01-dashboard.png",
    tags: ["ROI", "Oversight", "Eficiência"],
    valueProps: {
      gestor: "Acompanhe receita, churn e pipeline por cliente num único painel. Decisão baseada em dados, não em planilha.",
      equipe: "Menos abas abertas. Tarefas do dia e métricas de cada cliente num clique.",
      cliente: "Transparência total: métricas combinadas do seu negócio em tempo real.",
    },
  },
  {
    id: "comercial",
    title: "Comercial",
    subtitle: "Funil padronizado e previsibilidade de MRR",
    image: "/apresentacao/agencia-02-comercial.png",
    tags: ["Vendas", "Proposta", "Conversão"],
    valueProps: {
      gestor: "Funil de vendas padronizado = previsibilidade de receita recorrente.",
      equipe: "Templates de proposta e follow-up automático: vende mais em menos tempo.",
      cliente: "Propostas claras e aprovação digital em 1 clique.",
    },
  },
  {
    id: "producao",
    title: "Produção",
    subtitle: "Capacidade real vs. comprometida por squad",
    image: "/apresentacao/agencia-03-producao.png",
    tags: ["Operação", "Kanban", "Entregas"],
    valueProps: {
      gestor: "Veja a carga de trabalho real de cada equipe e evite gargalos.",
      equipe: "Kanban sincronizado com contratos: sabe o que entregar e quando.",
      cliente: "Entregas com data, responsável e status visíveis.",
    },
  },
  {
    id: "financeiro",
    title: "Financeiro",
    subtitle: "Faturamento automático e conciliação bancária",
    image: "/apresentacao/agencia-04-financeiro.png",
    tags: ["Faturamento", "NFe", "Fluxo de caixa"],
    valueProps: {
      gestor: "Faturamento automático e conciliação bancária: fecha o mês mais rápido.",
      equipe: "Emissão de NFe e recibos sem sair do painel.",
      cliente: "Faturas, pagamentos e histórico num só lugar.",
    },
  },
  {
    id: "contratos",
    title: "Contratos",
    subtitle: "Renovações alertadas e assinatura digital",
    image: "/apresentacao/agencia-05-contratos.png",
    tags: ["Jurídico", "Upsell", "Renovação"],
    valueProps: {
      gestor: "Alertas de renovação e mapa de upsell por cliente.",
      equipe: "Contrato gerado do template aprovado, sem retrabalho.",
      cliente: "Assinatura digital e versão única do contrato.",
    },
  },
  {
    id: "solucoes",
    title: "Soluções",
    subtitle: "Catálogo padronizado com margem controlada",
    image: "/apresentacao/agencia-06-solucoes.png",
    tags: ["Catálogo", "Pacotes", "Preço"],
    valueProps: {
      gestor: "Catálogo de soluções padronizado = margem previsível.",
      equipe: "Montar proposta é arrastar blocos pré-aprovados.",
      cliente: "Escolha pacotes com preço transparente, sem surpresa.",
    },
  },
  {
    id: "trafego",
    title: "Tráfego e anúncios",
    subtitle: "ROAS por cliente e relatórios automáticos",
    image: "/apresentacao/agencia-07-trafego.png",
    tags: ["Mídia", "ROAS", "Relatórios"],
    valueProps: {
      gestor: "Alocação de orçamento otimizada por cliente.",
      equipe: "Relatório de campanha gerado automaticamente.",
      cliente: "Gasto, cliques e vendas — sem planilha anexada.",
    },
  },
  {
    id: "roadmap",
    title: "Roadmap",
    subtitle: "Lançamentos alinhados à meta de receita",
    image: "/apresentacao/agencia-08-roadmap.png",
    tags: ["Estratégia", "Lançamentos", "Priorização"],
    valueProps: {
      gestor: "Funcionalidades futuras alinhadas à receita projetada.",
      equipe: "Backlog priorizado com dono e data de entrega.",
      cliente: "Veja as próximas melhorias antes de chegarem.",
    },
  },
  {
    id: "clientes",
    title: "Portal do cliente",
    subtitle: "Autoatendimento e carteira num lugar só",
    image: "/apresentacao/agencia-10-cliente-portal.png",
    tags: ["Suporte", "Transparência", "Retenção"],
    valueProps: {
      gestor: "Menos tickets de suporte: o cliente se serve sozinho.",
      equipe: "Foco na estratégia, não em responder e-mail básico.",
      cliente: "Todo o seu negócio num login só: contratos, faturas, resultados.",
    },
  },
] as const;

/** Personas da apresentação. */
export const PERSONAS = [
  { id: "gestor", label: "Gestor da Agência", icon: BarChart3, description: "Foco em ROI, oversight e eficiência." },
  { id: "equipe", label: "Equipe da Agência", icon: Users, description: "Foco em fluxo de trabalho e facilidade de uso." },
  { id: "cliente", label: "Cliente Final", icon: ShieldCheck, description: "Foco em transparência, resultados e relatórios." },
] as const;

export default async function ApresentacaoPage() {
  const brand = await getBrand();

  return (
    <main className="min-h-dvh bg-slate-50 text-slate-900 font-sans antialiased">
      {/* Header / Hero */}
      <section className="relative bg-slate-950 text-white overflow-hidden py-20 lg:py-32 px-6">
        <div className="absolute inset-0 bg-[url('/apresentacao/agencia-01-dashboard.png')] bg-cover bg-center opacity-10 blur-[60px]" />
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <Rocket className="w-5 h-5 text-blue-400" />
            <span className="text-sm font-semibold tracking-wider text-blue-300 uppercase">Plataforma para agências de marketing</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6">
            O sistema operacional da<br />
            sua agência de marketing
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mb-10 leading-relaxed">
            Carteira, contratos, produção, financeiro e tráfego num só painel.
            Feito para agências que querem escalar com controle e transparência para o cliente.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/agencia" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-lg shadow-blue-900/20 transition-all transform hover:-translate-y-1">
              Quero ser beta <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link href="#modulos" className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-slate-700 hover:border-blue-500 text-white font-semibold rounded-2xl transition-colors">
              Ver módulos
            </Link>
          </div>
          <div className="mt-12 flex items-center gap-4 text-xs text-slate-500">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-green-500" /> Ambiente de demonstração</span>
            <span>Marca: {brand.name}</span>
          </div>
        </div>
      </section>

      {/* Módulos */}
      <section id="modulos" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 mb-16">
          <div className="flex-1 border-l-4 border-blue-600 pl-4">
            <h2 className="text-3xl font-bold tracking-tight mb-3">Tudo o que uma agência moderna precisa</h2>
            <p className="text-slate-600 leading-relaxed">
              Cada módulo abaixo é um produto completo com valor definido para três pessoas-chave da operação:
              o gestor, a equipe e o cliente final.
            </p>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-3">
            {[Sparkles, Rocket, ShieldCheck].map((Icon, i) => (
              <div key={i} className="flex items-center gap-2 px-3 py-2 bg-white rounded-xl border border-slate-200 shadow-sm">
                <Icon className="w-4 h-4 text-blue-500" />
                <span className="text-xs font-medium text-slate-700">
                  {i === 0 ? "9 módulos" : i === 1 ? "3 personas" : "Imagens reais"}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          {MODULOS.map((m) => (
            <div key={m.id} className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300">
              <div className="relative h-64 lg:h-80 overflow-hidden">
                <Image
                  src={m.image}
                  alt={`Screenshot do módulo ${m.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  priority={m.id === "dashboard"}
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="absolute top-6 left-6 right-6 flex justify-between items-start">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur text-xs font-semibold text-slate-700 rounded-full border border-slate-200">
                    {m.id}
                  </span>
                  <div className="flex gap-1.5">
                    {m.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="px-2 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold rounded border border-blue-100">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-6 lg:p-8">
                <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">{m.title}</h3>
                <p className="text-slate-500 text-sm mb-4">{m.subtitle}</p>
                <PersonaGrid props={m.valueProps} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Personas / Valor por módulo (detalhado) */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight">O mesmo módulo, três olhares diferentes</h2>
          <p className="text-slate-600 mt-2">Cada pessoa da operação enxerga um valor distinto. A NextLevel entrega para todas.</p>
        </div>
      </section>

      <PersonaTabs />

      {/* CTA Final */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto bg-blue-900 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-12 -mt-12 w-64 h-64 bg-blue-600/20 rounded-full blur-[100px]" />
          <h2 className="text-3xl font-bold tracking-tight mb-6 relative z-10">Pronto para estruturar sua agência?</h2>
          <p className="text-blue-100 mb-10 relative z-10 max-w-lg leading-relaxed">
            Junte-se ao programa beta e tenha acesso antecipado a todos os módulos com suporte direto da nossa equipe.
          </p>
          <div className="relative z-10 flex flex-col sm:flex-row gap-4">
            <Link href="mailto:comercial@nextlevel.demo" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-900 font-semibold rounded-2xl shadow-xl hover:shadow-2xl transition-all">
              Falar com o comercial <Mail className="w-4 h-4" />
            </Link>
            <Link href="https://wa.me/5511999999999" className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-blue-300 hover:bg-white/10 text-white font-semibold rounded-2xl transition-colors">
              WhatsApp <Phone className="w-4 h-4" />
            </Link>
          </div>
          <p className="mt-8 text-xs text-blue-200 relative z-10 text-center">
            Ambiente de demonstração · Dados fictícios · Mercado Pago e Pix simulados
          </p>
        </div>
      </section>

      {/* Rodapé */}
      <footer className="border-t border-slate-200 bg-white py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <span>© {new Date().getFullYear()} NextLevel Commerce. Todos os direitos reservados.</span>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-blue-600 transition-colors">Privacidade</Link>
            <Link href="#" className="hover:text-blue-600 transition-colors">Termos de uso</Link>
            <Link href="#" className="hover:text-blue-600 transition-colors">Segurança</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

function PessoaValue({ texto, persona }: { texto: string; persona: "gestor" | "equipe" | "cliente" }) {
  const labels: Record<string, string> = { gestor: "Gestor", equipe: "Equipe", cliente: "Cliente" };
  const icons: Record<"gestor" | "equipe" | "cliente", typeof BarChart3> = { gestor: BarChart3, equipe: Users, cliente: ShieldCheck };
  const Icon = icons[persona];
  return (
    <div className="flex items-start gap-3 mb-3">
      <Icon className="w-3.5 h-3.5 mt-1 text-blue-500 shrink-0" />
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">{labels[persona]}</span>
        <p className="text-sm text-slate-600">{texto}</p>
      </div>
    </div>
  );
}

function PersonaGrid({ props }: { props: Record<string, string> }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {Object.entries(props).map(([key, value]) => (
        <PessoaValue key={key} texto={value} persona={key as "gestor" | "equipe" | "cliente"} />
      ))}
    </div>
  );
}
