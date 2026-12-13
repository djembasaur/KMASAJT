/* ─────────────────────────────────────────────────────────────
   INSA REMMY — Poreklo i sertifikati (Sekcija 6)
   ───────────────────────────────────────────────────────────── */

import React from "react";
import { Reveal, Kicker } from "../../lib/ui";
import { SUBSTRATE_ORIGIN, SUBSTRATE_CERTS } from "../../data";

export function OriginCerts() {
  return (
    <section className="bg-pine-950 dark-rows text-cream relative overflow-hidden py-20 lg:py-24">
      <div className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full opacity-25" style={{ background: "radial-gradient(circle, var(--color-rasp-500) 0%, transparent 65%)" }} aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="max-w-2xl mb-12">
          <Kicker light>Poreklo i kvalitet</Kicker>
          <h2 className="mt-4 font-display font-black tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">
            Proizvodi <em className="italic text-honey-300">Remmy Substrates</em> — porodična kompanija od 1994. godine
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-sage-200/90">
            Sopstveni pogon od preko 20 hektara u regionu Pollachi, južna Indija. Sopstvena laboratorija, sopstvena flota,
            izvoz u Holandiju, SAD, Kanadu, Meksiko. Svaka vrata kontrolisana — od sirovine do vašeg malinjaka.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          <Reveal variant="rv-left" delay={100}>
            <div className="bg-pine-900/50 border border-cream/12 rounded-xl p-6 sm:p-8 h-full">
              <h3 className="font-display font-bold text-[21px] mb-4">Vaši sertifikati</h3>
              <div className="flex flex-wrap gap-4">
                {SUBSTRATE_CERTS.map((cert) => (
                  <div key={cert.id} className="flex items-center gap-3 bg-pine-800/50 border border-cream/10 px-4 py-3 rounded-lg">
                    <span className="font-display font-bold text-cream text-[17px]">{cert.name}</span>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-[14.5px] leading-relaxed text-sage-200/85">
                Svi sertifikati važe za celu lanicu — od proizvodnje kokosa u Indiji do isporuke u Srbiju.
              </p>
            </div>
          </Reveal>
          <Reveal variant="rv-right" delay={160}>
            <div className="bg-pine-900/50 border border-cream/12 rounded-xl p-6 sm:p-8 h-full">
              <h3 className="font-display font-bold text-[21px] mb-4">Ključne činjenice</h3>
              <ul className="space-y-3">
                {SUBSTRATE_ORIGIN.facts.map((fact, i) => (
                  <li key={i} className="flex items-start gap-3 text-[14.5px] leading-relaxed text-sage-200/90">
                    <span className="mt-1 w-1.5 h-1.5 shrink-0 bg-rasp-500 rotate-45" aria-hidden="true" />
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}