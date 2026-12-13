/* ─────────────────────────────────────────────────────────────
   INSA REMMY — Tabela pakovanja (Sekcija 4) — BEZ CENA!
   ───────────────────────────────────────────────────────────── */

import React from "react";
import { Reveal, Kicker, CTA } from "../../lib/ui";
import { SUBSTRATE_PACKAGES } from "../../data/substratePackages";
import { cropNameMap, CultureSlug } from "../../data/cultureData";
import { packageImages } from "../../assets/substrate";

export function PackagesTable({children}: React.PropsWithChildren) {
  return (
    <section className="bg-paper border-y border-pine-800/10 py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center max-w-3xl mx-auto mb-12">
          <Kicker>Sva pakovanja</Kicker>
          <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">
            Pregled svih formata <em className="italic text-rasp-600">INSA REMMY supstrata</em>
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-ink/75 max-w-xl mx-auto">
            Tehničke specifikacije svih 9 proizvoda — dimenzije, litraža, pH/EC, sastav i pakovanje.
            <strong className="text-rasp-600">Bez prikaza cena.</strong>
          </p>
        </Reveal>

        <div className="mb-8 text-center">{children}</div>
        <div className="overflow-x-auto">
          <Reveal variant="rv-scale" delay={100}>
            <table className="w-full min-w-[900px] text-left border-collapse bg-white border border-pine-800/12 rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-pine-900 text-cream">
                  <th className="py-4 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sage-300 w-32">Slika</th>
                  <th className="py-4 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sage-300">Naziv i tip</th>
                  <th className="py-4 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sage-300">Dimenzije (d×š×v)</th>
                  <th className="py-4 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sage-300">Zapremina</th>
                  <th className="py-4 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sage-300">pH / EC</th>
                  <th className="py-4 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sage-300">Sastav mešavine</th>
                  <th className="py-4 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sage-300">Pakovanje</th>
                  <th className="py-4 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sage-300">Kulture</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-pine-800/10">
                {SUBSTRATE_PACKAGES.map((pkg, i) => (
                  <tr key={pkg.id} className={i % 2 === 0 ? "bg-sage-100/30" : ""}>
                    <td className="py-3 px-4">
                      <img
                        src={packageImages[pkg.id] || pkg.image}
                        alt={pkg.name}
                        loading="lazy"
                        width={80}
                        height={60}
                        className="w-20 h-15 object-cover rounded-lg"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-display font-bold text-[14px] text-pine-900">{pkg.name}</p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-moss-500 mt-0.5">
                        {pkg.type === 'open-top' ? 'Open Top Bag' : pkg.type === 'grow-bag' ? 'Grow Bag (Lay-flat)' : pkg.type === 'block' ? 'Blok' : 'Starter Kocka'}
                      </p>
                    </td>
                    <td className="py-3 px-4 font-mono text-[13px] text-pine-900">{pkg.dimensions}</td>
                    <td className="py-3 px-4 font-mono text-[13px] text-moss-500">{pkg.volumeLiters}</td>
                    <td className="py-3 px-4 font-mono text-[13px] text-pine-900">
                      pH {pkg.ph} / EC {pkg.ec}
                    </td>
                    <td className="py-3 px-4 text-[13.5px] text-ink/80">{pkg.composition}</td>
                    <td className="py-3 px-4 font-mono text-[12.5px] text-ink/70">{pkg.perPalletOrBox}</td>
                    <td className="py-3 px-4 text-[12.5px] text-ink/70">
                      {(pkg.cultures as CultureSlug[]).map(c => cropNameMap[c] || c.toUpperCase()).join(", ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>

        <Reveal delay={300} className="mt-10 text-center">
          <CTA id="cta-supstrat-packages" href="#upit" variant="btn-pine">
            Zatražite specifikaciju pakovanja za vašu kulturu
          </CTA>
        </Reveal>
      </div>
    </section>
  );
}
