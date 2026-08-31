import React, { useEffect, useRef, useState } from 'react';
import { useInView, useMotionValue, useSpring } from 'framer-motion';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';

export interface AnimatedCounterProps {
  value: number | string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
  subtleGlowOnComplete?: boolean;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  prefix = '',
  suffix = '',
  decimals,
  duration = 2,
  className = '',
  subtleGlowOnComplete = true,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReduced = usePrefersReducedMotion();
  const [isCompleted, setIsCompleted] = useState(false);

  // Extract numeric portion if value is passed as string like "+500", "99.8%", "10+"
  let numericTarget = 0;
  let autoPrefix = prefix;
  let autoSuffix = suffix;

  if (typeof value === 'number') {
    numericTarget = value;
  } else {
    const cleaned = value.trim();
    if (cleaned.startsWith('+') && !prefix) {
      autoPrefix = '+';
    } else if (cleaned.startsWith('$') && !prefix) {
      autoPrefix = '$';
    }

    if (cleaned.endsWith('%') && !suffix) {
      autoSuffix = '%';
    } else if (cleaned.endsWith('+') && !suffix && !autoPrefix) {
      autoSuffix = '+';
    }

    const matches = cleaned.match(/[\d.]+/);
    if (matches) {
      numericTarget = parseFloat(matches[0]) || 0;
    }
  }

  // Calculate decimals if not explicitly provided
  const inferredDecimals =
    decimals !== undefined
      ? decimals
      : numericTarget.toString().includes('.')
      ? (numericTarget.toString().split('.')[1] || '').length
      : 0;

  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 30,
    stiffness: 70,
    mass: 1,
  });

  const [displayValue, setDisplayValue] = useState<string>(
    prefersReduced ? numericTarget.toFixed(inferredDecimals) : '0'
  );

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(numericTarget.toFixed(inferredDecimals));
      setIsCompleted(true);
      return;
    }

    if (isInView) {
      motionValue.set(numericTarget);
    }
  }, [isInView, numericTarget, motionValue, prefersReduced, inferredDecimals]);

  useEffect(() => {
    if (prefersReduced) return;

    const unsubscribe = springValue.on('change', (latest) => {
      setDisplayValue(latest.toFixed(inferredDecimals));
      if (Math.abs(latest - numericTarget) < 0.05 && !isCompleted) {
        setIsCompleted(true);
      }
    });

    return () => unsubscribe();
  }, [springValue, numericTarget, inferredDecimals, prefersReduced, isCompleted]);

  return (
    <span
      ref={ref}
      className={`inline-flex items-baseline font-mono tracking-tight transition-all duration-700 ${
        isCompleted && subtleGlowOnComplete ? 'text-black' : ''
      } ${className}`}
    >
      {autoPrefix && (
        <span className="text-[#38B6FF] mr-0.5 select-none font-bold">
          {autoPrefix}
        </span>
      )}
      <span className="tabular-nums font-bold">{displayValue}</span>
      {autoSuffix && (
        <span className="text-[#38B6FF] ml-0.5 select-none font-bold">
          {autoSuffix}
        </span>
      )}
    </span>
  );
};
