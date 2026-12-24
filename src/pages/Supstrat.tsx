import { NewsPreview } from "./News";
/* ─────────────────────────────────────────────────────────────
   INSA REMMY — Supstrat glavna stranica (kompletan redizajn)
   Sastavljen od modularnih komponenti sekcija
   ───────────────────────────────────────────────────────────── */

import React, { useEffect, useRef, useState } from "react";
import { SupstratQuizModal } from "../components/SupstratQuizModal";
import { text } from "../data/quizData";
import { CultureGrid } from "../components/supstrat/CultureGrid";
import { PackagesTable } from "../components/supstrat/PackagesTable";
import { GrowingGuide } from "../components/supstrat/GrowingGuide";
import { OriginCerts } from "../components/supstrat/OriginCerts";
import { FAQ } from "../components/supstrat/FAQ";

import { CropCTA } from "../components/crop/CropCTA";
import { plastenik1 } from "../assets/substrate";

export default function Supstrat() {
  const [product, choose] = useState("");
  const [open, setOpen] = useState(false);
  const timer = useRef<number>();
  function showQuiz() {
    window.clearTimeout(timer.current);
    try { sessionStorage.setItem("insa_quiz_shown", "1"); } catch { /* Storage may be disabled. */ }
    setOpen(true);
  }

  useEffect(() => {
    try {
      if (sessionStorage.getItem("insa_quiz_shown")) return;
    } catch { return; }
    timer.current = window.setTimeout(() => {
      if (!document.activeElement?.closest("form,dialog")) showQuiz();
    }, 14000);
    return () => window.clearTimeout(timer.current);
  }, []);

  const quizButton = (
    <button type="button" aria-haspopup="dialog" onClick={showQuiz}
      className="btn btn-pine px-5 py-4 text-base !whitespace-normal">
      {text("Pokrenite kratki kviz", "Start the short quiz")}
    </button>
  );
  return (
    <>
      <CultureGrid>{quizButton}</CultureGrid>
      {open && <SupstratQuizModal close={() => setOpen(false)} />}
      <section className="bg-pine-950 text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid gap-8 lg:grid-cols-2 items-center">
          <div>
            <h2 className="font-display font-bold text-3xl">{text("Kako planirate sadnju?", "How will you plant?")}</h2>
            <dl className="mt-5 divide-y divide-white/20">
              {[
                [text("Direktno u vreći", "Directly in a bag"), text("Otvorena vreća služi kao posuda. Za malinu, kupinu i borovnicu birajte zapreminu prema prostoru potrebnom korenu.", "An open-top bag doubles as a pot. For raspberries, blackberries and blueberries, choose the volume to match the root space required.")],
                [text("U redovima", "In rows"), text("Za jagodu i povrće u plasteniku pogledajte horizontalnu vreću. Uskladite razmak sadnih mesta sa rasporedom kapaljki.", "For greenhouse strawberries and vegetables, consider horizontal bags. Match planting holes to dripper spacing.")],
                [text("U sopstvenim saksijama", "In your own pots"), text("Izaberite presovani blok. Potrebnu količinu računajte prema zapremini posle natapanja.", "Choose a compressed block. Use its expanded volume to calculate how many you need.")],
                [text("Za rasad i reznice", "For seedlings and cuttings"), text("Kocka od kokosovog treseta služi za razvoj korena pre presađivanja u veću posudu ili vreću.", "A coir cube supports root development before transplanting into larger pots or bags.")],
              ].map(([title,body])=><div key={title} className="py-3"><dt className="font-bold text-honey-300">{title}</dt><dd className="mt-1 text-sm leading-relaxed">{body}</dd></div>)}
            </dl>
          </div>
          <img className="w-full object-cover rounded-xl aspect-[4/3]" src={plastenik1} loading="lazy" alt={text("Gajenje u plasteniku na kokosovom supstratu","Greenhouse production in coir")} />
        </div>
      </section>
      <PackagesTable choose={choose} />
      <GrowingGuide />
      <OriginCerts />
      <FAQ />
      <NewsPreview related="/supstrat" />
      <CropCTA product={product} />
    </>
  );
}
