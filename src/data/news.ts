import news from "./news.json";
import { english } from "../i18n/language";
import type { Route } from "../lib/router";

export type Localized = { sr: string; en: string };
export interface NewsArticle {
  slug: string; date: string; image: string;
  category: Localized; alt: Localized; title: Localized; description: Localized;
  sections: {title: Localized; body: Localized; image?: string; alt?: Localized; sources?: {label: Localized; url: string}[]}[];
  related: string[]; youtube?: string; phoneConsultation?: boolean;
}
export const NEWS: NewsArticle[] = [...news].sort((a,b) => b.date.localeCompare(a.date));
export const local = (value: Localized) => value[english ? "en" : "sr"];
export const newsRoute = (slug: string) => ("/aktuelnosti/" + slug) as Route;
export const findNews = (route: string) => NEWS.find(a => newsRoute(a.slug) === route);
