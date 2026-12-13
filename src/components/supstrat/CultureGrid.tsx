/* ─────────────────────────────────────────────────────────────
   INSA REMMY — 3×3 mreža kultura (Sekcija 1)
   ───────────────────────────────────────────────────────────── */

import React from "react";
import { Link, BASE, type Route } from "../../lib/router";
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

        <div className="grid grid-cols-3 gap-3 sm:gap-4" role="list" aria-label="Kulture za supstrat">
          {cropOrder.map((slug, i) => {
            const culture = ALL_CULTURES[slug];
            if (!culture) return null;
            return (
              <Reveal key={slug} delay={i * 60} variant="rv-scale">
                <Link
                  to={`/supstrat/${slug}` as Route}
                  className="relative group aspect-[4/3] rounded-xl overflow-hidden border-2 border-pine-800/12 bg-cream hover:border-moss-500/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-rasp-500 focus:ring-offset-2"
                  role="listitem"
                >
                  {/* Botanički frejm sa listovima u uglovima */}
                  <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                    <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-moss-500/50 rounded-tl-lg group-hover:border-moss-500 transition-colors" />
                    <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-moss-500/50 rounded-tr-lg group-hover:border-moss-500 transition-colors" />
                    <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-moss-500/50 rounded-bl-lg group-hover:border-moss-500 transition-colors" />
                    <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-moss-500/50 rounded-br-lg group-hover:border-moss-500 transition-colors" />
                    <Icons.leaf className="absolute top-2 left-2 w-5 h-5 text-moss-500/50 rotate-12 group-hover:text-moss-500 group-hover:rotate-0 transition-all duration-300" />
                    <Icons.leaf className="absolute top-2 right-2 w-5 h-5 text-moss-500/50 -rotate-12 group-hover:text-moss-500 group-hover:rotate-0 transition-all duration-300" />
                    <Icons.leaf className="absolute bottom-2 left-2 w-5 h-5 text-moss-500/50 rotate-45 group-hover:text-moss-500 group-hover:rotate-0 transition-all duration-300" />
                    <Icons.leaf className="absolute bottom-2 right-2 w-5 h-5 text-moss-500/50 -rotate-45 group-hover:text-moss-500 group-hover:rotate-0 transition-all duration-300" />
                  </div>

                  {/* Slika kulture - transparentna pozadina, mix-blend-multiply efekat */}
                  <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-6 bg-gradient-to-br from-paper via-cream to-paper">
                    <img
                      src={cultureIcons[slug] || `${BASE}images/substrate/icons/${slug}.webp`}
                      alt={`${culture.name} — ikonica kulture`}
                      loading="lazy"
                      width={120}
                      height={120}
                      className="w-full h-[160px] sm:h-[180px] object-contain transition-transform duration-500 group-hover:scale-105 mix-blend-multiply"
                      style={{ mixBlendMode: 'multiply' as const }}
                    />
                  </div>

                  {/* Naziv kulture + kategorija + strelica */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 bg-gradient-to-t from-pine-950 via-pine-900/90 to-transparent">
                    <p className="font-display font-black text-[18px] sm:text-[20px] lg:text-[22px] text-center text-cream tracking-tight">
                      {culture.name}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-center mt-1 text-sage-300/80">
                      {cropGroups[slug]}
                    </p>
                    <div className="mt-3 flex items-center justify-center gap-1.5">
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-honey-300/90">Pogledajte</span>
                      <Icons.arrow className="w-4 h-4 text-honey-300 group-hover:translate-x-1 transition-transform" />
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