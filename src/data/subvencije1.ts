/* ─────────────────────────────────────────────────────────────
   INSA KMA Fields — Subvencije podaci (Part 1)
   ───────────────────────────────────────────────────────────── */

export const SUBSIDY_ELIGIBILITY = [
  { icon: "shield", t: "Nosilac RPG-a, preduzetnik ili pravno lice", d: "Pravo imaju fizička lica — nosioci komercijalnog porodičnog poljoprivrednog gazdinstva, preduzetnici, kao i pravna lica (privredna društva, zadruge, zadužbine, škole, naučnoistraživačke organizacije, manastiri i crkve)." },
  { icon: "doc", t: "Aktivna registracija u RPG", d: "Gazdinstvo mora biti u aktivnom statusu u Registru poljoprivrednih gazdinstava. Registracija se obnavlja za godinu prijave." },
  { icon: "chart", t: "Površina zasada 0,10 do 5 ha (10 do 500 ari)", d: "Dozvoljena površina novog malinjaka je od 0,10 do 5 ha (10 do 500 ari) na susednim parcelama koje čine celinu. Pojedinačne parcele se ne sabiraju ako nisu susedne i jedinstvene." },
  { icon: "check", t: "Obavezan prijem najmanje 90% sadnica", d: "Obavezan je prijem najmanje 90% posađenih sadnica i njihovo čuvanje i nega najmanje 7 godina od podizanja zasada." },
  { icon: "globe", t: "Kupovina od registrovanog dobavljača", d: "Sadnice se kupuju od registrovanog dobavljača, a sorta mora biti upisana u Registar sorti Republike Srbije." },
];

export const SUBSIDY_MAX_AMOUNTS = [
  { l: "Maksimalan iznos po podnosiocu za sadni materijal", v: "3.500.000 RSD", d: "Za nabavku sertifikovanih sadnica voćaka i hmelja po jednoj kalendarskoj godini." },
  { l: "Prihvatljiv supstrat sa sertifikatom", v: "400.000 RSD", d: "Uslovljeno nabavkom sadnica iz mere; za sadnju u saksijama/vrećama sa supstratom." },
  { l: "Maksimalan iznos po podnosiocu za naslone i mreže", v: "1.000.000 RSD", d: "Za nabavku kolja, stubova, žica, usidrivača i protivgradnih mreža po jednoj kalendarskoj godini." },
  { l: "Analiza zemljišta", v: "100.000 RSD", d: "Za analizu zemljišta potrebnu za prijavu podsticaja." },
  { l: "Ukupan maksimalan iznos podsticaja", v: "5.000.000 RSD", d: "Maksimalni ukupni iznos podsticaja koji jedan korisnik može ostvariti u jednoj kalendarskoj godini." },
];

export const SUBSIDY_DOCS = [
  "Račun / e-faktura izdato na ime nosioca RPG-a",
  "Dokaz o izvršenom plaćanju sadnog materijala",
  "Otpremnica sadnog materijala",
  "Kopija katastarskog plana / dokaz o vlasništvu ili zakupu zemljišta",
  "EU fitosanitarni sertifikat i dokumentacija o poreklu i zdravstvenoj ispravnosti (obezbeđuje INSA KMA Fields)",
  "Sertifikat supstrata INSA ACTIVE PLUS",
];

export const SUBSIDY_STEPS = [
  { no: "01", title: "Provera uslova i registracije", text: "Proverite da li je vaše gazdinstvo u aktivnom statusu u RPG-u i da li ispunjavate minimalne površinske uslove za vašu kulturu." },
  { no: "02", title: "Nabavka sadnog materijala", text: "Kupujete sertifikovane sadnice uz kompletnu prateću dokumentaciju, deklaracije i račun sa dokazom o uplati." },
  { no: "03", title: "Podnošenje zahteva putem eAgrar-a", text: "Zahtev se podnosi elektronski preko portala eAgrar u periodu trajanja javnog poziva Ministarstva poljoprivrede." },
  { no: "04", title: "Obrada i isplata podsticaja", text: "Nakon administrativne i terenske kontrole, donosi se rešenje i vrši isplata povraćaja od 40–70% na vaš namenski račun." },
];