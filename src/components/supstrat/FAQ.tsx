/* ─────────────────────────────────────────────────────────────
   INSA ACTIVE PLUS — FAQ sekcija (Sekcija 8)
   ───────────────────────────────────────────────────────────── */

import React from "react";
import { Reveal, Kicker, Icons } from "../../lib/ui";
import { SUBSTRAT_FAQ } from "../../data";

export function FAQ() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
      <Reveal className="text-center max-w-3xl mx-auto mb-12">
        <Kicker>Često postavljana pitanja</Kicker>
        <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,2.8rem)]">
          Šta treba znati o supstratu?
        </h2>
      </Reveal>

      <div className="mt-10 divide-y divide-pine-800/12 border-y border-pine-800/12 max-w-3xl mx-auto">
        {SUBSTRAT_FAQ.map((f, i) => (
          <Reveal key={i} delay={i * 60}>
            <details className="group">
              <summary className="flex items-center justify-between gap-6 py-5 cursor-pointer list-none">
                <span className="font-display font-bold text-[17px] sm:text-[18.5px] text-pine-900 group-hover:text-rasp-600 transition-colors">
                  {f.q}
                </span>
                <span className="w-8 h-8 shrink-0 border flex items-center justify-center transition-all duration-300 group-open:bg-rasp-600 group-open:border-rasp-600 group-open:text-cream border-pine-800/25 text-pine-900">
                  <Icons.chevron className="w-4 h-4 group-open:rotate-180 transition-transform duration-300" />
                </span>
              </summary>
              <div className="pb-6 pr-10 animate-accordion">
                <p className="text-[15px] leading-relaxed text-ink/75">{f.a}</p>
              </div>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}