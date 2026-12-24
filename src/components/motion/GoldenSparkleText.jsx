import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Split text into visual grapheme clusters so English AND Tamil ligatures never break. */
function splitGraphemes(text) {
  if (!text) return [];
  if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
    const seg = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
    return Array.from(seg.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

/**
 * Reusable metallic champagne-gold typography component.
 * Supports two bidirectional scroll-aware modes:
 *  - "entrance": letter-by-letter blur-to-sharp reveal, light sweep, subtle golden dust particles.
 *                Re-triggers cleanly every time the heading re-enters the viewport (scroll down OR up).
 *  - "scrub":    single unified GSAP timeline scrubbing characters muted grey -> ivory -> champagne gold
 *                going down AND reversing identically when scrolling back up.
 */
export default function GoldenSparkleText({
  text,
  mode = 'entrance',
  className = '',
  as: Tag = 'span',
  delay = 0,
  immediate = false,
  particles = true,
}) {
  const containerRef = useRef(null);
  const [activated, setActivated] = useState(immediate);
  const [runKey, setRunKey] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const words = useMemo(() => text.split(' '), [text]);

  const dustDots = useMemo(() => {
    const count = isMobile ? 6 : 12;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${6 + ((i * 83) % 88)}%`,
      top: `${10 + ((i * 47) % 72)}%`,
      size: i % 3 === 0 ? 3.2 : 2.1,
      delay: `${(i * 0.14).toFixed(2)}s`,
      dx: `${((i % 2 === 0 ? 1 : -1) * (6 + (i % 4) * 4))}px`,
      dy: `${-10 - (i % 3) * 7}px`,
    }));
  }, [isMobile]);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      setActivated(true);
      return;
    }

    if (mode === 'scrub') {
      const ctx = gsap.context(() => {
        const chars = Array.from(el.querySelectorAll('.gst-char'));
        // Set explicit starting muted state
        gsap.set(chars, {
          color: 'rgba(165, 165, 165, 0.34)',
          textShadow: '0 0 0 rgba(255,228,161,0)',
        });

        // Single unified timeline so scrolling UP reverses identically without tween conflicts
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            end: 'top 30%',
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          chars,
          {
            color: '#F5F3EE',
            textShadow: '0 0 10px rgba(245,243,238,0.16)',
            stagger: 0.04,
            duration: 0.5,
            ease: 'none',
          },
          0
        ).to(
          chars,
          {
            color: '#FFE4A1',
            textShadow: '0 0 18px rgba(217,164,65,0.34)',
            stagger: 0.04,
            duration: 0.5,
            ease: 'none',
          },
          0.38
        );
      }, el);

      return () => ctx.revert();
    }

    // Bidirectional Entrance mode: replays when scrolling down OR back up into view
    let leftOnce = false;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActivated(true);
            if (leftOnce) {
              setRunKey((k) => k + 1);
            }
          } else {
            leftOnce = true;
            setActivated(false);
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, [mode]);

  let runningCharIdx = 0;

  return (
    <Tag
      ref={containerRef}
      className={`gst-root relative inline-block ${
        activated && mode === 'entrance' ? 'gst-active' : ''
      } ${mode === 'scrub' ? 'gst-scrub' : ''} ${className}`}
      aria-label={text}
    >
      <span key={runKey} aria-hidden="true" className="relative z-10 inline">
        {words.map((word, wIdx) => (
          <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
            {splitGraphemes(word).map((ch, cIdx) => {
              const charDelay = (delay + runningCharIdx * 0.03).toFixed(3);
              runningCharIdx += 1;
              return (
                <span
                  key={`${wIdx}-${cIdx}`}
                  className={
                    mode === 'scrub'
                      ? 'gst-char inline-block'
                      : 'gst-letter inline-block'
                  }
                  style={
                    mode === 'entrance'
                      ? { animationDelay: `${charDelay}s` }
                      : undefined
                  }
                >
                  {ch}
                </span>
              );
            })}
            {wIdx < words.length - 1 && (
              <span className="inline-block">&nbsp;</span>
            )}
          </span>
        ))}
      </span>

      {/* Animated Champagne-Gold Light Sweep */}
      {mode === 'entrance' && activated && (
        <span
          key={`sweep-${runKey}`}
          aria-hidden="true"
          className="gst-sweep pointer-events-none absolute inset-0 z-20"
        />
      )}

      {/* Subtle Golden Dust Particles */}
      {mode === 'entrance' && particles && activated && (
        <span
          key={`dust-${runKey}`}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-2 -inset-y-2 z-30 overflow-visible"
        >
          {dustDots.map((dot) => (
            <span
              key={dot.id}
              className="gst-particle absolute rounded-full"
              style={{
                left: dot.left,
                top: dot.top,
                width: dot.size,
                height: dot.size,
                animationDelay: dot.delay,
                '--gst-dx': dot.dx,
                '--gst-dy': dot.dy,
              }}
            />
          ))}
        </span>
      )}
    </Tag>
  );
}
