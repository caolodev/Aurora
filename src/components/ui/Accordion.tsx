import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface AccordionItemData {
  id: string;
  title: string;
  subtitle?: string;
  content: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItemData[];
  allowMultiple?: boolean;
  defaultExpandedIds?: string[];
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  allowMultiple = false,
  defaultExpandedIds = [],
  className,
}) => {
  const [expandedIds, setExpandedIds] = useState<string[]>(defaultExpandedIds);

  const toggleItem = (id: string) => {
    if (allowMultiple) {
      setExpandedIds((prev) =>
        prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
      );
    } else {
      setExpandedIds((prev) => (prev.includes(id) ? [] : [id]));
    }
  };

  return (
    <div className={cn('divide-y divide-slate-200 border-y border-slate-200', className)}>
      {items.map((item) => {
        const isExpanded = expandedIds.includes(item.id);

        return (
          <div key={item.id} className="py-1">
            <button
              onClick={() => toggleItem(item.id)}
              className="w-full py-4 px-2 flex items-center justify-between text-left hover:text-[#1E5EFF] transition-colors cursor-pointer group"
              aria-expanded={isExpanded}
            >
              <div>
                <span className="font-bold text-sm sm:text-base text-[#0A1F44] group-hover:text-[#1E5EFF] transition-colors block">
                  {item.title}
                </span>
                {item.subtitle && (
                  <span className="text-xs text-slate-500 font-normal mt-0.5 block">
                    {item.subtitle}
                  </span>
                )}
              </div>
              <ChevronDown
                className={cn(
                  'w-4 h-4 text-slate-400 group-hover:text-[#1E5EFF] transition-transform duration-200 shrink-0 ml-4',
                  isExpanded && 'rotate-180 text-[#1E5EFF]'
                )}
              />
            </button>

            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-2 pb-5 pt-1 text-sm text-slate-600 leading-relaxed">
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
