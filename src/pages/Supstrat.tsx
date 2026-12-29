import React,{useState} from "react";
import {NewsPreview} from "./News";
import {InterviewClips} from "./Intervjui";
import {CropCTA} from "../components/crop/CropCTA";
import {SupstratQuizModal} from "../components/SupstratQuizModal";
import {CultureGrid} from "../components/supstrat/CultureGrid";
import {SubstrateCategoryCards} from "../components/supstrat/SubstrateCategoryCards";
import {CoirHero} from "../components/supstrat/FlagshipOverview";
import {CoirProcess} from "../components/supstrat/CoirProcess";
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
  <section aria-labelledby="coir-grants-title" className="coir-wrap py-8 lg:py-10">
   <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center bg-paper border-2 border-moss-500/40 p-5 sm:p-7">
    <div className="flex items-start gap-4">
     <span className="w-11 h-11 shrink-0 flex items-center justify-center bg-pine-900 text-honey-300"><Icons.shield className="w-6 h-6"/></span>
     <div className="min-w-0">
      <p className="coir-label">{t("Podsticaji Ministarstva poljoprivrede","Ministry of Agriculture subsidies")}</p>
      <h2 id="coir-grants-title" className="mt-1 font-display font-black text-pine-950 text-[clamp(1.3rem,2.4vw,1.9rem)]">{t("Podsticaji za kokosov supstrat za maline i borovnice","Subsidies for coco coir substrate for raspberries and blueberries")}</h2>
      <p className="mt-2 text-sm sm:text-base text-ink/80 leading-relaxed">{t("Nabavka kokosovog supstrata sa odgovarajućim sertifikatom može biti prihvatljiv trošak pri podizanju proizvodnih zasada maline i borovnice u saksijama ili vrećama, u okviru podsticaja","Purchases of coco coir substrate with the relevant certificate may qualify as eligible expenditure for establishing commercial raspberry and blueberry plantations in pots or grow bags under the subsidy programme of the")}{" "}<a href="https://www.minpolj.gov.rs/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 text-pine-900 font-semibold">{t("Ministarstva poljoprivrede, šumarstva i vodoprivrede Republike Srbije","Ministry of Agriculture, Forestry and Water Management of the Republic of Serbia")}</a>.</p>
      <p className="mt-2 text-xs sm:text-sm text-ink/65">{t("Ostvarivanje prava zavisi od uslova važećeg pravilnika, javnog poziva i dokumentacije za konkretan zasad.","Eligibility depends on the applicable regulation, public call and documentation for the specific plantation.")}</p>
     </div>
    </div>
    <Link to="/subvencije" className="btn btn-rasp px-5 py-3 self-start lg:self-center">{t("Više o subvencijama","Learn about subsidies")} <Icons.arrow className="w-4 h-4"/></Link>
   </div>
  </section>
  <CultureGrid/>
  <GrowingGuide/>
  <InterviewClips route="/supstrat"/>
  <CoirProcess/>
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