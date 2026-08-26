import React from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'dark' | 'light' | 'icon' | 'text';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
  withArrow?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      withArrow = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5EFF] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none group';

    const variants = {
      primary:
        'bg-[#1E5EFF] text-white hover:bg-[#0B3FD1] active:scale-[0.98] shadow-sm',
      secondary:
        'bg-slate-100 text-[#0A1F44] hover:bg-slate-200 active:scale-[0.98] border border-slate-200',
      outline:
        'border border-[#1E5EFF] text-[#1E5EFF] hover:bg-[#1E5EFF] hover:text-white active:scale-[0.98] bg-transparent',
      ghost:
        'bg-transparent text-slate-700 hover:bg-slate-100 hover:text-[#1E5EFF]',
      dark:
        'bg-[#050B18] text-white hover:bg-[#0A1F44] border border-white/10 active:scale-[0.98]',
      light:
        'bg-white text-[#050B18] hover:bg-[#7FC4FF] active:scale-[0.98] shadow-sm',
      icon:
        'p-2 rounded-lg bg-transparent text-slate-600 hover:bg-slate-100 hover:text-[#1E5EFF]',
      text:
        'bg-transparent text-[#1E5EFF] hover:text-[#0B3FD1] p-0 font-bold lowercase first-letter:uppercase tracking-normal',
    };

    const sizes = {
      sm: 'text-[11px] px-3.5 py-1.5 gap-1.5 rounded-sm',
      md: 'text-xs px-5 py-2.5 gap-2 rounded-sm',
      lg: 'text-sm px-7 py-3.5 gap-2.5 rounded-sm',
      icon: 'p-2.5 rounded-sm',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin text-current" />
        ) : (
          <>
            {leftIcon && <span className="shrink-0">{leftIcon}</span>}
            <span>{children}</span>
            {rightIcon && <span className="shrink-0">{rightIcon}</span>}
            {withArrow && (
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
            )}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
