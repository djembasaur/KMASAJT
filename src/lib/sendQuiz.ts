import { quiz } from "../data/quizData";
import { english } from "../i18n/language";
import { submitToMautic } from "./mauticInquiry";

export function sendQuiz(contact: FormData, answers?: number[]) {
  const data = new FormData();
  for (const key of ["ime","prezime","telefon","email"]) {
    data.set("mauticform["+key+"]",String(contact.get(key) ?? "").trim());
  }
  const result = answers && quiz(answers);
  const product = result?.product;
  if (answers && !product) throw new Error("Incomplete quiz");
  const message = [
    product ? "Kviz za supstrat — završen" : "Kviz za supstrat — započet",
    "Oznaka kviza — " + contact.get("attempt"),
    "Jezik — " + (english ? "EN" : "SR"),
    "Pristanak za savete i ponude imejlom — " + (contact.has("marketing") ? "DA" : "NE"),
    product && "Kultura — " + result?.crop,
    product && result?.responses?.slice(1).join(" · "),
    product && ["INSA ACTIVE PLUS",product.name,product.volume,product.mix,product.id].join(" · "),
  ].filter(Boolean).join("\n");
  data.set("mauticform[zainteresovan]", "Kokosov Supstrat");
  data.set("mauticform[poruka__your_message]", message);
  return submitToMautic(data, location.pathname, 2);
}
