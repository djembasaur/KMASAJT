/* ─────────────────────────────────────────────────────────────
   INSA REMMY — Centralni indeks slika supstrata (ES import)
   ───────────────────────────────────────────────────────────── */

// Ikone kultura
import malinaIcon from "./icons/malina.webp";
import kupinaIcon from "./icons/kupina.webp";
import borovnicaIcon from "./icons/borovnica.webp";
import jagodaIcon from "./icons/jagoda.webp";
import paradajzIcon from "./icons/paradajz.webp";
import krastavacIcon from "./icons/krastavac.webp";
import paprikaIcon from "./icons/paprika.webp";
import patlidzanIcon from "./icons/patlidzan.webp";
import ruzaIcon from "./icons/ruze.webp";

export { malinaIcon, kupinaIcon, borovnicaIcon, jagodaIcon, paradajzIcon, krastavacIcon, paprikaIcon, patlidzanIcon, ruzaIcon };

// Vreće kultura
import malinaBag from "./bags/malina.webp";
import kupinaBag from "./bags/kupina.webp";
import borovnicaBag from "./bags/borovnica.webp";
import jagodaBag from "./bags/jagoda.webp";
import paradajzBag from "./bags/paradajz.webp";
import krastavacBag from "./bags/krastavac.webp";
import paprikaBag from "./bags/paprika.webp";
import patlidzanBag from "./bags/patlidzan.webp";
import ruzaBag from "./bags/ruze.webp";

export { malinaBag, kupinaBag, borovnicaBag, jagodaBag, paradajzBag, krastavacBag, paprikaBag, patlidzanBag, ruzaBag };

// Pakovanja
import openTop7594 from "./packages/open-top-7.5-9.4.webp";
import openTop10 from "./packages/open-top-10.webp";
import openTop225 from "./packages/open-top-22.5.webp";
import growBag12 from "./packages/grow-bag-12.webp";
import blockTreset5kg from "./packages/block-treset-5kg.webp";
import blockCips5kg from "./packages/block-cips-5kg.webp";
import blockVlakna5kg from "./packages/block-vlakna-5kg.webp";
import blockTresetCips7l from "./packages/block-treset-cips-7l.webp";
import starterCube1l from "./packages/starter-cube-1l.webp";

export { openTop7594, openTop10, openTop225, growBag12, blockTreset5kg, blockCips5kg, blockVlakna5kg, blockTresetCips7l, starterCube1l };

// Hero
import supstrateHero from "./hero/supstrate-hero.webp";
export { supstrateHero };

// Plastenik
import plastenik1 from "./plastenik/plastenik1.webp";
import plastenik2 from "./plastenik/plastenik2.webp";
import plastenik3 from "./plastenik/plastenik3.webp";
import plastenik4 from "./plastenik/plastenik4.webp";

export { plastenik1, plastenik2, plastenik3, plastenik4 };

// Kombinovani objekti za laku upotrebu
export const cultureIcons: Record<string, string> = {
  malina: malinaIcon,
  kupina: kupinaIcon,
  borovnica: borovnicaIcon,
  jagoda: jagodaIcon,
  paradajz: paradajzIcon,
  krastavac: krastavacIcon,
  paprika: paprikaIcon,
  "plavi-patlidzan": patlidzanIcon,
  ruza: ruzaIcon,
};

export const cultureBags: Record<string, string> = {
  malina: malinaBag,
  kupina: kupinaBag,
  borovnica: borovnicaBag,
  jagoda: jagodaBag,
  paradajz: paradajzBag,
  krastavac: krastavacBag,
  paprika: paprikaBag,
  "plavi-patlidzan": patlidzanBag,
  ruza: ruzaBag,
};

export const packageImages: Record<string, string> = {
  "open-top-7.5-9.4": openTop7594,
  "open-top-10": openTop10,
  "open-top-22.5": openTop225,
  "grow-bag-12": growBag12,
  "block-treset-5kg": blockTreset5kg,
  "block-cips-5kg": blockCips5kg,
  "block-vlakna-5kg": blockVlakna5kg,
  "block-treset-cips-7l": blockTresetCips7l,
  "starter-cube-1l": starterCube1l,
};

export const heroImages = {
  supstrate: supstrateHero,
};

export const plastenikImages = [
  plastenik1,
  plastenik2,
  plastenik3,
  plastenik4,
].filter(Boolean);