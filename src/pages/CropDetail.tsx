/* ─────────────────────────────────────────────────────────────
   INSA REMMY — Pojedinačna stranica kulture (kompletan redizajn)
   Sastavljen od modularnih komponenti
   ───────────────────────────────────────────────────────────── */

import React from "react";
import { useRoute } from "../lib/router";
import { getCultureData, getCulturePackages, ALL_CULTURES } from "../data/cultureData";
import { CropHero } from "../components/crop/CropHero";
import { CropBagImage } from "../components/crop/CropBagImage";
import { CropMixInfo } from "../components/crop/CropMixInfo";
import { CropPackages } from "../components/crop/CropPackages";
import { CropAgronomy } from "../components/crop/CropAgronomy";
import { CropCTA } from "../components/crop/CropCTA";
import { CropOtherCultures } from "../components/crop/CropOtherCultures";

export default function CropDetailPage() {
  const route = useRoute();
  // Extract slug from route: /supstrat/malina -> malina
  const slug = route.replace("/supstrat/", "").replace("/en/substrate/", "") as keyof typeof ALL_CULTURES;
  const culture = ALL_CULTURES[slug];

  if (!culture) return null;

  const packages = getCulturePackages(slug);

  return (
    <>
      <CropHero slug={slug} culture={culture} />
      <CropBagImage slug={slug} culture={culture} />
      <CropMixInfo culture={culture} />
      <CropPackages slug={slug} culture={culture} packages={packages} />
      <CropAgronomy culture={culture} />
      <CropCTA slug={slug} culture={culture} />
      <CropOtherCultures currentSlug={slug} />
    </>
  );
}