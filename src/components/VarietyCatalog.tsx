import React, { useState } from "react";
import { english } from "../i18n/language";
import { VARIETIES, type VarietyProfile } from "../data/varieties";
import { CONTACT, IMG } from "../data";
import { ALL_CULTURES, getCulturePackages } from "../data/cultureData";
import { categoryForFormat } from "../data/substrateCategories";
import { Link } from "../lib/router";
import { CTA, Icons, Kicker } from "../lib/ui";
import { MauticInquiryForm } from "./MauticInquiryForm";

const t = (sr: string, en: string) => english ? en : sr;
export const SEEDLING_INTEREST = "Sadnice Maline (Enrosadira/Ofelia)";

export function VarietyCard({ variety: v, compact = false }: { variety: VarietyProfile; compact?: boolean }) {
  return (
    <article id={!compact && v.id === "ofelia-so" ? "ofelia" : undefined} className="scroll-mt-28 group flex flex-col h-full bg-white border border-moss-500/35 rounded-none overflow-hidden shadow-[0_12px_32px_-22px_rgba(12,26,18,0.3)] transition hover:border-moss-500/50 hover:shadow-lg">
      <Link to={v.route} aria-label={t("Detalji sorte " + v.name,"Explore " + v.name)} className="relative block m-3 sm:m-4 mb-0 sm:mb-0 p-1 bg-white border border-moss-500/55 rounded-none overflow-hidden">
        <div className={`relative mx-auto aspect-[3/4] max-w-full ${compact ? "h-52" : "h-72 sm:h-80 lg:h-[340px]"}`} style={{containerType:"inline-size"}}>
          <img style={{backgroundColor:"#fff"}} src={v.thumbnail} alt={v.gallery[0].alt} width={864} height={1152} loading="lazy" className="w-full h-full bg-white rounded-none object-contain" />
          <span aria-hidden="true" data-variety-image-label className="absolute top-[4.6%] left-[4.6%] flex items-center whitespace-nowrap bg-[#194632] text-white rounded-[0.36em] font-bold leading-none overflow-hidden" style={{fontSize:"5.25cqw",padding:"0.30em 0.58em 0.32em 0.64em"}}><span className="absolute left-[0.16em] top-[0.14em] bottom-[0.14em] w-[0.17em] rounded-[0.05em] bg-rasp-600" />{v.name}</span>
        </div>
        <span className="absolute right-4 bottom-4 bg-paper text-pine-950 border border-moss-500/55 rounded-none px-3 py-1 text-[11px] font-semibold tracking-wide">{v.badge}</span>
      </Link>
      <div className={`flex flex-1 flex-col ${compact ? "p-4" : "p-5 sm:p-7"}`}>
        <div className="flex justify-between items-center gap-3">
          <h3 className="font-display font-black text-pine-950 text-2xl sm:text-[28px] leading-tight"><Link to={v.route}>{v.name}</Link></h3>
          <span className="font-mono text-sm font-semibold text-rasp-600">{v.no}</span>
        </div>
        <p className="mt-3 leading-relaxed text-ink/75 text-[14.5px]">{v.text}</p>
        {!compact && <ul className="mt-5 flex flex-wrap gap-2">{v.traits.map(trait => <li key={trait} className="bg-paper border border-moss-500/55 rounded-none text-pine-950 text-[12px] px-3 py-1.5 font-semibold">{trait}</li>)}</ul>}
        <div className="mt-auto pt-6"><Link to={v.route} className="btn btn-rasp inline-flex items-center gap-2 px-4 py-3 text-[14px] rounded-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine-900">
          {t("Detaljnije o sorti","Explore variety")} <Icons.arrow className="w-4 h-4" />
        </Link></div>
      </div>
    </article>
  );
}

