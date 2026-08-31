import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { useRequestCart } from '../../context/RequestContext';
import { motion, AnimatePresence } from 'framer-motion';

export const RequestCartIndicator: React.FC = () => {
  const { totalCount, setIsDrawerOpen } = useRequestCart();

  return (
    <button
      onClick={() => setIsDrawerOpen(true)}
      className="relative p-2.5 rounded-sm bg-white/10 hover:bg-[#1E5EFF] text-white transition-all cursor-pointer flex items-center gap-2 select-none group"
      aria-label={`Request Basket (${totalCount} ${totalCount === 1 ? 'item' : 'items'})`}
    >
      <div className="relative group">
        <ShoppingBag className="w-4 h-4 text-[#050B18] group-hover:text-white transition-all group-hover:scale-110 transition-transform" />
        
        <AnimatePresence>
          {totalCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              key={totalCount}
              className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-[#38B6FF] text-white font-bold text-[9px] font-mono flex items-center justify-center shadow-sm"
            >
              {totalCount > 99 ? '99+' : totalCount}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </button>
  );
};
