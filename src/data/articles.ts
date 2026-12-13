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
      "Sirova kokosova vlakna mogu nositi viškove soli iz procesa proizvodnje. Dvostruko inspiranje uklanja te viškove, a puferovanje stabilizuje pH vrednost u opsegu 5.5–6.5 koje malina traži.",
      "EC < 0.2 mS/cm na startu znači da vi kontrolišete ishranu od prve kapi — program fertirigacije se gradi na poznatoj osnovi, a ne na nepoznanici. Rezultat je kontrolisana ishrana: manje stresa za mladu biljku, ujednačeniji rast i lakše vođenje proizvodnje.",
      "Kod supstrata nepoznatog porekla, prva merenja često pokazuju odstupanja koja se ispravljaju nedeljama — vreme koje mladi zasad nema.",
    ],
  },
  {
    cat: "Zasadi",
    title: "Gustina sadnje 4–6 biljaka/m² i izbor sistema gajenja",
    mins: 5,
    excerpt: "Gustina sadnje nije univerzalna brojka — izvodi se iz sorte, sistema gajenja i vaših uslova.",
    body: [
      "U intenzivnim sistemima najčešće se planira 4–6 biljaka po kvadratnom metru. Tačan broj zavisi od sorte, načina uzgoja (plastenik, protivgradna zaštita, otvoreno polje) i mehanizacije koju koristite.",
      "Greška u gustini se plaća godinama: previše gusto — slabija provetrenost i sitniji plod; previše retko — neiskorišćen kapacitet prostora i opreme. Zato planiranje zasada počinje od vaših uslova, a ne od šablona.",
      "Uz sadnice i supstrat dobijate konsultacije: zajedno biramo sistem gajenja i određujemo gustinu sadnje, pa zasad od prvog dana radi punim kapacitetom.",
    ],
  },
  {
    cat: "Subvencije",
    title: "Subvencije 40–70% za sertifikovan sadni materijal: šta treba da znate",
    mins: 4,
    excerpt: "Svi nosioci registrovanog poljoprivrednog gazdinstva (RPG) imaju pravo na subvencije za sertifikovan sadni materijal.",
    body: [
      "Država podstiče podizanje zasada iz proverenog materijala — povraćaj ide od 40 do 70% investicije u sertifikovane sadnice. Uslov je registrovano poljoprivredno gazdinstvo (RPG).",
      "Dokumentacija je obezbeđena: sertifikati i papirologija idu uz sadnice, bez dodatnog usklađivanja. Pomažemo i pri pripremi i realizaciji zahteva, tako da subvencija bude deo kalkulacije, a ne naknadna nepoznanica.",
      "Savet: subvencije se planiraju unapred, kao i sam sadni materijal koji se rezerviše jednom godišnje u ograničenim količinama. Proverite svoje pravo na vreme — pre nego što rezervišete termin sadnje.",
    ],
  },
  {
    cat: "Sadnice",
    title: "Remontantne sorte za intenzivnu proizvodnju: Enrosadira, Ofelia",
    mins: 6,
    excerpt: "Dve sorte razvijene i selekcionisane za profesionalnu proizvodnju — gde se prinos, klasa i ujednačenost mere unapred.",
    body: [
      "Enrosadira® je stabilna i pouzdana: krupan, čvrst plod, visok procenat prve klase i produžena sezona berbe. Odlično se slaže sa kokosovim supstratom, što je čini prvim izborom za intenzivne sisteme.",
      "Ofelia® je rana i rodna sorta izvanrednog kvaliteta, sa ujednačenim razvojem izdanaka koje olakšava planiranje berbe u kontrolisanim uslovima. Kombinacijom sorti pokrivate sezonu i različite tržišne kanale.",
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
