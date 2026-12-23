/* ─────────────────────────────────────────────────────────────
   INSA REMMY — Tipovi i interfejsi za kulture + kombinovani podaci
   ───────────────────────────────────────────────────────────── */

import { getPackagesForCulture } from './substratePackages';
import { BERRY_CULTURES_PART1 } from './culturesBerries';
import { BERRY_CULTURES_PART2 } from './culturesBerries2';
import { VEG_CULTURES_PART1 } from './culturesVeg';
import { VEG_CULTURES_PART2 } from './culturesVeg2';
import { FLOWER_CULTURES } from './culturesFlower';

export type CultureSlug = 
  | 'malina' 
  | 'kupina' 
  | 'borovnica' 
  | 'jagoda' 
  | 'paradajz' 
  | 'krastavac' 
  | 'paprika' 
  | 'plavi-patlidzan' 
  | 'ruza';

export type CultureGroup = 'Bobičasto voće' | 'Povrće' | 'Cveće';

export type CultureIcon = 'berry' | 'drop' | 'leaf' | 'sun' | 'flower';

export type CultureMixType = 'Active' | 'Active Plus' | 'Prosper' | 'Prosper Plus' | 'Blossom' | 'Blossom+';

export interface CultureData {
  slug: CultureSlug;
  name: string;
  nameAcc: string;
  group: CultureGroup;
  icon: CultureIcon;
  iconImage: string;
  bagImage: string;
  heroImage?: string;
  mixTypes: CultureMixType[];
  mixDescription: string;
  mixDescriptionEn: string;
  phRange: string;
  ecRange: string;
  plantingDensity: string;
  plantingDensityEn: string;
  irrigationAdvice: string;
  irrigationAdviceEn: string;
  fertigationAdvice: string;
  fertigationAdviceEn: string;
  extraNote?: string;
  extraNoteEn?: string;
}

/* Kombinuj sve module u jedan objekat */
export const ALL_CULTURES: Record<CultureSlug, CultureData> = {
  ...BERRY_CULTURES_PART1,
  ...BERRY_CULTURES_PART2,
  ...VEG_CULTURES_PART1,
  ...VEG_CULTURES_PART2,
  ...FLOWER_CULTURES,
} as Record<CultureSlug, CultureData>;

export function getCultureData(slug: CultureSlug): CultureData {
  return ALL_CULTURES[slug];
}

export function getAllCultureSlugs(): CultureSlug[] {
  return [
    'malina', 'kupina', 'borovnica', 'jagoda',
    'paradajz', 'krastavac', 'paprika', 'plavi-patlidzan', 'ruza'
  ];
}

export function getCulturePackages(slug: CultureSlug) {
  const packages = getPackagesForCulture(slug);
  // Keep the established larger open-top format as the first option for blueberries.
  if (slug === 'borovnica') packages.sort((a,b) => Number(b.id === 'open-top-22.5') - Number(a.id === 'open-top-22.5'));
  return packages;
}

export function getCultureMixTypes(slug: CultureSlug): CultureMixType[] {
  const data = getCultureData(slug);
  return data?.mixTypes || [];
}

export function getCulturesByGroup(group: CultureGroup): CultureData[] {
  return Object.values(ALL_CULTURES).filter(c => c.group === group);
}

/* Redosled za 3×3 mrežu */
export const cropOrder: readonly CultureSlug[] = [
  "malina",
  "kupina",
  "borovnica",
  "jagoda",
  "paradajz",
  "krastavac",
  "paprika",
  "plavi-patlidzan",
  "ruza",
] as const;

/* Grupe za prikaz */
export const cropGroups: Record<CultureSlug, CultureGroup> = {
  malina: "Bobičasto voće",
  kupina: "Bobičasto voće",
  borovnica: "Bobičasto voće",
  jagoda: "Bobičasto voće",
  paradajz: "Povrće",
  krastavac: "Povrće",
  paprika: "Povrće",
  "plavi-patlidzan": "Povrće",
  ruza: "Cveće",
};

/* Nazivi za prikaz */
export const cropNameMap: Record<CultureSlug, string> = {
  malina: "MALINA",
  kupina: "KUPINA",
  borovnica: "BOROVNICA",
  jagoda: "JAGODA",
  paradajz: "PARADAJZ",
  krastavac: "KRASTAVAC",
  paprika: "PAPRIKA",
  "plavi-patlidzan": "PLAVI PATLIDŽAN",
  ruza: "CVEĆE",
};