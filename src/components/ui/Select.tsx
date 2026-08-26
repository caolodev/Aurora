import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface SelectOption {
  value: string;
  label: string;
  sublabel?: string;
}

export interface SelectProps {
  label?: string;
  options: SelectOption[];
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  isDark?: boolean;
  className?: string;
  id?: string;
}

export const Select: React.FC<SelectProps> = ({
  label,
  options,
  value,
  onChange,
  placeholder = 'Selecione uma opção...',
  error,
  isDark = false,
  className,
  id,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (isOpen && highlightedIndex >= 0) {
        onChange(options[highlightedIndex].value);
        setIsOpen(false);
      } else {
        setIsOpen(!isOpen);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        setHighlightedIndex(0);
      } else {
        setHighlightedIndex((prev) => (prev < options.length - 1 ? prev + 1 : prev));
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (isOpen) {
        setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : 0));
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div className={cn('w-full space-y-1.5 text-left select-none', className)} ref={containerRef}>
      {label && (
        <span
          className={cn(
            'block text-[11px] font-bold uppercase tracking-wider',
            isDark ? 'text-slate-300' : 'text-[#0A1F44]'
          )}
        >
          {label}
        </span>
      )}

      <div className={cn('field-container relative', isDark && 'field-container--dark')}>
        <button
          id={id}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
          onKeyDown={handleKeyDown}
          className={cn(
            'w-full flex items-center justify-between py-2.5 bg-transparent border-b text-sm font-medium text-left outline-none cursor-pointer transition-colors',
            error
              ? 'border-red-500'
              : isDark
              ? 'border-white/20 hover:border-white/40'
              : 'border-slate-300 hover:border-slate-400',
            isDark ? 'text-white' : 'text-[#0A1F44]'
          )}
        >
          <span className={cn(!selectedOption && 'text-slate-400')}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <ChevronDown
            className={cn(
              'w-4 h-4 text-slate-400 transition-transform duration-200 shrink-0 ml-2',
              isOpen && 'rotate-180 text-[#1E5EFF]'
            )}
          />
        </button>

        {/* Animated expanding center underline */}
        <div
          className={cn(
            'field-line',
            isOpen && '!scale-x-100',
            error && '!bg-red-500 !scale-x-100'
          )}
        />

        {/* Custom Dropdown Menu */}
        {isOpen && (
          <div
            role="listbox"
            className={cn(
              'absolute left-0 right-0 top-full mt-1 max-h-60 overflow-y-auto z-50 rounded-sm shadow-xl border animate-in fade-in zoom-in-95 duration-150',
              isDark
                ? 'bg-[#0A1F44] border-white/15 text-white'
                : 'bg-white border-slate-200 text-[#0A1F44]'
            )}
          >
            {options.map((option, idx) => {
              const isSelected = option.value === value;
              const isHighlighted = idx === highlightedIndex;

              return (
                <div
                  key={option.value}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  onMouseEnter={() => setHighlightedIndex(idx)}
                  className={cn(
                    'px-4 py-2.5 text-xs font-semibold flex items-center justify-between cursor-pointer transition-colors border-b last:border-0',
                    isDark ? 'border-white/5' : 'border-slate-100',
                    isSelected
                      ? isDark
                        ? 'bg-[#1E5EFF]/20 text-[#38B6FF]'
                        : 'bg-blue-50 text-[#1E5EFF]'
                      : isHighlighted
                      ? isDark
                        ? 'bg-white/10'
                        : 'bg-slate-50'
                      : ''
                  )}
                >
                  <div>
                    <div>{option.label}</div>
                    {option.sublabel && (
                      <div className="text-[10px] text-slate-400 font-normal mt-0.5">
                        {option.sublabel}
                      </div>
                    )}
                  </div>
                  {isSelected && <Check className="w-3.5 h-3.5 shrink-0 text-[#1E5EFF]" />}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {error && <p className="text-[11px] font-medium text-red-600 animate-in fade-in">{error}</p>}
    </div>
  );
};
