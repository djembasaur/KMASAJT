/* ─────────────────────────────────────────────────────────────
   INSA KMA Fields — Kompatibilnost sa starim CROPS formatom
   Mapira novi ALL_CULTURES na stari CROPS format za App.tsx i Kontakt.tsx
   ───────────────────────────────────────────────────────────── */

import { BASE } from "../lib/router";
import { ALL_CULTURES, getAllCultureSlugs } from "./cultureData";

const img = (file: string) => `${BASE}${file}`;

const cropToRoute: Record<string, string> = {
  malina: "/supstrat/malina",
  kupina: "/supstrat/kupina",
  borovnica: "/supstrat/borovnica",
  jagoda: "/supstrat/jagoda",
  paradajz: "/supstrat/paradajz",
  krastavac: "/supstrat/krastavac",
  paprika: "/supstrat/paprika",
  "plavi-patlidzan": "/supstrat/plavi-patlidzan",
  ruza: "/supstrat/ruza",
};

const cropIconMap: Record<string, "berry" | "drop" | "leaf" | "sun" | "flower"> = {
  malina: "berry",
  kupina: "berry",
  borovnica: "berry",
  jagoda: "berry",
  paradajz: "sun",
  krastavac: "drop",
  paprika: "sun",
  "plavi-patlidzan": "leaf",
  ruza: "flower",
};

const cropMetaDescription: Record<string, string> = {
  "malina": "INSA ACTIVE PLUS za malinu: otvorene vreće i presovani blokovi; uporedite zapreminu, sastav i uputstva za pripremu.",
  "kupina": "INSA ACTIVE PLUS za kupinu: kokosov treset i čips za ravnotežu vlage i vazduha u korenu. Uporedite pakovanja.",
  "borovnica": "INSA ACTIVE PLUS za borovnicu: UV-otporna vreća od 22,5 L, mešavina kokosovog treseta i čipsa.",
  "jagoda": "INSA ACTIVE PLUS za jagodu: horizontalne vreće od 12 L i ostali formati prema sistemu gajenja.",
  "paradajz": "INSA ACTIVE PLUS za paradajz: uporedite pakovanja i planirajte navodnjavanje prema sistemu uzgoja.",
  "krastavac": "INSA ACTIVE PLUS za krastavac: horizontalne i otvorene vreće i drugi formati.",
  "paprika": "INSA ACTIVE PLUS za papriku: kokosov treset i čips u formatima za kontrolisanu fertirigaciju.",
  "plavi-patlidzan": "INSA ACTIVE PLUS za patlidžan: izaberite pakovanje, obezbedite drenažu i prilagodite navodnjavanje.",
  "ruza": "INSA ACTIVE PLUS za cveće: blokovi za punjenje saksija i kocke za rasad.",
};

const cropExtraCta: Record<string, { text: string; to: string; label: string } | undefined> = {
  malina: { text: "Sadite maline? Pogledajte i naše kvalitetne sadnice iz Holandije.", to: "/sadnice", label: "Sadnice maline" },
};

const cropExtraNote: Record<string, string | undefined> = {
  borovnica: "INSA KMA Fields uskoro nudi i sortu borovnice „Last Call” — pratite našu ponudu za detalje.",
};

export const CROPS = getAllCultureSlugs().map((slug) => {
  const c = ALL_CULTURES[slug];
  if (!c) throw new Error(`Missing culture: ${slug}`);
  return {
    slug: c.slug,
    to: cropToRoute[slug],
    name: c.name,
    nameAcc: c.nameAcc,
    group: c.group,
    icon: cropIconMap[slug],
    img: img(`images/substrate/bags/${slug}.webp`),
    intro: c.mixDescription,
    spec: c.mixDescriptionEn,
    metaDescription: cropMetaDescription[slug],
    extraCta: cropExtraCta[slug],
    extraNote: cropExtraNote[slug],
  };
});