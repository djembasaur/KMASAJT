/* ─────────────────────────────────────────────────────────────
   INSA REMMY — Supstrat glavna stranica (kompletan redizajn)
   Sastavljen od modularnih komponenti sekcija
   ───────────────────────────────────────────────────────────── */

import React from "react";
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
  return (
    <>
      {/* SEKCIJA 1: 3×3 MREŽA KULTURA */}
      <CultureGrid />

      {/* SEKCIJA 2: HERO BLOK */}
      <HeroSection />

      {/* SEKCIJA 3: PLASTENIK GALERIJA */}
      <PlastenikGallery />

      {/* SEKCIJA 4: TABELA PAKOVANJA (BEZ CENA) */}
      <PackagesTable />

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