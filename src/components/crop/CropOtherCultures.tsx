/* ─────────────────────────────────────────────────────────────
   INSA ACTIVE PLUS — Linkovi ka ostalim kulturama
   ───────────────────────────────────────────────────────────── */

import React from "react";
import { Link } from "../../lib/router";
import { Icons, Reveal, Kicker } from "../../lib/ui";
import { getAllCultureSlugs, ALL_CULTURES } from "../../data/cultureData";

const cropIcon: Record<string, (p: { className?: string }) => React.ReactElement> = {
  berry: Icons.berry,
  drop: Icons.drop,
  leaf: Icons.leaf,
  sun: Icons.sun,
  flower: Icons.flower,
};

interface CropOtherCulturesProps {
  currentSlug: string;
}

export function CropOtherCultures({ currentSlug }: CropOtherCulturesProps) {
  const otherCrops = getAllCultureSlugs().filter(s => s !== currentSlug);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
      <Reveal>
        <Kicker>Ostale kulture</Kicker>
        <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.7rem,3vw,2.5rem)] leading-[1.08]">
          Supstrat za druge kulture
        </h2>
      </Reveal>
      <div className="mt-8 flex flex-wrap gap-3">
        {otherCrops.map((s, i) => {
          const c = ALL_CULTURES[s];
          if (!c) return null;
          const Ic = cropIcon[c.icon] ?? Icons.leaf;
          return (
            <Reveal key={s} delay={i * 50}>
              <Link
                to={`/supstrat/${s}`}
                className="group flex items-center gap-3 bg-cream border border-pine-800/12 pl-5 pr-4 py-3.5 font-display font-bold text-[16px] text-pine-900 hover:border-rasp-500/50 hover:-translate-y-1 hover:shadow-lg active:translate-y-0 active:scale-[0.97] active:shadow-none transition-all duration-200 ease-out"
              >
                <span className="text-moss-500 group-hover:text-rasp-500 transition-colors animate-icon-breathe group-hover:[animation-play-state:paused]" style={{ animationDelay: `${i * 220}ms` }}>
                  <Ic className="w-5 h-5" />
                </span>
                {c.name}
                <Icons.chevron className="w-4 h-4 -rotate-90 text-pine-800/25 group-hover:text-rasp-500 group-hover:translate-x-1 transition-all duration-200" />
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}