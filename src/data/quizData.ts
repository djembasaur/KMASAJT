import { english } from "../i18n/language";
import { SUBSTRATE_PACKAGES } from "./substratePackages";

export const text = (sr: string, en: string) => english ? en : sr;
export const questions = [
  {
    title: text("Šta gajite?", "What do you grow?"),
    answers: [
      text("Malina ili kupina", "Raspberries or blackberries"),
      text("Borovnica", "Blueberries"),
      text("Jagoda", "Strawberries"),
      text("Povrće (paradajz, krastavac, paprika, patlidžan) ili ruža",
        "Vegetables (tomatoes, cucumbers, peppers, aubergines) or roses"),
    ],
  },
  {
    title: text("Kako planirate sadnju?", "How will you plant?"),
    answers: [
      text("Pojedinačne vreće ili saksije (Open-top)", "Individual bags or pots (Open-top)"),
      text("Redne vreće u plasteniku (Grow-bag)", "Greenhouse rows (Grow-bag)"),
      text("Punim svoje saksije kompresovanim blokovima", "Filling my own pots with compressed blocks"),
      text("Rasad i ožiljavanje", "Seedlings and rooting"),
    ],
  },
  {
    title: text("Koliko dugo planirate da koristite zasad?", "How long will you keep the crop?"),
    answers: [text("1–2 sezone", "1–2 seasons"), text("3–4 sezone (višegodišnji zasad)", "3–4 seasons (perennial crop)")],
  },
  {
    title: text("Kakvi su uslovi navodnjavanja?", "Which irrigation conditions apply?"),
    answers: [
      text("Visoke letnje temperature i ređe zalivanje", "Hot summers and less frequent watering"),
      text("Intenzivna fertirigacija i maksimalna drenaža korena", "Intensive fertigation and maximum root drainage"),
    ],
  },
];

function packageId([crop, system, lifespan, irrigation]: number[]) {
  if (system === 3) return "starter-cube-1l";
  if (system === 2) return irrigation === 0 ? "block-treset-5kg" : "block-cips-5kg";
  if (system === 1) return "grow-bag-12";
  if (crop === 1) return "open-top-22.5";
  if (lifespan === 1 || irrigation === 0) return "open-top-10";
  return "open-top-7.5-9.4";
}

export function recommendation(answers: number[]) {
  const id = packageId(answers);
  const item = SUBSTRATE_PACKAGES.find(pkg => pkg.id === id)!;
  const names = {
    "open-top": text("Otvorena vreća", "Open-top bag"),
    "grow-bag": text("Horizontalna vreća", "Grow bag"),
    block: text("Blok 5 kg", "5 kg block"),
    "starter-cube": text("Starter kocka", "Starter cube"),
  };
  const mix = item.composition.includes("50%") ? text("50% treset / 50% čips", "50% coir pith / 50% chips")
    : item.composition.includes("čips") ? text("100% kokosov čips", "100% coir chips")
    : text("100% kokosov treset", "100% coir pith");
  const volume = id === "open-top-7.5-9.4" ? "7,5–9,4 L"
    : item.volumeLiters.replace("±", "").replace(" hidrirano", "");
  const packing = item.perPalletOrBox.replace("Na paleti po dogovoru", text("Po dogovoru", "On request"))
    .replace("kom/paleta", text("kom/paleta", "units/pallet"))
    .replace("kom/kutija", text("kom/kutija", "units/box"));
  const displayVolume = english ? volume.replace(/,/g, ".") : volume;
  return {
    ...item, mix, packing,
    nameLabel: names[item.type], volume: displayVolume,
    title: names[item.type] + " · " + displayVolume,
    size: id === "open-top-7.5-9.4" ? "25×15×20 cm (+5 cm)" : item.dimensions,
  };
}
