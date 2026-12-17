import { useState } from "react";
import { english } from "../i18n/language";
import { Kicker } from "../lib/ui";

export const t = (sr: string, en: string) => english ? en : sr;
const national = "https://uap.gov.rs/nacionalne-mere/";
const rules = "https://uap.gov.rs/pravilnici/mere-ruralnog-razvoja/pravilnik-o-podsticajima-za-investicije-u-fizicku-imovinu-poljoprivrednog-gazdinstva-kroz-podrsku-podizanja-visegodisnjih-proizvodnih-zasada-vocaka-i-hmelja/";
const ipard = "https://uap.gov.rs/javni-pozivi-ipard-iii/";
const guide = "https://ipard.gov.rs/wp-content/uploads/2025/12/Vodic-za-korisnike-M1-IPARD-III.pdf";
const heading = "mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-tight";
const link = "inline-block font-bold text-pine-900 underline underline-offset-4 decoration-moss-500 hover:text-rasp-600";

const stages = [
  {
    label: t("Tek planiram kupovinu", "I’m planning a purchase"),
    advice: t("Zapišite površinu, sortu, način gajenja i mesec sadnje. Ako razmatrate IPARD, pre porudžbine ili uplate avansa proverite kada smete da započnete ulaganje.", "Write down the area, variety, growing system and planting month. If you are considering IPARD, check when you can start investing before ordering or paying a deposit."),
    href: "#ipard", action: t("Proverite redosled za IPARD", "Check the IPARD steps"),
  },
  {
    label: t("Već sam kupio sadnice", "I’ve bought plants"),
    advice: t("Pripremite račun i dokaz o uplati. Zabeležite datum isporuke i datum sadnje. U nacionalnom pozivu posebno proverite period ulaganja, period sadnje i rok za prijavu.", "Gather the invoice and proof of payment. Note the delivery and planting dates. Check the national call for three separate dates or periods covering investment, planting and submission."),
    href: "#rokovi", action: t("Pogledajte primer za 2026.", "See the 2026 example"),
  },
  {
    label: t("Obnavljam stari malinjak", "I’m renewing an existing plot"),
    advice: t("Popuna praznih mesta u starom malinjaku ne spada u podizanje novog zasada. Proverite da li vaša opština ili pokrajina ima konkurs koji izričito obuhvata obnovu. Za novi zasad na drugoj parceli proverite uslove posebno.", "Replacing missing plants in an existing plot does not establish a new planting. Check municipal or provincial calls for renewal support. Assess a new planting on another parcel separately."),
    href: "#nacionalne", action: t("Proverite uslove za novi zasad", "Check new planting requirements"),
  },
];

export function ProgrammeChoice() {
  const [index, setIndex] = useState(0);
  const stage = stages[index];
  return <section id="izbor-mere" className="scroll-mt-28 max-w-7xl mx-auto px-4 sm:px-6 py-14">
    <Kicker>{t("Izbor programa", "Choosing a programme")}</Kicker>
    <h2 className={heading}>{t("U kojoj ste fazi?", "How far along are you?")}</h2>
    <div className="grid sm:grid-cols-3 gap-2 mt-7">
      {stages.map((item, i) => <button key={item.href} type="button" aria-pressed={index === i}
        onClick={() => setIndex(i)} className={"p-4 font-bold border border-pine-800/20 " + (index === i ? "bg-pine-900 text-white" : "bg-white text-pine-900 hover:bg-sage-100")}>
        {item.label}
      </button>)}
    </div>
    <div aria-live="polite" className="bg-sage-100 p-6 leading-relaxed">
      <p className="max-w-3xl mb-3">{stage.advice}</p>
      <a className={link} href={stage.href}>{stage.action} ↓</a>
    </div>
    <h2 className={heading + " pt-10"}>{t("Nacionalni podsticaji ili IPARD?", "National support or IPARD?")}</h2>
    <div className="mt-6 grid md:grid-cols-2 gap-5">
      {[
        [t("Nacionalni podsticaji", "National support"),
          t("Za novi malinjak od 10 do 500 ari proverite da li ste ulaganje završili i zasad podigli u propisanim periodima. Za sadnice, naslon i supstrat važe posebni uslovi.", "For a new raspberry plot of 0.1 to 5 hectares, check when you completed the investment and planted the crop. Plants, trellises and substrate have separate conditions."),
          "#nacionalne", t("Površina, broj sadnica i dokumenta", "Area, plant count and documents")],
        [t("IPARD III — Mera 1", "IPARD III — Measure 1"),
          t("Za veće ulaganje koje još niste započeli prvo proverite da li poziv obuhvata zasade voća. Najmanji iznos podrške po projektu je 20.000 evra. Ukupna vrednost ulaganja mora biti veća.", "For larger investments that have yet to start, check whether the call covers fruit plantations. The minimum grant per project is €20,000. Total project costs must be higher."),
          "#ipard", t("Od plana do isplate", "From planning to payment")],
      ].map(([title, body, href, action]) => <article key={href} className="border border-pine-800/15 p-6 bg-white flex flex-col items-start">
        <h3 className="font-display text-xl font-bold text-pine-900">{title}</h3>
        <p className="my-4 leading-relaxed flex-1">{body}</p>
        <a className={link} href={href}>{action} ↓</a>
      </article>)}
    </div>
    <p className="my-6">{t("Isti trošak prijavite samo jednom. Rezervacija sadnica za proleće ili jesen 2027. ne garantuje pravo na podsticaj.", "Claim each expense only once. Reserving plants for spring or autumn 2027 does not guarantee eligibility.")}</p>
    <div className="flex gap-x-8 gap-y-3 flex-wrap">
      <a className={link} href={national}>{t("Nacionalni javni pozivi", "National calls")}</a>
      <a className={link} href={ipard}>{t("Javni pozivi za IPARD III", "IPARD III calls")}</a>
      <a className={link} href="#subvencije-formular">{t("Pitajte nas za dokumentaciju", "Ask about documentation")}</a>
    </div>
  </section>;
}

