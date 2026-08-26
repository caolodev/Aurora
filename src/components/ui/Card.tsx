import React from 'react';
import { cn } from '../../lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'white' | 'dark' | 'slate' | 'outline';
  hasTicks?: boolean;
  isHoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  className,
  variant = 'white',
  hasTicks = false,
  isHoverable = false,
  children,
  ...props
}) => {
  const variants = {
    white: 'bg-white text-[#0A1F44] hairline shadow-sm',
    dark: 'bg-[#0A1F44] text-white hairline-light shadow-md',
    slate: 'bg-slate-50 text-[#0A1F44] border border-slate-200 shadow-sm',
    outline: 'bg-transparent border border-slate-300 text-current',
  };

  return (
    <div
      className={cn(
        'p-6 rounded-sm relative transition-all duration-300',
        variants[variant],
        hasTicks && 'corner-ticks',
        isHoverable && 'hover:border-[#1E5EFF]/50 hover:shadow-lg',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
