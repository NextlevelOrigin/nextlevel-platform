'use client';

import type { ReactNode } from 'react';
import { X } from 'lucide-react';
import { BORDERS, COLORS, SHADOWS } from '@/design-system/tokens';

export interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export function Modal({ open, title, onClose, children }: ModalProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
      <div className={`${COLORS.surface.card} ${BORDERS.width.thin} ${BORDERS.color.default} ${BORDERS.radius['2xl']} ${SHADOWS['2xl']} w-full max-w-lg overflow-hidden`}>
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <h3 className="text-base font-bold">{title}</h3>
          <button type="button" onClick={onClose} className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="max-h-[80vh] overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
}
