import React, { useRef, useState } from "react";
import { phonePattern } from "./InquiryFields";
import { text as t } from "../data/quizData";
import { sendQuiz } from "../lib/sendQuiz";

export function QuizContact({start}: {start: (data: FormData) => void}) {
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState(false);
  const attempt = useRef("");
  return <form onSubmit={async event=>{
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    if (data.get("_honey")) return;
    attempt.current ||= crypto.randomUUID();
    data.set("attempt",attempt.current);
    setBusy(true);
    setError(false);
    try {
      await sendQuiz(data);
      start(data);
    } catch { setError(true); }
    finally { setBusy(false); }
  }}>
    <p className="text-sm mb-4">{t("Unesite podatke i odgovorite na dva ili tri pitanja. Preporuku ćete odmah videti na ekranu.","Enter your details and answer two or three questions. Your recommendation will appear on screen.")}</p>
    <input hidden name="_honey" autoComplete="off" tabIndex={-1} />
    <fieldset disabled={busy}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-semibold text-sm">
        {[
          ["ime",t("Ime","First name"),"text","given-name"],
          ["prezime",t("Prezime","Last name"),"text","family-name"],
          ["email",t("Imejl adresa","Email address"),"email","email"],
          ["telefon",t("Telefon","Phone"),"tel","tel"],
        ].map(([name,label,type,auto])=><label key={name}>{label} *
          <input className="field mt-1 font-normal" name={name} type={type} autoComplete={auto} required
            pattern={type==="tel"?phonePattern:type==="email"?".+@.+[.].+":".*\\S.*"} />
        </label>)}
      </div>
      <p className="mt-4 text-sm">{t("Kada započnete kviz, INSA KMA Fields čuva vaše kontakt podatke. Po završetku čuvamo i odgovore i preporuku.","INSA KMA Fields saves your contact details when you start. We also save your answers and recommendation when you finish.")}</p>
      <label className="mt-4 flex items-start gap-3 text-sm">
        <input type="checkbox" name="marketing" className="mt-0.5 size-5 shrink-0 accent-pine-900"/>
        {t("Želim da mi INSA KMA Fields šalje savete i ponude imejlom (nije obavezno).","I would like gardening advice and offers from INSA KMA Fields by email (optional).")}
      </label>
      {error && <p role="alert" className="mt-3 text-rasp-600">{t("Prijava nije potvrđena. Proverite podatke i pokušajte ponovo.","Sign-up was not confirmed. Check your details and try again.")}</p>}
      <button type="submit" className="btn btn-rasp w-full py-4 mt-5">{busy?t("Prijava je u toku…","Signing up…"):t("Započnite kviz","Start quiz")} →</button>
    </fieldset>
  </form>;
}