export function VarietyCatalog() {
  return (
    <section id="sorte" className="scroll-mt-24 bg-paper border-y border-pine-800/10" style={{backgroundImage:"repeating-linear-gradient(65deg, transparent 0 46px, color-mix(in srgb, var(--color-moss-500) 9%, transparent) 46px 47px)"}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-3xl">
            <Kicker>{t("Katalog sadnica","Plant catalogue")}</Kicker>
            <h2 className="mt-4 font-display font-black text-pine-950 tracking-tight text-[clamp(1.8rem,4vw,3rem)] leading-tight">{t("Tri sorte. Izaberite pravu za vaš zasad.","Three varieties. Choose the right one for your farm.")}</h2>
            <p className="mt-4 text-ink/75 max-w-2xl leading-relaxed">{t("Pogledajte karakteristike, kvalitet ploda, rodnost i tehnologiju gajenja. Dostupnost i termine isporuke proverite pre rezervacije.","Explore fruit quality, productivity and cultivation characteristics. Confirm availability and delivery dates before reserving.")}</p>
          </div>
          <a href="#poredjenje" className="text-rasp-600 font-bold underline underline-offset-4">{t("Uporedite sorte ↓","Compare varieties ↓")}</a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7 mt-8 lg:mt-11">
          {VARIETIES.map(v => <VarietyCard key={v.id} variety={v} />)}
        </div>
      </div>
    </section>
  );
}

export function VarietyComparison() {
  const rows: [string, keyof VarietyProfile][] = [
    [t("Prosečna masa ploda","Average berry weight"), "mass"],
    [t("Period sazrevanja","Ripening season"), "season"],
    [t("Čvrstina ploda","Berry firmness"), "firmness"],
    [t("Rodnost i ciklus","Productivity & cycle"), "yieldRating"],
    [t("Odvajanje ploda","Fruit detachment"), "detachment"],
    [t("Način berbe","Picking method"), "harvesting"],
    [t("Najpogodnija namena","Recommended use"), "recommended"],
  ];
  return (
    <section id="poredjenje" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-20">
      <Kicker>{t("Uporedni pregled","At a glance")}</Kicker>
      <h2 className="font-display font-black text-pine-950 mt-4 text-[clamp(1.8rem,3.6vw,2.8rem)]">{t("Koja sorta odgovara vašem sistemu?","Which variety suits your growing system?")}</h2>
      <div className="hidden md:block mt-8 border border-pine-800/12 rounded-none overflow-hidden shadow-sm">
        <table className="w-full table-fixed text-left bg-white text-[14px] border-collapse">
          <thead><tr className="bg-pine-950 text-cream"><th scope="col" className="p-5">{t("Karakteristika","Characteristic")}</th>{VARIETIES.map(v => <th scope="col" className="p-5" key={v.id}><Link to={v.route} className="hover:underline">{v.name}</Link></th>)}</tr></thead>
          <tbody>{rows.map(([label, key], i) => <tr key={key} className={i % 2 ? "bg-sage-100/50" : "bg-white"}><th scope="row" className="p-5 text-pine-950 font-semibold">{label}</th>{VARIETIES.map(v => <td className={'p-4 lg:p-5 border-l border-pine-800/10 ' + (key === "harvesting" && v.id === "dolomia-plus" ? "font-bold text-pine-950 bg-sage-100" : "")} key={v.id}>{String(v[key])}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <div className="md:hidden grid gap-4 mt-7">
        {VARIETIES.map(v => <div key={v.id} className="bg-white border border-pine-800/12 rounded-none p-4 shadow-sm"><Link to={v.route} className="font-display font-bold text-xl text-pine-950">{v.name} →</Link><dl className="mt-3 divide-y divide-pine-800/10">{rows.map(([label,key]) => <div key={key} className="py-2.5 grid grid-cols-[1fr_1fr] gap-2 text-sm"><dt className="text-ink/65">{label}</dt><dd className="font-semibold text-right text-pine-950">{String(v[key])}</dd></div>)}</dl></div>)}
      </div>
      <p className="mt-5 max-w-4xl text-sm leading-relaxed text-ink/65">{t("Prikaz pomaže pri planiranju proizvodnog ciklusa. Rezultate pojedinačnih ogleda pogledajte na profilu sorte; nisu direktno uporedivi jer uslovi proizvodnje nisu isti.","Use the comparison to plan production cycles. Individual trial results are explained on the variety profile; different growing conditions prevent direct yield comparisons.")}</p>
    </section>
  );
}

export function SeedlingInquiry({ defaultVariety = "", id = "sadnice" }: { defaultVariety?: string; id?: string }) {
  return (
    <section id="upit" className="scroll-mt-24 bg-pine-950 dark-rows text-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-20 grid lg:grid-cols-[1.2fr_1fr] gap-10 items-center">
        <div>
          <Kicker light>{t("Informacije i rezervacije","Availability & reservations")}</Kicker>
          <h2 className="mt-4 font-display font-black text-[clamp(1.9rem,4.1vw,3.4rem)] leading-tight">{defaultVariety ? t("Planirate sadnju sorte ","Planning to grow ") + defaultVariety + "?" : t("Planirate novu sezonu?","Planning your next season?")}</h2>
          <p className="mt-5 max-w-xl text-sage-200/90 leading-relaxed">{t("Pošaljite podatke o lokaciji, površini i željenom terminu. Proverićemo raspoloživost sertifikovanih sadnica, tipove sadnog materijala i potrebnu dokumentaciju.","Tell us the location, growing area and preferred planting date. We'll confirm certified plant availability, plant types and required documentation.")}</p>
          <a href={CONTACT.phoneHref} className="mt-6 btn btn-ghostlight px-6 py-4"><Icons.phone className="w-5 h-5" /> {CONTACT.phone}</a>
        </div>
        <MauticInquiryForm defaultInterest={SEEDLING_INTEREST} defaultVariety={defaultVariety} showVariety formTitle={{sr:"Upit za sadnice",en:"Plant inquiry"}} />
      </div>
    </section>
  );
}

function RecommendedSubstrates({ variety }: { variety: VarietyProfile }) {
  const culture = ALL_CULTURES.malina;
  const products = getCulturePackages("malina");
  const info: Record<string,{title:string;stage:string;description:string;mix:string}> = {
    "starter-cube-1l": {title:t("Kocka za rasad · 1 L","Starter cube · 1 L"),stage:t("Mlade biljke","Young plants"),description:t("Za početnu fazu uzgoja i razvoj korena mladih biljaka.","For the early growing stage and root development of young plants."),mix:t("100% kokosov treset","100% coir pith")},
    "block-treset-cips-7l": {title:t("Blok treseta i čipsa · 7 L","Pith and chip block · 7 L"),stage:t("Priprema posuda","Container preparation"),description:t("Za pripremu sopstvenih posuda nakon natapanja bloka.","For filling your own containers after hydrating the block."),mix:t("50% kokosov treset · 50% čips","50% coir pith · 50% coir chips")},
    "open-top-7.5": {title:t("Otvorena vreća · 7,5 L","Open-top bag · 7.5 L"),stage:t("Uzgoj u vrećama","Bag cultivation"),description:t("Kompaktnije pakovanje za uzgoj uz kontrolisano navodnjavanje.","A more compact format for cultivation with controlled irrigation."),mix:t("50% kokosov treset · 50% čips","50% coir pith · 50% coir chips")},
    "open-top-10": {title:t("Otvorena vreća · 10 L","Open-top bag · 10 L"),stage:t("Uzgoj u vrećama","Bag cultivation"),description:t("Veća zapremina supstrata za sistem koji zahteva više prostora u zoni korena.","A larger substrate volume for a system requiring more root-zone space."),mix:t("50% kokosov treset · 50% čips","50% coir pith · 50% coir chips")},
  };
  const ordered = ["starter-cube-1l","block-treset-cips-7l","open-top-7.5","open-top-10"].flatMap(id=>products.filter(product=>product.id===id&&product.buffered&&product.washed!=="unwashed"));
  return <section id="preporuceni-supstrati" className="scroll-mt-24 bg-paper border-y border-pine-800/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-5"><div className="max-w-3xl">
        <Kicker>{t("INSA ACTIVE PLUS · Profesionalni uzgoj","INSA ACTIVE PLUS · Professional cultivation")}</Kicker>
        <h2 className="mt-4 font-display font-black text-pine-950 tracking-tight text-[clamp(1.8rem,3.6vw,2.9rem)] leading-tight">{t("Preporučeni supstrati","Recommended substrates")}</h2>
        <p className="mt-4 leading-relaxed text-ink/75">{t("Za uzgoj sorte "+variety.name+" u kokosovom supstratu, pakovanje se bira prema tipu sadnice, fazi razvoja i sistemu proizvodnje. Sledeći proizvodi su iz našeg kataloga za malinu.","For growing "+variety.name+" in coir, select the format according to plant type, growth stage and production system. These products are listed in our raspberry catalogue.")}</p>
      </div><div className="flex flex-wrap gap-2 text-sm font-semibold text-pine-950"><span className="border border-moss-500/45 bg-paper px-3 py-2">pH {english?culture.phRange:culture.phRange.replace(/\./g,",")}</span><span className="border border-moss-500/45 bg-paper px-3 py-2">EC {english?culture.ecRange:culture.ecRange.replace(/\./g,",")}</span></div></div>
      <div className="mt-6 bg-white border border-moss-500/35 px-4 py-4 sm:px-5"><p className="font-semibold text-pine-950">{t("INSA ACTIVE PLUS: supstrat za malinu","INSA ACTIVE PLUS: coir for raspberries")}</p><p className="mt-1.5 text-sm leading-relaxed text-ink/75">{english?culture.mixDescriptionEn:culture.mixDescription}</p></div>
      <div className="mt-7 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5" data-recommended-products>
        {ordered.map(product=>{const copy=info[product.id];return <article key={product.id} className="flex flex-col bg-white border border-moss-500/35 min-w-0">
          <Link to={categoryForFormat(product.type)!.route} aria-label={t("Pogledajte kategoriju supstrata: ","Explore substrate category: ")+copy.title} className="block border-b border-moss-500/30 p-2 sm:p-3"><img style={{backgroundColor:"#fff"}} src={product.image} alt={copy.title} loading="lazy" className="w-full h-32 sm:h-44 object-contain" /></Link>
          <div className="flex flex-1 flex-col p-3 sm:p-4"><span className="self-start bg-paper border border-moss-500/45 px-2 py-1 text-[11px] font-semibold text-pine-950">{copy.stage}</span><h3 className="mt-3 font-display font-bold text-pine-950 text-base sm:text-lg leading-tight"><Link to={categoryForFormat(product.type)!.route} className="hover:underline underline-offset-4">{copy.title}</Link></h3><p className="mt-2 text-xs sm:text-sm text-ink/75 leading-relaxed">{copy.description}</p><p className="mt-3 pt-3 border-t border-pine-800/10 text-xs font-semibold text-pine-950 leading-snug">{copy.mix}</p><p className="mt-2 text-xs text-ink/65">{t("Dvostruko ispran i puferisan","Double-washed and buffered")}</p></div>
        </article>})}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-ink/70 max-w-3xl">{t("Odgovarajuću mešavinu i zapreminu potvrdite prema planiranom navodnjavanju, razmaku i formatu sadnog materijala.","Confirm the appropriate blend and volume according to the planned irrigation, spacing and planting material format.")}</p>
      <div className="mt-6 flex flex-wrap items-center gap-4"><Link to="/supstrat/malina" className="btn btn-rasp px-5 py-3 text-sm">{t("Pogledajte sve supstrate za malinu","View all raspberry substrates")} <Icons.arrow className="w-4 h-4" /></Link><Link to="/kalkulator" className="font-semibold text-pine-900 underline underline-offset-4">{t("Izračunajte broj vreća","Calculate the number of bags")} →</Link></div>
    </div>
  </section>;
}
export function VarietyProfilePage({ variety: v }: { variety: VarietyProfile }) {
  const [active, setActive] = useState(0);
  const photo = v.gallery[active];
  const facts = [
    [t("Masa ploda","Berry weight"),v.mass],
    [t("Sazrevanje","Ripening"),v.season],
    v.id === "enrosadira" ? [t("Berba","Picking"),v.detachment] : [t("Čvrstina ploda","Berry firmness"),v.firmness],
    [t("Rodnost i ciklus","Productivity & cycle"),v.yieldRating],
  ];
  return (
    <>
      <section className="relative bg-cream overflow-hidden border-b border-pine-800/10">
        <div className="absolute inset-0 field-rows opacity-30 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-9 lg:pb-12">
          <nav aria-label={t("Putanja stranice","Breadcrumb")} className="flex flex-wrap items-center gap-2 text-[13px] text-ink/65 mb-8">
            <Link to="/" className="hover:underline">{t("Početna","Home")}</Link> <span aria-hidden="true">›</span><Link to="/sadnice" className="hover:underline">{t("Sadnice","Plants")}</Link> <span aria-hidden="true">›</span><span aria-current="page" className="font-semibold text-pine-950">{v.name}</span>
          </nav>
          <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-7 lg:gap-14 items-start md:items-center">
            <figure className="min-w-0">
              <div className="w-full bg-white border border-moss-500/55 rounded-none p-1.5 sm:p-2 aspect-[4/5] max-h-[380px] sm:max-h-[600px] overflow-hidden shadow-[0_15px_38px_-25px_rgba(12,26,18,0.35)]">
                <img style={{backgroundColor:"#fff"}} src={photo.src} alt={photo.alt} className={`w-full h-full rounded-none bg-white ${photo.fit === "contain" ? "object-contain" : "object-cover"}`} fetchPriority="high" />
              </div>
              {v.gallery.length > 1 && <div className="mt-3 grid grid-cols-5 gap-2">
                {v.gallery.map((p,i) => <button key={p.src} type="button" aria-label={p.alt} aria-pressed={i===active} onClick={()=>setActive(i)} className={`aspect-square overflow-hidden rounded-none border bg-white ${i===active?"border-rasp-600 ring-2 ring-rasp-600 ring-offset-1":"border-pine-800/15 hover:border-rasp-600"}`}><img style={{backgroundColor:"#fff"}} src={p.src} alt="" loading="lazy" className="w-full h-full object-cover" /></button>)}
              </div>}
              <figcaption className="mt-3 text-xs text-ink/65">{photo.alt}</figcaption>
            </figure>
            <div>
              <Kicker>{t("Sertifikovane sadnice maline","Certified raspberry plants")}</Kicker>
              <h1 className="font-display font-black text-pine-950 mt-4 tracking-tight text-[clamp(2.7rem,6vw,4.8rem)] leading-none">{v.name}</h1>
              <div className="mt-4 flex flex-wrap gap-2"><span className="bg-pine-950 text-cream uppercase tracking-wider text-xs font-mono px-3 py-2">{v.badge}</span><span className="border border-moss-500/45 bg-white text-pine-950 text-xs font-semibold px-3 py-2">{t("Holandsko poreklo","Dutch origin")}</span></div>
              <p className="mt-6 leading-relaxed text-[17px] text-ink/80">{v.intro}</p>
              <div className="mt-5 flex flex-wrap gap-3"><CTA id={`cta-${v.id}-profile`} href="#upit" size="lg">{t("Proverite dostupnost","Check availability")}</CTA><a href={v.fruitSpecs ? "#plod" : "#karakteristike"} className="btn btn-ghost px-6 py-4">{t("Karakteristike ↓","Characteristics ↓")}</a></div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {facts.map(([label,value])=><div key={label} className="bg-white border border-pine-800/12 rounded-none px-4 py-4"><p className="text-xs text-ink/60">{label}</p><p className="mt-2 font-display font-bold text-pine-950 text-lg leading-snug">{value}</p></div>)}
              </div>
              {v.id === "dolomia-plus" && <div className="mt-4 flex items-start gap-3 rounded-none bg-sage-100 border border-moss-500/30 px-4 py-4"><span aria-hidden="true" className="font-bold text-moss-500 text-xl">✓</span><div><strong className="block text-pine-950">{t("Mašinsko branje","Machine harvesting")}</strong><span className="text-sm text-ink/75">{v.harvesting}</span></div></div>}
              <p className="mt-3 text-xs text-ink/65">{t("Referentni podaci prema tehničkim opisima sorti. Stvarni rezultati zavise od proizvodnje.","Reference data from cultivar technical descriptions. Actual results depend on production conditions.")}</p>
            </div>
          </div>
        </div>
      </section>
      <section id="kontrola-sadnica" className="border-b border-moss-500/30 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 lg:py-8 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-5 lg:gap-9 items-center">
          <div className="flex items-start gap-3">
            <span aria-hidden="true" className="shrink-0 border border-moss-500/45 bg-paper p-3 text-pine-800"><Icons.shield className="w-5 h-5" /></span>
            <div className="min-w-0"><Kicker>{t("Poreklo i sledljivost","Origin and traceability")}</Kicker><h2 className="mt-2 font-display font-bold text-pine-950 text-xl sm:text-[23px] leading-tight">{t("Kontrolisan sadni materijal iz Holandije","Controlled Dutch planting material")}</h2><p className="mt-2 text-[13.5px] text-ink/75 leading-relaxed">{t("Holandska inspekcijska služba Naktuinbouw nadzire sortnu autentičnost, kvalitet i zdravstveno stanje sadnog materijala.","The Dutch inspection service Naktuinbouw supervises varietal authenticity, quality and plant health of planting material.")}</p></div>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 border border-moss-500/35 divide-y divide-moss-500/25 sm:divide-y-0 bg-paper">
            {[t("Dokumentacija i sledljivost","Documentation and traceability"),t("Sortna autentičnost","Varietal authenticity"),t("Vizuelni pregledi i zdravlje biljaka","Visual inspections and plant health"),t("Uzorkovanje za laboratorijska ispitivanja prema programu kontrole","Sampling for laboratory testing under the inspection programme")].map((item,i)=><li key={item} className={"flex items-start gap-2 p-3 text-[13px] font-semibold text-pine-950 leading-snug "+(i%2===1?"sm:border-l border-moss-500/25 ":"")+(i>1?"sm:border-t border-moss-500/25":"")}><span aria-hidden="true" className="text-moss-500 font-bold">✓</span><span>{item}</span></li>)}
          </ul>
        </div>
      </section>
      {v.fruitSpecs && <section id="plod" className="scroll-mt-24 bg-paper border-b border-pine-800/10" style={{backgroundImage:"repeating-linear-gradient(65deg, transparent 0 46px, color-mix(in srgb, var(--color-moss-500) 7%, transparent) 46px 47px)"}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <Kicker>{t("Sortni tehnički podaci","Cultivar technical data")}</Kicker>
          <h2 className="mt-4 font-display font-black text-pine-950 tracking-tight text-[clamp(1.8rem,3.6vw,2.9rem)] leading-tight">{t("Karakteristike ploda","Fruit characteristics")}</h2>
          <div className="mt-7 rounded-none border border-moss-500/35 bg-white overflow-hidden shadow-[0_16px_40px_-32px_rgba(12,26,18,0.35)]">
            <dl className="grid grid-cols-2 lg:grid-cols-3 gap-px bg-sage-100">
              {v.fruitSpecs.map((spec,i)=><div key={spec.title} className={'bg-white px-3.5 py-4 sm:px-6 sm:py-6 ' + (i === v.fruitSpecs!.length - 1 ? 'col-span-2 lg:col-span-1' : '')}><dt className="text-[12px] font-semibold text-moss-500 tracking-wide">{spec.title}</dt><dd className={'mt-2 font-display font-bold text-pine-950 leading-snug ' + (i === v.fruitSpecs!.length - 1 ? 'text-[17px]' : 'text-[clamp(1.15rem,2.2vw,1.6rem)]')}>{spec.text}</dd></div>)}
            </dl>
          </div>
          <p className="mt-4 text-xs text-ink/65">{t("Prema dostupnim tehničkim podacima o sorti.","According to available cultivar technical data.")}</p>
        </div>
      </section>}
      {v.plantSpecs && <section className="bg-cream border-b border-pine-800/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <Kicker>{t("Biljka i proizvodnja","Plant and production")}</Kicker>
          <h2 className="mt-4 font-display font-black text-pine-950 tracking-tight text-[clamp(1.8rem,3.5vw,2.9rem)] leading-tight">{t("Sortne karakteristike","Cultivar characteristics")}</h2>
          <div className="mt-7 rounded-none border border-moss-500/35 bg-white overflow-hidden shadow-[0_16px_40px_-32px_rgba(12,26,18,0.35)]">
            <dl className="grid grid-cols-2 lg:grid-cols-3 gap-px bg-sage-100">
              {v.plantSpecs.map((spec,i)=><div key={spec.title} className={'bg-white px-3.5 py-4 sm:px-6 sm:py-6 ' + (i === v.plantSpecs!.length - 1 ? 'col-span-2 lg:col-span-1' : '')}><dt className="text-[12px] font-semibold text-moss-500 tracking-wide">{spec.title}</dt><dd className="mt-2 font-display font-bold text-pine-950 leading-snug text-[clamp(1.15rem,2.2vw,1.6rem)]">{spec.text}</dd></div>)}
            </dl>
          </div>
          {v.unspecifiedSpecs && <details className="mt-5 rounded-none border border-pine-800/12 bg-white p-4 sm:p-5"><summary className="cursor-pointer font-semibold text-pine-950">{t("Podaci koji nisu navedeni u dostupnoj tehničkoj dokumentaciji","Data not specified in the available technical documentation")}</summary><ul className="mt-3 grid sm:grid-cols-2 gap-2 text-sm text-ink/75">{v.unspecifiedSpecs.map(item=><li key={item} className="flex gap-2"><span aria-hidden="true" className="text-moss-500">•</span>{item}</li>)}</ul></details>}
        </div>
      </section>}
      {v.trialSpecs && <section className="bg-paper border-b border-pine-800/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <Kicker>{t("Dodatni tehnički podaci","Additional technical data")}</Kicker>
          <h2 className="mt-4 font-display font-black text-pine-950 tracking-tight text-[clamp(1.8rem,3.5vw,2.9rem)] leading-tight">{t("Zapažanja iz referentnih ogleda","Reference trial observations")}</h2>
          <p className="mt-4 text-sm text-ink/75 max-w-3xl leading-relaxed">{t("Brojke su zabeležene u konkretnim istorijskim ispitivanjima i razlikuju se od opštih sortnih karakteristika. Ne predstavljaju garantovane osobine svake sadnice ili ploda u drugom sistemu proizvodnje.","Figures were observed in specific historical trials and differ from general cultivar characteristics. They do not guarantee the same plant or berry characteristics in another production system.")}</p>
          <div className="mt-7 rounded-none border border-moss-500/35 bg-white overflow-hidden shadow-[0_16px_40px_-32px_rgba(12,26,18,0.35)]">
            <dl className="grid grid-cols-2 lg:grid-cols-3 gap-px bg-sage-100">
              {v.trialSpecs.map(spec=><div key={spec.title} className="bg-white px-3.5 py-4 sm:px-6 sm:py-6"><dt className="text-[12px] font-semibold text-moss-500 leading-snug">{spec.title}</dt><dd className="mt-2 font-display font-bold text-pine-950 leading-snug text-[clamp(1.05rem,2.1vw,1.45rem)]">{spec.text}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>}
      <section id="karakteristike" className="scroll-mt-24 bg-cream border-b border-pine-800/10" style={{backgroundImage:"repeating-linear-gradient(65deg, transparent 0 46px, color-mix(in srgb, var(--color-moss-500) 6%, transparent) 46px 47px)"}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-7"><div><Kicker>{t("Tehnički profil sorte","Variety technical profile")}</Kicker><h2 className="mt-4 font-display font-black text-[clamp(1.7rem,3.6vw,2.8rem)] text-pine-950">{t("Karakteristike i proizvodnja","Characteristics and production")}</h2><p className="mt-3 text-ink/70 text-sm">{t("Od izbora sistema gajenja do planiranja berbe i plasmana.","From selecting the growing system to planning harvest and sales.")}</p></div><Link to="/sertifikati-i-licence" className="font-semibold text-rasp-600 underline underline-offset-4">{t("Sertifikati i dokumentacija","Certificates and documents")} →</Link></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {v.details.map((d,i)=>{const remainder=v.details.length%3;const lastStart=v.details.length-remainder;const span=i>=lastStart&&remainder===1?"lg:col-span-6":i>=lastStart&&remainder===2?"lg:col-span-3":"lg:col-span-2";return <article key={d.title} className={"bg-white border border-moss-500/30 p-5 sm:p-6 "+span}><span className="inline-block border border-moss-500/45 bg-paper text-rasp-600 font-mono text-xs px-2.5 py-1">{String(i+1).padStart(2,"0")}</span><h3 className="mt-3 font-display text-xl font-bold text-pine-950">{d.title}</h3><p className="mt-3 leading-relaxed text-ink/75 text-[15px]">{d.text}</p></article>})}
          </div>
          <aside className="mt-9 flex flex-col lg:flex-row lg:items-center gap-4 bg-white border border-moss-500/35 p-4 sm:p-5"><div className="lg:min-w-48"><Kicker>{t("Druge sorte","Other varieties")}</Kicker><Link to="/sadnice" className="block mt-3 text-rasp-600 text-sm font-semibold underline underline-offset-4">{t("Uporedite sve sorte","Compare all varieties")} →</Link></div><div className="grid sm:grid-cols-2 gap-3 flex-1">{VARIETIES.filter(other=>other.id!==v.id).map(other=><Link key={other.id} to={other.route} className="flex gap-3 items-center bg-white border border-moss-500/35 p-3 hover:border-rasp-600"><img style={{backgroundColor:"#fff"}} src={other.image} alt={other.name} loading="lazy" className="w-[58px] h-[72px] object-contain bg-white ring-1 ring-moss-500/25"/><span className="font-display font-bold text-pine-950">{other.name}<span className="block text-xs font-sans text-rasp-600 mt-1">{t("Detaljnije →","Explore →")}</span></span></Link>)}</div></aside>
        </div>
      </section>
      <RecommendedSubstrates variety={v} />
      {v.id==="ofelia-so" && <section className="bg-pine-950 text-cream"><div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16 grid md:grid-cols-[1fr_1fr] gap-9 items-center"><div><Kicker light>{t("Ilustrativna animacija","Illustrative animation")}</Kicker><h2 className="font-display font-black text-3xl mt-4">{t("Od mlade biljke do ploda","From young plant to fruit")}</h2><p className="mt-4 text-sage-200 leading-relaxed">{t("Kratka digitalna ilustracija razvoja maline. Animacija nije snimak stvarnog ogleda i ne predstavlja garantovani period rasta ili prinosa.","A short digital illustration of raspberry development. This is not footage of an actual trial or a guaranteed growth period or yield.")}</p></div><video src="/video/ofelia-growth-illustration.mp4" poster={v.image} controls muted playsInline preload="none" className="mx-auto max-h-[440px] w-full bg-white rounded-none object-contain" aria-label={t("Ilustracija razvoja maline","Illustration of raspberry development")} /></div></section>}
      <section className="bg-cream border-y border-pine-800/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16 grid md:grid-cols-[1fr_1fr] gap-8 items-center">
          <img src={IMG.dutchGreenhouseAisle} alt={t("Ilustracija proizvodnje sadnica u rasadniku","Illustration of nursery plant production")} loading="lazy" className="w-full aspect-[16/10] object-cover border-[6px] border-white ring-1 ring-pine-800/12 rounded-none shadow-sm" />
          <div><Kicker>{t("Poreklo i stručna podrška","Origin and technical support")}</Kicker><h2 className="mt-4 font-display font-black text-pine-950 text-3xl">{t("Sertifikovane sadnice iz Holandije","Certified Dutch plants")}</h2><p className="mt-4 leading-relaxed text-ink/75">{t("Dokumentovano poreklo, sledljivost partija i odgovarajuća dokumentacija pri isporuci. Pre odluke o zasadu proverite tip sadnice, dostupnost i uslove za vaš sistem gajenja.","Documented origin, lot traceability and appropriate paperwork at delivery. Before making a planting decision, confirm plant type, availability and your production requirements.")}</p><div className="mt-5 grid gap-3"><a href="#preporuceni-supstrati" className="text-rasp-600 font-semibold underline underline-offset-4">{t("Kokosov supstrat za malinu","Coir substrate for raspberries")} →</a><Link to="/kalkulator" className="text-rasp-600 font-semibold underline underline-offset-4">{t("Izračunajte broj sadnica","Calculate plant quantities")} →</Link><Link to="/subvencije" className="text-rasp-600 font-semibold underline underline-offset-4">{t("Subvencije i IPARD","Grants and IPARD")} →</Link></div></div>
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-14 lg:py-20">
        <Kicker>{t("Pitanja i odgovori","Frequently asked questions")}</Kicker>
        <h2 className="mt-4 font-display font-black text-pine-950 text-3xl">{t("Najčešća pitanja o sorti ","Common questions about ")}{v.name}</h2>
        <div className="mt-6 divide-y divide-pine-800/15 border-y border-pine-800/15">{v.faq.map(q=><details key={q.title} className="py-5 group"><summary className="cursor-pointer font-display text-lg font-bold text-pine-950 flex justify-between gap-2">{q.title}<span className="text-rasp-600 group-open:rotate-45 transition-transform" aria-hidden="true">+</span></summary><p className="mt-4 text-ink/75 leading-relaxed">{q.text}</p></details>)}</div>
      </section>
      <SeedlingInquiry defaultVariety={v.name} id={v.id} />
    </>
  );
}
