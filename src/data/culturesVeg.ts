/* ─────────────────────────────────────────────────────────────
   INSA REMMY — Podaci za povrće (paradajz, krastavac)
   ───────────────────────────────────────────────────────────── */

import { CultureData, CultureSlug, CultureGroup, CultureIcon, CultureMixType } from './cultureData';
import { cultureIcons, cultureBags } from '../assets/substrate';

export const VEG_CULTURES_PART1: Partial<Record<CultureSlug, CultureData>> = {
  paradajz: {
    slug: 'paradajz',
    name: 'PARADAJZ',
    nameAcc: 'paradajz',
    group: 'Povrće',
    icon: 'sun',
    iconImage: cultureIcons.paradajz,
    bagImage: cultureBags.paradajz,
    mixTypes: ['Active', 'Active Plus'],
    mixDescription: 'Odnos sitnih čestica kokosa, kokosovog čipsa i sečenih vlakana prilagođavamo uslovima proizvodnje paradajza. Pakovanje birate prema sistemu gajenja.',
    mixDescriptionEn: 'We adjust the proportions of coir pith, chips and cut fibres to your tomato growing conditions. Choose a pack size to suit your growing system.',
    phRange: '5.5–6.5',
    ecRange: '< 0.2 mS/cm',
    plantingDensity: 'U zavisnosti od sistema gajenja, predvidite 2,5–3,5 biljaka/m² i vodite svaku biljku na jednu ili dve stabljike.',
    plantingDensityEn: 'Allow 2.5–3.5 plants/m², trained to one or two stems, depending on your growing system.',
    irrigationAdvice: 'Održavajte ujednačenu vlažnost supstrata. Navodnjavajte 8–12 puta dnevno manjim količinama vode i pratite udeo drenažne vode (20–30%).',
    irrigationAdviceEn: 'Maintain even moisture by irrigating in small amounts 8–12 times a day. Aim for 20–30% drainage.',
    fertigationAdvice: 'Za kvalitet ploda važni su kalijum i kalcijum. Dovoljno kalcijuma pomaže u sprečavanju vršne truleži. EC hranljivog rastvora u punoj berbi iznosi 1,5–3,0 mS/cm.',
    fertigationAdviceEn: 'Potassium and calcium are important for fruit quality. Adequate calcium helps prevent blossom-end rot. Nutrient solution EC at peak harvest is 1.5–3.0 mS/cm.',
    extraNote: 'U zavisnosti od sistema gajenja, izaberite horizontalne ili otvorene vreće.',
    extraNoteEn: 'Choose horizontal or open-top bags to suit your growing system.',
  },
  krastavac: {
    slug: 'krastavac',
    name: 'KRASTAVAC',
    nameAcc: 'krastavac',
    group: 'Povrće',
    icon: 'drop',
    iconImage: cultureIcons.krastavac,
    bagImage: cultureBags.krastavac,
    mixTypes: ['Active', 'Active Plus'],
    mixDescription: 'Za salatni krastavac i kornišone prilagođavamo odnos sitnih čestica, čipsa i vlakana potrebama biljke za vodom i vazduhom.',
    mixDescriptionEn: 'For slicing and pickling cucumbers, we adjust the proportions of coir pith, chips and fibres to balance moisture and aeration.',
    phRange: '5.5–6.5',
    ecRange: '< 0.2 mS/cm',
    plantingDensity: 'Pri vertikalnom uzgoju na jednoj stabljici predvidite 2–3 biljke/m².',
    plantingDensityEn: 'Allow 2–3 plants/m² when training plants vertically to a single stem.',
    irrigationAdvice: 'Krastavac brzo raste i zahteva dosta vode. Navodnjavajte 6–10 puta dnevno da biste sprečili isušivanje supstrata.',
    irrigationAdviceEn: 'Cucumbers grow quickly and need plenty of water. Irrigate 6–10 times a day to prevent the substrate from drying out.',
    fertigationAdvice: 'Azot dodajte umereno. Za kvalitet i čvrstoću ploda važni su kalijum i kalcijum. EC hranljivog rastvora je 1,5–2,5 mS/cm.',
    fertigationAdviceEn: 'Apply nitrogen in moderation. Potassium and calcium support fruit quality and firmness. Nutrient solution EC is 1.5–2.5 mS/cm.',
    extraNote: 'Dostupne su horizontalne vreće od 12 L i otvorene vreće.',
    extraNoteEn: 'Choose from 12 L horizontal bags and open-top bags.',
  },
};