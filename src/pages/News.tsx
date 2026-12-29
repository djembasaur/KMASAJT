import React from "react";
import { responsiveImage } from "../data/responsiveHomeImages";
import { newsAvifSrcSet } from "../data/optimizedImageDelivery";
import { english } from "../i18n/language";
import { Link, useRoute, type Route } from "../lib/router";
import { NEWS, local, findNews, newsRoute, type NewsArticle } from "../data/news";
import { Kicker } from "../lib/ui";
import { CONTACT } from "../data/constants";

const t = (sr: string, en: string) => english ? en : sr;
const labels: Record<string, [string,string]> = {
  "/sadnice": ["Sadnice maline","Raspberry plants"],
  "/sadnice/ofelia-so":["Ofelia SO","Ofelia SO"],
  "/sadnice/dolomia-plus":["Dolomia Plus","Dolomia Plus"],
  "/sadnice/enrosadira":["Enrosadira","Enrosadira"],
  "/supstrat": ["Kokosov supstrat","Coco coir"],
  "/supstrat/malina":["Supstrat za malinu","Coir for raspberries"],
  "/intervjui":["Intervjui","Interviews"],
  "/sertifikati-i-licence":["Sertifikati i licence","Certificates and licences"],
  "/kalkulator":["Kalkulator sadnica i supstrata","Plant and coir calculator"],
  "/subvencije":["Subvencije i IPARD","Grants and IPARD"]
};

