import ContactLauncher from "./components/ContactLauncher";
import { findNews, local } from "./data/news";
import { english, translate } from "./i18n/language";
import React, { useEffect, useRef } from "react";
import { useRoute, type Route } from "./lib/router";
import { CROPS, IMG } from "./data";
import { Footer, FloatCTA, Header } from "./components/Chrome";
import Home from "./pages/Home";
import { findVariety } from "./data/varieties";
import { findSubstrateCategory } from "./data/substrateCategories";

const CROP_TITLES = Object.fromEntries(
  CROPS.map((c) => [c.to, `Kokosov supstrat za ${c.nameAcc} | INSA ACTIVE PLUS`])
) as Partial<Record<Route, string>>;

const CROP_DESCRIPTIONS = Object.fromEntries(
  CROPS.map((c) => [c.to, c.metaDescription])
) as Partial<Record<Route, string>>;

const TITLES: Record<Route, string> = {
  ...CROP_TITLES,
  "/": "INSA KMA Fields — Sertifikovane sadnice maline i kokosov supstrat",
  "/supstrat": "Kokosov supstrat za voće i povrće | INSA ACTIVE PLUS",
  "/sadnice": "INSA KMA Fields — Sadnice maline (Ofelia SO, Dolomia Plus, Enrosadira)",
  "/subvencije": "Subvencije za malinu — nacionalne mere i IPARD | INSA KMA",
  "/o-nama": "INSA KMA Fields — O nama, partner u proizvodnji",
  "/baza-znanja": "INSA KMA Fields — Baza znanja: sadnice, supstrat, subvencije",
  "/kontakt": "INSA KMA Fields — Kontakt, zatražite ponudu",
  "/kalkulator": "Kalkulator sadnica i kokosovog supstrat | INSA KMA Fields",
  "/thankyou": "INSA KMA Fields — Hvala na upitu",
} as Record<Route, string>;

const DESCRIPTIONS: Record<Route, string> = {
  ...CROP_DESCRIPTIONS,
  "/": "EU-sertifikovane sadnice maline (Ofelia SO, Dolomia Plus, Enrosadira) iz Holandije i kokosov supstrat za klimu Srbije. Subvencije 40–70%, dostava Srbijom.",
  "/supstrat": "INSA ACTIVE PLUS: četiri formata kokosovog supstrata, pregled sastava, pakovanja, namene i pripreme.",
  "/sadnice": "EU-sertifikovane sadnice maline Ofelia SO, Dolomia Plus i Enrosadira iz rasadnika Holandije — dokumentovano poreklo i ograničene godišnje rezervacije.",
  "/subvencije": "Uporedite nacionalne podsticaje i IPARD III za novi malinjak. Proverite gustinu sadnje, rokove i dokumentaciju za sadnice i supstrat.",
  "/o-nama": "INSA KMA Fields — partner u proizvodnji maline: uvoz sertifikovanih sadnica i kokosovog supstrata uz stručnu podršku od planiranja zasada do berbe i subvencija.",
  "/baza-znanja": "Praktični vodič za Ofelia SO, Dolomia Plus i Enrosadira: sortne osobine, berba, sadnice, supstrat, dokumentacija i uslovi podsticaja.",
  "/kontakt": "Zatražite ponudu za sadnice maline i kokosov supstrat — pozovite 064 8648 522 ili pišite na sandra.capin@insakma.com. Dostava širom Srbije, stručna podrška.",
  "/kalkulator": "Izračunajte broj sertifikovanih sadnica i vreća kokosovog supstrata INSA ACTIVE PLUS prema površini i gustini sadnje.",
  "/thankyou": "Vaš upit je primljen. Naš tim će vas kontaktirati u najkraćem roku. Kontakt: 064 8648 522 / sandra.capin@insakma.com. Pratite nas na YouTube, Instagram i Facebook.",
} as Record<Route, string>;

