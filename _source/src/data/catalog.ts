export interface ProductLine {
  id: string;
  category: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  image: string;
  highlights: string[];
  badge: string;
}

export const WHATSAPP_NUMBER = '5491151752002';

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const PRODUCT_LINES: ProductLine[] = [
  {
    id: 'empresas',
    category: 'Empresas & Hoteles',
    title: 'Empresas, Hoteles, Consorcios y Organismos Públicos',
    shortTitle: 'Empresas & Hoteles',
    tagline: 'Higiene institucional de alto rendimiento a precio directo de fábrica.',
    description:
      'Línea formulada para limpieza intensiva de grandes superficies, hotelería, edificios, cocinas industriales e instituciones con máxima concentración.',
    image: './assets/cat_empresas.jpg',
    badge: 'Línea Institucional',
    highlights: [
      'Desengrasantes industriales y detergentes concentrados',
      'Desinfectantes, lavandinas y amonio cuaternario',
      'Ceras acrílicas, limpiadores de pisos y sanitizantes',
      'Presentaciones en bidones de 5 L, 10 L, 20 L y a granel',
    ],
  },
  {
    id: 'piscinas',
    category: 'Piscinas & Jardines',
    title: 'Productos para Piscinas y Jardines',
    shortTitle: 'Piscinas & Jardines',
    tagline: 'Agua cristalina y mantenimiento profesional todo el año.',
    description:
      'Soluciones químicas de alta pureza para el tratamiento integral de piletas residenciales, clubes, hoteles y espacios verdes.',
    image: './assets/cat_piscinas.jpg',
    badge: 'Alta Rotación',
    highlights: [
      'Cloro líquido, granulado y pastillas triple acción',
      'Alguicidas, clarificadores y decantadores',
      'Reguladores de pH y mantenimiento preventivo',
      'Asesoramiento técnico para clubes y consorcios',
    ],
  },
  {
    id: 'ropa',
    category: 'Ropa',
    title: 'Productos para Cuidado de la Ropa',
    shortTitle: 'Línea Ropa',
    tagline: 'Limpieza profunda, suavidad y fragancias duraderas.',
    description:
      'Fórmulas pensadas para lavaderos industriales, tintorerías, revendedores y hogares que buscan rendimiento superior sin dañar las fibras.',
    image: './assets/cat_ropa.jpg',
    badge: 'Hogar & Lavaderos',
    highlights: [
      'Jabón líquido baja espuma de alta concentración',
      'Suavizantes perfumados con esencias premium',
      'Quitamanchas, blanqueadores y prelavados',
      'Excelente margen para comercios y revendedores',
    ],
  },
  {
    id: 'autos',
    category: 'Autos',
    title: 'Productos para Autos y Lavaderos',
    shortTitle: 'Línea Autos',
    tagline: 'Brillo profesional y protección para estética vehicular.',
    description:
      'Línea automotriz diseñada para lavaderos, detailing y uso particular con acabado impecable en carrocería, neumáticos e interiores.',
    image: './assets/cat_autos.jpg',
    badge: 'Estética Vehicular',
    highlights: [
      'Shampoo neutro, siliconado y espuma activa',
      'Revividores de cubiertas, siliconas y ceras líquidas',
      'Desengrasantes de motores y limpia tapizados',
      'Formatos económicos para lavaderos y flotas',
    ],
  },
  {
    id: 'aromatizacion',
    category: 'Aromatización',
    title: 'Aromatización de Ambientes y Esencias',
    shortTitle: 'Aromatización',
    tagline: 'Fabricación propia de esencias y citronela pura.',
    description:
      'Creamos fragancias intensas y persistentes para perfumar locales comerciales, consorcios, vehículos y hogares, incluyendo citronela pura.',
    image: './assets/cat_aromatizacion.jpg',
    badge: 'Fabricación Propia',
    highlights: [
      'Esencias concentradas y aromatizantes textiles',
      'Citronela pura y repelentes ambientales',
      'Difusores de varillas y aromatizantes para pisos',
      'Amplia variedad de notas frescas, cítricas y dulces',
    ],
  },
  {
    id: 'medida',
    category: 'A Medida',
    title: 'Desarrollo de Productos a Medida',
    shortTitle: 'Fórmulas a Medida',
    tagline: 'Vos definís principio activo, color, consistencia y precio.',
    description:
      'Nuestro laboratorio desarrolla y envasa fórmulas personalizadas según las especificaciones técnicas y comerciales de tu marca o industria.',
    image: './assets/cat_medida.jpg',
    badge: 'Laboratorio Propio',
    highlights: [
      'Ajuste exacto de porcentaje de principio activo',
      'Elección de color, viscosidad y fragancia',
      'Envasado y fraccionamiento a solicitud',
      'Ideal para distribuidores, industrias y marcas propias',
    ],
  },
];
