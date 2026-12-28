import React from "react";
import {Link} from "../../lib/router";
import {SUBSTRATE_CATEGORIES,type SubstrateFormat} from "../../data/substrateCategories";
import {text as t} from "../../data/quizData";
import {Icons} from "../../lib/ui";

const details:Record<SubstrateFormat,{name:string;volumes:string[];mix:string;use:string}>={
 "open-top":{name:t("Otvorena vreća","Open-top bag"),volumes:[t("7,5 L","7.5 L"),"10 L",t("22,5 L","22.5 L")],mix:t("50% kokosov treset / 50% čips","50% coir pith / 50% chips"),use:t("Direktna sadnja, bez dodatne saksije.","Plant directly in the bag, without another pot.")},
 "grow-bag":{name:t("Horizontalna vreća","Horizontal grow bag"),volumes:["12 L"],mix:t("50% kokosov treset / 50% čips","50% coir pith / 50% chips"),use:t("Za rednu sadnju i navodnjavanje u zaštićenom prostoru.","For row planting and irrigation under protection.")},
 "block":{name:t("Presovani blokovi","Compressed blocks"),volumes:["5 kg","7 L"],mix:t("Kokosov treset, čips, vlakna ili mešavina","Coir pith, chips, fibre or blend"),use:t("Za punjenje sopstvenih saksija i pripremu mešavina.","For filling your own containers and preparing blends.")},
 "starter-cube":{name:t("Kocke za rasad","Starter cubes"),volumes:["1 L"],mix:t("100% kokosov treset + hraniva","100% coir pith + nutrients"),use:t("Za početni razvoj korena i proizvodnju rasada.","For early root development and propagation.")}
};

export function SubstrateCategoryCards(){
 return <section id="pakovanja" className="coir-sheet border-b border-moss-500/25 bg-paper">
  <div className="coir-wrap py-10 lg:py-14">
   <div className="coir-catalog-heading"><div><p className="coir-label">{t("Profesionalni kokosov supstrat","Professional coco coir")}</p><h2 className="font-display font-black text-pine-950 text-[clamp(2rem,4vw,3.4rem)] mt-2 leading-tight">INSA ACTIVE PLUS</h2><p className="mt-2 text-lg text-pine-950">{t("Izaberite proizvod","Choose your product")}</p></div><span className="coir-count">{t("4 formata · 9 pakovanja","4 formats · 9 pack options")}</span></div>
   <div className="coir-cards coir-product-catalog">
    {SUBSTRATE_CATEGORIES.map(c=>{
      const d=details[c.type];
      return <article key={c.type} className="coir-card coir-product">
       <Link to={c.route} className="coir-thumb" aria-label={d.name}><img src={c.image} alt={d.name} width="340" height="340" loading="lazy"/></Link>
       <div className="coir-card-inner">
        <p className="coir-product-brand">INSA ACTIVE PLUS</p>
        <h3><Link to={c.route}>{d.name}</Link></h3>
        <p className="coir-product-use">{d.use}</p>
        <dl className="coir-product-data">
         <div><dt>{t("Pakovanja","Pack sizes")}</dt><dd className="coir-tags">{d.volumes.map(v=><span key={v} className="coir-tag">{v}</span>)}</dd></div>
         <div><dt>{t("Sastav","Composition")}</dt><dd>{d.mix}</dd></div>
        </dl>
        <Link to={c.route} className="btn btn-rasp" aria-label={t("Pogledajte proizvod: ","View product: ")+d.name}><span>{t("Pogledajte proizvod","View product")}</span><Icons.arrow className="w-4 h-4 shrink-0"/></Link>
       </div>
      </article>
    })}
   </div>
  </div>
 </section>;
}