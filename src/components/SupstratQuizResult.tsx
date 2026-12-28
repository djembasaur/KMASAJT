import React from "react";
import { Link } from "../lib/router";
import { categoryForFormat } from "../data/substrateCategories";
import { quiz, text } from "../data/quizData";

interface Props {
  answers: number[];
  status: "sending" | "sent" | "failed";
  retry: () => void;
  close: () => void;
}

export function SupstratQuizResult({answers, status, retry, close}: Props) {
  const result = quiz(answers);
  const product = result.product;
  if (!product) return null;
  const category=categoryForFormat(product.type);
  const specs = [
    [text("Dimenzije", "Dimensions"), product.dimensions],
    [text("Mešavina", "Mix"), product.mix],
    ["pH", product.ph],
    ["EC", product.washed === "unwashed" ? text("Nije naveden", "Unspecified") : product.ec],
  ];
  return (
    <div>
      <div className="flex gap-4 items-center mb-5">
        <img src={product.image} alt={product.name} className="w-1/3 h-28 object-contain !bg-white" />
        <div>
          <p className="text-xs font-semibold tracking-widest text-moss-500">INSA ACTIVE PLUS · {result.crop}</p>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-pine-900">
            {product.name} <span className="whitespace-nowrap">{product.volume}</span>
          </h3>
        </div>
      </div>
      <p className="mb-3 text-sm">{product.reason}</p>
      <dl className="divide-y divide-pine-900/10 text-sm">
        {specs.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 py-2">
            <dt>{label}</dt><dd className="text-right font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm" role="status">
        {status === "sending" && text("Šaljemo rezultat…", "Sending your result…")}
        {status === "sent" && text("Primili smo vaše odgovore.", "We received your answers.")}
        {status === "failed" && <>
          {text("Slanje nije potvrđeno. ", "Delivery unconfirmed. ")}
          <button className="underline font-semibold" onClick={retry}>{text("Pokušajte ponovo", "Try again")}</button>
        </>}
      </p>
      {category&&<Link to={category.route} onClick={close} className="btn btn-ghost w-full py-3 mt-5 text-sm">{text("Pogledajte preporučeni proizvod","View recommended product")} →</Link>}
      <a className="btn btn-rasp w-full py-3 mt-5 text-sm" href="tel:+381648648522">
        {text("Kontaktirajte nas", "Contact us")}: 064 8648 522
      </a>
      <button className="block mx-auto pt-4 underline" onClick={close}>{text("Zatvorite", "Close")}</button>
    </div>
  );
}
