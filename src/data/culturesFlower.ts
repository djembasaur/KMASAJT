/* ─────────────────────────────────────────────────────────────
   INSA ACTIVE PLUS — Podaci za cveće (ruža)
   ───────────────────────────────────────────────────────────── */

import { CultureData, CultureSlug, CultureGroup, CultureIcon, CultureMixType } from './cultureData';
import { cultureIcons, cultureBags } from '../assets/substrate';

export const FLOWER_CULTURES: Partial<Record<CultureSlug, CultureData>> = {
  ruza: {
    slug: 'ruza',
    name: 'CVEĆE',
    nameAcc: 'cveće',
    group: 'Cveće',
    icon: 'flower',
    iconImage: cultureIcons.ruza,
    bagImage: cultureBags.ruza,
    mixTypes: ['INSA ACTIVE PLUS'],
    mixDescription: 'Za punjenje saksija počnite od bloka kokosovog treseta. Za ožiljavanje reznica pogledajte kocku od 1 L. Za izbor mešavine navedite vrstu cveća, veličinu saksije i način zalivanja.',
    mixDescriptionEn: 'Start with a coir pith block for filling pots. For rooting cuttings, consider the 1 L cube. Tell us the flower species, pot size and irrigation method to help us select a blend.',
    phRange: '5.5–6.5',
    ecRange: '< 0.2 mS/cm',
    plantingDensity: 'Odredite razmak prema prečniku saksije i širini odrasle biljke.',
    plantingDensityEn: 'Set spacing according to pot diameter and mature plant width.',
    irrigationAdvice: 'Proverite da li voda slobodno otiče kroz dno saksije. Prilagodite zalivanje vrsti cveća i fazi rasta.',
    irrigationAdviceEn: 'Check that water drains freely from the pot. Adapt watering to the flower species and growth stage.',
    fertigationAdvice: 'Potrebe za hranivima zavise od vrste. Pre prve prihrane proverite da li supstrat već sadrži dodata hraniva.',
    fertigationAdviceEn: 'Nutrient needs vary by species. Check for added nutrients in the substrate before feeding.',
  },
};