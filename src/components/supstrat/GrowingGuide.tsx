import React from "react";
import { text as t } from "../../data/quizData";

const materials = [
  [t("Kokosov treset", "Coir pith"), t("Sitne čestice upijaju vodu i zadržavaju je između dva zalivanja.", "Fine particles absorb water and retain it between irrigations.")],
  [t("Kokosov čips", "Coir chips"), t("Krupniji komadi ostavljaju više prostora za vazduh i olakšavaju oticanje viška vode.", "Coarse pieces leave larger air pockets and improve drainage.")],
  [t("Kokosova vlakna", "Coir fibre"), t("Duge niti daju strukturu mešavini. Pre upotrebe proverite da li su vlakna isprana i puferisana.", "Long strands give a blend structure. Check whether the fibre is washed and buffered before use.")],
];

function Texture({kind}: {kind: number}) {
  return <svg viewBox="0 0 260 96" aria-hidden="true" className="w-full border border-moss-500/40 bg-[#f3e8d9]">
    {Array.from({length: [640,64,110][kind]}, (_,i) => {
      const x = (i * 97 + i*i*7) % 269;
      const y = (i * 41 + i*i*3) % 101;
      const color = ["#512c1d","#98542d","#b97944","#69361e","#814729"][i%5];
      if (kind === 0) return <ellipse key={i} cx={x} cy={y} rx={2+i%3} ry={1+i%3} fill={color}/>;
      if (kind === 1) return <path key={i} transform={`translate(${x} ${y}) rotate(${i*73})`} d="M-12 -5 L-5 -10 L11 -7 L9 6 L-6 9 Z" fill={color} stroke="#e2b382"/>;
      return <path key={i} transform={`translate(${x} ${y}) rotate(${i*47})`} d="M-48 0 Q-22 -15 0 0 T48 0" stroke={color} strokeWidth={1+i%3*.4} fill="none"/>;
    })}
  </svg>;
}

export function GrowingGuide() {
  return <section id="struktura" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 py-12">
    <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.9rem)] font-black text-pine-950">{t("Struktura kokosovog supstrata", "Coconut coir structure")}</h2>
    <h3 className="mt-3 font-display font-bold text-xl text-pine-950">{t("Šta se nalazi u mešavini?", "What goes into a coir blend?")}</h3>
    <p className="mt-2 text-sm">{t("Ilustracije prikazuju razliku u strukturi. Veličina čestica zavisi od mešavine.", "Illustrations show texture differences. Particle sizes vary by blend.")}</p>
    <div className="grid md:grid-cols-3 gap-6 my-7">{materials.map(([name,copy],i)=><div key={name}>
      <Texture kind={i}/><h3 className="font-display font-bold text-xl mt-4">{name}</h3><p className="mt-2 leading-relaxed">{copy}</p>
    </div>)}</div>
    <div className="border-y border-pine-800/20 divide-y divide-pine-800/20">
      <details open className="py-5">
        <summary className="font-bold text-lg cursor-pointer">{t("Zašto se supstrat ispira i puferiše?", "Why wash and buffer coir?")}</summary>
        <p className="mt-3 max-w-3xl leading-relaxed">{t("Ispiranjem se uklanjaju lako rastvorljive soli. Puferisanjem se smanjuje naknadno oslobađanje soli vezanih za čestice kokosa. Zato nizak EC sam po sebi ne potvrđuje da je supstrat puferisan. Proverite obe stavke na deklaraciji.", "Washing removes readily soluble salts. Buffering limits the later release of salts held by coir particles. Low EC alone does not confirm buffering. Check both on the label.")}</p>
      </details>
    </div>
  </section>;
}
