import { english } from "../../i18n/language";
/* ─────────────────────────────────────────────────────────────
   INSA ACTIVE PLUS — Agronomski saveti za kulturu
   ───────────────────────────────────────────────────────────── */

import React from "react";
import { Reveal, Kicker, Icons } from "../../lib/ui";

interface CropAgronomyProps {
  culture: any;
}

export function CropAgronomy({ culture }: CropAgronomyProps) {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
      <Reveal>
        <Kicker>Agronomski saveti</Kicker>
        <h2 className="mt-4 font-display font-bold text-xl text-pine-900">{english ? "Planting, watering and feeding" : "Preporuke za " + culture.nameAcc.toLowerCase()}</h2>
      </Reveal>

      <div className="mt-8 grid sm:grid-cols-3 gap-6">
        <Reveal delay={100} variant="rv-scale" className="bg-white border border-pine-800/12 rounded-xl p-6 sm:p-7">
          <div className="flex items-center gap-3 mb-4">
            <Icons.leaf className="w-6 h-6 text-moss-500" />
            <h3 className="font-display font-bold text-[18px] text-pine-900">Gustina sadnje</h3>
          </div>
          <p className="text-[15.5px] leading-relaxed text-ink/80">{english ? culture.plantingDensityEn : culture.plantingDensity}</p>
        </Reveal>

        <Reveal delay={160} variant="rv-scale" className="bg-white border border-pine-800/12 rounded-xl p-6 sm:p-7">
          <div className="flex items-center gap-3 mb-4">
            <Icons.drop className="w-6 h-6 text-moss-500" />
            <h3 className="font-display font-bold text-[18px] text-pine-900">Navodnjavanje</h3>
          </div>
          <p className="text-[15.5px] leading-relaxed text-ink/80">{english ? culture.irrigationAdviceEn : culture.irrigationAdvice}</p>
        </Reveal>

        <Reveal delay={220} variant="rv-scale" className="bg-white border border-pine-800/12 rounded-xl p-6 sm:p-7">
          <div className="flex items-center gap-3 mb-4">
            <Icons.flask className="w-6 h-6 text-moss-500" />
            <h3 className="font-display font-bold text-[18px] text-pine-900">Fertirigacija</h3>
          </div>
          <p className="text-[15.5px] leading-relaxed text-ink/80">{english ? culture.fertigationAdviceEn : culture.fertigationAdvice}</p>
        </Reveal>
      </div>
    </section>
  );
}