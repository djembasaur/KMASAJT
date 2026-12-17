import React, { useState } from "react";
import { text as t } from "../../data/quizData";
import block from "../../assets/substrate/plastenik/blok.webp";
import bag from "../../assets/substrate/plastenik/vreca.webp";
import cube from "../../assets/substrate/plastenik/kocka.webp";

const materials = [
  [t("Kokosov treset", "Coir pith"), t("Sitne čestice upijaju vodu i zadržavaju je između dva zalivanja.", "Fine particles absorb water and retain it between irrigations.")],
  [t("Kokosov čips", "Coir chips"), t("Krupniji komadi ostavljaju više prostora za vazduh i olakšavaju oticanje viška vode.", "Coarse pieces leave larger air pockets and improve drainage.")],
  [t("Kokosova vlakna", "Coir fibre"), t("Duge niti daju strukturu mešavini. Pre upotrebe proverite da li su vlakna isprana i puferisana.", "Long strands give a blend structure. Check whether the fibre is washed and buffered before use.")],
];

function Texture({kind}: {kind: number}) {
  return <svg viewBox="0 0 260 96" aria-hidden="true" className="w-full rounded-lg bg-[#f3e8d9]">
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

const steps = [
  [t("Vreća", "Bag"), t("Položite horizontalnu vreću na oslonac ili postavite otvorenu vreću uspravno. Proverite položaj kapaljki i otvora za odvod vode.", "Lay a horizontal bag on its support or stand an open-top bag upright. Check dripper positions and drainage openings."), t("Ako je supstrat presovan, postepeno ga navlažite prema uputstvu za vreću. Proverite vlažnost i na krajevima vreće.", "If the coir is compressed, hydrate it gradually as directed on the bag. Check moisture at both ends.")],
  [t("Blok", "Block"), t("Stavite blok u čistu posudu koja može da primi punu zapreminu posle natapanja. Blok treseta od 5 kg daje približno 75–80 L supstrata.", "Use a clean container large enough for the expanded volume. A 5 kg pith block yields about 75–80 L of coir."), t("Dodajte vodu u nekoliko navrata prema deklaraciji. Kada blok nabubri, rastresite ga i proverite da li je sredina ravnomerno vlažna.", "Add water in stages following the label. Once expanded, loosen the block and check for even moisture in the centre.")],
  [t("Kocka za rasad", "Starter cube"), t("Postavite kocku u čistu tacnu sa otvorom za sadnju okrenutim nagore.", "Place the cube in a clean tray with the planting hole facing up."), t("Ravnomerno navlažite kocku prema uputstvu i sačekajte da se proširi. Proverite da li je otvor odgovarajuće dubine za seme ili reznicu.", "Moisten evenly as directed and allow the cube to expand. Check that the hole is the right depth for the seed or cutting.")],
];

export function GrowingGuide() {
  const [index,setIndex] = useState(0);
  return <section id="priprema" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 py-12">
    <h2 className="font-display text-3xl font-black text-pine-950">{t("Šta se nalazi u mešavini?", "What goes into a coir blend?")}</h2>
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
    <div className="mt-10 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h2 className="font-display font-black text-3xl text-pine-950">{t("Priprema pre sadnje", "Before planting")}</h2>
        <div className="flex flex-wrap gap-2 my-5">{steps.map(([label],i)=><button type="button" key={label} onClick={()=>setIndex(i)} aria-pressed={i===index} className={"rounded-full font-bold px-4 py-2 border border-pine-800/15 "+(index===i?"bg-pine-900 text-white":"bg-white")}>{label}</button>)}</div>
        <ol className="list-decimal pl-5 space-y-3 leading-relaxed" aria-live="polite">
          <li>{steps[index][1]}</li><li>{steps[index][2]}</li>
          <li>{t("Pustite da višak vode iscuri. Pre sadnje proverite da li ima suvih delova ili mesta na kojima se voda zadržava.", "Let excess water drain. Before planting, check for dry spots and standing water.")}</li>
        </ol>
      </div>
      <figure><img className="w-full aspect-[4/3] rounded-xl object-cover" src={[bag,block,cube][index]} alt={steps[index][0]} loading="lazy"/>
        <figcaption className="mt-2 text-sm text-ink/75">{t("Fotografija iz prakse", "Field photo")} · {steps[index][0]}</figcaption>
      </figure>
    </div>
  </section>;
}
