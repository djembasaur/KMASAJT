import { CONTACT, IMG } from "../data";
import { Icons, Kicker, Reveal } from "../lib/ui";
import PageHero from "../components/PageHero";
import { Link } from "../lib/router";
import { getPackagesForCulture } from "../data/substratePackages";
import React, { useEffect, useState } from "react";
import { MauticInquiryForm } from "../components/MauticInquiryForm";

type CultureKey = "malina" | "jagoda" | "kupina" | "borovnica" | "povrce" | "ruza";

interface CultureOption {
  key: CultureKey;
  labelSr: string;
  labelEn: string;
  bagDefault: number;
  plantsPerBagDefault: number;
}

const CULTURES: CultureOption[] = [
  { key: "malina", labelSr: "Malina", labelEn: "Raspberry", bagDefault: 10, plantsPerBagDefault: 1 },
  { key: "jagoda", labelSr: "Jagoda", labelEn: "Strawberry", bagDefault: 12, plantsPerBagDefault: 1 },
  { key: "kupina", labelSr: "Kupina", labelEn: "Blackberry", bagDefault: 10, plantsPerBagDefault: 1 },
  { key: "borovnica", labelSr: "Borovnica", labelEn: "Blueberry", bagDefault: 22.5, plantsPerBagDefault: 1 },
  { key: "povrce", labelSr: "Paradajz / Paprika / Krastavac / Patlidžan", labelEn: "Tomato / Pepper / Cucumber / Aubergine", bagDefault: 10, plantsPerBagDefault: 1 },
  { key: "ruza", labelSr: "Cveće", labelEn: "Flowers", bagDefault: 10, plantsPerBagDefault: 1 },
];

const BAG_SIZES: number[] = [7.5, 10, 12, 22.5];
const TUNNEL_M2 = 400;

const L: Record<string, { sr: string; en: string }> = {
  kicker: { sr: "Kalkulator sadnog materijala", en: "Planting material calculator" },
  title: { sr: "Koliko sadnica i supstrata treba za vaš zasad?", en: "How many seedlings and how much substrate do you need?" },
  text: { sr: "Unesite površinu i gustinu sadnje iz svog plana. Dobićete broj sadnica, broj celih vreća i ukupnu zapreminu supstrata.", en: "Enter the area and planting density from your plan to estimate the plant count, number of whole bags and total substrate volume." },
  culture: { sr: "Kultura", en: "Crop" },
  modeM2: { sr: "Površina u m²", en: "Area in m²" },
  modeTunnels: { sr: "Broj plastenika", en: "Number of tunnels" },
  tunnelInfo: { sr: "Standardni tunel 8 × 50 m = 400 m²", en: "Standard tunnel 8 × 50 m = 400 m²" },
  areaInput: { sr: "Površina (m²)", en: "Area (m²)" },
  tunnelsInput: { sr: "Broj plastenika", en: "Number of tunnels" },
  density: { sr: "Gustina sadnje (biljaka / m²)", en: "Planting density (plants / m²)" },
  bag: { sr: "Veličina vreće INSA ACTIVE PLUS supstrata", en: "INSA ACTIVE PLUS substrate bag size" },
  bagInfo: { sr: "Vreća od 12 L je horizontalna. Ostale su otvorene odozgo. Proverite da li oblik i zapremina odgovaraju vašem sistemu gajenja.", en: "The 12 L bag is horizontal. The other bags are open at the top. Check that the shape and size suit your growing system." },
  plantsPerBag: { sr: "Broj sadnica po vreći", en: "Seedlings per bag" },
  results: { sr: "Rezultati proračuna", en: "Calculation results" },
  seedlings: { sr: "Potreban broj sadnica", en: "Plants needed" },
  seedlingsUnit: { sr: "kom", en: "pcs" },
  seedlingsInfo: { sr: "Površina × gustina, zaokruženo naviše", en: "Area × density, rounded up" },
  bags: { sr: "Vreća INSA ACTIVE PLUS supstrata", en: "INSA ACTIVE PLUS substrate bags" },
  liters: { sr: "Ukupna zapremina supstrata", en: "Total substrate volume" },
  orientational: { sr: "Okvirni proračun — konačne količine potvrdite u zvaničnoj ponudi.", en: "Estimate only — final quantities confirmed in the official quote." },
  subsidy: { sr: "Nacionalni podsticaji", en: "National grants" },
  subsidyText: { sr: "Za proveru gustine sadnje maline unesite broj sadnica iz proračuna na stranici Subvencije. Jedan ar ima 100 m².", en: "Use the plant count above to check raspberry planting density on the grants page. One are equals 100 m²." },
  cta: { sr: "Pošaljite ovaj proračun Sandri za zvaničnu ponudu", en: "Send this calculation to Sandra for an official quote" },
  formTitle: { sr: "Pošaljite upit Sandri", en: "Send inquiry to Sandra" },
  name: { sr: "Ime i prezime", en: "Name and surname" },
  phone: { sr: "Telefon", en: "Phone" },
  email: { sr: "E-pošta", en: "Email" },
  messageLabel: { sr: "Poruka (prema proračunu)", en: "Message (per calculation)" },
  send: { sr: "Pošaljite upit", en: "Send inquiry" },
  sending: { sr: "Slanje…", en: "Sending…" },
  sent: { sr: "Hvala! Vaš upit je poslat Sandri (sandra.capin@insakma.com).", en: "Thank you! Your inquiry has been sent to Sandra (sandra.capin@insakma.com)." },
  newInquiry: { sr: "Novi proračun / upit", en: "New calculation / inquiry" },
  contact: { sr: "Direktan kontakt", en: "Direct contact" },
  phoneBlock: { sr: "Telefon — najbrže", en: "Phone — fastest" },
  emailBlock: { sr: "E-pošta", en: "Email" },
  qualityNote: { sr: "Isprane i puferisane vreće INSA ACTIVE PLUS prema katalogu imaju pH 5,5–6,5 i EC ispod 0,2 mS/cm. Proverite deklaraciju pakovanja i uskladite fertirigaciju sa kulturom. Uz sadnice iz Holandije obezbeđujemo odgovarajuću dokumentaciju i stručnu podršku.", en: "The catalogue lists washed and buffered INSA ACTIVE PLUS grow bags at pH 5.5–6.5 and EC below 0.2 mS/cm. Check the package label and adapt fertigation to the crop. Our Dutch plants come with the relevant documentation and technical support." },
};

