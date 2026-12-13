import { submitInquiry } from "../lib/submitInquiry";
import { CONTACT, IMG } from "../data";
import { Icons, Kicker, Reveal } from "../lib/ui";
import PageHero from "../components/PageHero";
import { Link } from "../lib/router";
import React, { useEffect, useState } from "react";

type CultureKey = "malina" | "jagoda" | "kupina" | "borovnica" | "povrce";

interface CultureOption {
  key: CultureKey;
  labelSr: string;
  labelEn: string;
  densityMin: number;
  densityMax: number;
  densityDefault: number;
  bagDefault: number;
  plantsPerBagDefault: number;
}

const CULTURES: CultureOption[] = [
  { key: "malina", labelSr: "Malina", labelEn: "Raspberry", densityMin: 4, densityMax: 6, densityDefault: 5, bagDefault: 20, plantsPerBagDefault: 2 },
  { key: "jagoda", labelSr: "Jagoda", labelEn: "Strawberry", densityMin: 5, densityMax: 8, densityDefault: 6, bagDefault: 10, plantsPerBagDefault: 1 },
  { key: "kupina", labelSr: "Kupina", labelEn: "Blackberry", densityMin: 4, densityMax: 6, densityDefault: 5, bagDefault: 25, plantsPerBagDefault: 1 },
  { key: "borovnica", labelSr: "Borovnica", labelEn: "Blueberry", densityMin: 3, densityMax: 5, densityDefault: 4, bagDefault: 40, plantsPerBagDefault: 1 },
  { key: "povrce", labelSr: "Paradajz / Paprika / Krastavac", labelEn: "Tomato / Pepper / Cucumber", densityMin: 2, densityMax: 4, densityDefault: 3, bagDefault: 25, plantsPerBagDefault: 1 },
];

const BAG_SIZES: number[] = [10, 15, 20, 25, 40, 80];
const PLANTS_PER_BAG_OPTIONS: number[] = [1, 2, 3];
const TUNNEL_M2 = 400;

