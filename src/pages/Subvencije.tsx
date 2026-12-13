import { submitInquiry } from "../lib/submitInquiry";
import { translate } from "../i18n/language";
import React, { useEffect, useState } from "react";
import { CTA, Icons, Kicker, Reveal } from "../lib/ui";
import PageHero from "../components/PageHero";
import { FinalCTA } from "./Home";
import heroImg from "../assets/subvencije/subvencije-hero.webp";
import sertifikatImg from "../assets/subvencije/subvencije-sertifikat.webp";
import dokumentacijaImg from "../assets/subvencije/subvencije-dokumentacija.webp";
import rezultatImg from "../assets/subvencije/subvencije-rezultat.webp";
import {
  DENSITY_TABLE,
  SEEDLING_COUNT_TABLE,
  MAX_AMOUNTS,
} from "../subvencijeTables";
import {
  SUBVENCIJE_FAQ,
  CHECKLIST_STEPS,
  EAGRAR_DOCS,
  APPLICATION_STEPS,
  ELIGIBILITY,
  SUBSIDY_STATUS,
  SUBSIDY_SPECIAL_RULE_2026,
  SPECIAL_RULE_TABLE,
  QUICK_GUIDE,
  SUBSIDY_CALC_EXAMPLE,
  DOMACE_SORTE_NOTE,
  NON_ELIGIBLE_COSTS,
  TRANSITIONAL_2026,
  DISCLAIMER,
  PRODUCER_NOTE,
  OTHER_PROGRAMMES,
  CONTACT_INFO,
} from "../subvencijeData";
import { CONTACT } from "../data";

const iconMap: Record<string, (p: { className?: string }) => React.ReactElement> = {
  shield: Icons.shield,
  doc: Icons.doc,
  check: Icons.check,
  globe: Icons.globe,
  leaf: Icons.leaf,
  chart: Icons.chart,
  berry: Icons.berry,
};

