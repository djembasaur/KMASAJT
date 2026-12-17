/* ─────────────────────────────────────────────────────────────
   INSA REMMY — Podaci za povrće (paprika, plavi patlidžan)
   ───────────────────────────────────────────────────────────── */

import { CultureData, CultureSlug, CultureGroup, CultureIcon, CultureMixType } from './cultureData';
import { cultureIcons, cultureBags } from '../assets/substrate';

export const VEG_CULTURES_PART2: Partial<Record<CultureSlug, CultureData>> = {
  paprika: {
    slug: 'paprika',
    name: 'PAPRIKA',
    nameAcc: 'papriku',
    group: 'Povrće',
    icon: 'sun',
    iconImage: cultureIcons.paprika,
    bagImage: cultureBags.paprika,
    mixTypes: ['Active', 'Active Plus'],
    mixDescription: 'Mešavina usitnjenog kokosovog čipsa i sitnih čestica kokosa omogućava dobru drenažu. Sastav prilagođavamo uslovima gajenja paprike.',
    mixDescriptionEn: 'Crushed coir chips and pith provide good drainage. We adjust the mix to suit your pepper growing conditions.',
    phRange: '5.5–6.5',
    ecRange: '< 0.2 mS/cm',
    plantingDensity: 'Predvidite 2,5–3,5 biljaka/m². Papriku možete saditi u dva reda u horizontalnim vrećama ili pojedinačno u otvorenim vrećama.',
    plantingDensityEn: 'Allow 2.5–3.5 plants/m². Plant peppers in double rows in horizontal bags or individually in open-top bags.',
    irrigationAdvice: 'Paprika ima dublji koren od krastavca. Navodnjavajte ređe, većim količinama vode, i pratite očitavanja tenziometra.',
    irrigationAdviceEn: 'Peppers have deeper roots than cucumbers. Irrigate less often with more water per application and monitor tensiometer readings.',
    fertigationAdvice: 'Uskladite unos azota, fosfora i kalijuma. Tokom berbe posebno pratite snabdevanje kalijumom i kalcijumom. EC hranljivog rastvora je 1,8–2,8 mS/cm.',
    fertigationAdviceEn: 'Balance nitrogen, phosphorus and potassium. Monitor potassium and calcium supply during harvest. Nutrient solution EC is 1.8–2.8 mS/cm.',
    extraNote: 'Usitnjeni kokosov čips poboljšava drenažu.',
    extraNoteEn: 'Crushed coir chips improve drainage.',
  },
  'plavi-patlidzan': {
    slug: 'plavi-patlidzan',
    name: 'PLAVI PATLIDŽAN',
    nameAcc: 'plavi patlidžan',
    group: 'Povrće',
    icon: 'leaf',
    iconImage: cultureIcons['plavi-patlidzan'],
    bagImage: cultureBags['plavi-patlidzan'],
    mixTypes: ['Active', 'Active Plus'],
    mixDescription: 'Odnos sitnih čestica kokosa, čipsa i vlakana prilagođavamo potrebama patlidžana kako bi koren imao dovoljno vazduha i posle zalivanja.',
    mixDescriptionEn: 'We adjust the proportions of coir pith, chips and fibres to keep aubergine roots well aerated after watering.',
    phRange: '5.5–6.5',
    ecRange: '< 0.2 mS/cm',
    plantingDensity: 'Predvidite 2–2,5 biljaka/m². Biljke vodite na jednu ili dve stabljike.',
    plantingDensityEn: 'Allow 2–2.5 plants/m² and train each plant to one or two stems.',
    irrigationAdvice: 'Patlidžan bolje podnosi sušu od krastavca, ali za kvalitetan plod važna je ravnomerna vlažnost. Navodnjavajte 4–8 puta dnevno.',
    irrigationAdviceEn: 'Aubergines tolerate drought better than cucumbers, but even moisture is important for fruit quality. Irrigate 4–8 times a day.',
    fertigationAdvice: 'Za boju i čvrstoću ploda važni su kalijum i kalcijum. U punoj berbi EC hranljivog rastvora je 2,0–3,0 mS/cm.',
    fertigationAdviceEn: 'Potassium and calcium support fruit colour and firmness. Nutrient solution EC at peak harvest is 2.0–3.0 mS/cm.',
    extraNote: 'Izbegavajte sabijanje supstrata kako bi koren imao dovoljno vazduha.',
    extraNoteEn: 'Avoid compacting the substrate to keep roots well aerated.',
  },
};