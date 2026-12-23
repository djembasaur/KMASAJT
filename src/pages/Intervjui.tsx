import React, { useState } from "react";
import { english } from "../i18n/language";
import { Link, type Route } from "../lib/router";
import transcript from "../data/b92.json";

const t = (sr: string, en: string) => english ? en : sr;
const lang = english ? "en" : "sr";
// Index 0 is the full programme. Indices 1–10 match the numbered cuts.
const videos: Record<"sr" | "en", Partial<Record<number, string>>> = {sr: {0: "HuaWdkrG7V4"}, en: {0: "HuaWdkrG7V4"}};
const placements: Partial<Record<Route, number[]>> = {
  "/": [1], "/sadnice": [2,3,10], "/supstrat": [4,6,9],
  "/baza-znanja": [5], "/sertifikati-i-licence": [2,7], "/kalkulator": [8],
};
const titles = [
  t("Ceo intervju", "Full interview"), t("Savremeni zasad maline", "A modern raspberry farm"),
  t("Sertifikovane sadnice", "Certified plants"), t("Agrobakterija", "Agrobacterium"),
  t("Kokosov supstrat", "Growing in coir"), t("Saveti proizvođačima", "Advice for growers"),
  t("Pojedinačne saksije", "Individual pots"), t("Kvalitet supstrata", "Substrate quality"),
  t("Uštede u proizvodnji", "Production savings"), t("Vek trajanja supstrata", "Substrate lifespan"),
  t("Produžena berba", "Extending the harvest"),
];
const chapters = [
  t("Zasad u Mačvanskom Prnjavoru", "The farm in Mačvanski Prnjavor"),
  t("Izbor i zdravlje sadnica", "Choosing healthy plants"),
  t("Od analize zemljišta do kokosovog supstrata", "From soil analysis to coir"),
  t("Zašto jedna sadnica po posudi?", "Why one plant per pot?"),
  t("Ulaganja i uštede", "Investment and savings"),
  t("Koren i vek trajanja supstrata", "Roots and substrate lifespan"),
  t("Rana i kasna berba", "Early and late harvests"),
];

function Player({index}: {index: number}) {
  const [play, setPlay] = useState(false);
  const id = videos[lang][index];
  const still = index === 0 ? <img className="block w-full h-auto" src="/b92-thumbnail-sr.jpg" width="1280" height="720" alt={t("Intervju sa Sandrom Ćapin za emisiju Plodno i rodno na B92", "B92 interview with Sandra Ćapin on Plodno i rodno (Serbian thumbnail)")} /> : <img className="block w-full" src="/b92-intervju.jpg" width="1280" height="560" alt={t("Sandra Ćapin u zasadu maline tokom razgovora za B92", "Sandra Ćapin in the raspberry greenhouse during the B92 interview")} />;
  if (!id) return still;
  return play ? <iframe className="w-full aspect-video" src={"https://www.youtube-nocookie.com/embed/"+id+"?autoplay=1"} title={titles[index]} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen /> :
    <button className="block relative w-full" onClick={()=>setPlay(true)} aria-label={t("Pusti video – ", "Play video – ")+titles[index]}>
      {still}<span className="absolute inset-0 grid place-items-center bg-black/20"><span className="rounded-full bg-rasp-600 text-white text-2xl p-5">▶</span></span>
    </button>;
}

export function InterviewClips({route}: {route: Route}) {
  const items = (placements[route] ?? []).filter(n=>videos[lang][n]);
  if (!items.length) return null;
  return <section className="max-w-7xl mx-auto px-5 py-14">
    <h2 className="text-3xl font-display font-bold mb-6">B92 · Plodno i rodno</h2>
    <div className="grid sm:grid-cols-2 gap-6">{items.map(n=><article key={n}><Player index={n}/><h3 className="mt-3 font-bold">{titles[n]}</h3></article>)}</div>
    <Link to="/intervjui" className="inline-block mt-6 underline">{titles[0]} →</Link>
  </section>;
}

export default function Intervjui() {
  return <article>
    <header className="bg-pine-950 text-cream">
      <div className="max-w-6xl mx-auto px-5 pt-14 lg:pt-20 pb-10">
        <p className="font-mono text-xs tracking-widest uppercase text-honey-300">{t("Intervjui", "Interviews")} · TV B92 · Plodno i rodno</p>
        <h1 className="mt-5 max-w-4xl font-display font-black text-[clamp(2.1rem,5vw,4.3rem)] tracking-tight leading-[1.06]">{t("Zašto smo malinu posadili u kokosov supstrat?", "Why did we choose coir for our raspberries?")}</h1>
        <p className="my-7 max-w-3xl text-lg leading-relaxed">{t("Analiza zemljišta promenila je plan za zasad u Mačvanskom Prnjavoru. Sandra Ćapin iz INSA KMA objašnjava ekipi televizije B92 kako je izbor supstrata uticao na sve što je usledilo, od broja sadnica u jednoj posudi do organizacije berbe.", "A soil test changed the plans for our farm in Mačvanski Prnjavor. Sandra Ćapin of INSA KMA tells B92 how choosing coir shaped the decisions that followed, from the number of plants per pot to planning the harvest.")}</p>
        <figure><Player index={0}/><figcaption className="flex flex-wrap justify-between gap-2 mt-3 text-sm text-sage-200"><span>Sandra Ćapin · INSA KMA Fields</span><span>TV B92 · 09:36</span></figcaption></figure>
      </div>
    </header>
    <div className="max-w-6xl px-5 mx-auto py-14 grid lg:grid-cols-[1fr_2fr] gap-12">
      <aside className="leading-relaxed">
        <h2 className="font-display font-bold text-2xl mb-4">{t("O emisiji", "About the programme")}</h2>
        <p>{t("„Plodno i rodno“ je poljoprivredna emisija televizije B92. Kroz posete gazdinstvima i razgovore sa proizvođačima, ekipa pokazuje kako se različiti načini proizvodnje primenjuju na terenu.", "Plodno i rodno is an agricultural programme on Serbia’s B92 television channel. Farm visits and conversations with growers show how different production methods work in practice.")}</p>
        <p className="mt-4">{t("U našem plasteniku ekipa je pratila uzgoj sorte Enrosadira. Zašto smo odustali od tri sadnice u istoj posudi? Na kojim poslovima sada štedimo vreme i šta nam omogućava da beremo malinu i kasno u sezoni?", "The crew visited our greenhouse to see how we grow Enrosadira. Why did we stop growing three plants in one container? Where do we save time, and what lets us keep picking late in the season?")}</p>
        <div className="mt-6 flex gap-5 font-bold text-rasp-600"><Link to="/sadnice">{t("Sadnice", "Plants")} →</Link><Link to="/supstrat">{t("Supstrat", "Coir")} →</Link></div>
      </aside>
      <section><h2 className="font-display text-3xl font-black mb-5">{t("Razgovor po temama", "Interview transcript by topic")}</h2>
        {transcript[lang].map(({time,body},i)=><details className="border-t border-pine-900/20 py-5" key={time}>
          <summary className="cursor-pointer text-lg font-bold"><span className="font-mono text-sm text-rasp-600 mr-4">{time}</span>{chapters[i]}</summary>
          <p className="mt-4 leading-relaxed text-ink/80">{body}</p>
        </details>)}
      </section>
    </div>
  </article>;
}
