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
} from "lucide-react";
import { getBrand } from "@/lib/brand-server";
import PersonaTabs from "./persona-tabs";
import { MODULOS } from "./_config";
import ModuleCarousel from "./module-carousel";
import MotionBackground from "./motion-background";
import { colors, typography, shadows } from "@/lib/design-tokens";

export const dynamic = "force-dynamic";

export default async function ApresentacaoPage() {
  const brand = await getBrand();

  return (
    <main className="relative min-h-dvh overflow-x-hidden bg-[#05050a] text-slate-100 antialiased selection:bg-indigo-500/30 selection:text-white">
      <MotionBackground />

      <div className="relative z-10">
        {/* Hero */}
        <section className="px-5 pt-14 pb-14 sm:px-6 sm:pt-20 sm:pb-20 lg:pt-28 lg:pb-24">
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-2 sm:mb-8 sm:px-4">
              <Rocket className="h-4 w-4 shrink-0 text-violet-300" />
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-violet-200 sm:text-xs sm:tracking-[0.16em]">
                Plataforma para agências de marketing
              </span>
            </div>

            <h1
              className={`mb-5 max-w-[16ch] font-bold tracking-tight text-white sm:mb-6 ${typography.display}`}
              style={{ fontSize: "clamp(2.35rem, 9.5vw, 5.5rem)", lineHeight: 1.03 }}
            >
              O sistema operacional da sua agência
            </h1>

            <p className={`mb-9 max-w-[620px] text-base leading-relaxed text-slate-300 sm:text-lg md:text-xl ${typography.body}`}>
              Carteira, contratos, produção, financeiro e tráfego num só painel.
              Feito para agências que querem escalar com controle e transparência para o cliente.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Link
                href="/agencia"
                className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-7 py-4 text-base font-semibold text-white transition-all duration-300 hover:brightness-110 active:scale-[0.99] sm:w-auto sm:rounded-3xl sm:px-9 sm:py-5 ${typography.body}`}
                style={{
                  background: `linear-gradient(135deg, ${colors.brandPrimary} 0%, #6D5BFF 100%)`,
                  boxShadow: shadows.cta,
                }}
              >
                Quero ser beta <ArrowUpRight className="h-5 w-5" />
              </Link>
              <Link
                href="#modulos"
                className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-7 py-4 text-base font-semibold text-white transition-all duration-300 hover:border-violet-300/60 hover:bg-white/[0.08] active:scale-[0.99] sm:w-auto sm:rounded-3xl sm:px-9 sm:py-5 ${typography.body}`}
              >
                Ver módulos
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-slate-400 sm:mt-14">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" /> Ambiente de demonstração
              </span>
              <span className="text-slate-500">Marca: {brand.name}</span>
            </div>
          </div>
        </section>

        {/* Módulos */}
        <section id="modulos" className="px-5 pb-16 sm:px-6 sm:pb-24">
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="mb-12 flex flex-col gap-8 sm:mb-16 lg:flex-row lg:items-start lg:gap-16">
              <div className="flex-1 border-l-2 border-violet-500/60 pl-5 sm:border-l-4 sm:pl-6">
                <h2
                  className={`mb-4 font-bold tracking-tight text-white sm:mb-5 ${typography.display}`}
                  style={{ fontSize: "clamp(1.85rem, 6vw, 3rem)", lineHeight: 1.12 }}
                >
                  Tudo o que uma agência moderna precisa
                </h2>
                <p className={`leading-relaxed text-slate-400 ${typography.body}`}>
                  Cada módulo abaixo é um produto completo com valor definido para três pessoas-chave da
                  operação: o gestor, a equipe e o cliente final.
                </p>
              </div>

              <div className="flex-1 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                {[Sparkles, Rocket, ShieldCheck].map((Icon, i) => (
                  <div
                    key={i}
                    className="ap-glass flex items-center gap-3 rounded-2xl px-4 py-3 transition-colors duration-200 hover:border-violet-400/40"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-500/15">
                      <Icon className="h-4 w-4 text-violet-300" />
                    </div>
                    <span className={`text-sm font-medium text-slate-200 ${typography.body}`}>
                      {i === 0 ? "9 módulos" : i === 1 ? "3 personas" : "Imagens reais"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6 sm:space-y-8">
              {MODULOS.map((m) => (
                <div
                  key={m.id}
                  className="ap-glass group relative overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 sm:rounded-[26px]"
                >
                  <ModuleCarousel images={m.images} alt={m.title} />
                  <div className="p-5 sm:p-8 lg:p-10">
                    <h3
                      className={`mb-2 text-xl font-bold text-white transition-colors duration-200 group-hover:text-violet-200 sm:text-2xl lg:text-3xl ${typography.display}`}
                    >
                      {m.title}
                    </h3>
                    <p className={`mb-6 text-sm leading-relaxed text-slate-400 sm:mb-8 ${typography.body}`}>
                      {m.subtitle}
                    </p>
                    <PersonaGrid props={m.valueProps} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Personas / Valor por módulo */}
        <PersonaTabs />

        {/* CTA Final */}
        <section className="px-5 pb-16 sm:px-6 sm:pb-24">
          <div className="ap-glass-strong relative mx-auto w-full max-w-[760px] overflow-hidden rounded-2xl p-6 sm:rounded-[32px] sm:p-10 md:p-14">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-600/20 blur-[90px]" />
            <div className="relative z-10">
              <h2
                className={`mb-4 font-bold tracking-tight text-white sm:mb-5 ${typography.display}`}
                style={{ fontSize: "clamp(1.6rem, 5.5vw, 2.5rem)", lineHeight: 1.15 }}
              >
                Pronto para estruturar sua agência?
              </h2>
              <p className={`mb-8 max-w-[480px] leading-relaxed text-slate-300 ${typography.body}`}>
                Junte-se ao programa beta e tenha acesso antecipado a todos os módulos com suporte direto
                da nossa equipe.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                <Link
                  href="mailto:comercial@nextlevel.demo"
                  className={`inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-white px-7 py-4 font-semibold text-slate-900 shadow-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl active:scale-[0.99] sm:w-auto sm:px-9 sm:py-5 ${typography.body}`}
                >
                  Falar com o comercial <Mail className="h-5 w-5" />
                </Link>
                <Link
                  href="https://wa.me/5511999999999"
                  className={`inline-flex w-full items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/[0.04] px-7 py-4 font-semibold text-white transition-all duration-300 hover:border-violet-300/60 hover:bg-white/[0.08] active:scale-[0.99] sm:w-auto sm:px-9 sm:py-5 ${typography.body}`}
                >
                  WhatsApp <Phone className="h-5 w-5" />
                </Link>
              </div>
              <p className={`mt-8 text-center text-xs text-slate-500 sm:mt-10 ${typography.body}`}>
                Ambiente de demonstração · Dados fictícios · Mercado Pago e Pix simulados
              </p>
            </div>
          </div>
        </section>

        {/* Rodapé */}
        <footer className="border-t border-white/10 px-5 py-10 sm:px-6 sm:py-14">
          <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center justify-between gap-4 text-center text-sm text-slate-500 sm:flex-row sm:text-left">
            <span>© {new Date().getFullYear()} NextLevel Commerce. Todos os direitos reservados.</span>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <Link href="#" className="transition-colors hover:text-violet-300">Privacidade</Link>
              <Link href="#" className="transition-colors hover:text-violet-300">Termos de uso</Link>
              <Link href="#" className="transition-colors hover:text-violet-300">Segurança</Link>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}

function PessoaValue({ texto, persona }: { texto: string; persona: "gestor" | "equipe" | "cliente" }) {
  const labels: Record<string, string> = { gestor: "Gestor", equipe: "Equipe", cliente: "Cliente" };
  const icons: Record<"gestor" | "equipe" | "cliente", typeof BarChart3> = {
    gestor: BarChart3,
    equipe: Users,
    cliente: ShieldCheck,
  };
  const Icon = icons[persona];
  return (
    <div className="mb-3 flex items-start gap-2.5">
      <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-300" />
      <div>
        <span className={`text-[10px] font-bold uppercase tracking-wider text-violet-300 ${typography.body}`}>
          {labels[persona]}
        </span>
        <p className={`text-sm leading-relaxed text-slate-300 ${typography.body}`}>{texto}</p>
      </div>
    </div>
  );
}

function PersonaGrid({ props }: { props: Record<string, string> }) {
  return (
    <div className="grid grid-cols-1 gap-x-5 gap-y-1 sm:grid-cols-2">
      {Object.entries(props).map(([key, value]) => (
        <PessoaValue key={key} texto={value} persona={key as "gestor" | "equipe" | "cliente"} />
      ))}
    </div>
  );
}