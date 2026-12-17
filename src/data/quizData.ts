import { english } from "../i18n/language";
import { getPackagesForCulture } from "./substratePackages";
import { cropOrder } from "./cultureData";

export const text = (sr: string, en: string) => english ? en : sr;
const t = text;
const crops = {
  malina: t("Malina","Raspberry"), kupina: t("Kupina","Blackberry"),
  borovnica: t("Borovnica","Blueberry"), jagoda: t("Jagoda","Strawberry"),
  paradajz: t("Paradajz","Tomato"), krastavac: t("Krastavac","Cucumber"),
  paprika: t("Paprika","Pepper"), "plavi-patlidzan": t("Patlidžan","Aubergine"),
  ruza: t("Cveće","Flowers"),
};
const formats = {
  "open-top": t("Sadim direktno u otvorene vreće","Plant directly in open-top bags"),
  "grow-bag": t("Sadim u redovima u horizontalnim vrećama","Plant in rows in horizontal bags"),
  block: t("Punim svoje saksije ili kontejnere","Fill my own pots or containers"),
  "starter-cube": t("Pravim rasad ili ožiljavam reznice","Start seedlings or root cuttings"),
};
const options: Record<string,string> = {
  "open-top-7.5-9.4": t("Do 9,4 litra","Up to 9.4 litres"),
  "open-top-10": t("10 litara","10 litres"),
  "block-treset-5kg": t("Da supstrat duže zadržava vodu","Retain water for longer"),
  "block-cips-5kg": t("Da višak vode brže otiče","Drain excess water faster"),
  "block-vlakna-5kg": t("Dodajem vlakna u svoju mešavinu","Add fibre to my own blend"),
  "block-treset-cips-7l": t("Želim gotovu mešavinu treseta i čipsa","Use a ready mix of pith and chips"),
};
export function quiz(answers: number[]) {
  const slug = cropOrder[answers[0]];
  const question = {title:t("Šta gajite?","What do you grow?"), answers:cropOrder.map(key=>crops[key])};
  if (!slug) return {question};
  const items = getPackagesForCulture(slug);
  const types = [...new Set(items.map(item=>item.type))];
  const type = types[answers[1]];
  const crop = crops[slug];
  const system = {title:t("Kako planirate sadnju?","How will you plant?"), answers:types.map(key=>formats[key])};
  if (!type) return {question:system, crop};
  const choices = items.filter(item=>item.type===type);
  const selected = choices.length === 1 ? choices[0] : choices[answers[2]];
  const detail = {title:type === "open-top" ? t("Koju zapreminu planirate po vreći?","What volume do you need per bag?") : t("Šta vam je najvažnije?", "What matters most to you?"),answers:choices.map(p=>options[p.id])};
  if (!selected) return {question:detail,crop};
  const volume = selected.id === "open-top-7.5-9.4" ? t("7,5 ili 9,4 L","7.5 or 9.4 L") : selected.volumeLiters.replace("±","").replace(" hidrirano","").replace(",",english?".":",");
  const name = {
    "open-top": t("Otvorena vreća","Open-top bag"), "grow-bag": t("Horizontalna vreća","Horizontal bag"),
    "starter-cube": t("Kocka za rasad","Starter cube"), block: selected.id.endsWith("5kg") ? t("Blok od 5 kg","5 kg block") : t("Presovani blok","Compressed block"),
  }[type];
  const mix = selected.composition.includes("50%") ? t("50% kokosov treset i 50% čips","50% coir pith and 50% chips")
    : selected.id.includes("vlakna") ? t("100% neisprana kokosova vlakna","100% unwashed coir fibre")
    : selected.id.includes("cips") ? t("100% kokosov čips","100% coir chips") : t("100% kokosov treset","100% coir pith");
  const reason = {
    "open-top":t("Vreća služi kao posuda za sadnju. Pre poručivanja proverite zapreminu potrebnu za koren.","The bag doubles as a pot. Check root space before ordering."),
    "grow-bag":t("Pogodna je za sadnju u redovima. Uskladite sadna mesta sa kapaljkama.","For row planting, match the planting holes to your drippers."),
    block:t("Posle natapanja rastresite supstrat pre punjenja saksija. Prikazana zapremina važi posle natapanja.","Loosen the coir before filling pots. The volume shown is after hydration."),
    "starter-cube":t("Kocka omogućava razvoj korena pre presađivanja.","The cube supports rooting before transplanting."),
  }[type];
  return {crop, product:{...selected, name, volume, mix, reason}, responses:[crop,formats[type],choices.length>1?options[selected.id]:""].filter(Boolean)};
}
