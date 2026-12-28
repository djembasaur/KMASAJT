import { NewsPreview } from "./News";
import React, { useState } from "react";
import { Link, useRoute, type Route } from "../lib/router";
import { ALL_CULTURES, cropOrder, getCulturePackages, type CultureSlug } from "../data/cultureData";
import { names } from "../components/supstrat/CultureGrid";
import { PackagesTable } from "../components/supstrat/PackagesTable";
import { CropCTA } from "../components/crop/CropCTA";
import { CropAgronomy } from "../components/crop/CropAgronomy";
import { text as t } from "../data/quizData";
import { VARIETIES } from "../data/varieties";
import { english } from "../i18n/language";

export default function CropDetailPage() {
  const slug = useRoute().split("/").pop() as CultureSlug;
  return ALL_CULTURES[slug] ? <Crop key={slug} slug={slug} /> : null;
}

function Crop({slug}: {slug: CultureSlug}) {
  const [product, choose] = useState("");
  const culture = ALL_CULTURES[slug];
  const items = getCulturePackages(slug);
  if (slug === "ruza") items.sort((a,b) => Number(b.id === "block-treset-5kg") - Number(a.id === "block-treset-5kg"));
  const intro = english ? culture.mixDescriptionEn : culture.mixDescription;
  return <>
    <section className="bg-pine-950 text-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-9 lg:py-12">
        <Link to="/supstrat" className="font-bold text-honey-300">← {t("Sve kulture", "All crops")}</Link>
        <h1 className="mt-5 font-display font-black text-[clamp(2rem,4vw,3.5rem)] leading-tight">
          {english ? names[slug]+" · Coco coir" : "Supstrat za "+culture.nameAcc}
        </h1>
        <p className="max-w-3xl mt-4 leading-relaxed">{intro}</p>
        {slug === "malina" && <Link to="/sadnice" className="inline-block mt-4 underline underline-offset-4">{t("Sadnice maline iz Holandije","Dutch raspberry plants")} →</Link>}
      </div>
    </section>
    <PackagesTable items={items} choose={choose} />
    {slug === "malina" && <section aria-label={t("Povezane sadnice maline","Related raspberry plants")} className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-wrap items-center justify-between gap-4 border-y border-moss-500/20"><Link to="/sadnice" className="font-display font-bold text-pine-950 text-lg">{t("Uporedite sorte maline","Compare raspberry varieties")} →</Link><div className="flex flex-wrap gap-2">{VARIETIES.map(v=><Link key={v.id} to={v.route} className="coir-tag min-h-10 items-center hover:border-rasp-600">{v.name} →</Link>)}</div></section>}
    <CropAgronomy culture={culture} />
    {slug === "malina" && <NewsPreview related="/supstrat/malina" />}
    <CropCTA crop={names[slug]} product={product} />
    <nav aria-label={t("Ostale kulture","Other crops")} className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-wrap gap-3">
      {cropOrder.filter(key=>key!==slug).map(key=><Link key={key} to={("/supstrat/"+key) as Route} className="border border-pine-800/20 rounded-full px-4 py-2 hover:bg-sage-100">{names[key]}</Link>)}
    </nav>
  </>;
}
