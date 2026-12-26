import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/catalog';
import { buildGeneralWhatsAppUrl } from '../utils/rozemberg';

const NAV_LINKS = [
  { href: '#inicio', id: 'inicio', label: 'Início' },
  { href: '#servicos', id: 'servicos', label: 'Serviços' },
  { href: '#pecas', id: 'pecas', label: 'Peças' },
  { href: '#localizacao', id: 'localizacao', label: 'Localização' },
];

interface HeaderProps {
  progress?: number;
  isScrolled?: boolean;
  activeSection?: string;
}

export function Header({
  progress = 0,
  isScrolled = false,
  activeSection = '',
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const whatsappUrl = buildGeneralWhatsAppUrl(COMPANY_INFO.whatsappDigits);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 h-14 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-200 sm:h-16 ${
        isScrolled
          ? 'border-[#3A3E47] bg-[#0A0B0D]/98 shadow-lg shadow-black/40'
          : 'border-[#2E3138] bg-[#0A0B0D]/92'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-8 lg:px-14 xl:px-16">
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 md:flex lg:gap-9"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              activeSection === link.id ||
              (link.id === 'inicio' && activeSection === '');
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive && activeSection !== '' ? 'true' : undefined}
                className={`group relative whitespace-nowrap shrink-0 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E01C24] ${
                  isActive ? 'text-white' : 'text-[#C9CFD9] hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-[#E01C24] transition-transform duration-200 ease-out ${
                    isActive
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex w-full items-center justify-between gap-3 md:w-auto md:justify-end">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sheen inline-flex min-h-10 items-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-[#E01C24] px-4 py-2 text-sm font-semibold text-white transition-all duration-150 hover:scale-[1.02] hover:bg-[#F02A32] active:scale-[0.98] active:bg-[#B8151B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E01C24]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[#2E3138] bg-[#14161A] text-[#F4F5F7] transition-all duration-150 hover:border-[#E01C24] active:scale-95 md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Live scroll progress rail pinned along the bottom edge */}
      <div
        aria-hidden="true"
        data-testid="scroll-progress-bar"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#E01C24] will-change-transform"
        style={{ transform: `scaleX(${Math.min(Math.max(progress, 0), 1)})` }}
      />

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navegação móvel"
          className="animate-hero-fade-up border-b border-[#2E3138] bg-[#14161A] px-4 pb-5 pt-3 shadow-xl shadow-black/50 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#2E3138]">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`flex min-h-11 items-center justify-between text-base font-medium transition-colors ${
                    isActive
                      ? 'text-[#F02A32]'
                      : 'text-[#F4F5F7] hover:text-[#E01C24]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#E01C24]"
                    />
                  )}
                </a>
              );
            })}
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleLinkClick}
            className="btn-sheen mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-[#E01C24] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#F02A32]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Orçamento no WhatsApp</span>
          </a>
        </nav>
      )}
    </header>
  );
}
