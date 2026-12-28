/* ─────────────────────────────────────────────────────────────
   INSA ACTIVE PLUS — Hero sekcija (Sekcija 2)
   ───────────────────────────────────────────────────────────── */

import React from "react";
import PageHero from "../PageHero";
import { CTA, Icons } from "../../lib/ui";
import { heroImages } from "../../assets/substrate";

export function HeroSection({children}: React.PropsWithChildren) {
  return (
    <PageHero
      kicker="Profesionalni kokosov supstrat"
      title={<>INSA ACTIVE PLUS — Kokosov supstrat za <em className="italic text-rasp-600">voće i povrće</em></>}
      text="INSA ACTIVE PLUS je dostupan u četiri formata i devet pakovanja. Za isprane i puferisane formate katalog navodi EC &lt; 0,2 mS/cm i pH 5,5–6,5."
      img={heroImages.supstrate}
      alt="Kokosov supstrat INSA ACTIVE PLUS"
      width={1200}
      height={800}
      loading="eager"
      note="Tehničke vrednosti prema deklaraciji konkretnog pakovanja"
      chips={[
        { icon: <Icons.leaf className="w-4 h-4 text-moss-500" />, label: "100% kokos, bez treseta" },
        { icon: <Icons.flask className="w-4 h-4 text-moss-500" />, label: "Isprane i puferisane izvedbe" },
        { icon: <Icons.sun className="w-4 h-4 text-moss-500" />, label: "Prilagođeno klimi Srbije" },
        { icon: <Icons.shield className="w-4 h-4 text-moss-500" />, label: "Dokumentacija prema pakovanju" },
      ]}
    >
      <div className="flex flex-wrap items-center gap-4">
        {children}
        <CTA id="cta-supstrat-hero" href="#upit" size="lg">
          Zatražite ponudu za vašu kulturu
        </CTA>
        <a href="tel:+381648648522" className="btn btn-ghost px-6 py-4 text-base">
          <Icons.phone className="w-4.5 h-4.5 text-moss-500" />
          064 8648 522
        </a>
      </div>
    </PageHero>
  );
}
