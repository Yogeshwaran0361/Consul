import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [label, setLabel] = useState('');
  const [hoverInteractive, setHoverInteractive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    let rafId = null;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      const viewEl = e.target.closest?.('[data-cursor-label]');
      if (viewEl) {
        setLabel(viewEl.getAttribute('data-cursor-label') || 'VIEW');
        setHoverInteractive(false);
        return;
      }

      setLabel('');
      const interactive = e.target.closest?.('a, button, input, select, textarea');
      setHoverInteractive(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;
      setPos({ x: currentX, y: currentY });
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      className="custom-cursor-root fixed top-0 left-0 z-[90] pointer-events-none hidden lg:block transition-opacity duration-300"
      style={{
        opacity: visible ? 1 : 0,
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
      }}
      aria-hidden="true"
    >
      {label ? (
        <div className="flex items-center justify-center rounded-full bg-[#D9A441] text-[#080A0D] px-4 py-2 text-[10px] font-bold tracking-[0.22em] uppercase shadow-[0_8px_30px_rgba(217,164,65,0.45)] transition-transform duration-200 scale-100">
          {label}
        </div>
      ) : (
        <div
          className={`rounded-full border transition-all duration-200 ${
            hoverInteractive
              ? 'w-10 h-10 border-[#D9A441] bg-[#D9A441]/10'
              : 'w-6 h-6 border-[#F5F3EE]/35 bg-transparent'
          }`}
        />
      )}
    </div>
  );
}
