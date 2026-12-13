/* ─────────────────────────────────────────────────────────────
   INSA REMMY — Podaci za cveće (ruža)
   ───────────────────────────────────────────────────────────── */

import { CultureData, CultureSlug, CultureGroup, CultureIcon, CultureMixType } from './cultureData';
import { cultureIcons, cultureBags } from '../assets/substrate';

export const FLOWER_CULTURES: Partial<Record<CultureSlug, CultureData>> = {
  ruza: {
    slug: 'ruza',
    name: 'RUŽA',
    nameAcc: 'ružu',
    group: 'Cveće',
    icon: 'flower',
    iconImage: cultureIcons.ruza,
    bagImage: cultureBags.ruza,
    mixTypes: ['Blossom', 'Blossom+'],
    mixDescription: 'Blossom mešavina za biljke u cvatu — povećana provetrenost, bolja drenaža, jači koren. Blossom+ za veću provetrenost. Ispran i dodatno ispran kokos. Nema korova oko leja.',
    mixDescriptionEn: 'Blossom mix for flowering plants — increased aeration, better drainage, stronger roots. Blossom+ for higher aeration. Washed and double-washed coir. No weeds around cuttings.',
    phRange: '5.5–6.5',
    ecRange: '< 0.3 mS/cm',
    plantingDensity: 'Po sistemu gajenja (kontejneri, saksije, hidroponika). Obično 20–40 biljaka/m² u kontejnerima.',
    plantingDensityEn: 'Per growing system (containers, pots, hydroponics). Usually 20–40 plants/m² in containers.',
    irrigationAdvice: 'Ruža je osjetljiva na prekomerno vlaženje — drenaža ključna. Navodnjavanje po evapotranspiraciji. Izbegavajte mokro lišće.',
    irrigationAdviceEn: 'Rose sensitive to overwatering — drainage crucial. Irrigation per evapotranspiration. Avoid wet foliage.',
    fertigationAdvice: 'Specifični program za cveće — viši mikroelementi (Fe, Mg). EC 1.2–2.0 mS/cm. pH stabilnost kritična za upijanje željeza.',
    fertigationAdviceEn: 'Specific program for flowers — higher microelements (Fe, Mg). EC 1.2–2.0 mS/cm. pH stability critical for iron uptake.',
    extraNote: 'Blossom mešavina osmišljena za izazove cvećarstva.',
    extraNoteEn: 'Blossom mix designed for floriculture challenges.',
  },
};