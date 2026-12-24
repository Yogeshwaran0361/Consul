import { useEffect, useState } from 'react';
import { detectWebGL } from './sceneConfig';

/**
 * Tracks WebGL capability, viewport size, reduced-motion preference,
 * and on-screen visibility so 3D scenes pause when offscreen.
 */
export function useAdaptive3D(containerRef) {
  const [state, setState] = useState(() => ({
    webgl: typeof window !== 'undefined' ? detectWebGL() : false,
    isMobile: typeof window !== 'undefined' ? window.innerWidth < 768 : false,
    reducedMotion:
      typeof window !== 'undefined'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false,
    inView: true,
  }));

  useEffect(() => {
    const onResize = () => {
      setState((prev) => ({
        ...prev,
        isMobile: window.innerWidth < 768,
      }));
    };

    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = () => {
      setState((prev) => ({ ...prev, reducedMotion: mql.matches }));
    };

    window.addEventListener('resize', onResize, { passive: true });
    mql.addEventListener?.('change', onMotion);

    let observer;
    if (containerRef?.current) {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((e) => e.isIntersecting);
          setState((prev) => (prev.inView === visible ? prev : { ...prev, inView: visible }));
        },
        { rootMargin: '180px 0px', threshold: 0.01 }
      );
      observer.observe(containerRef.current);
    }

    return () => {
      window.removeEventListener('resize', onResize);
      mql.removeEventListener?.('change', onMotion);
      observer?.disconnect();
    };
  }, [containerRef]);

  return state;
}

export default function PerformanceAdaptiveScene({ children }) {
  return children;
}
