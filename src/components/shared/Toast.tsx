'use client';

export interface ToastMessage {
  id: string;
  title: string;
  description: string;
}

export interface ToastProps {
  items: readonly ToastMessage[];
  onDismiss: (id: string) => void;
}

export function Toast({ items, onDismiss }: ToastProps) {
  if (items.length === 0) return null;
  return (
    <div className="pointer-events-none fixed right-4 top-4 z-50 flex w-full max-w-sm flex-col gap-2">
      {items.map((t) => (
        <div key={t.id} className="pointer-events-auto flex items-start justify-between gap-2 rounded-2xl border border-indigo-500/40 bg-slate-900/95 p-3.5 text-slate-100 shadow-xl backdrop-blur-md">
          <div>
            <div className="text-xs font-bold">{t.title}</div>
            <div className="mt-0.5 text-[11px] opacity-85">{t.description}</div>
          </div>
          <button type="button" onClick={() => onDismiss(t.id)} className="text-xs opacity-60 hover:opacity-100">✕</button>
        </div>
      ))}
    </div>
  );
}
