import React, { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';

export interface NetworkParticlesProps {
  className?: string;
  particleCount?: number;
  nodeColor?: string;
  lineColor?: string;
  maxDistance?: number;
  speedMultiplier?: number;
  interactive?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  pulsePhase: number;
  pulseSpeed: number;
  isHub: boolean;
}

export const NetworkParticles: React.FC<NetworkParticlesProps> = ({
  className = '',
  particleCount = 38,
  nodeColor = 'rgba(56, 182, 255, 0.75)',
  lineColor = 'rgba(30, 94, 255, 0.15)',
  maxDistance = 140,
  speedMultiplier = 0.4,
  interactive = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mousePos = useRef<{ x: number | null; y: number | null }>({ x: null, y: null });
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || 800;
      height = canvas.height = canvas.parentElement?.clientHeight || 600;
    };

    window.addEventListener('resize', handleResize);

    // Responsive count adjustment
    const effectiveCount = width < 768 ? Math.floor(particleCount * 0.45) : particleCount;

    const particles: Particle[] = Array.from({ length: effectiveCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * speedMultiplier,
      vy: (Math.random() - 0.5) * speedMultiplier,
      radius: i % 7 === 0 ? 3 : Math.random() * 1.5 + 1,
      pulsePhase: Math.random() * Math.PI * 2,
      pulseSpeed: 0.02 + Math.random() * 0.02,
      isHub: i % 7 === 0,
    }));

    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      mousePos.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const handleMouseLeave = () => {
      mousePos.current = { x: null, y: null };
    };

    if (interactive) {
      canvas.addEventListener('mousemove', handleMouseMove);
      canvas.addEventListener('mouseleave', handleMouseLeave);
    }

    if (prefersReduced) {
      // Static single-frame render for reduced motion
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();
      });
      return () => {
        window.removeEventListener('resize', handleResize);
        if (interactive) {
          canvas.removeEventListener('mousemove', handleMouseMove);
          canvas.removeEventListener('mouseleave', handleMouseLeave);
        }
      };
    }

    let time = 0;
    const render = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        // Bounce on boundary with padding
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Draw connections
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * (p.isHub || p2.isHub ? 0.35 : 0.18);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = lineColor.replace(/[\d.]+\)$/, `${alpha})`);
            ctx.lineWidth = p.isHub || p2.isHub ? 1 : 0.6;
            ctx.stroke();
          }
        }

        // Interactive mouse connection
        if (mousePos.current.x !== null && mousePos.current.y !== null) {
          const dx = p.x - mousePos.current.x;
          const dy = p.y - mousePos.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDistance * 1.2) {
            const alpha = (1 - dist / (maxDistance * 1.2)) * 0.45;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mousePos.current.x, mousePos.current.y);
            ctx.strokeStyle = `rgba(56, 182, 255, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Draw node
        p.pulsePhase += p.pulseSpeed;
        const currentRadius = p.isHub
          ? p.radius + Math.sin(p.pulsePhase) * 0.8
          : p.radius;

        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.5, currentRadius), 0, Math.PI * 2);
        ctx.fillStyle = p.isHub ? 'rgba(56, 182, 255, 0.95)' : nodeColor;
        ctx.fill();

        // Hub radar ring
        if (p.isHub) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, currentRadius * 2.4, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(56, 182, 255, ${0.15 + Math.sin(p.pulsePhase) * 0.1})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (interactive) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseleave', handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, [particleCount, nodeColor, lineColor, maxDistance, speedMultiplier, interactive, prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-auto absolute inset-0 w-full h-full ${className}`}
      aria-hidden="true"
    />
  );
};
