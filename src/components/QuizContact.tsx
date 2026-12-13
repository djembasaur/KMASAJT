import React from "react";
import { phonePattern } from "./InquiryFields";
import { text } from "../data/quizData";

export function QuizContact({start}: {start: (data: FormData) => void}) {
  return (
    <form onSubmit={event => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      if (!data.get("_honey")) start(data);
    }}>
      <p className="text-sm text-pine-800 mb-5">
        {text("Unesite kontakt podatke i odgovorite na četiri pitanja. Preporuku ćete videti odmah, a odgovore ćemo dobiti zajedno sa vašim kontaktom.",
          "Enter your details and answer four questions for an instant recommendation. Our team will receive your answers and contact details.")}
      </p>
      <input hidden name="_honey" autoComplete="off" tabIndex={-1} />
      <div className="grid sm:grid-cols-2 gap-4 font-semibold text-sm">
        <label>{text("Ime i prezime", "Full name")}
          <input className="field mt-1 font-normal" type="text" name="name" autoComplete="name" />
        </label>
        <label>{text("Sajt", "Website")}
          <input className="field mt-1 font-normal" type="text" name="website" autoComplete="url" />
        </label>
        <label>{text("Broj telefona", "Phone")} *
          <input className="field mt-1 font-normal" type="tel" name="phone" autoComplete="tel"
            pattern={phonePattern} title={text("Unesite 6–15 cifara", "Enter 6–15 digits")} required />
        </label>
        <label>{text("Email adresa", "Email address")} *
          <input className="field mt-1 font-normal" type="email" name="email" autoComplete="email"
            pattern=".+@.+[.].+" required />
        </label>
      </div>
      <button type="submit" className="btn btn-rasp w-full py-4 mt-6">
        {text("Započni kviz", "Start quiz")} →
      </button>
    </form>
  );
}
