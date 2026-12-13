/* ─────────────────────────────────────────────────────────────
   INSA REMMY — CTA forma za kulturu
   ───────────────────────────────────────────────────────────── */

import React from "react";
import { MauticInquiryForm } from "../MauticInquiryForm";
import { translate } from "../../i18n/language";
import { CTA, Icons, Kicker, Reveal } from "../../lib/ui";

interface CropCTAProps {
  slug: string;
  culture: any;
}

export function CropCTA({ slug, culture }: CropCTAProps) {
  return (
    <section className="bg-paper border-y border-pine-800/10 py-16 lg:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <Reveal>
          <Kicker className="justify-center">Zatražite ponudu</Kicker>
          <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.8rem,3.2vw,2.5rem)]">
            Spremni za {culture.nameAcc.toLowerCase()}?
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-ink/75">
            Unesite površinu, lokaciju i sistem gajenja — vratimo vam se sa konkretnom kalkulacijom pakovanja
            i preporukom mešovine za {culture.nameAcc.toLowerCase()}.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <CTA id={`cta-crop-${slug}-main`} href="#upit" variant="btn-pine" size="lg">
              Zatražite ponudu za {culture.nameAcc}
            </CTA>
            <a href="tel:+381648648522" className="btn btn-ghost px-6 py-4 text-base">
              <Icons.phone className="w-4.5 h-4.5 text-moss-500" />
              064 8648 522
            </a>
          </div>
          <p className="mt-6 text-[13.5px] text-ink/60">
            Kontakt: <strong>Sandra Ćapin</strong> — 064 8648 522 / sandra.capin@insakma.com
          </p>
        </Reveal>
        <div id="upit" className="mt-8 text-left scroll-mt-28">
          <MauticInquiryForm defaultInterest="Kokosov Supstrat"
            defaultMessage={translate("Kokosov supstrat za " + culture.nameAcc.toLowerCase())} />
        </div>
      </div>
    </section>
  );
}
