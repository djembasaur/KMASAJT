/* ─────────────────────────────────────────────────────────────
   INSA KMA Fields — Poreklo supstrata
   ───────────────────────────────────────────────────────────── */

import { BASE } from "../lib/router";
const img = (file: string) => `${BASE}${file}`;

export const SUBSTRATE_ORIGIN = {
  manufacturer: "Remmy Substrates (Indija)",
  since: 1994,
  url: "https://www.remmysubstrates.com",
  facts: [
    "Porodična kompanija u drugoj generaciji, aktivna od 1994. godine",
    "Sopstveni proizvodni pogon od preko 20 hektara u regionu Pollachi, južna Indija",
    "Sopstvena laboratorija za kontrolu kvaliteta i sopstvena flota za transport",
    "Izvoz u Holandiju, SAD, Kanadu, Meksiko i druge zemlje sveta",
  ],
} as const;

export const SUBSTRATE_CERTS = [
  { id: "rhp", name: "RHP", img: img("cert-rhp.webp") },
  { id: "mps-ecas", name: "MPS-ECAS", img: img("cert-mps-ecas.webp") },
  { id: "sa8000", name: "SA 8000", img: img("cert-sa8000.webp") },
  { id: "omri", name: "OMRI Listed", img: img("cert-omri.webp") },
] as const;