const L: Record<string, { sr: string; en: string }> = {
  kicker: { sr: "Kalkulator sadnog materijala", en: "Planting material calculator" },
  title: { sr: "Koliko sadnica i supstrata treba za vaš zasad?", en: "How many seedlings and how much substrate do you need?" },
  text: { sr: "Preporučena količina sertifikovanih holandskih sadnica i INSA REMMY kokosovog supstrata (RHP standard, pH 5.5–6.5, EC < 0.2 mS/cm), izračunata po vašoj površini i gustini sadnje.", en: "Recommended quantity of certified Dutch seedlings and INSA REMMY coco substrate (RHP standard, pH 5.5–6.5, EC < 0.2 mS/cm), calculated from your area and planting density." },
  culture: { sr: "Kultura", en: "Crop" },
  modeM2: { sr: "Površina u m²", en: "Area in m²" },
  modeTunnels: { sr: "Broj plastenika", en: "Number of tunnels" },
  tunnelInfo: { sr: "Standardni tunel 8 × 50 m = 400 m²", en: "Standard tunnel 8 × 50 m = 400 m²" },
  areaInput: { sr: "Površina (m²)", en: "Area (m²)" },
  tunnelsInput: { sr: "Broj plastenika", en: "Number of tunnels" },
  density: { sr: "Gustina sadnje (biljaka / m²)", en: "Planting density (plants / m²)" },
  bag: { sr: "Veličina vreće INSA REMMY supstrata", en: "INSA REMMY substrate bag size" },
  bagInfo: { sr: "8 dimenzija, od 1.5 L do 80 L", en: "8 sizes, from 1.5 L to 80 L" },
  plantsPerBag: { sr: "Sadnica po vreći", en: "Seedlings per bag" },
  results: { sr: "Rezultati izračuna", en: "Calculation results" },
  seedlings: { sr: "Sertifikovane sadnice iz Holandije", en: "Certified seedlings from the Netherlands" },
  seedlingsUnit: { sr: "kom", en: "pcs" },
  seedlingsInfo: { sr: "EU fitosanitarski sertifikat · rezervacije proleće / jesen 2027", en: "EU phytosanitary certificate · spring / autumn 2027 reservations" },
  bags: { sr: "Vreća INSA REMMY supstrata", en: "INSA REMMY substrate bags" },
  liters: { sr: "Ukupna litraža supstrata", en: "Total substrate volume" },
  orientational: { sr: "Orijentacioni izračun — konačne količine potvrdite u zvaničnoj ponudi.", en: "Orientational calculation — final quantities confirmed in the official quote." },
  subsidy: { sr: "Državne subvencije 40–70%", en: "State subsidies 40–70%" },
  subsidyText: { sr: "Registrovana poljoprivredna gazdinstva (RPG) imaju pravo na državnu subvenciju od 40% do 70% za sertifikovan sadni materijal. Uz sadnice i supstrat obezbeđujemo kompletnu dokumentaciju (sertifikate, deklaracije i fakture) potrebnu za prijavu kroz eAgrar.", en: "Registered agricultural holdings (RPG) are entitled to a state subsidy of 40–70% for certified planting material. Together with seedlings and substrate we provide complete documentation (certificates, declarations and invoices) required for the eAgrar application." },
  cta: { sr: "Pošalji ovaj proračun Sandri za zvaničnu ponudu", en: "Send this calculation to Sandra for an official quote" },
  formTitle: { sr: "Pošalji upit Sandri", en: "Send inquiry to Sandra" },
  name: { sr: "Ime i prezime", en: "Name and surname" },
  phone: { sr: "Telefon", en: "Phone" },
  email: { sr: "Email", en: "Email" },
  messageLabel: { sr: "Poruka (prema izračunu)", en: "Message (per calculation)" },
  send: { sr: "Pošalji upit", en: "Send inquiry" },
  sending: { sr: "Slanje…", en: "Sending…" },
  sent: { sr: "Hvala! Vaš upit je poslat Sandri (sandra.capin@insakma.com).", en: "Thank you! Your inquiry has been sent to Sandra (sandra.capin@insakma.com)." },
  newInquiry: { sr: "Novi proračun / upit", en: "New calculation / inquiry" },
  contact: { sr: "Izravni kontakt", en: "Direct contact" },
  phoneBlock: { sr: "Telefon — najbrže", en: "Phone — fastest" },
  emailBlock: { sr: "Email", en: "Email" },
  qualityNote: { sr: "INSA REMMY supstrat nosi RHP sertifikat, je 2× ispran i puferisan kokos bez treseta, sa stabilnim pH 5.5–6.5 i EC < 0.2 mS/cm. Prednost je u holandskom poreklu sadnica, dokumentovanoj kvaliteti supstrata i agronomskoj podršci od planiranja do berbe.", en: "INSA REMMY substrate carries the RHP certificate, is 2× washed and buffered peat-free coir with stable pH 5.5–6.5 and EC < 0.2 mS/cm. Our advantage is Dutch origin of the seedlings, documented substrate quality and agronomic support from planning to harvest." },
};