const SEARCH_COPY: Partial<Record<Route, [string, string, string, string]>> = {
  "/baza-znanja": ["Baza znanja | INSA KMA Fields", "Praktični vodič za Ofelia SO, Dolomia Plus i Enrosadira: sortne osobine, berba, sadnice, supstrat, dokumentacija i uslovi podsticaja.", "Knowledge base | INSA KMA Fields", "Practical grower guide to Ofelia SO, Dolomia Plus and Enrosadira: cultivars, harvests, coir, documents and grant requirements."],
  "/intervjui": [
    "Intervjui | INSA KMA Fields na TV B92", "Sandra Ćapin u emisiji Plodno i rodno o uzgoju maline u Mačvanskom Prnjavoru, izboru sadnica i kokosovom supstratu.",
    "Interviews | INSA KMA Fields on B92 TV", "Sandra Ćapin discusses raspberry production in Mačvanski Prnjavor, planting material and growing in coir on B92 TV.",
  ],
  "/sertifikati-i-licence": [
    "Sertifikati i licence | INSA KMA Fields", "Šta znači sertifikovana sadnica iz Holandije i kako proveriti poreklo sadnica maline i oznake kokosovog supstrata INSA ACTIVE PLUS.",
    "Certificates and licences | INSA KMA Fields", "Learn how to check Dutch raspberry plant certification, trace a batch and understand INSA ACTIVE PLUS coir quality marks.",
  ],
  "/supstrat": [
    "Kokosov supstrat za voće, povrće i cveće | INSA ACTIVE PLUS",
    "Izaberite kulturu i uporedite otvorene i horizontalne vreće, blokove i kocke za rasad po sastavu, dimenzijama i zapremini.",
    "Coir for fruit, vegetables and flowers | INSA ACTIVE PLUS",
    "Choose your crop and compare open-top bags, horizontal grow bags, coir blocks and starter cubes by composition, dimensions and volume.",
  ],
  "/supstrat/ruza": [
    "Kokosov supstrat za cveće | INSA ACTIVE PLUS", "Blokovi kokosovog treseta za saksije i kocke za ožiljavanje reznica cveća.",
    "Coir for flowers | INSA ACTIVE PLUS", "Compare coir blocks for pots and starter cubes for flower cuttings.",
  ],
  "/sadnice": [
    "Sadnice maline Ofelia SO, Dolomia Plus i Enrosadira | INSA KMA Fields",
    "Uporedite Ofelia SO, Dolomia Plus i Enrosadira. Pogledajte poreklo sertifikovanih sadnica, način rezervacije i kontakt za proveru dostupnosti.",
    "Ofelia SO, Dolomia Plus and Enrosadira raspberry plants | INSA KMA Fields",
    "Compare Ofelia SO, Dolomia Plus and Enrosadira raspberry plants, learn about their certified nursery origin and contact INSA KMA Fields to check availability.",
  ],
  "/subvencije": [
    "Subvencije za malinu — nacionalne mere i IPARD | INSA KMA",
    "Uporedite nacionalne podsticaje i IPARD III za novi malinjak. Proverite gustinu sadnje, rokove i dokumentaciju za sadnice i supstrat.",
    "Raspberry planting grants in Serbia | INSA KMA Fields",
    "Compare national grants and IPARD III for new raspberry plots in Serbia. Check planting density, deadlines and documents for plants and substrate.",
  ],
};
// Keep the home entry eager (no extra network round-trip at first paint).
// Other route modules load only when requested. Direct URL visits preload their
// route before mounting, preserving the static/prerendered content and SEO.
const routeViews = new Map<Route, React.ComponentType>([["/", Home]]);
const routePromises = new Map<Route, Promise<React.ComponentType>>();
const lazyViews = new Map<Route, React.LazyExoticComponent<React.ComponentType>>();
const pageLoaders: Partial<Record<Route, () => Promise<{default: React.ComponentType}>>> = {
  "/supstrat": () => import("./pages/Supstrat"),
  "/sadnice": () => import("./pages/Sadnice"),
  "/subvencije": () => import("./pages/Subvencije"),
  "/o-nama": () => import("./pages/ONama"),
  "/sertifikati-i-licence": () => import("./pages/Sertifikati"),
  "/intervjui": () => import("./pages/Intervjui"),
  "/baza-znanja": () => import("./pages/BazaZnanja"),
  "/kontakt": () => import("./pages/Kontakt"),
  "/kalkulator": () => import("./pages/Kalkulator"),
  "/thankyou": () => import("./pages/ThankYou"),
};
const extraClips = new Set<Route>(["/sertifikati-i-licence", "/aktuelnosti/poreklo-sadnica-maline", "/baza-znanja", "/supstrat/malina", "/kalkulator", "/supstrat/otvorene-vrece", "/sadnice/enrosadira", "/intervjui"]);

