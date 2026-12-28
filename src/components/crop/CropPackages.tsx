/* ─────────────────────────────────────────────────────────────
   INSA ACTIVE PLUS — Pakovanja za kulturu (kartice + tabela BEZ CENA)
   ───────────────────────────────────────────────────────────── */

import React from "react";
import { Reveal, Kicker } from "../../lib/ui";
import { SUBSTRATE_PACKAGES } from "../../data/substratePackages";

interface CropPackagesProps {
  slug: string;
  culture: any;
  packages: any[];
}

export function CropPackages({ slug, culture, packages }: CropPackagesProps) {
  return (
    <section className="bg-paper border-y border-pine-800/10 py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-10">
          <Kicker className="justify-center">Pakovanja za {culture.nameAcc}</Kicker>
          <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.6rem,3vw,2.2rem)]">
            Specifična pakovanja i dimenzije
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-ink/75 max-w-xl mx-auto">
            Preporučena pakovanja za {culture.nameAcc.toLowerCase()} — sa slikama i tehničkim podacima.
          </p>
        </Reveal>

        {/* KARTICE PAKOVANJA */}
        <Reveal delay={100} variant="rv-scale" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {packages.map((pkg, i) => (
            <div key={pkg.id} className="bg-white border border-pine-800/12 rounded-xl overflow-hidden hover:border-moss-500/40 hover:shadow-lg transition-all duration-300">
              <div className="relative aspect-[4/3] bg-pine-800">
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  loading="lazy"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pine-950/80 via-transparent to-transparent" aria-hidden="true" />
                <div className="absolute bottom-3 left-3 right-3 text-cream">
                  <span className="inline-flex items-center gap-1.5 bg-rasp-600/90 px-2.5 py-1 rounded text-[10px] font-mono uppercase tracking-[0.1em]">
                    {pkg.type === 'open-top' ? 'Otvorena vreća' : pkg.type === 'grow-bag' ? 'Horizontalna vreća' : pkg.type === 'block' ? 'Blok' : 'Kocka za rasad'}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-[16px] text-pine-900 mb-2">{pkg.name}</h3>
                <div className="space-y-2 text-[13.5px] text-ink/75">
                  <p><span className="font-mono text-moss-500">Dimenzije:</span> {pkg.dimensions}</p>
                  <p><span className="font-mono text-moss-500">Zapremina:</span> {pkg.volumeLiters}</p>
                  <p><span className="font-mono text-moss-500">Sastav:</span> {pkg.composition}</p>
                  <p><span className="font-mono text-moss-500">Pakovanje:</span> {pkg.perPalletOrBox}</p>
                </div>
              </div>
            </div>
          ))}
        </Reveal>

        {/* TABELA PAKOVANJA */}
        <Reveal delay={200}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left border-collapse bg-white border border-pine-800/12 rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-pine-900 text-cream">
                  <th className="py-3 px-4 font-mono text-[10px] uppercase tracking-[0.14em] text-sage-300 w-24">Slika</th>
                  <th className="py-3 px-4 font-mono text-[10px] uppercase tracking-[0.14em] text-sage-300">Naziv</th>
                  <th className="py-3 px-4 font-mono text-[10px] uppercase tracking-[0.14em] text-sage-300">Dimenzije</th>
                  <th className="py-3 px-4 font-mono text-[10px] uppercase tracking-[0.14em] text-sage-300">Zapremina</th>
                  <th className="py-3 px-4 font-mono text-[10px] uppercase tracking-[0.14em] text-sage-300">pH / EC</th>
                  <th className="py-3 px-4 font-mono text-[10px] uppercase tracking-[0.14em] text-sage-300">Sastav</th>
                  <th className="py-3 px-4 font-mono text-[10px] uppercase tracking-[0.14em] text-sage-300">Pakovanje</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-pine-800/10">
                {packages.map((pkg, i) => (
                  <tr key={pkg.id} className={i % 2 === 0 ? "bg-sage-100/30" : ""}>
                    <td className="py-3 px-4">
                      <img src={pkg.image} alt={pkg.name} loading="lazy" width={60} height={45} className="w-16 h-11 object-cover rounded-lg" />
                    </td>
                    <td className="py-3 px-4 font-display font-medium text-[13.5px] text-pine-900">{pkg.name}</td>
                    <td className="py-3 px-4 font-mono text-[12.5px] text-pine-900">{pkg.dimensions}</td>
                    <td className="py-3 px-4 font-mono text-[12.5px] text-moss-500">{pkg.volumeLiters}</td>
                    <td className="py-3 px-4 font-mono text-[12.5px] text-pine-900">pH {pkg.ph} / EC {pkg.ec}</td>
                    <td className="py-3 px-4 text-[13px] text-ink/80">{pkg.composition}</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-ink/70">{pkg.perPalletOrBox}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}