/* ── Ponovljen poziv na akciju odmah posle uvoda ─────────── */
function IntroCTA() {
  return (
    <section className="bg-honey-400 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.14]" style={{ backgroundImage: "repeating-linear-gradient(65deg, transparent 0 26px, var(--color-pine-950) 26px 27px)" }} aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-12 flex flex-col lg:flex-row lg:items-center gap-6 justify-between">
        <Reveal variant="rv-left" className="max-w-2xl">
          <p className="font-display font-bold text-pine-950 text-[19px] sm:text-[21px] leading-snug">Ostavite podatke i ostvarite besplatne konsultacije sa našim timom eksperata</p>
          <p className="mt-2 text-[14.5px] text-pine-900/80 leading-relaxed">Pre nego što pređete na proceduru, proverite sa nama da li vaš zasad ispunjava uslove — i kako da uz to poručite tačno ono što je pokriveno subvencijom.</p>
        </Reveal>
        <Reveal variant="rv-right" delay={120} className="shrink-0">
          <CTA id="cta-subvencije-intro" href="#subvencije-formular" variant="btn-pine">Zakažite besplatne konsultacije</CTA>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Kalkulator osnovice ────────────────────── */
function SubsidyCalc() {
  const e = /^\/en(?:\/|$)/.test(location.pathname);
  const [a, setA] = useState("20");
  const [p, setP] = useState("1500");
  const [pr, setPr] = useState("250");
  const [s, setS] = useState<"p" | "d" | "s">("p");
  const [r, setR] = useState("");
  const [err, setErr] = useState("");
  const tr = (k: string) => {
    const m: Record<string, { sr: string; en: string }> = {
      t: { sr: "Kalkulator osnovice subvencije", en: "Subsidy basis calculator" },
      k: { sr: "Izračunajte prihvatljivu osnovicu", en: "Calculate acceptable subsidy basis" },
      ar: { sr: "Površina (ari)", en: "Area (ares)" },
      sys: { sr: "Sistem gajenja", en: "Growing system" },
      p: { sr: "Saksije / vreće sa supstratom", en: "Pots / bags with substrate" },
      d: { sr: "Dvorodne (Enrosadira®, Ofelia®)", en: "Remontant (Enrosadira®, Ofelia®)" },
      s: { sr: "Jednorodne sorte", en: "Single-cropping" },
      pl: { sr: "Broj sadnica", en: "Number of seedlings" },
      pr: { sr: "Cena bez PDV-a (RSD)", en: "Price without VAT (RSD)" },
      c: { sr: "Izračunaj", en: "Calculate" },
      h: { sr: "Povraćaj 40–70%", en: "Return 40–70%" },
    };
    return e ? m[k].en : m[k].sr;
  };
  const n = (v: number) => v.toLocaleString(e ? "en-US" : "sr-RS");
  const tp: Record<string, [number, number]> = { d: [6500, 240], s: [10000, 210], p: [10000, 500] };
  const calc = () => {
    const ar = parseFloat(a);
    const pl = parseInt(p, 10);
    const prc = parseFloat(pr);
    const [dn, cap] = tp[s];
    setErr("");
    setR("");
    if (!ar || ar < 10 || ar > 500) { setErr(e ? "Area 10–500 ares." : "Površina 10–500 ari."); return; }
    if (!pl || pl < 1) { setErr(e ? "Valid seedlings count." : "Ispravan broj sadnica."); return; }
    if (!prc || prc < 0) { setErr(e ? "Valid price." : "Ispravna cena."); return; }
    const mn = Math.ceil((ar * dn) / 100);
    const mx = Math.floor((ar * 25000) / 100);
    if (pl < mn || pl > mx) { setErr(`${e ? "Density out of range" : "Gustina izvan raspona"}: ${mn}–${mx} ${e ? "seedlings" : "sadnica"}.`); return; }
    const u = Math.min(prc, cap);
    const basis = pl * u;
    setR(`${n(pl)} × ${n(u)} = ${n(basis)} RSD bez PDV-a · povraćaj ${n(Math.round(basis * 0.4))}–${n(Math.round(basis * 0.7))} RSD (40–70%).`);
  };
  return (
    <section className="bg-paper border-y border-pine-800/10 py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="max-w-4xl">
          <Kicker>{tr("k")}</Kicker>
          <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">{tr("t")}</h2>
          <p className="mt-5 text-[16px] leading-relaxed text-ink/75 max-w-xl">Unesite površinu, sistem gajenja, broj sadnica i cenu bez PDV-a. Kalkulator proverava gustinu i prikazuje prihvatljivu osnovicu.</p>
        </Reveal>
        <div className="mt-12 bg-white border border-pine-800/15 rounded-xl p-6 sm:p-8 shadow-sm">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="col-span-2 lg:col-span-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-moss-500 mb-3">{tr("ar")}</p>
              <input type="number" step="any" min="10" max="500" value={a} onChange={(ev) => setA(ev.target.value)} placeholder="20" className="field w-full" />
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
              <input type="number" min="1" value={p} onChange={(ev) => setP(ev.target.value)} placeholder="1500" className="field w-full" />
            </div>
            <div className="col-span-2 lg:col-span-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-moss-500 mb-3">{tr("pr")}</p>
              <input type="number" step="0.01" min="0" value={pr} onChange={(ev) => setPr(ev.target.value)} placeholder="250" className="field w-full" />
            </div>
          </div>
          <div className="mt-6 flex items-center gap-3">
            <button onClick={calc} className="btn btn-rasp px-6 py-3 text-base cursor-pointer">{tr("c")}</button>
          </div>
          {err && <p className="mt-4 text-[14px] text-rasp-600 font-medium">{err}</p>}
          {r && (
            <div className="mt-4 bg-honey-50 border border-honey-400/40 rounded-lg p-4">
              <p className="text-[14px] leading-relaxed text-pine-900">{r}</p>
              <p className="mt-2 text-[12.5px] text-pine-900/70">{tr("h")}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function DensityTable() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
      <Reveal className="max-w-2xl">
        <Kicker>Tabela gustine sadnje i limiti</Kicker>
        <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">Prihvatljiva gustina i maksimalna cena po sadnici</h2>
        <p className="mt-5 text-[16px] leading-relaxed text-ink/75 max-w-xl">Obračun se radi po propisanoj gustini za svaki sistem gajenja. Najviši prihvatljiv tržišni trošak po sadnici bez PDV-a određuje osnovicu za subvenciju.</p>
      </Reveal>
      <div className="mt-12 overflow-x-auto bg-white border border-pine-800/12 rounded-xl">
        <table className="w-full text-left border-collapse min-w-[640px]">
          <thead>
            <tr className="border-b border-pine-800/15">
              <th className="py-4 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-moss-500">Sistem gajenja</th>
              <th className="py-4 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-moss-500">Po hektaru</th>
              <th className="py-4 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-moss-500">Na 10 ari</th>
              <th className="py-4 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-moss-500">Limit po sadnici</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-pine-800/10">
            {DENSITY_TABLE.map((row, i) => (
              <tr key={i} className={i % 2 === 0 ? "bg-sage-100/30" : ""}>
                <td className="py-4 px-4 text-[14px] font-medium text-pine-900">{translate(row.system.sr)}</td>
                <td className="py-4 px-4 text-[14px] text-ink/70">{row.perHa}</td>
                <td className="py-4 px-4 text-[14px] text-ink/70">{row.per10Ari}</td>
                <td className="py-4 px-4 text-[14px] font-bold text-rasp-600">{translate(row.limit.sr)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-8 bg-pine-900 dark-rows text-cream rounded-xl p-6 sm:p-8">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-honey-300 mb-3">Preračun broja sadnica</p>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-cream/10">
                <th className="py-3 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sage-300">Površina</th>
                <th className="py-3 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sage-300">U hektarima</th>
                <th className="py-3 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sage-300">Minimum sadnica</th>
                <th className="py-3 px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sage-300">Maksimum sadnica</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream/10">
              {SEEDLING_COUNT_TABLE.map((row, i) => (
                <tr key={i}>
                  <td className="py-3 px-4 text-[14px] font-medium text-cream">{translate(row.area.sr)}</td>
                  <td className="py-3 px-4 text-[14px] text-sage-200/80">{translate(row.ha.sr)}</td>
                  <td className="py-3 px-4 text-[14px] text-sage-200/80">{row.min}</td>
                  <td className="py-3 px-4 text-[14px] text-sage-200/80">{row.max}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[13px] text-sage-300/70">Raspon se prima za sve tri sistema gajenja; tačan limit cene po sadnici zavisi od sistema (500 / 240 / 210 RSD bez PDV-a).</p>
      </div>
    </section>
  );
}

function Eligibility() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
      <Reveal className="max-w-2xl">
        <Kicker>Ko ima pravo</Kicker>
        <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">
          Uslovi za ostvarivanje prava na subvenciju
        </h2>
        <p className="mt-5 text-[16px] leading-relaxed text-ink/75">
          Prema važećem pravilniku, pravo na podsticaj proveravaju se i status podnosioca i
          parametri samog zasada. Evo šta se konkretno traži.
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
                <h3 className="mt-4 font-display font-bold text-[18px] text-pine-900">{translate(f.title.sr)}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink/72">{translate(f.desc.sr)}</p>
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
          <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">Procenat od propisanih troškova, <em className="italic text-rasp-600">ne od svake cene</em></h2>
          <p className="mt-5 text-[16px] leading-relaxed text-ink/78">Zavisno od područja gazdinstva i aktuelnog javnog poziva, subvencija za kupovinu sertifikovanog sadnog materijala može iznositi od 40% do 70% od vrednosti prihvatljive investicije (do propisanog maksimuma po sadnici/hektaru). Tačan procenat za tekuću sezonu utvrđuje se godišnjom Uredbom Vlade Srbije i objavljuje se uz svaki javni poziv.</p>
          <p className="mt-4 text-[15px] leading-relaxed text-ink/65">Drugim rečima: mehanizam nije prost procenat od stvarno fakturisane cene — obračun ide od propisanih maksimalnih „prihvatljivih tržišnih troškova” po sadnici, odnosno hektaru. Ako platite više od tablice, razlika se ne subvencioniše.</p>
        </Reveal>

        <Reveal delay={160} className="mt-10">
          <h3 className="font-display font-bold text-pine-900 text-[19px]">Maksimalni iznosi po korisniku — ažurirano za 2026.</h3>
          <p className="mt-2 text-[14px] text-ink/60">Izmena pravilnika (121/2025) podiže plafone od 1.1.2026 — veći dozvoljeni iznos znači i veći mogući podsticaj.</p>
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
                    <td className={`py-3 px-4 text-[14px] ${i === MAX_AMOUNTS.length - 1 ? "font-bold text-pine-900" : "font-medium text-pine-900"}`}>{translate(r.label.sr)}</td>
                    <td className="py-3 px-4 text-[13.5px] text-ink/65">{translate(r.desc.sr)}</td>
                    <td className="py-3 px-4 text-[14px] font-bold text-moss-500">{translate(r.value.sr)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal delay={200} className="mt-10 bg-white border border-pine-800/12 p-6 sm:p-7 max-w-3xl">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-moss-500">Domaće/odomaćene sorte</p>
          <p className="mt-3 text-[14.5px] leading-relaxed text-ink/75">{translate(DOMACE_SORTE_NOTE.sr)}</p>
        </Reveal>

        <Reveal delay={240} className="mt-8 bg-sage-100 border border-moss-500/25 p-6 sm:p-7 max-w-3xl">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-moss-500">Nepriljubljivi troškovi</p>
          <p className="mt-3 text-[14.5px] leading-relaxed text-ink/75">{translate(NON_ELIGIBLE_COSTS.sr)}</p>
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
          Kompletna dokumentacija se prilaže elektronski, kroz softversko rešenje eAgrar — bez
          slanja papira poštom.
        </p>
      </Reveal>

      <div className="mt-12 space-y-0 divide-y divide-pine-800/12 border-y border-pine-800/12">
        {APPLICATION_STEPS.map((s, i) => (
          <Reveal key={s.no} delay={i * 70}>
            <div className="grid sm:grid-cols-[70px_1fr] gap-4 sm:gap-8 py-6">
              <p className="font-display font-black text-[36px] leading-none text-sage-300">{s.no}</p>
              <div>
                <h3 className="font-display font-bold text-[18.5px] text-pine-900">{translate(s.title.sr)}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink/72 max-w-2xl">{translate(s.text.sr)}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120} className="mt-10 grid lg:grid-cols-2 gap-6">
        <div className="bg-honey-100 border border-honey-400/40 p-6 sm:p-7">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8a5e12]">
            2026 — prelazna odredba
          </p>
          <p className="mt-3 text-[14.5px] leading-relaxed text-pine-900">
            Za 2026. godinu, izmena pravilnika dozvoljava prijavu i za investicije u potpunosti
            realizovane od 1. januara 2024. do 31. decembra 2025, kao i za nove zasade podignute
            u 4. kvartalu 2024. ili 1./2. kvartalu 2025 (odnosno u 3. kvartalu 2025. za jagodu).
            Ko je već kupio i zasadio, ne mora da čeka novu sadnju.
          </p>
        </div>
        <div className="bg-sage-100 border border-moss-500/25 p-6 sm:p-7">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-moss-500">
            Potrebna dokumentacija
          </p>
          <ul className="mt-3 space-y-2">
            {EAGRAR_DOCS.map((d, i) => (
              <li key={i} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-pine-900/85">
                <span className="mt-1 w-1.5 h-1.5 shrink-0 bg-moss-500 rotate-45" />
                {translate(d.doc.sr)}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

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

/* ── Sekcija 5 — Zašto INSA REMMY / INSA KMA Fields ────────── */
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
            Subvencija je razlog zašto ste ovde — <em className="italic text-honey-300">proizvod je razlog zašto ostajete</em>
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-sage-200/90">
            Subvencija važi isključivo za sertifikovan sadni materijal. Sadnice malina koje INSA
            KMA Fields uvozi iz Holandije su vrhunske, dokumentovane sorte
            (Enrosadira®, Ofelia®), a INSA REMMY kokosov supstrat je prihvatljiv
            trošak u okviru pripreme zemljišta.
          </p>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <Reveal variant="rv-left" delay={100}>
            <div className="group relative overflow-hidden bg-pine-900/50 border border-cream/12 h-full flex flex-col transition-all duration-400 hover:border-honey-300/50 hover:bg-pine-900">
              <div className="relative overflow-hidden bg-pine-800">
                <img
                  src={sertifikatImg}
                  alt="Sertifikovane sadnice maline INSA KMA Fields"
                  loading="lazy"
                  width={900}
                  height={1200}
                  className="w-full aspect-[16/10] object-cover transition-transform duration-[1400ms] group-hover:scale-[1.06]"
                />
              </div>
              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <h3 className="font-display font-bold text-[21px]">Sadnice malina</h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-sage-200/85 flex-1">
                  EU-sertifikovane, dokumentovanog porekla — spremne za zahtev za subvenciju bez
                  dodatnog usklađivanja dokumentacije.
                </p>
                <CTA id="cta-subvencije-sadnice" href="/sadnice" variant="btn-pine" className="mt-6 self-start">
                  Pogledajte sadnice malina
                </CTA>
              </div>
            </div>
          </Reveal>
          <Reveal variant="rv-right" delay={160}>
            <div className="group relative overflow-hidden bg-pine-900/50 border border-cream/12 h-full flex flex-col transition-all duration-400 hover:border-honey-300/50 hover:bg-pine-900">
              <div className="relative overflow-hidden bg-pine-800">
                <img
                  src={dokumentacijaImg}
                  alt="Sertifikat supstrata INSA REMMY za subvenciju"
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
      name: translate(f.q.sr),
      acceptedAnswer: { "@type": "Answer", text: translate(f.a.sr) },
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
                  {translate(f.q.sr)}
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
                  <p className="pb-6 pr-10 text-[15px] leading-relaxed text-ink/75">{translate(f.a.sr)}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Povezujući pasus pre formulara ────────────────────────── */
function Bridge() {
  const [stage, setStage] = useState("");
  const [result, setResult] = useState("");
  const nextSteps: Record<string, string> = {
    plan: "Zapišite površinu parcele, sortu i planirani termin sadnje. Zatim proverite uslove aktuelnog javnog poziva.",
    order: "Zatražite od dobavljača spisak dokumenata koji prate sadnice i uporedite ga sa zahtevima javnog poziva.",
    planted: "Prikupite dokumentaciju o nabavci i sadnji, pa proverite rok i način prijave u aktuelnom javnom pozivu.",
  };
  return <section className="max-w-4xl mx-auto px-4 py-16">
    <h2 className="font-display font-bold text-3xl text-pine-900">Koji je vaš sledeći korak?</h2>
    <form className="mt-5" onSubmit={e => { e.preventDefault(); setResult(stage); }}>
      <label htmlFor="faza">U kojoj ste fazi podizanja zasada?</label>
      <select id="faza" className="field my-3" required value={stage} onChange={e => { setStage(e.target.value); setResult(""); }}>
        <option value="">Izaberite fazu</option><option value="plan">Planiram zasad</option><option value="order">Pripremam nabavku sadnica</option><option value="planted">Sadnice su posađene</option>
      </select>
      <button className="btn btn-pine px-5 py-3">Prikažite sledeći korak</button>
    </form>
    {result && <div role="status" className="mt-6 border-l-2 border-moss-500 pl-4"><p>{nextSteps[result]}</p><p className="mt-3 text-sm">Za više informacija kontaktirajte nas putem telefona <a className="underline" href={CONTACT.phoneHref}>{CONTACT.phone}</a>.</p></div>}
  </section>;
}

type SubForm = { name: string; phone: string; email: string };
const SUB_FORM_FIELDS: {
  id: keyof SubForm;
  label: string;
  type: "text" | "tel" | "email";
  placeholder: string;
  required?: boolean;
}[] = [
  { id: "name", label: "Ime i prezime", type: "text", placeholder: "npr. Marko Marković", required: true },
  { id: "phone", label: "Telefon", type: "tel", placeholder: "npr. 064 123 4567", required: true },
  { id: "email", label: "Email", type: "email", placeholder: "vasa.adresa@primer.rs" },
];
const subFormEmpty: SubForm = { name: "", phone: "", email: "" };

function validateSubForm(f: SubForm) {
  const e: Partial<Record<keyof SubForm, string>> = {};
  if (f.name.trim().length < 2) e.name = "Unesite ime i prezime.";
  if (!/^[+\d][\d\s/\-]{5,}$/.test(f.phone.trim()))
    e.phone = "Unesite ispravan broj telefona (npr. 064 123 4567).";
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim()))
    e.email = "Email adresa nije ispravna.";
  return e;
}

function SubvencijeForm() {
  const [f, setF] = useState<SubForm>(subFormEmpty);
  const [errors, setErrors] = useState<Partial<Record<keyof SubForm, string>>>({});
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [sent, setSent] = useState(false);

  const set = (k: keyof SubForm) => (ev: React.ChangeEvent<HTMLInputElement>) => {
    setF({ ...f, [k]: ev.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validateSubForm(f);
    setErrors(e);
    if (Object.keys(e).length) return;

    if (busy) return;
    setBusy(true);
    setFailed(false);
    try {
      await submitInquiry({ ...f, interest: "Subvencije" });
      setSent(true);
      ((window as any).dataLayer ||= []).push({ event: "lead", cta_id: "cta-subvencije-form", lead_interest: "Subvencije" });
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  if (sent) {
    return (
      <div className="bg-white border border-moss-500/40 p-8 sm:p-10 text-center shadow-[0_30px_60px_-38px_rgba(12,26,18,0.4)]">
        <span className="mx-auto flex w-16 h-16 items-center justify-center bg-moss-500/15 text-moss-500">
          <Icons.check className="w-8 h-8" />
        </span>
        <h3 className="mt-6 font-display font-black text-pine-900 text-[26px] tracking-tight">
          Primili smo vaš upit.
        </h3>
        <p className="mt-3 text-[15.5px] leading-relaxed text-ink/75 max-w-md mx-auto">
          Za više informacija kontaktirajte nas putem telefona{" "}
          <a href={CONTACT.phoneHref} className="font-semibold text-rasp-600 hover:underline">
            {CONTACT.phone}
          </a>
          .
        </p>
        <button
          onClick={() => {
            setF(subFormEmpty);
            setSent(false);
          }}
          className="btn btn-ghost px-5 py-3 mt-7 cursor-pointer"
        >
          Pošaljite novi upit
        </button>
      </div>
    );
  }

  return (
    <form
      id="cta-subvencije-form"
      onSubmit={submit}
      noValidate
      className="bg-white border border-pine-800/15 p-6 sm:p-8 shadow-[0_36px_70px_-44px_rgba(12,26,18,0.5)]"
    >
      <input name="_honey" type="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-display font-bold text-pine-900 text-[22px] tracking-tight">
          Forma za konsultacije
        </h3>
        <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-moss-500">
          * obavezna polja
        </span>
      </div>

      <div className="mt-6 space-y-4">
        {SUB_FORM_FIELDS.map((field) => (
          <div key={field.id}>
            <label htmlFor={field.id} className="block text-[13.5px] font-semibold text-pine-900 mb-1.5">
              {field.label} {field.required && <span className="text-rasp-600">*</span>}
              {!field.required && (
                <span className="text-ink/40 font-normal">(opciono)</span>
              )}
            </label>
            <input
              id={field.id}
              type={field.type}
              value={f[field.id]}
              onChange={set(field.id)}
              placeholder={field.placeholder}
              className={`field ${errors[field.id] ? "err" : ""}`}
            />
            {errors[field.id] && (
              <p className="mt-1.5 text-[12.5px] text-rasp-600 font-medium">{errors[field.id]}</p>
            )}
          </div>
        ))}
      </div>

      <button disabled={busy} aria-busy={busy} type="submit" className="btn btn-rasp w-full px-6 py-4 text-base mt-6 cursor-pointer">
        Zakažite besplatne konsultacije
        <Icons.arrow className="btn-arrow w-4.5 h-4.5" />
      </button>
      {busy && <p role="status">Slanje upita…</p>}
      {failed && <p role="alert">Slanje poruke nije potvrđeno. Pokušajte ponovo ili pozovite <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>.</p>}
    </form>
  );
}

function Formular() {
  return (
    <section id="subvencije-formular" className="scroll-mt-28 max-w-7xl mx-auto px-4 sm:px-6 pb-20 lg:pb-24">
      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 items-start">
        <Reveal>
          <Kicker>Besplatne konsultacije</Kicker>
          <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">
            Ostavite podatke i ostvarite besplatne konsultacije sa našim timom eksperata
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-ink/75 max-w-lg">
            Javljamo vam se lično — proveravamo uslove za vaš zasad, predlažemo sertifikovan
            sadni materijal koji tačno odgovara subvenciji i vodimo vas kroz dalje korake.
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
        <Reveal variant="rv-right" delay={140}>
          <SubvencijeForm />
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
            Napomena: postoji i poseban pravilnik za proizvođače/rasadnike sertifikovanog
            sadnog materijala, sa isplatom po komadu sadnice, a ne po proceduri opisanoj
            iznad. Ovo je relevantno samo ako sami proizvodite sadni materijal, ne za tipičnog
            kupca-poljoprivrednika — to je odvojen mehanizam podrške.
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
              Šta je potrebno za prijavu
            </h2>
            <p className="mt-5 text-[16px] leading-relaxed text-ink/75 max-w-xl">
              Sve dokumente priložite elektronski kroz eAgrar portal. INSA KMA Fields vam
              obezbeđuje EU fitosanitarni sertifikat i dokumentaciju o poreklu, kao i
              sertifikat supstrata INSA REMMY.
            </p>
            <div className="mt-10 space-y-3">
              {EAGRAR_DOCS.map((doc, i) => (
                <div key={i} className="flex items-start gap-3 text-[14.5px] leading-relaxed text-pine-900/85">
                  <span className="mt-0.5 w-5 h-5 shrink-0 bg-rasp-600/10 text-rasp-600 flex items-center justify-center rounded-sm">
                    <Icons.check className="w-3 h-3" />
                  </span>
                  {translate(doc.doc.sr)}
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal variant="rv-right" delay={120} className="relative">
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
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="/dokumenta/kontrolna-lista-subvencije-malina.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn btn-pine px-6 py-3 text-base cursor-pointer flex items-center justify-center gap-2 sm:w-auto w-full sm:w-auto"
              >
                <Icons.doc className="w-4 h-4" />
                Preuzmite PDF kontrolnu listu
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
            Zdravasad i prinos već u prvoj sezoni
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-sage-200/90 max-w-xl">
            Sertifikovane sadnice maline sa EU dokumentacijom, upisane u Registar sorti,
            zajedno sa INSA REMMY supstratom — cela investicija je podržana subvencijom
            od 40 do 70%, a zasada nega se najmanje 7 godina.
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
        kicker="Do 70% povraćaja investicije"
        title={
          <>
            Subvencije za sadni materijal — <em className="italic text-rasp-600">vodič za poljoprivrednike</em>
          </>
        }
        text="Nosioci registrovanog poljoprivrednog gazdinstva (RPG) imaju pravo na državnu subvenciju za kupovinu sertifikovanog sadnog materijala — uključujući malinu u saksijama/vrećama sa supstratom. INSA KMA Fields prodaje tačno ono što je pokriveno subvencijom i pomaže vam kroz ceo proces."
        img={heroImg}
        alt="Sertifikovane sadnice maline spremne za sadnju uz subvenciju"
        width={1400}
        height={900}
        loading="eager"
        note="RPG status · sve elektronski, kroz eAgrar"
        chips={[
          { icon: <Icons.shield className="w-4 h-4 text-moss-500" />, label: "Za nosioce RPG statusa" },
          { icon: <Icons.doc className="w-4 h-4 text-moss-500" />, label: "Prijava preko eAgrar" },
          { icon: <Icons.berry className="w-4 h-4 text-moss-500" />, label: "Malina, borovnica, jagoda" },
        ]}
      >
        <CTA id="cta-subvencije-hero" href="#subvencije-formular" size="lg">
          Zakažite besplatne konsultacije
        </CTA>
        <a href={CONTACT.phoneHref} className="btn btn-ghost px-6 py-4 text-base">
          <Icons.phone className="w-4.5 h-4.5 text-moss-500" />
          {CONTACT.phone}
        </a>
      </PageHero>

      <IntroCTA />
      <SubsidyCalc />
      <Eligibility />
      <DensityTable />
      <Amounts />
      <Steps />
      <Documentation />
      <WhyInsaKma />
      <ResultSection />
      <Faq />
      <Bridge />
      <Formular />
      <ProducersNote />
      <FinalCTA idPrefix="subvencije" />
    </>
  );
}
