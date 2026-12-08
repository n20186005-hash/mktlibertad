import entries from './nearby.json';

export type Language = 'es' | 'en';

interface VisitGuide {
  intro: string;
  story: string;
  tip: string;
  kind: string;
  hours: string;
  cost: string;
  manager: string;
  photo: string;
  route: string[];
  stay: string;
  transit: string;
  approach: string;
  features: string;
  photoSpot: string;
  visitNote: string;
  tagline: string;
  plan: string;
  practical: string;
  faq: { question: string; answer: string };
}

interface PhotoSize {
  width: number;
  height: number;
  source: string;
}

export interface Place {
  slug: string;
  name: string;
  group: string;
  address: string;
  city: string;
  map: string;
  geo: { lat: number; lon: number } | null;
  googlePlaceId?: string;
  postalCode?: string;
  minutes: string | null;
  hoursSource?: string;
  admissionsSource?: string;
  closed?: boolean;
  photo: PhotoSize & { label: string };
  detailPhoto?: PhotoSize & { file: string; es: string; en: string };
  sources: string[];
  es: VisitGuide;
  en: VisitGuide;
  next: string | null;
  managementSource: string;
  rating: ({ value: number; count: number; source: string } & (
    { checkedOn: string; month?: never } | { month: string; checkedOn?: never }
  )) | null;
}

export const places: Place[] = entries;
export const marketPath = (lang: Language) => lang === 'es' ? '/' : '/en/';
export const nearbyPath = (lang: Language, slug = '') =>
  (lang === 'es' ? '/que-ver/' : '/en/nearby/') + (slug ? slug + '/' : '');
