import { english } from "../i18n/language";
/* ─────────────────────────────────────────────────────────────
   INSA KMA Fields — Konstante
   ───────────────────────────────────────────────────────────── */

import { BASE, type Route } from "../lib/router";

const img = (file: string) => `${BASE}${file}`;

export const IMG = {
  hero: img("hero.webp"),
  sadnice: img("sadnice.webp"),
  nursery: img("nursery.webp"),
  subvencijeHero: img("subvencije/subvencije-hero.webp"),
  subvencijeDokumentacija: img("subvencije/subvencije-dokumentacija.webp"),
  subvencijeSertifikat: img("subvencije/subvencije-sertifikat.webp"),
  subvencijeRezultat: img("subvencije/subvencije-rezultat.webp"),
  kalkulatorHero: img("insa-remmy-in-line.webp?v=20261223"),
  dutchNursery: img("dutch-nursery.webp"),
  dutchRaspberryPlant: img("dutch-raspberry-plant.webp"),
  dutchGreenhouseAisle: img("dutch-greenhouse-aisle.webp"),
  coirBags: img("coir-bags.webp"),
  remmyLineup: img("insa-remmy-in-line.webp?v=20261223"),
  greenhouse: img("greenhouse.webp"),
  plants: img("plants.webp"),
  berries: img("berries.webp"),
  harvest: img("harvest.webp"),
  handberry: img("handberry.webp"),
  crates: img("crates.webp"),
} as const;

export const CONTACT = {
  person: "Sandra Ćapin",
  initials: "SĆ",
  phone: "064 8648 522",
  phoneHref: "tel:+381648648522",
  email: "sandra.capin@insakma.com",
  instagram: "https://instagram.com/uvozne_sadnice_maline",
  instagramLabel: "@uvozne_sadnice_maline",
} as const;

export const NAV = [
  { to: "/", label: "Početna" },
  { to: "/supstrat", label: "Supstrat" },
  { to: "/sadnice", label: "Sadnice" },
  { to: "/subvencije", label: "Subvencije" },
  { label: "O kompaniji", isDropdown: true, children: [
    { to: "/baza-znanja", label: "Baza znanja" },
    { to: "/aktuelnosti", label: english ? "News & Insights" : "Aktuelnosti" },
    { to: "/kalkulator", label: "Kalkulator sadnica i supstrata" },
    { to: "/o-nama", label: "O nama" },
    { to: "/sertifikati-i-licence", label: "Sertifikati i licence" },
    { to: "/intervjui", label: "Intervjui" },
    { to: "/kontakt", label: "Kontakt" },
  ]},
] as const;

export type NavLinkItem = { readonly to: Route; readonly label: string };
export type NavDropdownItem = { readonly label: string; readonly isDropdown: true; readonly children: readonly NavLinkItem[] };
export type NavItem = NavLinkItem | NavDropdownItem;
export type DropdownItem = NavLinkItem;

export const TICKER = [
  "Otvorene su rezervacije za proleće i jesen 2027.",
  "EU-sertifikovane sadnice iz Holandije",
  "Dostava širom Srbije",
  english ? "Raspberry grants and IPARD III" : "Podsticaji za malinu i IPARD III",
  "Ofelia SO · Dolomia Plus · Enrosadira",
  "Kokosov supstrat: pH 5.5–6.5 · EC < 0.2 mS/cm",
];

export const STATS = [
  { prefix: "40–", value: 70, suffix: "%", label: "Subvencije za sertifikovan sadni materijal" },
  { prefix: "3–", value: 4, suffix: " god.", label: "Vek kokosovog supstrata (naspram 1–2 g. treseta)" },
  { prefix: "", value: 100, suffix: "%", label: "Kokosov supstrat — bez treseta, ispran i puferisan" },
  { prefix: "", value: 9, suffix: "", label: "Broj pakovanja, od 1 do 80 L" },
];

export const INTERESTS = [
  "Sadnice maline (Ofelia SO / Dolomia Plus / Enrosadira)",
  "Kokosov supstrat",
  "Sadnice + supstrat",
  "Subvencije i dokumentacija",
  "Stručna podrška / konsultacije",
];