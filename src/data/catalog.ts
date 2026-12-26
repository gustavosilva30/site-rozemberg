export type ServiceCategory =
  | 'Todos'
  | 'Funilaria e Reparo'
  | 'Estética Automotiva'
  | 'Vidros e Peças';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ServiceCategory, 'Todos'>;
  subtitle: string;
  description: string;
  highlights: string[];
  featured?: boolean;
}

export type PartCategory =
  | 'Todas'
  | 'Lataria'
  | 'Para-choques'
  | 'Iluminação'
  | 'Vidros'
  | 'Acabamento';

export interface PartItem {
  id: string;
  code: string;
  name: string;
  category: Exclude<PartCategory, 'Todas'>;
  application: string;
  availability: string;
  summary: string;
}

export const COMPANY_INFO = {
  name: 'Rozemberg Automotivos',
  owner: 'Daniel Rozemberg',
  city: 'Amambai - MS',
  cep: '79990-000',
  addressLine1: 'Av. Pedro Manvailer, 237',
  addressLine2: 'Vila Paulista (Sentido Vila Limeira)',
  fullAddress:
    'Av. Pedro Manvailer, 237 — Vila Paulista (Sentido Vila Limeira), Amambai - MS, CEP 79990-000',
  whatsappDisplay: '(67) 99601-0212',
  whatsappDigits: '5567996010212',
  phoneDisplay: '(67) 3481-1067',
  phoneDigits: '+556734811067',
  instagramHandle: '@rozembergautomotivos',
  instagramUrl: 'https://www.instagram.com/rozembergautomotivos/',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rozemberg+Automotivos+Av.+Pedro+Manvailer+237+Amambai+MS',
  osmEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=-55.2330%2C-23.1245%2C-55.2130%2C-23.1115&layer=mapnik&marker=-23.11824%2C-55.22292',
  osmLinkUrl:
    'https://www.openstreetmap.org/?mlat=-23.11824&mlon=-55.22292#map=16/-23.11824/-55.22292',
  insuranceNote: 'Atendemos todas as seguradoras',
  logoHd: '/assets/rozemberg/logo-hd.png',
  heroBanner:
    '/assets/aistudio/Banner_Automotivo_Rozemberg__Funilaria_e_Pintura_38be0a0b.png',
  heroPlateRight: '/assets/rozemberg/hero-plate-right.png',
  partsStripBanner: '/assets/rozemberg/faixa-rozemberg.png',
} as const;

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Todos',
  'Funilaria e Reparo',
  'Estética Automotiva',
  'Vidros e Peças',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'funilaria-pintura',
    index: '01',
    title: 'Funilaria e Pintura',
    category: 'Funilaria e Reparo',
    subtitle: 'Recuperação estrutural e acerto fiel de tonalidade',
    description:
      'Reparo de colisões, alinhamento de lataria, substituição de painéis e pintura automotiva com preparação cuidadosa e acabamento uniforme.',
    highlights: [
      'Acerto de cor para todas as montadoras',
      'Reparos leves, médios e colisões',
      'Atendimento particular e por seguradoras',
    ],
    featured: true,
  },
  {
    id: 'martelinho-ouro',
    index: '02',
    title: 'Martelinho de Ouro',
    category: 'Funilaria e Reparo',
    subtitle: 'Remoção de amassados sem pintura',
    description:
      'Técnica artesanal para corrigir amassados de estacionamento, granizo e pequenas batidas preservando a pintura original e o valor do veículo.',
    highlights: [
      'Mantém o verniz original de fábrica',
      'Agilidade na entrega do veículo',
    ],
  },
  {
    id: 'polimento-cristalizacao',
    index: '03',
    title: 'Polimento e Cristalização',
    category: 'Estética Automotiva',
    subtitle: 'Correção de brilho e proteção do verniz',
    description:
      'Remoção de riscos superficiais, hologramas e opacidade causada pelo sol, devolvendo profundidade de cor e camada protetora à pintura.',
    highlights: [
      'Eliminação de marcas leves de lavagem',
      'Acabamento liso com proteção UV',
    ],
  },
  {
    id: 'espelhamento-vitrificacao',
    index: '04',
    title: 'Espelhamento e Vitrificação',
    category: 'Estética Automotiva',
    subtitle: 'Reflexo intenso e blindagem contra intempéries',
    description:
      'Tratamento técnico de alto brilho com vitrificadores que criam barreira hidrofóbica duradoura contra poeira, fezes de pássaros e raios solares.',
    highlights: [
      'Facilita a limpeza no dia a dia',
      'Proteção prolongada da pintura',
    ],
  },
  {
    id: 'venda-instalacao-pecas',
    index: '05',
    title: 'Venda e Instalação de Peças',
    category: 'Vidros e Peças',
    subtitle: 'Peças automotivas com montagem na oficina',
    description:
      'Fornecimento e instalação de peças de lataria, para-choques, faróis, lanternas, retrovisores, grades e acabamentos para veículos nacionais e importados.',
    highlights: [
      'Consulta rápida por modelo, ano ou chassi',
      'Instalação e alinhamento feitos na hora',
      'Pronta entrega em itens de giro e encomenda ágil',
    ],
    featured: true,
  },
  {
    id: 'para-brisa-farois',
    index: '06',
    title: 'Para-brisas e Faróis',
    category: 'Vidros e Peças',
    subtitle: 'Venda, instalação e recuperação óptica',
    description:
      'Troca segura de para-brisas e vidros automotivos com vedação técnica, além de recuperação profissional de faróis amarelados ou foscos.',
    highlights: [
      'Vedação com padrão de fábrica',
      'Renovação de faróis sem trocar a peça',
    ],
  },
];

