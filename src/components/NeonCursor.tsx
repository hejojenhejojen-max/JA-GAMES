import { useEffect, useRef, useState } from 'react';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], .cursor-pointer, summary, select, input, textarea, label[for]';

export function NeonCursor() {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  useEffect(() => {
    // Enable only on fine-pointer desktop devices and respect reduced motion
    const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!supportsFinePointer || prefersReduced) return;

    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let rafId = 0;
    let active = false;
    let rippleSeq = 0;

    const tick = () => {
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) {
        active = true;
        curX = targetX;
        curY = targetY;
        setVisible(true);
      }
      const el = e.target as HTMLElement | null;
      setHovering(Boolean(el?.closest(INTERACTIVE_SELECTOR)));
    };

    const handlePointerLeave = () => {
      active = false;
      setVisible(false);
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const id = ++rippleSeq;
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 450);
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden" aria-hidden="true">
      {/* Smooth trailing neon aura ring */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 rounded-full border transition-[width,height,opacity,border-color,box-shadow,background-color] duration-200 ease-out will-change-transform ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${
          hovering
            ? 'h-11 w-11 border-[#a855f7]/90 bg-[#a855f7]/10 shadow-[0_0_20px_rgba(168,85,247,0.55),0_0_8px_rgba(116,255,0,0.45)]'
            : 'h-7 w-7 border-[#74ff00]/80 bg-[#74ff00]/[0.05] shadow-[0_0_16px_rgba(116,255,0,0.45)]'
        }`}
      />

      {/* Click pulse ripples */}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="animate-neon-ripple fixed rounded-full border-2 border-[#74ff00] shadow-[0_0_18px_rgba(116,255,0,0.7)]"
          style={{ left: r.x, top: r.y, width: 22, height: 22 }}
        />
      ))}
    </div>
  );
}
