import React, { useEffect } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';

// Nested controller component that can access useLenis hook
const LenisScrollController = () => {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    // 1. Global Anchor Link Interceptor
    // Catches clicks on all internal links globally and routes them cleanly through Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (href && href.startsWith('#')) {
        // Verify target element actually exists in the DOM
        const targetEl = document.querySelector(href);
        if (!targetEl) return;

        e.preventDefault();

        // High-end custom luxury easing curve (Exponential Out)
        lenis.scrollTo(href, {
          duration: 1.4,
          offset: 0,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    // 2. Pro MutationObserver for Modal Scroll Locking
    // Automatically stops/starts Lenis when full-screen modals hide the body scroll
    const observer = new MutationObserver(() => {
      const isLocked = document.body.style.overflow === 'hidden';
      if (isLocked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    });

    observer.observe(document.body, { 
      attributes: true, 
      attributeFilter: ['style'] 
    });

    // Cleanup listeners and observers
    return () => {
      document.removeEventListener('click', handleAnchorClick);
      observer.disconnect();
    };
  }, [lenis]);

  return null;
};

export const SmoothScrolling = ({ children }: { children: React.ReactNode }) => {
  return (
    <ReactLenis 
      root 
      options={{ 
        lerp: 0.06, 
        duration: 1.4, 
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.5,
        syncTouch: true // Seamless smooth scroll syncing on touch devices
      }}
    >
      <LenisScrollController />
      {children}
    </ReactLenis>
  );
};
