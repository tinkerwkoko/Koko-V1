import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';

declare global {
  interface Window {
    __lenisInstance?: Lenis | null;
  }
}

/**
 * Utility to smoothly scroll the window to the top.
 * Uses Lenis momentum scrolling when active, otherwise standard window.scrollTo.
 */
export function scrollToTop(smooth: boolean = true) {
  if (typeof window === 'undefined') return;
  if (window.__lenisInstance) {
    window.__lenisInstance.scrollTo(0, { immediate: !smooth });
  } else {
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
  }
}

/**
 * Utility to smoothly scroll to an in-page element ID, accounting for the sticky navbar
 * and respecting prefers-reduced-motion.
 */
export function scrollToElement(targetId: string, offset: number = -84) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  const el = document.getElementById(targetId);
  if (!el) return false;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (window.__lenisInstance && !prefersReducedMotion) {
    window.__lenisInstance.scrollTo(el, { offset });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  }
  return true;
}

export const SmoothScroll: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname, hash } = useLocation();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Respect user's reduced motion settings
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Initialize smooth momentum scroll for laptop/desktop
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2
    });

    lenisRef.current = lenis;
    window.__lenisInstance = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      window.__lenisInstance = null;
    };
  }, []);

  // When route or hash changes, scroll to hash target or top of page
  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const timer = window.setTimeout(() => {
        scrollToElement(targetId, -84);
      }, 80);
      return () => window.clearTimeout(timer);
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return <>{children}</>;
};
