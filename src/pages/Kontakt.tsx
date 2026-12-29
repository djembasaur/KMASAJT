import React, { useState } from "react";
import { CONTACT, CROPS, INTERESTS, KONTAKT_FAQ } from "../data";
import { CTA, Icons, Kicker, Reveal } from "../lib/ui";
import { MauticInquiryForm } from "../components/MauticInquiryForm";
import { cropNameMap, type CultureSlug } from "../data/cultureData";
import { english, translate } from "../i18n/language";

function InfoColumn() {
  return (
    <div className="space-y-8">
      <Reveal>
        <Kicker>Kontakt</Kicker>
        <h1 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.04]">
          Recite nam šta planirate —{" "}
          <em className="italic text-rasp-600">ostalo je naša briga.</em>
        </h1>
        <p className="mt-5 text-[16.5px] leading-relaxed text-ink/75 max-w-xl">
          Bilo da podižete novi zasad, proširujete postojeći ili tek istražujete —
          pošaljite upit ili pozovite. Detalje oko dostupnosti sorti, supstrata i
          subvencija dobijate direktno, bez posrednika.
        </p>
      </Reveal>

      <Reveal delay={140} className="grid gap-3">
        <a
          href={CONTACT.phoneHref}
          className="group flex items-center gap-4 bg-white border border-pine-800/12 px-5 py-4 hover:border-rasp-500/50 hover:-translate-y-0.5 transition-all duration-300"
        >
          <span className="w-11 h-11 shrink-0 bg-rasp-600 text-cream flex items-center justify-center">
            <Icons.phone className="w-5 h-5" />
          </span>
          <span>
            <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-moss-500">
              Telefon — najbrže
            </span>
            <span className="font-display font-bold text-[21px] text-pine-900 group-hover:text-rasp-600 transition-colors">
              {CONTACT.phone}
            </span>
          </span>
        </a>
        <a
          href={`mailto:${CONTACT.email}`}
          className="group flex items-center gap-4 bg-white border border-pine-800/12 px-5 py-4 hover:border-rasp-500/50 hover:-translate-y-0.5 transition-all duration-300"
        >
          <span className="w-11 h-11 shrink-0 bg-pine-900 text-honey-300 flex items-center justify-center">
            <Icons.mail className="w-5 h-5" />
          </span>
          <span className="min-w-0">
            <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-moss-500">
              E-pošta
            </span>
            <span className="font-semibold text-[15.5px] text-pine-900 break-all group-hover:text-rasp-600 transition-colors">
              {CONTACT.email}
            </span>
          </span>
        </a>
        <a
          href={CONTACT.instagram}
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-4 bg-white border border-pine-800/12 px-5 py-4 hover:border-rasp-500/50 hover:-translate-y-0.5 transition-all duration-300"
        >
          <span className="w-11 h-11 shrink-0 bg-sage-100 text-pine-800 flex items-center justify-center">
            <Icons.insta className="w-5 h-5" />
          </span>
          <span>
            <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-moss-500">
              Instagram
            </span>
            <span className="font-semibold text-[15.5px] text-pine-900 group-hover:text-rasp-600 transition-colors">
              {CONTACT.instagramLabel}
            </span>
          </span>
        </a>
      </Reveal>

      <Reveal delay={220}>
        <div className="bg-pine-950 dark-rows text-cream p-6">
          <div className="flex items-center gap-4">
            <span className="w-12 h-12 shrink-0 bg-rasp-600 font-display font-bold flex items-center justify-center text-[17px]">
              {CONTACT.initials}
            </span>
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-sage-300">
                Vaš kontakt
              </p>
              <p className="font-display font-bold text-[19px]">{CONTACT.person}</p>
            </div>
          </div>
          <ul className="mt-5 space-y-2 text-[14px] text-sage-200/90">
            <li className="flex items-center gap-2.5">
              <Icons.truck className="w-4 h-4 text-honey-300 shrink-0" /> Dostava širom Srbije
            </li>
            <li className="flex items-center gap-2.5">
              <Icons.doc className="w-4 h-4 text-honey-300 shrink-0" /> Savet i podrška uz svaku kupovinu
            </li>
            <li className="flex items-center gap-2.5">
              <Icons.shield className="w-4 h-4 text-honey-300 shrink-0" /> Dokumentacija za subvencije 40–70%
            </li>
          </ul>
        </div>
      </Reveal>
    </div>
  );
}

