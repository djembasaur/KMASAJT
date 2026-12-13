/* ─────────────────────────────────────────────────────────────
   INSA REMMY — Podaci za bobičasto voće (malina, kupina)
   ───────────────────────────────────────────────────────────── */

import { CultureData, CultureSlug, CultureGroup, CultureIcon, CultureMixType } from './cultureData';

export const BERRY_CULTURES_PART1: Partial<Record<CultureSlug, CultureData>> = {
  malina: {
    slug: 'malina',
    name: 'MALINA',
    nameAcc: 'malinu',
    group: 'Bobičasto voće',
    icon: 'berry',
    iconImage: '/src/assets/substrate/icons/malina.webp',
    bagImage: '/src/assets/substrate/bags/malina.webp',
    mixTypes: ['Activ', 'Activ+'],
    mixDescription: 'Activ mešavina sa povećanim kapacitetom zadržavanja vode i nižom provetrenošću, posebno pogodna za berbu malina. Activ+ mešavina za proizvođače kojima je potrebna veća provetrenost. Nudimo ispran i dodatno ispran kokos.',
    mixDescriptionEn: 'Activ mix with increased water retention and lower aeration, especially suitable for raspberry harvest. Activ+ mix for producers needing higher aeration. We offer washed and double-washed coir.',
    phRange: '5.5–6.5',
    ecRange: '< 0.3 mS/cm',
    plantingDensity: '4–6 biljaka/m² u intenzivnim sistemima (plastenik, protivgradna zaštita). U zavisnosti od sorte i mehanizacije.',
    plantingDensityEn: '4–6 plants/m² in intensive systems (greenhouse, hail protection). Depending on variety and machinery.',
    irrigationAdvice: 'Redovno navodnjavanje sa capillary sistemom. Kokos zadržava vlagu dobro — pratite tensiometre. Izbegavajte prekomerno zalivanje.',
    irrigationAdviceEn: 'Regular irrigation with capillary system. Coir retains moisture well — monitor tensiometers. Avoid overwatering.',
    fertigationAdvice: 'Stabilan pH 5.5–6.5 i EC < 0.3 mS/cm od prvog dana omogućavaju preciznu fertirigaciju. Program fertirigacije prilagođavajte fazi vegetacije.',
    fertigationAdviceEn: 'Stable pH 5.5–6.5 and EC < 0.3 mS/cm from day one enable precise fertigation. Adjust fertigation program to vegetation phase.',
    extraNote: 'INSA KMA Fields nudi i premium sadnice maline Enrosadira® i Ofelia® iz Holandije.',
    extraNoteEn: 'INSA KMA Fields also offers premium raspberry plants Enrosadira® and Ofelia® from the Netherlands.',
  },
  kupina: {
    slug: 'kupina',
    name: 'KUPINA',
    nameAcc: 'kupinu',
    group: 'Bobičasto voće',
    icon: 'berry',
    iconImage: '/src/assets/substrate/icons/kupina.webp',
    bagImage: '/src/assets/substrate/bags/kupina.webp',
    mixTypes: ['Activ+'],
    mixDescription: 'Activ+ mešavina sa većom provetrenošću i nižom sposobnošću zadržavanja vode. Idealna drenaža i zadržavanje vlage za stabilan koren i krupne, sočne plodove. Ispran i dodatno ispran kokos.',
    mixDescriptionEn: 'Activ+ mix with higher aeration and lower water retention. Ideal drainage and moisture retention for stable roots and large, juicy fruits. Washed and double-washed coir.',
    phRange: '5.5–6.5',
    ecRange: '< 0.3 mS/cm',
    plantingDensity: '3–5 biljaka/m². Kupina zahteva više prostora za razvijanje izdanaka.',
    plantingDensityEn: '3–5 plants/m². Blackberry requires more space for cane development.',
    irrigationAdvice: 'Kupina je osjetljiva na vlažnost korena. Koristite senzore za vlagu tla. Navodnjavanje ranim jutrom.',
    irrigationAdviceEn: 'Blackberry is sensitive to root moisture. Use soil moisture sensors. Irrigate early morning.',
    fertigationAdvice: 'Niska EC vrijednost omogućava kontrolisanu ishranu. Povećajte kalij u fazi berbe za kvalitet ploda.',
    fertigationAdviceEn: 'Low EC value enables controlled nutrition. Increase potassium during harvest phase for fruit quality.',
    extraNote: 'Vreće sa UV zaštitom za višegodišnju upotrebu.',
    extraNoteEn: 'Bags with UV protection for multi-year use.',
  },
};