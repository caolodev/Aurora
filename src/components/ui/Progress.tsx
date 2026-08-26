import React from 'react';
import { cn } from '../../lib/utils';

export interface ProgressProps {
  value: number; // 0 to 100
  max?: number;
  label?: string;
  showPercent?: boolean;
  variant?: 'blue' | 'cyan' | 'emerald' | 'amber';
  height?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Progress: React.FC<ProgressProps> = ({
  value,
  max = 100,
  label,
  showPercent = false,
  variant = 'blue',
  height = 'md',
  className,
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  const variants = {
    blue: 'bg-[#1E5EFF]',
    cyan: 'bg-[#38B6FF]',
    emerald: 'bg-emerald-500',
    amber: 'bg-amber-500',
  };

  const heights = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
  };

  return (
    <div className={cn('w-full space-y-1', className)}>
      {(label || showPercent) && (
        <div className="flex items-center justify-between text-xs font-bold text-slate-700">
          {label && <span>{label}</span>}
          {showPercent && <span className="font-mono text-slate-500">{Math.round(percentage)}%</span>}
        </div>
      )}
      <div className={cn('w-full bg-slate-200 rounded-full overflow-hidden', heights[height])}>
        <div
          className={cn('h-full transition-all duration-500 ease-out', variants[variant])}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
