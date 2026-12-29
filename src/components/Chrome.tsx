import { VARIETIES } from "../data/varieties";
import { SUBSTRATE_CATEGORIES } from "../data/substrateCategories";
import { english } from "../i18n/language";
import React, { useEffect, useState } from "react";
import { CONTACT, NAV, TICKER, type NavItem, type NavDropdownItem, type NavLinkItem } from "../data";
import { Link, type Route } from "../lib/router";
import { CTA, Icons, Logo } from "../lib/ui";

function isDropdownItem(item: NavItem): item is NavDropdownItem {
  return "isDropdown" in item;
}

function isLinkItem(item: NavItem): item is NavLinkItem {
  return "to" in item;
}

/* ── Traka sa ključnim porukama (marquee) ────────────────── */
function TickerBar() {
  const items = TICKER;
  return (
    <div className="bg-pine-950 text-sage-200 overflow-hidden marquee-paused">
      <div className="marquee-track py-2">
        {items.map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-3 pr-3 font-mono text-[11px] uppercase tracking-[0.14em] whitespace-nowrap"
          >
            <span className="text-rasp-400">●</span>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Dropdown Nav Item (Desktop) ─────────────────────────── */
type HeaderDropdown=NavDropdownItem & {readonly catalog?:Route};
type HeaderNavItem=NavLinkItem|HeaderDropdown;
function DropdownNavItem({item,route}: {item:HeaderDropdown; route:Route}){
 const [open,setOpen]=useState(false);
 const wrapperRef=React.useRef<HTMLDivElement>(null);
 const trigger=React.useRef<HTMLButtonElement>(null);
 // Static IDs must match the pre-rendered markup after client hydration.
 const panelId="desktop-nav-"+(item.catalog?item.catalog.slice(1):"company");
 useEffect(()=>{setOpen(false)},[route]);
 useEffect(()=>{
  if(!open)return;
  const outside=(e:PointerEvent)=>{if(!wrapperRef.current?.contains(e.target as Node))setOpen(false)};
  document.addEventListener("pointerdown",outside);return()=>document.removeEventListener("pointerdown",outside);
 },[open]);
 const isActive=item.catalog===route||item.children.some(c=>c.to===route);
 return <div ref={wrapperRef} className="relative" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}} onKeyDown={e=>{if(e.key==="Escape"&&open){e.stopPropagation();setOpen(false);trigger.current?.focus()}}}>
  <div className="flex items-center">
  {item.catalog&&<Link to={item.catalog} onClick={()=>setOpen(false)} className={`relative whitespace-nowrap pl-2.5 pr-0.5 py-2 text-[14px] font-medium transition-colors duration-200 ${isActive?"text-rasp-600":"text-pine-900 hover:text-rasp-600"} after:absolute after:left-2.5 after:right-0 after:-bottom-0.5 after:h-[2px] ${isActive?"after:bg-rasp-500":""}`} aria-current={route===item.catalog?"page":undefined}>{item.label}</Link>}
  <button type="button" ref={trigger}
   className={`relative whitespace-nowrap ${item.catalog?"px-1 py-2.5":"px-2.5 py-2"} text-[14px] font-medium transition-colors duration-200 flex items-center gap-1.5 ${isActive?"text-rasp-600":"text-pine-900 hover:text-rasp-600"} after:absolute after:left-2.5 after:right-2.5 after:-bottom-0.5 after:h-[2px] after:origin-left after:transition-transform after:duration-300 ${isActive?"after:bg-rasp-500 after:scale-x-100":"after:bg-rasp-500/60 after:scale-x-0 hover:after:scale-x-100"}`}
   aria-label={item.catalog?(english?"Open products for ":"Otvori proizvode: ")+item.label:undefined} aria-expanded={open} aria-controls={panelId} onClick={()=>setOpen(v=>!v)}>
    {!item.catalog&&item.label}<Icons.chevron aria-hidden="true" className={`w-4 h-4 text-pine-900 transition-transform duration-200 ${open?"rotate-180":""}`}/>
  </button></div>
  {open&&<div id={panelId} className="absolute left-0 top-full mt-1.5 min-w-[220px] bg-cream border border-pine-800/15 rounded-xl shadow-[0_20px_40px_-20px_rgba(12,26,18,0.4)] py-2 z-50 animate-fade-page">
   {item.children.map(child=><Link key={child.to} to={child.to} onClick={()=>{setOpen(false);trigger.current?.focus()}} aria-current={route===child.to?"page":undefined} className={`block px-4 py-2.5 text-[14px] font-medium transition-colors duration-200 ${route===child.to?"bg-rasp-500/10 text-rasp-600":"text-pine-900 hover:bg-sage-100 hover:text-rasp-600"}`}>{child.label}</Link>)}
  </div>}
 </div>;
}

const HEADER_NAV:readonly HeaderNavItem[]=NAV.map(n=>{
 if("to" in n&&n.to==="/supstrat")return {label:english?"Substrate":"Supstrat",isDropdown:true,catalog:"/supstrat",children:SUBSTRATE_CATEGORIES.map(c=>({to:c.route,label:c.name}))};
 if("to" in n&&n.to==="/sadnice")return {label:english?"Plants":"Sadnice",isDropdown:true,catalog:"/sadnice",children:VARIETIES.map(v=>({to:v.route,label:v.name}))};
 return n;
});

/* ── Header ──────────────────────────────────────────────── */
export function Header({ route }: { route: Route }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileExpanded,setMobileExpanded]=useState<string|null>(null);
  const mobileTrigger=React.useRef<HTMLButtonElement>(null);
  const mobilePanel=React.useRef<HTMLDivElement>(null);
  useEffect(()=>{if(!open){setMobileExpanded(null);return;}const close=mobilePanel.current?.querySelector("button");close?.focus();},[open]);
  useEffect(()=>{
    if(!open)return;
    const key=(e:KeyboardEvent)=>{
      if(e.key==="Escape"){e.preventDefault();if(mobileExpanded){const group=[...mobilePanel.current?.querySelectorAll<HTMLButtonElement>("nav button")??[]].find(b=>b.dataset.navLabel===mobileExpanded);setMobileExpanded(null);group?.focus()}else{setOpen(false);mobileTrigger.current?.focus()}}
      if(e.key==="Tab"){const focusable=[...mobilePanel.current?.querySelectorAll<HTMLElement>("button,a[href]")??[]].filter(el=>el.getClientRects().length&&!el.hasAttribute("disabled"));const first=focusable[0],last=focusable[focusable.length-1];if(first&&last){if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}}
    };document.addEventListener("keydown",key);return()=>document.removeEventListener("keydown",key)
  },[open,mobileExpanded]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => setOpen(false), [route]);

  return (
    <>
      <TickerBar />
      <header
        className={`sticky top-0 z-40 bg-cream/95 backdrop-blur-sm border-b border-pine-800/10 transition-shadow duration-300 ${
          scrolled ? "shadow-[0_10px_30px_-18px_rgba(12,26,18,0.45)]" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 lg:h-[76px] flex items-center justify-between gap-4">
          <Link to="/" aria-label="INSA KMA Fields — početna" className="shrink-0">
            <Logo />
          </Link>

          <a hrefLang={english ? "sr" : "en"} lang={english ? "sr" : "en"}
            aria-label={english ? "Switch to Serbian" : "Pređite na engleski"}
            href={(english ? location.pathname.replace(/^\/en/, "") || "/" : "/en" + location.pathname) + location.search + location.hash}
            className="shrink-0 px-2 py-2 font-semibold text-pine-900 underline">{english ? "SR" : "EN"}</a>
          <nav className="hidden xl:flex items-center gap-0.5" aria-label="Glavna navigacija">
            {HEADER_NAV.map((n: HeaderNavItem) => {
              if (isDropdownItem(n)) {
                return <DropdownNavItem key={n.label} item={n} route={route} />;
              }
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`relative whitespace-nowrap px-2.5 py-2 text-[14px] font-medium transition-colors duration-200 ${
                    (route === n.to || (n.to === "/sadnice" && route.startsWith("/sadnice/")) || (n.to === "/supstrat" && route.startsWith("/supstrat/")))
                      ? "text-rasp-600"
                      : "text-pine-900 hover:text-rasp-600"
                  } after:absolute after:left-2.5 after:right-2.5 after:-bottom-0.5 after:h-[2px] after:origin-left after:transition-transform after:duration-300 ${
                    (route === n.to || (n.to === "/sadnice" && route.startsWith("/sadnice/")) || (n.to === "/supstrat" && route.startsWith("/supstrat/"))) ? "after:bg-rasp-500 after:scale-x-100" : "after:bg-rasp-500/60 after:scale-x-0 hover:after:scale-x-100"
                  }`}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden xl:flex items-center gap-3">
            <a
              href={CONTACT.phoneHref}
              className="flex items-center gap-2 whitespace-nowrap font-mono text-sm font-medium text-pine-900 hover:text-rasp-600 transition-colors"
            >
              <Icons.phone className="w-4 h-4 text-moss-500 shrink-0" />
              {CONTACT.phone}
            </a>
            <CTA id="cta-header" href="/kontakt" size="md">
              Zatražite ponudu
            </CTA>
          </div>

          <button
            ref={mobileTrigger} className="xl:hidden btn btn-ghost px-3 py-2.5"
            onClick={() => setOpen(!open)}
            aria-label={open ? (english?"Close menu":"Zatvori meni") : (english?"Open menu":"Otvori meni")}
            aria-expanded={open}
          >
            {open ? <Icons.close className="w-6 h-6" /> : <Icons.menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobilni meni — preko celog ekrana */}
      <div
        className={`fixed inset-0 z-50 xl:hidden transition-all duration-400 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!open}
        ref={mobilePanel} style={{visibility:open?"visible":"hidden"}}
      >
        <div className="absolute inset-0 bg-pine-950 dark-rows" />
        <div className="relative h-full flex flex-col px-6 pt-5 pb-8 overflow-y-auto">
          <div className="flex items-center justify-between">
            <Logo light />
            <button
              className="btn btn-ghostlight px-3 py-2.5"
              onClick={() => setOpen(false)}
              aria-label={english?"Close menu":"Zatvori meni"}
            >
              <Icons.close className="w-6 h-6" />
            </button>
          </div>

          <nav className="mt-10 flex flex-col gap-1" aria-label="Mobilna navigacija">
            {HEADER_NAV.map((n: HeaderNavItem, idx) => {
              const baseDelay = 120 + idx * 55;
              if (isDropdownItem(n)) {
                const expanded=mobileExpanded===n.label;
                const panelId="mobile-nav-"+idx;
                const catalog="catalog" in n?n.catalog:undefined;
                const active=catalog===route||n.children.some(c=>c.to===route);
                return <div key={n.label}>
                  <div className="flex items-center justify-between border-b border-cream/10">
                    {catalog&&<Link to={catalog} onClick={()=>{setOpen(false);mobileTrigger.current?.focus()}} aria-current={route===catalog?"page":undefined} className={`flex-1 py-4 font-display text-[26px] font-bold tracking-tight ${active?"text-honey-300":"text-cream"}`}>{n.label}</Link>}
                    <button type="button" data-nav-label={n.label} className={`group flex items-center justify-between py-4 ${catalog?"px-4":"w-full"}`} aria-label={catalog?(english?"Open products for ":"Otvori proizvode: ")+n.label:undefined} aria-expanded={expanded} aria-controls={panelId} onClick={()=>setMobileExpanded(expanded?null:n.label)}>
                      {!catalog&&<span className={`font-display text-[26px] font-bold tracking-tight ${active?"text-honey-300":"text-cream"}`}>{n.label}</span>}
                      <Icons.chevron aria-hidden="true" className={`w-5 h-5 text-rasp-400 transition-transform ${expanded?"rotate-180":""}`}/>
                    </button>
                  </div>
                  {expanded&&<div id={panelId} className="flex flex-col">
                    {n.children.map(child=><Link key={child.to} to={child.to} onClick={()=>setOpen(false)} className="ml-6 border-l-2 border-cream/10 pl-4 py-3" aria-current={route===child.to?"page":undefined}><span className={`font-medium text-[17px] tracking-tight ${route===child.to?"text-honey-300":"text-sage-300 hover:text-honey-300"}`}>{child.label}</span></Link>)}
                  </div>}
                </div>;
              }
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className={`group flex items-center justify-between border-b border-cream/10 py-4 transition-transform duration-500 ${
                    open ? "translate-x-0" : "translate-x-6"
                  }`}
                  style={{ transitionDelay: `${baseDelay}ms` }}
                >
                  <span
                    className={`font-display text-[26px] font-bold tracking-tight ${
                      (route === n.to || (n.to === "/sadnice" && route.startsWith("/sadnice/")) || (n.to === "/supstrat" && route.startsWith("/supstrat/"))) ? "text-honey-300" : "text-cream group-hover:text-honey-300"
                    }`}
                  >
                    {n.label}
                  </span>
                  <Icons.arrow className="w-5 h-5 text-rasp-400 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto pt-8 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sage-300">
              Direktno do ponude
            </p>
            <a
              href={CONTACT.phoneHref}
              className="flex items-center gap-3 text-cream font-display text-2xl font-bold"
            >
              <Icons.phone className="w-5 h-5 text-honey-300" />
              {CONTACT.phone}
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="flex items-center gap-3 text-sage-200 text-sm break-all"
            >
              <Icons.mail className="w-5 h-5 text-honey-300 shrink-0" />
              {CONTACT.email}
            </a>
            <CTA
              id="cta-mobile-menu"
              href="/kontakt"
              onClick={() => setOpen(false)}
              className="w-full"
            >
              Zatražite ponudu
            </CTA>
          </div>
        </div>
      </div>
    </>
  );
}

/* ── Footer ──────────────────────────────────────────────── */
function FooterNewsletter() {
  const host = React.useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const container = host.current;
    if (!container || (window as any).__KMA_PRERENDER__) return;
    let active = true;
    let loaded = false;
    let observer: IntersectionObserver | undefined;
    const load = () => {
      if (loaded || !active) return;
      loaded = true;
      observer?.disconnect();
      const script = document.createElement("script");
      script.type = "text/javascript";
      script.src = "https://app.insakma.rs/form/generate.js?id=3";
      script.async = true;
      script.onload = () => {
        if (!active) return;
        const form = container.querySelector<HTMLFormElement>("#mauticform_newsletter");
        const email = container.querySelector<HTMLInputElement>("#mauticform_input_newsletter_email");
        const label = container.querySelector<HTMLElement>("#mauticform_label_newsletter_email");
        const help = container.querySelector<HTMLElement>(".mauticform-helpmessage");
        const submit = container.querySelector<HTMLButtonElement>("#mauticform_input_newsletter_submit");
        if (!form || !email || !submit) {
          setStatus("error");
          return;
        }
        email.required = true;
        email.autocomplete = "email";
        email.placeholder = english ? "Your email address" : "Vaša e-pošta";
        if (label) label.textContent = english ? "Email address" : "E-pošta";
        if (help) help.textContent = english ? "Your email address" : "Vaša e-pošta";
        submit.textContent = english ? "Subscribe" : "Prijavi se";
        setStatus("ready");
      };
      script.onerror = () => { if (active) setStatus("error"); };
      container.appendChild(script);
    };
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) load();
      }, { rootMargin: "400px" });
      observer.observe(container);
    } else load();
    return () => {
      active = false;
      observer?.disconnect();
      container.replaceChildren();
    };
  }, []);

  return (
    <div className="min-w-0">
      <style>{`
        #footer-newsletter .mauticform_wrapper{max-width:none;margin:0}
        #footer-newsletter .mauticform-page-wrapper{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:start;gap:8px}
        #footer-newsletter .mauticform-row{margin:0;min-width:0}
        #footer-newsletter .mauticform-label,#footer-newsletter .mauticform-helpmessage{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
        #footer-newsletter .mauticform-input{height:46px;width:100%;border:1px solid #a9c4ae;background:#fbf9f2;color:#161f17;border-radius:0;padding:10px 12px;font-size:15px}
        #footer-newsletter .mauticform-input::placeholder{color:#526259}
        #footer-newsletter .mauticform-button-wrapper .mauticform-button{height:46px;display:inline-flex;align-items:center;justify-content:center;color:#fff;background:#c22249;border:1px solid #c22249;border-radius:0;font-size:14px;padding:0 18px;font-weight:700}
        #footer-newsletter .mauticform-button-wrapper .mauticform-button:hover{background:#a31a3d}
        #footer-newsletter .mauticform-input:focus-visible,#footer-newsletter .mauticform-button:focus-visible{outline:2px solid #f2cb7a;outline-offset:3px}
        #footer-newsletter .mauticform-error,#footer-newsletter .mauticform-errormsg{color:#ffc3ce;font-size:13px}
        #footer-newsletter .mauticform-message{color:#cbdccb;font-size:13px}
        #footer-newsletter .mauticform-error:empty,#footer-newsletter .mauticform-message:empty{margin:0}
        @media(max-width:420px){#footer-newsletter .mauticform-button-wrapper .mauticform-button{padding:0 12px}}
      `}</style>
      <div id="footer-newsletter" ref={host} className="min-h-[46px] min-w-0" />
      {status === "loading" && <p className="text-sm text-sage-300" role="status">{english ? "Loading newsletter signup…" : "Učitavanje forme za prijavu…"}</p>}
      {status === "error" && <p className="text-sm text-sage-300" role="status">{english ? "Newsletter signup is temporarily unavailable." : "Prijava na newsletter trenutno nije dostupna."}</p>}
      <p className="mt-2 text-[12px] text-sage-300/90">{english ? "Receive our latest news by email. Unsubscribe at any time." : "Primajte novosti putem e-pošte. Odjava je moguća u svakom trenutku."}</p>
    </div>
  );
}

