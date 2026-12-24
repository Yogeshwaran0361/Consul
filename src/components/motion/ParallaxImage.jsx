import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Lightweight GPU-accelerated vertical parallax wrapper for photographs.
 */
export default function ParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  strength = 6,
  loading = 'lazy',
}) {
  const wrapRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const isMobile = window.innerWidth < 768;
    const shift = isMobile ? strength * 0.45 : strength;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { yPercent: -shift },
        {
          yPercent: shift,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, wrap);

    return () => ctx.revert();
  }, [strength]);

  return (
    <div ref={wrapRef} className={`overflow-hidden ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        className={`h-[114%] w-full -mt-[7%] object-cover object-top will-change-transform ${imgClassName}`}
      />
    </div>
  );
}
