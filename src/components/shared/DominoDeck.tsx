import type { ReactNode } from 'react';

export interface DominoDeckProps {
  children: ReactNode;
  columnsClass?: string;
}

export function DominoDeck({ children, columnsClass = 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' }: DominoDeckProps) {
  return <div className={`grid gap-4 ${columnsClass}`}>{children}</div>;
}
