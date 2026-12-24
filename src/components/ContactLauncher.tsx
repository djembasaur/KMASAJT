import React, { useEffect, useRef, useState } from "react";
import { Bot, MessageCircle, X, ArrowUpRight } from "lucide-react";
import { english } from "../i18n/language";
import type { Route } from "../lib/router";

type ChatApi = {
  showWidget?: () => void;
  maximize?: () => void;
  hideWidget?: () => void;
};
declare global {
  interface Window { Tawk_API?: ChatApi; __KMA_CHAT_READY?: boolean; }
}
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

export default function ContactLauncher({ route }: {route: Route}) {
  const [open,setOpen] = useState(false);
  const [chatOpen,setChatOpen] = useState(false);
  const [loading,setLoading] = useState(false);
  const [failed,setFailed] = useState(false);
  const [teaser,setTeaser] = useState(false);
  const teaserSeen = useRef(false);
  const teaserDelay = useRef<number>();
  const teaserHide = useRef<number>();
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const firstOption = useRef<HTMLButtonElement>(null);
  const pending = useRef(false);
  const timeout = useRef<number>();
  const restoreFocus = useRef(false);
  const dismissTeaser = () => {
    teaserSeen.current = true;
    window.clearTimeout(teaserDelay.current);
    window.clearTimeout(teaserHide.current);
    setTeaser(false);
    try { sessionStorage.setItem("kma-contact-teaser-seen","1"); } catch { /* Optional storage */ }
  };
  useEffect(()=>{
    try { teaserSeen.current = sessionStorage.getItem("kma-contact-teaser-seen")==="1"; } catch { /* Optional storage */ }
    if(!teaserSeen.current)teaserDelay.current=window.setTimeout(()=>{
      if(teaserSeen.current)return;
      teaserSeen.current=true;
      try { sessionStorage.setItem("kma-contact-teaser-seen","1"); } catch { /* Optional storage */ }
      setTeaser(true);
      teaserHide.current=window.setTimeout(()=>setTeaser(false),10000);
    },12000);
    return ()=>{window.clearTimeout(teaserDelay.current);window.clearTimeout(teaserHide.current);};
  },[]);
  const clearPending = () => {
    pending.current = false;
    window.clearTimeout(timeout.current);
    setLoading(false);
  };
  const openChat = () => {
    const api=window.Tawk_API;
    if(!window.__KMA_CHAT_READY || typeof api?.showWidget!=="function" || typeof api.maximize!=="function") return false;
    try {
      api.showWidget();
      api.maximize();
      clearPending();
      setFailed(false);
      setOpen(false);
      setChatOpen(true);
      restoreFocus.current = true;
      return true;
    } catch {
      return false;
    }
  };
  const chooseAI = () => {
    if(openChat()) return;
    pending.current=true;
    setLoading(true);
    setFailed(false);
    window.clearTimeout(timeout.current);
    timeout.current=window.setTimeout(()=>{
      clearPending();
      setFailed(true);
    },10000);
  };

  useEffect(()=>{
    const ready=()=>{if(pending.current)openChat();};
    const opened=()=>{dismissTeaser();clearPending();setChatOpen(true);setOpen(false);};
    const closed=()=>{
      // onLoad hides the original minimized circle, so only restore focus
      // for a chat opened through this launcher, never for passive callbacks.
      if(pending.current)return;
      setChatOpen(false);
      if(restoreFocus.current){
        restoreFocus.current=false;
        window.requestAnimationFrame(()=>trigger.current?.focus());
      }
    };
    window.addEventListener("kma-chat-ready",ready);
    window.addEventListener("kma-chat-opened",opened);
    window.addEventListener("kma-chat-closed",closed);
    return ()=>{
      window.removeEventListener("kma-chat-ready",ready);
      window.removeEventListener("kma-chat-opened",opened);
      window.removeEventListener("kma-chat-closed",closed);
      window.clearTimeout(timeout.current);
    };
  },[]);

  useEffect(()=>{
    if(!open)return;
    firstOption.current?.focus();
    const close=()=>{setOpen(false);clearPending();setFailed(false);};
    const outside=(event:PointerEvent)=>{
      if(!container.current?.contains(event.target as Node))close();
    };
    const keyboard=(event:KeyboardEvent)=>{
      if(event.key==="Escape"){event.preventDefault();close();trigger.current?.focus();}
    };
    document.addEventListener("pointerdown",outside);
    document.addEventListener("keydown",keyboard);
    return ()=>{
      document.removeEventListener("pointerdown",outside);
      document.removeEventListener("keydown",keyboard);
    };
  },[open]);
  useEffect(()=>{setOpen(false);clearPending();setFailed(false);},[route]);

  if(chatOpen)return null;
  return <div ref={container} id="shared-contact-launcher" className="fixed right-3.5 z-[45] xl:right-5 bottom-[calc(78px+env(safe-area-inset-bottom))] xl:bottom-5">
    {teaser && !open && <div id="contact-teaser" className="absolute right-[70px] bottom-1 flex items-center gap-1 w-max max-w-[calc(100vw-100px)] rounded-xl border border-pine-800/15 bg-white py-1 pl-3 pr-1 text-pine-900 shadow-lg">
      <button type="button" onClick={()=>{dismissTeaser();setOpen(true);}} className="text-sm font-semibold text-left leading-snug py-2 px-1 focus-visible:outline-2 focus-visible:outline-pine-900">{t("Kako možemo da vam pomognemo?","How can we help you?")}</button>
      <button type="button" aria-label={t("Sakrijte poruku","Dismiss message")} onClick={dismissTeaser} className="flex shrink-0 h-9 w-9 items-center justify-center rounded-lg hover:bg-sage-100 focus-visible:outline-2 focus-visible:outline-pine-900"><X aria-hidden="true" className="h-4 w-4"/></button>
    </div>}
    {open && <section id="contact-options" aria-label={t("Opcije za kontakt","Contact options")} className="absolute bottom-[76px] right-0 w-[min(340px,calc(100vw-28px))] overflow-hidden rounded-2xl border border-pine-800/15 bg-white shadow-[0_16px_50px_-12px_rgba(12,26,18,0.4)]">
      <header className="bg-pine-900 px-5 py-4 text-cream">
        <p className="font-mono text-[10px] tracking-[0.17em] text-sage-200">INSA KMA FIELDS</p>
        <h2 className="mt-1 font-display text-xl font-bold">{t("Kako možemo da pomognemo?","How can we help?")}</h2>
      </header>
      <div className="p-3 grid gap-2">
        <button ref={firstOption} type="button" onClick={chooseAI} disabled={loading} className="flex w-full items-center gap-3 p-3 rounded-xl border border-pine-800/15 text-left text-pine-900 hover:bg-sage-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine-900 disabled:opacity-70">
          <span className="shrink-0 flex h-11 w-11 items-center justify-center rounded-full bg-pine-900 text-white"><Bot aria-hidden="true" className="h-6 w-6"/></span>
          <span className="min-w-0 flex-1"><strong className="block text-[15px]">{t("INSA KMA asistent","INSA KMA Assistant")}</strong><span className="block mt-0.5 text-xs leading-relaxed text-ink/75">{loading?t("Učitavanje razgovora…","Opening chat…"):t("Brzi AI odgovori i informacije","Quick AI answers and information")}</span></span>
          <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0"/>
        </button>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={()=>{
          window.gtag?.("event","whatsapp_click",{send_to:"G-VQRLBNZXLL",link_url:"https://wa.me/381648763499",page_path:window.location.pathname,language:english?"en":"sr",contact_channel:"whatsapp"});
          setOpen(false);
          clearPending();
          setFailed(false);
        }} className="flex items-center gap-3 rounded-xl p-3 border border-[#128C7E]/25 text-left text-pine-900 hover:bg-[#E8F7EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine-900">
          <span className="shrink-0 flex h-11 w-11 items-center justify-center rounded-full bg-[#128C7E] text-white"><WhatsAppIcon/></span>
          <span className="min-w-0 flex-1"><strong className="block text-[15px]">WhatsApp Business</strong><span className="block mt-0.5 text-xs leading-relaxed text-ink/75">{t("Pišite direktno našem timu","Message our team directly")}</span></span>
          <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0"/>
        </a>
        {failed && <p role="status" className="px-3 py-2 text-sm leading-relaxed text-ink/80 bg-paper rounded-lg">{t("Razgovor trenutno nije dostupan. Pokušajte ponovo ili nam pišite preko WhatsApp-a.","Chat is currently unavailable. Try again or message us on WhatsApp.")}</p>}
      </div>
    </section>}
    <button ref={trigger} id="shared-contact-toggle" type="button" aria-label={open?t("Zatvorite opcije za kontakt","Close contact options"):t("Kontaktirajte nas","Contact us")} aria-expanded={open} aria-controls={open?"contact-options":undefined} onClick={()=>{dismissTeaser();setOpen(!open);if(open){clearPending();setFailed(false);}}} className="flex items-center justify-center w-15 h-15 rounded-full bg-pine-900 text-white shadow-[0_8px_26px_-6px_rgba(12,26,18,.55)] hover:bg-pine-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine-900 transition-colors">
      {open?<X aria-hidden="true" className="h-7 w-7"/>:<MessageCircle aria-hidden="true" className="h-7 w-7"/>}
    </button>
  </div>;
}
