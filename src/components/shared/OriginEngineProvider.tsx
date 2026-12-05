'use client';

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { AuthenticatedUserDTO } from '@/lib/auth/login-action';
import { Toast, type ToastMessage } from './Toast';

export interface OriginExecutionLog {
  id: string;
  actionCode: string;
  title: string;
  costEN: number;
  summary: string;
  timestamp: string;
}

export interface ExecuteOriginParams {
  actionCode: string;
  title: string;
  costEN: number;
  prompt: string;
  originAlias?: string;
}

export interface OriginEngineContextValue {
  session: AuthenticatedUserDTO | null;
  energyBalance: number;
  tokensBalance: number;
  executing: boolean;
  logs: readonly OriginExecutionLog[];
  notify: (title: string, description: string) => void;
  executeOrigin: (params: ExecuteOriginParams) => Promise<{ ok: boolean; summary: string }>;
  rechargeEnergy: (addEN: number) => void;
}

const OriginEngineContext = createContext<OriginEngineContextValue | null>(null);

export function OriginEngineProvider({
  initialSession,
  children,
}: {
  initialSession: AuthenticatedUserDTO | null;
  children: ReactNode;
}) {
  const [energyBalance, setEnergyBalance] = useState(4820);
  const [tokensBalance, setTokensBalance] = useState(18400);
  const [executing, setExecuting] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [logs, setLogs] = useState<OriginExecutionLog[]>([
    {
      id: 'LOG-INIT-1',
      actionCode: 'ACT-01',
      title: '30 contas Up Clips sincronizadas • ROAS médio 6.4x',
      costEN: 120,
      summary: 'Fluxo ACT-01 sincronizado via Origin Pro.',
      timestamp: '09:40',
    },
  ]);

  const notify = useCallback((title: string, description: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [{ id, title, description }, ...prev].slice(0, 4));
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const executeOrigin = useCallback(
    async ({ actionCode, title, costEN, prompt, originAlias = 'Origin Pro' }: ExecuteOriginParams) => {
      setExecuting(true);
      try {
        const res = await fetch('/api/origin/execute', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            agencySlug: initialSession?.agencySlug || 'up-clics',
            actorEmail: initialSession?.email || 'henrique@upclics.com.br',
            actionCode,
            originAlias,
            costEN,
            prompt,
          }),
        });

        const data = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          summary?: string;
          remainingEN?: number;
          error?: string;
        };

        if (!res.ok || !data.ok) {
          const errMsg = data.error || `Falha HTTP ${res.status} ao executar fluxo Origin.`;
          notify('Atenção na Execução Origin', errMsg);
          return { ok: false, summary: errMsg };
        }

        if (typeof data.remainingEN === 'number') {
          setEnergyBalance(data.remainingEN);
        } else {
          setEnergyBalance((prev) => Math.max(0, prev - costEN));
        }
        setTokensBalance((prev) => Math.max(0, prev - costEN * 4));

        const summary = data.summary || `Fluxo ${actionCode} executado via ${originAlias}.`;
        const now = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        setLogs((prev) => [
          { id: `LOG-${Date.now()}`, actionCode, title, costEN, summary, timestamp: now },
          ...prev.slice(0, 14),
        ]);
        notify(`${title} • Concluído`, `${summary} (-${costEN} EN)`);
        return { ok: true, summary };
      } catch {
        const fallbackErr = 'Erro de rede ao conectar com /api/origin/execute.';
        notify('Erro de Conexão', fallbackErr);
        return { ok: false, summary: fallbackErr };
      } finally {
        setExecuting(false);
      }
    },
    [initialSession, notify]
  );

  const rechargeEnergy = useCallback(
    (addEN: number) => {
      setEnergyBalance((prev) => prev + addEN);
      setTokensBalance((prev) => prev + addEN * 4);
      notify('Recarga Confirmada', `+${addEN.toLocaleString('pt-BR')} EN creditados na carteira.`);
    },
    [notify]
  );

  return (
    <OriginEngineContext.Provider
      value={{
        session: initialSession,
        energyBalance,
        tokensBalance,
        executing,
        logs,
        notify,
        executeOrigin,
        rechargeEnergy,
      }}
    >
      <Toast items={toasts} onDismiss={dismissToast} />
      {children}
    </OriginEngineContext.Provider>
  );
}

export function useOriginEngine(): OriginEngineContextValue {
  const ctx = useContext(OriginEngineContext);
  if (!ctx) {
    throw new Error('useOriginEngine deve ser usado dentro de OriginEngineProvider');
  }
  return ctx;
}
