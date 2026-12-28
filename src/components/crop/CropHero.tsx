/* ─────────────────────────────────────────────────────────────
   INSA ACTIVE PLUS — Hero za pojedinačnu kulturu
   ───────────────────────────────────────────────────────────── */

import React from "react";
import { Link } from "../../lib/router";
import { Icons, Reveal } from "../../lib/ui";
import { cultureBags } from "../../assets/substrate";

interface CropHeroProps {
  slug: string;
  culture: any;
}

export function CropHero({ slug, culture }: CropHeroProps) {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 pb-2 lg:pt-16 text-center">
      <Reveal>
        <nav aria-label="Putanja stranice" className="text-sm text-pine-800">
          <Link to="/supstrat">INSA ACTIVE PLUS</Link>
          <span className="mx-2">/</span>
          <span className="text-rasp-600">{culture.name}</span>
        </nav>
        <h1 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(2.1rem,4.6vw,3.2rem)] leading-[1.06]">
          Supstrat za <em className="italic text-rasp-600">{culture.nameAcc}</em>
        </h1>
        <p className="mt-3 text-[15px] text-ink/70">
          {culture.group} · Mešavine: {culture.mixTypes.join(", ")} · pH {culture.phRange} · EC {culture.ecRange}
        </p>
      </Reveal>
    </section>
  );
}