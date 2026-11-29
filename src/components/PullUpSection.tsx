import React, { useEffect, useRef, useState } from 'react';

interface PullUpSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // in milliseconds
  duration?: number; // in milliseconds
  distance?: number; // in pixels, default 48px
  scale?: boolean; // slight scale-up from 0.975 to 1
  once?: boolean; // whether animation triggers only once
  asPageCard?: boolean; // gives a distinct page card pull-up appearance
}

export const PullUpSection: React.FC<PullUpSectionProps> = ({
  children,
  className = '',
  delay = 0,
  duration = 800,
  distance = 52,
  scale = true,
  once = true,
  asPageCard = false
}) => {
  const ref = useRef<HTMLDivElement>(null);
  // Start visible so prerendered HTML, crawlers, and above-the-fold LCP content are never hidden at opacity: 0
  const [revealState, setRevealState] = useState<'idle' | 'hidden' | 'visible'>('idle');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setRevealState('visible');
      return;
    }

    const el = ref.current;
    if (!el) return;

    // Keep above-the-fold content immediately visible without flicker
    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.96) {
      setRevealState('visible');
      return;
    }

    setRevealState('hidden');

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealState('visible');
          if (once) {
            observer.unobserve(entry.target);
          }
        } else if (!once) {
          setRevealState('hidden');
        }
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    observer.observe(el);

    return () => {
      observer.unobserve(el);
    };
  }, [once]);

  const isHidden = revealState === 'hidden';
  const style: React.CSSProperties | undefined =
    revealState === 'idle'
      ? undefined
      : {
          transform: isHidden
            ? `translate3d(0, ${distance}px, 0) ${scale ? 'scale(0.975)' : ''}`
            : 'translate3d(0, 0px, 0) scale(1)',
          opacity: isHidden ? 0 : 1,
          transitionProperty: 'transform, opacity',
          transitionDuration: `${duration}ms`,
          transitionDelay: `${delay}ms`,
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)'
        };

  return (
    <div
      ref={ref}
      style={style}
      className={`${className} ${
        asPageCard
          ? 'relative bg-black rounded-2xl border border-[#171717] shadow-[0_-12px_32px_rgba(0,0,0,0.85)] transition-shadow duration-500'
          : ''
      }`}
    >
      {children}
    </div>
  );
};