async function resolveView(route: Route): Promise<React.ComponentType> {
  const variety = findVariety(route), category = findSubstrateCategory(route);
  let Page: React.ComponentType;
  const clipPromise = extraClips.has(route) ? import("./pages/Intervjui") : null;
  if (variety) {
    const { VarietyProfilePage } = await import("./components/VarietyCatalog");
    Page = () => <VarietyProfilePage variety={variety} />;
  } else if (category) {
    const { default: Profile } = await import("./pages/SubstrateCategoryProfile");
    Page = () => <Profile key={category.route} category={category} />;
  } else if (route === "/aktuelnosti" || findNews(route)) {
    Page = (await import("./pages/News")).default;
  } else if (CROPS.some(c => c.to === route)) {
    Page = (await import("./pages/CropDetail")).default;
  } else {
    const load = pageLoaders[route];
    Page = load ? (await load()).default : Home;
  }
  if (!clipPromise) return Page;
  const { InterviewClips } = await clipPromise;
  return () => <><Page /><InterviewClips route={route} /></>;
}

export function prepareRoute(route: Route): Promise<React.ComponentType> {
  const existing = routeViews.get(route);
  if (existing) return Promise.resolve(existing);
  let promise = routePromises.get(route);
  if (!promise) {
    promise = resolveView(route).then(Page => {
      routeViews.set(route, Page);
      return Page;
    }).catch(error => { routePromises.delete(route); throw error; });
    routePromises.set(route, promise);
  }
  return promise;
}
function viewFor(route: Route): React.ComponentType | React.LazyExoticComponent<React.ComponentType> {
  // Retain the same lazy component identity throughout a SPA visit so an
  // unrelated parent render cannot reset form state after a chunk resolves.
  let lazy = lazyViews.get(route);
  if (lazy) return lazy;
  const existing = routeViews.get(route);
  if (existing) return existing;
  lazy = React.lazy(() => prepareRoute(route).then(Page => ({default: Page})));
  lazyViews.set(route, lazy);
  return lazy;
}
function RouteView({ route }: {route: Route}) {
  const Page = viewFor(route);
  React.useEffect(() => {
    const anchor = location.hash.slice(1);
    if (anchor) document.getElementById(anchor)?.scrollIntoView();
  }, [route]);
  return <Page />;
}
class RouteLoadBoundary extends React.Component<{children: React.ReactNode}, {failed: boolean}> {
  state = {failed: false};
  static getDerivedStateFromError() { return {failed: true}; }
  render() {
    return this.state.failed ? <div className="p-8 text-center" role="alert"><a className="underline" href={location.href}>{english ? "Reload this page" : "Ponovo učitajte stranicu"}</a></div> : this.props.children;
  }
}

