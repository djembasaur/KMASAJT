/* ─────────────────────────────────────────────────────────────
   INSA REMMY — Podaci za bobičasto voće (malina, kupina)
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
    mixTypes: ['Active', 'Active Plus'],
    mixDescription: 'Mešavina Active zadržava više vode, dok Active Plus obezbeđuje bolju provetrenost korena. Obe mešavine sadrže ispran kokosov supstrat.',
    mixDescriptionEn: 'Active retains more water, while Active Plus provides better root aeration. Both mixes use washed coir.',
    phRange: '5.5–6.5',
    ecRange: '< 0.2 mS/cm',
    plantingDensity: 'Idealno je 2–3 sadnice po dužnom metru reda. Za gustinu po m² broj biljaka podelite površinom zasada u m². Za izbor razmaka uzmite u obzir sortu, širinu redova i broj biljaka po vreći.',
    plantingDensityEn: 'Ideally, plant 2–3 plants per linear metre of row. For density per m², divide plant count by the growing area in m². Consider variety, row width and plants per bag when choosing spacing.',
    irrigationAdvice: 'Pri kapilarnom navodnjavanju pratite vlažnost supstrata tenziometrom i izbegavajte prekomerno zalivanje.',
    irrigationAdviceEn: 'For capillary irrigation, monitor substrate moisture with a tensiometer and avoid overwatering.',
    fertigationAdvice: 'Stabilan pH (5,5–6,5) i nizak EC supstrata (< 0,2 mS/cm) olakšavaju preciznu prihranu. Program fertirigacije prilagodite fazi razvoja biljke.',
    fertigationAdviceEn: 'A stable pH of 5.5–6.5 and substrate EC below 0.2 mS/cm make precise nutrient management easier. Adjust fertigation to the growth stage.',
    extraNote: 'U ponudi su i sertifikovane sadnice maline sorti Enrosadira® i Ofelia® iz Holandije.',
    extraNoteEn: 'We also offer certified Enrosadira® and Ofelia® raspberry plants from the Netherlands.',
  },
  kupina: {
    slug: 'kupina',
    name: 'KUPINA',
    nameAcc: 'kupinu',
    group: 'Bobičasto voće',
    icon: 'berry',
    iconImage: cultureIcons.kupina,
    bagImage: cultureBags.kupina,
    mixTypes: ['Active Plus'],
    mixDescription: 'Mešavina Active Plus zadržava manje vode i omogućava bolju razmenu vazduha u zoni korena.',
    mixDescriptionEn: 'Active Plus retains less water and improves air circulation around the roots.',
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