function SocialLinks() {
  const socials = [
    { name: "YouTube", href: "https://www.youtube.com/@insakmafields", bg: "#FF0000",
      icon: <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true"><path fill="currentColor" d="M9.5 5.5v13L20 12z"/></svg> },
    { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61597589117272", bg: "#1877F2",
      icon: <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true"><path fill="currentColor" d="M14 21v-8h2.7l.4-3.1H14v-2c0-.9.3-1.6 1.6-1.6h1.7V3.5c-.3 0-1.3-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.3H8V13h2.6v8z"/></svg> },
    { name: "Instagram", href: CONTACT.instagram, bg: "linear-gradient(145deg,#833AB4,#E1306C,#FCAF45)",
      icon: <Icons.insta className="w-5 h-5" /> },
    { name: "TikTok", href: "https://www.tiktok.com/@insakmafields", bg: "#101010",
      icon: <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true"><path fill="#25F4EE" d="M13.5 3h3.1c.3 3 1.8 4.6 4.4 4.8v2.9a8 8 0 0 1-4.4-1.4v7.1a5.7 5.7 0 1 1-5.7-5.7h.8v3.2a2.7 2.7 0 1 0 1.8 2.5z" transform="translate(-.7 .4)"/><path fill="#FE2C55" d="M13.5 3h3.1c.3 3 1.8 4.6 4.4 4.8v2.9a8 8 0 0 1-4.4-1.4v7.1a5.7 5.7 0 1 1-5.7-5.7h.8v3.2a2.7 2.7 0 1 0 1.8 2.5z" transform="translate(.6 .2)"/><path fill="#fff" d="M13.5 3h3.1c.3 3 1.8 4.6 4.4 4.8v2.9a8 8 0 0 1-4.4-1.4v7.1a5.7 5.7 0 1 1-5.7-5.7h.8v3.2a2.7 2.7 0 1 0 1.8 2.5z"/></svg> },
    { name: "WhatsApp Business", href: "https://wa.me/381648763499", bg: "#128C7E",
      icon: <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M20.5 11.8A8.5 8.5 0 0 1 8.1 19.4L4 20.5l1.1-4A8.5 8.5 0 1 1 20.5 11.8Z"/><path d="m9 7.6 1.2 2-1 1c.8 1.8 2 3 3.8 3.8l1-1 2 1.2c.7.5.3 1.6-.4 2.1-2.2 1.4-8.3-3.9-8.5-6.4 0-.9.9-2.9 1.9-2.7Z"/></svg> },
  ];
  return (
    <div className="mt-5">
      <p className="text-xs uppercase tracking-[0.13em] text-sage-300 mb-2">{english ? "Follow us" : "Pratite nas"}</p>
      <div className="flex flex-wrap gap-2">
        {socials.map(s => <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name} className="flex items-center justify-center w-10 h-10 border border-white/20 text-white hover:opacity-80 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-honey-300" style={{background:s.bg}}>{s.icon}</a>)}
      </div>
    </div>
  );
}

export function Footer() {
  const pages: ReadonlyArray<{ to: Route; label: string }> = [
    {to:"/",label:english?"Home":"Početna"},
    {to:"/supstrat",label:english?"Substrates":"Supstrati"},
    {to:"/sadnice",label:english?"Plants":"Sadnice"},
    {to:"/subvencije",label:english?"Grants":"Subvencije"},
    {to:"/o-nama",label:english?"About us":"O kompaniji"},
  ];
  const offers: ReadonlyArray<{to: Route; label: string}> = [
    {to:"/supstrat",label:english?"Substrates":"Supstrati"},
    {to:"/sadnice",label:english?"Plants":"Sadnice"},
  ];
  const headClass = "font-mono text-[11px] uppercase tracking-[0.18em] text-cream mb-4";
  const linkClass = "text-sage-300 hover:text-honey-300 transition-colors";
  return (
    <footer className="bg-pine-950 text-sage-200 dark-rows">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid gap-x-8 gap-y-8 grid-cols-2 lg:grid-cols-[1.3fr_0.75fr_0.7fr_1.2fr]">
        <div className="col-span-2 lg:col-span-1 min-w-0">
          <Logo light />
          <p className="mt-4 text-[15px] font-bold text-cream">INSA K.M.A. FIELDS</p>
          <address className="not-italic mt-1.5 text-[14px] leading-relaxed text-sage-300">
            Tršćanska 21, 11080<br />{english ? "Belgrade (Zemun), Serbia" : "Beograd (Zemun), Srbija"}
          </address>
          <p className="mt-2 text-[13px] leading-relaxed text-sage-300">{english ? "Tax ID" : "PIB"}: 113178670<br />{english ? "Registration no." : "MB"}: 21817724</p>
          <SocialLinks />
        </div>
        <nav aria-label={english ? "Footer pages" : "Stranice u podnožju"}>
          <p className={headClass}>{english ? "Pages" : "Stranice"}</p>
          <ul className="space-y-2 text-[15px]">
            {pages.map(p => <li key={p.to}><Link to={p.to} className={linkClass}>{p.label}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label={english ? "Products" : "Ponuda"}>
          <p className={headClass}>{english ? "Products" : "Ponuda"}</p>
          <ul className="space-y-2 text-[15px]">
            {offers.map(p => <li key={p.to}><Link to={p.to} className={linkClass}>{p.label}</Link></li>)}
          </ul>
        </nav>
        <div className="col-span-2 lg:col-span-1 min-w-0">
          <Link to="/kontakt" className={headClass+" block hover:text-honey-300"}>{english ? "Contact" : "Kontakt"}</Link>
          <div className="space-y-2 text-[14px]">
            <p className="font-bold text-cream text-[16px]">{CONTACT.person}</p>
            <a href={`mailto:${CONTACT.email}`} className={linkClass+" flex items-center gap-2 break-all"}><Icons.mail className="w-4 h-4 text-rasp-400 shrink-0" />{CONTACT.email}</a>
            <a href={CONTACT.phoneHref} className={linkClass+" flex items-center gap-2"}><Icons.phone className="w-4 h-4 text-rasp-400 shrink-0" />+381 64 864 8522</a>
            <div className="mt-4 pt-4 border-t border-cream/15 space-y-2">
              <p className="font-bold text-cream text-[16px]">{english ? "Digital services & support" : "Digitalne usluge i podrška"}</p>
              <a href="mailto:info@insakma.com" className={linkClass+" flex items-center gap-2 break-all"}><Icons.mail className="w-4 h-4 text-rasp-400 shrink-0" />info@insakma.com</a>
              <a href="tel:+381648763499" className={linkClass+" flex items-center gap-2"}><Icons.phone className="w-4 h-4 text-rasp-400 shrink-0" />+381 64 876 3499</a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 grid lg:grid-cols-2 gap-4 lg:gap-12 items-center">
          <div><h2 className="font-display font-bold text-cream text-[21px]">Newsletter</h2><p className="mt-1 text-[14px] leading-relaxed text-sage-300">{english ? "Stay up to date with news, practical tips and developments from INSA KMA." : "Budite u toku sa novostima, praktičnim savetima i aktuelnostima iz INSA KMA."}</p></div>
          <FooterNewsletter />
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 font-mono text-[11px] text-sage-300/80">
          <p>© {new Date().getFullYear()} INSA K.M.A. FIELDS</p>
          <p>{english ? "Certified planting material · Coco coir · Professional support" : "Sertifikovan sadni materijal · Kokosov supstrat · Stručna podrška"}</p>
        </div>
      </div>
    </footer>
  );
}

/* ── Plutajuća CTA traka (mobilni) ───────────────────────── */
export function FloatCTA({ route }: { route: Route }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (route === "/kontakt") return null;

  return (
    <div
      className={`fixed bottom-0 inset-x-0 z-40 xl:hidden transition-transform duration-500 ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="grid grid-cols-2 gap-px bg-pine-950/20 border-t border-pine-950/20 shadow-[0_-14px_36px_-18px_rgba(12,26,18,0.5)]">
        <a
          id="cta-float-call"
          href={CONTACT.phoneHref}
          onClick={() =>
            (window as any).dataLayer?.push?.({ event: "cta_click", cta_id: "cta-float-call" })
          }
          className="flex items-center justify-center gap-2 bg-pine-900 text-cream font-semibold py-4 text-[15px]"
        >
          <Icons.phone className="w-4.5 h-4.5" />
          Pozovite nas
        </a>
        <Link
          to="/kontakt"
          className="flex items-center justify-center gap-2 bg-rasp-600 text-cream font-semibold py-4 text-[15px]"
          onClick={() =>
            (window as any).dataLayer?.push?.({ event: "cta_click", cta_id: "cta-float-offer" })
          }
        >
          Zatražite ponudu
          <Icons.arrow className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
