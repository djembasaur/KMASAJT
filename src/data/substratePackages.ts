/* ─────────────────────────────────────────────────────────────
   INSA ACTIVE PLUS — Pakovanja supstrata (BEZ CENA!)
   Izvor: G:\My Drive\INSA KMA\SUBSTRATE PICS\SUPSTRATE PAKOVANJA
   Stopa ekspanzije kokosovog treseta: ~12–15 L/kg
   ───────────────────────────────────────────────────────────── */

import {
  openTop75,
  openTop10,
  openTop225,
  growBag12,
  blockTreset5kg,
  blockCips5kg,
  blockVlakna5kg,
  blockTresetCips7l,
  starterCube1l,
} from "../assets/substrate";

export type SubstratePackage = {
  id: string;
  name: string;
  type: 'open-top' | 'grow-bag' | 'block' | 'starter-cube';
  image: string;
  dimensions: string;
  volumeLiters: string;
  ph: string;
  ec: string;
  composition: string;
  perPalletOrBox: string;
  cultures: string[];
  description: string;
  buffered: boolean;
  washed: 'single' | 'double' | 'unwashed';
};

export const SUBSTRATE_PACKAGES: SubstratePackage[] = [
  {
    id: 'open-top-7.5',
    name: 'Otvorena vreća — 7,5 L',
    type: 'open-top',
    image: openTop75,
    dimensions: '25×15×20 cm',
    volumeLiters: '±7,5 L',
    ph: '5.5–6.5',
    ec: '< 0.2 mS/cm',
    composition: '50% treset / 50% čips',
    perPalletOrBox: '920 kom/paleta',
    cultures: ['malina', 'kupina', 'borovnica', 'jagoda', 'paradajz', 'krastavac', 'paprika', 'plavi-patlidzan', 'ruza'],
    description: 'Pojačano puferisano, otvorena vreća od 7,5 L dostupna za različite kulture; izbor prema sistemu gajenja.',
    buffered: true,
    washed: 'double',
  },
  {
    id: 'open-top-10',
    name: 'Otvorena vreća — 10 L',
    type: 'open-top',
    image: openTop10,
    dimensions: '25×18×22 cm',
    volumeLiters: '±10 L',
    ph: '5.5–6.5',
    ec: '< 0.2 mS/cm',
    composition: '50% treset / 50% čips',
    perPalletOrBox: '750 kom/paleta',
    cultures: ['malina', 'kupina', 'borovnica', 'jagoda', 'paradajz', 'krastavac', 'paprika', 'plavi-patlidzan', 'ruza'],
    description: 'Pojačano puferisano, otvorena vreća od 10 L dostupna za različite kulture; izbor prema sistemu gajenja.',
    buffered: true,
    washed: 'double',
  },
  {
    id: 'open-top-22.5',
    name: 'Otvorena vreća — 22,5 L',
    type: 'open-top',
    image: openTop225,
    dimensions: '30×30×25 cm',
    volumeLiters: '±22,5 L',
    ph: '5.5–6.5',
    ec: '< 0.2 mS/cm',
    composition: '50% treset / 50% čips',
    perPalletOrBox: '380 kom/paleta',
    cultures: ['malina', 'kupina', 'borovnica', 'jagoda', 'paradajz', 'krastavac', 'paprika', 'plavi-patlidzan', 'ruza'],
    description: 'Pojačano puferisana, UV-otporna otvorena vreća od 22,5 L, dostupna za svih devet kultura; zapreminu birajte prema sistemu uzgoja.',
    buffered: true,
    washed: 'double',
  },
  {
    id: 'grow-bag-12',
    name: 'Horizontalna vreća za jagode i rednu sadnju — 12 L',
    type: 'grow-bag',
    image: growBag12,
    dimensions: '100×15×8 cm',
    volumeLiters: '±12 L',
    ph: '5.5–6.5',
    ec: '< 0.2 mS/cm',
    composition: '50% treset / 50% čips',
    perPalletOrBox: '595 kom/paleta',
    cultures: ['jagoda', 'paradajz', 'krastavac', 'paprika', 'plavi-patlidzan', 'ruza'],
    description: 'Pojačano puferisano, horizontalna vreća za rednu sadnju u plastenicima.',
    buffered: true,
    washed: 'double',
  },
  {
    id: 'block-treset-5kg',
    name: 'Blok od kokosovog treseta — 5 kg (75–80 L hidrirano)',
    type: 'block',
    image: blockTreset5kg,
    dimensions: '30×30×12 cm (±5 kg)',
    volumeLiters: '75–80 L hidrirano',
    ph: '5.5–6.5',
    ec: '< 0.2 mS/cm',
    composition: '100% treset',
    perPalletOrBox: 'Na paleti po dogovoru',
    cultures: ['borovnica', 'jagoda', 'paradajz', 'krastavac', 'paprika', 'plavi-patlidzan', 'ruza'],
    description: 'Pojačano puferisano, kompresovani blok za transport i skladištenje.',
    buffered: true,
    washed: 'double',
  },
  {
    id: 'block-cips-5kg',
    name: 'Blok od kokosovog čipsa — 5 kg (65–67 L hidrirano)',
    type: 'block',
    image: blockCips5kg,
    dimensions: '30×30×12 cm (±5 kg)',
    volumeLiters: '65–67 L hidrirano',
    ph: '5.5–6.5',
    ec: '< 0.2 mS/cm',
    composition: '100% kokosov čips',
    perPalletOrBox: 'Na paleti po dogovoru',
    cultures: ['borovnica', 'jagoda', 'paradajz', 'krastavac', 'paprika', 'plavi-patlidzan', 'ruza'],
    description: 'Pojačano puferisano, čips za bolju drenažu i aeraciju.',
    buffered: true,
    washed: 'double',
  },
  {
    id: 'block-vlakna-5kg',
    name: 'Blok od kokosovih vlakana — 5 kg (65 L hidrirano)',
    type: 'block',
    image: blockVlakna5kg,
    dimensions: '30×30×12 cm (±5 kg)',
    volumeLiters: '65 L hidrirano',
    ph: '5.5–6.5',
    ec: 'nije naveden (neoprana vlakna)',
    composition: '100% vlakna',
    perPalletOrBox: 'Na paleti po dogovoru',
    cultures: ['borovnica', 'jagoda', 'paradajz', 'krastavac', 'paprika', 'plavi-patlidzan', 'ruza'],
    description: 'Neopran, za drenažu i specijalne namene, visoka aeracija.',
    buffered: false,
    washed: 'unwashed',
  },
  {
    id: 'block-treset-cips-7l',
    name: 'Blok od kokosovog treseta i čipsa — 7 L',
    type: 'block',
    image: blockTresetCips7l,
    dimensions: '25×18×16 cm',
    volumeLiters: '±7 L',
    ph: '5.5–6.5',
    ec: '< 0.2 mS/cm',
    composition: '50% treset / 50% čips',
    perPalletOrBox: '920 kom/paleta',
    cultures: ['malina', 'kupina', 'jagoda', 'paradajz', 'krastavac', 'paprika', 'plavi-patlidzan', 'ruza'],
    description: 'Pojačano puferisano, mali blok za fleksibilnu upotrebu.',
    buffered: true,
    washed: 'double',
  },
  {
    id: 'starter-cube-1l',
    name: 'Kocka za rasad od kokosovog treseta sa dodatim hranivima — 1 L',
    type: 'starter-cube',
    image: starterCube1l,
    dimensions: '9×9×1,5 cm (70 g)',
    volumeLiters: '±1 L',
    ph: '5.5–6.5',
    ec: '< 0.2 mS/cm',
    composition: '100% treset',
    perPalletOrBox: '198 kom/kutija',
    cultures: ['malina', 'kupina', 'jagoda', 'paradajz', 'krastavac', 'paprika', 'plavi-patlidzan', 'ruza'],
    description: 'Dodatno ispran supstrat za setvu i proizvodnju rasada.',
    buffered: true,
    washed: 'double',
  },
];

export function getPackagesForCulture(cultureSlug: string): SubstratePackage[] {
  return SUBSTRATE_PACKAGES.filter((pkg) => pkg.cultures.includes(cultureSlug));
}

export function getPackagesByType(): Record<string, SubstratePackage[]> {
  const grouped: Record<string, SubstratePackage[]> = {};
  for (const pkg of SUBSTRATE_PACKAGES) {
    if (!grouped[pkg.type]) grouped[pkg.type] = [];
    grouped[pkg.type].push(pkg);
  }
  return grouped;
}

