import React, { useState } from "react";
import { SUBSTRATE_PACKAGES, type SubstratePackage } from "../../data/substratePackages";
import { text as t } from "../../data/quizData";
import { english } from "../../i18n/language";
import { categoryForFormat } from "../../data/substrateCategories";
import { Link } from "../../lib/router";

const formats = {
  "open-top": t("Otvorene vreće", "Open-top bags"),
  "grow-bag": t("Horizontalne vreće", "Horizontal bags"),
  block: t("Blokovi", "Blocks"),
  "starter-cube": t("Kocke za rasad", "Starter cubes"),
};

const titles: Record<string,string> = {
  "open-top-7.5": t("Otvorena vreća · 7,5 L","Open-top bag · 7.5 L"),
  "open-top-10": t("Otvorena vreća · 10 L","Open-top bag · 10 L"),
  "open-top-22.5": t("Otvorena vreća · 22,5 L","Open-top bag · 22.5 L"),
  "grow-bag-12": t("Horizontalna vreća · 12 L","Horizontal bag · 12 L"),
  "block-treset-5kg": t("Kokosov treset · 5 kg","Coir pith · 5 kg"),
  "block-cips-5kg": t("Kokosov čips · 5 kg","Coir chips · 5 kg"),
  "block-vlakna-5kg": t("Kokosova vlakna · 5 kg","Coir fibre · 5 kg"),
  "block-treset-cips-7l": t("Blok treseta i čipsa · 7 L","Pith and chip block · 7 L"),
  "starter-cube-1l": t("Kocka za rasad · 1 L","Starter cube · 1 L"),
};

function mix(item: SubstratePackage) {
  if (item.composition.includes("50%")) return t("50% kokosov treset · 50% kokosov čips","50% coir pith · 50% coir chips");
  if (item.id === "block-vlakna-5kg") return t("100% kokosova vlakna","100% coir fibre");
  if (item.id === "block-cips-5kg") return t("100% kokosov čips","100% coir chips");
  return t("100% kokosov treset","100% coir pith");
}

export function PackagesTable({items, choose}: {
  items?: SubstratePackage[];
  choose?: (title: string) => void;
}) {
  const [filter, setFilter] = useState("");
  const [volume, setVolume] = useState("");
  const available = (items ?? SUBSTRATE_PACKAGES).filter(p => !filter || p.type === filter);
  const bags = available.filter(p => p.type === "open-top").map(p => {
    const value = p.volumeLiters.replace(/[± L]/g, "").replace(",", ".");
    return {item: p, value, label: (english ? value : value.replace(".", ",")) + " L"};
  });
  const current = bags.find(b => b.value === volume) ?? bags[0];
  const shown = available.filter(p => p.type !== "open-top" || p === current?.item);
  const title = (item: SubstratePackage) => item.type === "open-top"
    ? t("Otvorena vreća · ", "Open-top bag · ") + current.label : titles[item.id];
  return <section id="pakovanja" className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-16 scroll-mt-24">
    <h2 className="font-display font-black tracking-tight text-pine-950 text-[clamp(1.75rem,3vw,2.6rem)]">
      {items ? t("Pakovanja za vašu kulturu","Products for your crop") : t("Pakovanja kokosovog supstrata","Coir products")}
    </h2>
    {!items && <div className="flex flex-wrap gap-2 mt-5">
      {Object.entries({"": t("Sve","All"), ...formats}).map(([id,name]) =>
        <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}
          className={"rounded-full border border-pine-800/20 px-4 py-2 text-sm font-bold "+(filter === id ? "bg-pine-900 text-white" : "bg-white hover:bg-sage-100")}>{name}</button>)}
    </div>}
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
      {shown.map(item => <article key={item.type === "open-top" ? item.type : item.id} className="bg-white border border-pine-800/15 rounded-xl overflow-hidden flex flex-col">
        <img src={item.image} alt={title(item)} loading="lazy" className="h-48 w-full object-contain p-3" />
        <div className="p-5 border-t border-pine-800/10 flex flex-col flex-1">
          <h3 className="font-display font-bold text-xl text-pine-950">{title(item)}</h3>
          {item.type === "open-top" && bags.length > 1 && <fieldset className="mt-3">
            <legend className="text-sm mb-2">{t("Izaberite zapreminu", "Choose volume")}</legend>
            <div className="flex flex-wrap gap-2">{bags.map(b => <button key={b.value} type="button"
              aria-pressed={current === b} onClick={() => setVolume(b.value)}
              className={"rounded-lg px-3 py-2 text-sm border border-pine-800/20 " + (current === b ? "bg-pine-900 text-white" : "bg-white")}>{b.label}</button>)}</div>
          </fieldset>}
          <p className="mt-2 text-sm">{mix(item)}</p>
          {item.volumeLiters.includes("hidrirano") && <p className="font-bold text-moss-600 mt-2">{item.volumeLiters.replace("hidrirano",t("posle natapanja","after hydration"))}</p>}
          <details className="my-4 text-sm">
            <summary className="cursor-pointer font-bold text-pine-900 py-2">{t("Dimenzije, obrada, pH i EC","Dimensions, treatment, pH and EC")}</summary>
            <p>{(english ? item.dimensions.replace(",",".") : item.dimensions).replace(/×/g," × ")}</p>
            <p className="my-1">{item.buffered ? t("Dvaput ispran i puferisan supstrat","Double-washed and buffered coir") : t("Neisprana vlakna bez puferisanja","Unwashed, unbuffered fibre")}</p>
            <p>pH {english ? item.ph : item.ph.replace(/\./g,",")} · EC {item.washed === "unwashed" ? t("nije naveden","unspecified") : english ? item.ec : item.ec.replace(".",",")}</p>
          </details>
          <Link to={categoryForFormat(item.type)!.route} className="mt-2 mb-3 text-sm font-bold text-pine-900 underline underline-offset-4">{t("Detalji kategorije i priprema","Category details and preparation")} →</Link>
          <a href="#upit" onClick={() => choose?.(title(item))} className="mt-auto font-bold text-rasp-600 hover:underline">
            {t("Zatražite ponudu","Request a quote")} →</a>
        </div>
      </article>)}
    </div>
  </section>;
}
