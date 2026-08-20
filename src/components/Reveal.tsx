import React, { useEffect, useRef, useState } from 'react';

type RevealTag = 'div' | 'section' | 'span' | 'article' | 'li' | 'figure';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: RevealTag;
  onClick?: () => void;
}

/**
 * Wraps content and fades/slides it into place once when it enters the
 * viewport. One motion pattern, reused everywhere, so the site never
 * feels like a pile of unrelated micro-animations.
 */
export const Reveal: React.FC<RevealProps> = ({ children, className = '', delay = 0, as = 'div', onClick }) => {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(node);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const Tag = as as any;

  return (
    <Tag
      ref={ref}
      onClick={onClick}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
    >
      {children}
    </Tag>
  );
};
