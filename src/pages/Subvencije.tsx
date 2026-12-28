import { english } from "../i18n/language";
import React, { useEffect, useState } from "react";
import { CTA, Icons, Kicker, Reveal } from "../lib/ui";
import { ProgrammeChoice, Deadlines, IpardSteps, t } from "../components/SubsidyGuide";
import PageHero from "../components/PageHero";
import { FinalCTA } from "./Home";
import { openTop10 } from "../assets/substrate";
import heroImg from "../assets/subvencije/subvencije-hero.webp";
import sadnicaImg from "../assets/subvencije/sadnica-koren.jpg";
import dokumentacijaImg from "../assets/subvencije/subvencije-dokumentacija.webp";
import rezultatImg from "../assets/subvencije/subvencije-rezultat.webp";
import { MauticInquiryForm } from "../components/MauticInquiryForm";
import {
  DENSITY_TABLE,
  SEEDLING_COUNT_TABLE,
  MAX_AMOUNTS,
} from "../subvencijeTables";
import {
  SUBVENCIJE_FAQ,
  EAGRAR_DOCS,
  APPLICATION_STEPS,
  ELIGIBILITY,
  DOMACE_SORTE_NOTE,
  NON_ELIGIBLE_COSTS,
} from "../subvencijeData";
import { CONTACT } from "../data";

const lang = english ? "en" : "sr";

const iconMap: Record<string, (p: { className?: string }) => React.ReactElement> = {
  shield: Icons.shield,
  doc: Icons.doc,
  check: Icons.check,
  globe: Icons.globe,
  leaf: Icons.leaf,
  chart: Icons.chart,
  berry: Icons.berry,
};