export function Deadlines() {
  return <div id="rokovi" className="scroll-mt-28 mt-10 bg-honey-100 p-6 sm:p-8">
    <h3 className="font-display text-xl font-bold text-pine-900">{t("Tri datuma koja treba razlikovati — primer za malinu iz prelazne odredbe za 2026.", "Three dates to check for raspberries under the 2026 transitional rule")}</h3>
    <dl className="my-6 grid sm:grid-cols-3 gap-5">
      {[
        [t("Završetak ulaganja", "Investment completed"), t("Od 1. januara 2024. do 31. decembra 2025.", "1 January 2024 to 31 December 2025")],
        [t("Podizanje malinjaka", "Raspberries planted"), t("Od 1. oktobra 2024. do 30. juna 2025.", "1 October 2024 to 30 June 2025")],
        [t("Podnošenje zahteva", "Application deadline"), t("Rok proverite u javnom pozivu i njegovim izmenama.", "Check the call and any amendments for the deadline.")],
      ].map(([title, body]) => <div key={title}><dt className="font-bold">{title}</dt><dd className="mt-2">{body}</dd></div>)}
    </dl>
    <a className={link} href={rules}>{t("Pravilnik za višegodišnje zasade i izmene", "National rules and amendments")}</a>
  </div>;
}

export function IpardSteps() {
  return <section id="ipard" className="scroll-mt-28 max-w-7xl mx-auto py-16 px-4 sm:px-6">
    <Kicker>{t("IPARD III — Mera 1", "IPARD III — Measure 1")}</Kicker>
    <h2 className={heading}>{t("Šta proveriti pre prve uplate?", "What should you check before paying?")}</h2>
    <p className="my-6 p-5 bg-honey-100 font-medium">{t("Sačekajte rešenje o odobrenju projekta pre nego što naručite sadnice, uplatite avans ili započnete radove. Izuzeci za pojedine opšte troškove navedeni su u pravilniku.", "Wait for project approval before ordering plants, paying a deposit or starting work. The rules list exceptions for certain general expenses.")}</p>
    <ol className="grid sm:grid-cols-2 gap-6 my-8">
      {[
        [t("Proverite parcelu", "Check the land"),
          t("Uporedite podatke u registru sa stanjem na parceli. Proverite uslove za sektor voća i površinu pod malinom. Ako ste zakupac, proverite da li ugovor pokriva najmanje deset godina od godine podnošenja zahteva za odobrenje projekta.", "Check the farm register against actual land use and review the fruit sector and raspberry area requirements. For leased land, check that the lease covers at least ten years from the year you apply for project approval.")],
        [t("Pripremite plan i ponude", "Prepare a plan and quotes"),
          t("U poslovnom planu prikažite kako ćete finansirati ulaganje do isplate. Tražite ponude sa sortom, kategorijom i brojem sadnica. Za supstrat navedite sastav i količinu. Uporedite svaku stavku sa listom prihvatljivih troškova iz poziva.", "Show how you will finance the project until reimbursement. Ask for quotes specifying variety, category and plant count, plus substrate composition and quantity. Check each item against the call’s eligible expenditure list.")],
        [t("Podnesite zahtev za odobrenje", "Apply for project approval"),
          t("Pratite uputstvo iz poziva za Meru 1. Sačuvajte potvrdu o predaji. Pre kupovine uporedite odobrene količine i specifikacije sa ponudom dobavljača.", "Follow the instructions in the Measure 1 call and keep proof of submission. Before buying, compare the approved quantities and specifications with the supplier’s quote.")],
        [t("Zatražite isplatu", "Request payment"),
          t("Po završetku ulaganja podnesite poseban zahtev za isplatu u roku iz rešenja. Pripremite račune, dokaze o plaćanju, deklaracije i uverenja za sadni materijal, kao i sertifikat za supstrat ako je deo odobrenog projekta.", "After completing the investment, submit a separate payment claim by the deadline in your decision. Gather invoices, payment records, plant declarations and certificates, and the substrate certificate if included in the approved project.")],
      ].map(([title, body], i) => <li key={title} className="border-t border-pine-800/20 pt-5">
        <h3 className="font-display text-xl font-bold text-pine-900">{i + 1}. {title}</h3>
        <p className="mt-3 leading-relaxed">{body}</p>
      </li>)}
    </ol>
    <div className="flex gap-5 flex-wrap">
      <a href={guide} className={link}>{t("Vodič za Meru 1 (PDF)", "Measure 1 guide (PDF in Serbian)")}</a>
      <a href={ipard} className={link}>{t("Proverite pozive i rokove", "Check calls and deadlines")}</a>
    </div>
  </section>;
}
