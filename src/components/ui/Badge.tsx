import React from 'react';
import { cn } from '../../lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'blue' | 'cyan' | 'navy' | 'emerald' | 'amber' | 'slate' | 'outline';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = 'blue',
  size = 'md',
  children,
  ...props
}) => {
  const variants = {
    blue: 'bg-[#1E5EFF]/10 text-[#1E5EFF] border border-[#1E5EFF]/25',
    cyan: 'bg-[#38B6FF]/15 text-[#0A2E8C] border border-[#38B6FF]/35',
    navy: 'bg-[#0A1F44] text-white border border-blue-900/40',
    emerald: 'bg-emerald-500/10 text-emerald-700 border border-emerald-500/25',
    amber: 'bg-amber-500/10 text-amber-800 border border-amber-500/25',
    slate: 'bg-slate-100 text-slate-700 border border-slate-200',
    outline: 'bg-transparent text-current border border-current',
  };

  const sizes = {
    sm: 'text-[9.5px] px-2 py-0.5 font-bold uppercase tracking-wider',
    md: 'text-[11px] px-2.5 py-1 font-bold uppercase tracking-wider',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-sm font-mono leading-none select-none shrink-0',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
