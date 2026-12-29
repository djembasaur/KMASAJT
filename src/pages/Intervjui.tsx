import React, { useState } from "react";
import { english } from "../i18n/language";
import { Link, type Route } from "../lib/router";
import transcript from "../data/b92.json";

const t = (sr: string, en: string) => english ? en : sr;
const lang = english ? "en" : "sr";
// Index 0 is the full interview; indices 1–9 match the verified YouTube uploads.
const videos: Record<"sr" | "en", Record<number, string>> = {"sr":{"0":"HuaWdkrG7V4","1":"Vq9ruud7mYw","2":"hC_XDXBIu9M","3":"dBXpN3Bbw6Y","4":"p_msdPCovzI","5":"kbDMcXoOYgs","6":"JV-JAhFUxu0","7":"bKsxcoYVZko","8":"iBCR4DfIT4E","9":"BYrVhlOvBjM"},"en":{"0":"6lAFCWM1nDg","1":"nDj9x8Ukvkk","2":"sEX8O5wufJY","3":"ZW7h8H2qGFo","4":"52VbqOuOmtY","5":"mV_hym71U1U","6":"INY1e559gvw","7":"P2jrk04am2A","8":"f_NFhYmvHpQ","9":"9sME6vqlo74"}};
const placements: Partial<Record<Route, number[]>> = {
  "/sadnice": [1],
  "/sertifikati-i-licence": [2],
  "/aktuelnosti/poreklo-sadnica-maline": [3],
  "/baza-znanja": [4],
  "/supstrat": [5],
  "/supstrat/malina": [6],
  "/kalkulator": [7],
  "/supstrat/otvorene-vrece": [8],
  "/sadnice/enrosadira": [9],
  "/intervjui": [1,2,3,4,5,6,7,8,9],
};
const clip = [
  { title: t("Ceo intervju","Full interview"), description: t("Sandra Ćapin govori o uzgoju maline u kokosovom supstratu i iskustvu iz sopstvenog zasada.","Sandra Ćapin discusses growing raspberries in coco coir and her experience from the plantation."), duration: "9:37" },
  { title: t("Savremeni zasad maline u kontrolisanim uslovima","Modern raspberry growing in controlled conditions"), description: t("Pogledajte iskustva iz zasada u Mačvanskom Prnjavoru i savremeni pristup proizvodnji maline.","Explore the farm in Mačvanski Prnjavor and its approach to modern raspberry cultivation."), duration: "0:47" },
  { title: t("Zašto su važne sertifikovane sadnice?","Why certified raspberry plants matter"), description: t("Sandra Ćapin objašnjava zašto su poreklo i kvalitet sadnog materijala važni za budući zasad.","Sandra Ćapin explains why the origin and quality of planting material matter for a new plantation."), duration: "1:14" },
  { title: t("Agrobakterija u zasadu: iskustvo iz prakse","Agrobacterium in raspberry plantations"), description: t("Iskustvo iz sopstvene proizvodnje sa agrobakterijom i reagovanjem agronoma.","First-hand experience with Agrobacterium in raspberry production and the response from agronomists."), duration: "0:29" },
  { title: t("Šta proveriti pre podizanja zasada?","What to check before establishing a plantation"), description: t("Analiza zemljišta, vode i savet agronoma: odluke koje prethode sadnji.","Soil and water testing and agronomic advice: decisions growers make before planting."), duration: "1:07" },
  { title: t("Kokosov supstrat: pH, EC i priprema","Coco coir: pH, EC and preparation"), description: t("Zašto smo u proizvodnji izabrali kokosov supstrat i šta je važno pri njegovoj pripremi.","Why we chose coco coir for production and what matters when preparing it."), duration: "1:00" },
  { title: t("Zašto jedna sadnica po saksiji?","Why one plant per pot?"), description: t("Sandra Ćapin govori o broju sadnica u jednoj posudi i iskustvu iz konkretnog zasada.","Sandra Ćapin discusses the number of plants per pot and her experience in this particular plantation."), duration: "0:56" },
  { title: t("Uštede u proizvodnji maline","Cost savings in raspberry production"), description: t("Kako tehnološki izbori mogu uticati na potrošnju resursa i troškove proizvodnje.","How cultivation choices can affect the use of resources and production costs."), duration: "1:18" },
  { title: t("Koliko dugo traje kokosov supstrat?","How long can coco coir be used?"), description: t("Iskustva iz prakse o veku trajanja supstrata i njegovoj upotrebi u narednim sezonama.","Practical experience with coir's useful life and its use across growing seasons."), duration: "1:38" },
  { title: t("Kako produžiti sezonu berbe maline?","How to extend the raspberry harvest season"), description: t("Iskustvo iz proizvodnje sorte Enrosadira u kontrolisanim uslovima i mogućnosti produžene berbe.","Experience growing Enrosadira in controlled conditions and the possibilities for extending harvests."), duration: "0:46" },
];
function thumb(index: number) {
  if (index===0) return english ? "/interview-thumbs/00-en.jpg" : "/b92-thumbnail-sr.jpg";
  return "/interview-thumbs/"+String(index).padStart(2,"0")+"-"+lang+".jpg";
}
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
  const meta = clip[index];
  return <div className="w-full aspect-video overflow-hidden bg-pine-950" data-video-id={id}>
    {play ? <iframe className="block w-full h-full" src={"https://www.youtube-nocookie.com/embed/"+id+"?autoplay=1&rel=0"} title={meta.title} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /> :
      <button type="button" className="group relative block w-full h-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rasp-600" onClick={()=>setPlay(true)} aria-label={t("Pusti video: ", "Play video: ")+meta.title}>
        <img className="block w-full h-full object-cover" src={thumb(index)} width="768" height="432" loading={index===0?"eager":"lazy"} decoding="async" alt={meta.title}/>
        <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-black/5 group-hover:bg-black/20 transition-colors"><span className="flex items-center justify-center bg-rasp-600 text-white w-14 h-14 rounded-full shadow-lg border-2 border-white/70 group-hover:scale-110 transition-transform"><svg viewBox="0 0 24 24" width="25" height="25" fill="currentColor"><path d="M8 5v14l12-7z"/></svg></span></span>
        <span className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 text-xs text-white font-mono">{meta.duration}</span>
      </button>}
  </div>;
}
function ClipCard({index, compact}: {index:number; compact:boolean}) {
  const meta=clip[index];
  const id=videos[lang][index];
  return <article className={"bg-paper border border-moss-500/40 overflow-hidden "+(compact?"grid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center":"flex flex-col")}>
    <Player index={index}/>
    <div className="p-5 sm:p-6">
      <p className="text-xs uppercase tracking-wide font-mono text-moss-500">{t("Saveti iz prakse","Grower insights")} · {meta.duration}</p>
      <h3 className="mt-2 font-display font-bold text-pine-950 text-xl leading-tight">{meta.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-ink/80">{meta.description}</p>
      <a className="mt-4 inline-flex items-center gap-2 font-semibold text-pine-900 underline underline-offset-4 text-sm" href={"https://www.youtube.com/watch?v="+id} target="_blank" rel="noopener noreferrer">{t("Pogledajte na YouTube-u","Watch on YouTube")} ↗</a>
    </div>
  </article>;
}
export function InterviewClips({route}: {route: Route}) {
  const items = placements[route] ?? [];
  if (!items.length) return null;
  const collection=route==="/intervjui";
  const schemas=items.map(i=>{
    const [m,s]=clip[i].duration.split(":").map(Number);
    return {"@context":"https://schema.org","@type":"VideoObject",name:clip[i].title,description:clip[i].description,thumbnailUrl:"https://www.insakma.com"+thumb(i),uploadDate:"2026-12-29",duration:"PT"+(m?m+"M":"")+s+"S",embedUrl:"https://www.youtube-nocookie.com/embed/"+videos[lang][i],url:"https://www.youtube.com/watch?v="+videos[lang][i]};
  });
  return <section className="border-y border-moss-500/25 bg-paper/80" aria-labelledby="interview-clips-title">
    <div className={(collection?"max-w-7xl":"max-w-5xl")+" mx-auto px-4 sm:px-6 py-10 lg:py-14"}>
      <p className="text-xs font-mono uppercase tracking-widest text-moss-500 font-bold">TV B92 · Plodno i rodno</p>
      <h2 id="interview-clips-title" className="mt-2 font-display font-black text-pine-950 text-[clamp(1.6rem,3vw,2.45rem)]">{collection?t("Intervju po temama","Interview by topic"):t("Sandra Ćapin: iskustva iz prakse","Sandra Ćapin: grower insights")}</h2>
      <p className="mt-2 max-w-2xl text-sm sm:text-base text-ink/75 leading-relaxed">{collection?t("Devet kratkih izdvojenih tema iz razgovora o savremenom uzgoju maline.","Nine short interviews on practical topics in modern raspberry growing."):t("Kratak tematski video iz emisije „Plodno i rodno“.","A short topical clip from the programme Plodno i rodno.")}</p>
      <div className={collection?"grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6":"grid gap-4 mt-6"}>{items.map(n=><ClipCard key={n} index={n} compact={!collection}/>)}</div>
      {!collection&&<Link to="/intervjui" className="mt-5 inline-block font-semibold text-pine-900 underline underline-offset-4">{t("Ceo intervju i ostali video saveti","Full interview and more video insights")} →</Link>}
    </div>
    <script type="application/ld+json">{JSON.stringify(schemas)}</script>
  </section>;
}

export default function Intervjui() {
  return <article>
    <header className="bg-pine-950 text-cream">
      <div className="max-w-6xl mx-auto px-5 pt-14 lg:pt-20 pb-10">
        <p className="font-mono text-xs tracking-widest uppercase text-honey-300">{t("Intervjui", "Interviews")} · TV B92 · Plodno i rodno</p>
        <h1 className="mt-5 max-w-4xl font-display font-black text-[clamp(2.1rem,5vw,4.3rem)] tracking-tight leading-[1.06]">{t("Zašto smo malinu posadili u kokosov supstrat?", "Why did we choose coir for our raspberries?")}</h1>
        <p className="my-7 max-w-3xl text-lg leading-relaxed">{t("Analiza zemljišta promenila je plan za zasad u Mačvanskom Prnjavoru. Sandra Ćapin iz INSA KMA objašnjava ekipi televizije B92 kako je izbor supstrata uticao na sve što je usledilo, od broja sadnica u jednoj posudi do organizacije berbe.", "A soil test changed the plans for our farm in Mačvanski Prnjavor. Sandra Ćapin of INSA KMA tells B92 how choosing coir shaped the decisions that followed, from the number of plants per pot to planning the harvest.")}</p>
        <figure><Player index={0}/><figcaption className="flex flex-wrap justify-between gap-2 mt-3 text-sm text-sage-200"><span>Sandra Ćapin · INSA KMA Fields</span><span>TV B92 · 09:37</span></figcaption></figure>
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
