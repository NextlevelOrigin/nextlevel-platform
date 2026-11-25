import Link from "next/link";
import {
  Sparkles,
  Rocket,
  ShieldCheck,
  ArrowUpRight,
  Mail,
  Phone,
  BarChart3,
  Users,
  TrendingUp,
  KanbanSquare,
  Wallet,
  FileSignature,
  Layers,
  Megaphone,
  Map,
} from "lucide-react";
import { getBrand } from "@/lib/brand-server";
import PersonaTabs from "./persona-tabs";
import { MODULOS } from "./_config";
import { colors, typography, shadows } from "@/lib/design-tokens";

export const dynamic = "force-dynamic";

const ICONS: Record<string, typeof Sparkles> = {
  dashboard: BarChart3,
  comercial: TrendingUp,
  producao: KanbanSquare,
  financeiro: Wallet,
  contratos: FileSignature,
  solucoes: Layers,
  trafego: Megaphone,
  roadmap: Map,
  clientes: Users,
};

export default async function ApresentacaoPage() {
  const brand = await getBrand();

  return (
    <main className="min-h-dvh bg-slate-50 text-slate-900 antialiased selection:bg-blue-100 selection:text-slate-900">
      {/* Hero */}
      <section className="relative bg-slate-950 text-white overflow-hidden py-20 lg:py-36 px-6">
        {/* Camada 1: print do painel esmaecido */}
        <div className="absolute inset-0 bg-[url('/apresentacao/agencia-01-dashboard.png')] bg-cover bg-center opacity-6" />
        {/* Camada 2: gradiente marinho profundo */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/60 to-slate-950" />
        {/* Camada 3: glow azul sutil no canto superior direito */}
        <div className="absolute top-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
        {/* Camada 4: textura de ruído sutil */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
          }}
        />

        <div className="relative z-10 max-w-[1200px] mx-auto">
          <div className="flex items-center gap-2 mb-8">
            <Rocket className="w-5 h-5 text-blue-400" />
            <span className="text-sm font-semibold tracking-wider text-blue-300 uppercase font-[var(--nl-font-text)]">
              Plataforma para agências de marketing
            </span>
          </div>
          <h1 className={`text-[4rem] lg:text-[5.5rem] font-bold tracking-tight leading-[1.02] mb-8 ${typography.display}`}>
            O sistema operacional da<br />
            sua agência
          </h1>
          <p className={`text-lg md:text-xl text-slate-300 max-w-[640px] mb-12 leading-relaxed ${typography.body}`}>
            Carteira, contratos, produção, financeiro e tráfego num só painel.
            Feito para agências que querem escalar com controle e transparência para o cliente.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/agencia"
              className="inline-flex items-center justify-center gap-2 px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-3xl transition-all duration-300 hover:scale-[1.02] ${typography.body}"
              style={{ backgroundColor: colors.brandPrimary, boxShadow: shadows.cta }}
            >
              Quero ser beta <ArrowUpRight className="w-5 h-5" />
            </Link>
            <Link
              href="#modulos"
              className="inline-flex items-center justify-center gap-2 px-10 py-5 border border-slate-700 hover:border-blue-400 hover:bg-white/5 text-white font-semibold rounded-3xl transition-all duration-300 ${typography.body}"
            >
              Ver módulos
            </Link>
          </div>
          <div className="mt-16 flex items-center gap-6 text-xs text-slate-500 font-[var(--nl-font-text)]">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Ambiente de demonstração
            </span>
            <span>Marca: {brand.name}</span>
          </div>
        </div>
      </section>

      {/* Módulos */}
      <section id="modulos" className="py-24 px-6 max-w-[1200px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 mb-20">
          <div className="flex-1 border-l-4 border-blue-600 pl-6">
            <h2 className={`text-4xl lg:text-5xl font-bold tracking-tight mb-6 ${typography.display}`}>
              Tudo o que uma agência moderna precisa
            </h2>
            <p className={`text-slate-600 leading-relaxed ${typography.body}`}>
              Cada módulo abaixo é um produto completo com valor definido para três pessoas-chave da operação:
              o gestor, a equipe e o cliente final.
            </p>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4">
            {[Sparkles, Rocket, ShieldCheck].map((Icon, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-4 py-3 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-blue-600" />
                </div>
                <span className={`text-sm font-medium text-slate-700 ${typography.body}`}>
                  {i === 0 ? "9 módulos" : i === 1 ? "3 personas" : "Imagens reais"}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-10">
          {MODULOS.map((m) => {
            const Icon = ICONS[m.id] ?? Sparkles;
            return (
              <div
                key={m.id}
                className="group relative overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.08),0_8px_16px_-4px_rgba(0,0,0,0.04)] hover:-translate-y-2 transition-all duration-400"
              >
                <ModuloVisual modulo={m} Icon={Icon} />
                <div className="p-8 lg:p-10">
                  <h3 className={`text-2xl lg:text-3xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors duration-200 ${typography.display}`}>
                    {m.title}
                  </h3>
                  <p className={`text-slate-500 text-sm mb-8 leading-relaxed ${typography.body}`}>{m.subtitle}</p>
                  <PersonaGrid props={m.valueProps} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Personas / Valor por módulo */}
      <PersonaTabs />

      {/* CTA Final */}
      <section className="py-24 px-6">
        <div className="max-w-[720px] mx-auto bg-slate-950 rounded-[32px] p-10 md:p-16 text-white relative overflow-hidden">
          {/* Decorativo: círculo azul no canto superior direito */}
          <div className="absolute top-[-10%] right-[-10%] w-[30rem] h-[30rem] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="relative z-10">
            <h2 className={`text-3xl lg:text-4xl font-bold tracking-tight mb-6 ${typography.display}`}>
              Pronto para estruturar sua agência?
            </h2>
            <p className={`text-slate-300 mb-10 leading-relaxed max-w-[480px] ${typography.body}`}>
              Junte-se ao programa beta e tenha acesso antecipado a todos os módulos com suporte direto da nossa equipe.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="mailto:comercial@nextlevel.demo"
                className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-white text-slate-900 font-semibold rounded-[20px] shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 ${typography.body}"
              >
                Falar com o comercial <Mail className="w-5 h-5" />
              </Link>
              <Link
                href="https://wa.me/5511999999999"
                className="inline-flex items-center justify-center gap-3 px-10 py-5 border border-slate-700 hover:border-blue-400 hover:bg-white/5 text-white font-semibold rounded-[20px] transition-all duration-300 ${typography.body}"
              >
                WhatsApp <Phone className="w-5 h-5" />
              </Link>
            </div>
            <p className={`mt-10 text-xs text-slate-500 text-center ${typography.body}`}>
              Ambiente de demonstração · Dados fictícios · Mercado Pago e Pix simulados
            </p>
          </div>
        </div>
      </section>

      {/* Rodapé */}
      <footer className="border-t border-slate-200 bg-white py-16 px-6">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500 font-[var(--nl-font-text)]">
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

/** Mini módulo visual — representa cada módulo com gráficos abstratos,
 *  ícone grande e gradiente próprio, sem depender de imagem externa.
 */
function ModuloVisual({ modulo, Icon }: { modulo: (typeof MODULOS)[number]; Icon: typeof Sparkles }) {
  // Elementos gráficos específicos por módulo
  const graficos: Record<string, React.ReactNode> = {
    dashboard: (
      <>
        <div className="absolute top-8 left-8 w-32 h-24 bg-white/60 rounded-xl border border-white/80 shadow-sm" />
        <div className="absolute top-8 left-8 w-4 h-4 rounded-full bg-blue-600" />
        <div className="absolute top-16 left-8 w-2 h-12 bg-blue-200 rounded-full" />
        <div className="absolute top-16 left-12 w-2 h-8 bg-blue-100 rounded-full" />
        <div className="absolute bottom-8 right-8 w-24 h-16 bg-white/40 rounded-xl border border-white/60" />
        <div className="absolute bottom-8 right-8 w-4 h-4 rounded-full bg-white/80" />
      </>
    ),
    comercial: (
      <>
        <div className="absolute top-8 left-8 w-8 h-32 bg-white/60 rounded-full" />
        <div className="absolute top-8 left-18 w-8 h-24 bg-white/40 rounded-full" />
        <div className="absolute top-8 left-28 w-8 h-40 bg-white/20 rounded-full" />
        <div className="absolute bottom-8 left-8 w-32 h-4 bg-white/60 rounded-full" />
        <div className="absolute bottom-8 left-44 w-32 h-4 bg-white/30 rounded-full" />
        <div className="absolute bottom-16 left-8 w-3 h-8 bg-emerald-600 rounded-full" />
      </>
    ),
    producao: (
      <>
        <div className="absolute top-8 left-8 w-40 h-8 bg-white/60 rounded-full" />
        <div className="absolute top-8 left-8 w-8 h-8 bg-white/40 rounded-full" />
        <div className="absolute top-8 left-18 w-8 h-8 bg-white/40 rounded-full" />
        <div className="absolute top-8 left-28 w-8 h-8 bg-white/40 rounded-full" />
        <div className="absolute top-20 left-8 w-40 h-6 bg-white/30 rounded-full" />
        <div className="absolute top-20 left-8 w-12 h-6 bg-white/50 rounded-full" />
        <div className="absolute bottom-8 left-8 w-40 h-4 bg-white/40 rounded-full" />
        <div className="absolute bottom-8 left-50 w-40 h-4 bg-white/20 rounded-full" />
      </>
    ),
    financeiro: (
      <>
        <div className="absolute top-8 left-8 w-24 h-24 bg-white/60 rounded-2xl border border-white/80" />
        <div className="absolute top-14 left-14 w-4 h-4 rounded-full bg-amber-600" />
        <div className="absolute top-8 left-38 w-24 h-12 bg-white/40 rounded-xl" />
        <div className="absolute top-12 left-42 w-16 h-2 bg-white/60 rounded-full" />
        <div className="absolute top-16 left-42 w-10 h-2 bg-white/40 rounded-full" />
        <div className="absolute bottom-8 right-8 w-32 h-16 bg-white/50 rounded-xl border border-white/60" />
        <div className="absolute bottom-12 right-12 w-24 h-1 bg-white/80 rounded-full" />
      </>
    ),
    contratos: (
      <>
        <div className="absolute top-8 left-8 w-28 h-36 bg-white/60 rounded-xl border border-white/80 shadow-sm" />
        <div className="absolute top-12 left-12 w-20 h-4 bg-white/80 rounded-full" />
        <div className="absolute top-20 left-12 w-20 h-2 bg-white/60 rounded-full" />
        <div className="absolute top-24 left-12 w-8 h-2 bg-white/40 rounded-full" />
        <div className="absolute top-24 left-22 w-10 h-2 bg-white/40 rounded-full" />
        <div className="absolute bottom-8 left-8 w-36 h-24 bg-white/40 rounded-xl border border-white/60" />
        <div className="absolute bottom-12 left-12 w-28 h-4 bg-white/80 rounded-full" />
      </>
    ),
    solucoes: (
      <>
        <div className="absolute top-8 left-8 w-16 h-16 bg-white/60 rounded-xl" />
        <div className="absolute top-8 left-28 w-16 h-16 bg-white/40 rounded-xl" />
        <div className="absolute top-8 left-48 w-16 h-16 bg-white/20 rounded-xl" />
        <div className="absolute top-32 left-8 w-16 h-16 bg-white/40 rounded-xl" />
        <div className="absolute top-32 left-28 w-16 h-16 bg-white/20 rounded-xl" />
        <div className="absolute top-32 left-48 w-16 h-16 bg-white/40 rounded-xl" />
        <div className="absolute bottom-8 left-24 w-12 h-32 bg-white/50 rounded-full" />
      </>
    ),
    trafego: (
      <>
        <div className="absolute top-8 left-8 w-40 h-2 bg-white/60" />
        <div className="absolute top-8 left-8 w-2 h-4 bg-white/60" />
        <div className="absolute top-12 left-12 w-24 h-1 bg-white/40" />
        <div className="absolute top-12 left-12 w-2 h-2 bg-white/40" />
        <div className="absolute top-16 left-16 w-16 h-1 bg-white/20" />
        <div className="absolute top-16 left-16 w-2 h-2 bg-white/20" />
        <div className="absolute bottom-8 left-8 w-44 h-4 bg-white/50 rounded-full" />
        <div className="absolute bottom-16 left-8 w-32 h-4 bg-white/30 rounded-full" />
        <div className="absolute bottom-24 left-8 w-20 h-4 bg-white/20 rounded-full" />
      </>
    ),
    roadmap: (
      <>
        <div className="absolute top-8 left-8 w-1 h-32 bg-white/60" />
        <div className="absolute top-8 left-8 w-6 h-6 rounded-full bg-white/80 shadow" />
        <div className="absolute top-24 left-8 w-6 h-6 rounded-full bg-white/60" />
        <div className="absolute top-40 left-8 w-6 h-6 rounded-full bg-white/40" />
        <div className="absolute top-8 left-14 w-32 h-2 bg-white/30" />
        <div className="absolute top-24 left-14 w-32 h-2 bg-white/20" />
        <div className="absolute top-40 left-14 w-20 h-2 bg-white/15" />
        <div className="absolute top-4 left-8 w-14 h-14 bg-white/90 rounded-full border border-white" />
      </>
    ),
    clientes: (
      <>
        <div className="absolute top-8 left-8 w-16 h-16 bg-white/60 rounded-full" />
        <div className="absolute top-8 left-8 w-10 h-10 bg-white/40 rounded-full" />
        <div className="absolute top-8 left-28 w-16 h-16 bg-white/40 rounded-full" />
        <div className="absolute top-8 left-28 w-10 h-10 bg-white/20 rounded-full" />
        <div className="absolute top-8 left-48 w-16 h-16 bg-white/20 rounded-full" />
        <div className="absolute top-8 left-48 w-10 h-10 bg-white/10 rounded-full" />
        <div className="absolute bottom-8 left-24 w-16 h-24 bg-white/50 rounded-xl border border-white/60" />
        <div className="absolute bottom-8 left-28 w-8 h-8 bg-white/80 rounded-full" />
      </>
    ),
  };

  const Grafico = graficos[modulo.id] ?? graficos.dashboard;

  return (
    <div className="relative aspect-[16/9] overflow-hidden bg-slate-50 group-hover:bg-slate-100 transition-colors duration-300">
      <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-slate-100" />
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-blue-50/10" />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.6' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")" }} />
      <div className="absolute inset-0 p-6 flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <span className="px-3 py-1 bg-white/90 backdrop-blur text-xs font-semibold text-slate-700 rounded-full border border-white/60 shadow-sm font-[var(--nl-font-text)]">
            {modulo.id}
          </span>
          <div className="flex gap-2">
            {modulo.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-white/80 backdrop-blur text-blue-600 text-[10px] font-bold rounded-full border border-blue-100 shadow-sm font-[var(--nl-font-text)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="flex justify-end">
          <div className="w-14 h-14 rounded-2xl bg-white/90 backdrop-blur flex items-center justify-center shadow-md border border-white/60 group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-7 h-7 text-blue-600" />
          </div>
        </div>
      </div>
      <div className="absolute inset-0 p-8 flex items-end justify-end pointer-events-none">
        <div className="relative w-full h-full">
          {Grafico}
        </div>
      </div>
    </div>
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
        <span className={`text-[10px] font-bold uppercase tracking-wider text-blue-600 ${typography.body}`}>
          {labels[persona]}
        </span>
        <p className={`text-sm text-slate-600 ${typography.body}`}>{texto}</p>
      </div>
    </div>
  );
}

function PersonaGrid({ props }: { props: Record<string, string> }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {Object.entries(props).map(([key, value]) => (
        <PessoaValue key={key} texto={value} persona={key as "gestor" | "equipe" | "cliente"} />
      ))}
    </div>
  );
}
