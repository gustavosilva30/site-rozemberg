import { useState, type MouseEvent } from 'react';
import { ArrowDownRight, CarFront, MapPin, MessageCircle, Settings } from 'lucide-react';
import { COMPANY_INFO, HIGHLIGHTS_STRIP } from '../data/catalog';
import { buildGeneralWhatsAppUrl } from '../utils/rozemberg';
import { Reveal } from './Reveal';

function SprayGunIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M17 11h11l-2 10h-7l-2-10Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 11h14"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M14 24h16l3-2v6l-3-2h-7l-4 13h-4.5l3-11H14v-4Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M23 26.5c1.5 2 1.2 4.2-0.5 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="37" cy="25" r="1.4" fill="#E01C24" />
      <circle cx="41" cy="22" r="1.3" fill="#E01C24" />
      <circle cx="41.5" cy="25" r="1.4" fill="#E01C24" />
      <circle cx="41" cy="28.2" r="1.3" fill="#E01C24" />
      <circle cx="45" cy="20" r="1.1" fill="#E01C24" />
      <circle cx="45.5" cy="25" r="1.2" fill="#E01C24" />
      <circle cx="45" cy="30" r="1.1" fill="#E01C24" />
    </svg>
  );
}

const HERO_PILLARS = [
  {
    id: 'funilaria',
    labelTop: 'Funilaria',
    labelBottom: 'Especializada',
    delay: '640ms',
    icon: 'car' as const,
  },
  {
    id: 'pintura',
    labelTop: 'Pintura de',
    labelBottom: 'Qualidade',
    delay: '760ms',
    icon: 'spray' as const,
  },
  {
    id: 'pecas',
    labelTop: 'Peças',
    labelBottom: 'Automotivas',
    delay: '880ms',
    icon: 'gear' as const,
  },
];

