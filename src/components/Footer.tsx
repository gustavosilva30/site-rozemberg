import { COMPANY_INFO } from '../data/catalog';
import { buildGeneralWhatsAppUrl } from '../utils/rozemberg';

const FOOTER_LINKS = [
  { href: '#servicos', label: 'Serviços', external: false },
  { href: '#pecas', label: 'Peças', external: false },
  { href: '#localizacao', label: 'Localização', external: false },
];

export function Footer() {
  const whatsappUrl = buildGeneralWhatsAppUrl(COMPANY_INFO.whatsappDigits);

  return (
    <footer className="border-t border-[#2E3138] bg-[#0A0B0D] py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="flex flex-col gap-2">
            <a
              href="#inicio"
              aria-label="Voltar ao início"
              className="self-start transition-transform duration-150 hover:scale-[1.03]"
            >
              <img
                src={COMPANY_INFO.logoHd}
                alt="Rozemberg Automotivos"
                referrerPolicy="no-referrer"
                className="h-10 w-auto object-contain"
              />
            </a>
            <p className="text-sm text-[#9EA4B0]">
              {COMPANY_INFO.addressLine1} · {COMPANY_INFO.addressLine2} ·{' '}
              {COMPANY_INFO.city}
            </p>
          </div>

          <nav
            aria-label="Links do rodapé"
            className="flex flex-wrap items-center gap-6 text-sm text-[#C4C9D4]"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-0.5 transition-colors duration-150 hover:text-white"
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#E01C24] transition-transform duration-200 group-hover:scale-x-100"
                />
              </a>
            ))}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative py-0.5 transition-colors duration-150 hover:text-[#E01C24]"
            >
              WhatsApp
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#E01C24] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
            <a
              href={COMPANY_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative py-0.5 transition-colors duration-150 hover:text-[#E01C24]"
            >
              Instagram
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#E01C24] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-[#1D2026] pt-6 text-xs text-[#9EA4B0] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. Todos os direitos
            reservados.
          </p>
          <p className="tabular-nums">
            WhatsApp {COMPANY_INFO.whatsappDisplay} · Fixo{' '}
            {COMPANY_INFO.phoneDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
