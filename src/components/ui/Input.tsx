import React from 'react';
import { cn } from '../../lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  isDark?: boolean;
  leftElement?: React.ReactNode;
  rightElement?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, isDark = false, leftElement, rightElement, id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div className="w-full space-y-1.5 text-left">
        {label && (
          <label
            htmlFor={inputId}
            className={cn(
              'block text-[11px] font-bold uppercase tracking-wider',
              isDark ? 'text-slate-300' : 'text-[#0A1F44]'
            )}
          >
            {label}
          </label>
        )}

        <div
          className={cn(
            'field-container relative flex items-center border-b transition-colors',
            error
              ? 'border-red-500'
              : isDark
              ? 'border-white/20 hover:border-white/40'
              : 'border-slate-300 hover:border-slate-400',
            isDark ? 'field-container--dark' : ''
          )}
        >
          {leftElement && <span className="mr-2 text-slate-400 shrink-0">{leftElement}</span>}

          <input
            id={inputId}
            ref={ref}
            className={cn(
              'w-full bg-transparent py-2.5 text-sm font-medium outline-none transition-colors placeholder:text-slate-400',
              isDark ? 'text-white' : 'text-[#0A1F44]',
              className
            )}
            {...props}
          />

          {rightElement && <span className="ml-2 text-slate-400 shrink-0">{rightElement}</span>}

          {/* Animated expansion line from center */}
          <div className={cn('field-line', error && '!bg-red-500 !scale-x-100')} />
        </div>

        {error ? (
          <p className="text-[11px] font-medium text-red-600 animate-in fade-in">{error}</p>
        ) : helperText ? (
          <p className={cn('text-[11px]', isDark ? 'text-slate-400' : 'text-slate-500')}>{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';
