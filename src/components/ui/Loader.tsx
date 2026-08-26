import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  className?: string;
  variant?: 'blue' | 'white' | 'dark';
}

export const Loader: React.FC<LoaderProps> = ({
  size = 'md',
  text,
  className,
  variant = 'blue',
}) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  const variants = {
    blue: 'text-[#1E5EFF]',
    white: 'text-white',
    dark: 'text-[#0A1F44]',
  };

  return (
    <div className={cn('flex flex-col items-center justify-center gap-3 p-4', className)}>
      <Loader2 className={cn('animate-spin', sizes[size], variants[variant])} />
      {text && (
        <span className={cn('text-xs font-bold uppercase tracking-widest', variants[variant])}>
          {text}
        </span>
      )}
    </div>
  );
};
