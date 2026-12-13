import React, { useEffect } from "react";
import { CONTACT } from "../data";
import { Icons, Kicker, Reveal } from "../lib/ui";

export default function ThankYou() {
  useEffect(() => {
    let meta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "robots";
      document.head.appendChild(meta);
    }
    meta.content = "noindex, nofollow";
    return () => {
      // Optionally remove on unmount, but keep for prerendering
    };
  }, []);

  return (
    <section className="relative overflow-hidden min-h-[calc(100vh-76px)] flex items-center justify-center px-4 sm:px-6 py-14 lg:py-20">
        <div className="absolute inset-0 field-rows opacity-60" aria-hidden="true" />
        <div className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full opacity-50" style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--color-rasp-100) 75%, transparent) 0%, transparent 65%)" }} aria-hidden="true" />
        <div className="relative max-w-3xl mx-auto text-center">
          <Reveal>
            <span className="mx-auto flex w-20 h-20 items-center justify-center bg-moss-500/15 text-moss-500 rounded-full">
              <Icons.check className="w-10 h-10" />
            </span>
          </Reveal>
          <Reveal delay={100}>
            <Kicker>Potvrda</Kicker>
            <h1 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.08]">Hvala na upitu — vaš zahtev je uspešno primljen!</h1>
            <p className="mt-4 text-[16.5px] leading-relaxed text-ink/75 max-w-xl mx-auto">Naš stručni tim će vas kontaktirati u najkraćem roku kako bismo razmenili detalje o sadnicama, supstratu i subvencijama.</p>
          </Reveal>
          <Reveal delay={140} className="mt-12 pt-10 border-t border-black/10">
            <Kicker light>Confirmation</Kicker>
            <h2 className="mt-4 font-display font-black text-pine-900 tracking-tight text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.08]">Thank you for your inquiry — your request has been successfully received!</h2>
            <p className="mt-4 text-[16.5px] leading-relaxed text-ink/75 max-w-xl mx-auto">Our expert team will contact you shortly to discuss seedlings, substrate, and grant details.</p>
          </Reveal>
          <Reveal delay={180} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={CONTACT.phoneHref} className="group w-full sm:w-auto flex flex-col items-center justify-center gap-1 bg-rasp-600 text-cream font-semibold px-6 py-4 text-[15px] rounded-xl hover:bg-rasp-700 hover:-translate-y-0.5 transition-all duration-300 shadow-[0_10px_30px_-14px_rgba(180,50,80,0.5)]">
              <Icons.phone className="w-5 h-5 shrink-0" />
              <span className="text-[15px] leading-tight">Contact us (via phone)</span>
              <span className="text-[12px] opacity-80">064 8648 522</span>
            </a>
            <a href={`mailto:${CONTACT.email}`} className="group w-full sm:w-auto flex flex-col items-center justify-center gap-1 bg-pine-900 text-honey-300 font-semibold px-6 py-4 text-[15px] rounded-xl hover:bg-pine-950 hover:-translate-y-0.5 transition-all duration-300 shadow-[0_10px_30px_-14px_rgba(12,26,18,0.5)]">
              <Icons.mail className="w-5 h-5 shrink-0" />
              <span className="text-[15px] leading-tight">Contact us (via email)</span>
              <span className="text-[12px] opacity-80">sandra.capin@insakma.com</span>
            </a>
          </Reveal>
          <Reveal delay={220} className="mt-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-moss-500 mb-4">Pratite nas na društvenim mrežama</p>
            <div className="flex items-center justify-center gap-4">
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2.5 px-4 py-2.5 bg-white border border-pine-800/12 rounded-xl hover:border-rasp-500/50 hover:-translate-y-0.5 transition-all duration-300" aria-label="YouTube">
                <span className="w-5 h-5 shrink-0 bg-red-600 text-cream flex items-center justify-center rounded-lg">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 ml-0.5" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
                </span>
                <span className="font-semibold text-[14px] text-pine-900 group-hover:text-rasp-600 transition-colors">YouTube</span>
              </a>
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2.5 px-4 py-2.5 bg-white border border-pine-800/12 rounded-xl hover:border-rasp-500/50 hover:-translate-y-0.5 transition-all duration-300" aria-label="Instagram">
                <span className="w-5 h-5 shrink-0 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 text-cream flex items-center justify-center rounded-lg">
                  <Icons.insta className="w-3.5 h-3.5" />
                </span>
                <span className="font-semibold text-[14px] text-pine-900 group-hover:text-rasp-600 transition-colors">Instagram</span>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2.5 px-4 py-2.5 bg-white border border-pine-800/12 rounded-xl hover:border-rasp-500/50 hover:-translate-y-0.5 transition-all duration-300" aria-label="Facebook">
                <span className="w-5 h-5 shrink-0 bg-blue-600 text-cream flex items-center justify-center rounded-lg">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                </span>
                <span className="font-semibold text-[14px] text-pine-900 group-hover:text-rasp-600 transition-colors">Facebook</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
  );
}