/* ─────────────────────────────────────────────────────────────
   INSA REMMY — Supstrat glavna stranica (kompletan redizajn)
   Sastavljen od modularnih komponenti sekcija
   ───────────────────────────────────────────────────────────── */

import React, { useEffect, useRef, useState } from "react";
import { SupstratQuizModal } from "../components/SupstratQuizModal";
import { text } from "../data/quizData";
import { FinalCTA } from "./Home";
import { CultureGrid } from "../components/supstrat/CultureGrid";
import { HeroSection } from "../components/supstrat/HeroSection";
import { PlastenikGallery } from "../components/supstrat/PlastenikGallery";
import { PackagesTable } from "../components/supstrat/PackagesTable";
import { ComparisonTable } from "../components/supstrat/ComparisonTable";
import { OriginCerts } from "../components/supstrat/OriginCerts";
import { WhyRemmy } from "../components/supstrat/WhyRemmy";
import { FAQ } from "../components/supstrat/FAQ";

export default function Supstrat() {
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
      {text("Koji supstrat vam treba? (Kviz 30 sek)", "Which substrate do you need? (30-sec quiz)")}
    </button>
  );
  return (
    <>
      {/* SEKCIJA 1: 3×3 MREŽA KULTURA */}
      <CultureGrid />

      {/* SEKCIJA 2: HERO BLOK */}
      <HeroSection>{quizButton}</HeroSection>

      {/* SEKCIJA 3: PLASTENIK GALERIJA */}
      <PlastenikGallery />

      {/* SEKCIJA 4: TABELA PAKOVANJA (BEZ CENA) */}
      <PackagesTable>{quizButton}</PackagesTable>
      {open && <SupstratQuizModal close={() => setOpen(false)} />}

      {/* SEKCIJA 5: POREĐENJE KOKOS VS TRESET */}
      <ComparisonTable />

      {/* SEKCIJA 6: POREKLO I SERTIFIKATI */}
      <OriginCerts />

      {/* SEKCIJA 7: ZAŠTO INSA REMMY */}
      <WhyRemmy />

      {/* SEKCIJA 8: FAQ */}
      <FAQ />

      {/* SEKCIJA 9: FINAL CTA */}
      <FinalCTA idPrefix="supstrat" />
    </>
  );
}
