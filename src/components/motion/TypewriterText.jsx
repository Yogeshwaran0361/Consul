import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Split text into visual grapheme clusters so English AND Tamil never break mid-glyph. */
function splitGraphemes(text) {
  if (!text) return [];
  if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
    const seg = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
    return Array.from(seg.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

/**
 * Premium Golden Typewriter Component (zero layout shift, mobile & Tamil safe).
 *
 * Modes:
 *  - "auto":  Smoothly types letter-by-letter with a leading champagne-gold glow and blinking cursor
 *             every time it enters the viewport (replays cleanly when scrolling back up).
 *  - "scrub": Ties every single character directly to scroll position via GSAP ScrollTrigger —
 *             letters slowly appear in golden glow as you scroll down and reverse scrolling up.
 */
export default function TypewriterText({
  text = '',
  mode = 'auto',
  speed = 40,
  startDelay = 120,
  className = '',
  cursorClassName = '',
  goldClassName = 'text-[#FFE4A1]',
  immediate = false,
  replay = true,
  hideCursorOnDone = false,
  tone = 'dark', // 'dark' | 'ivory'
}) {
  const wrapRef = useRef(null);
  const chars = useMemo(() => splitGraphemes(text), [text]);
  const [inView, setInView] = useState(immediate);
  const [count, setCount] = useState(() => {
    if (typeof window === 'undefined') return chars.length;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? chars.length
      : 0;
  });
  const [done, setDone] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  // Reset when text itself changes (e.g. language switch, accordion open, bus switch)
  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(chars.length);
      setDone(true);
      return;
    }
    if (mode === 'auto') {
      setCount(0);
      setDone(false);
    }
  }, [text, chars.length, mode]);

  // Bidirectional Scroll-Scrub Mode (every letter literally types as you scroll!)
  useEffect(() => {
    if (mode !== 'scrub') return;
    const el = wrapRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      setCount(chars.length);
      setDone(true);
      return;
    }

    const total = chars.length;
    const proxy = { progress: 0 };

    const ctx = gsap.context(() => {
      gsap.to(proxy, {
        progress: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          end: 'top 38%',
          scrub: 0.35,
          invalidateOnRefresh: true,
          onUpdate: () => {
            const next = Math.round(proxy.progress * total);
            setCount((prev) => (prev === next ? prev : next));
            setDone(next >= total);
          },
        },
      });
    }, el);

    return () => ctx.revert();
  }, [mode, chars.length, text]);

  // Viewport Observer for Auto Mode (replays cleanly when scrolling back up!)
  useEffect(() => {
    if (mode !== 'auto') return;
    const el = wrapRef.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(chars.length);
      setDone(true);
      return;
    }

    let seenOnce = immediate;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            if (replay && seenOnce) {
              setCount(0);
              setDone(false);
            }
            seenOnce = true;
          } else if (replay) {
            setInView(false);
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [mode, replay, immediate, chars.length]);

  // Auto-Mode Letter Interval (with gentle adaptive pacing for long paragraphs)
  useEffect(() => {
    if (mode !== 'auto' || !inView || done) return;
    const total = chars.length;
    if (total === 0) return;

    // Keep long paragraphs pleasantly readable (~2.2s - 3.6s max) while short phrases stay slow & dramatic
    const stepSize = total > 160 ? 3 : total > 95 ? 2 : 1;
    const effectiveSpeed = total > 160 ? 22 : total > 95 ? 26 : speed;

    let intervalId = null;
    const startTimer = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setCount((prev) => {
          const next = Math.min(total, prev + stepSize);
          if (next >= total) {
            window.clearInterval(intervalId);
            setDone(true);
          }
          return next;
        });
      }, effectiveSpeed);
    }, startDelay);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [mode, inView, done, chars.length, speed, startDelay, text]);

  // Trailing golden spark window (last ~5 newly typed characters glow champagne gold!)
  const glowTail = 6;
  const settledEnd = Math.max(0, done ? count : count - glowTail);
  const settledText = chars.slice(0, settledEnd).join('');
  const glowingText = chars.slice(settledEnd, count).join('');
  const activeGoldColor = tone === 'ivory' ? 'text-[#9A6E1C] tw-gold-ivory' : `${goldClassName} tw-gold-dark`;
  const cursorColor = tone === 'ivory' ? 'bg-[#9A6E1C]' : 'bg-[#D9A441]';

  return (
    <span ref={wrapRef} className={`relative inline-block w-full ${className}`}>
      {/* Invisible full-text spacer guarantees ZERO layout shift on mobile & desktop */}
      <span className="invisible select-none block" aria-hidden="true">
        {text}
        <span className="inline-block w-[3px]" />
      </span>
      <span className="sr-only">{text}</span>

      {/* Active Typed Copy */}
      <span aria-hidden="true" className="absolute inset-0 block">
        <span>{settledText}</span>
        {glowingText && (
          <span className={activeGoldColor}>{glowingText}</span>
        )}
        {(!hideCursorOnDone || !done) && (
          <span
            className={`ml-[2px] inline-block h-[0.95em] w-[2px] -translate-y-[0.06em] align-middle ${cursorColor} ${
              done ? 'tw-cursor-idle opacity-65' : 'opacity-100'
            } ${cursorClassName}`}
          />
        )}
      </span>
    </span>
  );
}
