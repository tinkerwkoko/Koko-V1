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
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Respect user's reduced motion settings
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) {
            observer.unobserve(entry.target);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    const el = ref.current;
    if (el) {
      observer.observe(el);
    }

    return () => {
      if (el) observer.unobserve(el);
    };
  }, [once]);

  const transformStyle = isVisible
    ? 'translate3d(0, 0px, 0) scale(1)'
    : `translate3d(0, ${distance}px, 0) ${scale ? 'scale(0.975)' : ''}`;

  return (
    <div
      ref={ref}
      style={{
        transform: transformStyle,
        opacity: isVisible ? 1 : 0,
        transitionProperty: 'transform, opacity',
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: 'transform, opacity'
      }}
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
