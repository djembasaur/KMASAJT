import React,{useState} from "react";
import {NewsPreview} from "./News";
import {CropCTA} from "../components/crop/CropCTA";
import {SupstratQuizModal} from "../components/SupstratQuizModal";
import {CultureGrid} from "../components/supstrat/CultureGrid";
import {SubstrateCategoryCards} from "../components/supstrat/SubstrateCategoryCards";
import {CoirHero} from "../components/supstrat/FlagshipOverview";
import {GrowingGuide} from "../components/supstrat/GrowingGuide";
import {CoirPrepGuide} from "../components/supstrat/CoirPrepGuide";
import {FormatDocuments} from "../components/supstrat/FormatDocuments";
import {Link} from "../lib/router";
import {Icons} from "../lib/ui";
import {text as t} from "../data/quizData";
export default function Supstrat(){
 const [open,setOpen]=useState(false);
 return <>
  <CoirHero/>
  <SubstrateCategoryCards/>
  <section id="kviz" className="coir-quiz-promo">
   <div className="coir-wrap coir-quiz-inner">
    <div><p className="text-xs uppercase tracking-widest font-bold text-honey-300">{t("Niste sigurni šta da izaberete?","Not sure which product to choose?")}</p>
      <h2 className="mt-2 font-display font-black text-[clamp(1.5rem,3vw,2.2rem)] leading-tight">{t("Odigraj kviz i saznaj koji ti supstrat treba","Take the quiz and find the substrate you need")}</h2></div>
    <button type="button" className="btn btn-rasp py-3.5 px-6 shrink-0" aria-haspopup="dialog" onClick={()=>setOpen(true)}>{t("Pokreni kviz","Start quiz")} <Icons.arrow className="w-4 h-4"/></button>
   </div>
  </section>
  {open&&<SupstratQuizModal close={()=>setOpen(false)}/>}
  <CultureGrid/>
  <GrowingGuide/>
  <div id="priprema" className="coir-sheet"><CoirPrepGuide/></div>
  <FormatDocuments/>
  <section className="coir-wrap py-8 flex flex-wrap gap-4 justify-between items-center border-y border-moss-500/35">
   <div><p className="coir-label">{t("Planiranje proizvodnje","Production planning")}</p><h2 className="mt-1 font-display font-bold text-pine-950 text-2xl">{t("Koliko vam supstrata treba?","How much coir do you need?")}</h2></div>
   <Link to="/kalkulator" className="btn btn-ghost px-5 py-3">{t("Otvorite kalkulator","Open calculator")} →</Link>
  </section>
  <NewsPreview related="/supstrat"/>
  <CropCTA product="INSA ACTIVE PLUS"/>
 </>;
}