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
  malina: "INSA REMMY kokosov supstrat za malinu — Activ i Activ+ mešavine za hidrataciju korena i navodnjavanje, za proizvodnju tokom cele godine.",
  kupina: "INSA REMMY supstrat za kupinu — Activ+ mešavina sa izuzetnom drenažom i zadržavanjem vlage, za stabilan koren i krupne, sočne plodove.",
  borovnica: "INSA REMMY supstrat za borovnicu — Prosper i Prosper+ mešavine i UV-otporne vreće za dugoročnu proizvodnju, ispran i dodatno ispran kokos.",
  jagoda: "INSA REMMY supstrat za jagodu — ispran i dodatno ispran kokos, Activ i Activ+ mešavine za berbu tokom cele godine i vrhunski kvalitet ploda.",
  paradajz: "INSA REMMY kokosov supstrat za paradajz — isprane sirovine, mešavine kokosove prašine, čipsova i vlakana, niska EC. Format po dogovoru.",
  krastavac: "INSA REMMY supstrat za sve vrste krastavaca — salatne i kornišone. Kokosova mešavina prilagodljiva klimi i sistemu gajenja, niska EC vrednost.",
  paprika: "INSA REMMY kokosov supstrat za papriku — isprane sirovine bez korova i bolesti, mešavine prilagodljivog sastava i niske EC vrednosti.",
  "plavi-patlidzan": "INSA REMMY supstrat za plavi patlidžan — kokosova prašina zadržava provetrenost i pri punom zasićenju vodom. Mešavine po vašim potrebama.",
  ruza: "INSA REMMY supstrat za ružu — Blossom i Blossom+ mešavine za povećanu provetrenost, bolju drenazu i razvoj korena, za veći prinos pupoljaka.",
};

const cropExtraCta: Record<string, { text: string; to: string; label: string } | undefined> = {
  malina: { text: "Sadite maline? Pogledajte i naše premium sadnice iz Holandije.", to: "/sadnice", label: "Sadnice maline" },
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