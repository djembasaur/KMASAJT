/* ─────────────────────────────────────────────────────────────
   INSA KMA Fields — Glavni ulaz za sve podatke
   Uvezi sve podmodule
   ───────────────────────────────────────────────────────────── */

// Core constants
export * from './data/constants';
export * from './data/offers';
export * from './data/varieties';
export * from './data/benefits';
export * from './data/steps';
export * from './data/substrateSpecs';
export * from './data/substrateOrigin';
export * from './data/coirVsPeat';
export * from './data/substrateFaq';
export * from './data/sadniceFaq';
export * from './data/press';

// Articles
export * from './data/articles';

// Subvencije
export * from './data/subvencije';

// Culture data (novi modul za kulture)
export * from './data/cultureData';
export * from './data/substratePackages';

// Kompatibilnost sa starijim kodom (App.tsx, Kontakt.tsx)
export { CROPS } from './data/compatibility';
export { SUBVENCIJE_FAQ as KONTAKT_FAQ } from './data/subvencije';