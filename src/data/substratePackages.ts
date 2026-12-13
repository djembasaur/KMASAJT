/* ─────────────────────────────────────────────────────────────
   INSA REMMY — Pakovanja supstrata (BEZ CENA!)
   Izvor: G:\My Drive\INSA KMA\SUBSTRATE PICS\SUPSTRATE PAKOVANJA
   Stopa ekspanzije kokosovog treseta: ~12–15 L/kg
   ───────────────────────────────────────────────────────────── */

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
    id: 'open-top-7.5-9.4',
    name: 'Otvorena vreća za maline — 7,5 L / 9,4 L (Open top bag)',
    type: 'open-top',
    image: '/src/assets/substrate/packages/open-top-7.5-9.4.webp',
    dimensions: '25×15×20 (+5 cm)',
    volumeLiters: '±7,5 L (±9,4 L)',
    ph: '5.5–6.5',
    ec: '< 0.3 mS/cm',
    composition: '50% treset / 50% čips',
    perPalletOrBox: '920 kom/paleta',
    cultures: ['malina', 'kupina'],
    description: 'Pojačano puferisano, idealno za maline i kupine u kontejnerskoj proizvodnji.',
    buffered: true,
    washed: 'double',
  },
  {
    id: 'open-top-10',
    name: 'Otvorena vreća za maline — 10 L (Open top bag)',
    type: 'open-top',
    image: '/src/assets/substrate/packages/open-top-10.webp',
    dimensions: '25×18×22 cm',
    volumeLiters: '±10 L',
    ph: '5.5–6.5',
    ec: '< 0.3 mS/cm',
    composition: '50% treset / 50% čips',
    perPalletOrBox: '750 kom/paleta',
    cultures: ['malina', 'kupina'],
    description: 'Pojačano puferisano, veći format za intenzivnu malinarsku proizvodnju.',
    buffered: true,
    washed: 'double',
  },
  {
    id: 'open-top-22.5',
    name: 'Otvorena vreća za borovnice — 22,5 L (Open top bag)',
    type: 'open-top',
    image: '/src/assets/substrate/packages/open-top-22.5.webp',
    dimensions: '30×30×25 cm',
    volumeLiters: '±22,5 L',
    ph: '5.5–6.5',
    ec: '< 0.3 mS/cm',
    composition: '50% treset / 50% čips',
    perPalletOrBox: '380 kom/paleta',
    cultures: ['borovnica'],
    description: 'Pojačano puferisano, UV-otporne vreće za dugoročnu borovničarsku proizvodnju.',
    buffered: true,
    washed: 'double',
  },
  {
    id: 'grow-bag-12',
    name: 'Horizontalna vreća za jagode i rednu sadnju — 12 L (Grow bag)',
    type: 'grow-bag',
    image: '/src/assets/substrate/packages/grow-bag-12.webp',
    dimensions: '100×15×8 cm',
    volumeLiters: '±12 L',
    ph: '5.5–6.5',
    ec: '< 0.3 mS/cm',
    composition: '50% treset / 50% čips',
    perPalletOrBox: '595 kom/paleta',
    cultures: ['jagoda', 'paradajz', 'krastavac', 'paprika', 'plavi-patlidzan', 'ruza'],
    description: 'Pojačano puferisano, lay-flat format za rednu sadnju u plastenicima.',
    buffered: true,
    washed: 'double',
  },
  {
    id: 'block-treset-5kg',
    name: 'Blok Kokosov treset — 5 kg (75–80 L hidrirano)',
    type: 'block',
    image: '/src/assets/substrate/packages/block-treset-5kg.webp',
    dimensions: '30×30×12 cm (±5 kg)',
    volumeLiters: '75–80 L hidrirano',
    ph: '5.5–6.5',
    ec: '< 0.3 mS/cm',
    composition: '100% treset',
    perPalletOrBox: 'Na paleti po dogovoru',
    cultures: ['borovnica', 'jagoda', 'paradajz', 'krastavac', 'paprika', 'plavi-patlidzan', 'ruza'],
    description: 'Pojačano puferisano, kompresovani blok za transport i skladištenje.',
    buffered: true,
    washed: 'double',
  },
  {
    id: 'block-cips-5kg',
    name: 'Blok Kokosov čips — 5 kg (65–67 L hidrirano)',
    type: 'block',
    image: '/src/assets/substrate/packages/block-cips-5kg.webp',
    dimensions: '30×30×12 cm (±5 kg)',
    volumeLiters: '65–67 L hidrirano',
    ph: '5.5–6.5',
    ec: '< 0.3 mS/cm',
    composition: '100% kokosov čips',
    perPalletOrBox: 'Na paleti po dogovoru',
    cultures: ['borovnica', 'jagoda', 'paradajz', 'krastavac', 'paprika', 'plavi-patlidzan', 'ruza'],
    description: 'Pojačano puferisano, čips za bolju drenažu i aeraciju.',
    buffered: true,
    washed: 'double',
  },
  {
    id: 'block-vlakna-5kg',
    name: 'Blok Kokosova vlakna — 5 kg (65 L hidrirano)',
    type: 'block',
    image: '/src/assets/substrate/packages/block-vlakna-5kg.webp',
    dimensions: '30×30×12 cm (±5 kg)',
    volumeLiters: '65 L hidrirano',
    ph: '5.5–6.5',
    ec: 'N/A (neopran)',
    composition: '100% vlakna',
    perPalletOrBox: 'Na paleti po dogovoru',
    cultures: ['borovnica', 'jagoda', 'paradajz', 'krastavac', 'paprika', 'plavi-patlidzan', 'ruza'],
    description: 'Neopran, za drenažu i specijalne namene, visoka aeracija.',
    buffered: false,
    washed: 'unwashed',
  },
  {
    id: 'block-treset-cips-7l',
    name: 'Blok Kokosov treset/čips — 7 L',
    type: 'block',
    image: '/src/assets/substrate/packages/block-treset-cips-7l.webp',
    dimensions: '25×18×16 cm',
    volumeLiters: '±7 L',
    ph: '5.5–6.5',
    ec: '< 0.3 mS/cm',
    composition: '50% treset / 50% čips',
    perPalletOrBox: '920 kom/paleta',
    cultures: ['malina', 'kupina', 'jagoda', 'paradajz', 'krastavac', 'paprika', 'plavi-patlidzan', 'ruza'],
    description: 'Pojačano puferisano, mali blok za fleksibilnu upotrebu.',
    buffered: true,
    washed: 'double',
  },
  {
    id: 'starter-cube-1l',
    name: 'Starter kocka / Blok Kokosov treset-charged — 1 L',
    type: 'starter-cube',
    image: '/src/assets/substrate/packages/starter-cube-1l.webp',
    dimensions: '9×9×1,5 cm (70 g)',
    volumeLiters: '±1 L',
    ph: '5.5–6.5',
    ec: '< 0.3 mS/cm',
    composition: '100% treset',
    perPalletOrBox: '198 kom/kutija',
    cultures: ['malina', 'kupina', 'jagoda', 'paradajz', 'krastavac', 'paprika', 'plavi-patlidzan', 'ruza'],
    description: 'Dodatno prano, za seme i mlade rasade — punjenje rakvica.',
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

