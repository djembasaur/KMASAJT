import React from "react";
import { MauticInquiryForm } from "../MauticInquiryForm";
import { text as t } from "../../data/quizData";
import { CONTACT } from "../../data/constants";
import { Link } from "../../lib/router";

export function CropCTA({crop, product}: {crop?: string; product: string}) {
  const message = [
    crop && t("Kultura — ", "Crop — ") + crop,
    product && t("Pakovanje — ", "Product — ") + product,
  ].filter(Boolean).join("\n");
  return <section id="upit" className="scroll-mt-24 bg-sage-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <h2 className="font-display font-black text-3xl text-pine-950">{t("Razgovarajmo o vašem zasadu","Tell us about your growing system")}</h2>
        <p className="my-5 max-w-md leading-relaxed">{t("Navedite mesto isporuke, termin sadnje i broj biljaka. Ako još birate pakovanje, opišite kako planirate da sadite i zalivate.", "Include the delivery location, planting date and number of plants. If you need help choosing a product, describe how you plan to plant and irrigate.")}</p>
        <p className="mb-5 text-sm leading-relaxed">{t("Za sertifikat ili tehnički list u poruci navedite naziv i zapreminu pakovanja. Za već isporučen supstrat dodajte broj partije sa deklaracije.", "For a certificate or technical sheet, include the product name and pack volume. For delivered coir, add the batch number from the label.")}</p>
        <a className="font-bold text-xl text-pine-900" href={CONTACT.phoneHref}>{CONTACT.person} · {CONTACT.phone}</a>
        <a className="block mt-2" href={"mailto:"+CONTACT.email}>{CONTACT.email}</a>
        <Link to="/kalkulator" className="inline-block mt-7 text-rasp-600 font-bold underline">{t("Izračunajte broj vreća", "Calculate how many bags you need")} →</Link>
      </div>
      <MauticInquiryForm defaultInterest="Kokosov Supstrat" defaultMessage={message} />
    </div>
  </section>;
}
