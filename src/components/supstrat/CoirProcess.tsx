import React from "react";
import { NEWS, local, newsRoute } from "../../data/news";
import { Link } from "../../lib/router";
import { Icons } from "../../lib/ui";
import { english } from "../../i18n/language";

export function CoirProcess(){
 const article=NEWS.find(a=>a.slug==="from-tree-to-soil");
 if(!article) return null;
 return <section className="coir-sheet border-y border-moss-500/35" aria-labelledby="coir-process-title">
  <div className="coir-wrap py-12 lg:py-20">
   <p className="coir-label">{english?"Behind the product":"Kako nastaje supstrat"}</p>
   <h2 id="coir-process-title" className="mt-3 font-display font-black text-pine-950 text-[clamp(2rem,4vw,3.5rem)] leading-tight">{english?"From Tree to Soil":"Od palme do supstrata"}</h2>
   {!english&&<p className="mt-1 text-sm uppercase tracking-widest font-semibold text-moss-500">From Tree to Soil</p>}
   <p className="mt-4 max-w-3xl leading-relaxed text-ink/80">{local(article.description)}</p>
   <ol className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5 mt-8 list-none">
    {article.sections.slice(0,9).map((s,i)=><li key={s.title.sr} className="relative flex flex-col bg-paper border border-moss-500/45 overflow-hidden">
     <div className="relative aspect-[4/3] overflow-hidden bg-pine-950">
      <img src={s.image} alt={s.alt?local(s.alt):local(s.title)} loading="lazy" width={600} height={450} className="w-full h-full object-cover"/>
      <span className="absolute left-0 top-0 bg-pine-950 text-white px-3 py-2 font-mono text-sm font-bold">{String(i+1).padStart(2,"0")}</span>
     </div><h3 className="text-sm sm:text-lg font-display font-bold text-pine-900 px-3 sm:px-4 py-3 leading-tight">{local(s.title)}</h3>
    </li>)}
   </ol>
   <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
    <p className="text-xs text-ink/65">{english?"Photography: Remmy Substrates, used with permission.":"Fotografije: Remmy Substrates, korišćene uz dozvolu."}</p>
    <Link to={newsRoute(article.slug)} className="btn btn-rasp px-5 py-3">{english?"Explore the full production process":"Pogledajte ceo proces proizvodnje"} <Icons.arrow className="w-4 h-4"/></Link>
   </div>
  </div>
 </section>;
}
