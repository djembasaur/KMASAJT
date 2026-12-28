/* ─────────────────────────────────────────────────────────────
   INSA ACTIVE PLUS — Plastenik galerija (Sekcija 3)
   ───────────────────────────────────────────────────────────── */

import React from "react";
import { Reveal, Kicker, Icons } from "../../lib/ui";
import { plastenikImages } from "../../assets/substrate";

export function PlastenikGallery() {
  const images = plastenikImages.filter(Boolean);
  if (images.length === 0) return null;

  return (
    <section className="bg-pine-950 dark-rows text-cream relative overflow-hidden py-20 lg:py-24">
      <div className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full opacity-25" style={{ background: "radial-gradient(circle, var(--color-rasp-500) 0%, transparent 65%)" }} aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center max-w-3xl mx-auto mb-12">
          <Kicker light>Supstrat u praksi</Kicker>
          <h2 className="mt-4 font-display font-black tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">
            INSA ACTIVE PLUS u <em className="italic text-honey-300">plasteničkoj proizvodnji</em>
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-sage-200/90">
            Kako supstrat izgleda u praksi — zdrav korenski sistem, stabilna struktura, kvalitetan plod.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <Reveal key={i} delay={i * 80} variant="rv-scale" className="group">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-pine-800">
                <img
                  src={img}
                  alt={`INSA ACTIVE PLUS supstrat u plasteniku — slika ${i + 1}`}
                  loading="lazy"
                  width={500}
                  height={375}
                  className="w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pine-950/80 via-transparent to-transparent" aria-hidden="true" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}