/* ─────────────────────────────────────────────────────────────
   INSA REMMY — 3×3 mreža kultura (Sekcija 1)
   Svaka pločica: w-full flex flex-col items-center justify-between p-6 min-h-[280px] rounded-2xl
   ───────────────────────────────────────────────────────────── */

import React from "react";
import { Link, type Route } from "../../lib/router";
import { Icons, Reveal } from "../../lib/ui";
import { cropOrder, cropGroups, cropNameMap, ALL_CULTURES } from "../../data/cultureData";
import { cultureIcons } from "../../assets/substrate";

export function CultureGrid() {
  return (
    <section className="bg-paper border-b border-pine-800/10 py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center max-w-3xl mx-auto mb-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-moss-500">Izaberite kulturu</span>
          <h2 className="mt-3 font-display font-black text-pine-900 tracking-tight text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.08]">
            INSA REMMY supstrat za 9 kultura
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
            Svaka kultura ima svoj specifičan mešavinasti supstrat. Kliknite na pločicu za detalje.
          </p>
        </Reveal>

        <div className="grid grid-cols-3 gap-4 sm:gap-6" role="list" aria-label="Kulture za supstrat">
          {cropOrder.map((slug, i) => {
            const culture = ALL_CULTURES[slug];
            if (!culture) return null;
            return (
              <Reveal key={slug} delay={i * 60} variant="rv-scale">
                <Link
                  to={`/supstrat/${slug}` as Route}
                  className="group w-full flex flex-col items-center justify-between p-6 min-h-[280px] rounded-2xl bg-cream border-2 border-pine-800/12 hover:border-moss-500/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-rasp-500 focus:ring-offset-2"
                  role="listitem"
                >
                  {/* Botanički okvir — tanak, ne preklapa tekst */}
                  <div className="relative w-full flex items-center justify-center mb-4" aria-hidden="true">
                    {/* Tanki botanički okvir u pozadini */}
                    <div className="absolute inset-0 border border-moss-500/20 rounded-xl pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-br from-paper via-cream to-paper rounded-xl pointer-events-none" />
                    
                    {/* Slika kulture — krupna, unutar okvira */}
                    <img
                      src={cultureIcons[slug]}
                      alt={`${culture.name} — ikonica kulture`}
                      loading="lazy"
                      width={176}
                      height={176}
                      className="relative w-44 h-44 object-contain mx-auto transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Naziv kulture + kategorija + strelica — jasno odvojeno ispod slike */}
                  <div className="w-full text-center">
                    <p className="font-display font-black text-[22px] sm:text-[24px] lg:text-[26px] text-pine-900 tracking-tight">
                      {culture.name}
                    </p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-moss-500/70 mt-1">
                      {cropGroups[slug]}
                    </p>
                    <div className="mt-4 flex items-center justify-center gap-1.5">
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-moss-500/80">Pogledajte</span>
                      <Icons.arrow className="w-5 h-5 text-moss-500 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}