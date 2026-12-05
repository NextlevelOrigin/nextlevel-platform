'use client';

import type { ReactNode } from 'react';

export interface AccordionAuthProps {
  isOpen: boolean;
  children: ReactNode;
}

export function AccordionAuth({ isOpen, children }: AccordionAuthProps) {
  return (
    <div
      className={`grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
      }`}
    >
      <div className="overflow-hidden">
        {isOpen ? <div className="px-5 pb-5">{children}</div> : null}
      </div>
    </div>
  );
}
