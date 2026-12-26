import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from 'react';
import { MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/catalog';
import { applyElasticDrag, computeParallaxOffset } from '../utils/motion';
import { buildPartWhatsAppUrl } from '../utils/rozemberg';
import { Reveal } from './Reveal';

const MAX_DRAG_PX = 76;

export function PartsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const generalPartsUrl = buildPartWhatsAppUrl(COMPANY_INFO.whatsappDigits);

  const [parallaxY, setParallaxY] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const dragOriginXRef = useRef(0);
  const draggingRef = useRef(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return;
    }

    let rafId: number | null = null;

    const updateParallax = () => {
      rafId = null;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const offset = computeParallaxOffset(
        rect.top,
        rect.height,
        window.innerHeight,
        18
      );
      setParallaxY(offset);
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    setIsDragging(true);
    dragOriginXRef.current = event.clientX - dragX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMoveDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const rawDelta = event.clientX - dragOriginXRef.current;
    setDragX(applyElasticDrag(rawDelta, MAX_DRAG_PX, 0.28));
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    setDragX(0);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: Math.round(((event.clientX - rect.left) / rect.width) * 1000) / 10,
      y: Math.round(((event.clientY - rect.top) / rect.height) * 1000) / 10,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <section
      ref={sectionRef}
      id="pecas"
      aria-label="Venda e instalação de peças"
      className="relative overflow-hidden border-b border-[#2E3138] bg-[#0A0B0D]"
    >
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMoveDrag}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDoubleClick={() => setDragX(0)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        data-testid="parts-strip-stage"
        className={`group relative w-full overflow-hidden bg-[#000000] select-none touch-pan-y ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <div
          style={{
            transform: `translate3d(${dragX}px, ${parallaxY}px, 0) scale(1.06)`,
            transition: isDragging
              ? 'none'
              : 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="relative w-full will-change-transform"
        >
          <img
            src={COMPANY_INFO.partsStripBanner}
            alt="Rozemberg Automotivos — Funilaria, Pintura e Peças: Qualidade em cada detalhe, confiança em todas as etapas e seu veículo sempre valorizado"
            referrerPolicy="no-referrer"
            draggable={false}
            className="block h-auto w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.015]"
          />
        </div>

        {/* Cursor-following subtle sheen across the panoramic strip */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(460px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255, 255, 255, 0.10), rgba(224, 28, 36, 0.06) 40%, transparent 72%)`,
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="animate-hero-light-sweep absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
      </div>

      <div className="border-t border-[#1F2228] bg-[#0F1115]">
        <Reveal
          direction="up"
          className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-5 sm:flex-row sm:px-6 lg:px-8"
        >
          <p className="text-center text-sm text-[#C4C9D4] sm:text-left sm:text-base">
            <span className="font-semibold text-white">
              Venda e instalação de peças automotivas
            </span>
            <span aria-hidden="true" className="mx-2 text-[#E01C24]">
              ·
            </span>
            <span>Consulte disponibilidade direto com a oficina.</span>
          </p>

          <a
            href={generalPartsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sheen inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-[#E01C24] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:scale-[1.02] hover:bg-[#F02A32] active:scale-[0.98] active:bg-[#B8151B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E01C24]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Consultar peças no WhatsApp</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