function SubsidyCalc() {
  const e = english;
  const [a, setA] = useState("20");
  const [p, setP] = useState("2000");
  const [s, setS] = useState<"p" | "d" | "s">("p");
  const [r, setR] = useState("");
  const [err, setErr] = useState("");
  const tr = (k: string) => {
    const m: Record<string, { sr: string; en: string }> = {
      t: { sr: "Kalkulator gustine sadnje", en: "Planting density calculator" },
      k: { sr: "Proverite broj sadnica", en: "Check your plant count" },
      ar: { sr: "Površina (ari)", en: "Area (ares)" },
      sys: { sr: "Sistem gajenja", en: "Growing system" },
      p: { sr: "Saksije / vreće sa supstratom", en: "Pots / bags with substrate" },
      d: { sr: "Dvorodne sorte u zemlji (Ofelia SO, Dolomia Plus, Enrosadira)", en: "In-ground remontant varieties (Ofelia SO, Dolomia Plus, Enrosadira)" },
      s: { sr: "Jednorodne sorte", en: "Single-cropping" },
      pl: { sr: "Broj sadnica", en: "Number of seedlings" },
      c: { sr: "Proverite", en: "Check" },
    };
    return e ? m[k].en : m[k].sr;
  };
  const n = (v: number) => v.toLocaleString(e ? "en-US" : "sr-RS");
  const minimum = { d: 6500, s: 10000, p: 10000 };
  useEffect(() => {
    setR("");
    setErr("");
  }, [a, p, s]);
  const calc = () => {
    const ar = Number(a.replace(",", "."));
    const pl = Number(p);
    const dn = minimum[s];
    setErr("");
    setR("");
    if (!/^\d+(?:[.,]\d{1,4})?$/.test(a) || !ar || ar < 10 || ar > 500) { setErr(e ? "Enter an area between 10 and 500 ares." : "Unesite površinu od 10 do 500 ari."); return; }
    if (!Number.isInteger(pl) || pl < 1) { setErr(e ? "Enter a positive whole number of plants." : "Unesite broj sadnica kao pozitivan ceo broj."); return; }
    const mn = Math.ceil((Math.round(ar * 10000) * dn) / 1000000);
    const mx = Math.floor(Math.round(ar * 10000) / 40);
    if (pl < mn || pl > mx) { setErr(`${e ? "Required plant count" : "Potreban broj sadnica"}: ${n(mn)}–${n(mx)} ${e ? "seedlings" : "sadnica"}.`); return; }
    setR(e ? `Your planting density is within the national programme range of ${n(mn)}–${n(mx)} plants for this area.` : `Broj sadnica je u predviđenom rasponu za ovu površinu (od ${n(mn)} do ${n(mx)}).`);
  };
  return (
    <section className="bg-paper border-y border-pine-800/10 py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="max-w-4xl">
          <Kicker>{tr("k")}</Kicker>
          <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">{tr("t")}</h2>
          <p className="mt-5 text-[16px] leading-relaxed text-ink/75 max-w-xl">{t("Unesite površinu novog zasada u arima i broj sadnica. Provera se odnosi samo na gustinu sadnje za nacionalnu meru.", "Enter the new planting area in ares and the plant count. This checks only the density requirement for national support.")}</p>
        </Reveal>
        <div className="mt-12 bg-white border border-pine-800/15 rounded-xl p-6 sm:p-8 shadow-sm">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="col-span-2 lg:col-span-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-moss-500 mb-3">{tr("ar")}</p>
              <input aria-label={tr("ar")} type="text" inputMode="decimal" value={a} onChange={(ev) => setA(ev.target.value)} placeholder="20" className="field w-full" />
            </div>
            <div className="col-span-2 lg:col-span-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-moss-500 mb-3">{tr("sys")}</p>
              <div className="space-y-2">
                <button onClick={() => setS("p")} aria-pressed={s === "p"} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border ${s === "p" ? "bg-rasp-600/10 border-rasp-500/60" : "bg-white border-pine-800/15"}`}>{tr("p")}</button>
                <button onClick={() => setS("d")} aria-pressed={s === "d"} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border ${s === "d" ? "bg-rasp-600/10 border-rasp-500/60" : "bg-white border-pine-800/15"}`}>{tr("d")}</button>
                <button onClick={() => setS("s")} aria-pressed={s === "s"} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border ${s === "s" ? "bg-rasp-600/10 border-rasp-500/60" : "bg-white border-pine-800/15"}`}>{tr("s")}</button>
              </div>
            </div>
            <div className="col-span-2 lg:col-span-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-moss-500 mb-3">{tr("pl")}</p>
              <input aria-label={tr("pl")} type="number" min="1" value={p} onChange={(ev) => setP(ev.target.value)} placeholder="2000" className="field w-full" />
            </div>
          </div>
          <div className="mt-6 flex items-center gap-3">
            <button onClick={calc} className="btn btn-rasp px-6 py-3 text-base cursor-pointer">{tr("c")}</button>
          </div>
          {err && <p role="alert" className="mt-4 text-[14px] text-rasp-600 font-medium">{err}</p>}
          {r && (
            <div role="status" className="mt-4 bg-honey-50 border border-honey-400/40 rounded-lg p-4">
              <p className="text-[14px] leading-relaxed text-pine-900">{r}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function DensityTable() {
  const count = (value: string) => english ? value.replace(/\./g, ",") : value;
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
      <Reveal className="max-w-2xl">
        <Kicker>Gustina sadnje</Kicker>
        <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">Broj sadnica prema sistemu gajenja</h2>
        <p className="mt-5 text-[16px] leading-relaxed text-ink/75 max-w-xl">Proverite raspon gustine sadnje za svoj sistem gajenja.</p>
      </Reveal>
      <div className="mt-12 overflow-x-auto bg-white border border-pine-800/12 rounded-xl">
        <table className="w-full text-left border-collapse min-w-[640px]">
          <thead>
            <tr className="border-b border-pine-800/15">
              <th className="py-4 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-moss-500">Sistem gajenja</th>
              <th className="py-4 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-moss-500">Po hektaru</th>
              <th className="py-4 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-moss-500">Na 10 ari</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-pine-800/10">
            {DENSITY_TABLE.map((row, i) => (
              <tr key={i} className={i % 2 === 0 ? "bg-sage-100/30" : ""}>
                <td className="py-4 px-4 text-[14px] font-medium text-pine-900">{row.system[lang]}</td>
                <td className="py-4 px-4 text-[14px] text-ink/70">{count(row.perHa)}</td>
                <td className="py-4 px-4 text-[14px] text-ink/70">{count(row.per10Ari)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-8 bg-pine-900 dark-rows text-cream rounded-xl p-6 sm:p-8">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-honey-300 mb-3">Broj sadnica pri gustini od 10.000 do 25.000 biljaka po hektaru</p>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-cream/10">
                <th className="py-3 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sage-300">Površina</th>
                <th className="py-3 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sage-300">U hektarima</th>
                <th className="py-3 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sage-300">Najmanji broj sadnica</th>
                <th className="py-3 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sage-300">Najveći broj sadnica</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream/10">
              {SEEDLING_COUNT_TABLE.map((row, i) => (
                <tr key={i}>
                  <td className="py-3 px-4 text-[14px] font-medium text-cream">{row.area[lang]}</td>
                  <td className="py-3 px-4 text-[14px] text-sage-200/80">{row.ha[lang]}</td>
                  <td className="py-3 px-4 text-[14px] text-sage-200/80">{count(row.min)}</td>
                  <td className="py-3 px-4 text-[14px] text-sage-200/80">{count(row.max)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Eligibility() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
      <Reveal className="max-w-2xl">
        <Kicker>{t("Nacionalni podsticaji", "National support")}</Kicker>
        <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">
          {t("Ko može da prijavi novi malinjak?", "Who can apply for a new raspberry planting?")}
        </h2>
        <p className="mt-5 text-[16px] leading-relaxed text-ink/75">
          Pri oceni zahteva proveravaju se status podnosioca i karakteristike zasada.
        </p>
      </Reveal>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-pine-800/15 border border-pine-800/15">
        {ELIGIBILITY.map((f, i) => {
          const Ic = iconMap[f.icon] ?? Icons.leaf;
          return (
            <Reveal key={i} delay={(i % 3) * 90} className="bg-cream">
              <div className="group h-full p-7 transition-colors duration-300 hover:bg-sage-100">
                <span className="inline-flex items-center justify-center w-11 h-11 bg-pine-900 text-honey-300 transition-colors duration-300 group-hover:bg-rasp-600 group-hover:text-cream">
                  <Ic className="w-5.5 h-5.5" />
                </span>
                <h3 className="mt-4 font-display font-bold text-[18px] text-pine-900">{f.title[lang]}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink/72">{f.desc[lang]}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ── Sekcija 3 — Koliko iznosi subvencija ─────────────────── */
function Amounts() {
  return (
    <section className="bg-paper border-y border-pine-800/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
        <Reveal className="max-w-3xl">
          <Kicker>Koliko iznosi subvencija</Kicker>
          <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">Kako se obračunava <em className="italic text-rasp-600">subvencija?</em></h2>
          <p className="mt-5 text-[16px] leading-relaxed text-ink/78">{t("Osnovicu čine prihvatljivi troškovi bez PDV-a, do propisanih granica. Procenat za vaše gazdinstvo proverite u uredbi za godinu prijave. Tabela prikazuje najviše moguće iznose. Iznos odobren za vaš zasad može biti manji.", "The calculation uses eligible costs excluding VAT, subject to statutory limits. Check the annual regulation for the rate applicable to your farm. The table shows ceilings. Your approved grant may be lower.")}</p>
        </Reveal>

        <Reveal delay={160} className="mt-10">
          <h3 className="font-display font-bold text-pine-900 text-[19px]">Maksimalni iznosi po korisniku — ažurirano za 2026.</h3>
          <p className="mt-2 text-[14px] text-ink/60">Izmena pravilnika (121/2025) predviđa više maksimalne iznose podsticaja od 1. januara 2026. godine.</p>
          <div className="mt-5 overflow-x-auto bg-white border border-pine-800/12">
            <table className="w-full text-left border-collapse min-w-[560px]">
              <thead>
                <tr className="border-b border-pine-800/15">
                  <th className="py-3 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-moss-500">Vrsta podsticaja</th>
                  <th className="py-3 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-moss-500">Opis</th>
                  <th className="py-3 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-moss-500">Od 2026.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-pine-800/10">
                {MAX_AMOUNTS.map((r, i) => (
                  <tr key={i} className={i === MAX_AMOUNTS.length - 1 ? "border-t-2 border-pine-800/25" : ""}>
                    <td className={`py-3 px-4 text-[14px] ${i === MAX_AMOUNTS.length - 1 ? "font-bold text-pine-900" : "font-medium text-pine-900"}`}>{r.label[lang]}</td>
                    <td className="py-3 px-4 text-[13.5px] text-ink/65">{r.desc[lang]}</td>
                    <td className="py-3 px-4 text-[14px] font-bold text-moss-500">{r.value[lang]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal delay={200} className="mt-10 bg-white border border-pine-800/12 p-6 sm:p-7 max-w-3xl">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-moss-500">Domaće/odomaćene sorte</p>
          <p className="mt-3 text-[14.5px] leading-relaxed text-ink/75">{DOMACE_SORTE_NOTE[lang]}</p>
        </Reveal>

        <Reveal delay={240} className="mt-8 bg-sage-100 border border-moss-500/25 p-6 sm:p-7 max-w-3xl">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-moss-500">Neprihvatljivi troškovi</p>
          <p className="mt-3 text-[14.5px] leading-relaxed text-ink/75">{NON_ELIGIBLE_COSTS[lang]}</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Sekcija 4 — Kako se prijaviti ─────────────────────────── */
function Steps() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
      <Reveal className="max-w-2xl">
        <Kicker>Postupak</Kicker>
        <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">
          Kako se prijaviti — korak po korak
        </h2>
        <p className="mt-5 text-[16px] leading-relaxed text-ink/75">
          Dokumentaciju prilažete elektronski preko portala eAgrar.
        </p>
      </Reveal>

      <div className="mt-12 space-y-0 divide-y divide-pine-800/12 border-y border-pine-800/12">
        {APPLICATION_STEPS.map((s, i) => (
          <Reveal key={s.no} delay={i * 70}>
            <div className="grid sm:grid-cols-[70px_1fr] gap-4 sm:gap-8 py-6">
              <p className="font-display font-black text-[36px] leading-none text-sage-300">{s.no}</p>
              <div>
                <h3 className="font-display font-bold text-[18.5px] text-pine-900">{s.title[lang]}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink/72 max-w-2xl">{s.text[lang]}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Deadlines />

      <Reveal delay={160} className="mt-8">
        <p className="text-[14.5px] leading-relaxed text-ink/65 max-w-3xl">
          INSA KMA Fields ne sprovodi proceduru umesto klijenta niti garantuje odobrenje —
          pomažemo sa savetima i dokumentacijom vezanom za kupovinu sadnica i supstrata
          (fakture, specifikacije, sertifikat supstrata) i usmeravamo vas ka pravim koracima.
          Odluku o odobravanju uvek donosi Uprava za agrarna plaćanja, na osnovu administrativne
          i terenske provere.
        </p>
      </Reveal>
    </section>
  );
}

/* ── Sekcija 5 — Zašto INSA ACTIVE PLUS / INSA KMA Fields ────────── */
function WhyInsaKma() {
  return (
    <section className="bg-pine-950 dark-rows text-cream relative overflow-hidden">
      <div
        className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full opacity-25"
        style={{ background: "radial-gradient(circle, var(--color-rasp-500) 0%, transparent 65%)" }}
        aria-hidden="true"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
        <Reveal className="max-w-2xl">
          <Kicker light>Zašto naše sadnice i supstrat ispunjavaju uslov</Kicker>
          <h2 className="mt-4 font-display font-black tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">
            Izbor sadnica <em className="italic text-honey-300">i supstrata</em>
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-sage-200/90">
            {english ? "We import certified Ofelia SO, Dolomia Plus and Enrosadira raspberry plants from the Netherlands. Before purchasing, check the current public call and whether it covers planting material and coir preparation costs for your production system." : "Iz Holandije uvozimo sertifikovane sadnice maline sorti Ofelia SO, Dolomia Plus i Enrosadira. Pre nabavke proverite aktuelni javni poziv i da li pokriva sadni materijal i troškove pripreme supstrata za vaš sistem gajenja."}
          </p>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <Reveal variant="rv-left" delay={100}>
            <div className="group relative overflow-hidden bg-pine-900/50 border border-cream/12 h-full flex flex-col transition-all duration-400 hover:border-honey-300/50 hover:bg-pine-900">
              <div className="relative overflow-hidden bg-pine-800">
                <img
                  src={sadnicaImg}
                  alt={t("Sadnica maline sa razgranatim korenom", "Raspberry plant with a well-developed root system")}
                  loading="lazy"
                  width={1080}
                  height={1529}
                  className="w-full h-auto aspect-square object-contain bg-white"
                />
              </div>
              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <h3 className="font-display font-bold text-[21px]">Sadnice maline</h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-sage-200/85 flex-1">
                  Uz sadnice dobijate sertifikate i dokumentaciju o poreklu za prijavu na javni poziv.
                </p>
                <CTA id="cta-subvencije-sadnice" href="/sadnice" variant="btn-pine" className="mt-6 self-start">
                  Pogledajte sadnice maline
                </CTA>
              </div>
            </div>
          </Reveal>
          <Reveal variant="rv-right" delay={160}>
            <div className="group relative overflow-hidden bg-pine-900/50 border border-cream/12 h-full flex flex-col transition-all duration-400 hover:border-honey-300/50 hover:bg-pine-900">
              <div className="relative overflow-hidden bg-pine-800">
                <img
                  src={openTop10}
                  alt={t("Otvorena vreća kokosovog supstrata za malinu, 10 L", "Open-top 10 L coir bag for raspberries")}
                  loading="lazy"
                  width={900}
                  height={675}
                  className="w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.06]"
                />
              </div>
              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <h3 className="font-display font-bold text-[21px]">Kokosov supstrat</h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-sage-200/85 flex-1">
                  Nabavka supstrata sa sertifikatom je prihvatljiv trošak pripreme zemljišta za
                  zasade u saksijama/vrećama.
                </p>
                <CTA id="cta-subvencije-supstrat" href="/supstrat" variant="btn-pine" className="mt-6 self-start">
                  Pogledajte kokosov supstrat
                </CTA>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── Sekcija 6 — FAQ (+ FAQPage schema) ────────────────────── */
function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SUBVENCIJE_FAQ.map((f) => ({
      "@type": "Question",
      name: f.q[lang],
      acceptedAnswer: { "@type": "Answer", text: f.a[lang] },
    })),
  };
  return (
    <section className="bg-paper border-t border-pine-800/10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
        <Reveal>
          <Kicker>Pitanja i odgovori</Kicker>
          <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,2.8rem)]">
            Pre nego što pošaljete zahtev
          </h2>
        </Reveal>
        <div className="mt-10 divide-y divide-pine-800/12 border-y border-pine-800/12">
          {SUBVENCIJE_FAQ.map((f, i) => (
            <Reveal key={i} delay={i * 60}>
              <button
                className="w-full flex items-center justify-between gap-6 py-5 text-left cursor-pointer group"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="font-display font-bold text-[17px] sm:text-[18.5px] text-pine-900 group-hover:text-rasp-600 transition-colors">
                  {f.q[lang]}
                </span>
                <span
                  className={`w-8 h-8 shrink-0 border flex items-center justify-center transition-all duration-300 ${
                    open === i
                      ? "bg-rasp-600 border-rasp-600 text-cream rotate-180"
                      : "border-pine-800/25 text-pine-900"
                  }`}
                >
                  <Icons.chevron className="w-4 h-4" />
                </span>
              </button>
              <div className={`acc-body ${open === i ? "open" : ""}`}>
                <div>
                  <p className="pb-6 pr-10 text-[15px] leading-relaxed text-ink/75">{f.a[lang]}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Formular() {
  return (
    <section id="subvencije-formular" className="scroll-mt-28 max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 items-start">
        <Reveal>
          <Kicker>Besplatne konsultacije</Kicker>
          <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">
            Ostavite podatke za besplatne konsultacije
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-ink/75 max-w-lg">
            {t("Navedite opštinu, površinu u arima, način gajenja i mesec sadnje. Ako ste sadnice već kupili kod nas, dodajte datum ili broj računa da bismo lakše pronašli dokumenta za vašu isporuku.", "Include the municipality, area in ares, growing system and planting month. If you already bought plants from us, add the invoice date or number so we can locate the documents for your delivery.")}
          </p>
          <div className="mt-7 flex items-center gap-4">
            <span className="w-12 h-12 shrink-0 bg-rasp-600 text-cream font-display font-bold flex items-center justify-center text-[15px]">
              {CONTACT.initials}
            </span>
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-moss-500">Vaš kontakt</p>
              <p className="font-display font-bold text-[17px] text-pine-900">{CONTACT.person}</p>
            </div>
          </div>
        </Reveal>
        <Reveal className="min-w-0" delay={140}>
          <MauticInquiryForm
            defaultInterest="Subvencije i Dokumentacija"
            formTitle={{ sr: "Obrazac za zakazivanje konsultacija", en: "Consultation form" }}
            submitLabel={{ sr: "Zakažite besplatne konsultacije", en: "Book a free consultation" }}
          />
        </Reveal>
      </div>
    </section>
  );
}

/* ── Sekcija 8 — Napomena za proizvođače sadnog materijala ─── */
function ProducersNote() {
  return (
    <div className="bg-paper border-t border-pine-800/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <Reveal>
          <p className="text-[13.5px] leading-relaxed text-ink/55">
            Za rasadnike i druge proizvođače sertifikovanog sadnog materijala važi poseban pravilnik. Podsticaj se obračunava po proizvedenoj sadnici.
          </p>
        </Reveal>
      </div>
    </div>
  );
}

/* ── Sekcija — Kontrolna lista i PDF ──────────────────── */
function Documentation() {
  return (
    <section className="bg-paper border-y border-pine-800/10 py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <Reveal className="max-w-2xl">
            <Kicker>Kontrolna lista dokumenata</Kicker>
            <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">
              {t("Dokumenta za nacionalni podsticaj", "National application documents")}
            </h2>
            <p className="mt-5 text-[16px] leading-relaxed text-ink/75 max-w-xl">
              {t("U pozivu proverite šta prilažete uz zahtev, a šta čuvate za kontrolu. Ako kupujete uvozne sadnice od dobavljača u Srbiji, dokumenta za direktan uvoz ne pribavljate sami.", "Check which documents to submit and which to retain for inspection. When buying imported plants from a Serbian supplier, you do not need to obtain direct import documents yourself.")}
            </p>
            <div className="mt-10 space-y-3">
              {EAGRAR_DOCS.map((doc, i) => (
                <div key={i} className="flex items-start gap-3 text-[14.5px] leading-relaxed text-pine-900/85">
                  <span className="mt-0.5 w-5 h-5 shrink-0 bg-rasp-600/10 text-rasp-600 flex items-center justify-center rounded-sm">
                    <Icons.check className="w-3 h-3" />
                  </span>
                  <div><strong>{doc.doc[lang]}</strong><p className="mt-1">{doc.when[lang]}</p></div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120} className="relative min-w-0">
            <div className="relative overflow-hidden bg-pine-800 rounded-xl aspect-[4/3]">
              <img
                src={dokumentacijaImg}
                alt="Dokumentacija za subvenciju — računi, sertifikati, otpremnice"
                loading="lazy"
                width={900}
                height={675}
                className="w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.06]"
              />
            </div>
            <div className="mt-6 flex flex-wrap flex-col sm:flex-row gap-3 justify-center">
              <a
                href="/dokumenta/kontrolna-lista-subvencije-malina.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn btn-pine px-6 py-3 text-base cursor-pointer flex items-center justify-center gap-2 w-full sm:w-auto !whitespace-normal text-center"
              >
                <Icons.doc className="w-4 h-4" />
                {t("Preuzmite kontrolnu listu (PDF)", "Download checklist (PDF in Serbian)")}
              </a>
              <CTA id="cta-dokumentacija-kontakt" href="/kontakt" variant="btn-ghost" className="w-full sm:w-auto">
                Zatražite listu putem e-pošte
              </CTA>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── Sekcija — Rezultat ulaganja ──────────────────────── */
function ResultSection() {
  return (
    <section className="bg-pine-900 dark-rows text-cream py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <Kicker light>Šta dobijate sa subvencijom</Kicker>
          <h2 className="mt-4 font-display font-black tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">
            Planiranje novog malinjaka
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-sage-200/90 max-w-xl">
            Uz sertifikovane sadnice maline iz Holandije i supstrat INSA ACTIVE PLUS dobijate dokumentaciju o poreklu i kvalitetu. Pre kupovine proverite koje troškove obuhvata javni poziv.
          </p>
        </Reveal>
        <div className="mt-12 relative overflow-hidden bg-pine-800 rounded-xl aspect-[4/3]">
          <img
            src={rezultatImg}
            alt="Rezultat ulaganja — zdrav malinjak i plodovi"
            loading="lazy"
            width={900}
            height={600}
            className="w-full h-full object-cover transition-transform duration-[1400ms]"
          />
        </div>
      </div>
    </section>
  );
}

export default function Subvencije() {
  return (
    <>
      <PageHero
        kicker={t("Nacionalne mere i IPARD III", "National programmes and IPARD III")}
        title={t("Subvencije za sadnice maline i supstrat", "Grants for raspberry plants and substrate in Serbia")}
        text={t("Planirate novi malinjak ili ste već kupili sadnice? Proverite koji program odgovara vašem zasadu, kada možete da kupite sadnice i koja dokumenta treba da sačuvate.", "Planning a raspberry plot or already bought plants? Check which programme fits your project, when to buy and which documents to keep.")}
        img={heroImg}
        alt="Sertifikovane sadnice maline spremne za sadnju uz subvenciju"
        width={1400}
        height={900}
        loading="eager"
        note={t("Uslove i rokove proverite u zvaničnom pozivu.", "Check the official call for conditions and deadlines.")}
      >
        <CTA id="cta-subvencije-hero" href="#izbor-mere" size="lg">
          {t("Odakle da počnem?", "Where should I start?")}
        </CTA>
        <a href={CONTACT.phoneHref} className="btn btn-ghost px-6 py-4 text-base">
          <Icons.phone className="w-4.5 h-4.5 text-moss-500" />
          {CONTACT.phone}
        </a>
      </PageHero>

      <ProgrammeChoice />
      <div id="nacionalne" className="scroll-mt-28">
        <Eligibility />
        <SubsidyCalc />
        <DensityTable />
        <Amounts />
        <Steps />
        <Documentation />
      </div>
      <IpardSteps />
      <WhyInsaKma />
      <ResultSection />
      <Faq />
      <Formular />
      <ProducersNote />
      <FinalCTA idPrefix="subvencije" />
    </>
  );
}

