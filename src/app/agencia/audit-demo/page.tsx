'use client';

const CHECKS = [
  '4 Níveis de Rollout (Ativo, Beta, Dez e Jan) com casca cinzentada e bloqueio seguro de execução',
  'Modo Claro e Modo Escuro integrados com Tailwind v4 @custom-variant dark e data-theme',
  'Motor Origin conectado diretamente em POST /api/origin/execute com transação real no Neon PostgreSQL',
  'Todas as rotas modulares da Sidebar ativas, incluindo páginas isoladas por departamento (/agencia/shopify-hub/[deptId])',
];

export default function AgenciaAuditDemoPage() {
  return (
    <div className="view-enter space-y-5">
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
        <div>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-500">
            AUDITORIA CONSOLIDADA
          </span>
          <h3 className="text-lg font-black mt-1">Checklist de Prontidão &amp; Arquitetura Modular</h3>
        </div>
        <div className="space-y-2">
          {CHECKS.map((item) => (
            <div key={item} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 flex items-center gap-2.5 text-xs">
              <span className="text-emerald-500 font-black">✓</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
