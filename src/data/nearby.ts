import entries from './nearby.json';

export type Language = 'es' | 'en';
export type Place = (typeof entries)[number];
export const places: Place[] = entries;
export const marketPath = (lang: Language) => lang === 'es' ? '/' : '/en/';
export const nearbyPath = (lang: Language, slug = '') =>
  (lang === 'es' ? '/que-ver/' : '/en/nearby/') + (slug ? slug + '/' : '');
