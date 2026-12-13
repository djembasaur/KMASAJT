import React, { useState } from "react";
import { CROPS, SUBSTRATE_SPECS, SUBSTRATE_ORIGIN, SUBSTRATE_CERTS, COIR_VS_PEAT, SUBSTRAT_FAQ } from "../data";
import { Link, withBase, BASE } from "../lib/router";
import { CTA, Icons, Kicker, Reveal, CountUp } from "../lib/ui";
import PageHero from "../components/PageHero";
import { FinalCTA } from "./Home";

const cropOrder = [
  "malina",
  "kupina",
  "borovnica",
  "jagoda",
  "paradajz",
  "krastavac",
  "paprika",
  "plavi-patlidzan",
  "ruza",
];

const cropGroups: Record<string, string> = {
  malina: "Bobičasto voće",
  kupina: "Bobičasto voće",
  borovnica: "Bobičasto voće",
  jagoda: "Bobičasto voće",
  paradajz: "Povrće",
  krastavac: "Povrće",
  paprika: "Povrće",
  "plavi-patlidzan": "Povrće",
  ruza: "Cveće",
};

const cropIconMap: Record<string, "berry" | "drop" | "leaf" | "sun" | "flower"> = {
  malina: "berry",
  kupina: "berry",
  borovnica: "berry",
  jagoda: "berry",
  paradajz: "sun",
  krastavac: "drop",
  paprika: "sun",
  "plavi-patlidzan": "leaf",
  ruza: "flower",
};

