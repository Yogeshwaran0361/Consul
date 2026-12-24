import { useEffect, useRef, useState } from 'react';

/**
 * Lightweight, zero-CLS typewriter component.
 * Reserves full line dimensions with an invisible copy so layout never shifts.
 * Plays once when entering viewport, respects prefers-reduced-motion.
 */
export default function TypewriterText({
  text,
  speed = 38,
  startDelay = 200,
  className = '',
  cursorClassName = '',
  immediate = false,
}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(immediate);
  const [displayCount, setDisplayCount] = useState(() => {
    if (typeof window === 'undefined') return text.length;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? text.length
      : 0;
  });
  const [done, setDone] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (immediate || done) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate, done]);

  useEffect(() => {
    if (!inView || done) return;

    let intervalId = null;
    const startTimer = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setDisplayCount((prev) => {
          const next = prev + 1;
          if (next >= text.length) {
            window.clearInterval(intervalId);
            setDone(true);
            return text.length;
          }
          return next;
        });
      }, speed);
    }, startDelay);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [inView, done, text.length, speed, startDelay]);

  return (
    <span ref={ref} className={`relative inline-block ${className}`}>
      {/* Invisible space reserver prevents any CLS */}
      <span className="invisible select-none" aria-hidden="true">
        {text}
        <span className="inline-block w-[2px]" />
      </span>
      <span className="sr-only">{text}</span>
      <span
        aria-hidden="true"
        className="absolute inset-0 whitespace-normal"
      >
        {text.slice(0, displayCount)}
        <span
          className={`ml-[2px] inline-block h-[1em] w-[2px] align-middle bg-[#D9A441] ${
            done ? 'tw-cursor-idle' : 'opacity-100'
          } ${cursorClassName}`}
        />
      </span>
    </span>
  );
}