export function Hero() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const [imageError, setImageError] = useState(false);

  const whatsappUrl = buildGeneralWhatsAppUrl(COMPANY_INFO.whatsappDigits);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const normX = (event.clientX - rect.left) / rect.width;
    const normY = (event.clientY - rect.top) / rect.height;
    setParallax({
      x: Math.round((normX - 0.5) * -14 * 10) / 10,
      y: Math.round((normY - 0.5) * -8 * 10) / 10,
    });
    setSpotlight({
      x: Math.round(normX * 1000) / 10,
      y: Math.round(normY * 1000) / 10,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-[#2E3138] bg-[#0A0B0D]"
    >
      {/* Balanced full-bleed stage: side-by-side starting at md (768px) so tablet/preview pane stays balanced */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full overflow-hidden bg-[#0A0B0D]"
      >
        {/* Left diagonal crimson speed stripes */}
        <svg
          aria-hidden="true"
          viewBox="0 0 260 400"
          className="animate-hero-stripe-in pointer-events-none absolute top-0 left-0 z-10 h-32 w-auto opacity-95 sm:h-44 md:h-52 lg:h-64 xl:h-80"
          style={{ animationDelay: '40ms' }}
        >
          <polygon points="0,0 102,0 0,128" fill="#E01C24" />
          <polygon points="116,0 132,0 0,164 0,144" fill="#E01C24" opacity="0.88" />
        </svg>

        {/* Pointer-following specular paint-booth sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(540px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255, 255, 255, 0.08), rgba(224, 28, 36, 0.06) 36%, transparent 72%)`,
          }}
        />

        {/* Periodic diagonal light sweep */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
        >
          <div className="animate-hero-light-sweep absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent" />
        </div>

        {/* Two-column balanced grid on md+ (768px+), stacked photo-top / centered-brand on mobile */}
        <div className="relative z-10 mx-auto grid w-full max-w-[1600px] items-center md:min-h-[430px] md:grid-cols-12 md:h-[clamp(430px,calc(100svh-8.5rem),640px)]">
          {/* Brand & Headline Column (left on md+, below photo & centered on mobile) */}
          <div className="order-2 flex flex-col items-center px-5 pb-7 pt-5 text-center sm:px-8 md:order-1 md:col-span-5 md:items-start md:py-5 md:pl-10 md:pr-2 md:text-left lg:col-span-5 lg:pl-14 xl:pl-16">
            {/* Official HD Logo animating in */}
            <div
              className="animate-hero-logo-enter mb-2.5 md:mb-3"
              style={{ animationDelay: '100ms' }}
            >
              <img
                src={COMPANY_INFO.logoHd}
                alt="Rozemberg Automotivos"
                referrerPolicy="no-referrer"
                className="h-14 w-auto object-contain drop-shadow-[0_6px_22px_rgba(0,0,0,0.65)] sm:h-16 md:h-16 lg:h-[84px] xl:h-24"
              />
            </div>

            {/* Staggered Display Headline */}
            <h1 className="font-display font-bold italic leading-[0.94] tracking-tight text-white">
              <span
                className="animate-hero-slide-right block text-[clamp(2.2rem,4.6vw,4.3rem)] drop-shadow-[0_4px_14px_rgba(0,0,0,0.55)]"
                style={{ animationDelay: '220ms' }}
              >
                Funilaria, Pintura
              </span>
              <span
                className="animate-hero-slide-right mt-0.5 block text-[clamp(2.2rem,4.6vw,4.3rem)] text-[#E01C24] drop-shadow-[0_4px_14px_rgba(0,0,0,0.55)]"
                style={{ animationDelay: '340ms' }}
              >
                e Peças
              </span>
            </h1>

            {/* Subtitle */}
            <p
              className="animate-hero-pop-up mt-2.5 text-base italic leading-snug text-[#F1F3F7] sm:text-lg lg:text-[1.28rem] xl:text-[1.38rem]"
              style={{ animationDelay: '460ms' }}
            >
              Seu veículo em boas mãos,
              <br />
              com <strong className="font-bold text-white">qualidade</strong> e{' '}
              <strong className="font-bold text-white">confiança!</strong>
            </p>

            {/* Animated crimson brushstroke underline */}
            <svg
              aria-hidden="true"
              viewBox="0 0 360 18"
              className="mt-1.5 h-3 w-56 sm:w-64 lg:h-3.5 lg:w-72 xl:w-[340px]"
            >
              <path
                d="M4 13 C 95 4, 230 3, 354 11"
                stroke="#E01C24"
                strokeWidth="4.2"
                strokeLinecap="round"
                fill="none"
                className="animate-hero-brush-draw"
                style={{ animationDelay: '540ms' }}
              />
            </svg>

            {/* 3 Animated Specialty Pillars */}
            <div className="mt-3.5 grid w-full max-w-sm grid-cols-3 divide-x divide-white/25 md:mt-4 lg:max-w-md">
              {HERO_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="animate-hero-pop-up group flex flex-col items-center px-2 text-center md:first:pl-0 md:last:pr-0"
                  style={{ animationDelay: pillar.delay }}
                >
                  <div className="text-white transition-transform duration-200 ease-out group-hover:-translate-y-1 group-hover:scale-110 group-hover:text-[#F02A32]">
                    {pillar.icon === 'car' && (
                      <CarFront className="h-7 w-7 lg:h-8 lg:w-8" strokeWidth={1.7} aria-hidden="true" />
                    )}
                    {pillar.icon === 'spray' && (
                      <SprayGunIcon className="h-7 w-7 lg:h-8 lg:w-8" />
                    )}
                    {pillar.icon === 'gear' && (
                      <Settings className="h-7 w-7 lg:h-8 lg:w-8" strokeWidth={1.7} aria-hidden="true" />
                    )}
                  </div>
                  <span className="mt-1.5 text-[11px] font-semibold leading-tight text-[#F1F3F7] lg:text-xs">
                    {pillar.labelTop}
                    <br />
                    {pillar.labelBottom}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom Location Signature */}
            <div
              className="animate-hero-pop-up mt-4 w-full max-w-sm lg:mt-5 lg:max-w-md"
              style={{ animationDelay: '980ms' }}
            >
              <div className="flex items-center justify-center gap-2 md:justify-start">
                <MapPin className="h-4 w-4 shrink-0 fill-[#E01C24] text-[#0A0B0D] lg:h-5 lg:w-5" aria-hidden="true" />
                <span className="whitespace-nowrap text-sm font-bold text-white sm:text-base lg:text-lg">
                  {COMPANY_INFO.city}
                </span>
                <span
                  aria-hidden="true"
                  className="animate-hero-line-grow hidden h-[2px] max-w-[160px] flex-1 bg-gradient-to-r from-[#E01C24] to-transparent md:block"
                  style={{ animationDelay: '1080ms' }}
                />
              </div>
              <p className="mt-1 text-xs italic text-[#C9CFD9] sm:text-sm">
                Tradição, qualidade e atendimento de confiança.
              </p>
            </div>
          </div>

          {/* Right Photo Plate Column — ALWAYS bright & visible, never hidden or dimmed! */}
          {!imageError && (
            <div className="animate-hero-plate-enter order-1 relative w-full overflow-hidden md:order-2 md:col-span-7 md:h-full">
              <div
                className="relative h-full w-full transition-transform duration-300 ease-out will-change-transform"
                style={{
                  transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.03)`,
                }}
              >
                <img
                  src={COMPANY_INFO.heroPlateRight}
                  alt="Pintor aplicando verniz vermelho automotivo ao lado de disco de freio, pastilhas, alternador, bateria e farol"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="animate-hero-ken-burns hero-plate-mask block h-auto w-full object-cover object-center md:h-full md:w-full md:object-contain md:object-right-bottom"
                />

                {/* Soft bottom edge blend on mobile where photo stacks above text */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0A0B0D] to-transparent md:h-8"
                />

                {/* Subtle pulsing red paint-booth mist right at the spray gun cone */}
                <div
                  aria-hidden="true"
                  className="animate-spray-mist pointer-events-none absolute right-[24%] top-[28%] h-28 w-36 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(224,28,36,0.32),transparent_72%)] blur-2xl md:h-36 md:w-44"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Crisp animated crimson accent line above action bar */}
      <div
        aria-hidden="true"
        className="animate-accent-line relative h-0.5 w-full bg-gradient-to-r from-transparent via-[#E01C24] to-transparent"
      />

      {/* Hero action strip positioned directly inside the first fold */}
      <div className="animate-hero-fade-up relative border-t border-[#1F2228] bg-[#0F1115]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-4 py-3.5 sm:flex-row sm:px-8 lg:px-14 xl:px-16">
          <p className="text-center text-sm text-[#C4C9D4] sm:text-left lg:whitespace-nowrap">
            <span className="font-semibold text-white">
              {COMPANY_INFO.addressLine1}
            </span>
            <span aria-hidden="true" className="mx-2 text-[#E01C24]">
              ·
            </span>
            <span>{COMPANY_INFO.city}</span>
            <span aria-hidden="true" className="mx-2 hidden text-[#E01C24] lg:inline">
              ·
            </span>
            <span className="hidden lg:inline">{COMPANY_INFO.insuranceNote}</span>
          </p>

          <div className="flex w-full flex-col items-stretch gap-2.5 sm:w-auto sm:flex-row sm:items-center sm:justify-end sm:gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-[#E01C24] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:scale-[1.02] hover:bg-[#F02A32] active:scale-[0.98] active:bg-[#B8151B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E01C24] sm:w-auto sm:px-6"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Orçamento no WhatsApp</span>
            </a>

            <a
              href="#pecas"
              className="group inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-md border border-[#3A3E47] bg-[#16181D] px-5 py-2.5 text-sm font-semibold text-[#F4F5F7] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#E01C24] hover:text-white active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E01C24] sm:w-auto"
            >
              <span>Consultar peças</span>
              <ArrowDownRight
                className="h-4 w-4 shrink-0 text-[#E01C24] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>

      {/* 4-column Highlights Strip */}
      <div className="border-t border-[#23262E] bg-[#111216]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-[#23262E] px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-8 lg:grid-cols-4 lg:divide-x lg:px-14 xl:px-16">
          {HIGHLIGHTS_STRIP.map((item, idx) => (
            <Reveal
              key={item.label}
              direction="up"
              delayMs={idx * 75}
              className="group relative overflow-hidden px-1 py-4 transition-colors duration-200 hover:bg-[#17191F] sm:px-4 sm:py-5 lg:px-6"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-center scale-x-0 bg-[#E01C24] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
              <p className="font-display text-xl font-bold tracking-tight text-white transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
                {item.label}
              </p>
              <p className="mt-0.5 text-sm text-[#9EA4B0] transition-colors duration-200 group-hover:text-[#D1D5DB]">
                {item.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
