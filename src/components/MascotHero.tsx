import { useRef, useState } from 'react';

const MASCOT_IDLE_SRC = '/assets/aistudio/Mascote_Gamer_JA_Neon_d79cbfec.png';
const MASCOT_PLAYING_SRC = '/assets/aistudio/mascote_jogando_controle.png';

interface MascotHeroProps {
  className?: string;
}

export function MascotHero({ className = '' }: MascotHeroProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 0, ty: 0, gx: 50, gy: 55 });
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const nx = px * 2 - 1;
    const ny = py * 2 - 1;

    setTilt({
      rx: -ny * 7,
      ry: nx * 10,
      tx: nx * 10,
      ty: ny * 5,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'touch') {
      setIsPlaying(true);
    }
  };

  const handlePointerLeave = () => {
    setIsPlaying(false);
    setTilt({ rx: 0, ry: 0, tx: 0, ty: 0, gx: 50, gy: 55 });
  };

  const handleClick = () => {
    // Allows mobile/touch users to toggle the playing pose cleanly
    setIsPlaying((prev) => !prev);
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      className={`relative mx-auto flex w-full max-w-[420px] cursor-pointer select-none items-end justify-center ${className}`}
      style={{ perspective: '1000px' }}
      aria-label="Mascote JA Games"
    >
      {/* Dynamic neon ambient aura behind mascot (no box/frame) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[6%] bottom-[6%] top-[10%] rounded-full blur-[70px] transition-opacity duration-300"
        style={{
          background: isPlaying
            ? `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(116,255,0,0.42) 0%, rgba(29,161,255,0.34) 42%, rgba(168,85,247,0.28) 72%, transparent 100%)`
            : 'radial-gradient(circle at 50% 52%, rgba(116,255,0,0.26) 0%, rgba(168,85,247,0.2) 48%, rgba(29,161,255,0.12) 72%, transparent 100%)',
          opacity: isPlaying ? 1 : 0.78,
        }}
      />

      {/* Interactive 3D-tilted mascot wrapper */}
      <div
        className="relative aspect-[5/6] w-full origin-bottom will-change-transform"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translate3d(${tilt.tx}px, ${Math.min(tilt.ty, 6)}px, 0)`,
          transition: isPlaying
            ? 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 480ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Motion layer: gentle breathing when idle, lively gaming motion when hovering */}
        <div
          className={`relative h-full w-full origin-bottom ${
            isPlaying ? 'animate-mascot-gaming' : 'animate-mascot-breathe'
          }`}
        >
          {/* Idle pose: thumbs up + controller in one hand */}
          <img
            src={MASCOT_IDLE_SRC}
            alt="Mascote JA Games fazendo sinal de positivo com controle"
            draggable={false}
            referrerPolicy="no-referrer"
            className={`pointer-events-none absolute inset-0 h-full w-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)] transition-all duration-300 ease-out ${
              isPlaying ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
            }`}
          />

          {/* Playing pose: both hands actively holding & playing the controller */}
          <img
            src={MASCOT_PLAYING_SRC}
            alt="Mascote JA Games jogando com as duas mãos no controle"
            draggable={false}
            referrerPolicy="no-referrer"
            className={`pointer-events-none absolute inset-0 h-full w-full object-contain object-bottom drop-shadow-[0_22px_42px_rgba(29,161,255,0.28)] transition-all duration-300 ease-out ${
              isPlaying ? 'scale-[1.03] opacity-100' : 'scale-95 opacity-0'
            }`}
          />
        </div>
      </div>
    </div>
  );
}
