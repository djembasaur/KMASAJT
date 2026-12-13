/* ─────────────────────────────────────────────────────────────
   INSA REMMY — Podaci za povrće (paprika, plavi patlidžan)
   ───────────────────────────────────────────────────────────── */

import { CultureData, CultureSlug, CultureGroup, CultureIcon, CultureMixType } from './cultureData';

export const VEG_CULTURES_PART2: Partial<Record<CultureSlug, CultureData>> = {
  paprika: {
    slug: 'paprika',
    name: 'PAPRIKA',
    nameAcc: 'papriku',
    group: 'Povrće',
    icon: 'sun',
    iconImage: '/src/assets/substrate/icons/paprika.webp',
    bagImage: '/src/assets/substrate/bags/paprika.webp',
    mixTypes: ['Activ', 'Activ+'],
    mixDescription: 'Paprika bolje uspeva u drobljenim čipsovima i prašini. Mešavine prilagodljivog sastava. Bez korova i bolesti zahvaljujući ispranim sirovinama. Niska EC.',
    mixDescriptionEn: 'Pepper performs better in crushed chips and pith. Mixes with adjustable composition. Weed and disease free thanks to washed raw materials. Low EC.',
    phRange: '5.5–6.5',
    ecRange: '< 0.3 mS/cm',
    plantingDensity: '2.5–3.5 biljke/m². Dvostruki red u vreći (grow bag) ili open-top.',
    plantingDensityEn: '2.5–3.5 plants/m². Double row in bag (grow bag) or open-top.',
    irrigationAdvice: 'Paprika ima dublji koren od krastavca — manje česta, veće doze navodnjavanja. Pratite tensiometre.',
    irrigationAdviceEn: 'Pepper has deeper roots than cucumber — less frequent, larger irrigation doses. Monitor tensiometers.',
    fertigationAdvice: 'Ravnoteža N-P-K sa naglaskom na K u fazi berbe. Kalcijum za prevenciju rađanja. EC 1.8–2.8 mS/cm.',
    fertigationAdviceEn: 'Balanced N-P-K with emphasis on K during harvest. Calcium for cracking prevention. EC 1.8–2.8 mS/cm.',
    extraNote: 'Drobljeni čipsovi poboljšavaju drenazu za papriku.',
    extraNoteEn: 'Crushed chips improve drainage for pepper.',
  },
  'plavi-patlidzan': {
    slug: 'plavi-patlidzan',
    name: 'PLAVI PATLIDŽAN',
    nameAcc: 'plavi patlidžan',
    group: 'Povrće',
    icon: 'leaf',
    iconImage: '/src/assets/substrate/icons/patlidzan.webp',
    bagImage: '/src/assets/substrate/bags/patlidzan.webp',
    mixTypes: ['Activ', 'Activ+'],
    mixDescription: 'Kokosova prašina zadržava visoku provetrenost čak i kod punog zasićenja vodom. Mešavine po vašim potrebama — prašina, čipsovi, vlakna. Niska EC.',
    mixDescriptionEn: 'Coir pith maintains high aeration even at full water saturation. Mixes to your needs — pith, chips, fibers. Low EC.',
    phRange: '5.5–6.5',
    ecRange: '< 0.3 mS/cm',
    plantingDensity: '2–2.5 biljke/m². Jednostabljično ili dvostruko vodenje.',
    plantingDensityEn: '2–2.5 plants/m². Single or double stem management.',
    irrigationAdvice: 'Patlidžan toleriše sušu bolje nego krastavac, ali za kvalitet ploda treba stalna vlažnost. 4–8 navodnjavanja dnevno.',
    irrigationAdviceEn: 'Eggplant tolerates drought better than cucumber, but constant moisture needed for fruit quality. 4–8 irrigations daily.',
    fertigationAdvice: 'Visok kalij za boju i čvrstoću ploda. Kalcijum obavezan. EC 2.0–3.0 mS/cm u punoj berbi.',
    fertigationAdviceEn: 'High potassium for fruit color and firmness. Calcium mandatory. EC 2.0–3.0 mS/cm at full harvest.',
    extraNote: 'Provetrenost ključna — izbegavajte kompaktiranje supstrata.',
    extraNoteEn: 'Aeration crucial — avoid substrate compaction.',
  },
};