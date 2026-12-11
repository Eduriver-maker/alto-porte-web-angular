import type { Category, Subcategory, WebTag } from './taxonomy';
export type Operation = 'Venta' | 'Alquiler' | 'Proyecto nuevo';
export type PType = Category;

export interface Property {
  id: string;
  title: string;
  zone: string;
  address: string;
  op: Operation;
  type: PType;
  subcategory: Subcategory;
  tags: WebTag[];
  price: number;
  period?: 'mes';
  beds: number;
  baths: number;
  area: number;
  /** Optional, verified land measurement. Do not infer it from the built area. */
  landArea?: number;
  landAreaUnit?: 'm²' | 'v²';
  parking: number;
  tag?: WebTag;
  img: string;
  gallery: string[];
  amenities: string[];
  pos: [number, number]; // posición del pin en el mapa (%)
  blurb: string;
}

const i = (n: string) => `/img/${n}.jpg`;

// Existing demonstration records. Prices, availability and specifications require validation.
export const properties: Property[] = [
  {
    id: 'casa-palmira',
    title: 'Casa Palmira con piscina',
    zone: 'Santa Tecla',
    address: 'Residencial Palmira, Santa Tecla, La Libertad',
    op: 'Venta',
    type: 'Residencial',
    subcategory: 'Casas',
    tags: ['Destacado'],
    price: 685000,
    beds: 4,
    baths: 4,
    area: 520,
    parking: 4,
    tag: 'Destacado',
    img: i('palmira'),
    gallery: [i('palmira')],
    amenities: [
      'Piscina',
      'Jardín',
      'Terraza',
      'Seguridad 24/7',
      'Cocina equipada',
      'Área social',
    ],
    pos: [38, 42],
    blurb:
      'Residencia contemporánea de dos niveles con jardín amplio y piscina, en una zona tranquila y de alta plusvalía.',
  },
  {
    id: 'villa-coatepeque',
    title: 'Villa de descanso con vista al lago',
    zone: 'Lago de Coatepeque',
    address: 'Km 52, Lago de Coatepeque, Santa Ana',
    op: 'Venta',
    type: 'Recreativo y Turístico',
    subcategory: 'Casas y Quintas Recreativas',
    tags: ['Lago', 'Exclusiva'],
    price: 890000,
    beds: 5,
    baths: 5,
    area: 640,
    parking: 3,
    tag: 'Exclusiva',
    img: i('villa'),
    gallery: [i('villa')],
    amenities: [
      'Piscina',
      'Vista al lago',
      'Terraza',
      'Muelle privado',
      'Área social',
      'Jardín',
    ],
    pos: [12, 22],
    blurb:
      'Propiedad recreativa con piscina infinita y vistas abiertas al lago, ideal para descanso o renta vacacional.',
  },
  {
    id: 'townhouses-vista-verde',
    title: 'Townhouses Vista Verde',
    zone: 'Antiguo Cuscatlán',
    address: 'Calle Chiltiupán, Antiguo Cuscatlán',
    op: 'Proyecto nuevo',
    type: 'Residencial',
    subcategory: 'Casas',
    tags: ['Preventa'],
    price: 245000,
    beds: 3,
    baths: 3,
    area: 210,
    parking: 2,
    tag: 'Preventa',
    img: i('townhouses'),
    gallery: [i('townhouses')],
    amenities: [
      'Casa club',
      'Seguridad 24/7',
      'Áreas verdes',
      'Pet friendly',
      'Parqueo techado',
    ],
    pos: [58, 56],
    blurb:
      'Proyecto residencial de 24 unidades con acabados de primera y acceso controlado.',
  },
  {
    id: 'terreno-mirador',
    title: 'Terreno Mirador del Volcán',
    zone: 'Santa Tecla',
    address: 'Cumbres de San Salvador, Santa Tecla',
    op: 'Venta',
    type: 'Desarrollo de Proyectos',
    subcategory: 'Terrenos para Desarrollo',
    tags: ['Nuevo', 'Vocación residencial', 'Montaña'],
    price: 420000,
    beds: 0,
    baths: 0,
    area: 1800,
    parking: 0,
    tag: 'Nuevo',
    img: i('terreno'),
    gallery: [i('terreno')],
    amenities: [
      'Vista panorámica',
      'Servicios disponibles',
      'Acceso pavimentado',
      'Uso mixto',
    ],
    pos: [28, 68],
    blurb:
      'Lote con topografía favorable y vista abierta al volcán, listo para desarrollo residencial.',
  },
  {
    id: 'altos-boqueron',
    title: 'Residencial Altos del Boquerón',
    zone: 'San Salvador',
    address: 'Colonia Escalón, San Salvador',
    op: 'Proyecto nuevo',
    type: 'Residencial',
    subcategory: 'Apartamentos',
    tags: ['Preventa', 'Montaña'],
    price: 189000,
    beds: 2,
    baths: 2,
    area: 112,
    parking: 2,
    tag: 'Preventa',
    img: i('proyecto'),
    gallery: [i('proyecto')],
    amenities: [
      'Gimnasio',
      'Terraza social',
      'Seguridad 24/7',
      'Ascensor',
      'Parqueo techado',
    ],
    pos: [52, 34],
    blurb:
      'Apartamentos en torre con vistas a la ciudad y a la montaña, en el corazón de la zona norte.',
  },
  {
    id: 'bodega-sitio-nino',
    title: 'Bodega industrial clase A',
    zone: 'San Juan Opico',
    address: 'Km 28 carretera a Santa Ana',
    op: 'Alquiler',
    type: 'Industrial',
    subcategory: 'Bodegas y Ofibodegas',
    tags: ['Nuevo'],
    price: 8500,
    period: 'mes',
    beds: 0,
    baths: 4,
    area: 2400,
    parking: 12,
    tag: 'Nuevo',
    img: i('industrial'),
    gallery: [i('industrial')],
    amenities: [
      'Andenes de carga',
      'Patio de maniobras',
      'Altura 10 m',
      'Seguridad 24/7',
      'Oficinas',
    ],
    pos: [18, 48],
    blurb:
      'Bodega moderna con andenes y patio de maniobras, a minutos de la carretera principal.',
  },
  {
    id: 'centro-logistico',
    title: 'Centro logístico Ciudad Arce',
    zone: 'Ciudad Arce',
    address: 'Zona industrial, Ciudad Arce',
    op: 'Alquiler',
    type: 'Industrial',
    subcategory: 'Bodegas y Ofibodegas',
    tags: [],
    price: 12800,
    period: 'mes',
    beds: 0,
    baths: 6,
    area: 3600,
    parking: 20,
    img: i('bodega'),
    gallery: [i('bodega')],
    amenities: [
      'Andenes de carga',
      'Subestación eléctrica',
      'Seguridad 24/7',
      'Oficinas',
      'Patio de maniobras',
    ],
    pos: [8, 62],
    blurb:
      'Espacio logístico flexible, con posibilidad de ampliación y ubicación estratégica.',
  },
  {
    id: 'local-escalon',
    title: 'Local comercial Paseo Escalón',
    zone: 'San Salvador',
    address: 'Paseo General Escalón, San Salvador',
    op: 'Alquiler',
    type: 'Comercial',
    subcategory: 'Locales Comerciales',
    tags: ['Destacado'],
    price: 3200,
    period: 'mes',
    beds: 0,
    baths: 2,
    area: 180,
    parking: 6,
    tag: 'Destacado',
    img: i('comercial'),
    gallery: [i('comercial')],
    amenities: [
      'Alto tráfico',
      'Parqueo',
      'Fachada de vidrio',
      'Aire acondicionado',
    ],
    pos: [46, 40],
    blurb:
      'Local de esquina con gran visibilidad y flujo peatonal, sobre una de las avenidas más comerciales.',
  },
  {
    id: 'oficina-wtc',
    title: 'Oficina corporativa premium',
    zone: 'Antiguo Cuscatlán',
    address: 'Distrito Santa Elena, Antiguo Cuscatlán',
    op: 'Alquiler',
    type: 'Corporativo',
    subcategory: 'Oficinas',
    tags: [],
    price: 4800,
    period: 'mes',
    beds: 0,
    baths: 2,
    area: 260,
    parking: 8,
    img: i('corporativo'),
    gallery: [i('corporativo')],
    amenities: [
      'Sala de juntas',
      'Recepción',
      'Aire acondicionado',
      'Seguridad 24/7',
      'Fibra óptica',
    ],
    pos: [62, 48],
    blurb:
      'Planta corporativa con distribución flexible, vistas abiertas y parqueos incluidos.',
  },
];

export const fmt = (n: number) => '$' + n.toLocaleString('en-US');
export const priceLabel = (p: Property) =>
  (p.op === 'Proyecto nuevo' ? 'Desde ' : '') +
  fmt(p.price) +
  (p.op === 'Alquiler' ? ' /mes' : '');

// Publish only verified contact channels. Blank means the connection is pending.
export const WA = '';
