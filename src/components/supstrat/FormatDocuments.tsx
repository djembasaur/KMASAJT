import React from "react";
import { english } from "../../i18n/language";
import { Link } from "../../lib/router";
import { SUBSTRATE_CERTS } from "../../data/substrateOrigin";
import type { SubstrateFormat } from "../../data/substrateCategories";

const t = (sr: string, en: string) => english ? en : sr;
const docFormats = [
  { type:"open-top", file:"open-top", title:t("Otvorene vreće", "Open-top bags"), subtitle:t("7,5 L · 10 L · 22,5 L", "7.5 L · 10 L · 22.5 L") },
  { type:"grow-bag", file:"horizontal", title:t("Horizontalne vreće", "Horizontal grow bags"), subtitle:"12 L" },
  { type:"block", file:"blocks", title:t("Presovani blokovi", "Compressed blocks"), subtitle:"5 kg · 7 L" },
  { type:"starter-cube", file:"starter-cubes", title:t("Kocke za rasad", "Starter cubes"), subtitle:"1 L" },
] as const;

const explanations = {
  rhp: t("RHP prati kvalitet od sirovine do isporuke: upijanje vode, sadržaj vazduha, pH i električnu provodljivost (EC). Proizvođač je naveden u registru RHP za kokosove proizvode.", "RHP covers quality from raw material to delivery, including water uptake, air content, pH and electrical conductivity (EC). The manufacturer is listed in the RHP coir registry."),
  "mps-ecas": t("Nezavisno sertifikaciono telo koje proverava usklađenost proizvodnje sa zahtevima standarda, uključujući RHP. Proverite izdavaoca, pogon i rok važenja.", "An independent certification body that audits production against standards including RHP. Check the issuer, production site and expiry date."),
  sa8000: t("Standard za uslove rada, prava zaposlenih i bezbednost na radu u proizvodnom pogonu. Kvalitet supstrata se proverava zasebno.", "A standard covering working conditions, workers' rights and workplace safety at the production site. Substrate quality is assessed separately."),
  omri: t("Oznaka za konkretan proizvod koji je OMRI ocenio za upotrebu u organskoj proizvodnji. Proverite tačan naziv proizvoda i uslove primene.", "Applies to a specific product reviewed by OMRI for organic production. Check the exact product name and conditions of use before ordering."),
};

const certificates = [
  { type:"block", id:"18830", name:"Remmy 5kg Washed Coco Block", description:t("Isključivo proizvod iz dokumenta: isprani blok 5 kg. Ne pokriva neisprana vlakna ni sve kompresovane formate.", "Covers the named washed 5 kg coco block only. Does not cover unwashed fibre or all compressed formats.") },
  { type:"starter-cube", id:"22824", name:"Remmy PROPAGATION CUBES", description:t("Odnosi se na kocke pod nazivom iz dokumenta. Tačan proizvod proverite prema deklaraciji i partiji.", "Applies to the cubes named in the document. Match the label and batch to establish applicability.") },
] as const;

