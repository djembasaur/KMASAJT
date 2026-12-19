import React, { useState } from "react";
import { english } from "../i18n/language";
import { CTA, Kicker } from "../lib/ui";

const t = (sr: string, en: string) => english ? en : sr;
const photos = [
  ["plod", t("Zreli plodovi Ofelia SO na biljci", "Ripe Ofelia SO raspberries on the plant")],
  ["izdanak", t("Plodovi na rodnoj grančici", "Berries on a fruiting lateral")],
  ["berba", t("Sveže ubrane maline u plasteniku", "Freshly picked raspberries in the greenhouse")],
  ["pakovanje", t("Ubrana Ofelia SO u posudicama", "Fresh Ofelia SO raspberries in punnets")],
];
const facts = [
  [t("Prosečna masa ploda", "Average berry weight"), t("5,8 g", "5.8 g")],
  [t("Početak glavne berbe", "Main harvest starts"), t("Rana jesen", "Early autumn")],
  [t("Čvrstina ploda", "Fruit firmness"), t("Srednja", "Medium")],
];

export default function Ofelia() {
  const [active, setActive] = useState(0);
  return (
    <section id="ofelia" aria-labelledby="ofelia-title" className="scroll-mt-24 bg-white text-pine-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-9 lg:gap-16 items-start">
          <figure className="min-w-0">
            <img src={`/images/ofelia/${photos[active][0]}.webp`} alt={photos[active][1]}
              className="aspect-square w-full object-cover" width="1100" height="1100" loading="lazy" />
            <div className="grid grid-cols-4 gap-3 mt-3">
              {photos.map(([file, label], i) => (
                <button type="button" key={file} aria-label={label} aria-pressed={i === active}
                  onClick={() => setActive(i)} className={i === active ? "ring-2 ring-rasp-600 ring-offset-2" : "hover:opacity-80"}>
                  <img src={`/images/ofelia/${file}.webp`} alt="" loading="lazy" className="w-full aspect-[4/3] object-cover" />
                </button>
              ))}
            </div>
            <figcaption className="mt-4 text-sm text-ink/75">
              {t("Ofelia SO u našem plasteniku · Fotografije INSA KMA", "Ofelia SO in our greenhouse · Photography by INSA KMA")}
            </figcaption>
          </figure>
          <div>
            <Kicker>{t("Remontantna malina", "Primocane raspberry")} · Rubus idaeus L.</Kicker>
            <h2 id="ofelia-title" className="mt-4 font-display font-black text-[clamp(3rem,6vw,5rem)] leading-none tracking-tight">Ofelia <em className="text-rasp-600">SO</em></h2>
            <p className="mt-6 text-xl leading-relaxed">{t(
              "Ofelia SO rano stiže za jesenju berbu. Jarkocrveni plodovi su ujednačeni, lako se beru i dobro čuvaju nakon berbe, što je važno za prodaju u svežem stanju.",
              "Ofelia SO ripens early in autumn. Its bright red berries are uniform, easy to pick and keep well after harvest, making them well suited to the fresh market."
            )}</p>
            <p className="mt-5 border-l-4 border-rasp-600 pl-4 leading-relaxed">
              {t("Sortu je razvila zadruga Sant’Orsola u Italiji.", "Sant’Orsola developed this variety in Italy.")}{" "}
              <strong>{t("INSA KMA sve sadnice uvozi isključivo iz Holandije.", "INSA KMA imports all its plants exclusively from the Netherlands.")}</strong>
            </p>
            <dl className="my-6 divide-y divide-pine-900/15 border-y border-pine-900/15">
              {facts.map(([label, value]) => <div key={label} className="flex justify-between gap-4 py-3"><dt>{label}</dt><dd className="font-bold text-right">{value}</dd></div>)}
            </dl>
            <h3 className="font-display font-bold text-2xl">{t("Jedna ili dve berbe?", "One harvest or two?")}</h3>
            <p className="mt-3 leading-relaxed">{t(
              "Glavni rod stiže na ovogodišnjim izdancima u ranu jesen. Ako sačuvate izdanke za narednu sezonu, mogu dati i drugi rod u proleće ili početkom leta. Sant’Orsola ocenjuje jesenju rodnost kao visoku, a prolećnu kao srednju. Termini zavise od klime i rezidbe.",
              "The main crop ripens on current-season canes in early autumn. Retaining canes into the next season can give a second crop in spring or early summer. Sant’Orsola rates autumn productivity as high and spring productivity as medium. Timing depends on climate and pruning."
            )}</p>
          </div>
        </div>
        <div className="mt-12 grid md:grid-cols-2 gap-8 lg:gap-16 border-t border-pine-900/15 pt-9 leading-relaxed">
          <div>
            <h3 className="font-display text-2xl font-bold">{t("Kako izgleda u zasadu", "Growth habit and fruit")}</h3>
            <p className="mt-4">{t(
              "Biljka je srednje bujna, kompaktna i uspravna. Grana se od osnove, a otvoren raspored izdanaka olakšava pristup plodovima. Sorti odgovara umerena klima.",
              "Plants are moderately vigorous, compact and upright. They branch from the base, with an open structure that makes the berries easy to reach. The variety suits temperate climates."
            )}</p>
            <p className="mt-3">{t(
              "Plod je srednje krupan do krupan, kupasto-srcolikog oblika, blagog ukusa sa izraženom voćnom aromom. Prosečna masa i ocene rodnosti potiču iz tehničkog lista oplemenjivača.",
              "The medium to large berries have a conical, heart-like shape and a delicate flavour with a distinct fruity note. Average weight and productivity ratings come from the breeder’s technical sheet."
            )}</p>
            <p className="mt-5 flex flex-wrap gap-5 text-sm font-bold text-rasp-600 underline underline-offset-4">
              <a hrefLang="en" href="/images/ofelia/Ofelia-SO-2026.pdf">{t("Sant’Orsola · Tehnički list (PDF)", "Sant’Orsola · Technical sheet (PDF)")}</a>
              <a href="https://patents.justia.com/patent/PP35680">{t("Američki patent PP35,680", "US plant patent PP35,680")}</a>
            </p>
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold">{t("Šta znači sertifikovana sadnica iz Holandije?", "What does Dutch certification mean?")}</h3>
            <p className="mt-4">{t(
              "Sertifikacija obuhvata provere sortne autentičnosti, porekla i zdravstvenog stanja sadnog materijala. U Holandiji Naktuinbouw kontroliše proizvodnju u rasadnicima. Broj partije povezuje sadnice sa proizvođačem i pratećom dokumentacijom.",
              "Certification covers checks on variety identity, origin and plant health. In the Netherlands, Naktuinbouw inspects nursery production. The lot number links the plants to the grower and the accompanying paperwork."
            )}</p>
            <p className="mt-3">{t(
              "Pri preuzimanju uporedite naziv sorte i broj partije na etiketi sa podacima u dokumentaciji. Fitosanitarni sertifikat za izvoz odnosi se na zdravstvene uslove za konkretnu pošiljku.",
              "At delivery, match the variety name and lot number on the label to the accompanying documents. The export phytosanitary certificate addresses plant health requirements for the specific shipment."
            )}</p>
            <a className="inline-block mt-5 text-sm font-bold text-rasp-600 underline underline-offset-4" href="https://www.naktuinbouw.com/inspections">{t("Kako Naktuinbouw sprovodi kontrole", "How Naktuinbouw inspections work")}</a>
          </div>
        </div>
        <div className="mt-9"><CTA id="cta-ofelia" href="#upit" variant="btn-pine">{t("Proverite dostupnost sadnica Ofelia SO", "Check Ofelia SO availability")}</CTA></div>
      </div>
    </section>
  );
}

