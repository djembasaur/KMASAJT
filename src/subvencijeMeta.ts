/* ─────────────────────────────────────────────────────────────
   Subvencije — status i poseben pravilo (iz _subvencije_izvor/)
   ───────────────────────────────────────────────────────────── */

export const SUBSIDY_STATUS = {
  sr: "Status nacionalnog poziva · Provereno 6. decembra 2026. U zvaničnim objavama Uprave za agrarna plaćanja nismo pronašli otvoren poziv za ovu meru. Uslovi iz pravilnika služe za planiranje, a podnošenje zahteva moguće je u roku koji odredi javni poziv. Ako kupujete sadnice sada, proverite koji će datumi kupovine, plaćanja i sadnje biti prihvatljivi pre nego što subvenciju uključite u budžet.",
  en: "National call status · Verified 6 December 2026. No open call for this measure was found in official announcements by the Directorate for Agrarian Payments. Conditions from the rulebook serve for planning; applications can be submitted within the period set by the public call. If you are buying seedlings now, check which purchase, payment and planting dates will be acceptable before including the subsidy in your budget.",
};

export const SUBSIDY_SPECIAL_RULE_2026 = {
  sr: "Kupovina 6. decembra 2026. je izvan posebnog perioda ulaganja iz prelaznog pravila za 2026. Za novu kupovinu planirajte pun trošak dok naredni poziv ne potvrdi prihvatljive datume.",
  en: "Purchase on 6 December 2026 is outside the special investment period under the transitional rule for 2026. For a new purchase, plan for the full cost until the next call confirms acceptable dates.",
};

export const SPECIAL_RULE_TABLE = [
  { check: { sr: "Kada je ulaganje u potpunosti realizovano?", en: "When was the investment fully realised?" }, period: { sr: "Od 1. januara 2024. do 31. decembra 2025. Poseban rok za naslon koji se postavlja kasnije bio je 30. jun 2026.", en: "From 1 January 2024 to 31 December 2025. Special deadline for trellis installed later was 30 June 2026." } },
  { check: { sr: "Kada je malinjak podignut?", en: "When was the raspberry orchard planted?" }, period: { sr: "Od 1. oktobra 2024. do 30. juna 2025.", en: "From 1 October 2024 to 30 June 2025." } },
  { check: { sr: "Kada se podnosi zahtev?", en: "When is the application submitted?" }, period: { sr: "Rok određuje javni poziv. Pri proveri 6. decembra 2026. nismo pronašli otvoren nacionalni poziv za ovu meru.", en: "Deadline set by the public call. As of 6 December 2026, no open national call for this measure was found." } },
];

export const QUICK_GUIDE = [
  { situation: { sr: "Tek biram parcelu", en: "Just choosing a parcel" }, step: { sr: "Izmerite deo na kojem će zaista biti malina. Ako parcela ima 15 ari, a sadite samo 8, za ovu proveru računate 8 ari. Minimum je 10 ari zasada.", en: "Measure the part that will actually be raspberries. If the parcel is 15 ares but you plant only 8, you count 8 ares for this check. Minimum is 10 ares planted." } },
  { situation: { sr: "Sadim na porodičnoj ili zakupljenoj zemlji", en: "Planting on family or leased land" }, step: { sr: "Proverite na koga glasi parcela i ko će predati zahtev. Pripremite odgovarajući dokaz svojine, saglasnost ili overeni ugovor pre ulaganja.", en: "Check who the parcel is registered to and who will submit the application. Prepare the appropriate proof of ownership, consent or notarised contract before investing." } },
  { situation: { sr: "Biram između dve ponude", en: "Choosing between two offers" }, step: { sr: "Tražite tačan naziv sorte, broj sadnica, cenu po komadu bez PDV-a i podatke o dokumentaciji. Uporedite obe ponude sa redom za vaš tip zasada u tabeli ispod.", en: "Ask for the exact variety name, number of seedlings, price per piece without VAT, and documentation details. Compare both offers against the row for your planting type in the table below." } },
  { situation: { sr: "Već sam kupio sadnice", en: "Already bought seedlings" }, step: { sr: "Stavite jedan pored drugog račun, dokaz plaćanja i datum sadnje. Uporedite sva tri sa periodima koje obuhvata konkretan poziv.", en: "Place the invoice, proof of payment and planting date side by side. Compare all three against the periods covered by the specific call." } },
  { situation: { sr: "Već sam podneo zahtev", en: "Already submitted application" }, step: { sr: "Sačuvajte potvrdu predaje, pratite elektronsko sanduče i pripremite dokumentaciju o sadnicama za pregled na parceli.", en: "Keep the submission confirmation, monitor your electronic inbox, and prepare seedling documentation for the field inspection." } },
];