/* ─────────────────────────────────────────────────────────────
   INSA REMMY — Podaci za bobičasto voće (borovnica, jagoda)
   ───────────────────────────────────────────────────────────── */

import { CultureData, CultureSlug, CultureGroup, CultureIcon, CultureMixType } from './cultureData';
import { cultureIcons, cultureBags } from '../assets/substrate';

export const BERRY_CULTURES_PART2: Partial<Record<CultureSlug, CultureData>> = {
  borovnica: {
    slug: 'borovnica',
    name: 'BOROVNICA',
    nameAcc: 'borovnicu',
    group: 'Bobičasto voće',
    icon: 'berry',
    iconImage: cultureIcons.borovnica,
    bagImage: cultureBags.borovnica,
    mixTypes: ['Prosper', 'Prosper Plus'],
    mixDescription: 'Za višegodišnji uzgoj borovnice dostupne su mešavine Prosper i Prosper Plus u vrećama sa UV zaštitom. Prosper Plus obezbeđuje veću provetrenost.',
    mixDescriptionEn: 'Prosper and Prosper Plus mixes come in UV-resistant bags for long-term blueberry production. Prosper Plus provides greater aeration.',
    phRange: '5.5–6.5',
    ecRange: '< 0.2 mS/cm',
    plantingDensity: 'Predvidite 2–3 biljke/m² u posudama od 30–50 L. Razmak između redova je 2,5–3 m.',
    plantingDensityEn: 'Allow 2–3 plants/m² in 30–50 L containers, with 2.5–3 m between rows.',
    irrigationAdvice: 'Borovnica ima plitak koren. Navodnjavajte češće, manjim količinama vode, sistemom kap po kap.',
    irrigationAdviceEn: 'Blueberries have shallow roots. Use drip irrigation to deliver small amounts of water frequently.',
    fertigationAdvice: 'Borovnici odgovara kiselija sredina (pH 4,5–5,5). Koristite amonijačne oblike azota i redovno merite pH drenažne vode.',
    fertigationAdviceEn: 'Blueberries prefer acidic conditions (pH 4.5–5.5). Use ammonium forms of nitrogen and check drainage water pH regularly.',
    extraNote: 'Uskoro u ponudi INSA KMA Fields — borovnica sorte „Last Call”.',
    extraNoteEn: 'Coming soon to INSA KMA Fields — the “Last Call” blueberry variety.',
  },
  jagoda: {
    slug: 'jagoda',
    name: 'JAGODA',
    nameAcc: 'jagodu',
    group: 'Bobičasto voće',
    icon: 'berry',
    iconImage: cultureIcons.jagoda,
    bagImage: cultureBags.jagoda,
    mixTypes: ['Active', 'Active Plus'],
    mixDescription: 'Za jagodu možete izabrati Active za bolje zadržavanje vode ili Active Plus za veću provetrenost. Dimenzije vreća i raspored otvora za kapaljke dogovaramo sa vama.',
    mixDescriptionEn: 'Choose Active for greater water retention or Active Plus for more aeration. We can adapt bag dimensions and dripper spacing to your needs.',
    phRange: '5.5–6.5',
    ecRange: '< 0.2 mS/cm',
    plantingDensity: 'U horizontalne vreće dimenzija 100 × 15 × 8 cm sadite u dva reda, uz gustinu od 8–12 biljaka/m².',
    plantingDensityEn: 'Plant in two rows in 100 × 15 × 8 cm horizontal bags at a density of 8–12 plants/m².',
    irrigationAdvice: 'Jagoda ima plitak koren. Navodnjavajte je često, manjim količinama vode, sistemom kap po kap.',
    irrigationAdviceEn: 'Strawberries have shallow roots. Use drip irrigation to apply small amounts of water frequently.',
    fertigationAdvice: 'Tokom cvetanja i berbe obratite pažnju na snabdevanje kalijumom. Azot dodajte umereno, a pred berbu smanjite količinu.',
    fertigationAdviceEn: 'Monitor potassium supply during flowering and harvest. Apply nitrogen in moderation and reduce it before harvest.',
    extraNote: 'Horizontalne vreće od 12 L pogodne su za sadnju u redovima i celogodišnju proizvodnju.',
    extraNoteEn: 'Horizontal 12 L bags suit row planting and year-round production.',
  },
};