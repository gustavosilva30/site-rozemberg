import type { PartCategory, PartItem, ServiceCategory, ServiceItem } from '../data/catalog';

export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function filterServicesByCategory(
  services: ServiceItem[],
  category: ServiceCategory
): ServiceItem[] {
  if (category === 'Todos') {
    return services;
  }
  return services.filter((item) => item.category === category);
}

export function filterParts(
  parts: PartItem[],
  category: PartCategory,
  query: string
): PartItem[] {
  const normalizedQuery = normalizeText(query).replace(/-/g, '');
  return parts.filter((part) => {
    const matchesCategory = category === 'Todas' || part.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const haystack = normalizeText(
      `${part.name} ${part.code} ${part.category} ${part.application} ${part.summary}`
    ).replace(/-/g, '');
    return haystack.includes(normalizedQuery);
  });
}

export function buildGeneralWhatsAppUrl(whatsappDigits: string): string {
  const message =
    'Olá, Rozemberg Automotivos! Vim pelo site e gostaria de fazer um orçamento.';
  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function buildServiceWhatsAppUrl(
  whatsappDigits: string,
  serviceTitle: string
): string {
  const message = `Olá, Rozemberg Automotivos! Vim pelo site e gostaria de solicitar um orçamento de ${serviceTitle}.`;
  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function buildPartWhatsAppUrl(
  whatsappDigits: string,
  partName?: string
): string {
  const message = partName
    ? `Olá, Rozemberg Automotivos! Vim pelo site e gostaria de consultar disponibilidade e valor de: ${partName}.`
    : 'Olá, Rozemberg Automotivos! Vim pelo site e gostaria de consultar peças automotivas.';
  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`;
}
