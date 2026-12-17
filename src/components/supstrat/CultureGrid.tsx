import React from "react";
import { Link, type Route } from "../../lib/router";
import { cropOrder, type CultureSlug } from "../../data/cultureData";
import { cultureIcons } from "../../assets/substrate";
import { text as t } from "../../data/quizData";

export const names: Record<CultureSlug,string> = {
  malina: t("Malina","Raspberry"), kupina: t("Kupina","Blackberry"),
  borovnica: t("Borovnica","Blueberry"), jagoda: t("Jagoda","Strawberry"),
  paradajz: t("Paradajz","Tomato"), krastavac: t("Krastavac","Cucumber"),
  paprika: t("Paprika","Pepper"), "plavi-patlidzan": t("Patlidžan","Aubergine"),
  ruza: t("Cveće","Flowers"),
};

export function CultureGrid({children}: {children: React.ReactNode}) {
  return <section className="bg-paper border-b border-pine-800/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-moss-600">{t("INSA REMMY · Kokosov supstrat","INSA REMMY · Coco coir")}</p>
          <h1 className="mt-2 font-display font-black text-pine-950 tracking-tight text-[clamp(2rem,4vw,3.8rem)] leading-tight">{t("Šta gajite?", "What do you grow?")}</h1>
          <p className="mt-2 text-ink/75">{t("Izaberite kulturu da vidite koja pakovanja i mešavine možete da koristite.", "Choose a crop to see suitable formats and blends.")}</p>
        </div>
        <div className="flex flex-wrap gap-5">
        <a href="#priprema" className="font-bold text-pine-900 underline underline-offset-4">{t("Priprema", "Preparation")} ↓</a>
        <a href="#sertifikati" className="font-bold text-pine-900 underline underline-offset-4">{t("Sertifikati", "Certifications")} ↓</a>
        <a href="#pakovanja" className="font-bold text-rasp-600 underline underline-offset-4">{t("Sva pakovanja", "All products")} ↓</a>
        </div>
      </div>
      <nav aria-label={t("Izbor kulture","Choose a crop")} className="grid grid-cols-3 gap-2 sm:gap-4">
        {cropOrder.map(slug => <Link key={slug} to={("/supstrat/"+slug) as Route}
          className="group flex flex-col sm:flex-row items-center justify-center sm:justify-start px-1 sm:px-4 lg:px-7 py-3 gap-1 sm:gap-3 lg:gap-6 bg-white rounded-xl border border-pine-800/15 hover:border-moss-500 hover:shadow-md transition focus-visible:ring-2 focus-visible:ring-rasp-600">
          <img alt="" src={cultureIcons[slug]} width="105" height="105" className="size-16 lg:size-24 object-contain motion-safe:group-hover:scale-105 transition-transform" />
          <span className="text-pine-950 font-display font-bold text-[clamp(.78rem,2.8vw,1rem)] lg:text-xl">{names[slug]}</span>
          <span aria-hidden className="hidden lg:block ml-auto text-moss-500 text-xl">→</span>
        </Link>)}
      </nav>
      <div className="mt-5 flex flex-wrap justify-between items-center gap-4 bg-sage-100 p-5 rounded-xl">
        <p className="font-display font-bold text-pine-900 text-lg">{t("Niste sigurni da li vam treba vreća ili blok?", "Not sure whether to choose a bag or a block?")}</p>
        {children}
      </div>
    </div>
  </section>;
}
