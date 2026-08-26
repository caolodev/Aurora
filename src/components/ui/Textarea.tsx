import React from 'react';
import { cn } from '../../lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  isDark?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, helperText, isDark = false, id, rows = 3, ...props }, ref) => {
    const textareaId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div className="w-full space-y-1.5 text-left">
        {label && (
          <label
            htmlFor={textareaId}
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
            'field-container relative border-b transition-colors',
            error
              ? 'border-red-500'
              : isDark
              ? 'border-white/20 hover:border-white/40'
              : 'border-slate-300 hover:border-slate-400',
            isDark ? 'field-container--dark' : ''
          )}
        >
          <textarea
            id={textareaId}
            ref={ref}
            rows={rows}
            className={cn(
              'w-full bg-transparent py-2.5 text-sm font-medium outline-none transition-colors placeholder:text-slate-400 resize-none',
              isDark ? 'text-white' : 'text-[#0A1F44]',
              className
            )}
            {...props}
          />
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

Textarea.displayName = 'Textarea';
