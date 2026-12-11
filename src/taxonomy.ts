export const categories = [
  {
    name: 'Residencial',
    subcategories: ['Apartamentos', 'Casas', 'Terrenos Residenciales'],
  },
  {
    name: 'Comercial',
    subcategories: [
      'Locales Comerciales',
      'Casas con Vocación Comercial',
      'Centros y Plazas Comerciales',
      'Edificios Comerciales',
    ],
  },
  {
    name: 'Industrial',
    subcategories: [
      'Bodegas y Ofibodegas',
      'Naves Industriales',
      'Parques Industriales',
    ],
  },
  {
    name: 'Corporativo',
    subcategories: [
      'Oficinas',
      'Pisos Corporativos',
      'Edificios Corporativos',
      'Centros Empresariales',
    ],
  },
  {
    name: 'Recreativo y Turístico',
    subcategories: [
      'Casas y Quintas Recreativas',
      'Apartamentos recreativos',
      'Terrenos Recreativos',
      'Fincas',
      'Hoteles y Alojamiento',
      'Propiedades Turísticas Especiales',
    ],
  },
  {
    name: 'Desarrollo de Proyectos',
    subcategories: [
      'Terrenos para Desarrollo',
      'Propiedades para Reconversión',
      'Proyectos - Oportunidades de Desarrollo',
    ],
  },
] as const;

export type Category = (typeof categories)[number]['name'];
export type Subcategory = (typeof categories)[number]['subcategories'][number];
export const webTags = [
  'Lago',
  'Montaña',
  'Playa',
  'Vocación residencial',
  'Vocación industrial',
  'Vocación comercial',
  'vocación agrícola',
  'Nuevo',
  'Destacado',
  'Exclusiva',
  'Preventa',
  'En planos',
  'Airbnb',
] as const;
export type WebTag = (typeof webTags)[number];
export const subcategoriesFor = (category: string): readonly string[] =>
  categories.find((item) => item.name === category)?.subcategories ?? [];
export const isLand = (subcategory: string) =>
  subcategory.startsWith('Terrenos');
