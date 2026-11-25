import Link from "next/link";
import Image from "next/image";
import { Sparkles, Rocket, ShieldCheck, BarChart3, Users, ArrowUpRight, Mail, Phone } from "lucide-react";
import { getBrand } from "@/lib/brand-server";
import PersonaTabs from "./persona-tabs";
import { MODULOS } from "./_config";

export const dynamic = "force-dynamic";

export default async function ApresentacaoPage() {
  const brand = await getBrand();

  return (
    <main className="min-h-dvh bg-slate-50 text-slate-900 antialiased">
      {/* Hero */}
      <section className="relative bg-slate-950 text-white overflow-hidden py-20 lg:py-32 px-6">
        {/* Camada 1: print do painel bem sutil */}
        <div className="absolute inset-0 bg-[url('/apresentacao/agencia-01-dashboard.png')] bg-cover bg-center opacity-5" />
        {/* Camada 2: gradiente azul → transparente → marinho */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/20 via-transparent to-slate-950/80" />
        {/* Camada 3: escurecimento progressivo para legibilidade do título */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
        {/* Textura de ruído sutil via CSS inline */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <Rocket className="w-5 h-5 text-blue-400" />
            <span className="text-sm font-semibold tracking-wider text-blue-300 uppercase">
              Plataforma para agências de marketing
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6 font-[family-name:var(--nl-font-display)]">
            O sistema operacional da<br />
            sua agência
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mb-10 leading-relaxed font-[family-name:var(--nl-font-text)]">
            Carteira, contratos, produção, financeiro e tráfego num só painel.
            Feito para agências que querem escalar com controle e transparência para o cliente.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/agencia"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-lg shadow-blue-900/20 transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_20px_50px_-12px_rgba(10,122,228,0.4)]"
            >
              Quero ser beta <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="#modulos"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-slate-700 hover:border-blue-500 text-white font-semibold rounded-2xl transition-all duration-200 hover:bg-white/5"
            >
              Ver módulos
            </Link>
          </div>
          <div className="mt-12 flex items-center gap-4 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500" /> Ambiente de demonstração
            </span>
            <span>Marca: {brand.name}</span>
          </div>
        </div>
      </section>

      {/* Módulos */}
      <section id="modulos" className="py-24 px-6 max-w-[1280px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 mb-16">
          <div className="flex-1 border-l-4 border-blue-600 pl-4">
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight mb-3 font-[family-name:var(--nl-font-display)]">
              Tudo o que uma agência moderna precisa
            </h2>
            <p className="text-slate-600 leading-relaxed font-[family-name:var(--nl-font-text)]">
              Cada módulo abaixo é um produto completo com valor definido para três pessoas-chave da operação:
              o gestor, a equipe e o cliente final.
            </p>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-3">
            {[Sparkles, Rocket, ShieldCheck].map((Icon, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-3 py-2 bg-white rounded-xl border border-slate-200 shadow-sm"
              >
                <Icon className="w-4 h-4 text-blue-500" />
                <span className="text-xs font-medium text-slate-700 font-[family-name:var(--nl-font-text)]">
                  {i === 0 ? "9 módulos" : i === 1 ? "3 personas" : "Imagens reais"}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          {MODULOS.map((m) => (
            <div
              key={m.id}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.06)] hover:shadow-[0_10px_40px_rgba(0,0,0,0.12),0_4px_16px_rgba(0,0,0,0.08)] hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={m.image}
                  alt={`Screenshot do módulo ${m.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  priority={m.id === "dashboard"}
                />
                <div className="absolute inset-0 bg-black/30 backdrop-blur-sm group-hover:bg-black/20 transition-colors duration-300" />
                <div className="absolute top-6 left-6 right-6 flex justify-between items-start">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur text-xs font-semibold text-slate-700 rounded-full border border-slate-200 font-[family-name:var(--nl-font-text)]">
                    {m.id}
                  </span>
                  <div className="flex gap-1.5">
                    {m.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold rounded border border-blue-100 font-[family-name:var(--nl-font-text)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-6 lg:p-8">
                <h3 className="text-xl lg:text-2xl font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors font-[family-name:var(--nl-font-display)]">
                  {m.title}
                </h3>
                <p className="text-slate-500 text-sm mb-4 font-[family-name:var(--nl-font-text)]">{m.subtitle}</p>
                <PersonaGrid props={m.valueProps} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Personas / Valor por módulo (detalhado) - agora apenas PersonaTabs */}
      <PersonaTabs />

      {/* CTA Final */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto bg-slate-950 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-12 -mt-12 w-64 h-64 bg-blue-600/20 rounded-full blur-[100px]" />
          <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight mb-6 relative z-10 font-[family-name:var(--nl-font-display)]">
            Pronto para estruturar sua agência?
          </h2>
          <p className="text-slate-300 mb-10 relative z-10 max-w-lg leading-relaxed font-[family-name:var(--nl-font-text)]">
            Junte-se ao programa beta e tenha acesso antecipado a todos os módulos com suporte direto da nossa equipe.
          </p>
          <div className="relative z-10 flex flex-col sm:flex-row gap-4">
            <Link
              href="mailto:comercial@nextlevel.demo"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-slate-900 font-semibold rounded-2xl shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-200"
            >
              Falar com o comercial <Mail className="w-4 h-4" />
            </Link>
            <Link
              href="https://wa.me/5511999999999"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-slate-700 hover:border-blue-400 hover:bg-white/5 text-white font-semibold rounded-2xl transition-all duration-200"
            >
              WhatsApp <Phone className="w-4 h-4" />
            </Link>
          </div>
          <p className="mt-8 text-xs text-slate-500 relative z-10 text-center font-[family-name:var(--nl-font-text)]">
            Ambiente de demonstração · Dados fictícios · Mercado Pago e Pix simulados
          </p>
        </div>
      </section>

      {/* Rodapé */}
      <footer className="border-t border-slate-200 bg-white py-12 px-6">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500 font-[family-name:var(--nl-font-text)]">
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
  const icons: Record<"gestor" | "equipe" | "cliente", typeof Sparkles> = { gestor: BarChart3, equipe: Users, cliente: ShieldCheck };
  const Icon = icons[persona];
  return (
    <div className="flex items-start gap-3 mb-3">
      <Icon className="w-3.5 h-3.5 mt-1 text-blue-500 shrink-0" />
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 font-[family-name:var(--nl-font-text)]">{labels[persona]}</span>
        <p className="text-sm text-slate-600 font-[family-name:var(--nl-font-text)]">{texto}</p>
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