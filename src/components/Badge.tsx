import React from 'react';
import { cn } from '../lib/utils';

interface BadgeProps {
  status: 'safe' | 'caution' | 'avoid';
  children: React.ReactNode;
}

export function Badge({ status, children }: BadgeProps) {
  const styles = {
    safe: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    caution: 'bg-amber-100 text-amber-700 border-amber-200',
    avoid: 'bg-red-100 text-red-700 border-red-200'
  };

  return (
    <span className={cn(
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
      styles[status]
    )}>
      {children}
    </span>
  );
}