export const PART_CATEGORIES: PartCategory[] = [
  'Todas',
  'Lataria',
  'Para-choques',
  'Iluminação',
  'Vidros',
  'Acabamento',
];

export const PARTS_CATALOG: PartItem[] = [
  {
    id: 'para-choque-dianteiro',
    code: 'PC-101',
    name: 'Para-choque dianteiro completo',
    category: 'Para-choques',
    application: 'Carros de passeio, picapes e SUVs',
    availability: 'Pronta entrega ou encomenda',
    summary: 'Peça pronta para preparação e pintura na cor do veículo, com opção de instalação.',
  },
  {
    id: 'para-choque-traseiro',
    code: 'PC-102',
    name: 'Para-choque traseiro',
    category: 'Para-choques',
    application: 'Linhas leves e utilitários',
    availability: 'Sob consulta',
    summary: 'Alinhamento exato com suportes, guias laterais e refletor traseiro.',
  },
  {
    id: 'capo-automotivo',
    code: 'LT-201',
    name: 'Capô automotivo',
    category: 'Lataria',
    application: 'Nacionais e importados',
    availability: 'Sob consulta',
    summary: 'Chapa com encaixe de dobradiças e trava original, pronto para pintura em cabine.',
  },
  {
    id: 'para-lama-dianteiro',
    code: 'LT-202',
    name: 'Para-lama dianteiro (LD / LE)',
    category: 'Lataria',
    application: 'Nacionais e importados',
    availability: 'Pronta entrega ou encomenda',
    summary: 'Substituição de peça avariada com alinhamento de vincos entre porta e capô.',
  },
  {
    id: 'porta-lateral',
    code: 'LT-203',
    name: 'Folha de porta e porta completa',
    category: 'Lataria',
    application: 'Carros de passeio e picapes',
    availability: 'Sob consulta',
    summary: 'Opções novas e sob encomenda conforme modelo, ano e versão do veículo.',
  },
  {
    id: 'farol-principal',
    code: 'IL-301',
    name: 'Farol dianteiro principal (LD / LE)',
    category: 'Iluminação',
    application: 'Halógeno, foco duplo e projetor',
    availability: 'Pronta entrega ou encomenda',
    summary: 'Lente cristalina com encaixe original e regulagem de foco na oficina.',
  },
  {
    id: 'lanterna-traseira',
    code: 'IL-302',
    name: 'Lanterna traseira e de para-choque',
    category: 'Iluminação',
    application: 'Carros, picapes e utilitários',
    availability: 'Pronta entrega ou encomenda',
    summary: 'Substituição rápida de peças trincadas ou infiltradas com vedação segura.',
  },
  {
    id: 'farol-neblina',
    code: 'IL-303',
    name: 'Farol de milha e moldura',
    category: 'Iluminação',
    application: 'Diversas montadoras',
    availability: 'Sob consulta',
    summary: 'Kit ou unidade avulsa com moldura de acabamento do para-choque.',
  },
  {
    id: 'para-brisa-laminado',
    code: 'VD-401',
    name: 'Para-brisa laminado',
    category: 'Vidros',
    application: 'Com ou sem faixa e sensor de chuva',
    availability: 'Pronta entrega ou encomenda',
    summary: 'Venda e instalação completa com cola automotiva de alta aderência.',
  },
  {
    id: 'vidro-porta-vigia',
    code: 'VD-402',
    name: 'Vidro de porta e vigia traseiro',
    category: 'Vidros',
    application: 'Linha leve, SUVs e picapes',
    availability: 'Sob consulta',
    summary: 'Reposição de vidros temperados laterais e traseiros com instalação na loja.',
  },
  {
    id: 'retrovisor-externo',
    code: 'AC-501',
    name: 'Retrovisor externo completo e capa',
    category: 'Acabamento',
    application: 'Manual, elétrico e com pisca',
    availability: 'Pronta entrega ou encomenda',
    summary: 'Troca do conjunto ou apenas da capa pintada na cor original do carro.',
  },
  {
    id: 'grade-frontal',
    code: 'AC-502',
    name: 'Grade frontal, frisos e emblemas',
    category: 'Acabamento',
    application: 'Acabamentos dianteiros e laterais',
    availability: 'Sob consulta',
    summary: 'Grades superiores, inferiores, molduras de para-lama e clipes de fixação.',
  },
];

export const HIGHLIGHTS_STRIP = [
  { label: 'Funilaria e Pintura', detail: 'Acabamento e acerto de cor' },
  { label: 'Martelinho de Ouro', detail: 'Reparo sem pintura' },
  { label: 'Peças e Para-brisas', detail: 'Venda e instalação no local' },
  { label: 'Seguradoras', detail: 'Atendemos todas as seguradoras' },
] as const;
