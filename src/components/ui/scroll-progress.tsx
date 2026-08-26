import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';

export interface ScrollProgressBarProps {
  className?: string;
}

export const ScrollProgressBar: React.FC<ScrollProgressBarProps> = ({ className = '' }) => {
  const prefersReduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      className={`fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#1E5EFF] via-[#38B6FF] to-[#D4AF37] z-[999] origin-left ${className}`}
      style={{ scaleX }}
    />
  );
};
