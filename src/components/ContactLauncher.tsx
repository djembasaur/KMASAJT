import React from "react";
import { english } from "../i18n/language";

const t = (sr: string, en: string) => english ? en : sr;
const whatsapp = "https://wa.me/381648763499?text=" + encodeURIComponent(t(
  "Poštovani, interesuju me proizvodi i usluge INSA KMA FIELDS. Možete li mi pružiti više informacija?",
  "Hello, I am interested in INSA KMA FIELDS products and services. Could you please provide more information?"
));

function WhatsAppIcon() {
  return <svg aria-hidden="true" viewBox="0 0 32 32" fill="currentColor" className="h-6 w-6">
    <path d="M16.03 3.2a12.72 12.72 0 0 0-11.03 19.1L3.2 28.8l6.65-1.74A12.72 12.72 0 1 0 16.03 3.2Zm0 23.23a10.44 10.44 0 0 1-5.33-1.46l-.38-.23-3.95 1.04 1.06-3.85-.25-.4a10.47 10.47 0 1 1 8.85 4.9Zm5.75-7.83c-.31-.16-1.85-.92-2.14-1.03-.29-.1-.5-.16-.7.16-.21.31-.81 1.02-.99 1.23-.19.2-.37.23-.68.08-.31-.16-1.32-.49-2.52-1.56-.93-.83-1.56-1.85-1.75-2.16-.18-.31-.02-.48.14-.64.14-.14.31-.37.47-.55.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.55-.08-.15-.7-1.69-.96-2.32-.25-.61-.51-.53-.7-.54a13.9 13.9 0 0 0-.59-.01c-.21 0-.55.08-.84.39-.29.31-1.1 1.08-1.1 2.63s1.13 3.05 1.29 3.26c.15.21 2.22 3.39 5.38 4.75.75.32 1.34.51 1.8.65.76.24 1.45.21 2 .13.61-.09 1.85-.76 2.11-1.5.26-.73.26-1.36.18-1.5-.08-.13-.29-.21-.6-.37Z"/>
  </svg>;
}

export default function ContactLauncher() {
  const label = t("Pišite nam preko WhatsApp Business-a", "Message us on WhatsApp Business");
  return <div id="shared-contact-launcher" className="fixed right-3.5 z-[45] xl:right-5 bottom-[calc(78px+env(safe-area-inset-bottom))] xl:bottom-5">
    <a id="shared-contact-toggle" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}
      onClick={()=>{
        window.gtag?.("event","whatsapp_click",{send_to:"G-VQRLBNZXLL",link_url:"https://wa.me/381648763499",page_path:window.location.pathname,language:english?"en":"sr",contact_channel:"whatsapp"});
      }} className="flex items-center justify-center w-15 h-15 rounded-full bg-[#128C7E] text-white shadow-[0_8px_26px_-6px_rgba(12,26,18,.55)] hover:bg-[#075E54] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine-900 transition-colors">
      <WhatsAppIcon />
    </a>
  </div>;
}
