import { english } from "../i18n/language";
import type { Route } from "../lib/router";

const t = (sr: string, en: string) => english ? en : sr;
type Photo = { src: string; alt: string; fit?: "contain" | "cover" };
type Detail = { title: string; text: string };
export type VarietyProfile = {
  id: "ofelia-so" | "dolomia-plus" | "enrosadira";
  no: string;
  name: string;
  route: Route;
  badge: string;
  text: string;
  intro: string;
  thumbnail: string;
  image: string;
  traits: string[];
  mass: string;
  season: string;
  firmness: string;
  yieldRating: string;
  detachment: string;
  harvesting: string;
  recommended: string;
  gallery: Photo[];
  fruitSpecs?: Detail[];
  plantSpecs?: Detail[];
  trialSpecs?: Detail[];
  unspecifiedSpecs?: string[];
  details: Detail[];
  faq: Detail[];
  meta: [string, string, string, string];
};
const img = (file: string) => "/images/sadnice/" + file + "-original-v2.jpg";
const genericBadge = t("Remontantna", "Primocane");

export const VARIETIES: VarietyProfile[] = [
  {
    id: "ofelia-so", no: "01", name: "Ofelia SO", route: "/sadnice/ofelia-so",
    badge: genericBadge,
    text: t("Rana jesenja sorta, ujednačeni jarkocrveni plodovi i veoma dobra postberbena trajnost.", "Early autumn variety with uniform bright-red berries and very good postharvest keeping quality."),
    intro: t("Ofelia SO je rodna remontantna sorta posebno pogodna za umerenu klimu. Kompaktna biljka otvorenog habitusa omogućava dobru izloženost plodova i efikasniju berbu, dok ujednačeni jarkocrveni plodovi i veoma dobra postberbena trajnost odgovaraju svežem tržištu.", "Ofelia SO is a productive primocane cultivar particularly suited to temperate climates. Its compact, open plant habit provides good fruit exposure and efficient picking, with uniform bright-red berries and very good postharvest keeping quality for the fresh market."),
    thumbnail: img("ofelia-so"), image: img("ofelia-so"),
    traits: [t("Rana jesen", "Early autumn"), t("Lako branje", "Easy picking"), t("Dobro čuvanje", "Very good keeping quality")],
    mass: t("5,8 g", "5.8 g"), season: t("Rana jesen; sredina prolećne sezone", "Early autumn; mid-season spring"), firmness: t("Srednja", "Medium"), yieldRating: t("Visoka u jesen; srednja u proleće", "High in autumn; medium in spring"), detachment: t("Lako", "Easy"), harvesting: t("Lako ručno branje", "Easy hand picking"), recommended: t("Rana jesenja berba za sveže tržište", "Early autumn harvest for the fresh market"),
    gallery: [
      { src: img("ofelia-so"), alt: t("Autentični plodovi sorte Ofelia SO pored stilizovanog prikaza sadnice.", "Authentic Ofelia SO fruit beside a stylised depiction of the plant."), fit: "contain" },
      { src: "/images/ofelia/plod.webp", alt: t("Zreli plodovi Ofelia SO", "Ripe Ofelia SO berries") },
      { src: "/images/ofelia/izdanak.webp", alt: t("Plodovi na rodnoj grančici", "Berries on a fruiting lateral") },
      { src: "/images/ofelia/berba.webp", alt: t("Berba u plasteniku", "Greenhouse harvest") },
      { src: "/images/ofelia/pakovanje.webp", alt: t("Ofelia SO u posudicama", "Ofelia SO in punnets") },
    ],
    fruitSpecs: [
      { title: t("Oblik", "Shape"), text: t("Široko kupasto-srcolik", "Broadly conical-cordate") },
      { title: t("Boja", "Colour"), text: t("Jarkocrvena", "Brilliant red") },
      { title: t("Prosečna masa ploda", "Average fruit weight"), text: t("5,8 g", "5.8 g") },
      { title: t("Veličina", "Size"), text: t("Srednja do krupna, ujednačena", "Medium-large, uniform") },
      { title: t("Čvrstina", "Firmness"), text: t("Srednja", "Medium") },
      { title: t("Pokožica", "Skin"), text: t("Nije navedeno u dostupnom tehničkom listu", "Not specified in the available cultivar sheet") },
      { title: t("Odvajanje ploda", "Fruit detachment"), text: t("Lako", "Easy") },
      { title: t("Ukus", "Flavour"), text: t("Delikatan, izražena voćna nota", "Delicate, distinct fruity note") },
      { title: t("Postberbena trajnost", "Shelf life"), text: t("Veoma dobra", "Very good") },
    ],
    plantSpecs: [
      { title: t("Botanička vrsta", "Botanical species"), text: "Rubus idaeus L." },
      { title: t("Porodica", "Family"), text: "Rosaceae" },
      { title: t("Tip sorte", "Cropping type"), text: t("Remontantna (primocane)", "Primocane-fruiting") },
      { title: t("Bujnost", "Vigour"), text: t("Srednja", "Medium") },
      { title: t("Habitus", "Plant habit"), text: t("Kompaktan, otvoren, samonoseći", "Compact, open, self-supporting") },
      { title: t("Rodne bočne grane", "Fruiting laterals"), text: t("Veliki broj u proleće", "Numerous in spring") },
      { title: t("Rodnost", "Productivity"), text: t("Visoka u jesen, srednja u proleće", "High in autumn, medium in spring") },
      { title: t("Sazrevanje", "Ripening window"), text: t("Rana jesen, sredina prolećne sezone", "Early autumn, mid-season spring") },
      { title: t("Proizvodni ciklusi", "Cropping cycles"), text: t("Moguća jedna ili dve berbe", "Single or double cropping possible") },
    ],
    trialSpecs: [
      { title: t("Visina ovogodišnjih izdanaka", "Current-season cane height"), text: t("1,60–1,70 m", "1.60–1.70 m") },
      { title: t("Širina biljke", "Plant spread"), text: t("0,80 m", "0.80 m") },
      { title: t("Prečnik mladog izdanka na visini od 1 m", "Young cane diameter at 1 m height"), text: t("0,9–1,0 cm", "0.9–1.0 cm") },
      { title: t("Internodije", "Internode length"), text: "5–6 cm" },
      { title: t("Rodne bočne grane, ovogodišnji izdanci", "Fruiting laterals, current-season canes"), text: "9–11" },
      { title: t("Površina izdanka", "Cane surface"), text: t("Glatka, sa trnovima", "Smooth, with spines") },
      { title: t("Prezimeli izdanci (floricane)", "Overwintered canes (floricanes)"), text: t("Prosečno 85 cm", "Average 85 cm") },
      { title: t("Rodne bočne grane, prezimeli izdanci", "Fruiting laterals, overwintered canes"), text: "14–16" },
      { title: t("Habitus u letnjem ciklusu", "Summer crop habit"), text: t("Poluuspravan", "Semi-erect") },
      { title: t("Cvetanje ovogodišnjih izdanaka", "Primocane flowering"), text: t("Jul–avgust", "July–August") },
      { title: t("Cvetanje prezimelih izdanaka", "Floricane flowering"), text: t("April–maj", "April–May") },
      { title: t("Prosečna masa ploda u ogledu", "Mean berry weight in trial"), text: t("5,6 g", "5.6 g") },
      { title: t("Dimenzije ploda", "Fruit dimensions"), text: t("2,3 × 2,4 cm", "2.3 × 2.4 cm") },
      { title: t("Sjaj ploda", "Fruit gloss"), text: t("Srednji do visok", "Medium to high") },
      { title: t("Rastvorljiva suva materija", "Soluble solids"), text: t("8,6 °Bx", "8.6 °Bx") },
      { title: t("Titraciona kiselost", "Titratable acidity"), text: t("31,52 meq NaOH/100 g", "31.52 meq NaOH/100 g") },
      { title: t("Broj koštunica po plodu", "Drupelets per berry"), text: t("Oko 135", "About 135") },
      { title: t("Čuvanje u kontrolisanim uslovima", "Controlled storage"), text: t("Oko 10 dana na 1,5–2,5 °C; stabilna boja i dobar kvalitet za transport", "About 10 days at 1.5–2.5°C; stable colour and good shipping quality") },
    ],
    unspecifiedSpecs: [
      t("Potreba za hladnim satima", "Chilling requirement"),
      t("Otpornost na pojedine bolesti", "Resistance to specific diseases"),
    ],
    details: [
      { title: t("Biljka i rast", "Plant and growth"), text: t("Srednje bujna, kompaktna biljka sa uspravnim, samonosećim izdancima i snažnim razvojem korena. Otvoren habitus omogućava dobru izloženost plodova; grananje pri osnovi i veliki broj rodnih bočnih grana u proleće doprinose rodnosti. U jednom ogledu izdanci su dostizali 1,60–1,70 m; stvarna visina zavisi od uslova i tipa sadnice.", "A moderately vigorous, compact plant with upright, self-supporting canes and strong root development. Its open habit gives good berry exposure; basal branching and numerous spring fruiting laterals support productivity. In one trial, canes reached 1.60–1.70 m; actual height depends on plant type and growing conditions.") },
      { title: t("Plod i kvalitet", "Fruit and quality"), text: t("Jarkocrveni, ujednačeni plodovi široko kupastog do srcolikog oblika, srednje do krupne veličine i prosečne mase 5,8 g. Delikatan, prefinjen ukus sa jasno izraženom voćnom notom. Čvrstina je srednja, a lako odvajanje pri zrelosti omogućava brže branje. Postberbena trajnost je veoma dobra.", "Uniform, bright-red, broadly conical to heart-shaped berries are medium-large, averaging 5.8 g. Their refined, delicate flavour has a distinct fruity note. Firmness is medium, and easy detachment at ripeness supports faster picking. Postharvest keeping quality is very good.") },
      { title: t("Period berbe i rodnost", "Harvest season and productivity"), text: t("Glavni rod sazreva na ovogodišnjim izdancima u ranu jesen, kada je rodnost visoka. Prolećna rodnost je srednja, sa sazrevanjem sredinom prolećne sezone. Zadržavanjem odabranih izdanaka uz odgovarajuću rezidbu i prezimljavanje može se planirati dodatna prolećno-letnja berba.", "The main crop ripens on current-season canes in early autumn, when productivity is high. Spring productivity is medium, with mid-season spring ripening. Retaining selected canes, with appropriate pruning and overwintering, allows planning for an additional spring–summer crop.") },
      { title: t("Referentni proizvodni ogled", "Reference production trial"), text: t("U jednom ranijem ogledu zaštićenog uzgoja u saksijama sa kokosovim supstratom, pri 4 biljke po dužnom metru, izmereno je 5,8 kg/m u jesenjem ciklusu (avgust–oktobar) i 4,6 kg/m u letnjem (od sredine juna do kraja jula). Gustina je uslov tog ogleda, a ne preporuka za sadnju. Rezultati ne garantuju prinos ni termin berbe u drugom sistemu.", "In one historical protected coir-pot trial, at four plants per linear metre, the autumn crop yielded 5.8 kg/m (August–October) and the summer crop 4.6 kg/m (mid-June to late July). This density was a trial condition, not a planting recommendation. Results do not guarantee yield or harvest dates in another system.") },
      { title: t("Uzgoj na otvorenom", "Open-field cultivation"), text: t("Sorta je naročito pogodna za umerenu klimu. Birati dobro drenirano zemljište i stabilno snabdevanje vodom, uz odgovarajući naslon, zaštitu od jakog vetra i mere za smanjenje rizika od kasnog mraza i padavina tokom berbe.", "The cultivar is particularly suited to temperate climates. Choose well-drained soil and reliable water supply, with suitable trellising, protection from strong winds and measures to reduce risks from late frost and rainfall at harvest.") },
      { title: t("Zaštićeni prostor i supstrat", "Protected cultivation and substrate"), text: t("U tunelima i plastenicima obezbediti ventilaciju, kontrolu vlažnosti i uslove za oprašivanje. Kod uzgoja u kokosovom supstratu planirati ujednačeno navodnjavanje, aeraciju i drenažu korenove zone, uz praćenje pH i EC fertirigacionog rastvora.", "In tunnels and greenhouses, provide ventilation, humidity management and pollination conditions. In coir systems, plan uniform irrigation, root-zone aeration and drainage, while monitoring fertigation pH and EC.") },
      { title: t("Sadnja i upravljanje izdancima", "Planting and cane management"), text: t("Sadnju u proleće ili jesen planirati prema tipu sadnice i lokalnim uslovima. Polazna preporuka za intenzivnu proizvodnju je 2–3 sadnice po dužnom metru, a konačan razmak zavisi od sadnog materijala, naslona i sistema. Za jesenji ciklus uklanjaju se stari izdanci; za dve berbe zadržavaju se odabrani izdanci uz pravilnu rezidbu.", "Plan spring or autumn planting according to plant type and local conditions. A starting recommendation for intensive production is 2–3 plants per linear metre, with final spacing determined by planting material, trellising and system. Remove spent canes for an autumn-only crop or retain selected canes with appropriate pruning for double cropping.") },
      { title: t("Sveže tržište, čuvanje i transport", "Fresh market, storage and transport"), text: t("Jarkocrven izgled, prijatan ukus i veoma dobra postberbena trajnost pogoduju plasmanu vrhunskog ploda na sveže tržište. U jednom ispitivanju čuvanja plod je zadržao kvalitet oko 10 dana na 1,5–2,5 °C; to je rezultat konkretnog ogleda, a ne garantovani rok. Za transport su važni brzo hlađenje, pažljivo pakovanje i neprekinut hladni lanac. Profesionalna prodaja zahteva ujednačenost kvaliteta, sledljivost partija i planiranje redovnih nedeljnih isporuka.", "Bright-red appearance, pleasant flavour and very good keeping quality favour premium fresh-market sales. In one storage trial, berries retained quality for about 10 days at 1.5–2.5°C; this was a specific trial result, not a guaranteed shelf life. Rapid cooling, careful packing and an uninterrupted cold chain are important for transport. Professional sales require consistent quality, lot traceability and regular weekly supply planning.") },
    ],
    faq: [
      { title: t("Može li Ofelia SO imati dve berbe?", "Can Ofelia SO produce two crops?"), text: t("Može uz odgovarajuće upravljanje remontantnim izdancima. Druga berba zavisi od prezimljavanja, rezidbe i uslova.", "Yes, with suitable primocane management. The second crop depends on overwintering, pruning and growing conditions.") },
      { title: t("Koliki je prinos?", "What yield can I expect?"), text: t("Sorta ima visok potencijal u jesenjem ciklusu, ali nema univerzalnog garantovanog prinosa. Zajedno možemo planirati sistem i količinu sadnica.", "The cultivar has high autumn crop potential, but no universal yield is guaranteed. We can help plan the system and plant quantities.") },
      { title: t("Da li je pogodna za svežu prodaju?", "Is it suitable for fresh-market sales?"), text: t("Lakše branje, jarkocrven izgled i dobra trajnost ploda čine je zanimljivom za sveže tržište.", "Easy picking, bright-red appearance and good keeping quality make it an attractive fresh-market option.") },
    ],
    meta: ["Ofelia SO sadnice maline | INSA KMA Fields", "Sertifikovane sadnice maline Ofelia SO iz Holandije. Masa ploda, period berbe, kvalitet i plan proizvodnje.", "Ofelia SO raspberry plants | INSA KMA Fields", "Certified Dutch Ofelia SO raspberry plants. Berry weight, harvest period, fruit quality and production planning."],
  },
  {
    id: "dolomia-plus", no: "02", name: "Dolomia Plus", route: "/sadnice/dolomia-plus",
    badge: genericBadge,
    text: t("Veoma čvrsti plodovi, lako odvajanje i pogodnost za mašinsko branje.", "Very firm berries, easy detachment and suitability for machine harvesting."),
    intro: t("Dolomia Plus kombinuje snažan rast, intenzivnu boju ploda i izraženu čvrstinu. Zahvaljujući veoma čvrstim plodovima i lakom odvajanju, pogodna je za mašinsko branje.", "Dolomia Plus combines vigorous growth, intense berry colour and very high firmness. Very firm berries and easy fruit detachment make it suitable for machine harvesting."),
    thumbnail: img("dolomia-plus"), image: img("dolomia-plus"),
    traits: [t("Veoma visoka čvrstina", "Very high firmness"), t("Veoma lako odvajanje", "Very easy detachment"), t("Mašinsko branje", "Machine harvesting")],
    mass: t("5,1 g", "5.1 g"), season: t("Sredina sezone (proleće i jesen)", "Mid-season (spring and autumn)"), firmness: t("Veoma visoka", "Very high"), yieldRating: t("Srednja do visoka u proleće i jesen", "Medium to high in spring and autumn"), detachment: t("Veoma lako", "Very easy"), harvesting: t("Pogodna za mašinsko branje", "Suitable for machine harvesting"), recommended: t("Mehanizovana berba", "Mechanised picking"),
    gallery: [{ src: img("dolomia-plus"), alt: t("Autentični plodovi sorte Dolomia Plus pored stilizovanog prikaza sadnice.", "Authentic Dolomia Plus fruit beside a stylised depiction of the plant."), fit: "contain" }],
    fruitSpecs: [
      { title: t("Oblik", "Shape"), text: t("Izduženo-konusni", "Elongated conical") },
      { title: t("Boja", "Colour"), text: t("Tamnocrvena", "Dark red") },
      { title: t("Prosečna masa ploda", "Average fruit weight"), text: t("5,1 g", "5.1 g") },
      { title: t("Veličina", "Size"), text: t("Srednja", "Medium") },
      { title: t("Čvrstina", "Firmness"), text: t("Veoma visoka", "Very high") },
      { title: t("Pokožica", "Skin"), text: t("Otporna", "Resistant") },
      { title: t("Odvajanje ploda", "Fruit detachment"), text: t("Veoma lako", "Very easy") },
      { title: t("Ukus", "Flavour"), text: t("Prijatan i uravnotežen", "Pleasant and well-rounded") },
      { title: t("Postberbena trajnost", "Shelf life"), text: t("Nije navedeno u dostupnoj tehničkoj dokumentaciji", "Not specified in the available technical documentation") },
    ],
    plantSpecs: [
      { title: t("Botanička vrsta", "Botanical species"), text: "Rubus idaeus L." },
      { title: t("Porodica", "Family"), text: "Rosaceae" },
      { title: t("Tip sorte", "Cropping type"), text: t("Remontantna (primocane)", "Primocane-fruiting") },
      { title: t("Bujnost", "Vigour"), text: t("Snažna", "Vigorous") },
      { title: t("Habitus", "Plant habit"), text: t("Razgranat", "Spreading") },
      { title: t("Rodne bočne grane", "Fruiting laterals"), text: t("Veliki broj", "High number") },
      { title: t("Rodnost", "Productivity"), text: t("Srednja do visoka", "Medium to high") },
      { title: t("Sazrevanje", "Ripening window"), text: t("Sredina prolećne i jesenje sezone", "Mid-season spring and autumn") },
      { title: t("Proizvodni ciklusi", "Cropping cycles"), text: t("Moguća jedna ili dve berbe", "Single or double cropping possible") },
    ],
    unspecifiedSpecs: [
      t("Potreba za hladnim satima", "Chilling requirement"),
      t("Visina i širina biljke, karakteristike izdanaka i trnova", "Plant height and spread, cane and spine characteristics"),
      t("Otpornost na pojedine bolesti", "Resistance to specific diseases"),
      t("Kvantifikovan prinos po biljci ili površini", "Quantified yield per plant or area"),
    ],
    details: [
      { title: t("Biljka i rast", "Plant and growth"), text: t("Snažna biljka razgranatog habitusa sa velikim brojem rodnih bočnih grana. Naslon i raspored izdanaka treba prilagoditi kako bi rodne grane imale dovoljno prostora, a plodovi bili lako dostupni pri berbi.", "A robust plant with a spreading habit and many fruiting laterals. Trellising and cane distribution should allow enough room for fruiting laterals and easy access to berries at harvest.") },
      { title: t("Plod i čvrstina", "Berry quality and firmness"), text: t("Tamnocrven, izduženo-konusni plod srednje veličine, prosečne mase 5,1 g, prijatnog i uravnoteženog ukusa. Odlikuje se veoma visokom čvrstinom, otpornom pokožicom i veoma lakim odvajanjem pri zrelosti.", "A medium-sized, deep-red, elongated conical berry averaging 5.1 g, with a pleasant, balanced flavour. It has very high firmness, resistant skin and very easy detachment at ripeness.") },
      { title: t("Period berbe i rodnost", "Harvest season and productivity"), text: t("Sortni tehnički opis navodi sredinu prolećne i jesenje sezone i srednju do visoku rodnost. Moguće je planirati jedan jesenji ciklus na ovogodišnjim izdancima ili zadržati odabrane izdanke za dodatnu prolećnu berbu. Termini i prinos zavise od tipa sadnice, klime i tehnologije gajenja.", "The cultivar sheet indicates mid-season spring and autumn cropping and medium to high productivity. Plan a single autumn crop on current-season canes, or retain selected canes for an additional spring crop. Timing and actual yield depend on plant type, climate and cultivation practice.") },
      { title: t("Mašinsko branje", "Machine harvesting"), text: t("Dolomia Plus je pogodna za mašinsko branje. Veoma lako odvajanje ploda pri zrelosti i izuzetna čvrstina važne su osobine za efikasniju mehanizovanu berbu i lakše rukovanje plodom.", "Dolomia Plus is suitable for machine harvesting. Very easy fruit detachment at maturity and excellent firmness are important traits for efficient mechanised picking and easier berry handling.") },
      { title: t("Uzgoj na otvorenom", "Open-field cultivation"), text: t("Birati položaj sa dobro dreniranim zemljištem i stabilnim snabdevanjem vodom. Planirati naslon za rodne izdanke, zaštitu od jakog vetra i mere za smanjenje rizika od kasnog mraza i kiše tokom berbe.", "Choose a well-drained site with reliable water supply. Plan trellising for fruiting canes, protection from strong winds and measures to reduce the risk of late frost and rain during harvest.") },
      { title: t("Uzgoj u zaštićenom prostoru", "Protected cultivation"), text: t("U tunelima i plastenicima moguće je bolje planirati termine berbe i zaštitu plodova od padavina. Obezbediti ventilaciju, kontrolu vlažnosti i uslove za oprašivanje, uz odgovarajući raspored izdanaka.", "Tunnels and greenhouses allow improved harvest scheduling and protection of fruit from rainfall. Provide ventilation, humidity management and conditions for pollination, along with appropriate cane distribution.") },
      { title: t("Supstrat i fertigacija", "Substrate and fertigation"), text: t("U sistemima sa kokosovim supstratom obezbediti aeraciju korenove zone, slobodno oticanje viška vode i ujednačeno navodnjavanje. Ishranu prilagoditi analizi vode i fazi razvoja, uz praćenje pH i EC fertirigacionog i drenažnog rastvora.", "In coir systems, provide root-zone aeration, free drainage of excess water and uniform irrigation. Adapt nutrition to water analysis and crop development, monitoring pH and EC of both fertigation and drainage solutions.") },
      { title: t("Sadnja i razmak", "Planting and spacing"), text: t("Sadnju planirati u proleće ili jesen prema formatu sadnice, lokalnoj klimi i planiranom ciklusu. U intenzivnoj proizvodnji polazna preporuka je 2–3 sadnice po dužnom metru, ali konačan razmak zavisi od tipa sadnog materijala, naslona i tehnologije.", "Plan spring or autumn planting according to plant format, local climate and the intended cropping cycle. In intensive production, a starting recommendation is 2–3 plants per linear metre, but final spacing depends on planting material, trellising and cultivation practice.") },
      { title: t("Rezidba i plan berbe", "Pruning and cropping plan"), text: t("Za jedan jesenji ciklus rod se planira na ovogodišnjim izdancima, uz uklanjanje starih izdanaka nakon sezone. Za dva ciklusa zadržavaju se odabrani izdanci za dodatnu prolećnu berbu, uz pravilno prezimljavanje i rezidbu.", "For a single autumn crop, harvest current-season canes and remove old canes after the season. For double cropping, retain selected canes for an additional spring crop, with appropriate overwintering and pruning.") },
      { title: t("Rukovanje, transport i plasman", "Handling, transport and market"), text: t("Čvrst plod i otporna pokožica pogoduju rukovanju tokom pakovanja i transporta. Za sveže tržište važni su ujednačena veličina i kvalitet, odgovarajuća zrelost pri berbi, brzo hlađenje, pažljivo pakovanje i hladni lanac. Profesionalni plasman zahteva sledljivost partija i planiranje redovnih nedeljnih isporuka.", "Firm berries and resistant skin support handling during packing and transport. Fresh-market sales rely on consistent sizing and quality, appropriate harvest maturity, rapid cooling, careful packing and a continuous cold chain. Professional supply requires lot traceability and planning of regular weekly deliveries.") },
    ],
    faq: [
      { title: t("Da li je pogodna za mašinsku berbu?", "Is it suitable for machine harvesting?"), text: t("Da. Dolomia Plus je pogodna za mašinsko branje zahvaljujući veoma čvrstim plodovima i lakom odvajanju pri zrelosti.", "Yes. Dolomia Plus is suitable for machine harvesting thanks to very firm fruit and easy detachment at maturity.") },
      { title: t("Kakva je čvrstina ploda?", "How firm is the fruit?"), text: t("Tehnički opis sorte navodi veoma visoku čvrstinu. Uslovi proizvodnje i zrelost utiču na stvarnu čvrstinu.", "The cultivar sheet describes very high firmness. Growing conditions and maturity affect the actual firmness.") },
      { title: t("Kolika je masa ploda?", "How much does a berry weigh?"), text: t("Prema sortnom tehničkom listu, prosečna masa je 5,1 g. To je referentna vrednost, a ne garancija za svaki plod.", "The cultivar sheet reports an average of 5.1 g. This is a reference value, not a guarantee for every berry.") },
    ],
    meta: ["Dolomia Plus sadnice maline | INSA KMA Fields", "Dolomia Plus: sertifikovane remontantne sadnice maline iz Holandije, veoma čvrsti plodovi i pogodnost za mašinsko branje.", "Dolomia Plus raspberry plants | INSA KMA Fields", "Dutch certified Dolomia Plus primocane raspberry plants, very firm berries and suitability for machine harvesting."],
  },
  {
    id: "enrosadira", no: "03", name: "Enrosadira", route: "/sadnice/enrosadira",
    badge: genericBadge,
    text: t("Krupni, svetlocrveni plodovi, jednostavno branje i potencijal dva proizvodna ciklusa.", "Large, light-red berries, easy picking and the potential for two cropping cycles."),
    intro: t("Enrosadira je remontantna sorta cenjena zbog izduženih svetlocrvenih plodova, ukusa i lake berbe. Uz odgovarajuću tehnologiju omogućava planiranje produžene sezone proizvodnje.", "Enrosadira is a primocane variety valued for elongated light-red berries, flavour and ease of picking. With suitable technology, it allows an extended production season to be planned."),
    thumbnail: img("enrosadira"), image: img("enrosadira"),
    traits: [t("Oko 6 g", "About 6 g"), t("Dva ciklusa", "Two cropping cycles"), t("Sveže tržište", "Fresh market")],
    mass: t("Oko 6 g", "About 6 g"), season: t("Rana do srednje rana", "Early to mid-early"), firmness: t("Bez uporedive ocene", "No comparable rating"), yieldRating: t("Prolećno-letnji i jesenji ciklus", "Spring–summer and autumn crops"), detachment: t("Lako", "Easy"), harvesting: t("Lako ručno branje", "Easy hand picking"), recommended: t("Produžena sezona i sveže tržište", "Extended season and fresh market"),
    gallery: [{ src: img("enrosadira"), alt: t("Autentični plodovi sorte Enrosadira pored stilizovanog prikaza sadnice.", "Authentic Enrosadira fruit beside a stylised depiction of the plant."), fit: "contain" }],
    details: [
      { title: t("Biljka i rast", "Plant and growth"), text: t("Uspravni izdanci, dobra bujnost i razvijen koren. U sortnom ispitivanju prosečna visina bila je oko 175 cm. Rast i raspored rodnih grana zavise od načina proizvodnje.", "Upright canes, good vigour and a developed root system. One cultivar evaluation reported an average height of about 175 cm; growth and fruiting lateral arrangement depend on production conditions.") },
      { title: t("Plod i kvalitet", "Fruit and quality"), text: t("Svetlocrveni, izduženo-konusni plod, prosečno oko 6 g u sortnom tehničkom ogledu. Dobar ukus, lako odvajanje i dobra postberbena trajnost značajni su za sveže tržište.", "Light-red, elongated conical berries averaging about 6 g in a cultivar trial. Good flavour, easy detachment and keeping quality are important for the fresh market.") },
      { title: t("Period berbe i rodnost", "Harvest season and productivity"), text: t("Rod na ovogodišnjim izdancima i moguć dodatni ciklus na prezimljenim izdancima. Evropski ogledi pokazuju visok potencijal produktivnosti i učešća prve klase u odgovarajućim uslovima.", "Fruit on current-season canes and a possible additional crop on overwintered canes. European trials show the potential for good productivity and a high proportion of class-I berries under specific conditions.") },
      { title: t("Rezultati evropskih ogleda", "European trial results"), text: t("U različitim ogledima u Belgiji zabeleženo je 1,23 i 2,4 kg po biljci; različiti uslovi, godište i tip sadnice. To nisu garantovani komercijalni rezultati u Srbiji. Prinos planiramo prema realnim uslovima vašeg zasada.", "Separate Belgian trials recorded 1.23 and 2.4 kg per plant, under different conditions, seasons and plant types. These are not guaranteed commercial yields in Serbia. Yield planning should reflect actual farm conditions.") },
      { title: t("Sistem proizvodnje", "Production system"), text: t("Jednostavnija berba i planiranje termina čine je zanimljivom za proizvodnju u zaštićenom prostoru i supstratu. Sistem navodnjavanja, gustinu i upravljanje izdancima prilagoditi konkretnom tipu sadnice.", "Easy picking and harvest scheduling make it attractive for protected and substrate production. Adapt irrigation, planting density and cane management to the specific planting material.") },
    ],
    faq: [
      { title: t("Da li Enrosadira rađa dva puta?", "Can Enrosadira crop twice?"), text: t("Remontantna je sorta; uz odgovarajuće upravljanje izdancima moguće je planirati prolećno-letnji i jesenji ciklus. Tačni termini zavise od uslova.", "It is a primocane variety; a spring–summer and autumn cycle can be planned with suitable cane management. Timing depends on conditions.") },
      { title: t("Koliko je krupan plod?", "How large are the berries?"), text: t("Sortni list beleži prosečno oko 6 g; masa varira u zavisnosti od ishrane, navodnjavanja, berbe i klime.", "The cultivar sheet records about 6 g on average; weight varies with nutrition, irrigation, picking and climate.") },
      { title: t("Da li je potrebna posebna dokumentacija?", "Is special documentation required?"), text: t("Uvoz i promet zaštićenog sortnog materijala zahtevaju odgovarajuću dokumentaciju i poštovanje prava sorte. Informacije o konkretnoj partiji dobijate direktno od nas.", "Import and trade of protected planting material require appropriate documents and respect for variety rights. Contact us for information on the specific lot.") },
    ],
    meta: ["Enrosadira sadnice maline | INSA KMA Fields", "Sertifikovane remontantne sadnice Enrosadira iz Holandije. Plod, berba, rezultati evropskih ogleda i dostupnost.", "Enrosadira raspberry plants | INSA KMA Fields", "Certified Dutch Enrosadira primocane raspberry plants. Fruit, harvest, European trial data and availability."],
  },
];
export const findVariety = (route: string) => VARIETIES.find(v => v.route === route);
