import { useState, useEffect, useRef } from 'react';

/**
 * Hook to manage smooth hover-expand cards that do NOT trigger expansion during scrolling.
 * - Suppresses all hover events while window/Lenis is actively scrolling or wheeling.
 * - Collapses unpinned hover state when a scroll starts to avoid mid-scroll layout jumps.
 * - Applies a subtle hover-intent delay (50ms) so quick cursor sweeps don't cause flicker.
 * - Allows clicking to toggle/pin an item open.
 */
export function useHoverExpansion<T extends string = string>() {
  const [hoveredId, setHoveredId] = useState<T | null>(null);
  const [pinnedId, setPinnedId] = useState<T | null>(null);

  const isScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef<number | null>(null);
  const hoverTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const onScrollStart = () => {
      isScrollingRef.current = true;
      document.body.classList.add('is-scrolling');

      // Clear pending hover expansion
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
        hoverTimeoutRef.current = null;
      }

      // Collapse any temporary unpinned hover expansion immediately
      setHoveredId(null);

      // Reset scrolling flag after scroll stops
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      scrollTimeoutRef.current = window.setTimeout(() => {
        isScrollingRef.current = false;
        document.body.classList.remove('is-scrolling');
      }, 140);
    };

    // Listen to native scroll, wheel, and touchmove
    window.addEventListener('scroll', onScrollStart, { passive: true });
    window.addEventListener('wheel', onScrollStart, { passive: true });
    window.addEventListener('touchmove', onScrollStart, { passive: true });

    // Connect to Lenis if present
    const connectLenis = () => {
      if (window.__lenisInstance) {
        window.__lenisInstance.on('scroll', onScrollStart);
      }
    };
    connectLenis();
    const lenisPoll = setInterval(connectLenis, 500);

    return () => {
      window.removeEventListener('scroll', onScrollStart);
      window.removeEventListener('wheel', onScrollStart);
      window.removeEventListener('touchmove', onScrollStart);
      if (window.__lenisInstance) {
        window.__lenisInstance.off('scroll', onScrollStart);
      }
      clearInterval(lenisPoll);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
      document.body.classList.remove('is-scrolling');
    };
  }, []);

  const handleMouseEnter = (id: T) => {
    // If user is actively scrolling, completely ignore hover
    if (isScrollingRef.current) return;

    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }

    // 50ms hover-intent: ensures the cursor is intentionally hovering, not passing through
    hoverTimeoutRef.current = window.setTimeout(() => {
      if (!isScrollingRef.current) {
        setHoveredId(id);
      }
    }, 50);
  };

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setHoveredId(null);
  };

  const togglePin = (id: T) => {
    setPinnedId((prev) => (prev === id ? null : id));
  };

  const isExpanded = (id: T) => pinnedId === id || hoveredId === id;

  return {
    hoveredId,
    pinnedId,
    isExpanded,
    handleMouseEnter,
    handleMouseLeave,
    togglePin,
    setPinnedId,
    setHoveredId
  };
}
