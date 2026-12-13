import { english, translate } from "./i18n/language";
import React, { useEffect, useRef } from "react";
import { useRoute, type Route } from "./lib/router";
import { CROPS, IMG } from "./data";
import { Footer, FloatCTA, Header } from "./components/Chrome";
import Home from "./pages/Home";
import Supstrat from "./pages/Supstrat";
import CropDetailPage from "./pages/CropDetail";
import Sadnice from "./pages/Sadnice";
import Subvencije from "./pages/Subvencije";
import Kalkulator from "./pages/Kalkulator";
import ONama from "./pages/ONama";
import BazaZnanja from "./pages/BazaZnanja";
import Kontakt from "./pages/Kontakt";
import ThankYou from "./pages/ThankYou";

const CROP_TITLES = Object.fromEntries(
  CROPS.map((c) => [c.to, `Kokosov supstrat za ${c.nameAcc} | INSA REMMY`])
) as Partial<Record<Route, string>>;

const CROP_DESCRIPTIONS = Object.fromEntries(
  CROPS.map((c) => [c.to, c.metaDescription])
) as Partial<Record<Route, string>>;

const CROP_PAGES = Object.fromEntries(
  CROPS.map((c) => [c.to, CropDetailPage])
) as Partial<Record<Route, React.ComponentType>>;

const TITLES: Record<Route, string> = {
  ...CROP_TITLES,
  "/": "INSA KMA Fields — Sertifikovane sadnice maline i kokosov supstrat",
  "/supstrat": "Kokosov supstrat za voće i povrće | INSA REMMY",
  "/sadnice": "INSA KMA Fields — Sadnice maline (Enrosadira, Ofelia)",
  "/subvencije": "Subvencije za sadni materijal do 70% | INSA KMA Fields",
  "/o-nama": "INSA KMA Fields — O nama, partner u proizvodnji",
  "/baza-znanja": "INSA KMA Fields — Baza znanja: sadnice, supstrat, subvencije",
  "/kontakt": "INSA KMA Fields — Kontakt, zatražite ponudu",
  "/kalkulator": "Kalkulator sadnica i kokosovog supstrat | INSA KMA Fields",
  "/thankyou": "INSA KMA Fields — Hvala na upitu / Thank you for your inquiry",
} as Record<Route, string>;

const DESCRIPTIONS: Record<Route, string> = {
  ...CROP_DESCRIPTIONS,
  "/": "EU-sertifikovane sadnice maline (Enrosadira, Ofelia) iz Holandije i kokosov supstrat za klimu Srbije. Subvencije 40–70%, dostava Srbijom.",
  "/supstrat": "INSA REMMY kokosov supstrat za voće i povrće. Ispran i puferisan kokos bez treseta, u pakovanjima od 1,5 do 80 litara. Pogledajte preporuke po kulturama.",
  "/sadnice": "EU-sertifikovane sadnice maline Enrosadira i Ofelia iz rasadnika Holandije — dokumentovano poreklo i ograničene godišnje rezervacije.",
  "/subvencije": "Subvencije od 40 do 70% za kupovinu sertifikovanog sadnog materijala — ko ima pravo, koliko iznosi i kako se prijaviti preko eAgrar. Vodič za nosioce RPG statusa.",
  "/o-nama": "INSA KMA Fields — partner u proizvodnji maline: uvoz sertifikovanih sadnica i kokosovog supstrata uz stručnu podršku od planiranja zasada do berbe i subvencija.",
  "/baza-znanja": "Praktični vodič za proizvođače maline: gustina sadnje, fertirigacija, izbor supstrata i postupak za subvencije 40–70% za sertifikovan sadni materijal.",
  "/kontakt": "Zatražite ponudu za sadnice maline i kokosov supstrat — pozovite 064 8648 522 ili pišite na sandra.capin@insakma.com. Dostava širom Srbije, stručna podrška.",
  "/kalkulator": "Izračunajte koliko sertifikovanih sadnica i INSA REMMY kokosovog supstrata treba za vaš zad — RHP sertifikat, pH 5.5–6.5, EC < 0.2 mS/cm, holandsko poreklo sadnica i agronomska podrška. Subvencije 40–70%.",
  "/thankyou": "Vaš upit je primljen. Naš tim će vas kontaktirati u najkraćem roku. Kontakt: 064 8648 522 / sandra.capin@insakma.com. Pratite nas na YouTube, Instagram i Facebook.",
} as Record<Route, string>;

