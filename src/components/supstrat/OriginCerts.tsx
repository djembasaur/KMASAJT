import React from "react";
import { SUBSTRATE_CERTS } from "../../data/substrateOrigin";
import { text as t } from "../../data/quizData";

const explanations = {
  rhp: t("RHP prati kvalitet od sirovine do isporuke. Proveravaju se, između ostalog, upijanje vode, sadržaj vazduha, pH i električna provodljivost (EC). REMMY je u registru RHP za proizvode od kokosa.", "RHP covers quality from raw material to delivery, including water uptake, air content, pH and electrical conductivity (EC). RHP lists REMMY for coir products."),
  "mps-ecas": t("Nezavisno sertifikaciono telo koje proverava usklađenost proizvodnje sa zahtevima standarda, uključujući RHP. Na sertifikatu proverite izdavaoca, pogon i rok važenja.", "An independent certification body that audits production against standards including RHP. Check the issuer, production site and expiry date on the certificate."),
  sa8000: t("Standard za uslove rada, prava zaposlenih i bezbednost na radu u proizvodnom pogonu. Ova oznaka se odnosi na zaposlene, a kvalitet supstrata se proverava zasebno.", "A standard covering working conditions, workers’ rights and workplace safety at the production site. Substrate quality is assessed separately."),
  omri: t("Oznaka za konkretan proizvod koji je OMRI ocenio za upotrebu u organskoj proizvodnji. Pre kupovine proverite tačan naziv proizvoda i uslove primene.", "Applies to a specific product reviewed by OMRI for organic production. Check the exact product name and conditions of use before ordering."),
};

export function OriginCerts() {
  return <section id="sertifikati" className="scroll-mt-24 bg-sage-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <p className="text-xs font-mono uppercase tracking-widest text-moss-600">REMMY Substrates · {t("Indija", "India")}</p>
      <h2 className="mt-3 font-display font-black text-pine-950 text-[clamp(1.75rem,3vw,2.6rem)] leading-tight">
        {t("Sertifikati i oznake proizvođača", "Manufacturer certifications and marks")}
      </h2>
      <p className="mt-4 max-w-3xl leading-relaxed">{t("INSA KMA Fields uvozi i distribuira kokosov supstrat proizvođača REMMY. Oznake koje proizvođač objavljuje odnose se na različite proizvode i uslove proizvodnje.", "INSA KMA Fields imports and distributes REMMY coir. The marks published by the manufacturer have different scopes across products and production practices.")}</p>
      <div className="mt-7 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {SUBSTRATE_CERTS.map(cert => <article key={cert.id} className="bg-white rounded-xl p-5 border border-pine-800/10">
          <img src={cert.img} alt="" loading="lazy" width="160" height="92" style={{backgroundColor:"#fff"}} className="h-20 w-full object-contain mb-4" />
          <h3 className="text-xl font-display font-bold text-pine-950">{cert.name}</h3>
          <p className="mt-2 text-sm leading-relaxed">{explanations[cert.id]}</p>
        </article>)}
      </div>
      <div className="mt-7 flex flex-wrap gap-4">
        <a href={t("/dokumenta/insa-active-plus-spec-sr.pdf","/dokumenta/insa-active-plus-spec-en.pdf")} download className="btn btn-pine px-5 py-3">{t("Tehnički listovi (PDF)", "Technical sheets (PDF)")} ↓</a>
        <a href={t("/dokumenta/insa-active-plus-marks-sr.pdf","/dokumenta/insa-active-plus-marks-en.pdf")} download className="btn btn-ghost px-5 py-3">{t("Vodič kroz oznake (PDF)", "Guide to marks (PDF)")} ↓</a>
      </div>
      <p className="mt-4 text-sm">{t("Dokumente je pripremio uvoznik INSA KMA Fields. Za originalni sertifikat proizvođača pošaljite naziv pakovanja i, ako ga imate, broj partije.", "These documents were prepared by the importer, INSA KMA Fields. To request the manufacturer’s certificate, send the product name and batch number if available.")}</p>
      <div className="mt-7 flex flex-wrap gap-5 items-center justify-between">
        <p className="max-w-2xl leading-relaxed">{t("Prema katalogu, isprani i puferisani formati imaju pH 5,5–6,5 i EC ispod 0,2 mS/cm. Za neisprana vlakna važi posebna specifikacija.", "According to the catalogue, washed and buffered formats have pH 5.5–6.5 and EC below 0.2 mS/cm. Unwashed fibre has a separate specification.")}</p>
      </div>
    </div>
  </section>;
}
