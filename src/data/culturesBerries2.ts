/* ─────────────────────────────────────────────────────────────
   INSA REMMY — Podaci za bobičasto voće (borovnica, jagoda)
   ───────────────────────────────────────────────────────────── */

import { CultureData, CultureSlug, CultureGroup, CultureIcon, CultureMixType } from './cultureData';

export const BERRY_CULTURES_PART2: Partial<Record<CultureSlug, CultureData>> = {
  borovnica: {
    slug: 'borovnica',
    name: 'BOROVNICA',
    nameAcc: 'borovnicu',
    group: 'Bobičasto voće',
    icon: 'berry',
    iconImage: '/src/assets/substrate/icons/borovnica.webp',
    bagImage: '/src/assets/substrate/bags/borovnica.webp',
    mixTypes: ['Prosper', 'Prosper+'],
    mixDescription: 'Prosper mešavina daje zdrav i stabilan medijum za rast borovnica (dugoročna kultura). Prosper+ za veću provetrenost. UV-otporne vreće za dužinu ciklusa. Ispran i dodatno ispran kokos.',
    mixDescriptionEn: 'Prosper mix provides healthy, stable medium for blueberry growth (perennial crop). Prosper+ for higher aeration. UV-resistant bags for full cycle duration. Washed and double-washed coir.',
    phRange: '5.5–6.5 (borovnica preferiše nize pH, idealno 4.5–5.5 — puferisanje prilagođeno)',
    ecRange: '< 0.3 mS/cm',
    plantingDensity: '2–3 biljake/m² u kontejnerima (30–50 L). Razmak redova 2.5–3 m.',
    plantingDensityEn: '2–3 plants/m² in containers (30–50 L). Row spacing 2.5–3 m.',
    irrigationAdvice: 'Borovnica ima plitak korenski sistem — često, malo navodnjavanje. Kiša i kapljivo navodnjavanje najbolje.',
    irrigationAdviceEn: 'Blueberry has shallow root system — frequent, light irrigation. Rain and drip irrigation best.',
    fertigationAdvice: 'Korišćite amonijak-line oblike azota za održavanje niskog pH. Redovno merite pH drenaže.',
    fertigationAdviceEn: 'Use ammonium-based nitrogen forms to maintain low pH. Regularly measure drainage pH.',
    extraNote: 'INSA KMA Fields uskoro nudi sortu borovnice "Last Call" — pratite našu ponudu.',
    extraNoteEn: 'INSA KMA Fields will soon offer blueberry variety "Last Call" — follow our offer.',
  },
  jagoda: {
    slug: 'jagoda',
    name: 'JAGODA',
    nameAcc: 'jagodu',
    group: 'Bobičasto voće',
    icon: 'berry',
    iconImage: '/src/assets/substrate/icons/jagoda.webp',
    bagImage: '/src/assets/substrate/bags/jagoda.webp',
    mixTypes: ['Activ', 'Activ+'],
    mixDescription: 'Dve mešavine za berbu jagoda tokom cele godine. Activ za povećano zadržavanje vode, Activ+ za veću provetrenost. Rupice za kapaljke, mešavine i dimenzije po dogovoru. Ispran i dodatno ispran kokos.',
    mixDescriptionEn: 'Two mixes for year-round strawberry harvest. Activ for increased water retention, Activ+ for higher aeration. Drip holes, mixes and dimensions by agreement. Washed and double-washed coir.',
    phRange: '5.5–6.5',
    ecRange: '< 0.3 mS/cm',
    plantingDensity: '8–12 biljaka/m² u horizontalnim vrećama (grow bag 100×15×8 cm). Dupla reda po vreći.',
    plantingDensityEn: '8–12 plants/m² in horizontal bags (grow bag 100×15×8 cm). Double rows per bag.',
    irrigationAdvice: 'Jagoda ima plitak koren — često navodnjavanje malim dozama. Kapljivo sistem obavezno.',
    irrigationAdviceEn: 'Strawberry has shallow roots — frequent irrigation with small doses. Drip system mandatory.',
    fertigationAdvice: 'Visok kalij u fazi cvatanja i berbe. Azot umereno tokom vegetacije, smanjiti pred berbu.',
    fertigationAdviceEn: 'High potassium during flowering and harvest. Moderate nitrogen during vegetation, reduce before harvest.',
    extraNote: 'Grow bag format 12 L idealan za rednu sadnju i berbu celem godinom.',
    extraNoteEn: '12 L grow bag format ideal for row planting and year-round harvest.',
  },
};