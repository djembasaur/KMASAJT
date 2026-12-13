import { questions, recommendation } from "../data/quizData";
import { submitToMautic } from "./mauticInquiry";

export function sendQuiz(contact: FormData, answers: number[]) {
  const read = (key: string) => String(contact.get(key) ?? "").trim();
  const [first, ...last] = read("name").split(/\s+/);
  const product = recommendation(answers);
  const message = [
    `INSA REMMY — ${product.title}, ${product.size}, ${product.mix}`,
    read("website") && "Sajt: " + read("website"),
    ...questions.map((q, i) => q.title + " " + q.answers[answers[i]]),
  ].filter(Boolean).join("\n");

  const data = new FormData();
  data.set("mauticform[ime]", first || "-");
  data.set("mauticform[prezime]", last.join(" ") || "-");
  data.set("mauticform[telefon]", read("phone"));
  data.set("mauticform[email]", read("email"));
  data.set("mauticform[zainteresovan]", "Kokosov Supstrat");
  data.set("mauticform[poruka__your_message]", message);
  return submitToMautic(data, location.pathname, 2);
}
