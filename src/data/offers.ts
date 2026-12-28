/* ─────────────────────────────────────────────────────────────
   INSA KMA Fields — Ponude
   ───────────────────────────────────────────────────────────── */

import { IMG } from './constants';
import { type Route } from '../lib/router';

export const OFFERS: {
  id: string;
  to: Route;
  tag: string;
  title: string;
  text: string;
  bullets: string[];
  img: string;
  alt: string;
}[] = [
  {
    id: "sadnice",
    to: "/sadnice",
    tag: "Sadni materijal",
    title: "Sertifikovane sadnice maline",
    text: "Originalne, EU-sertifikovane sadnice iz rasadnika u Holandiji.",
    bullets: ["EU sertifikat i sledljivost porekla", "Matične linije vrhunskog kvaliteta", "Ograničene količine — prodaja i rezervacije jednom godišnje"],
    img: IMG.nursery,
    alt: "Sertifikovane sadnice maline",
  },
  {
    id: "supstrat",
    to: "/supstrat",
    tag: "Supstrat",
    title: "Kokosov supstrat INSA ACTIVE PLUS",
    text: "Kokosov supstrat INSA ACTIVE PLUS — otvorene i horizontalne vreće, presovani blokovi i kocke za rasad.",
    bullets: ["Isprani i puferisani formati: pH 5,5–6,5 · EC < 0,2 mS/cm", "Četiri formata, devet pakovanja", "Za maline, borovnice, jagode, povrće i cveće"],
    img: IMG.remmyLineup,
    alt: "INSA ACTIVE PLUS horizontalne i otvorene vreće sa kokosovim supstratom u plasteniku",
  },
  {
    id: "podrska",
    to: "/kontakt",
    tag: "Znanje",
    title: "Stručna podrška",
    text: "Ne prodajemo samo robu — stojimo uz vas kroz celu sezonu.",
    bullets: ["Planiranje proizvodnje i izbor sistema gajenja", "Određivanje gustine sadnje (2–3 sadnice po dužnom metru)", "Izrada programa fertirigacije"],
    img: IMG.greenhouse,
    alt: "Moderna plastenička proizvodnja maline",
  },
];