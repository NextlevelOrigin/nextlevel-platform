'use client';

export interface SubTabsProps {
  tabs: readonly string[];
  activeIndex: number;
  onChange: (idx: number) => void;
}

export function SubTabs({ tabs, activeIndex, onChange }: SubTabsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((tab, idx) => (
        <button
          key={tab}
          type="button"
          onClick={() => onChange(idx)}
          className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
            activeIndex === idx
              ? 'bg-indigo-600 text-white'
              : 'border border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
          }`}
        >
          {idx + 1}. {tab}
        </button>
      ))}
    </div>
  );
}
