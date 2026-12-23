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
    title: "Kokosov supstrat INSA REMMY",
    text: "100% kokosov supstrat bez treseta, 2× ispran i puferisan — sa stabilnim pH i EC od prvog dana.",
    bullets: ["pH 5.5–6.5 · EC < 0.2 mS/cm · bez štetnih soli", "Devet pakovanja, od 1 do 80 L", "Za maline, borovnice, jagode, povrće i cveće"],
    img: IMG.remmyLineup,
    alt: "INSA REMMY ACTIV+ horizontalne i otvorene vreće sa kokosovim supstratom u plasteniku",
  },
  {
    id: "podrska",
    to: "/kontakt",
    tag: "Znanje",
    title: "Stručna podrška",
    text: "Ne prodajemo samo robu — stojimo uz vas kroz celu sezonu.",
    bullets: ["Planiranje proizvodnje i izbor sistema gajenja", "Određivanje gustine sadnje (3–5 sadnica po dužnom metru)", "Izrada programa fertirigacije"],
    img: IMG.greenhouse,
    alt: "Moderna plastenička proizvodnja maline",
  },
];