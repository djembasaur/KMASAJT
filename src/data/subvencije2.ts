/* ─────────────────────────────────────────────────────────────
   INSA KMA Fields — Subvencije podaci (Part 2)
   ───────────────────────────────────────────────────────────── */

export const SUBSIDY_DENSITY = [
  { system: "Malina u saksijama ili vrećama sa supstratom", perHa: "10.000 – 25.000", per10Ari: "1.000 – 2.500", limit: "500 RSD / sadnica", note: "Bez PDV-a, najviši prihvatljiv tržišni trošak po sadnici." },
  { system: "Malina sa dvorodnim sortama (Enrosadira®, Ofelia®)", perHa: "6.500 – 25.000", per10Ari: "650 – 2.500", limit: "240 RSD / sadnica", note: "Bez PDV-a, najviši prihvatljiv tržišni trošak po sadnici." },
  { system: "Malina sa jednorodnim sortama", perHa: "10.000 – 25.000", per10Ari: "1.000 – 2.500", limit: "210 RSD / sadnica", note: "Bez PDV-a, najviši prihvatljiv tržišni trošak po sadnici." },
];

export const SUBSIDY_SEEDLING_TABLE = [
  { ari: "10 ari", ha: "0,10 ha", min: "1.000", max: "2.500" },
  { ari: "20 ari", ha: "0,20 ha", min: "2.000", max: "5.000" },
  { ari: "50 ari", ha: "0,50 ha", min: "5.000", max: "12.500" },
  { ari: "1 hektar", ha: "1,00 ha", min: "10.000", max: "25.000" },
];

export const SUBVENCIJE_FAQ = [
  { q: "Koji je procenat povraćaja sredstava za sadni materijal?", a: "Povraćaj iznosi od 40% do 70% od neto vrednosti investicije (bez PDV-a), u zavisnosti od područja gde se nalazi gazdinstvo (područja sa otežanim uslovima rada u poljoprivredi ostvaruju veći procenat)." },
  { q: "Da li pružate podršku pri pripremi dokumentacije?", a: "Da, uz kupljene sadnice dobijate kompletnu originalnu dokumentaciju (sertifikate o zdravstvenom stanju, deklaracije i račune) potrebne za elektronsku prijavu na portalu eAgrar." },
  { q: "Kada se podnosi zahtev za subvencije?", a: "Zahtev se podnosi po objavljivanju Javnog poziva od strane Ministarstva poljoprivrede, obično u toku tekuće godine nakon realizovane nabavke i sadnje." },
  { q: "Imam 8 ari ili dve odvojene parcele. Da li ispunjavam uslov površine?", a: "Osam ari je manje od propisanih 10 ari. Ako se jedan zasad prostire na više katastarskih parcele, one moraju biti susedne i činiti celinu. Dve odvojene parcele se ne sabiraju da bi se dostigao minimum za jedan zasad." },
  { q: "Mogu li da kupim nekoliko sadnica za popunu starog malinjaka?", a: "Ova nacionalna mera je namenjena podizanju novog proizvodnog zasada. Za obnovu postojećeg zasada proverite da li drugi program izričito obuhvata tu investiciju." },
  { q: "Da li mogu da prijavim samo supstrat?", a: "Podrška za odgovarajući supstrat uslovljena je izvršenom nabavkom sadnica iz mere. Ako ste sadnice već kupili, proverite period realizacije i dokumentaciju za zasad i supstrat." },
  { q: "Kupio sam sadnice 2026. Da li ih mogu prijaviti?", a: "Godina na računu sama po sebi ne rešava pitanje. Opšte pravilo predviđa potpuno realizovanu investiciju od 1. januara prethodne godine do dana podnošenja zahteva. Za kupovinu iz 2026. proverite uslove poziva koje želite da koristite." },
  { q: "Da li mogu da koristim opštinski, pokrajinski ili IPARD konkurs?", a: "Svaki program objavljuje sopstvene uslove, dokumentaciju i pravila o početku ulaganja. Proverite zvanične objave opštine, pokrajine ako je primenljivo, ili IPARD poziv. Trošak istih sadnica nemojte prijavljivati paralelno u dva postupka." },
];