/* ─────────────────────────────────────────────────────────────
   INSA ACTIVE PLUS — Slika vreće za kulturu
   ───────────────────────────────────────────────────────────── */

import React from "react";
import { Reveal } from "../../lib/ui";
import { cultureBags } from "../../assets/substrate";

interface CropBagImageProps {
  slug: string;
  culture: any;
}

export function CropBagImage({ slug, culture }: CropBagImageProps) {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <Reveal variant="rv-scale" className="flex justify-center">
        <div className="bg-paper border border-pine-800/12 p-6 sm:p-8 rounded-2xl">
          <img
            src={cultureBags[slug] || culture.bagImage}
            alt={`Vreća supstrata INSA ACTIVE PLUS za ${culture.nameAcc}`}
            loading="eager"
            className="w-full max-w-[320px] h-auto object-contain mx-auto"
          />
        </div>
      </Reveal>
    </section>
  );
}