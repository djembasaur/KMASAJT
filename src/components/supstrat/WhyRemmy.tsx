/* ─────────────────────────────────────────────────────────────
   INSA ACTIVE PLUS — Zašto INSA ACTIVE PLUS (Sekcija 7)
   ───────────────────────────────────────────────────────────── */

import React from "react";
import { Reveal, Kicker } from "../../lib/ui";
import { SUBSTRATE_SPECS } from "../../data";

export function WhyRemmy() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
      <Reveal className="text-center max-w-3xl mx-auto mb-12">
        <Kicker>Zašto INSA ACTIVE PLUS</Kicker>
        <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">
          Supstrat koji <em className="italic text-rasp-600">odgovara vašem načinu gajenja</em>
        </h2>
        <p className="mt-5 text-[16px] leading-relaxed text-ink/75 max-w-xl mx-auto">
          Mešavinu i pakovanje biramo prema kulturi, uslovima gajenja i načinu navodnjavanja.
        </p>
      </Reveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {SUBSTRATE_SPECS.map((spec, i) => (
          <Reveal key={spec.k} delay={i * 80} className="bg-white border border-pine-800/12 rounded-xl p-6 sm:p-7 hover:border-moss-500/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-moss-500 mb-2">{spec.k}</p>
            <p className="font-display font-bold text-[19px] text-pine-900 leading-snug">{spec.v}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}