export function FormatDocuments({format}: {format?: SubstrateFormat}) {
  const lang=english?"en":"sr";
  const file=docFormats.find(d=>format===d.type);
  const applicable=certificates.filter(d=>!format||format===d.type);
  return <section id="sertifikati" className="scroll-mt-24 bg-sage-100">
    <div id="dokumentacija" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <p className="text-xs font-mono uppercase tracking-widest text-moss-600">INSA ACTIVE PLUS</p>
      <h2 className="mt-3 font-display font-black text-pine-950 text-[clamp(1.75rem,3vw,2.6rem)] leading-tight">
        {t("Sertifikati i oznake proizvođača", "Manufacturer certifications and marks")}
      </h2>
      <p className="mt-4 max-w-3xl leading-relaxed">{t("Oznake koje proizvođač objavljuje odnose se na različite proizvode i uslove proizvodnje. Nisu sve oznake potvrda za svako pakovanje. Proverite dokument i deklaraciju konkretnog proizvoda.", "The marks published by the manufacturer have different scopes across products and production practices. Not every mark covers every format. Check the documentation and label of the specific product.")}</p>
      <div className="mt-7 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {SUBSTRATE_CERTS.map(cert => <article key={cert.id} className="bg-white rounded-xl p-5 border border-pine-800/10">
          <img src={cert.img} alt="" loading="lazy" width="160" height="92" style={{backgroundColor:"#fff"}} className="h-20 w-full object-contain mb-4" />
          <h3 className="text-xl font-display font-bold text-pine-950">{cert.name}</h3>
          <p className="mt-2 text-sm leading-relaxed">{explanations[cert.id]}</p>
          {cert.id==="rhp"&&<a href="https://www.rhp.nl/en/product/coir-products" target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-rasp-600 underline underline-offset-4">{t("Proverite registar", "Verify the registry")} ↗</a>}
        </article>)}
      </div>
      <div className="mt-7 flex flex-wrap gap-4">
        <a href={`/dokumenta/insa-active-plus-${file?.file??"spec"}-${lang}.pdf`} download className="btn btn-pine px-5 py-3">{t("Tehnički listovi (PDF)", "Technical sheets (PDF)")} ↓</a>
        <a href={`/dokumenta/insa-active-plus-marks-${lang}.pdf`} download className="btn btn-ghost px-5 py-3">{t("Vodič kroz oznake (PDF)", "Guide to marks (PDF)")} ↓</a>
      </div>
      <p className="mt-4 text-sm">{t("Dokumente je pripremio uvoznik INSA K.M.A. FIELDS. Za originalni sertifikat proizvođača pošaljite naziv pakovanja i, ako ga imate, broj partije.", "These documents were prepared by the importer, INSA K.M.A. FIELDS. To request the manufacturer's certificate, send the product name and batch number if available.")}</p>
      <div className="mt-7 flex flex-wrap gap-5 items-center justify-between">
        <p className="max-w-2xl leading-relaxed">{t("Prema katalogu, isprani i puferisani formati imaju pH 5,5–6,5 i EC ispod 0,2 mS/cm. Za neisprana vlakna važi posebna specifikacija.", "According to the catalogue, washed and buffered formats have pH 5.5–6.5 and EC below 0.2 mS/cm. Unwashed fibre has a separate specification.")}</p>
        <Link to="/sertifikati-i-licence" className="text-rasp-600 underline underline-offset-4 font-semibold text-sm">{t("Sertifikati i provera oznaka", "Certificates and mark verification")} →</Link>
      </div>
      {applicable.length>0&&<div className="mt-8 grid gap-4 md:grid-cols-2">
        {applicable.map(d=><article key={d.id} className="bg-white rounded-xl border border-pine-800/10 p-5">
          <p className="font-mono text-xs text-pine-900">OMRI Listed · rem-{d.id}</p>
          <h3 className="mt-1 font-display font-bold text-lg text-pine-950">{d.name}</h3>
          <p className="mt-3 text-sm leading-relaxed text-ink/80">{d.description}</p>
          <p className="mt-3 text-xs text-ink/75">{t("Rok na PDF kopiji: 1. jun 2027. Proverite aktuelni status kod izdavaoca. OMRI oznaka ne potvrđuje organski status u Srbiji.", "Expiry printed on PDF copy: 1 June 2027. Check current status with the issuer. OMRI listing does not establish organic status in Serbia.")}</p>
          <div className="mt-4 flex flex-wrap items-center gap-4"><a href={`/dokumenta/omri-rem-${d.id}.pdf`} download className="btn btn-ghost px-4 py-2.5 text-sm">{t("Originalni PDF", "Original PDF")} ↓</a><a href={`https://www.omri.org/mfg/rem/certificate/${d.id}`} target="_blank" rel="noreferrer" className="text-sm font-semibold text-rasp-600 underline underline-offset-4">{t("Proverite kod OMRI", "Verify with OMRI")} ↗</a></div>
        </article>)}
      </div>}
    </div>
  </section>;
}