export default function Kalkulator() {
  const english = /^\/en(?=\/|$)/.test(location.pathname);
  const [cultureKey, setCultureKey] = useState<CultureKey>("malina");
  const [mode, setMode] = useState<"m2" | "tunnels">("m2");
  const [areaRaw, setAreaRaw] = useState("");
  const [tunnelsRaw, setTunnelsRaw] = useState("");
  const [bagSize, setBagSize] = useState(10);
  const [plantsPerBag, setPlantsPerBag] = useState("1");
  const [densityRaw, setDensity] = useState(english ? "1.5" : "1,5");
  const culture = CULTURES.find((c) => c.key === cultureKey)!;
  const listedBags = getPackagesForCulture(cultureKey === "povrce" ? "paradajz" : cultureKey).filter(p => p.type === "open-top" || p.type === "grow-bag").map(p => Number(p.volumeLiters.replace(/[^0-9,.]/g,"").replace(",",".")));
  const availableBagSizes = BAG_SIZES.filter(size => listedBags.includes(size));
  useEffect(() => {
    setDensity(culture.key === "malina" ? (english ? "1.5" : "1,5") : "");
    setBagSize(culture.bagDefault);
    setPlantsPerBag(String(culture.plantsPerBagDefault));
  }, [cultureKey]);
  const T = (key: string) => (english ? L[key].en : L[key].sr);
  const n = (value: number) => value.toLocaleString(english ? "en-US" : "sr-RS");
  const decimal = (raw: string) => /^\d*(?:[.,]\d{1,3})?$/.test(raw) ? Number(raw.replace(",", ".")) : NaN;
  const areaM2 = mode === "m2" ? decimal(areaRaw) : Number(tunnelsRaw) * TUNNEL_M2;
  const density = decimal(densityRaw);
  const perBag = Number(plantsPerBag);
  // Use thousandths to avoid rounding an exact whole plant up by one.
  const product = Math.round(areaM2 * 1000) * Math.round(density * 1000);
  const plants = Math.ceil(product / 1_000_000);
  const bags = Math.ceil(plants / perBag);
  const liters = bags * bagSize;
  const problem = !(areaM2 > 0) || (mode === "tunnels" && !/^\d+$/.test(tunnelsRaw))
    ? mode === "m2" ? (english ? "Enter a positive area in m²." : "Unesite površinu veću od nule u m².")
      : (english ? "Enter a positive whole number of tunnels." : "Unesite ceo broj plastenika veći od nule.")
    : !(density > 0) ? (english ? "Enter the number of plants per m²." : "Unesite broj biljaka po m² veći od nule.")
    : !/^\d+$/.test(plantsPerBag) || !Number.isSafeInteger(perBag) || perBag < 1
      ? (english ? "Enter a positive whole number of plants per bag." : "Unesite ceo broj sadnica po vreći veći od nule.")
    : !Number.isSafeInteger(product) ? (english ? "Check the area and density." : "Proverite površinu i gustinu.") : "";
  const message = problem ? "" : (english ? [
    "Calculation from insakma.com/en/kalkulator",
    `Crop: ${culture.labelEn}`,
    `Area: ${n(areaM2)} m²${mode === "tunnels" ? ` (${Number(tunnelsRaw)} × 400 m²)` : ""}`,
    `Planting density: ${density} plants/m²`,
    `Plants needed: ${n(plants)}`,
    `INSA ACTIVE PLUS bag size: ${n(bagSize)} L`,
    `Plants per bag: ${plantsPerBag}`,
    `Bags required: ${n(bags)}`,
    `Total substrate volume: ${n(liters)} L`,
    "",
    `Contact: ${CONTACT.phone} / ${CONTACT.email}`,
  ] : [
    `Proračun iz kalkulatora (insakma.com/kalkulator)`,
    `Kultura: ${english ? culture.labelEn : culture.labelSr}`,
    `Površina: ${n(areaM2)} m²${mode === "tunnels" ? ` (${Number(tunnelsRaw)} × 400 m²)` : ""}`,
    `Gustina sadnje: ${n(density)} biljaka/m²`,
    `Potreban broj sadnica: ${n(plants)} kom`,
    `Zapremina vreće INSA ACTIVE PLUS: ${n(bagSize)} L`,
    `Sadnica po vreći: ${plantsPerBag}`,
    `Potrebno vreća supstrata: ${n(bags)} kom`,
    `Ukupna zapremina supstrata: ${n(liters)} L`,
    ``,
    `Kontakt: ${CONTACT.phone} / ${CONTACT.email}`,
  ]).join("\n");
  return (
    <>
      <PageHero
        kicker={T("kicker")}
        title={T("title")}
        text={T("text")}
        img={IMG.kalkulatorHero}
        alt={english ? "INSA ACTIVE PLUS coir substrate bags" : "Vreće kokosovog supstrata INSA ACTIVE PLUS"}
        width={900}
        height={600}
        loading="eager"
        chips={[
          { icon: <Icons.shield className="w-4 h-4 text-moss-500" />, label: english ? "RHP registry" : "RHP registar" },
          { icon: <Icons.flask className="w-4 h-4 text-moss-500" />, label: "pH 5.5–6.5 · EC < 0.2 mS/cm" },
          { icon: <Icons.globe className="w-4 h-4 text-moss-500" />, label: english ? "Dutch raspberry plants" : "Sadnice maline iz Holandije" },
        ]}
      />
      <section className="bg-cream border-y border-pine-800/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
          <Reveal className="max-w-4xl">
            <Kicker>{english ? "Your planting plan" : "Vaš plan sadnje"}</Kicker>
            <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">{english ? "Choose your crop and enter your figures" : "Izaberite kulturu i unesite podatke"}</h2>
            <p className="mt-5 text-[15.5px] leading-relaxed text-ink/75 max-w-xl">{english ? "For tunnels other than 8 × 50 m, enter the actual planting area in m²." : "Ako plastenik nije dimenzija 8 × 50 m, unesite stvarnu površinu za sadnju u m²."}</p>
          </Reveal>
          <div className="mt-12 grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-moss-500">{T("culture")}</p>
              {CULTURES.map((c) => {
                const active = cultureKey === c.key;
                return (
                  <button key={c.key} onClick={() => setCultureKey(c.key)} aria-pressed={active} className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl border transition-all duration-300 ${active ? "bg-rasp-600/10 border-rasp-500/60 shadow-[0_10px_30px_-15px_rgba(194,34,73,0.15)]" : "bg-white border-pine-800/15 hover:border-moss-500/50 hover:-translate-y-0.5"}`}>
                    <span className={`w-10 h-10 rounded-lg flex items-center justify-center font-display font-bold text-[18px] ${active ? "bg-rasp-600 text-cream" : "text-pine-900 bg-sage-100/30"}`}>{c.key === "malina" ? <Icons.berry className="w-5 h-5" /> : <Icons.leaf className="w-5 h-5" />}</span>
                    <div><span className={active ? "font-bold text-pine-900" : "text-ink/70 font-medium"}>{english ? c.labelEn : c.labelSr}</span>{c.key === "malina" && <span className="text-[11px] font-mono text-moss-500 block mt-0.5">Ofelia SO / Dolomia Plus / Enrosadira</span>}</div>
                  </button>
                );
              })}
            </div>
            <div className="lg:col-span-8 min-w-0 space-y-6">
              <div className="border border-pine-800/15 rounded-xl p-1 sm:p-2 flex gap-1">
                <button onClick={() => setMode("m2")} className={`flex-1 py-3 rounded-lg text-[14px] font-medium transition-colors ${mode === "m2" ? "bg-rasp-600 text-cream" : "text-pine-900 hover:bg-pine-800/5"}`}>{T("modeM2")}</button>
                <button onClick={() => setMode("tunnels")} className={`flex-1 py-3 rounded-lg text-[14px] font-medium transition-colors ${mode === "tunnels" ? "bg-rasp-600 text-cream" : "text-pine-900 hover:bg-pine-800/5"}`}>{T("modeTunnels")}</button>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-moss-500">{mode === "m2" ? T("areaInput") : T("tunnelsInput")}</p>
              <div className="grid sm:grid-cols-2 gap-4">
                <input type="text" inputMode={mode === "m2" ? "decimal" : "numeric"} aria-label={mode === "m2" ? T("areaInput") : T("tunnelsInput")} value={mode === "m2" ? areaRaw : tunnelsRaw} onChange={(e) => (mode === "m2" ? setAreaRaw(e.target.value) : setTunnelsRaw(e.target.value))} placeholder={mode === "m2" ? "1000" : "3"} className="field" />
                {mode === "m2" ? (
                  <div className="flex flex-wrap gap-2">{[500, 1000, 5000].map((v) => <button key={v} onClick={() => setAreaRaw(String(v))} className="px-4 py-2.5 text-[13px] border border-pine-800/20 rounded-lg bg-white text-pine-900 hover:border-moss-500/50 transition-colors">{n(v)} m²</button>)}</div>
                ) : (
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-moss-500">{T("tunnelInfo")}</p>
                )}
              </div>
              <div>
                <label className="block font-medium">{T("density")}
                  <input type="text" inputMode="decimal" value={densityRaw} onChange={e => setDensity(e.target.value)} aria-label={T("density")} className="field mt-2" />
                </label>
                {(cultureKey === "malina" || cultureKey === "kupina") && <p className="mt-2 text-sm">{english ? "Aim for 2–3 plants per linear metre of row. Multiply the total row length in metres by 2–3 to estimate the plant count, then divide by the area in m² to enter the density in this calculator." : "Idealno je 2–3 sadnice po dužnom metru reda. Ukupnu dužinu redova u metrima pomnožite sa 2–3 za procenu broja sadnica, a zatim taj broj podelite površinom u m² da dobijete gustinu za ovaj kalkulator."}</p>}
                <p className="mt-2 text-sm">{english ? "Use your planned density. For example, 1,500 plants on 1,000 m² means 1.5 plants/m²." : "Koristite gustinu iz svog plana. Na primer, za 1.500 sadnica na 1.000 m² unesite 1,5."}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-moss-500 mb-3">{T("bag")}</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">{availableBagSizes.map((size) => {
                  const active = bagSize === size;
                  return (<button key={size} onClick={() => setBagSize(size)} aria-pressed={active} className={`flex flex-col items-center gap-2 px-4 py-3 rounded-xl border transition-all duration-300 ${active ? "bg-rasp-600/10 border-rasp-500/60" : "bg-white border-pine-800/15 hover:border-moss-500/50"}`}><span className={`text-[clamp(1.5rem,3vw,2rem)] font-display font-bold ${active ? "text-rasp-600" : "text-pine-900"}`}>{n(size)}</span><span className="text-[11px] font-mono text-moss-500">L</span></button>);
                })}</div>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-moss-500">{T("bagInfo")}</p>
                <Link to={bagSize===12?"/supstrat/horizontalne-vrece":"/supstrat/otvorene-vrece"} className="inline-block mt-2 font-semibold text-sm text-rasp-600 underline underline-offset-4">{english?"View the selected bag format":"Pogledajte izabrani format vreće"} · {n(bagSize)} L →</Link>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-moss-500 mb-3">{T("plantsPerBag")}</p>
                <input aria-label={T("plantsPerBag")} type="text" inputMode="numeric" value={plantsPerBag} onChange={e => setPlantsPerBag(e.target.value)} className="field" />
                <p role="status" className="mt-3 text-rasp-600 font-medium">{problem}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {!problem && <>
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-4xl">
            <Kicker>{english ? culture.labelEn : culture.labelSr}</Kicker>
            <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">{T("results")}</h2>
            <p className="mt-3 text-[14px] text-ink/60">{T("orientational")}</p>
          </Reveal>
          <div className="mt-12 bg-pine-900 dark-rows text-cream rounded-xl p-6 sm:p-8">
            <div className="grid sm:grid-cols-3 gap-8 border-y border-cream/10 pb-8">
              <div className="text-center">
                <div className="text-[clamp(2.5rem,6vw,4rem)] font-display font-black text-honey-300">{n(plants)}</div>
                <p className="mt-3 text-sage-200/90 text-[14px]">{T("seedlingsUnit")}</p>
                <p className="mt-1 text-[12px] text-sage-400">{T("seedlings")}</p>
                <p className="mt-2 text-[11px] text-sage-400/70">{T("seedlingsInfo")}</p>
              </div>
              <div className="text-center border-l border-cream/10 sm:border-l-0 sm:border-t border-t-0">
                <div className="text-[clamp(2.5rem,6vw,4rem)] font-display font-black text-honey-300">{n(bags)}</div>
                <p className="mt-3 text-sage-200/90 text-[14px]">{T("seedlingsUnit")}</p>
                <p className="mt-1 text-[12px] text-sage-400">{T("bags")}</p>
                <p className="mt-2 text-[11px] text-sage-400/70">× {n(bagSize)} L = {n(liters)} L</p>
              </div>
              <div className="text-center border-l border-cream/10 sm:border-l-0 sm:border-t border-t-0">
                <div className="text-[clamp(2.5rem,6vw,4rem)] font-display font-black text-honey-300">{n(liters)}</div>
                <p className="mt-3 text-sage-200/90 text-[14px]">L</p>
                <p className="mt-1 text-[12px] text-sage-400">{T("liters")}</p>
                <p className="mt-2 text-[11px] text-sage-400/70">{n(bags)} × {n(bagSize)} L</p>
              </div>
            </div>
          </div>
          <div className="mt-10 grid sm:grid-cols-3 gap-4 text-center">
            <div className="bg-white border border-pine-800/12 rounded-xl p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-moss-500 mb-1">{english ? "Area" : "Površina"}</p>
              <p className="text-[14px] font-medium text-pine-900">{n(areaM2)} m²</p>
            </div>
            <div className="bg-white border border-pine-800/12 rounded-xl p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-moss-500 mb-1">{english ? "Planting density" : "Gustina sadnje"}</p>
              <p className="text-[14px] font-medium text-pine-900">{n(density)} {english ? "plants/m²" : "biljaka/m²"}</p>
            </div>
            <div className="bg-white border border-pine-800/12 rounded-xl p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-moss-500 mb-1">{english ? "Seedlings per bag" : "Sadnica po vreći"}</p>
              <p className="text-[14px] font-medium text-pine-900">{plantsPerBag} {english ? "per bag" : "po vreći"}</p>
            </div>
          </div>
        </div>
      </section>
      {cultureKey === "malina" && <>
      <section className="bg-honey-400 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.14]" style={{ backgroundImage: "repeating-linear-gradient(65deg, transparent 0 26px, var(--color-pine-950) 26px 27px)" }} aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-14 flex flex-col lg:flex-row gap-6 justify-between items-center">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-pine-800">{T("subsidy")}</p>
            <h2 className="mt-3 font-display font-black text-pine-950 text-[clamp(1.6rem,3vw,2rem)] leading-snug">{english ? "Check your raspberry planting" : "Proverite gustinu sadnje maline"}</h2>
            <p className="mt-4 text-[14.5px] leading-relaxed text-pine-900/85">{T("subsidyText")}</p>
          </div>
          <Link to="/subvencije" className="btn btn-pine px-6 py-3 text-[14px]">{english ? "Learn more about subsidies" : "Saznajte više o subvencijama"}</Link>
        </div>
      </section>
      </>}
      <section id="kalkulator-upit" className="py-16 lg:py-20 border-y border-pine-800/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="font-display font-black text-pine-900 text-[clamp(2rem,4vw,2.8rem)] leading-[1.05]">{T("cta")}</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink/75 max-w-lg">{english ? "The form below is pre-filled with your calculation. You can reach Sandra at 064 8648 522 or sandra.capin@insakma.com." : "Obrazac već sadrži podatke iz proračuna. Sandru možete kontaktirati na 064 8648 522 ili sandra.capin@insakma.com."}</p>
            <div className="mt-8 space-y-3">
              <div className="flex items-start gap-3"><Icons.phone className="w-5 h-5 text-rasp-600 shrink-0 mt-0.5" /><div><p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-moss-500">{T("phoneBlock")}</p><a href={CONTACT.phoneHref} className="font-display font-bold text-pine-900">{CONTACT.phone}</a></div></div>
              <div className="flex items-start gap-3"><Icons.mail className="w-5 h-5 text-rasp-600 shrink-0 mt-0.5" /><div><p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-moss-500">{T("emailBlock")}</p><a href={`mailto:${CONTACT.email}`} className="font-display font-bold text-pine-900 break-all">{CONTACT.email}</a></div></div>
            </div>
          </div>
          <MauticInquiryForm
            defaultInterest={cultureKey === "malina" ? "Sadnice + Supstrat" : "Kokosov Supstrat"}
            defaultMessage={message}
            formTitle={{ sr: "Pošaljite upit Sandri", en: "Send inquiry to Sandra" }}
            submitLabel={{ sr: "Pošaljite upit", en: "Send inquiry" }}
          />
        </div>
      </section>
      </>}
      <section className="bg-paper border-y border-pine-800/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12"><p className="text-[13.5px] leading-relaxed text-ink/65">{T("qualityNote")}</p></div>
      </section>
      <section className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[13px] leading-relaxed text-ink/60">{english ? "More about INSA ACTIVE PLUS substrate:" : "Više o INSA ACTIVE PLUS supstratu:"}{" "}
            <Link to="/supstrat" className="font-semibold text-rasp-600 hover:underline transition-colors">{english ? "INSA ACTIVE PLUS coco substrate" : "INSA ACTIVE PLUS kokosov supstrat"}</Link>{" "}
            {english ? "and certified seedlings:" : "i sertifikovanim sadnicama:"}{" "}
            <Link to="/sadnice" className="font-semibold text-rasp-600 hover:underline transition-colors">{english ? "Certified raspberry seedlings" : "Sertifikovane sadnice maline"}</Link>{" "}
            {english ? "or contact us directly." : "ili nas kontaktirajte direktno."}</p>
        </div>
      </section>
    </>
  );
}

