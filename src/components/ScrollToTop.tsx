import { ArrowUp } from 'lucide-react';

interface ScrollToTopProps {
  progress: number;
  visible: boolean;
}

const RING_RADIUS = 19;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function ScrollToTop({ progress, visible }: ScrollToTopProps) {
  const strokeOffset = RING_CIRCUMFERENCE * (1 - Math.min(Math.max(progress, 0), 1));

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Voltar ao topo da página"
      className={`fixed bottom-5 right-5 z-30 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[#111318]/95 text-white shadow-lg shadow-black/45 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:text-[#F02A32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E01C24] sm:bottom-6 sm:right-6 ${
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 44 44"
        className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
      >
        <circle
          cx="22"
          cy="22"
          r={RING_RADIUS}
          fill="none"
          stroke="#2E3138"
          strokeWidth="2.2"
        />
        <circle
          cx="22"
          cy="22"
          r={RING_RADIUS}
          fill="none"
          stroke="#E01C24"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={strokeOffset}
        />
      </svg>
      <ArrowUp className="relative h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5" aria-hidden="true" />
    </button>
  );
}
