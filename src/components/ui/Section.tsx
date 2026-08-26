import React from 'react';
import { cn } from '../../lib/utils';

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'white' | 'slate' | 'navy' | 'dark' | 'blue';
  containerSize?: 'default' | 'narrow' | 'wide' | 'full';
  hasGrid?: boolean;
  noPadding?: boolean;
}

export const Section: React.FC<SectionProps> = ({
  className,
  variant = 'white',
  containerSize = 'default',
  hasGrid = false,
  noPadding = false,
  children,
  id,
  ...props
}) => {
  const variants = {
    white: 'bg-white text-[#0A1F44]',
    slate: 'bg-[#F8FAFC] text-[#0A1F44] border-t border-slate-200',
    navy: 'bg-[#0A1F44] text-white',
    dark: 'bg-[#050B18] text-white',
    blue: 'bg-[#1E5EFF] text-white',
  };

  const containerSizes = {
    narrow: 'max-w-4xl mx-auto px-4 sm:px-6 lg:px-8',
    default: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
    wide: 'max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8',
    full: 'w-full px-4 sm:px-6 lg:px-8',
  };

  return (
    <section
      id={id}
      className={cn(
        'relative overflow-hidden',
        variants[variant],
        !noPadding && 'py-20 lg:py-28',
        hasGrid && 'bg-grid-blueprint',
        className
      )}
      {...props}
    >
      <div className={containerSizes[containerSize]}>{children}</div>
    </section>
  );
};
