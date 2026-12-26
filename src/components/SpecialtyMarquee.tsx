import { useEffect, useRef, useState, type PointerEvent } from 'react';

const MARQUEE_ITEMS = [
  'Funilaria e Pintura',
  'Martelinho de Ouro',
  'Polimento e Cristalização',
  'Espelhamento e Vitrificação',
  'Venda e Instalação de Peças',
  'Para-brisas e Faróis',
  'Atendemos todas as seguradoras',
  'Amambai - MS',
];

const AUTO_SPEED_PX_PER_SEC = 42;

export function SpecialtyMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const firstGroupRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const loopWidthRef = useRef(0);
  const isPausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const velocityRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);

  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const group = firstGroupRef.current;
    const track = trackRef.current;
    if (!group || !track) {
      return;
    }

    const measure = () => {
      loopWidthRef.current = group.getBoundingClientRect().width;
    };
    measure();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return;
    }

    window.addEventListener('resize', measure, { passive: true });

    let rafId = 0;
    let prevTime = performance.now();

    const wrap = (val: number, width: number) => {
      if (width <= 0) return val;
      let next = val % width;
      if (next > 0) next -= width;
      return next;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;
      const width = loopWidthRef.current;

      if (!isDraggingRef.current && width > 0) {
        if (Math.abs(velocityRef.current) > 8) {
          offsetRef.current = wrap(offsetRef.current + velocityRef.current * dt, width);
          velocityRef.current *= Math.pow(0.08, dt);
        } else if (!isPausedRef.current) {
          offsetRef.current = wrap(offsetRef.current - AUTO_SPEED_PX_PER_SEC * dt, width);
        }
        track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', measure);
    };
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    setIsDragging(true);
    dragStartXRef.current = event.clientX;
    dragStartOffsetRef.current = offsetRef.current;
    lastXRef.current = event.clientX;
    lastTimeRef.current = performance.now();
    velocityRef.current = 0;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !trackRef.current) {
      return;
    }
    const width = loopWidthRef.current;
    const dx = event.clientX - dragStartXRef.current;
    let next = dragStartOffsetRef.current + dx;
    if (width > 0) {
      next = next % width;
      if (next > 0) next -= width;
    }
    offsetRef.current = next;
    trackRef.current.style.transform = `translate3d(${next}px, 0, 0)`;

    const now = performance.now();
    const dt = Math.max((now - lastTimeRef.current) / 1000, 0.008);
    velocityRef.current = (event.clientX - lastXRef.current) / dt;
    lastXRef.current = event.clientX;
    lastTimeRef.current = now;
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) {
      return;
    }
    isDraggingRef.current = false;
    setIsDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <section
      aria-label="Especialidades da Rozemberg Automotivos"
      className="relative overflow-hidden border-b border-[#2E3138] bg-[#0D0F13] select-none"
      onMouseEnter={() => {
        isPausedRef.current = true;
      }}
      onMouseLeave={() => {
        isPausedRef.current = false;
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0D0F13] to-transparent sm:w-24"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0D0F13] to-transparent sm:w-24"
      />

      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`flex touch-pan-y overflow-hidden py-4 ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <div
          ref={trackRef}
          className="flex shrink-0 items-center will-change-transform"
        >
          <div ref={firstGroupRef} className="flex shrink-0 items-center">
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`a-${item}`}
                className="flex shrink-0 items-center whitespace-nowrap font-display text-lg font-bold tracking-wide text-[#D7DCE4] transition-colors duration-150 hover:text-white sm:text-xl"
              >
                <span>{item}</span>
                <span
                  aria-hidden="true"
                  className="mx-6 inline-block h-1.5 w-1.5 rotate-45 bg-[#E01C24]"
                />
              </span>
            ))}
          </div>

          <div aria-hidden="true" className="flex shrink-0 items-center">
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`b-${item}`}
                className="flex shrink-0 items-center whitespace-nowrap font-display text-lg font-bold tracking-wide text-[#D7DCE4] transition-colors duration-150 hover:text-white sm:text-xl"
              >
                <span>{item}</span>
                <span
                  aria-hidden="true"
                  className="mx-6 inline-block h-1.5 w-1.5 rotate-45 bg-[#E01C24]"
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