export default function App() {
  const route = useRoute();
  const article = findNews(route);
  const variety = findVariety(route);
  const category = findSubstrateCategory(route);
  React.useEffect(() => {
    if (route !== "/") return;
    const anchor = location.hash.slice(1);
    if (anchor) document.getElementById(anchor)?.scrollIntoView();
  }, [route]);
  const isFirstRender = useRef(true);

  useEffect(() => {
    document.documentElement.lang = english ? "en" : "sr";
    // ThankYou must not leave a noindex directive behind when the SPA
    // navigates to another route. This also keeps prerendered snapshots
    // from inheriting the thank-you page's robots policy.
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (route === "/thankyou") {
      if (!robots) {
        robots = document.createElement("meta");
        robots.name = "robots";
        document.head.appendChild(robots);
      }
      robots.content = "noindex, nofollow";
    } else {
      robots?.remove();
    }
    const copy = route === "/aktuelnosti" ? ["Aktuelnosti i stručni saveti | INSA KMA Fields", "Vesti iz proizvodnje i praktični saveti o sadnicama maline i kokosovom supstratu.", "News & Insights | INSA KMA Fields", "Production updates and practical advice on raspberry plants and coco coir."] : variety?.meta ?? category?.meta ?? SEARCH_COPY[route];
    const title = article ? local(article.title) + " | INSA KMA Fields" : copy ? copy[english ? 2 : 0] : translate(TITLES[route]);
    const description = article ? local(article.description) : copy ? copy[english ? 3 : 1] : translate(DESCRIPTIONS[route]);
    const canonical = new URL((english ? "/en" : "") + (route === "/" ? route : `${route}/`), "https://www.insakma.com").href;
    const crop = CROPS.find(({ to }) => to === route);
    const imagePath = article?.image ?? variety?.image ?? category?.image ?? crop?.img ??
      (route === "/supstrat" ? IMG.remmyLineup : route === "/sadnice" ? IMG.sadnice : IMG.hero);
    const image = new URL(imagePath, canonical).href;

    document.title = title;
    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.rel = "canonical";
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonical;
    document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]').forEach((link) => {
      if (link !== canonicalLink) link.remove();
    });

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

    document.head.querySelector("#news-schema")?.remove();
    document.querySelector('meta[property="og:type"]')?.setAttribute("content", article ? "article" : "website");
    if (variety || category) {
      const schema = document.createElement("script");
      schema.id = "news-schema"; schema.type = "application/ld+json";
      const base = "https://www.insakma.com" + (english ? "/en" : "");
      schema.textContent = JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:english?"Home":"Početna",item:base+"/"},{"@type":"ListItem",position:2,name:variety?(english?"Plants":"Sadnice"):(english?"Coir products":"Supstrati"),item:base+(variety?"/sadnice/":"/supstrat/")},{"@type":"ListItem",position:3,name:(variety?.name??category?.name),item:canonical}]});
      document.head.appendChild(schema);
    }
    if (article) {
      const schema = document.createElement("script");
      schema.id = "news-schema";
      schema.type = "application/ld+json";
      const base = "https://www.insakma.com" + (english ? "/en" : "");
      schema.textContent = JSON.stringify({"@context":"https://schema.org","@graph":[
        {"@type":"Article",headline:local(article.title),description:local(article.description),image:[image],datePublished:article.date,inLanguage:english?"en":"sr",author:{"@type":"Organization",name:"INSA KMA FIELDS",url:"https://www.insakma.com/"},publisher:{"@type":"Organization",name:"INSA KMA FIELDS"},mainEntityOfPage:canonical},
        {"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:english?"Home":"Početna",item:base+"/"},{"@type":"ListItem",position:2,name:english?"News & Insights":"Aktuelnosti",item:base+"/aktuelnosti/"},{"@type":"ListItem",position:3,name:local(article.title),item:canonical}]}
      ]});
      document.head.appendChild(schema);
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
  }, [route, article]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header route={route} />
      <main key={route} className={"flex-1 animate-fade-page " + (route === "/" || route === "/o-nama" ? "overflow-x-clip" : "")}>
        {route === "/" ? <Home /> : <RouteLoadBoundary key={route}><React.Suspense fallback={<div className="p-8 text-center" role="status">{english ? "Loading page…" : "Učitavanje stranice…"}</div>}><RouteView route={route} /></React.Suspense></RouteLoadBoundary>}
      </main>
      <Footer />
      <FloatCTA route={route} />
      <ContactLauncher />
    </div>
  );
}