function CropGrid() {
  const [active, setActive] = useState("malina");
  const selectedCrop = CROPS.find((c) => c.slug === active) ?? CROPS[0];
  const otherCrops = cropOrder.map((slug) => CROPS.find((c) => c.slug === slug)).filter(Boolean) as typeof CROPS;
  return (
    <section className="bg-paper border-b border-pine-800/10 py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center max-w-3xl mx-auto mb-10">
          <Kicker>Izaberite kulturu</Kicker>
          <h2 className="mt-3 font-display font-black text-pine-900 tracking-tight text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.08]">
            INSA REMMY supstrat za 9 kultura
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
            Svaka kultura ima svoj specifičan mešavinasti supstrat. Kliknite na pločicu za detalje.
          </p>
        </Reveal>

        <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-8" role="tablist" aria-label="Kulture za supstrat">
          {otherCrops.map((crop, i) => {
            const isActive = crop.slug === active;
            return (
              <Reveal key={crop.slug} delay={i * 60} variant="rv-scale">
                <button
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${crop.slug}`}
                  id={`tab-${crop.slug}`}
                  onClick={() => setActive(crop.slug)}
                  className={`relative group aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-rasp-500 focus:ring-offset-2 ${
                    isActive
                      ? "border-rasp-500 bg-rasp-500/5 shadow-[0_8px_24px_-8px_rgba(180,30,60,0.35)]"
                      : "border-pine-800/12 bg-cream hover:border-moss-500/40 hover:shadow-lg hover:-translate-y-1"
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-pine-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
                  <img
                    src={`${BASE}images/substrate/icons/${crop.slug}.webp`}
                    alt={`${crop.name} — ikonica kulture`}
                    loading="lazy"
                    width={80}
                    height={80}
                    className="w-full h-[140px] object-contain p-3 sm:p-4 transition-transform duration-500 group-hover:scale-105"
                    style={{ height: "140px", width: "100%", objectFit: "contain" }}
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-pine-950 via-pine-900/80 to-transparent">
                    <p className={`font-display font-bold text-[15px] sm:text-[16px] text-center transition-colors ${
                      isActive ? "text-cream" : "text-cream/90 group-hover:text-cream"
                    }`}>
                      {crop.name}
                    </p>
                    <p className={`font-mono text-[10px] uppercase tracking-[0.14em] text-center mt-0.5 ${
                      isActive ? "text-honey-300" : "text-sage-300/80"
                    }`}>
                      {cropGroups[crop.slug]}
                    </p>
                  </div>
                  {isActive && (
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-rasp-500 rotate-45" aria-hidden="true" />
                  )}
                </button>
              </Reveal>
            );
          })}
        </div>

        <div id="crop-detail-panel" className="mt-6" role="tabpanel" aria-labelledby={`tab-${active}`}>
          <Reveal variant="rv-scale">
            <div className="bg-white border border-pine-800/12 rounded-2xl overflow-hidden shadow-sm">
              <div className="grid lg:grid-cols-[1fr_1.2fr]">
                <div className="relative bg-pine-800 aspect-[4/3] lg:aspect-auto lg:min-h-[380px]">
                  <img
                    src={selectedCrop.img}
                    alt={`INSA REMMY supstrat za ${selectedCrop.nameAcc}`}
                    loading="eager"
                    width={600}
                    height={450}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pine-950/80 via-transparent to-transparent" aria-hidden="true" />
                  <div className="absolute bottom-5 left-5 right-5 text-cream">
                    <span className="inline-flex items-center gap-2 bg-rasp-600/90 px-3 py-1.5 rounded text-[11px] font-mono uppercase tracking-[0.14em] mb-2 inline-block">
                      {cropGroups[selectedCrop.slug]}
                    </span>
                    <h3 className="font-display font-black text-[24px] sm:text-[28px] tracking-tight">{selectedCrop.name}</h3>
                  </div>
                </div>
                <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                  <p className="text-[16px] leading-relaxed text-ink/80">{selectedCrop.intro}</p>
                  <div className="mt-6 pt-6 border-t border-pine-800/10">
                    <h4 className="font-display font-bold text-[17px] text-pine-900">Specifikacija mešavine</h4>
                    <p className="mt-3 text-[15.5px] leading-relaxed text-ink/75">{selectedCrop.spec}</p>
                  </div>
                  {selectedCrop.extraNote && (
                    <div className="mt-5 p-4 bg-paper border border-pine-800/12 rounded-xl">
                      <p className="text-[14.5px] leading-relaxed text-ink/75">{selectedCrop.extraNote}</p>
                    </div>
                  )}
                  {selectedCrop.extraCta && (
                    <CTA
                      id={`cta-supstrat-${selectedCrop.slug}-extra`}
                      href={selectedCrop.extraCta.to}
                      variant="btn-pine"
                      className="mt-6 self-start"
                    >
                      {selectedCrop.extraCta.label}
                    </CTA>
                  )}
                  <div className="mt-6 pt-6 border-t border-pine-800/10 flex flex-wrap gap-3">
                    <CTA
                      id={`cta-supstrat-${selectedCrop.slug}-pakovanja`}
                      href="/supstrat"
                      variant="btn-pine"
                    >
                      Svi pakovi i veličine
                    </CTA>
                    <a
                      href={`/kontakt/?kultura=${selectedCrop.slug}#cta-kontakt-form`}
                      className="btn btn-rasp px-6 py-3 text-base flex items-center justify-center gap-2"
                    >
                      Pitajte za {selectedCrop.nameAcc}
                      <Icons.arrow className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
export default function Supstrat() {
  return (
    <>
      <PageHero
        kicker="Profesionalni kokosov supstrat"
        title={<>INSA REMMY — Kokosov supstrat za <em className="italic text-rasp-600">voće i povrće</em></>}
        text="100% kokos, bez treseta, 2× ispran i puferisan — stabilan pH 5.5–6.5 i EC < 0.2 mS/cm od prvog dana. Osam veličina vreća od 1.5 L do 80 L, prilagođeno klimi Srbije: podnosi visoke letnje temperature i sušne periode."
        img={`${BASE}images/substrate/bags/malina.webp`}
        alt="INSA REMMY kokosov supstrat za malinu — aktivna pločica"
        width={1200}
        height={900}
        loading="eager"
        note="pH 5.5–6.5 · EC < 0.2 mS/cm · 3–4 godine vek trajanja"
        chips={[
          { icon: <Icons.leaf className="w-4 h-4 text-moss-500" />, label: "100% kokos, bez treseta" },
          { icon: <Icons.flask className="w-4 h-4 text-moss-500" />, label: "2× ispran i puferisan" },
          { icon: <Icons.sun className="w-4 h-4 text-moss-500" />, label: "Prilagođeno klimi Srbije" },
          { icon: <Icons.shield className="w-4 h-4 text-moss-500" />, label: "RHP · MPS-ECAS · SA 8000 · OMRI" },
        ]}
      >
        <div className="flex flex-wrap items-center gap-4">
          <CTA id="cta-supstrat-hero" href="/kontakt#cta-kontakt-form" size="lg">
            Zatražite ponudu za vašu kulturu
          </CTA>
          <a href="tel:+381648648522" className="btn btn-ghost px-6 py-4 text-base">
            <Icons.phone className="w-4.5 h-4.5 text-moss-500" />
            064 8648 522
          </a>
        </div>
      </PageHero>

      <CropGrid />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
        <Reveal className="text-center max-w-3xl mx-auto">
          <Kicker>Zašto INSA REMMY</Kicker>
          <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">
            Supstrat koji <em className="italic text-rasp-600">radi sa vama, ne protiv vas</em>
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-ink/75 max-w-xl mx-auto">
            Niste vi koji se prilagođavate supstratu — supstrat se prilagođava vašoj proizvodnji.
          </p>
        </Reveal>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SUBSTRATE_SPECS.map((spec, i) => (
            <Reveal key={spec.k} delay={i * 80} className="bg-white border border-pine-800/12 rounded-xl p-6 sm:p-7 hover:border-moss-500/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-moss-500 mb-2">{spec.k}</p>
              <p className="font-display font-bold text-[19px] text-pine-900 leading-snug">{spec.v}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-pine-950 dark-rows text-cream relative overflow-hidden py-20 lg:py-24">
        <div
          className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full opacity-25"
          style={{ background: "radial-gradient(circle, var(--color-rasp-500) 0%, transparent 65%)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-2xl">
            <Kicker light>Poreklo i kvalitet</Kicker>
            <h2 className="mt-4 font-display font-black tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">
              Proizvodi <em className="italic text-honey-300">Remmy Substrates</em> — porodična kompanija od 1994. godine
            </h2>
            <p className="mt-5 text-[16px] leading-relaxed text-sage-200/90">
              Sopstveni pogon od preko 20 hektara u regionu Pollachi, južna Indija. Sopstvena laboratorija, sopstvena flota,
              izvoz u Holandiju, SAD, Kanadu, Meksiko. Svaka vrata kontrolisana — od sirovine do vašeg malinjaka.
            </p>
          </Reveal>

          <div className="mt-12 grid md:grid-cols-2 gap-6">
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
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
        <Reveal className="text-center max-w-3xl mx-auto">
          <Kicker>Uporedba</Kicker>
          <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">
            Kokos kontra treset — <em className="italic text-rasp-600">brojevi ne lažu</em>
          </h2>
        </Reveal>

        <div className="mt-12 overflow-x-auto">
          <Reveal variant="rv-scale" delay={100}>
            <table className="w-full min-w-[680px] text-left border-collapse bg-white border border-pine-800/12 rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-pine-900 text-cream">
                  <th className="py-4 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sage-300">Karakteristika</th>
                  <th className="py-4 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sage-300">Kokos (INSA REMMY)</th>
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
            Vek trajanja 3–4 godine znači manje zamene, manje prekida u proizvodnji i predvidljivije troškove
            po kvadratnom metru zasada.
          </p>
        </Reveal>
      </section>

      <section className="bg-paper border-y border-pine-800/10 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="text-center max-w-3xl mx-auto">
            <Kicker>Pakovanja</Kicker>
            <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">
              Osam veličina — <em className="italic text-rasp-600">od 1.5 L do 80 L</em>
            </h2>
            <p className="mt-5 text-[16px] leading-relaxed text-ink/75 max-w-xl mx-auto">
              Format za sve sisteme gajenja: saksije, kontejneri, open-top, lay-flat, blok, vreće za redove.
            </p>
          </Reveal>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Saksije", img: "format-saksije.webp", desc: "1.5–15 L za male kontejnere" },
              { name: "Kontejneri", img: "format-kontejneri.webp", desc: "20–40 L za veće posude" },
              { name: "Open-top / Lay-flat", img: "open-top.webp", desc: "Vreće za redove u plastenicima" },
              { name: "Blok / Kompresovani", img: "kompresovani-blok.webp", desc: "Transport i skladištenje" },
            ].map((item, i) => (
              <Reveal key={item.name} delay={i * 80} variant="rv-scale" className="group">
                <div className="relative overflow-hidden bg-pine-800 rounded-xl aspect-[4/3]">
                  <img
                    src={`${BASE}images/substrate/formats/${item.img}`}
                    alt={`${item.name} — format pakovanja INSA REMMY`}
                    loading="lazy"
                    width={500}
                    height={375}
                    className="w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pine-950/80 via-transparent to-transparent" aria-hidden="true" />
                  <div className="absolute bottom-4 left-4 right-4 text-cream">
                    <h3 className="font-display font-bold text-[19px]">{item.name}</h3>
                    <p className="mt-1 text-[13.5px] text-sage-300/90">{item.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={300} className="mt-10 text-center">
            <CTA id="cta-supstrat-pakovanja" href="/kontakt#cta-kontakt-form" variant="btn-pine">
              Zatražite specifikaciju i cene pakovanja
            </CTA>
          </Reveal>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
        <Reveal className="text-center max-w-3xl mx-auto">
          <Kicker>Često postavljana pitanja</Kicker>
          <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,2.8rem)]">
            Nešto nejasno? Evo odgovora.
          </h2>
        </Reveal>

        <div className="mt-10 divide-y divide-pine-800/12 border-y border-pine-800/12 max-w-3xl mx-auto">
          {SUBSTRAT_FAQ.map((f, i) => (
            <Reveal key={i} delay={i * 60}>
              <details className="group">
                <summary className="flex items-center justify-between gap-6 py-5 cursor-pointer list-none">
                  <span className="font-display font-bold text-[17px] sm:text-[18.5px] text-pine-900 group-hover:text-rasp-600 transition-colors">
                    {f.q}
                  </span>
                  <span className="w-8 h-8 shrink-0 border flex items-center justify-center transition-all duration-300 group-open:bg-rasp-600 group-open:border-rasp-600 group-open:text-cream border-pine-800/25 text-pine-900">
                    <Icons.chevron className="w-4 h-4 group-open:rotate-180 transition-transform duration-300" />
                  </span>
                </summary>
                <div className="pb-6 pr-10 animate-accordion">
                  <p className="text-[15px] leading-relaxed text-ink/75">{f.a}</p>
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      <FinalCTA idPrefix="supstrat" />
    </>
  );
}
