/* ─────────────────────────────────────────────────────────────
   INSA REMMY — Uvod i mešavine za kulturu
   ───────────────────────────────────────────────────────────── */

import React from "react";
import { Reveal } from "../../lib/ui";

interface CropMixInfoProps {
  culture: any;
}

export function CropMixInfo({ culture }: CropMixInfoProps) {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-16 lg:pb-20">
      <Reveal>
        <p className="text-[16.5px] leading-relaxed text-ink/80">{culture.mixDescription}</p>
      </Reveal>

      <Reveal delay={100} className="mt-10">
        <h2 className="font-display font-bold text-xl text-pine-900">Specifikacija mešavine</h2>
        <p className="mt-4 text-[16.5px] leading-relaxed text-ink/80">{culture.mixDescriptionEn}</p>
      </Reveal>

      <Reveal delay={140} className="mt-8 grid sm:grid-cols-3 gap-4 text-center">
        <div className="bg-white border border-pine-800/12 rounded-xl p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-moss-500 mb-1">pH opseg</p>
          <p className="font-display font-bold text-[22px] text-pine-900">{culture.phRange}</p>
        </div>
        <div className="bg-white border border-pine-800/12 rounded-xl p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-moss-500 mb-1">EC vrednost</p>
          <p className="font-display font-bold text-[22px] text-pine-900">{culture.ecRange}</p>
        </div>
        <div className="bg-white border border-pine-800/12 rounded-xl p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-moss-500 mb-1">Mešavine</p>
          <p className="font-display font-bold text-[18px] text-pine-900">{culture.mixTypes.join(" / ")}</p>
        </div>
      </Reveal>

      {(culture.extraNote || culture.extraNoteEn) && (
        <Reveal delay={180} className="mt-10">
          <div className="bg-paper border border-pine-800/12 p-6 sm:p-8 rounded-xl">
            <p className="text-[15.5px] leading-relaxed text-ink/85">{culture.extraNote || culture.extraNoteEn}</p>
          </div>
        </Reveal>
      )}
    </section>
  );
}