export default function Kalkulator() {
  const english = /^\/en(?=\/|$)/.test(location.pathname);
  const [cultureKey, setCultureKey] = useState<CultureKey>("malina");
  const [mode, setMode] = useState<"m2" | "tunnels">("m2");
  const [areaRaw, setAreaRaw] = useState("");
  const [tunnelsRaw, setTunnelsRaw] = useState("");
  const [bagSize, setBagSize] = useState(20);
  const [plantsPerBag, setPlantsPerBag] = useState(2);
  const [density, setDensity] = useState(5);
  const [stage, setStage] = useState<"cta" | "form" | "sent">("cta");
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>>>({});
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const culture = CULTURES.find((c) => c.key === cultureKey)!;
  useEffect(() => {
    setDensity(culture.densityDefault);
    setBagSize(culture.bagDefault);
    setPlantsPerBag(culture.plantsPerBagDefault);
  }, [cultureKey]);
  const T = (key: string) => (english ? L[key].en : L[key].sr);
  const n = (value: number) => value.toLocaleString(english ? "en-US" : "sr-RS");
  const areaM2 = mode === "m2" ? parseFloat(areaRaw) || 0 : (parseFloat(tunnelsRaw) || 0) * TUNNEL_M2;
  const plants = Math.ceil(areaM2 * density);
  const bags = plants > 0 ? Math.ceil(plants / plantsPerBag) : 0;
  const liters = bags * bagSize;
  const set = (k: keyof typeof form) => (ev: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [k]: ev.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };
  const validate = () => {
    const e: Partial<Record<keyof typeof form, string>> = {};
    if (form.name.trim().length < 2) e.name = "Unesite ime i prezime.";
    if (!/^[\d][\d\s/\-]{5,}$/.test(form.phone.trim())) e.phone = "Unesite ispravan broj telefona (npr. 064 123 4567).";
    if (form.email.trim() && !/^[\w\-._%+]+@[\w\-._%]+\.[\w]{2,}$/.test(form.email.trim())) e.email = "Email adresa nije ispravna.";
    return e;
  };
  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    if (busy) return;
    setBusy(true);
    setFailed(false);
    try {
      await submitInquiry({ ...form, interest: "Kalkulator — sadnice i supstrata", message });
      setStage("sent");
      ((window as any).dataLayer ||= []).push({ event: "lead", cta_id: "cta-kalkulator-form", lead_interest: "Kalkulator" });
    } catch { setFailed(true); } finally { setBusy(false); }
  };
  const message = [
    `Poračun iz kalkulatora (insakma.com/kalkulator)`,
    `Kultura: ${english ? culture.labelEn : culture.labelSr}`,
    `Površina: ${n(areaM2)} m²${mode === "tunnels" ? ` (${parseFloat(tunnelsRaw) || 0} plastenika × 400 m²)` : ""}`,
    `Gustina sadnje: ${density} biljaka/m²`,
    `Potrebno sertifikovanih sadnica (Holandija): ${n(plants)} kom`,
    `Veličina vreća INSA REMMY: ${bagSize} L`,
    `Sadnica po vreći: ${plantsPerBag}`,
    `Potrebno vreća supstrata: ${n(bags)} kom`,
    `Ukupna litraža supstrata: ${n(liters)} L`,
    ``,
    `Kontakt: ${CONTACT.phone} / ${CONTACT.email}`,
  ].join("\n");
  return (
    <>
      <PageHero
        kicker={T("kicker")}
        title={T("title")}
        text={T("text")}
        img={IMG.kalkulatorHero}
        alt={english ? "INSA REMMY coco substrate bags, sizes 1.5 L to 80 L" : "Vreća INSA REMMY supstrata, veličine od 1.5 L do 80 L"}
        width={900}
        height={600}
        loading="eager"
        chips={[
          { icon: <Icons.shield className="w-4 h-4 text-moss-500" />, label: "RHP sertifikat" },
          { icon: <Icons.flask className="w-4 h-4 text-moss-500" />, label: "pH 5.5–6.5 · EC < 0.2 mS/cm" },
          { icon: <Icons.globe className="w-4 h-4 text-moss-500" />, label: "Holandsko poreklo sadnica" },
        ]}
      />
      <section className="bg-cream border-y border-pine-800/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
          <Reveal className="max-w-4xl">
            <Kicker>{T("kicker")}</Kicker>
            <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06]">{T("title")}</h2>
            <p className="mt-5 text-[15.5px] leading-relaxed text-ink/75 max-w-xl">{T("text")}</p>
          </Reveal>
          <div className="mt-12 grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-moss-500">{T("culture")}</p>
              {CULTURES.map((c) => {
                const active = cultureKey === c.key;
                return (
                  <button key={c.key} onClick={() => setCultureKey(c.key)} aria-pressed={active} className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl border transition-all duration-300 ${active ? "bg-rasp-600/10 border-rasp-500/60 shadow-[0_10px_30px_-15px_rgba(194,34,73,0.15)]" : "bg-white border-pine-800/15 hover:border-moss-500/50 hover:-translate-y-0.5"}`}>
                    <span className={`w-10 h-10 rounded-lg flex items-center justify-center font-display font-bold text-[18px] ${active ? "bg-rasp-600 text-cream" : "text-pine-900 bg-sage-100/30"}`}>{c.key === "malina" ? <Icons.berry className="w-5 h-5" /> : <Icons.leaf className="w-5 h-5" />}</span>
                    <div><span className={active ? "font-bold text-pine-900" : "text-ink/70 font-medium"}>{english ? c.labelEn : c.labelSr}</span>{c.key === "malina" && <span className="text-[11px] font-mono text-moss-500 block mt-0.5">Enrosadira® / Ofelia®</span>}</div>
                  </button>
                );
              })}
            </div>
            <div className="lg:col-span-8 space-y-6">
              <div className="border border-pine-800/15 rounded-xl p-1 sm:p-2 flex gap-1">
                <button onClick={() => setMode("m2")} className={`flex-1 py-3 rounded-lg text-[14px] font-medium transition-colors ${mode === "m2" ? "bg-rasp-600 text-cream" : "text-pine-900 hover:bg-pine-800/5"}`}>{T("modeM2")}</button>
                <button onClick={() => setMode("tunnels")} className={`flex-1 py-3 rounded-lg text-[14px] font-medium transition-colors ${mode === "tunnels" ? "bg-rasp-600 text-cream" : "text-pine-900 hover:bg-pine-800/5"}`}>{T("modeTunnels")}</button>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-moss-500">{mode === "m2" ? T("areaInput") : T("tunnelsInput")}</p>
              <div className="grid sm:grid-cols-2 gap-4">
                <input type="number" min="0" step={mode === "m2" ? 1 : 0.1} value={mode === "m2" ? areaRaw : tunnelsRaw} onChange={(e) => (mode === "m2" ? setAreaRaw(e.target.value) : setTunnelsRaw(e.target.value))} placeholder={mode === "m2" ? "npr. 1000" : "npr. 3"} className="field" />
                {mode === "m2" ? (
                  <div className="flex flex-wrap gap-2">{[500, 1000, 5000].map((v) => <button key={v} onClick={() => setAreaRaw(String(v))} className="px-4 py-2.5 text-[13px] border border-pine-800/20 rounded-lg bg-white text-pine-900 hover:border-moss-500/50 transition-colors">{n(v)} m²</button>)}</div>
                ) : (
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-moss-500">{T("tunnelInfo")}</p>
                )}
              </div>
              <div>
                <div className="flex items-baseline gap-2 mb-3"><p className="font-mono text-[11px] uppercase tracking-[0.16em] text-moss-500">{T("density")}</p><span className="text-[13px] font-mono text-ink/60">{culture.densityMin} – {culture.densityMax}</span></div>
                <input type="range" min={culture.densityMin} max={culture.densityMax} step={1} value={density} onChange={(e) => setDensity(parseInt(e.target.value, 10))} className="w-full h-1.5 bg-pine-800/10 rounded-lg appearance-none cursor-pointer accent-rasp-600" />
                <div className="mt-4 text-center"><span className="text-[clamp(2rem,5vw,3rem)] font-display font-black text-pine-950">{n(density)}</span><span className="font-mono text-[12px] text-pine-900"> biljaka / m²</span></div>
                <p className="mt-3 text-[12.5px] text-ink/60">{english ? "Default recommended planting density for this crop." : "Podrazumevana preporučena gustina sadnje za ovu kulturu."}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-moss-500 mb-3">{T("bag")}</p>
                <div className="grid sm:grid-cols-3 gap-3">{BAG_SIZES.map((size) => {
                  const active = bagSize === size;
                  return (<button key={size} onClick={() => setBagSize(size)} aria-pressed={active} className={`flex flex-col items-center gap-2 px-4 py-3 rounded-xl border transition-all duration-300 ${active ? "bg-rasp-600/10 border-rasp-500/60" : "bg-white border-pine-800/15 hover:border-moss-500/50"}`}><span className={`text-[clamp(1.5rem,3vw,2rem)] font-display font-bold ${active ? "text-rasp-600" : "text-pine-900"}`}>{size}</span><span className="text-[11px] font-mono text-moss-500">L</span></button>);
                })}</div>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-moss-500">{T("bagInfo")}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-moss-500 mb-3">{T("plantsPerBag")}</p>
                <select value={plantsPerBag} onChange={(e) => setPlantsPerBag(parseInt(e.target.value, 10))} className="field">{PLANTS_PER_BAG_OPTIONS.map((p) => <option key={p} value={p}>{p} {p === 1 ? (english ? "seedling" : "sadnica") : english ? "seedlings" : "sadnice"}</option>)}</select>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-4xl">
            <Kicker>{T("results")}</Kicker>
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
                <p className="mt-2 text-[11px] text-sage-400/70">× {bagSize} L = {n(liters)} L</p>
              </div>
              <div className="text-center border-l border-cream/10 sm:border-l-0 sm:border-t border-t-0">
                <div className="text-[clamp(2.5rem,6vw,4rem)] font-display font-black text-honey-300">{n(liters)}</div>
                <p className="mt-3 text-sage-200/90 text-[14px]">L</p>
                <p className="mt-1 text-[12px] text-sage-400">{T("liters")}</p>
                <p className="mt-2 text-[11px] text-sage-400/70">{n(bags)} × {bagSize} L</p>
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
              <p className="text-[14px] font-medium text-pine-900">{density} biljaka/m²</p>
            </div>
            <div className="bg-white border border-pine-800/12 rounded-xl p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-moss-500 mb-1">{english ? "Seedlings per bag" : "Sadnica po vreći"}</p>
              <p className="text-[14px] font-medium text-pine-900">{plantsPerBag} po vreći</p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-honey-400 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.14]" style={{ backgroundImage: "repeating-linear-gradient(65deg, transparent 0 26px, var(--color-pine-950) 26px 27px)" }} aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-14 flex flex-col lg:flex-row gap-6 justify-between items-center">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-pine-800">{T("subsidy")}</p>
            <h2 className="mt-3 font-display font-black text-pine-950 text-[clamp(1.6rem,3vw,2rem)] leading-snug">{english ? "Subsidies of 40–70%" : "Subvencije od 40% do 70%"}</h2>
            <p className="mt-4 text-[14.5px] leading-relaxed text-pine-900/85">{T("subsidyText")}</p>
          </div>
          <Link to="/subvencije" className="btn btn-pine px-6 py-3 text-[14px]">{english ? "Learn more about subsidies" : "Saznajte više o subvencijama"}</Link>
        </div>
      </section>
      <section id="kalkulator-upit" className="py-16 lg:py-20 border-y border-pine-800/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="font-display font-black text-pine-900 text-[clamp(2rem,4vw,2.8rem)] leading-[1.05]">{stage === "cta" ? T("cta") : english ? "Your calculation, ready to send" : "Vaš proračun, spreman za slanje"}</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink/75 max-w-lg">{stage === "cta" ? english ? "Send Sandra the calculated quantities of seedlings and INSA REMMY substrate and request an official offer for spring / autumn 2027." : "Pošaljite Sandri izračunate količine sadnica i INSA REMMY supstrata i zatražite zvaničnu ponudu za proleće / jesen 2027." : english ? "The form below is pre-filled with your calculation. Sandra will contact you at 064 8648 522 or sandra.capin@insakma.com." : "Ispod je forma popunjen podacima iz vašeg proračuna. Sandra ćete se javiti na 064 8648 522 ili sandra.capin@insakma.com."}</p>
            <div className="mt-8 space-y-3">
              <div className="flex items-start gap-3"><Icons.phone className="w-5 h-5 text-rasp-600 shrink-0 mt-0.5" /><div><p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-moss-500">{T("phoneBlock")}</p><a href={CONTACT.phoneHref} className="font-display font-bold text-pine-900">{CONTACT.phone}</a></div></div>
              <div className="flex items-start gap-3"><Icons.mail className="w-5 h-5 text-rasp-600 shrink-0 mt-0.5" /><div><p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-moss-500">{T("emailBlock")}</p><a href={`mailto:${CONTACT.email}`} className="font-display font-bold text-pine-900 break-all">{CONTACT.email}</a></div></div>
            </div>
          </div>
          <div className="bg-white border border-pine-800/15 p-6 sm:p-8 shadow-[0_36px_70px_-44px_rgba(12,26,18,0.5)]">
            {stage === "cta" ? (
              <button id="cta-kalkulator" onClick={() => setStage("form")} className="w-full btn btn-rasp px-7 py-4 text-base flex items-center justify-center gap-2 cursor-pointer">{T("cta")}<Icons.arrow className="w-4 h-4" /></button>
            ) : stage === "sent" ? (
              <div className="bg-white border border-moss-500/40 p-8 sm:p-10 text-center shadow-[0_30px_60px_-38px_rgba(12,26,18,0.4)]">
                <span className="mx-auto flex w-16 h-16 items-center justify-center bg-moss-500/15 text-moss-500"><Icons.check className="w-8 h-8" /></span>
                <h3 className="mt-6 font-display font-black text-pine-900 text-[26px] tracking-tight">{T("sent")}</h3>
                <button onClick={() => { setStage("cta"); setForm({ name: "", phone: "", email: "" }); setErrors({}); setFailed(false); }} className="btn btn-ghost px-5 py-3 mt-7 cursor-pointer">{T("newInquiry")}</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <input name="_honey" type="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <div className="mb-4"><label htmlFor="name" className="block text-[13.5px] font-semibold text-pine-900 mb-1.5">{T("name")} <span className="text-rasp-600">*</span></label><input id="name" type="text" value={form.name} onChange={set("name")} placeholder="npr. Marko Marković" className={`field ${errors.name ? "err" : ""}`} />{errors.name && <p className="mt-1.5 text-[12.5px] text-rasp-600 font-medium">{errors.name}</p>}</div>
                <div className="mb-4"><label htmlFor="phone" className="block text-[13.5px] font-semibold text-pine-900 mb-1.5">{T("phone")} <span className="text-rasp-600">*</span></label><input id="phone" type="tel" value={form.phone} onChange={set("phone")} placeholder="npr. 064 123 4567" className={`field ${errors.phone ? "err" : ""}`} />{errors.phone && <p className="mt-1.5 text-[12.5px] text-rasp-600 font-medium">{errors.phone}</p>}</div>
                <div className="mb-4"><label htmlFor="email" className="block text-[13.5px] font-semibold text-pine-900 mb-1.5">{T("email")}</label><input id="email" type="email" value={form.email} onChange={set("email")} placeholder="vasa.adresa@primer.rs" className={`field ${errors.email ? "err" : ""}`} />{errors.email && <p className="mt-1.5 text-[12.5px] text-rasp-600 font-medium">{errors.email}</p>}</div>
                <div className="mb-4"><label htmlFor="message" className="block text-[13.5px] font-semibold text-pine-900 mb-1.5">{T("messageLabel")}</label><textarea id="message" rows={4} readOnly value={message} className="field resize-y" /></div>
                <button disabled={busy} aria-busy={busy} type="submit" className="btn btn-rasp w-full px-6 py-4 text-base mt-6 cursor-pointer">{busy ? T("sending") : T("send")}<Icons.arrow className="btn-arrow w-4 h-4" /></button>
                {busy && <p role="status" className="mt-3 text-[13px] text-ink/60">{T("sending")}</p>}
                {failed && <p role="alert" className="mt-3 text-[13px] text-rasp-600 font-medium">{english ? "Sending failed. Please try again or call us." : "Slanje poruke nije potvrđeno. Pokušajte ponovo ili nam pozovite."}</p>}
              </form>
            )}
          </div>
        </div>
      </section>
      <section className="bg-paper border-y border-pine-800/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12"><p className="text-[13.5px] leading-relaxed text-ink/65">{T("qualityNote")}</p></div>
      </section>
      <section className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[13px] leading-relaxed text-ink/60">{english ? "More about INSA REMMY substrate:" : "Više o INSA REMMY supstratu:"}{" "}
            <Link to="/supstrat" className="font-semibold text-rasp-600 hover:underline transition-colors">{english ? "INSA REMMY coco substrate" : "INSA REMMY kokosov supstrat"}</Link>{" "}
            {english ? "and certified seedlings:" : "i sertifikovanim sadnicama:"}{" "}
            <Link to="/sadnice" className="font-semibold text-rasp-600 hover:underline transition-colors">{english ? "Certified raspberry seedlings" : "Sertifikovane sadnice maline"}</Link>{" "}
            {english ? "or contact us directly." : "ili nas kontaktirajte direktno."}</p>
        </div>
      </section>
    </>
  );
}
