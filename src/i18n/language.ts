import translations from "./en.json";

export const english = /^\/en(?:\/|$)/.test(location.pathname);
const messages: Record<string, string> = translations;
const cropNames: Record<string, string> = {
  jagodu: "strawberries", malinu: "raspberries", kupinu: "blackberries",
  borovnicu: "blueberries", paradajz: "tomatoes", krastavac: "cucumbers",
  papriku: "peppers", "plavi patlidžan": "aubergines", ružu: "roses",
};
export function translate(value: string): string {
  if (!english) return value;
  const key = value.trim().replace(/\s+/g, " ");
  let result = messages[key];
  if (!result) {
    for (const [sr, en] of Object.entries(cropNames)) {
      for (const [prefix, translated] of [
        ["Kokosov supstrat za ", "Coco coir substrate for "],
        ["INSA ACTIVE PLUS supstrat za ", "INSA ACTIVE PLUS substrate for "],
        ["Vreća supstrata INSA ACTIVE PLUS za ", "INSA ACTIVE PLUS grow bag for "],
      ]) {
        if (key === prefix + sr || key === prefix + sr + " | INSA ACTIVE PLUS")
          result = translated + en + (key.endsWith(" | INSA ACTIVE PLUS") ? " | INSA ACTIVE PLUS" : "");
      }
    }
  }
  if (!result && key.endsWith(" sertifikat")) result = key.replace(/ sertifikat$/, " certificate");
  return result ? value.replace(/\S[\s\S]*\S|\S/, () => result) : value;
}
