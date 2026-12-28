/* ─────────────────────────────────────────────────────────────
   INSA ACTIVE PLUS — Poređenje kokos vs treset (Sekcija 5)
   ───────────────────────────────────────────────────────────── */

import React from "react";
import { Reveal, Kicker } from "../../lib/ui";
import { COIR_VS_PEAT } from "../../data";

export function ComparisonTable() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
      <Reveal className="text-center max-w-3xl mx-auto mb-12">
        <Kicker>Poređenje</Kicker>
        <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">
          Kokos i treset — <em className="italic text-rasp-600">ključne razlike</em>
        </h2>
      </Reveal>

      <div className="overflow-x-auto">
        <Reveal variant="rv-scale" delay={100}>
          <table className="w-full min-w-[680px] text-left border-collapse bg-white border border-pine-800/12 rounded-xl overflow-hidden">
            <thead>
              <tr className="bg-pine-900 text-cream">
                <th className="py-4 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sage-300">Karakteristika</th>
                <th className="py-4 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sage-300">Kokos (INSA ACTIVE PLUS)</th>
                <th className="py-4 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sage-300">Treset</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pine-800/10">
              {COIR_VS_PEAT.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-sage-100/30" : ""}>
                  <td className="py-4 px-4 text-[14px] font-medium text-pine-900">{row.label}</td>
                  <td className="py-4 px-4 text-[14px] text-moss-500 font-medium">{row.coir}</td>
                  <td className="py-4 px-4 text-[14px] text-ink/60">{row.peat}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>

      <Reveal delay={180} className="mt-10 text-center">
        <p className="text-[15px] leading-relaxed text-ink/70 max-w-2xl mx-auto">
          Vek trajanja 3–4 godine znači ređe zamene, manje prekida u proizvodnji i predvidljivije troškove
          po kvadratnom metru zasada.
        </p>
      </Reveal>
    </section>
  );
}