export type RoutePath =
  | '/'
  | '/services'
  | '/fleet'
  | '/branches'
  | '/about'
  | '/contact'
  | '/seo-manager';

export interface PageSeoEntry {
  path: RoutePath;
  label: string;
  title: string;
  description: string;
  keywords: string;
  h1: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterTitle: string;
  twitterDescription: string;
  schemaType: string;
}

export type SeoConfigMap = Record<RoutePath, PageSeoEntry>;

/**
 * CENTRALIZED SEO CONFIGURATION
 * Edit any page's title, meta description, OpenGraph tags, or H1 below.
 * Optimal lengths:
 * - Title: 30 to 60 characters
 * - Description: 120 to 160 characters
 */
export const DEFAULT_SEO_CONFIG: SeoConfigMap = {
  '/': {
    path: '/',
    label: 'Home',
    title: 'Shree Kanaiya Transport Service – Freight & Logistics',
    description:
      'Reliable Full Truck Load, part-load parcel, and cargo transport across 23+ Gujarat hubs since 2001. Get an instant freight quote.',
    keywords:
      'Shree Kanaiya Transport Service, Kanaiya Transport, Gujarat freight logistics, Ahmedabad transport service, FTL carrier Gujarat',
    h1: 'Dependable Freight Across Gujarat & India Since 2001',
    ogTitle: 'Shree Kanaiya Transport Service – Freight & Logistics Since 2001',
    ogDescription:
      'Over 25 years of safe FTL, parcel, and commercial cargo delivery across 23+ Gujarat branches. Request a fast quote today.',
    ogImage: '/assets/aistudio/hero_Imagae_7c34f226.webp',
    twitterTitle: 'Shree Kanaiya Transport Service – Freight & Logistics',
    twitterDescription:
      'Safe, on-schedule Full Truck Load, small goods, and hazardous cargo transport across 23+ Gujarat branches.',
    schemaType: 'MovingCompany',
  },
  '/services': {
    path: '/services',
    label: 'Services',
    title: 'Freight, FTL & Parcel Services | Kanaiya Transport',
    description:
      'Explore Full Truck Load, small goods parcel delivery, certified hazardous cargo, and godown warehousing across Gujarat.',
    keywords:
      'FTL transport Gujarat, parcel service Ahmedabad, hazardous cargo transport, godown warehousing Gujarat',
    h1: 'End-to-End Cargo, Parcel & Bulk Freight Solutions',
    ogTitle: 'Freight, FTL & Parcel Services – Shree Kanaiya Transport',
    ogDescription:
      'Tailored commercial freight services: Full Truck Load, daily parcel express, hazardous material handling, and warehouse storage.',
    ogImage: '/assets/aistudio/Service_image_2_c4b8e496.webp',
    twitterTitle: 'Freight, FTL & Parcel Services | Kanaiya Transport',
    twitterDescription:
      'Daily scheduled cargo movement for industrial bulk loads, retail parcels, and hazardous materials.',
    schemaType: 'Service',
  },
  '/fleet': {
    path: '/fleet',
    label: 'Fleet',
    title: 'Commercial Truck Fleet & Capacity | Kanaiya Transport',
    description:
      'Inspect our Tata 1613 highway carriers, Eicher Pro open-body trucks, and Tata Ace Gold CNG fleet for every payload size.',
    keywords:
      'Tata Ace Gold CNG transport, Eicher Pro truck hire Gujarat, Tata 1613 freight carrier, commercial fleet Ahmedabad',
    h1: 'Modern Commercial Fleet Built for Every Payload Class',
    ogTitle: 'Commercial Truck Fleet & Specifications – Kanaiya Transport',
    ogDescription:
      'From agile 750 kg CNG city mini-trucks to 16-ton highway carriers, match the right vehicle to your cargo schedule.',
    ogImage: '/assets/aistudio/Service_image_1_4f3f4632.webp',
    twitterTitle: 'Commercial Truck Fleet & Capacity | Kanaiya Transport',
    twitterDescription:
      'GPS-monitored highway carriers, medium Eicher open-body trucks, and CNG urban express vehicles.',
    schemaType: 'ItemList',
  },
  '/branches': {
    path: '/branches',
    label: 'Branches',
    title: '23+ Gujarat Transport Branches | Kanaiya Transport',
    description:
      'Find Shree Kanaiya Transport booking offices in Ahmedabad Sarkhej, Sarangpur, Surat, Bharuch, Gandhidham, and 20+ hubs.',
    keywords:
      'Kanaiya Transport branches, Ahmedabad Sarkhej transport office, Surat transport hub, Gandhidham freight booking',
    h1: '23+ Connected Booking Hubs Across Gujarat & Major Ports',
    ogTitle: '23+ Gujarat Branch Network – Shree Kanaiya Transport Service',
    ogDescription:
      'Locate your nearest dispatch office across Ahmedabad, Surat, Vadodara, Rajkot, Bharuch, and Gandhidham for rapid cargo booking.',
    ogImage: '/assets/aistudio/hero_Imagae_7c34f226.webp',
    twitterTitle: '23+ Gujarat Transport Branches | Kanaiya Transport',
    twitterDescription:
      'Direct daily dispatch between Ahmedabad, Surat, Bharuch, Anand, Gandhidham, Rajkot, and industrial corridors.',
    schemaType: 'LocalBusiness',
  },
  '/about': {
    path: '/about',
    label: 'About',
    title: '25+ Years of Logistics Heritage | Kanaiya Transport',
    description:
      'Founded in 2001, Shree Kanaiya Transport Service delivers disciplined safety, verified transit times, and honest pricing across India.',
    keywords:
      'About Shree Kanaiya Transport Service, transport company since 2001 Gujarat, Ahmedabad logistics heritage',
    h1: 'Moving Gujarat’s Commerce Safely Since 2001',
    ogTitle: 'About Shree Kanaiya Transport Service – 25+ Years Strong',
    ogDescription:
      'Learn how Shree Kanaiya Transport grew from a dedicated Ahmedabad carrier in 2001 to a 23+ branch regional freight network.',
    ogImage: '/assets/aistudio/hero_Imagae_7c34f226.webp',
    twitterTitle: '25+ Years of Logistics Heritage | Kanaiya Transport',
    twitterDescription:
      'Built on disciplined driver training, transparent rate cards, and accountable delivery since 2001.',
    schemaType: 'AboutPage',
  },
  '/contact': {
    path: '/contact',
    label: 'Contact',
    title: 'Request Freight Quote & Booking | Kanaiya Transport',
    description:
      'Book Full Truck Load or parcel dispatch online. Call +91 99099 69205 or submit pickup and drop details for fast pricing.',
    keywords:
      'book truck Ahmedabad, Kanaiya Transport contact number, freight quote Gujarat, Sarkhej transport phone',
    h1: 'Book a Dispatch or Request an Instant Freight Quote',
    ogTitle: 'Request a Freight Quote – Shree Kanaiya Transport Service',
    ogDescription:
      'Fast dispatch confirmation from our Sarkhej NH-8C headquarters and 23+ Gujarat branches. Call +91 99099 69205.',
    ogImage: '/assets/aistudio/hero_Imagae_7c34f226.webp',
    twitterTitle: 'Request Freight Quote & Booking | Kanaiya Transport',
    twitterDescription:
      'Share your origin, destination, and cargo weight to receive a confirmed vehicle dispatch quote.',
    schemaType: 'ContactPage',
  },
  '/seo-manager': {
    path: '/seo-manager',
    label: 'SEO Manager',
    title: 'Manage Page SEO & Meta Tags | Kanaiya Transport',
    description:
      'Edit page titles, meta descriptions, OpenGraph cards, and H1 headings for every Kanaiya Transport route in real time.',
    keywords: 'SEO manager, meta title editor, OpenGraph preview, Kanaiya Transport SEO',
    h1: 'Manage Page Titles, Meta Descriptions & Search Snippets',
    ogTitle: 'SEO & Metadata Manager – Shree Kanaiya Transport Service',
    ogDescription:
      'Centralized workspace to update page titles, meta descriptions, H1 copy, and social preview cards.',
    ogImage: '/assets/aistudio/hero_Imagae_7c34f226.webp',
    twitterTitle: 'Manage Page SEO & Meta Tags | Kanaiya Transport',
    twitterDescription:
      'Edit and export page titles, meta descriptions, and structured metadata across all site routes.',
    schemaType: 'WebPage',
  },
};

const STORAGE_KEY = 'kanaiya_seo_overrides_v1';

export type SeoOverrides = Partial<Record<RoutePath, Partial<PageSeoEntry>>>;

export function loadSeoConfig(): SeoConfigMap {
  if (typeof window === 'undefined') {
    return DEFAULT_SEO_CONFIG;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SEO_CONFIG;
    const parsed = JSON.parse(raw) as SeoOverrides;
    const merged: SeoConfigMap = { ...DEFAULT_SEO_CONFIG };
    (Object.keys(DEFAULT_SEO_CONFIG) as RoutePath[]).forEach((route) => {
      if (parsed[route]) {
        merged[route] = {
          ...DEFAULT_SEO_CONFIG[route],
          ...parsed[route],
        };
      }
    });
    return merged;
  } catch {
    return DEFAULT_SEO_CONFIG;
  }
}

export function saveSeoOverrides(config: SeoConfigMap): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota errors safely
  }
}

export function resetSeoOverrides(): SeoConfigMap {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(STORAGE_KEY);
  }
  return DEFAULT_SEO_CONFIG;
}
