/* ─────────────────────────────────────────────────────────────
   INSA REMMY — Podaci za povrće (paradajz, krastavac)
   ───────────────────────────────────────────────────────────── */

import { CultureData, CultureSlug, CultureGroup, CultureIcon, CultureMixType } from './cultureData';

export const VEG_CULTURES_PART1: Partial<Record<CultureSlug, CultureData>> = {
  paradajz: {
    slug: 'paradajz',
    name: 'PARADAJZ',
    nameAcc: 'paradajz',
    group: 'Povrće',
    icon: 'sun',
    iconImage: '/src/assets/substrate/icons/paradajz.webp',
    bagImage: '/src/assets/substrate/bags/paradajz.webp',
    mixTypes: ['Activ', 'Activ+'],
    mixDescription: 'Širok izbor mešavina: kokosova prašina (pith), čipsovi i sečena vlakna u prilagodljivom odnosu. Niska EC vrednost pogodna baš za paradajz. Formati pakovanja po dogovoru.',
    mixDescriptionEn: 'Wide range of mixes: coir pith, chips and cut fibers in adjustable ratio. Low EC value suitable for tomato. Packaging formats by agreement.',
    phRange: '5.5–6.5',
    ecRange: '< 0.3 mS/cm',
    plantingDensity: '2.5–3.5 biljke/m² (1–2 stabljike po biljci). Gustina zavisi od sistema uzgoja.',
    plantingDensityEn: '2.5–3.5 plants/m² (1–2 stems per plant). Density depends on growing system.',
    irrigationAdvice: 'Paradajz zahteva stalnu vlažnost — navodnjavanje 8–12 puta dnevno mali dozama. Pratite drenaž (cilj 20–30%).',
    irrigationAdviceEn: 'Tomato requires constant moisture — irrigate 8–12 times daily in small doses. Monitor drainage (target 20–30%).',
    fertigationAdvice: 'Visok kalij i kalcijum za prevenciju blossom-end rot. EC raste sa fazom: 1.5–3.0 mS/cm u punoj berbi.',
    fertigationAdviceEn: 'High potassium and calcium for blossom-end rot prevention. EC increases with phase: 1.5–3.0 mS/cm at full harvest.',
    extraNote: 'Vreće za redove (grow bag) i otvorene vreće (open top) po sistemu gajenja.',
    extraNoteEn: 'Grow bags and open top bags depending on growing system.',
  },
  krastavac: {
    slug: 'krastavac',
    name: 'KRASTAVAC',
    nameAcc: 'krastavac',
    group: 'Povrće',
    icon: 'drop',
    iconImage: '/src/assets/substrate/icons/krastavac.webp',
    bagImage: '/src/assets/substrate/bags/krastavac.webp',
    mixTypes: ['Activ', 'Activ+'],
    mixDescription: 'Mešavine prilagodljive klimi i sistemu gajenja — za salatne i kornišon sorte. Kombinacija prašine, čipsova i vlakana. Niska EC, različiti nivoi zadržavanja vode i provetrenosti.',
    mixDescriptionEn: 'Mixes adaptable to climate and growing system — for slicing and pickling varieties. Combination of pith, chips and fibers. Low EC, various water retention and aeration levels.',
    phRange: '5.5–6.5',
    ecRange: '< 0.3 mS/cm',
    plantingDensity: '2–3 biljke/m² (jednostabljično vodenje). Vertikalni sistem uzgoja.',
    plantingDensityEn: '2–3 plants/m² (single stem management). Vertical growing system.',
    irrigationAdvice: 'Krastavac brzo raste — visoka potražnja za vodom. Navodnjavanje 6–10 puta dnevno. Izbegavajte stres od suše.',
    irrigationAdviceEn: 'Cucumber grows fast — high water demand. Irrigate 6–10 times daily. Avoid drought stress.',
    fertigationAdvice: 'Umereni azot, visok kalij za kvalitet ploda. Kalcijum za čvrstoću. EC 1.5–2.5 mS/cm.',
    fertigationAdviceEn: 'Moderate nitrogen, high potassium for fruit quality. Calcium for firmness. EC 1.5–2.5 mS/cm.',
    extraNote: 'Grow bag 12 L i otvorene vreće po potrebi.',
    extraNoteEn: '12 L grow bag and open top bags as needed.',
  },
};