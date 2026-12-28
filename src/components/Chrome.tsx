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
export function Footer() {
  return (
    <footer className="bg-pine-950 text-sage-200 dark-rows">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-5 text-[15px] leading-relaxed text-sage-300 max-w-sm">
            Uvozne, EU-sertifikovane sadnice maline iz Holandije i kvalitetan
            kokosov supstrat prilagođen klimi Srbije — uz stručnu podršku od
            planiranja do fertirigacije.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-honey-300">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full bg-honey-300 animate-pulse-dot" />
              <span className="relative inline-flex w-2 h-2 bg-honey-400" />
            </span>
            Otvorene su rezervacije za proleće i jesen 2027.
          </p>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cream mb-4">
            Strane
          </p>
          <ul className="space-y-2.5">
            {NAV.flatMap((n: NavItem) =>
              isDropdownItem(n)
                ? n.children.map((child: NavLinkItem) => (
                    <li key={child.to}>
                      <Link
                        to={child.to}
                        className="text-[15px] text-sage-300 hover:text-honey-300 transition-colors"
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))
                : (
                    <li key={n.to}>
                      <Link
                        to={n.to}
                        className="text-[15px] text-sage-300 hover:text-honey-300 transition-colors"
                      >
                        {n.label}
                      </Link>
                    </li>
                  )
            )}
          </ul>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cream mb-4">
            Ponuda
          </p>
          <ul className="space-y-2.5 text-[15px]">
            {VARIETIES.map(v => <li key={v.id}><Link to={v.route} className="text-sage-300 hover:text-honey-300 transition-colors">{v.name}</Link></li>)}
            <li>
              <Link to="/supstrat" className="text-sage-300 hover:text-honey-300 transition-colors">
                Kokosov supstrat 1–80 L
              </Link>
            </li>
            {SUBSTRATE_CATEGORIES.map(c=><li key={c.type}><Link to={c.route} className="text-sage-300 hover:text-honey-300 transition-colors">{c.name}</Link></li>)}
            <li>
              <Link to="/subvencije" className="text-sage-300 hover:text-honey-300 transition-colors">
                {english ? "Grants and IPARD" : "Subvencije i IPARD"}
              </Link>
            </li>
            <li>
              <Link to="/kontakt" className="text-sage-300 hover:text-honey-300 transition-colors">
                Stručna podrška
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cream mb-4">
            Kontakt
          </p>
          <div className="space-y-3 text-[15px]">
            <a
              href={CONTACT.phoneHref}
              className="flex items-center gap-2.5 text-cream font-semibold hover:text-honey-300 transition-colors"
            >
              <Icons.phone className="w-4 h-4 text-rasp-400" /> {CONTACT.phone}
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="flex items-center gap-2.5 text-sage-300 hover:text-honey-300 transition-colors break-all"
            >
              <Icons.mail className="w-4 h-4 text-rasp-400 shrink-0" /> {CONTACT.email}
            </a>
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 text-sage-300 hover:text-honey-300 transition-colors"
            >
              <Icons.insta className="w-4 h-4 text-rasp-400 shrink-0" /> {CONTACT.instagramLabel}
            </a>
            <p className="flex items-center gap-2.5 text-sage-300">
              <Icons.pin className="w-4 h-4 text-rasp-400 shrink-0" /> Dostava širom Srbije
            </p>
          </div>
          <CTA id="cta-footer" href="/kontakt" className="mt-6">
            Zatražite ponudu
          </CTA>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-sage-300/70">
          <p>© {new Date().getFullYear()} INSA KMA Fields</p>
          <p>Sertifikovan sadni materijal · Kokosov supstrat · Podrška do berbe</p>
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
