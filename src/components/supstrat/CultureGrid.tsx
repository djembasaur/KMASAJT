/* ─────────────────────────────────────────────────────────────
   INSA REMMY — 3×3 mreža kultura (Sekcija 1)
   Kontejner: grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full
   Kartica: block w-full bg-[#FBF9F5] border border-[#2D5A27]/30 rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-all
   Okvir slike: border border-[#2D5A27]/20 rounded-xl p-4 mb-4 flex items-center justify-center h-48 bg-white/60
   Slika: max-h-40 w-auto object-contain
   Naziv: text-lg font-bold tracking-wide text-[#1B3B18] uppercase
   ───────────────────────────────────────────────────────────── */

import React from "react";
import { Link, type Route } from "../../lib/router";
import { Icons, Reveal } from "../../lib/ui";
import { cropOrder, cropGroups, ALL_CULTURES } from "../../data/cultureData";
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full" role="list" aria-label="Kulture za supstrat">
          {cropOrder.map((slug, i) => {
            const culture = ALL_CULTURES[slug];
            if (!culture) return null;
            return (
              <Reveal key={slug} delay={i * 60} variant="rv-scale">
                <Link
                  to={`/supstrat/${slug}` as Route}
                  className="block w-full bg-[#FBF9F5] border border-[#2D5A27]/30 rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-rasp-500 focus:ring-offset-2"
                  role="listitem"
                >
                  {/* Okvir za sliku */}
                  <div className="border border-[#2D5A27]/20 rounded-xl p-4 mb-4 flex items-center justify-center h-48 bg-white/60">
                    <img
                      src={cultureIcons[slug]}
                      alt={`${culture.name} — ikonica kulture`}
                      loading="lazy"
                      className="max-h-40 w-auto object-contain"
                    />
                  </div>

                  {/* Naziv kulture + kategorija — jasno odvojeno ispod slike */}
                  <h3 className="text-lg font-bold tracking-wide text-[#1B3B18] uppercase mb-1">
                    {culture.name}
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-moss-500/70">
                    {cropGroups[slug]}
                  </p>
                  <div className="mt-4 flex items-center justify-center gap-1.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-moss-500/80">Pogledajte</span>
                    <Icons.arrow className="w-5 h-5 text-moss-500 group-hover:translate-x-1 transition-transform" />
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