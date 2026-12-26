import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/catalog';
import { buildGeneralWhatsAppUrl } from '../utils/rozemberg';
import { Reveal } from './Reveal';

export function LocationSection() {
  const [addressCopied, setAddressCopied] = useState(false);

  const whatsappUrl = buildGeneralWhatsAppUrl(COMPANY_INFO.whatsappDigits);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.fullAddress);
      setAddressCopied(true);
      setTimeout(() => setAddressCopied(false), 2500);
    } catch {
      setAddressCopied(false);
    }
  };

  return (
    <section
      id="localizacao"
      className="bg-[#14161A] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal
            direction="left"
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="text-sm font-medium text-[#E01C24]">
                Localização e contato
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-bold leading-tight text-white">
                Venha nos visitar ou chame direto no WhatsApp.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#B6BCC8]">
                Atendimento direto com a equipe da {COMPANY_INFO.name} em Amambai.{' '}
                <span className="font-semibold text-white">
                  {COMPANY_INFO.insuranceNote}.
                </span>
              </p>

              <div className="mt-8 space-y-6 border-t border-[#2E3138] pt-6">
                <div>
                  <p className="text-xs font-medium text-[#9EA4B0]">Endereço</p>
                  <p className="mt-1 text-base font-semibold text-white">
                    {COMPANY_INFO.addressLine1}
                  </p>
                  <p className="text-sm text-[#B6BCC8]">
                    {COMPANY_INFO.addressLine2} · {COMPANY_INFO.city}
                  </p>
                  <p className="tabular-nums text-xs text-[#9EA4B0]">
                    CEP {COMPANY_INFO.cep}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-3">
                    <a
                      href={COMPANY_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-md border border-[#3A3E47] bg-[#0A0B0D] px-3.5 py-2 text-xs font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:border-[#E01C24] active:translate-y-0"
                    >
                      <MapPin
                        className="h-3.5 w-3.5 text-[#E01C24] transition-transform duration-150 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <span>Traçar rota</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="group inline-flex min-h-10 cursor-pointer items-center gap-2 whitespace-nowrap rounded-md border border-[#3A3E47] bg-[#0A0B0D] px-3.5 py-2 text-xs font-semibold text-[#F4F5F7] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#E01C24] active:translate-y-0"
                    >
                      {addressCopied ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 text-[#E01C24]"
                            aria-hidden="true"
                          />
                          <span>Endereço copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy
                            className="h-3.5 w-3.5 text-[#9EA4B0] transition-colors group-hover:text-white"
                            aria-hidden="true"
                          />
                          <span>Copiar endereço</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="grid gap-4 border-t border-[#2E3138] pt-6 sm:grid-cols-2 lg:grid-cols-1">
                  <div>
                    <p className="text-xs font-medium text-[#9EA4B0]">WhatsApp</p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-1 inline-flex items-center gap-2 tabular-nums text-lg font-semibold text-white transition-all duration-150 hover:translate-x-0.5 hover:text-[#E01C24]"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-[#E01C24] transition-transform duration-150 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <span>{COMPANY_INFO.whatsappDisplay}</span>
                    </a>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-[#9EA4B0]">
                      Telefone fixo
                    </p>
                    <a
                      href={`tel:${COMPANY_INFO.phoneDigits}`}
                      className="group mt-1 inline-flex items-center gap-2 tabular-nums text-lg font-semibold text-white transition-all duration-150 hover:translate-x-0.5 hover:text-[#E01C24]"
                    >
                      <Phone
                        className="h-4 w-4 text-[#9EA4B0] transition-colors duration-150 group-hover:text-[#E01C24]"
                        aria-hidden="true"
                      />
                      <span>{COMPANY_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-stretch gap-3 border-t border-[#2E3138] pt-6 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-[#E01C24] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:scale-[1.02] hover:bg-[#F02A32] active:scale-[0.98] active:bg-[#B8151B] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Orçamento no WhatsApp</span>
              </a>
              <a
                href={COMPANY_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-md border border-[#3A3E47] bg-[#0A0B0D] px-4 py-3 text-sm font-semibold text-[#F4F5F7] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#E01C24] active:translate-y-0 sm:w-auto"
              >
                <span>{COMPANY_INFO.instagramHandle}</span>
                <ExternalLink
                  className="h-4 w-4 shrink-0 text-[#E01C24] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>

          <Reveal direction="right" delayMs={100} className="flex flex-col lg:col-span-7">
            <div className="flex h-full min-h-[360px] flex-col overflow-hidden rounded-lg border border-[#2E3138] bg-[#0A0B0D] transition-all duration-300 hover:border-[#E01C24]/50 hover:shadow-xl hover:shadow-black/35">
              <div className="relative flex-1 bg-[#1B1D23]">
                <iframe
                  title="Mapa com a localização da Rozemberg Automotivos em Amambai - MS"
                  src={COMPANY_INFO.osmEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[340px] w-full border-0 grayscale-[20%] contrast-[1.06]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#2E3138] bg-[#0F1115] px-4 py-3 text-xs text-[#C4C9D4] sm:text-sm">
                <span className="font-medium text-white">
                  {COMPANY_INFO.addressLine1} · {COMPANY_INFO.city}
                </span>
                <a
                  href={COMPANY_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 font-semibold text-[#E01C24] transition-colors hover:text-[#F02A32]"
                >
                  <span>Abrir mapa completo</span>
                  <ExternalLink
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