const SEARCH_COPY: Partial<Record<Route, [string, string, string, string]>> = {
  "/sadnice": [
    "Sadnice maline Enrosadira i Ofelia | INSA KMA Fields",
    "Uporedite sorte maline Enrosadira i Ofelia. Pogledajte poreklo sertifikovanih sadnica, način rezervacije i kontakt za proveru dostupnosti.",
    "Enrosadira and Ofelia raspberry plants | INSA KMA Fields",
    "Compare Enrosadira and Ofelia raspberry plants, learn about their certified nursery origin and contact INSA KMA Fields to check availability.",
  ],
  "/subvencije": [
    "Subvencije za sadnice maline: uslovi i dokumentacija | INSA KMA",
    "Planirate novi zasad maline? Pregledajte uslove za podsticaje, potrebnu dokumentaciju i pitanja koja treba proveriti u javnom pozivu.",
    "Raspberry planting grants in Serbia | INSA KMA Fields",
    "Planning a raspberry plantation in Serbia? Review eligibility, supporting documents and the details to check in the applicable public call.",
  ],
};
const PAGES: Record<Route, React.ComponentType> = {
  ...CROP_PAGES,
  "/": Home,
  "/supstrat": Supstrat,
  "/sadnice": Sadnice,
  "/subvencije": Subvencije,
  "/o-nama": ONama,
  "/baza-znanja": BazaZnanja,
  "/kontakt": Kontakt,
  "/kalkulator": Kalkulator,
  "/thankyou": ThankYou,
} as Record<Route, React.ComponentType>;

export default function App() {
  const route = useRoute();
  const Page = PAGES[route];
  React.useEffect(() => {
    const anchor = location.hash.slice(1);
    if (anchor) document.getElementById(anchor)?.scrollIntoView();
  }, [route]);
  const isFirstRender = useRef(true);

  useEffect(() => {
    document.documentElement.lang = english ? "en" : "sr";
    const copy = SEARCH_COPY[route];
    const title = copy ? copy[english ? 2 : 0] : translate(TITLES[route]);
    const description = copy ? copy[english ? 3 : 1] : translate(DESCRIPTIONS[route]);
    const canonical = new URL((english ? "/en" : "") + (route === "/" ? route : `${route}/`), "https://www.insakma.com").href;
    const crop = CROPS.find(({ to }) => to === route);
    const imagePath = crop?.img ??
      (route === "/supstrat" ? IMG.remmyLineup : route === "/sadnice" ? IMG.sadnice : IMG.hero);
    const image = new URL(imagePath, canonical).href;

    document.title = title;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonical);

    const localPath = route === "/" ? "/" : route + "/";
    for (const lang of ["sr", "en", "x-default"]) {
      let link = document.head.querySelector<HTMLLinkElement>(`link[hreflang="${lang}"]`);
      if (!link) {
        link = document.createElement("link");
        link.rel = "alternate";
        link.hreflang = lang;
        document.head.appendChild(link);
      }
      link.href = new URL((lang === "en" ? "/en" : "") + localPath, canonical).href;
    }

    const metadata = {
      'name="description"': description,
      'property="og:title"': title,
      'property="og:description"': description,
      'property="og:url"': canonical,
      'property="og:image"': image,
      'name="twitter:title"': title,
      'name="twitter:description"': description,
      'name="twitter:image"': image,
    };

    for (const [attribute, content] of Object.entries(metadata)) {
      document.querySelector(`meta[${attribute}]`)?.setAttribute("content", content);
    }

    // GA4 — gtag config koristi send_page_view: false, pa čak i prvi
    // page_view (inicijalni load) mora ručno da se pošalje ovde.
    if (typeof window.gtag === "function") {
      window.gtag("event", "page_view", {
        page_path: route,
        page_location: window.location.href,
        page_title: document.title,
      });
    }

    // Mautic — mtc.js skripta na dnu <body> već šalje pageview na
    // inicijalni load, pa ovde preskačemo prvi render i šaljemo samo
    // na stvarnu promenu rute (klik na link ili "Nazad" u pretraživaču).
    if (!isFirstRender.current && typeof window.mt === "function") {
      window.mt("send", "pageview");
    }
    isFirstRender.current = false;

    // Signal za scripts/prerender.mjs: React je izrenderovao trenutnu
    // rutu, headless browser može da sačuva page.content() kao snapshot.
    document.documentElement.dataset.prerenderReady = "true";
  }, [route]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header route={route} />
      <main key={route} className="flex-1 animate-fade-page">
        <Page />
      </main>
      <Footer />
      <FloatCTA route={route} />
    </div>
  );
}
