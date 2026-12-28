/* ─────────────────────────────────────────────────────────────
   INSA ACTIVE PLUS — Podaci za bobičasto voće (malina, kupina)
   ───────────────────────────────────────────────────────────── */

import { CultureData, CultureSlug, CultureGroup, CultureIcon, CultureMixType } from './cultureData';
import { cultureIcons, cultureBags } from '../assets/substrate';

export const BERRY_CULTURES_PART1: Partial<Record<CultureSlug, CultureData>> = {
  malina: {
    slug: 'malina',
    name: 'MALINA',
    nameAcc: 'malinu',
    group: 'Bobičasto voće',
    icon: 'berry',
    iconImage: cultureIcons.malina,
    bagImage: cultureBags.malina,
    mixTypes: ['INSA ACTIVE PLUS'],
    mixDescription: 'INSA ACTIVE PLUS za malinu je mešavina kokosovog treseta i čipsa. Sitniji treset zadržava vodu, a čips doprinosi aeraciji i drenaži. Prilagodite zalivanje formatu i razvoju korena.',
    mixDescriptionEn: 'INSA ACTIVE PLUS raspberry formats blend coir pith and chips. Fine pith retains moisture; coarse chips support aeration and drainage. Match irrigation to the format and root development.',
    phRange: '5.5–6.5',
    ecRange: '< 0.2 mS/cm',
    plantingDensity: 'Idealno je 2–3 sadnice po dužnom metru reda. Za gustinu po m² broj biljaka podelite površinom zasada u m². Za izbor razmaka uzmite u obzir sortu, širinu redova i broj biljaka po vreći.',
    plantingDensityEn: 'Ideally, plant 2–3 plants per linear metre of row. For density per m², divide plant count by the growing area in m². Consider variety, row width and plants per bag when choosing spacing.',
    irrigationAdvice: 'Pri kapilarnom navodnjavanju pratite vlažnost supstrata tenziometrom i izbegavajte prekomerno zalivanje.',
    irrigationAdviceEn: 'For capillary irrigation, monitor substrate moisture with a tensiometer and avoid overwatering.',
    fertigationAdvice: 'Stabilan pH (5,5–6,5) i nizak EC supstrata (< 0,2 mS/cm) olakšavaju preciznu prihranu. Program fertirigacije prilagodite fazi razvoja biljke.',
    fertigationAdviceEn: 'A stable pH of 5.5–6.5 and substrate EC below 0.2 mS/cm make precise nutrient management easier. Adjust fertigation to the growth stage.',
    extraNote: 'U ponudi su i sertifikovane sadnice maline sorti Ofelia SO, Dolomia Plus i Enrosadira iz Holandije.',
    extraNoteEn: 'We also offer certified Ofelia SO, Dolomia Plus and Enrosadira raspberry plants from the Netherlands.',
  },
  kupina: {
    slug: 'kupina',
    name: 'KUPINA',
    nameAcc: 'kupinu',
    group: 'Bobičasto voće',
    icon: 'berry',
    iconImage: cultureIcons.kupina,
    bagImage: cultureBags.kupina,
    mixTypes: ['INSA ACTIVE PLUS'],
    mixDescription: 'INSA ACTIVE PLUS za kupinu kombinuje kokosov treset i čips radi ravnoteže vlage i vazduha u zoni korena. Planirajte zalivanje prema zapremini pakovanja.',
    mixDescriptionEn: 'INSA ACTIVE PLUS for blackberry combines coir pith and chips to balance moisture and air in the root zone. Plan irrigation for the selected volume.',
    phRange: '5.5–6.5',
    ecRange: '< 0.2 mS/cm',
    plantingDensity: 'Predvidite 2–3 sadnice po dužnom metru reda i ostavite dovoljno prostora za razvoj izdanaka.',
    plantingDensityEn: 'Allow 2–3 plants per linear metre of row and leave room for cane development.',
    irrigationAdvice: 'Kupina je osetljiva na višak vode u zoni korena. Pratite vlažnost supstrata i navodnjavajte rano ujutru.',
    irrigationAdviceEn: 'Blackberries are sensitive to excess moisture around the roots. Monitor substrate moisture and irrigate in the early morning.',
    fertigationAdvice: 'Niska vrednost EC supstrata olakšava kontrolu prihrane. Tokom berbe obratite pažnju na snabdevanje kalijumom.',
    fertigationAdviceEn: 'Low substrate EC makes nutrient management easier. Monitor potassium supply during harvest.',
    extraNote: 'Vreće sa UV zaštitom namenjene su višegodišnjoj upotrebi.',
    extraNoteEn: 'UV-resistant bags are designed for several seasons of use.',
  },
};