function DateLabel({ date }: {date: string}) {
  return <time dateTime={date}>{new Date(date+"T12:00:00Z").toLocaleDateString(english?"en-GB":"sr-Latn-RS",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}</time>;
}

const NEWS_CARD_SIZES = "(min-width: 1280px) 394px, (min-width: 1024px) calc((100vw - 96px) / 3), (min-width: 768px) calc((100vw - 72px) / 2), calc(100vw - 32px)";
function NewsCard({ article }: { article: NewsArticle }) {
  return <article className="group bg-white border border-pine-800/15 flex flex-col h-full shadow-sm">
    <Link to={newsRoute(article.slug)} className="block overflow-hidden aspect-[16/10] bg-pine-900" aria-label={local(article.title)}>
      <picture className="block w-full h-full">
        {newsAvifSrcSet[article.image] && <source type="image/avif" srcSet={newsAvifSrcSet[article.image]} sizes={NEWS_CARD_SIZES} />}
        <img className="w-full h-full object-cover group-hover:scale-[1.035] transition-transform duration-500" loading="lazy" width={800} height={500} src={article.image} {...responsiveImage(article.image, NEWS_CARD_SIZES)} alt={local(article.alt)} />
      </picture>
    </Link>
    <div className="flex flex-col flex-1 p-6">
      <p className="text-xs font-mono text-moss-500 uppercase tracking-wide flex flex-wrap gap-2"><span>{local(article.category)}</span><span aria-hidden="true">·</span><DateLabel date={article.date}/></p>
      <h2 className="mt-3 font-display text-pine-900 font-bold text-xl leading-tight"><Link to={newsRoute(article.slug)} className="hover:text-rasp-600">{local(article.title)}</Link></h2>
      <p className="mt-3 text-sm leading-relaxed text-ink/75">{local(article.description)}</p>
      <Link to={newsRoute(article.slug)} className="mt-auto pt-5 text-sm text-pine-800 font-semibold underline underline-offset-4">{t("Pročitajte više","Read more")} <span aria-hidden="true">→</span><span className="sr-only">: {local(article.title)}</span></Link>
    </div>
  </article>;
}
export function NewsPreview({ related }: {related?: Route}) {
  const articles = (related ? NEWS.filter(a=>a.related.includes(related)) : NEWS).slice(0,3);
  if (!articles.length) return null;
  return <section className="bg-paper border-y border-pine-800/10" aria-labelledby={related ? "related-news" : "latest-news"}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-20">
      <Kicker>{t("Aktuelnosti","News & Insights")}</Kicker>
      <div className="mt-3 flex flex-wrap gap-4 items-end justify-between">
        <h2 id={related ? "related-news" : "latest-news"} className="font-display font-black text-pine-900 text-[clamp(2rem,4vw,3rem)] tracking-tight">{related ? t("Pročitajte i","Related insights") : t("Najnovije iz INSA KMA","Latest from INSA KMA")}</h2>
        <Link to="/aktuelnosti" className="text-pine-800 font-semibold underline underline-offset-4">{t("Sve aktuelnosti","All news and insights")} →</Link>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">{articles.map(article=><NewsCard key={article.slug} article={article}/>)}</div>
    </div>
  </section>;
}
export default function NewsPage() {
  const article = findNews(useRoute());
  if (article) return <ArticlePage article={article}/>;
  return <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-20">
    <Kicker>{t("INSA KMA FIELDS","INSA KMA FIELDS")}</Kicker>
    <h1 className="mt-4 font-display font-black text-pine-900 text-[clamp(2.5rem,5vw,4rem)] tracking-tight">{t("Aktuelnosti","News & Insights")}</h1>
    <p className="mt-4 max-w-2xl text-ink/75 leading-relaxed">{t("Vesti iz naše proizvodnje i praktični saveti o sadnicama maline, kokosovom supstratu i planiranju zasada.","Updates from our production and practical advice on raspberry plants, coco coir and plantation planning.")}</p>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">{NEWS.map(a=><NewsCard key={a.slug} article={a}/>)}</div>
    <p className="mt-10"><Link to="/baza-znanja" className="font-semibold text-pine-800 underline underline-offset-4">{t("Pogledajte i Bazu znanja","Explore the knowledge base")}</Link></p>
  </section>;
}
function ArticlePage({article}: {article: NewsArticle}) {
  const process=article.slug==="from-tree-to-soil";
  return <article className="max-w-5xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
    <nav aria-label={t("Putanja","Breadcrumb")} className="text-sm text-pine-800 mb-7"><Link to="/" className="underline">{t("Početna","Home")}</Link> / <Link to="/aktuelnosti" className="underline">{t("Aktuelnosti","News & Insights")}</Link></nav>
    <header>
      <Kicker>{local(article.category)}</Kicker>
      <h1 className="mt-4 font-display font-black leading-tight tracking-tight text-pine-900 text-[clamp(2rem,5vw,3.9rem)]">{local(article.title)}</h1>
      <p className="mt-4 text-ink/65 text-sm"><DateLabel date={article.date}/> · INSA KMA FIELDS</p>
      <p className="mt-5 max-w-3xl leading-relaxed text-lg text-ink/80">{local(article.description)}</p>
    </header>
    {!process&&<figure className="mt-8 overflow-hidden"><img className="w-full object-cover max-h-[520px]" width={1000} height={600} src={article.image} alt={local(article.alt)}/><figcaption className="mt-2 text-sm text-ink/60">{local(article.alt)}</figcaption></figure>}
    <div className={process?"mt-9 space-y-5":"max-w-3xl mt-9 space-y-9"}>{article.sections.map((s,i)=><section key={s.title.sr} className={s.image?"grid md:grid-cols-2 gap-4 sm:gap-7 items-center border border-moss-500/45 bg-paper p-4 sm:p-6":undefined}>{s.image&&<figure className="relative bg-pine-950 overflow-hidden"><img src={s.image} alt={s.alt?local(s.alt):local(s.title)} loading={i===0?"eager":"lazy"} className="w-full max-h-[420px] object-contain" width={800} height={600}/><span className="absolute top-0 left-0 bg-pine-950 text-white font-bold font-mono px-4 py-2">{String(i+1).padStart(2,"0")}</span></figure>}<div><h2 className="font-display font-bold text-2xl text-pine-900">{local(s.title)}</h2>{local(s.body).split("\n\n").map((paragraph,i)=><p key={i} className="mt-3 leading-relaxed text-ink/80 whitespace-pre-line">{paragraph}</p>)}{s.sources?.length ? <aside className="mt-4 border-l-2 border-moss-500/55 pl-4"><p className="text-xs font-semibold uppercase tracking-wide text-ink/60">{t("Stručni izvori","Technical sources")}</p><ul className="mt-2 space-y-2">{s.sources.map(source=><li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-pine-800 underline underline-offset-4 break-words">{local(source.label)} ↗</a></li>)}</ul></aside>:null}</div></section>)}</div>
    {process&&<div className="mt-8 p-6 bg-pine-950 text-cream"><h2 className="text-2xl font-display font-bold">{t("Profesionalni kokosov supstrat INSA ACTIVE PLUS","INSA ACTIVE PLUS professional coco coir")}</h2><p className="mt-3">{t("Pogledajte dostupne formate i tehničku dokumentaciju. Za više informacija kontaktirajte nas putem telefona.","Explore available formats and technical documents. For more information, contact us by phone.")}</p><div className="mt-5 flex gap-4 flex-wrap"><Link to="/supstrat" className="btn btn-rasp px-5 py-3">{t("Pogledajte supstrate","Explore coco coir")}</Link><a href={CONTACT.phoneHref} className="btn px-5 py-3 border border-cream">{CONTACT.phone}</a></div></div>}
    {article.phoneConsultation && <div className="mt-10 p-6 sm:p-8 bg-pine-950 text-cream border border-moss-500/60"><h2 className="font-display font-bold text-2xl">{t("Planirate novi malinjak?","Planning a new raspberry plantation?")}</h2><p className="mt-2 max-w-xl leading-relaxed">{t("Za više informacija o sortama, sadnicama i dokumentaciji kontaktirajte nas putem telefona.","For more information about cultivars, plants and documentation, contact us by phone.")}</p><a href={CONTACT.phoneHref} className="mt-5 inline-flex btn btn-rasp px-5 py-3 font-semibold">{CONTACT.phone}</a></div>}
    {article.youtube && <a href={article.youtube} target="_blank" rel="noopener noreferrer" className="inline-block mt-9 bg-pine-900 text-white font-semibold px-5 py-3">{t("Pogledajte snimke na našem YouTube kanalu","Watch the videos on our YouTube channel")} →</a>}
    <aside className="bg-paper border border-pine-800/10 mt-10 p-6 sm:p-8"><h2 className="font-display text-pine-900 font-bold text-xl">{t("Korisni linkovi","Useful links")}</h2><ul className="mt-4 grid sm:grid-cols-2 gap-3">{article.related.map(r=><li key={r}><Link to={r as Route} className="text-pine-800 underline underline-offset-4">{labels[r]?.[english?1:0] ?? r}</Link></li>)}</ul><p className="mt-6"><Link to="/kontakt" className="font-semibold text-pine-800 underline underline-offset-4">{t("Za više informacija kontaktirajte nas","Contact us for more information")}</Link></p></aside>
  </article>;
}
