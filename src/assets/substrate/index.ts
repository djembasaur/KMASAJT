/* ─────────────────────────────────────────────────────────────
   INSA REMMY — Centralni indeks slika supstrata
   Koristi public/images/substrate/ putanje (slike će biti konvertovane kasnije)
   ───────────────────────────────────────────────────────────── */

import { BASE } from "../../lib/router";

export const cultureIcons: Record<string, string> = {
  malina: `${BASE}images/substrate/icons/malina.webp`,
  kupina: `${BASE}images/substrate/icons/kupina.webp`,
  borovnica: `${BASE}images/substrate/icons/borovnica.webp`,
  jagoda: `${BASE}images/substrate/icons/jagoda.webp`,
  paradajz: `${BASE}images/substrate/icons/paradajz.webp`,
  krastavac: `${BASE}images/substrate/icons/krastavac.webp`,
  paprika: `${BASE}images/substrate/icons/paprika.webp`,
  "plavi-patlidzan": `${BASE}images/substrate/icons/patlidzan.webp`,
  ruza: `${BASE}images/substrate/icons/ruze.webp`,
};

export const cultureBags: Record<string, string> = {
  malina: `${BASE}images/substrate/bags/malina.webp`,
  kupina: `${BASE}images/substrate/bags/kupina.webp`,
  borovnica: `${BASE}images/substrate/bags/borovnica.webp`,
  jagoda: `${BASE}images/substrate/bags/jagoda.webp`,
  paradajz: `${BASE}images/substrate/bags/paradajz.webp`,
  krastavac: `${BASE}images/substrate/bags/krastavac.webp`,
  paprika: `${BASE}images/substrate/bags/paprika.webp`,
  "plavi-patlidzan": `${BASE}images/substrate/bags/patlidzan.webp`,
  ruza: `${BASE}images/substrate/bags/ruze.webp`,
};

export const packageImages: Record<string, string> = {
  "open-top-7.5-9.4": `${BASE}images/substrate/packages/open-top-7.5-9.4.webp`,
  "open-top-10": `${BASE}images/substrate/packages/open-top-10.webp`,
  "open-top-22.5": `${BASE}images/substrate/packages/open-top-22.5.webp`,
  "grow-bag-12": `${BASE}images/substrate/packages/grow-bag-12.webp`,
  "block-treset-5kg": `${BASE}images/substrate/packages/block-treset-5kg.webp`,
  "block-cips-5kg": `${BASE}images/substrate/packages/block-cips-5kg.webp`,
  "block-vlakna-5kg": `${BASE}images/substrate/packages/block-vlakna-5kg.webp`,
  "block-treset-cips-7l": `${BASE}images/substrate/packages/block-treset-cips-7l.webp`,
  "starter-cube-1l": `${BASE}images/substrate/packages/starter-cube-1l.webp`,
};

export const heroImages = {
  supstrate: `${BASE}images/substrate/hero/supstrate-hero.webp`,
};

export const plastenikImages = [
  `${BASE}images/substrate/plastenik/plastenik1.webp`,
  `${BASE}images/substrate/plastenik/plastenik2.webp`,
  `${BASE}images/substrate/plastenik/plastenik3.webp`,
  `${BASE}images/substrate/plastenik/plastenik4.webp`,
].filter(Boolean);