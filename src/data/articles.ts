/* ─────────────────────────────────────────────────────────────
   INSA KMA Fields — Articles / Baza znanja
   ───────────────────────────────────────────────────────────── */

export type Article = {
  cat: "Sadnice" | "Supstrat" | "Fertirigacija" | "Zasadi" | "Subvencije";
  title: string;
  mins: number;
  excerpt: string;
  body: string[];
};

export const ARTICLES: Article[] = [
  {
    cat: "Sadnice",
    title: "Zašto sertifikovane sadnice: razlika koju vidite u drugoj godini",
    mins: 4,
    excerpt: "Dve sadnice mogu izgledati identično na dan sadnje, a potpuno različito se ponašati već u drugoj godini rodnosti.",
    body: [
      "Malina je višegodišnja kultura — zasad koji podižete danas braćete narednih pet do deset godina. Zato svaka karakteristika sadnice, od zdravstvenog statusa do genetske stabilnosti, direktno određuje prinos i klasu tokom čitavog veka zasada.",
      "Razlika najčešće potiče iz porekla: matični, sertifikovani materijal ili sadnica iz višegodišnje lokalne reprodukcije, gde se zdravstveni status i genetska čistoća postepeno gube. Na dan sadnje to golim okom ne vidite — vidite ga u drugoj i trećoj godini, kroz ujednačenost, kondiciju i klasu ploda.",
      "Profesionalni proizvođači zato ne rizikuju: kupuju provereno i sigurno. EU sertifikat, dokumentovano poreklo iz renomiranih rasadnika Holandije i visok zdravstveni status su osnova od koje počinje svaki ozbiljan zasad.",
    ],
  },
  {
    cat: "Supstrat",
    title: "Kokosov supstrat umesto treseta: 3–4 godine stabilnosti",
    mins: 5,
    excerpt: "Vek kokosovog supstrata je 3–4 godine naspram 1–2 godine kod treseta — i to nije jedina prednost.",
    body: [
      "Kokosova vlakna zadržavaju stabilnu, vlaknastu strukturu kroz više sezona, dok se treset razgrađuje i gubi aeraciju. U praksi to znači da jedna vreća kokosa nosi više proizvodnih ciklusa, sa manje zamena i manje prekida u proizvodnji.",
      "Vlaknasta struktura daje odličnu aeraciju korenovog sistema — biljka gradi jači koren, brže kreće u vegetaciju i ravnomernije napreduje. Upravo zato proizvođači prijavljuju znatno bolji prijem sadnica u kokosu nego u klasičnoj sadnji u zemljištu.",
      "Naš supstrat je 100% kokos, bez treseta, 2× ispran i puferisan — stabilan pH i EC od prvog dana i bez štetnih soli.",
    ],
  },
  {
    cat: "Fertirigacija",
    title: "pH i EC od prvog dana: šta znači „2× ispran i puferisan”",
    mins: 4,
    excerpt: "Stabilan pH 5.5–6.5 i EC < 0.2 mS/cm znače precizniju i predvidljiviju fertirigaciju — bez iznenađenja u startu.",
    body: [
      "U kokosovim vlaknima posle prerade mogu ostati soli. Dvostrukim ispiranjem uklanja se višak soli, a puferisanjem se održava stabilna pH vrednost u rasponu 5,5–6,5.",
      "EC < 0.2 mS/cm na startu znači da vi kontrolišete ishranu od prve kapi — program fertirigacije se gradi na poznatoj osnovi, a ne na nepoznanici. Rezultat je kontrolisana ishrana: manje stresa za mladu biljku, ujednačeniji rast i lakše vođenje proizvodnje.",
      "Kod supstrata nepoznatog porekla, prva merenja često pokazuju odstupanja koja se ispravljaju nedeljama — vreme koje mladi zasad nema.",
    ],
  },
  {
    cat: "Zasadi",
    title: "Gustina sadnje 2–3 sadnice po dužnom metru i izbor sistema gajenja",
    mins: 5,
    excerpt: "Gustina sadnje nije univerzalna brojka — izvodi se iz sorte, sistema gajenja i vaših uslova.",
    body: [
      "U intenzivnim sistemima najčešće se planira 2–3 sadnice po dužnom metru. Tačan broj zavisi od sorte, načina uzgoja (plastenik, protivgradna zaštita, otvoreno polje) i mehanizacije koju koristite.",
      "Greška u gustini se plaća godinama: previše gusto — slabija provetrenost i sitniji plod; previše retko — neiskorišćen kapacitet prostora i opreme. Zato planiranje zasada počinje od vaših uslova, a ne od šablona.",
      "Uz sadnice i supstrat dobijate konsultacije: zajedno biramo sistem gajenja i određujemo gustinu sadnje, pa zasad od prvog dana radi punim kapacitetom.",
    ],
  },
  {
    cat: "Subvencije",
    title: "Subvencije za sertifikovan sadni materijal: šta treba da znate",
    mins: 4,
    excerpt: "Pravo na podsticaj zavisi od aktuelnog javnog poziva i ispunjenosti njegovih uslova.",
    body: [
      "Pre kupovine proverite uslove aktuelnog javnog poziva, prihvatljive troškove, redosled aktivnosti i dokumentaciju. Registrovano gazdinstvo samo po sebi ne garantuje podsticaj.",
      "Sačuvajte prateću dokumentaciju za sadnice, račun i dokaz o plaćanju gde je primenljivo. Tačan spisak dokumenata zavisi od mere i konkretnog poziva.",
      "Planirajte nabavku i prijavu unapred. Za više informacija o dokumentaciji, kontaktirajte nas.",
    ],
  },
  {
    cat: "Sadnice",
    title: "Ofelia SO, Dolomia Plus i Enrosadira: izbor sorte",
    mins: 6,
    excerpt: "Tri remontantne sorte za profesionalnu proizvodnju, sa različitim terminima berbe, osobinama ploda i načinima plasmana.",
    body: [
      "Ofelia SO je rana jesenja sorta za sveže tržište, sa ujednačenim jarkocrvenim plodovima, lakim branjem i veoma dobrom postberbenom trajnošću.",
      "Dolomia Plus se izdvaja veoma visokom čvrstinom ploda, otpornom pokožicom i veoma lakim odvajanjem. Pogodna je za mašinsko branje.",
      "Enrosadira ima krupne, svetlocrvene plodove i omogućava planiranje produžene sezone uz upravljanje remontantnim izdancima.",
      "Uporedite sortne karakteristike, tehnologiju gajenja i ciljno tržište. Rezultati pojedinačnih ogleda nisu direktno uporedivi i nisu garantovani.",
    ],
  },
  {
    cat: "Supstrat",
    title: "Leto u Srbiji: kako kokos drži stabilnost na visokim temperaturama",
    mins: 3,
    excerpt: "Supstrat je prilagođen klimi Srbije — podnosi visoke letnje temperature i sušne periode.",
    body: [
      "Visoke letnje temperature i sušni periodi su realnost proizvodnje u Srbiji, posebno u plastenicima gde se dnevni maksimumi penju visoko. Kokosova vlakna u tim uslovima zadržavaju strukturu i kapacitet za vodu, bez sleganja i zbijanja.",
      "Stabilna sredina znači da biljka i u najtoplijim danima ima predvidljiv vodno-vazdušni režim — manje stresa, manje pada u klasi i kontinuitet berbe kada je cena najosetljivija na kvalitet.",
      "Uz program fertirigacije prilagođen kokosu, letnji period prestaje da bude rizik i postaje planirana faza proizvodnje.",
    ],
  },
  {
    cat: "Fertirigacija",
    title: "Fertirigacija u kokosovom supstratu: stabilnost koja se meri",
    mins: 5,
    excerpt: "Precizna ishrana počinje od poznate osnove — puferisan supstrat daje merljiv, ponovljiv sistem.",
    body: [
      "U zemljištu je svaka parcela priča za sebe: pH, kapacitet za vodu i rezerve hraniva variraju i po metrima. U kokosovom supstratu početna tačka je ista za svaky vreću — pH 5.5–6.5 i EC < 0.2 mS/cm.",
      "Kada je osnova poznata, program fertirigacije se gradi i koriguje na osnovu merenja, a ne pretpostavki. To donosi kontrolisanu ishranu, ujednačeniji rast biljaka i predvidljiviji prinos iz godine u godinu.",
      "Izrada programa fertirigacije je deo naše stručne podrške — od prve nedelje nakon sadnje do berbe.",
    ],
  },
];