function LocationMap() {
  const [showMap, setShowMap] = useState(false);
  const heading = english ? "Our location" : "Pronađite nas";
  const mapLink = "https://www.google.com/maps/place/INSA+KMA+Fields+d.o.o/data=!4m2!3m1!1s0x0:0xee1ca8c5a81c3e66";
  return (
    <section className="bg-paper border-t border-pine-800/10" aria-labelledby="contact-map-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <h2 id="contact-map-title" className="font-display font-black text-pine-900 tracking-tight text-[clamp(1.7rem,3vw,2.4rem)]">{heading}</h2>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
          <p className="text-ink/75">INSA K.M.A. FIELDS · Tršćanska 21, 11080 Beograd{english ? ", Serbia" : ", Srbija"}</p>
          <a href={mapLink} target="_blank" rel="noreferrer" className="font-semibold text-rasp-600 underline underline-offset-4">
            {english ? "Open in Google Maps" : "Otvori u Google Maps"}
          </a>
        </div>
        <div className="mt-5 border border-pine-800/20 bg-cream overflow-hidden h-[320px] sm:h-[420px]">
          {showMap ? (
            <iframe
              title={english ? "INSA K.M.A. FIELDS location" : "Lokacija INSA K.M.A. FIELDS"}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2828.5552450903456!2d20.3914501!3d44.850990100000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475a65a2a3860181%3A0xee1ca8c5a81c3e66!2sINSA%20KMA%20Fields%20d.o.o!5e0!3m2!1sen!2srs!4v1798515705967!5m2!1sen!2srs"
              className="w-full h-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center px-5 gap-4">
              <button type="button" onClick={() => setShowMap(true)} className="bg-rasp-600 text-cream font-semibold px-5 py-3 hover:bg-rasp-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine-900">
                {english ? "Show map" : "Prikaži mapu"}
              </button>
              <p className="text-sm text-ink/70">{english ? "The map is loaded from Google Maps only when you choose to display it." : "Mapa se učitava sa Google Maps tek kada izaberete da je prikažete."}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-paper border-t border-pine-800/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
        <Reveal>
          <Kicker>Pre slanja upita</Kicker>
          <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.7rem,3vw,2.4rem)]">
            Dobra pitanja, brži odgovori
          </h2>
        </Reveal>
        <div className="mt-8 divide-y divide-pine-800/12 border-y border-pine-800/12">
          {KONTAKT_FAQ.map((f, i) => (
            <Reveal key={i} delay={i * 60}>
              <button
                className="w-full flex items-center justify-between gap-6 py-5 text-left cursor-pointer group"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="font-display font-bold text-[17px] sm:text-[18.5px] text-pine-900 group-hover:text-rasp-600 transition-colors">
                  {f.q}
                </span>
                <span
                  className={`w-8 h-8 shrink-0 border flex items-center justify-center transition-all duration-300 ${
                    open === i
                      ? "bg-rasp-600 border-rasp-600 text-cream rotate-180"
                      : "border-pine-800/25 text-pine-900"
                  }`}
                >
                  <Icons.chevron className="w-4 h-4" />
                </span>
              </button>
              <div className={`acc-body ${open === i ? "open" : ""}`}>
                <div>
                  <p className="pb-6 pr-10 text-[15px] leading-relaxed text-ink/75">{f.a}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Kontakt() {
  const slug = new URLSearchParams(location.search).get("kultura") as CultureSlug;
  const crop = Object.prototype.hasOwnProperty.call(cropNameMap, slug) ? cropNameMap[slug] : "";
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 field-rows opacity-60" aria-hidden="true" />
        <div
          className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full opacity-50"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--color-rasp-100) 75%, transparent) 0%, transparent 65%)",
          }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-20 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <InfoColumn />
          <Reveal variant="rv-right" delay={160}>
            <MauticInquiryForm
              defaultInterest={crop ? "Kokosov Supstrat" : ""}
              showVariety={!crop}
              defaultMessage={crop ? (english ? "Crop: " : "Kultura: ") + translate(crop) : ""}
              formTitle={{ sr: "Forma za upit", en: "Inquiry form" }}
              submitLabel={{ sr: "Pošaljite upit", en: "Send inquiry" }}
            />
          </Reveal>
        </div>
      </section>
      <LocationMap />
      <Faq />
      <section className="bg-pine-900 dark-rows text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="font-display font-bold text-[19px] sm:text-[21px]">
            Otvorene su rezervacije za <span className="text-honey-300">proleće i jesen 2027.</span>
          </p>
          <div className="flex flex-wrap gap-4">
            <CTA id="cta-kontakt-final" href="/sadnice">
              Rezervišite sadnice
            </CTA>
            <CTA id="cta-kontakt-supstrat" href="/supstrat" variant="btn-ghostlight">
              Kokosov supstrat
            </CTA>
          </div>
        </div>
      </section>
    </>
  );
}
