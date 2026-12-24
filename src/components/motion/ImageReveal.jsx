import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Clip-path photographic reveal paired with optional subtle inner scale settles.
 */
export default function ImageReveal({
  children,
  className = '',
  direction = 'up',
  delay = 0,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const fromClip =
      direction === 'left'
        ? 'inset(0 100% 0 0)'
        : direction === 'right'
        ? 'inset(0 0 0 100%)'
        : 'inset(100% 0 0 0)';

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: fromClip, opacity: 0.85 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 0.95,
          delay,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [direction, delay]);

  return (
    <div ref={ref} className={`will-change-[clip-path,opacity] ${className}`}>
      {children}
    </div>
  );
}
