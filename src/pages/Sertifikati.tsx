import React from "react";
import PageHero from "../components/PageHero";
import { OriginCerts } from "../components/supstrat/OriginCerts";
import { IMG } from "../data/constants";
import { english } from "../i18n/language";
import { Link } from "../lib/router";
import { VARIETIES } from "../data/varieties";

const t = (sr: string, en: string) => english ? en : sr;
const steps = [
  [t("Poreklo i identitet sorte", "Origin and variety identity"),
   t("Rasadnik vodi evidenciju o poreklu matičnih biljaka i njihovom razmnožavanju. Broj partije na etiketi povezuje sadnice koje preuzimate sa tom evidencijom. Tako se proverava sledljivost konkretne partije sorti Ofelia SO, Dolomia Plus i Enrosadira.", "Nurseries record the origin of mother plants and their propagation. The lot number on the label connects the plants you receive to these records, allowing traceability of each Ofelia SO, Dolomia Plus and Enrosadira lot.")],
  [t("Kontrole u rasadniku", "Nursery inspections"),
   t("Holandska inspekcijska služba Naktuinbouw proverava proizvodnju sadnog materijala. Kontrole obuhvataju dokumentaciju, sortnu autentičnost i zdravstveno stanje biljaka. Uz vizuelne preglede, prema programu kontrole uzimaju se uzorci za laboratorijska ispitivanja.", "The Dutch inspection service Naktuinbouw checks nursery production. Inspections cover records, variety identity and plant health. Visual checks may be supplemented by laboratory testing under the applicable inspection programme.")],
  [t("Fitosanitarna kontrola pri izvozu", "Plant health checks before export"),
   t("Holandska uprava NVWA nadležna je za fitosanitarni nadzor. Pri izvozu se proverava da li pošiljka ispunjava biljnozdravstvene zahteve zemlje uvoza. Fitosanitarni sertifikat odnosi se na konkretnu pošiljku, dok se sorta i kategorija sadnog materijala proveravaju u dokumentaciji partije.", "The Dutch authority NVWA oversees plant health. Export checks assess the shipment against the importing country’s plant health requirements. The phytosanitary certificate covers that shipment. The lot documents identify the variety and planting material category.")],
];
const source = "underline underline-offset-4 font-bold text-rasp-600";
export default function Sertifikati() {
  return <>
    <PageHero kicker={t("Sertifikati i licence", "Certificates and licences")}
      title={<>{t("Šta zapravo znači ", "What does a ")}<em className="text-rasp-600">{t("„sertifikovana sadnica“", "‘certified plant’")}</em>{t(" iz Holandije?", " from the Netherlands really mean?")}</>}
      text={t("INSA KMA uvozi sadnice maline isključivo iz Holandije. Kako da proverite koju sortu dobijate, gde je proizvedena i kroz koje je kontrole prošla? Počnite od etikete na pakovanju i broja partije.", "INSA KMA imports raspberry plants exclusively from the Netherlands. How can you check which variety you are receiving, where it was grown and which checks it passed? Start with the label and the lot number.")}
      img={IMG.dutchNursery} alt={t("Redovi sadnica u holandskom rasadniku", "Rows of young plants in a Dutch nursery")} loading="eager">
      <a href="#sadnice" className="btn btn-pine px-5 py-3">{t("Sadnice maline", "Raspberry plants")} ↓</a>
      <a href="#sertifikati" className="btn btn-ghost px-5 py-3">{t("Oznake supstrata", "Coir quality marks")} ↓</a>
    </PageHero>
    <article id="sadnice" className="bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-20">
        <div>
          <h2 className="font-display text-4xl font-black tracking-tight text-pine-950">{t("Od matične biljke do vašeg zasada", "From mother plant to your farm")}</h2>
          <aside className="mt-8 border-l-4 border-rasp-600 pl-5 leading-relaxed">
            <h3 className="font-bold">{t("Pri preuzimanju sadnica", "When the plants arrive")}</h3>
            <p className="mt-2">{t("Uporedite naziv sorte, kategoriju i broj partije na etiketi sa pratećim dokumentima. Sačuvajte etiketu uz račun. Ako se podaci razlikuju, fotografišite etiketu i javite nam se pre sadnje.", "Match the variety, category and lot number on the label to the accompanying documents. Keep the label with your invoice. If anything differs, photograph the label and contact us before planting.")}</p>
          </aside>
        </div>
        <div className="space-y-8">
          {steps.map(([title, body], i) => <section key={title} className="flex gap-4 sm:gap-7">
            <span className="font-mono text-rasp-600 pt-1" aria-hidden="true">0{i+1}</span>
            <div><h3 className="font-display font-bold text-2xl text-pine-950">{title}</h3><p className="mt-3 leading-relaxed text-ink/80">{body}</p></div>
          </section>)}
          <div className="flex flex-wrap gap-5 text-sm">
            <a className={source} href="https://www.naktuinbouw.com/inspections">{t("Naktuinbouw · Kontrole rasadnika", "Naktuinbouw · Inspections")}</a>
            <a className={source} href="https://www.nvwa.nl/onderwerpen/plant/export-planten-groenten-fruit-plantaardige-producten/planten-plantmateriaal-groente-of-fruit-exporteren-dit-moet-u-regelen">{t("NVWA · Izvoz biljaka", "NVWA · Plant exports")}</a>
          </div>
        </div>
      </div>
    </article>
    <section className="bg-pine-950 text-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="font-display text-3xl font-black">{t("Šta pokriva licenca za sortu?", "What does a variety licence cover?")}</h2>
          <p className="mt-4 leading-relaxed">{t("Za zaštićenu sortu licenca određuje ko sme da je razmnožava i pod kojim uslovima. Za svaku sortu i konkretnu partiju sadnog materijala proveravaju se odgovarajuća dokumentacija, sledljivost i ovlašćenja prema važećim propisima. Informacije o dokumentima zatražite od našeg tima.", "A licence sets out who may propagate a protected variety and under what conditions. The US patents linked here describe the varieties and their traits. To verify a particular nursery’s authorisation or a lot certificate, request the relevant documents.")}</p>
        </div>
        <div className="divide-y divide-cream/20">
          {VARIETIES.map(v => <Link className="flex justify-between flex-wrap gap-2 py-4 items-center hover:underline" key={v.id} to={v.route}><strong className="font-display text-xl">{v.name}</strong><span className="text-honey-300">{t("Profil i tehnički podaci","Profile and technical data")} →</span></Link>)}
          <p className="pt-4 text-sm text-sage-200">{t("Dokumentacija se odnosi na konkretnu partiju i proverava se pre isporuke.","Documentation relates to the specific lot and is checked before delivery.")}</p>
        </div>
      </div>
    </section>
    <OriginCerts />
    <section id="omri" className="scroll-mt-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <p className="font-mono text-xs uppercase tracking-widest text-moss-600">Remmy Substrates India Private Limited</p>
        <h2 className="mt-3 font-display text-3xl font-black">{t("OMRI sertifikati po proizvodu", "OMRI certificates by product")}</h2>
        <p className="mt-4 max-w-3xl leading-relaxed">{t("Uporedite naziv na pakovanju sa nazivom u dokumentu. OMRI ocenjuje pojedinačne proizvode za upotrebu u organskoj proizvodnji. Oznaka se ne odnosi na ceo asortiman niti potvrđuje organski status vašeg zasada.", "Match the name on the packaging to the certificate. OMRI reviews individual inputs for organic production. A listing does not cover the full range or certify your farm as organic.")}</p>
        <p className="mt-3 max-w-3xl leading-relaxed">{t("Na sve četiri PDF kopije naveden je rok do 1. juna 2027. Pre upotrebe proverite aktuelni status kod izdavaoca.", "All four PDF copies show an expiry date of 1 June 2027. Check the current status with the issuer before use.")}</p>
        <ul className="mt-7 divide-y divide-pine-900/15 border-y border-pine-900/15">
          {[
            ["18830", "Remmy 5kg Washed Coco Block"],
            ["22824", "Remmy Propagation Cubes"],
            ["15344", "REMMY Embracing Roots PROSPER+"],
            ["15342", "REMMY Embracing Roots SPRING"],
          ].map(([id, name]) => <li key={id} className="py-5 flex flex-wrap justify-between gap-4 items-center">
            <div><h3 className="font-display text-lg font-bold">{name}</h3><span className="font-mono text-sm">rem-{id}</span></div>
            <div className="flex flex-wrap items-center gap-5 text-sm">
              <a className={source} href={"https://www.omri.org/mfg/rem/certificate/"+id}>{t("Proverite na OMRI", "Verify on OMRI")} ↗</a>
              <a className="btn btn-pine px-4 py-3" download href={"/dokumenta/omri-rem-"+id+".pdf"} aria-label={t("Preuzmite PDF za ", "Download PDF for ")+name}>{t("Preuzmite PDF", "Download PDF")} ↓</a>
            </div>
          </li>)}
        </ul>
        <p className="mt-6"><a className={source} href="https://www.rhp.nl/en/product/coir-products">{t("Proverite REMMY u registru RHP za kokosove proizvode", "Check REMMY in the RHP coir product register")} ↗</a></p>
      </div>
    </section>
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 flex flex-wrap items-center justify-between gap-6">
      <div><h2 className="font-display text-2xl font-bold">{t("Potrebna vam je dokumentacija?", "Need documentation?")}</h2>
      <p className="mt-2">{t("Pošaljite nam naziv sorte ili supstrata i broj partije ako ga imate.", "Send us the variety or coir product name and the lot number if available.")}</p></div>
      <Link to="/kontakt" className="btn btn-pine px-6 py-4">{t("Zatražite dokumentaciju", "Request documents")} →</Link>
    </section>
  </>;
}
