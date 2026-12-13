import React, { useState } from "react";
import { CONTACT, CROPS, IMG, SUBSTRATE_CERTS, SUBSTRATE_ORIGIN, SUBSTRATE_SPECS } from "../data";
import { CTA, Icons, Kicker, Reveal } from "../lib/ui";
import { Link } from "../lib/router";
import PageHero from "../components/PageHero";
import { FinalCTA } from "./Home";
import { NAV } from "../data";

type CultureKey = "malina" | "kupina" | "jagoda" | "borovnica" | "paradajz" | "paprika" | "krastavac" | "patlidzan" | "ruze";

function HeroNumbers() {
  return (
    <section className="bg-pine-900 dark-rows text-cream border-b border-pine-800/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-20 grid md:grid-cols-3 gap-8 border-y border-cream/10 pb-8">
        <div className="text-center">
          <div className="text-[clamp(2.5rem,6vw,4rem)] font-display font-black text-honey-300">pH 5.5–6.5</div>
          <p className="mt-3 text-sage-200/90 text-[15px] leading-relaxed">
            Stabilan pH od prvog dana — bez skokova koji stresiraju biljku.
          </p>
        </div>
        <div className="text-center border-l border-cream/10 md:border-l-0 md:border-t border-t-0">
          <div className="text-[clamp(2.5rem,6vw,4rem)] font-display font-black text-honey-300">EC &lt; 0.2 mS/cm</div>
          <p className="mt-3 text-sage-200/90 text-[15px] leading-relaxed">
            Niska električna provodljivost — kontrolisana fertirigacija od prve kapi.
          </p>
        </div>
        <div className="text-center border-l border-cream/10 md:border-l-0 md:border-t border-t-0">
          <div className="text-[clamp(2.5rem,6vw,4rem)] font-display font-black text-honey-300">3–5 godina</div>
          <p className="mt-3 text-sage-200/90 text-[15px] leading-relaxed">
            Trajnost supstrata u proizvodnji — više ciklusa bez zamene.
          </p>
        </div>
      </div>
    </section>
  );
}
interface Culture {
  key: CultureKey;
  nameSr: string;
  nameEn: string;
  group: string;
  bagImage: string;
  bagWidth: number;
  bagHeight: number;
  recommendedSize: string;
  structureSr: string;
  structureEn: string;
  ctaLabelSr: string;
  ctaLabelEn: string;
  altSr: string;
  altEn: string;
  icon: string;
}
const CULTURES: Culture[] = [
  { key: "malina", nameSr: "Malina", nameEn: "Raspberry", group: "Bobičasto voće", bagImage: "/images/substrate/bags/malina.webp", bagWidth: 600, bagHeight: 900, recommendedSize: "20 L", structureSr: "Više finog kokosa za bolju hidrataciju korena i brzo ukorenjavanje maline.", structureEn: "More fine coir for better root hydration and fast establishment of raspberry.", ctaLabelSr: "Zatražite ponudu za malinu", ctaLabelEn: "Request a quote for raspberry", altSr: "Transparentna vreća INSA REMMY supstrata za malinu, 20 L", altEn: "Transparent INSA REMMY substrate bag for raspberry, 20 L", icon: "/images/substrate/icons/malina.webp" },
  { key: "kupina", nameSr: "Kupina", nameEn: "Blackberry", group: "Bobičasto voće", bagImage: "/images/substrate/bags/kupina.webp", bagWidth: 600, bagHeight: 900, recommendedSize: "25 L", structureSr: "Više čipsa za stabilnost korena i dugotrajnu strukturu kupine.", structureEn: "More chips for root stability and long-lasting blackberry structure.", ctaLabelSr: "Zatražite ponudu za kupinu", ctaLabelEn: "Request a quote for blackberry", altSr: "Transparentna vreća INSA REMMY supstrata za kupinu, 25 L", altEn: "Transparent INSA REMMY substrate bag for blackberry, 25 L", icon: "/images/substrate/icons/kupina.webp" },
  { key: "jagoda", nameSr: "Jagoda", nameEn: "Strawberry", group: "Bobičasto voće", bagImage: "/images/substrate/bags/jagoda.webp", bagWidth: 600, bagHeight: 900, recommendedSize: "10 L", structureSr: "Balansirana mešavina za brzu vegetaciju i kvalitetan plod jagode tokom cele godine.", structureEn: "Balanced mix for fast growth and premium strawberry fruit year-round.", ctaLabelSr: "Zatražite ponudu za jagodu", ctaLabelEn: "Request a quote for strawberry", altSr: "Transparentna vreća INSA REMMY supstrata za jagodu, 10 L", altEn: "Transparent INSA REMMY substrate bag for strawberry, 10 L", icon: "/images/substrate/icons/jagoda.webp" },
  { key: "borovnica", nameSr: "Borovnica", nameEn: "Blueberry", group: "Bobičasto voće", bagImage: "/images/substrate/bags/borovnica.webp", bagWidth: 600, bagHeight: 900, recommendedSize: "40 L", structureSr: "Više kokosovog čipsa za odličnu drenažu i kiselu sredinu potrebnu borovnici.", structureEn: "More coconut chips for excellent drainage and acidic medium blueberry needs.", ctaLabelSr: "Zatražite ponudu za borovnicu", ctaLabelEn: "Request a quote for blueberry", altSr: "Transparentna vreća INSA REMMY supstrata za borovnicu, 40 L", altEn: "Transparent INSA REMMY substrate bag for blueberry, 40 L", icon: "/images/substrate/icons/borovnica.webp" },
  { key: "paradajz", nameSr: "Paradajz", nameEn: "Tomato", group: "Povrće", bagImage: "/images/substrate/bags/paradajz.webp", bagWidth: 600, bagHeight: 900, recommendedSize: "25 L", structureSr: "Fin kokos za brzo ukorenjavanje i stabilan prinos paradajza u plastenicima.", structureEn: "Fine coir for fast rooting and stable tomato yield in greenhouses.", ctaLabelSr: "Zatražite ponudu za paradajz", ctaLabelEn: "Request a quote for tomato", altSr: "Transparentna vreća INSA REMMY supstrata za paradajz, 25 L", altEn: "Transparent INSA REMMY substrate bag for tomato, 25 L", icon: "/images/substrate/icons/paradajz.webp" },
  { key: "paprika", nameSr: "Paprika", nameEn: "Pepper", group: "Povrće", bagImage: "/images/substrate/bags/paprika.webp", bagWidth: 600, bagHeight: 900, recommendedSize: "20 L", structureSr: "Balansirana aeracija i zadržavanje vlage za zdravu papriku na visokim temperaturama.", structureEn: "Balanced aeration and moisture retention for healthy pepper in high temperatures.", ctaLabelSr: "Zatražite ponudu za papriku", ctaLabelEn: "Request a quote for pepper", altSr: "Transparentna vreća INSA REMMY supstrata za papriku, 20 L", altEn: "Transparent INSA REMMY substrate bag for pepper, 20 L", icon: "/images/substrate/icons/paprika.webp" },
  { key: "krastavac", nameSr: "Krastavac", nameEn: "Cucumber", group: "Povrće", bagImage: "/images/substrate/bags/krastavac.webp", bagWidth: 600, bagHeight: 900, recommendedSize: "30 L", structureSr: "Više finog dela za visoko zadržavanje vlage i bujan rast krastavca.", structureEn: "More fine fraction for high moisture retention and lush cucumber growth.", ctaLabelSr: "Zatražite ponudu za krastavac", ctaLabelEn: "Request a quote for cucumber", altSr: "Transparentna vreća INSA REMMY supstrata za krastavac, 30 L", altEn: "Transparent INSA REMMY substrate bag for cucumber, 30 L", icon: "/images/substrate/icons/krastavac.webp" },
  { key: "patlidzan", nameSr: "Patlidžan", nameEn: "Eggplant", group: "Povrće", bagImage: "/images/substrate/bags/patlidzan.webp", bagWidth: 600, bagHeight: 900, recommendedSize: "25 L", structureSr: "Balansirana struktura za aeraciju korena patlidžana pri punom zasićenju vodom.", structureEn: "Balanced structure for root aeration of eggplant at full water saturation.", ctaLabelSr: "Zatražite ponudu za patlidžan", ctaLabelEn: "Request a quote for eggplant", altSr: "Transparentna vreća INSA REMMY supstrata za patlidžan, 25 L", altEn: "Transparent INSA REMMY substrate bag for eggplant, 25 L", icon: "/images/substrate/icons/patlidzan.webp" },
  { key: "ruze", nameSr: "Ruže", nameEn: "Roses", group: "Ostalo", bagImage: "/images/substrate/bags/ruze.webp", bagWidth: 600, bagHeight: 900, recommendedSize: "15 L", structureSr: "Više čipsa za bolju drenažu i prevenciju korova kod ruža.", structureEn: "More chips for better drainage and weed prevention for roses.", ctaLabelSr: "Zatražite ponudu za ruže", ctaLabelEn: "Request a quote for roses", altSr: "Transparentna vreća INSA REMMY supstrata za ruže, 15 L", altEn: "Transparent INSA REMMY substrate bag for roses, 15 L", icon: "/images/substrate/icons/ruze.webp" },
];
function CultureSelector({ english }: { english: boolean }) {
  const [activeKey, setActiveKey] = React.useState<CultureKey>("malina");
  const culture = CULTURES.find((c) => c.key === activeKey)!;
  const name = english ? culture.nameEn : culture.nameSr;
  const structure = english ? culture.structureEn : culture.structureSr;
  const ctaLabel = english ? culture.ctaLabelEn : culture.ctaLabelSr;
  const alt = english ? culture.altEn : culture.altSr;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-28">
      <Reveal className="max-w-4xl">
        <Kicker>Izaberite vašu kulturu</Kicker>
        <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">
          Preporučena mešavina za <em className="italic text-rasp-600">{name}</em>
        </h2>
        <p className="mt-5 text-[16px] leading-relaxed text-ink/75 max-w-xl">
          Svaka kultura dobija sopstvenu mešavinu kokosa i čipsa, prilagođenu njenim
          potrebama za aeraciju i zadržavanje vlage.
        </p>
      </Reveal>

      <div className="mt-16 grid lg:grid-cols-12 gap-0 lg:gap-8">
        <div className="lg:col-span-4 space-y-3">
          {CULTURES.map((c) => {
            const isActive = activeKey === c.key;
            const label = english ? c.nameEn : c.nameSr;
            return (
              <button
                key={c.key}
                onClick={() => setActiveKey(c.key)}
                aria-pressed={isActive}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl border transition-all duration-300 ${
                  isActive
                    ? "bg-rasp-600/10 border-rasp-500/60 shadow-[0_10px_30px_-15px_rgba(194,34,73,0.15)]"
                    : "bg-white border-pine-800/15 hover:border-moss-500/50 hover:-translate-y-0.5"
                }`}
              >
                <span
                  className={`w-10 h-10 rounded-lg flex items-center justify-center font-display font-bold text-[18px] ${
                    isActive ? "bg-rasp-600 text-cream" : "text-pine-900 bg-sage-100/30"
                  }`}
                >
                  <img src={c.icon} alt="" className="w-10 h-10 rounded-lg object-contain bg-white p-1" />
                </span>
                <span className={isActive ? "font-bold text-pine-900" : "text-ink/70 font-medium"}>
                  {label}
                </span>
                <span className="ml-auto text-[11px] font-mono text-moss-500 uppercase tracking-[0.14em]">
                  {c.recommendedSize}
                </span>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 space-y-8">
          <div className="relative group">
            <img
              src={culture.bagImage}
              alt={alt}
              width={culture.bagWidth}
              height={culture.bagHeight}
              loading="lazy"
              className="w-full max-w-md mx-auto object-contain drop-shadow-2xl transition-all duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pine-950/60 via-transparent to-transparent rounded-xl pointer-events-none" />
          </div>

          <div className="grid sm:grid-cols-3 gap-4 text-center">
            {[
              { label: "2× Ispran & Puferisan", value: "Da" },
              { label: "pH", value: "5.5–6.5" },
              { label: "EC", value: "< 0.2 mS/cm" },
            ].map((badge, i) => (
              <div key={i} className="bg-white border border-pine-800/15 rounded-xl p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-moss-500 mb-1">
                  {badge.label}
                </p>
                <p className="font-display font-bold text-pine-900 text-[18px]">{badge.value}</p>
              </div>
            ))}
          </div>

          <div className="bg-cream border border-pine-800/12 rounded-xl p-6 sm:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-moss-500 mb-3">
              Preporučena struktura
            </p>
            <p className="text-[15px] leading-relaxed text-ink/80">{structure}</p>
            <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.16em] text-pine-900">
              Preporučena veličina: <span className="font-bold text-rasp-600">{culture.recommendedSize}</span>
              (iz 8 dimenzija: 1.5 L – 80 L)
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <CTA id={`cta-culture-${culture.key}`} href="/kontakt" size="lg" className="w-full sm:w-auto">
              {ctaLabel}
            </CTA>
            <a href={CONTACT.phoneHref} className="w-full sm:w-auto btn btn-ghost px-6 py-4 text-base text-center">
              <Icons.phone className="w-4 h-4 inline" />
              {CONTACT.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
function Formats() {
  return (
    <section className="bg-paper border-y border-pine-800/10 py-20 lg:py-28">
        <Reveal className="max-w-4xl">
          <Kicker>Formati i veličine pakovanja</Kicker>
          <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">
            Osam dimenzija, od <em className="italic text-rasp-600">1.5 L do 80 L</em>
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-ink/75 max-w-xl">
            Od manjih vreća za saksije i kontejnere, do velikih formata za redove u
            plasteničkoj proizvodnji. Supstrat stiže spreman za sadnju.
          </p>
        </Reveal>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              img: "/images/substrate/formats/open-top.jpg",
              title: "Otvorene vreće za sadnju",
              use: "Sadnja u saksijama i kontejnere",
              altSr: "Otvorene vreća INSA REMMY supstrata za sadnju",
              altEn: "Open Top bag INSA REMMY substrate for planting",
              w: 400,
              h: 300,
            },
            {
              img: "/images/substrate/formats/lay-flat.png",
              title: "Horizontalne vreće za rednu sadnju",
              use: "Proizvodnja u redovima u plastenicima",
              altSr: "Horizontalne vreća INSA REMMY supstrata",
              altEn: "Lay-Flat bag INSA REMMY substrate",
              w: 400,
              h: 300,
            },
            {
              img: "/images/substrate/formats/kompresovani-blok.png",
              title: "Kompresovani blokovi",
              use: "Lagani transport i skladištenje",
              altSr: "Kompresovani blokovi INSA REMMY supstrata",
              altEn: "Compressed blocks INSA REMMY substrate",
              w: 400,
              h: 300,
            },
            {
              img: "/images/substrate/formats/propagacija.png",
              title: "Propagacija",
              use: "Mala sadnja i uzgoj sadnica",
              altSr: "Vreća za propagaciju INSA REMMY supstrata",
              altEn: "Propagation bag INSA REMMY substrate",
              w: 400,
              h: 300,
            },
            {
              img: "/images/substrate/formats/format-saksije.png",
              title: "Saksije",
              use: "Standardna sadnja voća i povrća",
              altSr: "Vreća za saksije INSA REMMY supstrata",
              altEn: "Pot bag INSA REMMY substrate",
              w: 400,
              h: 300,
            },
            {
              img: "/images/substrate/formats/format-kontejneri.png",
              title: "Kontejneri",
              use: "Veći volumi za dugotrajne kulture",
              altSr: "Vreća za kontejneri INSA REMMY supstrata",
              altEn: "Container bag INSA REMMY substrate",
              w: 400,
              h: 300,
            },
            {
              img: "/images/substrate/formats/plastenik.jpg",
              title: "Plastenička proizvodnja",
              use: "Veliki formati za redove u plastenicima",
              altSr: "INSA REMMY supstrat u plasteniku",
              altEn: "INSA REMMY substrate in greenhouse",
              w: 400,
              h: 300,
            },
            {
              img: "/images/substrate/formats/blok.jpg",
              title: "Supstrat blok",
              use: "Kompresovani format za laku manipulaciju",
              altSr: "Blok INSA REMMY supstrata",
              altEn: "INSA REMMY substrate block",
              w: 400,
              h: 300,
            },
          ].map((fmt, i) => (
            <Reveal key={fmt.title} delay={i * 80} className="group">
              <div className="relative overflow-hidden bg-pine-800 rounded-xl aspect-[4/3]">
                <img
                  src={fmt.img}
                  alt={fmt.altSr}
                  width={fmt.w}
                  height={fmt.h}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-pine-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-cream">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-honey-300 mb-2">
                    {fmt.title}
                  </span>
                  <span className="text-[14px] font-medium max-w-xs text-center">{fmt.use}</span>
                </div>
              </div>
              <p className="mt-3 font-display font-bold text-pine-900 text-center text-[15px]">
                {fmt.title}
              </p>
              <p className="mt-1 text-[13px] text-ink/60 text-center">
                {fmt.use}
              </p>
            </Reveal>
          ))}
        </div>
    </section>
  );
}

function Comparison({ english }: { english: boolean }) {
  return (
    <section className="bg-pine-900 dark-rows text-cream py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="max-w-4xl">
          <Kicker light>Poređenje</Kicker>
          <h2 className="mt-4 font-display font-black tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">
            Zašto kokos, <em className="italic text-honey-300">a ne treset?</em>
          </h2>
        </Reveal>
        <Reveal delay={120} className="mt-12 overflow-x-auto">
          <div className="min-w-[640px] border border-cream/15 rounded-xl overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-pine-950/60 font-mono text-[11px] uppercase tracking-[0.16em]">
                  <th className="px-5 py-4 text-sage-300">Karakteristika</th>
                  <th className="px-5 py-4 text-honey-300 flex items-center gap-2">
                    <Icons.berry className="w-4 h-4" /> INSA REMMY supstrat
                  </th>
                  <th className="px-5 py-4 text-sage-300">Treset</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream/10">
                {[
                  { label: "Vek trajanja u proizvodnji", coir: "3–5 godina", peat: "1–2 godine" },
                  { label: "Stabilnost pH i EC od prvog dana", coir: "Da — 2× ispran i puferisan", peat: "Zavisi od izvora i pripreme" },
                  { label: "Aeracija i vlaknasta struktura", coir: "Odlična, stabilna kroz sezone", peat: "Opada razgradnjom" },
                  { label: "Otpornost na visoke letnje temperature", coir: "Visoka — prilagođen klimi Srbije", peat: "Umerena" },
                  { label: "Rizik od štetnih soli", coir: "Bez štetnih soli (EC < 0.2)", peat: "Moguć, zavisi od nalazišta" },
                ].map((row, i) => (
                  <tr key={row.label} className="text-[14.5px] hover:bg-pine-800/30 transition-colors">
                    <td className="px-5 py-4 font-medium">{row.label}</td>
                    <td className="px-5 py-4 flex items-start gap-2.5 text-sage-200">
                      <span className="mt-0.5 w-5 h-5 shrink-0 bg-honey-400/15 text-honey-300 flex items-center justify-center">
                        <Icons.check className="w-3.5 h-3.5" />
                      </span>
                      {row.coir}
                    </td>
                    <td className="px-5 py-4 flex items-start gap-2.5 text-sage-300/80">
                      <span className="mt-0.5 w-5 h-5 shrink-0 bg-rasp-500/15 text-rasp-400 flex items-center justify-center">
                        <Icons.x className="w-3 h-3" />
                      </span>
                      {row.peat}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
        <Reveal delay={200} className="mt-10 grid sm:grid-cols-2 gap-6">
          <div className="bg-pine-950/50 border border-cream/15 rounded-xl p-6 sm:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-honey-300 mb-3">Kokos 3–5 godina</p>
            <p className="text-[15px] leading-relaxed text-sage-200/90">Jedna vreća INSA REMMY supstrata nosi više proizvodnih ciklusa, sa manje zamena i manje prekida u proizvodnji.</p>
          </div>
          <div className="bg-pine-950/20 border border-cream/10 rounded-xl p-6 sm:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-rasp-500/70 mb-3">Treset 1–2 godine</p>
            <p className="text-[15px] leading-relaxed text-sage-300/70">Treset se razgrađuje i gubi aeraciju, što znači češće zamene supstrata.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SpecTable() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24 grid lg:grid-cols-[1fr_1.4fr] gap-12">
      <div className="lg:sticky lg:top-28 self-start">
        <Reveal>
          <Kicker>Tehnička specifikacija</Kicker>
          <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">
            Brojke koje znače <em className="italic text-rasp-600">stabilnost</em>
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-ink/75">
            100% INSA REMMY kokosov supstrat bez treseta, 2× ispran i puferisan — sa
            stabilnim pH i EC od prvog dana. Prilagođen klimi Srbije: podnosi visoke
            letnje temperature i sušne periode.
          </p>
          <CTA id="cta-supstrat-spec" href="/kontakt" variant="btn-pine" className="mt-8">
            Zatražite kompletnu specifikaciju
          </CTA>
        </Reveal>
      </div>
      <div className="border border-pine-800/15 bg-white">
        {SUBSTRATE_SPECS.map((s, i) => (
          <Reveal
            key={s.k}
            delay={i * 60}
            className={`grid sm:grid-cols-[1fr_1.2fr] ${
              i !== 0 ? "border-t border-pine-800/12" : ""
            }`}
          >
            <div className="px-5 py-4 font-mono text-[12px] uppercase tracking-[0.14em] text-moss-500 bg-sage-100/60 flex items-center">
              {s.k}
            </div>
            <div className="px-5 py-4 text-[15.5px] font-medium text-pine-900 flex items-center">
              {s.v}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Origin({ english }: { english: boolean }) {
  return (
    <section className="bg-paper border-y border-pine-800/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <Reveal>
            <Kicker>Poreklo</Kicker>
            <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">
              INSA REMMY supstrat sa <em className="italic text-rasp-600">poznatim poreklom</em>
            </h2>
            <p className="mt-5 text-[16px] leading-relaxed text-ink/75">
              INSA REMMY supstrat nije nepoznata roba — proizvodi ga {SUBSTRATE_ORIGIN.manufacturer},
              porodična kompanija aktivna od {SUBSTRATE_ORIGIN.since}. godine, specijalizovana
              isključivo za preradu kokosovih vlakana u profesionalne supstrate za povrtarsku i
              voćarsku proizvodnju.
            </p>
            <p className="mt-4 font-mono text-[13px] uppercase tracking-[0.12em] text-moss-500">
              Proizvodnja sertifikovana po RHP, MPS-ECAS, SA 8000 i OMRI Listed standardima
            </p>
          </Reveal>
        </div>
        <Reveal variant="rv-right" delay={120}>
          <ul className="space-y-3 bg-white border border-pine-800/15 p-6 sm:p-8">
            {SUBSTRATE_ORIGIN.facts.map((f, i) => (
              <li key={i} className="flex items-start gap-3 text-[15.5px] text-ink/85">
                <span className="mt-0.5 w-5 h-5 shrink-0 bg-rasp-600/10 text-rasp-600 flex items-center justify-center">
                  <Icons.check className="w-3.5 h-3.5" />
                </span>
                {f}
              </li>
            ))}
          </ul>
          <a
            href={SUBSTRATE_ORIGIN.url}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block font-mono text-[12px] uppercase tracking-[0.14em] text-moss-500 hover:text-rasp-600 transition-colors"
          >
            Proizvođač: remmysubstrates.com ↗
          </a>
        </Reveal>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 lg:pb-24">
        <Reveal delay={200}>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-moss-500 mb-4">
            Sertifikati proizvođača
          </p>
          <div className="flex flex-wrap gap-4">
            {SUBSTRATE_CERTS.map((c) => (
              <div
                key={c.id}
                className="bg-white border border-pine-800/15 p-3 flex items-center justify-center"
              >
                <img
                  src={c.img}
                  alt={`${c.name} sertifikat`}
                  className="h-14 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Climate({ english }: { english: boolean }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
      <Reveal variant="rv-left" className="relative order-2 lg:order-1">
        <div className="absolute -top-4 -left-4 w-full h-full border-2 border-rasp-500/35" aria-hidden="true" />
        <div className="relative overflow-hidden bg-pine-800">
          <img
            src={IMG.greenhouse}
            alt="Moderna plastenička proizvodnja u kokosovom supstratu"
            loading="lazy"
            className="w-full aspect-[16/11] object-cover"
          />
        </div>
      </Reveal>
      <div className="order-1 lg:order-2">
        <Reveal>
          <Kicker>Klima Srbije</Kicker>
          <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">
            Prilagođen letu koje <em className="italic text-rasp-600">ne prašta</em>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-5 text-[16px] leading-relaxed text-ink/78">
            Visoke letnje temperature i sušni periodi su sastavni deo proizvodnje u
            Srbiji. Vlaknasta struktura kokosa i u tim uslovima zadržava stabilnu
            vlažnost i aeraciju — biljka nema stresne padove, a berba nema prekida.
          </p>
        </Reveal>
        <Reveal delay={200}>
          <ul className="mt-6 space-y-3">
            {[
              "Stabilna struktura i vlažnost i na visokim temperaturama",
              "Odlična aeracija — jači koren, bolji prijem sadnica",
              "Nema sleganja i zbijanja kroz sezone",
              "Idealan za plastenike i sisteme kap-po-kap",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-3 text-[15.5px] text-ink/85">
                <span className="mt-0.5 w-5 h-5 shrink-0 bg-rasp-600/10 text-rasp-600 flex items-center justify-center">
                  <Icons.check className="w-3.5 h-3.5" />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function CalculatorCTA({ english }: { english: boolean }) {
  return (
    <section className="bg-honey-400 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(65deg, transparent 0 26px, var(--color-pine-950) 26px 27px)",
        }}
        aria-hidden="true"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16 flex flex-col lg:flex-row gap-8 justify-between items-center">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-pine-800">
            Kalkulator
          </p>
          <h2 className="mt-3 font-display font-black text-pine-950 text-[clamp(1.6rem,3vw,2rem)] leading-snug">
            {english
              ? "Calculate seedlings & substrate needed"
              : "Izračunajte potrebnu količinu sadnica i vreća supstrata"}
          </h2>
          <p className="mt-4 text-[14.5px] leading-relaxed text-pine-900/85">
            {english
              ? "Quickly calculate how many certified seedlings and INSA REMMY substrate bags you need for your plantation."
              : "Brzo izračunajte koliko sertifikovanih sadnica i vreća INSA REMMY supstrata vam treba za vaš zasad."}
          </p>
        </div>
        <Link
          to="/kalkulator"
          className="shrink-0 btn btn-pine px-8 py-4 text-base flex items-center gap-2"
        >
          {english
            ? "Open calculator →"
            : "Izračunajte potrebnu količinu sadnica i vreća supstrata →"}
          <Icons.arrow className="w-4.5 h-4.5" />
        </Link>
      </div>
    </section>
  );
}

function TechFaq({ english }: { english: boolean }) {
  const faqs = [
    { qSr: "Šta znači \"2× ispran i puferisan\"?", qEn: "What does \"2× washed and buffered\" mean?", aSr: "Sirova kokosova vlakna mogu sadržati viškove soli iz procesa proizvodnje. Dvostruko inspiranje uklanja te viškove, a puferovanje stabilizira pH vrednost u opsegu 5.5–6.5 koji biljke traže. Rezultat je supstrat bez štetnih soli sa EC < 0.2 mS/cm od prvog dana.", aEn: "Raw coconut fibers may contain excess salts from the production process. Double washing removes these salts, and buffering stabilizes the pH in the 5.5–6.5 range that plants need. The result is a substrate free of harmful salts with EC < 0.2 mS/cm from day one." },
    { qSr: "Koja je razlika između ispranog i puferisanog kokosa?", qEn: "What is the difference between washed and buffered coconut?", aSr: "Isprani kokos je oslobođen višestrukih soli i nečistoća, ali njegov pH može i dalje biti nestabilan. Puferisan kokos dodatno ima stabilizovan pH (5.5–6.5), tako da biljka od prvog dana dobija kontrolisanu sredinu bez skokova u hrani.", aEn: "Washed coconut is freed from excess salts and impurities, but its pH may still be unstable. Buffered coconut additionally has a stabilized pH (5.5–6.5), so the plant receives a controlled environment from day one without nutrient jumps." },
    { qSr: "Da li je supstrat spreman za upotrebu odmah?", qEn: "Is the substrate ready for immediate use?", aSr: "Da. INSA REMMY je 2× ispran i puferisan sa stabilnim pH i EC — nema dodatne pripreme ni inspiranja pre sadnje.", aEn: "Yes. INSA REMMY is washed and buffered twice with stable pH and EC — no additional preparation or washing before planting." },
  ];
  return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
        <Reveal>
          <Kicker>Pitanja i odgovori</Kicker>
          <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,2.8rem)]">
Ispran vs. puferisan kokos
          </h2>
        </Reveal>
        <div className="mt-10 divide-y divide-pine-800/12 border-y border-pine-800/12">
          {faqs.map((f, i) => (
            <Reveal key={i} delay={i * 60}>
              <div className="py-6">
                <h3 className="font-display font-bold text-[17.5px] sm:text-[19px] text-pine-900 mb-2">{english ? f.qEn : f.qSr}</h3>
                <p className="text-[15.5px] leading-relaxed text-ink/75">{english ? f.aEn : f.aSr}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={150} className="mt-8 text-center">
          <p className="text-[15px] text-ink/70">
            Niste našli odgovor? Pozovite{" "}
            <a href={CONTACT.phoneHref} className="font-semibold text-rasp-600 hover:underline">
              {CONTACT.phone}
            </a>{" "}
            — savet je deo svake kupovine.
          </p>
        </Reveal>
      </div>
  );
}

export default function Supstrat() {
  const english = /^\/en(?:\/|$)/.test(location.pathname);

  return (
    <>
      <PageHero
        kicker="INSA REMMY"
        title={
          <>
            Kokosov supstrat{" "}
            <em className="italic text-rasp-600">za voće i povrće</em>
          </>
        }
        text="100% INSA REMMY kokosov supstrat bez treseta, 2× ispran i puferisan — sa stabilnim pH i EC od prvog dana. Prilagođen klimi Srbije: podnosi visoke letnje temperature i sušne periode."
        img={IMG.remmyLineup}
        alt="Svih 8 pakovanja INSA REMMY Activ+ Coconut Coir supstrata, od 1.5 L do 75-80 L"
        note="8 dimenzija · 1.5–80 L"
        chips={[
          { icon: <Icons.flask className="w-4 h-4 text-moss-500" />, label: "pH 5.5–6.5" },
          { icon: <Icons.drop className="w-4 h-4 text-moss-500" />, label: "EC < 0.2 mS/cm" },
          { icon: <Icons.shield className="w-4 h-4 text-moss-500" />, label: "2× ispran i puferisan" },
          { icon: <Icons.leaf className="w-4 h-4 text-moss-500" />, label: "100% bez treseta" },
        ]}
      >
        <CTA id="cta-supstrat-hero" href="/kontakt" size="lg">
          Zatražite ponudu
        </CTA>
        <a href={CONTACT.phoneHref} className="btn btn-ghost px-6 py-4 text-base">
          <Icons.phone className="w-4.5 h-4.5 text-moss-500" />
          {CONTACT.phone}
        </a>
      </PageHero>

      <CultureSelector english={english} />
      <Origin english={english} />
      <Comparison english={english} />
      <Climate english={english} />
      <CalculatorCTA english={english} />
      <SpecTable />
      <TechFaq english={english} />
      <FinalCTA idPrefix="supstrat" />
    </>
  );
}
