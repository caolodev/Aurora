import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AbsLogo } from '../AbsLogo';

export const GlobalLoader: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // If document is already complete, dismiss promptly
    if (document.readyState === 'complete') {
      const timer = setTimeout(() => setIsLoading(false), 450);
      return () => clearTimeout(timer);
    }

    const handleLoad = () => {
      setTimeout(() => setIsLoading(false), 450);
    };

    window.addEventListener('load', handleLoad);

    // Fallback safety timeout so the UI is never permanently blocked
    const fallbackTimer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);

    return () => {
      window.removeEventListener('load', handleLoad);
      clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050B18] text-white"
        >
          {/* Blueprint grid background */}
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#38B6FF_1px,transparent_1px),linear-gradient(to_bottom,#38B6FF_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

          {/* Logo with gentle reveal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 mb-8"
          >
            <AbsLogo variant="white" size="lg" showTagline={true} />
          </motion.div>

          {/* Technical Progress Line */}
          <div className="relative z-10 w-52 h-[2px] bg-white/10 overflow-hidden mb-4 rounded-full">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
              className="w-full h-full bg-[#1E5EFF]"
            />
          </div>

          {/* Status Text & Pulse */}
          <div className="relative z-10 flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400">
            <span className="w-1.5 h-1.5 rounded-full bg-[#38B6FF] animate-pulse" />
            <span>Sistema Operacional ABS</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
