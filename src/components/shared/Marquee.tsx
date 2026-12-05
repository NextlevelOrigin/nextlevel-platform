'use client';

import type { ReactNode } from 'react';

export interface MarqueeProps {
  children: ReactNode;
  paused?: boolean;
}

export function Marquee({ children, paused = false }: MarqueeProps) {
  return (
    <div className="overflow-x-auto pb-2">
      <div className={`flex w-max gap-4 ${paused ? '' : 'transition-transform duration-500'}`}>{children}</div>
    </div>
  );
}
