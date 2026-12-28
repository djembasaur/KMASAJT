import type { Route } from "../lib/router";
import { SUBSTRATE_PACKAGES, type SubstratePackage } from "./substratePackages";
import { english } from "../i18n/language";

const t=(sr:string,en:string)=>english?en:sr;
export type SubstrateFormat=SubstratePackage["type"];
export type SubstrateCategory={type:SubstrateFormat;route:Route;name:string;title:string;intro:string;use:string;tags:string[];meta:[string,string,string,string];image:string;products:SubstratePackage[];faq:{q:string;a:string}[]};
const category=(type:SubstrateFormat,route:Route,name:[string,string],title:[string,string],intro:[string,string],use:[string,string],tags:[string[],string[]],faq:{q:string;a:string}[]):SubstrateCategory=>{
 const products=SUBSTRATE_PACKAGES.filter(p=>p.type===type);
 return {type,route,name:t(...name),title:t(...title),intro:t(...intro),use:t(...use),tags:english?tags[1]:tags[0],meta:[title[0]+" | INSA ACTIVE PLUS",intro[0],title[1]+" | INSA ACTIVE PLUS",intro[1]],image:products[0].image,products,faq};
};
const q=(sr:string,en:string,asr:string,aen:string)=>({q:t(sr,en),a:t(asr,aen)});
export const SUBSTRATE_CATEGORIES:SubstrateCategory[]=[
 category("open-top","/supstrat/otvorene-vrece",["Otvorena vreća","Open-top bag"],["Otvorena vreća","Open-top bag"],["Otvorena vreća istovremeno je posuda za uzgoj. Izaberite zapreminu prema potrebnom prostoru korena, tipu sadnog materijala i tehnologiji kulture.","An open-top bag doubles as the growing container. Choose volume according to root-zone requirements, plant type and crop system."],["Direktna sadnja u vreći","Plant directly in the bag"],[["7,5 L","10 L","22,5 L"],["7.5 L","10 L","22.5 L"]],[
 q("Kako biram zapreminu?","How do I choose volume?","Uskladite zapreminu sa kulturom, razvojem korena, brojem biljaka i rasporedom navodnjavanja. Sve tri zapremine (7,5 L, 10 L i 22,5 L) dostupne su za svih devet kultura. Veća zapremina nije nužno najbolji izbor za svaku kulturu.","Match volume to crop, root development, plant count and irrigation. All three volumes (7.5 L, 10 L and 22.5 L) are available for all nine crops. A larger volume is not necessarily the best choice for every crop."),
 q("Da li je potrebna posebna posuda?","Do I need a separate pot?","Otvorena vreća je posuda za uzgoj. Proverite stabilnost, otvore za drenažu i položaj kapaljki pre sadnje.","The open-top bag serves as the growing container. Check stability, drainage openings and dripper position before planting."),
 q("Kada mogu da posadim sadnicu?","When can I transplant?","Posle pripreme prema deklaraciji, ravnomernog širenja i oticanja viška vode. Dubinu sadnje prilagodite tipu sadnice.","After preparation following the label, even expansion and drainage. Adjust planting depth to the plant type.")
 ]),
 category("grow-bag","/supstrat/horizontalne-vrece",["Horizontalne vreće","Horizontal bags"],["Horizontalne vreće kokosovog supstrata","Horizontal coir grow bags"],["Horizontalne vreće za rednu sadnju omogućavaju raspored sadnih mesta uz dužinu reda. Uskladite otvore za sadnju, kapaljke i drenažu sa odabranom kulturom.","Horizontal grow bags support row planting. Match planting holes, drippers and drainage to the intended crop."],["Redna sadnja u zaštićenom prostoru","Row planting under protection"],[["12 L","Redna sadnja"],["12 L","Row planting"]],[
 q("Za koje kulture je horizontalna vreća navedena u katalogu?","Which crops are listed for the horizontal bag?","Jagoda, paradajz, krastavac, paprika, patlidžan i cveće. Za druge kulture potvrdite format prema sistemu proizvodnje.","Strawberry, tomato, cucumber, pepper, aubergine and flowers. For other crops, confirm the format for the growing system."),
 q("Kako planirati otvore i kapaljke?","How should planting holes and drippers be planned?","Prvo odredite broj biljaka i razmak prema kulturi, zatim raspored kapaljki i otvora. Proverite vlagu na oba kraja vreće.","First establish plant count and spacing for the crop, then match drippers and openings. Check moisture at both ends of the bag."),
 q("Da li se sadnica stavlja u suvu vreću?","Can I plant into a dry bag?","Ne. Prvo pripremite supstrat prema deklaraciji i pustite višak vode da iscuri.","No. Prepare the coir according to the label and allow excess water to drain first.")
 ]),
 category("block","/supstrat/blokovi",["Blokovi","Blocks"],["Presovani blokovi kokosovog supstrata","Compressed coir blocks"],["Presovani blokovi se pripremaju u čistoj posudi i nakon natapanja koriste za punjenje sopstvenih posuda ili pripremu mešavina. Zapremina i obrada razlikuju se prema konkretnom proizvodu.","Compressed blocks are hydrated in a clean container, then used to fill growing containers or prepare blends. Volume and treatment vary by product."],["Punjenje posuda i priprema mešavina","Container filling and blend preparation"],[["5 kg","7 L","Različite strukture"],["5 kg","7 L","Different textures"]],[
 q("Da li svaki blok od 5 kg daje istu zapreminu?","Do all 5 kg blocks yield the same volume?","Ne. Deklaracije razlikuju treset, čips i vlakna; proverite zapreminu posle natapanja. Prikaz u animaciji odnosi se na 5 kg tresetni blok, približno 75–80 L, ne na svaki blok.","No. Pith, chips and fibre have different specifications; check expanded volume. The video illustrates the 5 kg pith block, approximately 75–80 L, not every block."),
 q("Da li je svaki blok puferisan i ispran?","Is every block washed and buffered?","Ne. U katalogu postoji blok neispranih vlakana bez puferisanja, za drenažu i posebne namene. Proverite konkretan proizvod i ne primenjujte ga kao gotov supstrat za sadnju bez odgovarajuće pripreme.","No. The catalogue includes unwashed, unbuffered fibre for drainage and specific applications. Check the product and do not use it as ready-to-plant substrate without appropriate preparation."),
 q("Kako pripremam presovani blok?","How do I prepare a compressed block?","U posudi dovoljne zapremine dodajte vodu postepeno prema deklaraciji. Nakon ravnomernog širenja rastresite supstrat i pustite da se višak vode ocedi pre punjenja posuda.","Add water gradually as directed on the label in a suitably sized vessel. Loosen evenly expanded coir and allow drainage before filling containers.")
 ]),
 category("starter-cube","/supstrat/kocke-za-rasad",["Kocke za rasad","Starter cubes"],["Kocke od kokosovog supstrata za rasad","Coir starter cubes for young plants"],["Kocka od kokosovog treseta namenjena je početnoj fazi razvoja korena. Posle pripreme omogućava uzgoj semena ili odgovarajućih reznica pre presađivanja prema tehnologiji kulture.","A coir pith cube is intended for early root development. After preparation it supports appropriate seeds or cuttings before transplanting according to crop practice."],["Početna faza i razvoj korena","Early stage and root development"],[["1 L","Rasad"],["1 L","Young plants"]],[
 q("Kako se kocka priprema?","How is the cube prepared?","Postavite je u čistu tacnu, otvorom nagore, i navlažite ravnomerno prema deklaraciji. Sačekajte širenje i drenažu pre sadnje.","Place it in a clean tray, hole facing upwards, and moisten evenly according to the label. Allow expansion and drainage before planting."),
 q("Za šta služi kocka?","What is the cube used for?","Za početni rast korena rasada ili odgovarajućih reznica. Termin presađivanja i dubinu otvora prilagodite kulturi i stanju biljke.","For early root development of seedlings or suitable cuttings. Adjust transplant timing and hole depth to the crop and plant condition."),
 q("Da li je potrebno prilagoditi prihranu?","Should feeding be adjusted?","Kocka u katalogu sadrži dodata hraniva; dalju fertirigaciju prilagodite kulturi, fazi razvoja i merenjima.","The listed cube contains added nutrients; adjust subsequent fertigation to the crop, growth stage and measurements.")
 ]),
];
export const findSubstrateCategory=(route:string)=>SUBSTRATE_CATEGORIES.find(c=>c.route===route);
export const categoryForFormat=(type:SubstrateFormat)=>SUBSTRATE_CATEGORIES.find(c=>c.type===type);
const titles:Record<string,[string,string]>={
 "open-top-7.5":["Otvorena vreća · 7,5 L","Open-top bag · 7.5 L"],
 "open-top-10":["Otvorena vreća · 10 L","Open-top bag · 10 L"],
 "open-top-22.5":["Otvorena vreća · 22,5 L","Open-top bag · 22.5 L"],
 "grow-bag-12":["Horizontalna vreća · 12 L","Horizontal bag · 12 L"],
 "block-treset-5kg":["Blok kokosovog treseta · 5 kg","Coir pith block · 5 kg"],
 "block-cips-5kg":["Blok kokosovog čipsa · 5 kg","Coir chip block · 5 kg"],
 "block-vlakna-5kg":["Blok kokosovih vlakana · 5 kg","Coir fibre block · 5 kg"],
 "block-treset-cips-7l":["Blok treseta i čipsa · 7 L","Pith and chip block · 7 L"],
 "starter-cube-1l":["Kocka za rasad · 1 L","Starter cube · 1 L"],
};
export function substrateTitle(p:SubstratePackage){return titles[p.id]?t(...titles[p.id]):p.name}
export function substrateMix(p:SubstratePackage){if(p.composition.includes("50%"))return t("50% kokosov treset · 50% kokosov čips","50% coir pith · 50% coir chips");if(p.id==="block-cips-5kg")return t("100% kokosov čips","100% coir chips");if(p.id==="block-vlakna-5kg")return t("100% kokosova vlakna","100% coir fibre");return t("100% kokosov treset","100% coir pith")}
export function substrateVolume(p:SubstratePackage){return english?p.volumeLiters.replace(",",".").replace("hidrirano","after hydration"):p.volumeLiters.replace("hidrirano","nakon natapanja")}
export function substratePallet(p:SubstratePackage){return english?p.perPalletOrBox.replace("kom/paleta","pcs/pallet").replace("kom/kutija","pcs/box").replace("Na paleti po dogovoru","Pallet quantity on request"):p.perPalletOrBox}
