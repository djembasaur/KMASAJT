# Kako dodati novu vest / članak

Sajt nema poseban CMS ni korisnički nalog za objave. Jedna datoteka je centralni
katalog: `src/data/news.json`. Novi zapis na početku kataloga automatski
dobija karticu na početnoj (među tri najnovije), stranicu u Aktuelnostima, zasebnu
SR i EN adresu, SEO naslov/opis, canonical/hreflang, Article/Breadcrumb schema i
unos u sitemap tokom prerenderovanja. Nije potrebno ručno menjati HTML stranice.

AI komanda za svaki sledeći članak:

> Dodaj novu vest u Aktuelnosti na INSA KMA sajtu. Tema: [tema]. Izvor:
> [link ili materijal]. Koristi stvarne fotografije iz naših materijala,
> napiši SR i prirodan EN prevod, koristi postojeći obrazac src/data/news.json,
> dodaj relevantne interne linkove, proveri činjenice i ne izmišljaj iznose
> podsticaja, rezultate, dostupnost ili druge tvrdnje. Pokreni typecheck, build,
> prerender i proveri novu stranicu na oba jezika. Prikaži mi predlog pre objave.

- slug: mali ASCII karakteri i crtice, jedinstven; ne menjati posle objave.
- date: datum objave YYYY-MM-DD; najnoviji datum je prvi, istog datuma redosled
  je kao u katalogu.
- image: putanja do stvarne, optimizovane slike u public (po pravilu public/news,
  WebP); alt na oba jezika, sa tačnim opisom.
- category, title, description i sections: obavezno sr i en.
- related: postojeće lokalne putanje bez završne kose crte i bez /en prefiksa.
- youtube: opciono, stvarni URL kanala ili konkretnog videa.

Provere: `npm run typecheck && npm run build && npm run prerender`.
Novi članci se objavljuju tek nakon odobrenja i redovnog deploy-a sa main grane.
Za proširenje Baze znanja, koristite grupisane dvojezične stavke u
`src/data/knowledgeFaq.ts`. Nemojte kopirati chatbot FAQ bez upoređivanja sa
aktuelnim katalogom, dokumentima i odobrenim informacijama.
