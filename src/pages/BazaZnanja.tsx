import { knowledgeGroups } from "../data/knowledgeFaq";
import { english } from "../i18n/language";
import { Link, type Route } from "../lib/router";
import { translate } from "../i18n/language";
import React, { useMemo, useState } from "react";
import { ARTICLES, CONTACT, type Article } from "../data";
import { SUBSTRATE_CATEGORIES } from "../data/substrateCategories";
import { VARIETIES } from "../data/varieties";
import { CTA, Icons, Kicker, Reveal } from "../lib/ui";
import { FinalCTA } from "./Home";

const CATS = ["Sve", "Sadnice", "Supstrat", "Fertirigacija", "Zasadi", "Subvencije"] as const;
type Cat = (typeof CATS)[number];

const catColor: Record<Article["cat"], string> = {
  Sadnice: "bg-rasp-100 text-rasp-700",
  Supstrat: "bg-sage-100 text-pine-700",
  Fertirigacija: "bg-honey-100 text-[#8a5e12]",
  Zasadi: "bg-pine-900 text-sage-200",
  Subvencije: "bg-honey-400 text-pine-950",
};

function ArticleCard({ a, i }: { a: Article; i: number }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal delay={(i % 2) * 100}>
      <article
        className={`group h-full flex flex-col bg-white border transition-all duration-400 ${
          open
            ? "border-rasp-500/60 shadow-[0_26px_54px_-30px_rgba(194,34,73,0.35)]"
            : "border-pine-800/12 hover:border-moss-500/50 hover:-translate-y-1 hover:shadow-[0_24px_48px_-30px_rgba(12,26,18,0.35)]"
        }`}
      >
        <button
          className="text-left p-6 sm:p-7 cursor-pointer flex-1"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          <div className="flex items-center justify-between gap-4">
            <span
              className={`font-mono text-[10.5px] uppercase tracking-[0.16em] px-2.5 py-1 ${catColor[a.cat]}`}
            >
              {a.cat}
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[11px] text-ink/50">
              <Icons.clock className="w-3.5 h-3.5" />
              {a.mins} min
            </span>
          </div>
          <h2 className="mt-4 font-display font-bold text-[19.5px] sm:text-[21px] leading-snug text-pine-900 group-hover:text-rasp-600 transition-colors">
            {a.title}
          </h2>
          <p className="mt-3 text-[14.5px] leading-relaxed text-ink/70">{a.excerpt}</p>
          <span className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-moss-500">
            {open ? "Zatvorite tekst" : "Pročitajte ceo tekst"}
            <span
              className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
            >
              <Icons.chevron className="w-3.5 h-3.5" />
            </span>
          </span>
        </button>
        <div className={`acc-body ${open ? "open" : ""}`}>
          <div>
            <div className="px-6 sm:px-7 pb-7 space-y-3.5 border-t border-pine-800/10 pt-5">
              {a.body.map((p, j) => (
                <p key={j} className="text-[14.5px] leading-relaxed text-ink/78">
                  {p}
                </p>
              ))}
              <a
                href="/kontakt/"
                className="inline-flex items-center gap-2 font-semibold text-rasp-600 hover:text-rasp-500 transition-colors pt-1"
              >
                Postavite pitanje stručnjaku
                <Icons.arrow className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function VarietyKnowledge() {
  const [query,setQuery] = useState("");
  const normalise = (value:string) => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  const q = normalise(query.trim());
  const results = VARIETIES.filter(v=>!q || normalise(JSON.stringify(v)).includes(q));
  const t=(sr:string,en:string)=>english?en:sr;
  return <section id="sorte-maline" className="scroll-mt-24 mb-14 rounded-none bg-white border border-pine-800/12 p-4 sm:p-7 lg:p-9 shadow-sm">
    <Kicker>{t("Sortni priručnik","Cultivar handbook")}</Kicker>
    <h2 className="mt-4 font-display font-black tracking-tight text-pine-950 text-[clamp(1.7rem,3.5vw,2.7rem)]">{t("Sadnice maline: sve o sortama","Raspberry plants: cultivar guide")}</h2>
    <p className="mt-3 text-ink/75 leading-relaxed max-w-3xl">{t("Ofelia SO, Dolomia Plus i Enrosadira — tehničke karakteristike, rezultati ogleda, izbor sistema gajenja i praktični odgovori. Podaci su usklađeni sa profilima sorti.","Ofelia SO, Dolomia Plus and Enrosadira — technical characteristics, trial results, growing systems and practical answers. Data is shared with the cultivar profiles.")}</p>
    <div className="mt-6 flex flex-col sm:flex-row gap-3 items-start sm:items-end">
      <label className="block w-full max-w-lg text-sm font-semibold text-pine-950">{t("Pretražite sortni priručnik","Search the cultivar handbook")}<input type="search" value={query} onChange={e=>setQuery(e.target.value)} className="field mt-2 w-full" placeholder={t("npr. Dolomia, mašinsko branje, Ofelia, Brix","e.g. Dolomia, machine harvesting, Ofelia, Brix")} /></label>
      <Link to="/sadnice" className="btn btn-pine px-5 py-3 shrink-0">{t("Uporedite sve sorte","Compare all varieties")} <Icons.arrow className="w-4 h-4" /></Link>
    </div>
    <div className="mt-6 grid gap-3">
      {results.map(v=><details key={v.id} className="group rounded-none border border-pine-800/12 bg-cream/50 overflow-hidden">
        <summary className="cursor-pointer list-none flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5 text-pine-950"><div><h3 className="font-display font-bold text-xl sm:text-2xl">{v.name}</h3><p className="mt-1 text-sm font-normal text-ink/75">{v.text}</p></div><span aria-hidden="true" className="text-rasp-600 font-bold text-xl group-open:rotate-45 transition">+</span></summary>
        <div className="p-4 sm:p-5 border-t border-pine-800/12 bg-white">
          {!v.fruitSpecs && <><h4 className="font-display font-bold text-lg text-pine-950">{t("Karakteristike sorte","Cultivar characteristics")}</h4><dl className="mt-3 grid grid-cols-2 lg:grid-cols-3 gap-px border border-pine-800/10 rounded-none overflow-hidden bg-sage-100">{[[t("Masa ploda","Berry weight"),v.mass],[t("Sazrevanje","Ripening"),v.season],[t("Rodnost i ciklus","Productivity & cycle"),v.yieldRating],[t("Odvajanje ploda","Fruit detachment"),v.detachment],[t("Način berbe","Picking method"),v.harvesting],[t("Namena","Recommended use"),v.recommended]].map(([label,value])=><div key={label} className="bg-white p-3"><dt className="text-xs text-ink/65">{label}</dt><dd className="mt-1 font-semibold leading-snug text-pine-950">{value}</dd></div>)}</dl></>}
          {v.fruitSpecs && <><h4 className="font-display font-bold text-lg text-pine-950">{t("Karakteristike ploda","Fruit characteristics")}</h4><dl className="mt-3 grid grid-cols-2 lg:grid-cols-3 gap-px border border-pine-800/10 rounded-none overflow-hidden bg-sage-100">{v.fruitSpecs.map(item=><div key={item.title} className="bg-white p-3"><dt className="text-xs text-ink/65">{item.title}</dt><dd className="mt-1 font-semibold leading-snug text-pine-950">{item.text}</dd></div>)}</dl></>}
          {v.plantSpecs && <><h4 className="mt-6 font-display font-bold text-lg text-pine-950">{t("Sortne karakteristike","Cultivar characteristics")}</h4><dl className="mt-3 grid grid-cols-2 lg:grid-cols-3 gap-px border border-pine-800/10 rounded-none overflow-hidden bg-sage-100">{v.plantSpecs.map(item=><div key={item.title} className="bg-white p-3"><dt className="text-xs text-ink/65">{item.title}</dt><dd className="mt-1 font-semibold leading-snug text-pine-950">{item.text}</dd></div>)}</dl></>}
          {v.unspecifiedSpecs && <p className="mt-4 text-sm leading-relaxed text-ink/70"><strong>{t("Nisu navedeni podaci: ","Data not specified: ")}</strong>{v.unspecifiedSpecs.join("; ")}.</p>}
          {v.trialSpecs && <><h4 className="mt-6 font-display font-bold text-lg text-pine-950">{t("Zapažanja iz referentnih ogleda","Reference trial observations")}</h4><p className="mt-2 text-xs text-ink/65">{t("Rezultati konkretnih istorijskih ispitivanja; nisu garantovane karakteristike drugih proizvodnih sistema.","Results of specific historical trials; not guaranteed characteristics of other production systems.")}</p><dl className="mt-3 grid grid-cols-2 lg:grid-cols-3 gap-px border border-pine-800/10 rounded-none overflow-hidden bg-sage-100">{v.trialSpecs.map(item=><div key={item.title} className="bg-white p-3"><dt className="text-xs text-ink/65">{item.title}</dt><dd className="mt-1 font-semibold leading-snug text-pine-950">{item.text}</dd></div>)}</dl></>}
          <h4 className="mt-6 font-display font-bold text-xl text-pine-950">{t("Tehnologija i planiranje proizvodnje","Cultivation and production planning")}</h4><div className="mt-3 grid sm:grid-cols-2 gap-3">{v.details.map(item=><article key={item.title} className="rounded-none border border-pine-800/10 p-4"><h5 className="font-bold text-pine-950">{item.title}</h5><p className="mt-2 text-sm leading-relaxed text-ink/75">{item.text}</p></article>)}</div>
          <h4 className="mt-6 font-display font-bold text-xl text-pine-950">{t("Pitanja i odgovori","Questions and answers")}</h4><div className="mt-3 divide-y divide-pine-800/10">{v.faq.map(item=><details key={item.title} className="py-3"><summary className="cursor-pointer text-pine-800 font-semibold">{item.title}</summary><p className="mt-2 text-sm text-ink/75 leading-relaxed">{item.text}</p></details>)}</div>
          <Link to={v.route} className="mt-5 inline-flex items-center gap-2 font-bold text-rasp-600 hover:underline">{t("Pogledajte kompletan profil ","View complete profile: ")}{v.name}<Icons.arrow className="w-4 h-4"/></Link>
        </div>
      </details>)}
      {!results.length && <p role="status" className="text-sm text-ink/75">{t("Nema rezultata. Pokušajte naziv sorte ili drugi pojam.","No results. Try a cultivar name or another term.")}</p>}
    </div>
  </section>;
}
export default function BazaZnanja() {
  const [cat, setCat] = useState<Cat>("Sve");
  const list = useMemo(
    () => (cat === "Sve" ? ARTICLES : ARTICLES.filter((a) => a.cat === cat)),
    [cat]
  );

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 field-rows opacity-60" aria-hidden="true" />
        <div
          className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full opacity-50"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--color-sage-300) 55%, transparent) 0%, transparent 65%)",
          }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-12 lg:pt-20">
          <Reveal>
            <Kicker>Baza znanja</Kicker>
            <h1 className="mt-5 font-display font-black text-pine-900 tracking-tight text-[clamp(2.2rem,5.4vw,3.9rem)] leading-[1.04] max-w-3xl">
              {english ? "Knowledge that translates into " : "Znanje koje se meri "}<em className="italic text-rasp-600">{english ? "yield" : "u rodu"}</em>
            </h1>
            <p className="mt-6 max-w-2xl text-[16.5px] leading-relaxed text-ink/75">
              Praktični saveti o izboru sadnica i supstrata, fertirigaciji i prijavi za subvencije.
            </p>
          </Reveal>
          <Reveal delay={150} className="mt-9 flex flex-wrap gap-2">
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-4 py-2 font-mono text-[12px] uppercase tracking-[0.14em] border cursor-pointer transition-all duration-300 ${
                  cat === c
                    ? "bg-pine-900 text-honey-300 border-pine-900"
                    : "bg-white/70 text-pine-900 border-pine-800/20 hover:border-moss-500/60 hover:-translate-y-0.5"
                }`}
              >
                {c}
              </button>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 lg:pb-24">
        {(cat === "Sve" || cat === "Sadnice") && <VarietyKnowledge />}
        <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-moss-500 mb-6">
          {list.length} {list.length === 1 ? "tekst" : "tekstova"}
          {cat !== "Sve" ? ` · ${translate(cat)}` : ""}
        </p>
        <div className="grid md:grid-cols-2 gap-6" key={cat}>
          {list.map((a, i) => (
            <ArticleCard key={a.title} a={a} i={i} />
          ))}
        </div>

        <section className="mt-14" aria-labelledby="practical-faq">
          <Kicker>{english ? "Practical questions" : "Praktična pitanja"}</Kicker>
          <h2 id="practical-faq" className="mt-4 font-display font-black text-pine-900 text-3xl">{english ? "Knowledge base: answers before you plan and order" : "Baza znanja: odgovori pre planiranja i nabavke"}</h2>
          <p className="mt-3 text-ink/75">{english ? "Check documents, calculations, packaging and grant requirements before making decisions." : "Proverite dokumentaciju, kalkulacije, pakovanja i uslove podsticaja pre donošenja odluka."}</p>
          <div className="mt-8 grid lg:grid-cols-2 gap-6 items-start">
            {knowledgeGroups.map(group => <section key={group.title[0]} className="bg-white border border-pine-800/15 p-5 sm:p-6">
              <h3 className="font-display font-bold text-xl text-pine-900">{group.title[english ? 1 : 0]}</h3>
              <div className="mt-4 divide-y divide-pine-800/10">
                {group.entries.map(entry => <details key={entry[0]} className="py-3"><summary className="cursor-pointer font-semibold text-pine-800">{entry[english ? 2 : 0]}</summary><p className="mt-3 text-sm leading-relaxed text-ink/75">{entry[english ? 3 : 1]}</p></details>)}
              </div>
              <Link to={group.related as Route} className="mt-4 block text-pine-800 font-semibold underline underline-offset-4">{({"/sertifikati-i-licence":english?"Certificates and licences":"Sertifikati i licence","/kalkulator":english?"Calculator":"Kalkulator","/supstrat":english?"Coir catalogue":"Katalog supstrata","/subvencije":english?"Grants and IPARD":"Subvencije i IPARD","/sadnice":english?"Raspberry cultivar catalogue":"Katalog sorti maline"} as Record<string,string>)[group.related]} →</Link>
              {group.related==="/supstrat"&&<div className="mt-3 flex flex-wrap gap-2">{SUBSTRATE_CATEGORIES.map(c=><Link key={c.type} to={c.route} className="border border-moss-500/40 bg-paper px-2.5 py-2 text-sm font-semibold text-pine-950 hover:border-rasp-600">{c.name} →</Link>)}</div>}
            </section>)}
          </div>
        </section>
        <Reveal delay={100}>
          <div className="mt-14 bg-pine-950 dark-rows text-cream px-6 sm:px-10 py-10 grid lg:grid-cols-[1fr_auto] gap-8 items-center">
            <div>
              <h2 className="font-display font-bold text-[clamp(1.5rem,2.8vw,2.1rem)] tracking-tight leading-snug">
                Imate konkretno pitanje za <em className="italic text-honey-300">vaš zasad?</em>
              </h2>
              <p className="mt-3 text-[15px] text-sage-200/85 max-w-xl">
                Navedite koju kulturu gajite, površinu i lokaciju zasada kako bismo vam dali konkretnu preporuku.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <CTA id="cta-baza" href="/kontakt" size="lg">
                Postavite pitanje
              </CTA>
              <a href={CONTACT.phoneHref} className="btn btn-ghostlight px-6 py-4 text-base">
                <Icons.phone className="w-4.5 h-4.5" />
                {CONTACT.phone}
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <FinalCTA idPrefix="baza" />
    </>
  );
}
