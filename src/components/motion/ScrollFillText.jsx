import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Bidirectional scroll-scrubbed editorial statement.
 * Smoothly shifts words muted grey -> warm ivory/champagne scrolling down,
 * and reverses identically back to muted grey when scrolling up.
 */
export default function ScrollFillText({
  text,
  className = '',
  as: Tag = 'p',
  highlightWords = [],
}) {
  const ref = useRef(null);
  const words = text.split(' ');
  const highlightSet = new Set(
    highlightWords.map((w) => w.toLowerCase().replace(/[^a-z0-9]/g, ''))
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const spans = Array.from(el.querySelectorAll('.sft-word'));
      const normalSpans = spans.filter((s) => !s.dataset.gold);
      const goldSpans = spans.filter((s) => s.dataset.gold);

      gsap.set(normalSpans, { opacity: 0.24, color: '#A5A5A5' });
      gsap.set(goldSpans, { opacity: 0.3, color: '#A5A5A5' });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          end: 'bottom 52%',
          scrub: 0.35,
          invalidateOnRefresh: true,
        },
      });

      tl.to(
        spans,
        {
          opacity: 1,
          color: (i, target) => (target.dataset.gold ? '#FFE4A1' : '#F5F3EE'),
          stagger: 0.06,
          duration: 0.5,
          ease: 'none',
        },
        0
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, idx) => {
        const clean = word.toLowerCase().replace(/[^a-z0-9]/g, '');
        const isGold = highlightSet.has(clean);
        return (
          <span
            key={`${word}-${idx}`}
            data-gold={isGold ? '1' : undefined}
            className="sft-word inline-block mr-[0.28em] will-change-[opacity,color]"
          >
            {word}
          </span>
        );
      })}
    </Tag>
  );
}
