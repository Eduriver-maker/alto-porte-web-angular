import type { Property } from './data';
import { categories, isLand, subcategoriesFor, webTags } from './taxonomy.ts';

export const normalizeText = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

export function matchesText(p: Property, text: string) {
  const haystack = normalizeText(
    [
      p.title,
      p.zone,
      p.address,
      p.type,
      p.subcategory,
      p.blurb,
      ...p.tags,
      ...p.amenities,
    ].join(' '),
  );
  return normalizeText(text)
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

export function matchesOperation(p: Property, op: string) {
  return (
    !op ||
    (op === 'Comprar'
      ? p.op !== 'Alquiler'
      : op === 'Alquilar'
        ? p.op === 'Alquiler'
        : p.op === op)
  );
}

// Keeps the exact listing, including advanced filters, when returning from a property.
export let listingHref = '/propiedades';
export function rememberListing(href: string) {
  listingHref = href;
}

export const areaLabel = (p: Property) =>
  isLand(p.subcategory)
    ? 'Área del terreno'
    : p.type === 'Industrial'
      ? 'Área de bodega'
      : p.type === 'Corporativo'
        ? 'Área de oficina'
        : p.type === 'Comercial'
          ? 'Área de local'
          : 'Área construida';

export interface SearchValues {
  q: string;
  op: string;
  type: string;
  subcategory: string;
}
export interface SearchState extends SearchValues {
  min: string;
  max: string;
  beds: number;
  baths: number;
  parking: number;
  area: string;
  areaMax: string;
  tags: string[];
  project: boolean;
}
export const emptyFilters = {
  min: '',
  max: '',
  beds: 0,
  baths: 0,
  parking: 0,
  area: '',
  areaMax: '',
  tags: [] as string[],
  project: false,
};
export const initialSearch: SearchState = {
  q: '',
  op: 'Comprar',
  type: '',
  subcategory: '',
  ...emptyFilters,
};
export const hasBedrooms = (type: string, subcategory = '') =>
  !isLand(subcategory) &&
  (!type || ['Residencial', 'Recreativo y Turístico'].includes(type));
export const hasBathrooms = (_type: string, subcategory = '') =>
  !isLand(subcategory);

const numberParam = (q: URLSearchParams, key: string) =>
  Math.max(0, Number(q.get(key)) || 0);
const amountParam = (q: URLSearchParams, key: string) =>
  q.has(key) && Number.isFinite(Number(q.get(key))) && Number(q.get(key)) >= 0
    ? q.get(key)!
    : '';
export function readSearch(q: URLSearchParams): SearchState {
  const legacy = q.get('category') || q.get('type') || '';
  const mapped =
    legacy === 'Recreativa'
      ? 'Recreativo y Turístico'
      : legacy === 'Terreno'
        ? 'Desarrollo de Proyectos'
        : legacy;
  const type = categories.some((c) => c.name === mapped) ? mapped : '';
  const requested =
    q.get('subcategory') ||
    (legacy === 'Terreno' ? 'Terrenos para Desarrollo' : '');
  const subcategory = subcategoriesFor(type).includes(requested)
    ? requested
    : '';
  return {
    ...initialSearch,
    type,
    subcategory,
    q: q.get('q') || q.get('zone') || '',
    op: ['Alquilar', 'Alquiler'].includes(q.get('op') || '')
      ? 'Alquilar'
      : 'Comprar',
    min: amountParam(q, 'min'),
    max: amountParam(q, 'max'),
    beds: hasBedrooms(type, subcategory) ? numberParam(q, 'beds') : 0,
    baths: hasBathrooms(type, subcategory) ? numberParam(q, 'baths') : 0,
    parking: numberParam(q, 'parking'),
    area: amountParam(q, 'area'),
    areaMax: amountParam(q, 'areaMax'),
    tags: q
      .getAll('tags')
      .filter((tag) => webTags.some((valid) => valid === tag)),
    project: q.get('project') === '1' || q.get('op') === 'Proyecto nuevo',
  };
}
export function searchParams(s: SearchState) {
  const q = new URLSearchParams({ op: s.op });
  Object.entries(s).forEach(([key, value]) => {
    if (key === 'tags') s.tags.forEach((a) => q.append('tags', a));
    else if (key === 'project') {
      if (value) q.set(key, '1');
    } else if (value !== '' && value !== 0) q.set(key, String(value));
  });
  return q;
}
export function matchesFilters(p: Property, s: SearchState) {
  return (
    matchesText(p, s.q) &&
    matchesOperation(p, s.op) &&
    (!s.type || p.type === s.type) &&
    (!s.subcategory || p.subcategory === s.subcategory) &&
    (!s.project || p.op === 'Proyecto nuevo') &&
    (s.min === '' || p.price >= Number(s.min)) &&
    (s.max === '' || p.price <= Number(s.max)) &&
    p.beds >= s.beds &&
    p.baths >= s.baths &&
    p.parking >= s.parking &&
    (s.area === '' || p.area >= Number(s.area)) &&
    (s.areaMax === '' || p.area <= Number(s.areaMax)) &&
    s.tags.every((tag) => p.tags.includes(tag as (typeof p.tags)[number]))
  );
}
