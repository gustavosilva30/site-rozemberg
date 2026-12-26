import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  COMPANY_INFO,
  SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategory,
  type ServiceItem,
} from '../data/catalog';
import { computeCardTilt } from '../utils/motion';
import {
  buildServiceWhatsAppUrl,
  filterServicesByCategory,
} from '../utils/rozemberg';
import { Reveal } from './Reveal';

interface ServiceCardProps {
  service: ServiceItem;
  isWide: boolean;
  index: number;
}

function ServiceCard({ service, isWide, index }: ServiceCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const whatsappHref = buildServiceWhatsAppUrl(
    COMPANY_INFO.whatsappDigits,
    service.title
  );

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    const { rotateX, rotateY, spotX, spotY } = computeCardTilt(
      event.clientX - rect.left,
      event.clientY - rect.top,
      rect.width,
      rect.height,
      2.4
    );

    el.style.setProperty('--spot-x', `${spotX}%`);
    el.style.setProperty('--spot-y', `${spotY}%`);
    el.style.setProperty('--spot-opacity', '1');
    el.style.transform = `perspective(950px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(0, -4px, 0)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--spot-opacity', '0');
    el.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        {
          animationDelay: `${index * 65}ms`,
          transition:
            'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), border-color 180ms ease-out, box-shadow 220ms ease-out',
        } as CSSProperties
      }
      className={`spotlight-card animate-card-enter group flex flex-col justify-between rounded-lg border border-[#2E3138] bg-[#1B1D23] p-6 will-change-transform hover:border-[#E01C24]/70 hover:shadow-xl hover:shadow-black/35 ${
        isWide ? 'lg:col-span-2' : ''
      }`}
    >
      {/* Animated top crimson hairline rail */}
      <span
        aria-hidden="true"
        className="card-accent-rail pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] bg-gradient-to-r from-[#E01C24] via-[#F02A32] to-transparent"
      />

      <div>
        <div className="flex items-baseline justify-between gap-4 border-b border-[#2E3138] pb-3 text-xs text-[#9EA4B0]">
          <span className="tabular-nums font-semibold text-[#E01C24] transition-transform duration-200 group-hover:translate-x-1">
            {service.index}.
          </span>
          <span className="transition-colors duration-200 group-hover:text-[#D1D5DB]">
            {service.category}
          </span>
        </div>

        <h3 className="mt-4 font-display text-2xl font-bold text-white transition-colors duration-150 group-hover:text-white sm:text-3xl">
          {service.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-[#D1D5DB]">
          {service.subtitle}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#A8AFBC] sm:text-base">
          {service.description}
        </p>

        <ul className="mt-4 space-y-1.5 text-sm text-[#D1D5DB]">
          {service.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-1 w-2 shrink-0 bg-[#E01C24] transition-transform duration-200 group-hover:scale-x-125"
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 border-t border-[#2E3138] pt-4">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Orçar ${service.title} no WhatsApp`}
          className="inline-flex min-h-10 items-center gap-2 whitespace-nowrap text-sm font-semibold text-white transition-colors duration-150 hover:text-[#F02A32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E01C24]"
        >
          <MessageCircle
            className="h-4 w-4 text-[#E01C24] transition-transform duration-200 group-hover:scale-110"
            aria-hidden="true"
          />
          <span>Orçar no WhatsApp</span>
          <ArrowUpRight
            className="h-4 w-4 text-[#9EA4B0] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F02A32]"
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  );
}

export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('Todos');
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const tabListRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  const visibleServices = filterServicesByCategory(SERVICES, activeCategory);

  useEffect(() => {
    const updateIndicator = () => {
      const container = tabListRef.current;
      const activeBtn = tabRefs.current[activeCategory];
      if (!container || !activeBtn) return;

      const cRect = container.getBoundingClientRect();
      const bRect = activeBtn.getBoundingClientRect();
      setIndicator({
        left: bRect.left - cRect.left,
        width: bRect.width,
        ready: true,
      });
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator, { passive: true });
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeCategory]);

  return (
    <section
      id="servicos"
      className="border-b border-[#2E3138] bg-[#14161A] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal direction="up" className="min-w-0 max-w-xl">
            <p className="text-sm font-medium text-[#E01C24]">Nossos serviços</p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-bold leading-tight text-white">
              Soluções completas de reparo, estética e vidros automotivos.
            </h2>
            <p className="mt-3 text-base text-[#B6BCC8]">
              Do amassado leve à colisão estrutural, executamos cada etapa na própria
              oficina com atendimento a todas as seguradoras.
            </p>
          </Reveal>

          <Reveal direction="up" delayMs={100} className="shrink-0 self-start lg:self-auto">
            <div
              ref={tabListRef}
              role="tablist"
              aria-label="Filtrar serviços por área"
              className="relative flex shrink-0 flex-wrap items-center gap-1 rounded-lg border border-[#2E3138] bg-[#0A0B0D] p-1 lg:flex-nowrap"
            >
              {/* Smoothly sliding active tab highlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-md bg-[#E01C24] shadow-md shadow-[#E01C24]/25 transition-all duration-250 ease-out"
                style={{
                  transform: `translate3d(${indicator.left}px, 0, 0)`,
                  width: `${indicator.width}px`,
                  opacity: indicator.ready ? 1 : 0,
                }}
              />

              {SERVICE_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    ref={(el) => {
                      tabRefs.current[category] = el;
                    }}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`relative z-10 cursor-pointer whitespace-nowrap shrink-0 rounded-md px-3 py-2 text-xs font-semibold transition-colors duration-150 sm:text-sm ${
                      isActive
                        ? 'text-white'
                        : 'text-[#B6BCC8] hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service, index) => {
            const isWide = activeCategory === 'Todos' && Boolean(service.featured);
            return (
              <ServiceCard
                key={`${activeCategory}-${service.id}`}
                service={service}
                isWide={isWide}
                index={index}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
