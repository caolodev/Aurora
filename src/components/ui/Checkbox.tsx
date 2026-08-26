import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: React.ReactNode;
  description?: string;
  isDark?: boolean;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, description, isDark = false, checked, onChange, id, disabled, ...props }, ref) => {
    const inputId = id || (typeof label === 'string' ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <label
        htmlFor={inputId}
        className={cn(
          'inline-flex items-start gap-2.5 cursor-pointer select-none group',
          disabled && 'opacity-50 pointer-events-none',
          className
        )}
      >
        <div className="relative mt-0.5 shrink-0">
          <input
            id={inputId}
            ref={ref}
            type="checkbox"
            checked={checked}
            onChange={onChange}
            disabled={disabled}
            className="sr-only"
            {...props}
          />
          <div
            className={cn(
              'w-4 h-4 rounded-sm border flex items-center justify-center transition-all duration-150',
              checked
                ? 'bg-[#1E5EFF] border-[#1E5EFF] text-white'
                : isDark
                ? 'border-white/30 bg-white/5 group-hover:border-white/60'
                : 'border-slate-300 bg-white group-hover:border-[#1E5EFF]'
            )}
          >
            {checked && <Check className="w-3 h-3 stroke-[3]" />}
          </div>
        </div>

        {(label || description) && (
          <div className="text-left">
            {label && (
              <span className={cn('text-xs font-semibold block', isDark ? 'text-slate-200' : 'text-[#0A1F44]')}>
                {label}
              </span>
            )}
            {description && (
              <span className={cn('text-[11px] block mt-0.5', isDark ? 'text-slate-400' : 'text-slate-500')}>
                {description}
              </span>
            )}
          </div>
        )}
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';
