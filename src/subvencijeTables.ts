/* ─────────────────────────────────────────────────────────────
   Subvencije — osnovne tabele (iz _subvencije_izvor/)
   ───────────────────────────────────────────────────────────── */

export const DENSITY_TABLE = [
  { system: { sr: "Malina u saksijama ili vrećama sa supstratom", en: "Raspberries in pots or bags with substrate" }, perHa: "10.000 – 25.000", per10Ari: "1.000 – 2.500", limit: { sr: "500 RSD / sadnica", en: "500 RSD / seedling" }, note: { sr: "Bez PDV-a, najviši prihvatljiv tržišni trošak po sadnici.", en: "Without VAT, maximum acceptable market cost per seedling." } },
  { system: { sr: "Malina sa dvorodnim sortama (Enrosadira®, Ofelia®)", en: "Raspberries with remontant varieties (Enrosadira®, Ofelia®)" }, perHa: "6.500 – 25.000", per10Ari: "650 – 2.500", limit: { sr: "240 RSD / sadnica", en: "240 RSD / seedling" }, note: { sr: "Bez PDV-a, najviši prihvatljiv tržišni trošak po sadnici.", en: "Without VAT, maximum acceptable market cost per seedling." } },
  { system: { sr: "Malina sa jednorodnim sortama", en: "Raspberries with single-cropping varieties" }, perHa: "10.000 – 25.000", per10Ari: "1.000 – 2.500", limit: { sr: "210 RSD / sadnica", en: "210 RSD / seedling" }, note: { sr: "Bez PDV-a, najviši prihvatljiv tržišni trošak po sadnici.", en: "Without VAT, maximum acceptable market cost per seedling." } },
];

export const SEEDLING_COUNT_TABLE = [
  { area: { sr: "10 ari", en: "10 ares" }, ha: { sr: "0,10 ha", en: "0.10 ha" }, min: "1.000", max: "2.500" },
  { area: { sr: "20 ari", en: "20 ares" }, ha: { sr: "0,20 ha", en: "0.20 ha" }, min: "2.000", max: "5.000" },
  { area: { sr: "50 ari", en: "50 ares" }, ha: { sr: "0,50 ha", en: "0.50 ha" }, min: "5.000", max: "12.500" },
  { area: { sr: "1 hektar", en: "1 hectare" }, ha: { sr: "1,00 ha", en: "1.00 ha" }, min: "10.000", max: "25.000" },
];

export const MAX_AMOUNTS = [
  { label: { sr: "Nabavka sadnica", en: "Purchase of seedlings" }, desc: { sr: "Maksimalni iznos podsticaja za nabavku sadnica.", en: "Maximum incentive amount for seedling purchase." }, value: { sr: "3.500.000 RSD", en: "3,500,000 RSD" } },
  { label: { sr: "Nabavka naslona", en: "Purchase of trellis" }, desc: { sr: "Maksimalni iznos podsticaja za nabavku naslona.", en: "Maximum incentive amount for trellis purchase." }, value: { sr: "1.000.000 RSD", en: "1,000,000 RSD" } },
  { label: { sr: "Priprema zemljišta / supstrat sa sertifikatom", en: "Soil prep / certified substrate" }, desc: { sr: "Prihvatan trošak pripreme zemljišta za zasade u saksijama/vrećama sa supstratom.", en: "Acceptable cost of soil preparation for pot/bag planting with substrate." }, value: { sr: "400.000 RSD", en: "400,000 RSD" } },
  { label: { sr: "Analiza zemljišta", en: "Soil analysis" }, desc: { sr: "Maksimalni iznos za analizu zemljišta.", en: "Maximum amount for soil analysis." }, value: { sr: "100.000 RSD", en: "100,000 RSD" } },
  { label: { sr: "Ukupno po korisniku / godinu", en: "Total per beneficiary / year" }, desc: { sr: "Maksimalni ukupni iznos podsticaja koji jedan korisnik može ostvariti u jednoj kalendarskoj godini.", en: "Maximum total incentive amount one beneficiary can achieve in one calendar year." }, value: { sr: "5.000.000 RSD", en: "5,000,000 RSD" } },
];