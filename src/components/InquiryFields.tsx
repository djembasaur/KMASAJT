import { INTERESTS } from "../data/interests";
import React from "react";
import { english } from "../i18n/language";

const interests = [
  ["Sadnice Maline (Enrosadira/Ofelia)", "Raspberry plants (Ofelia SO / Dolomia Plus / Enrosadira)"],
  ["Kokosov Supstrat", "Coco coir substrate"],
  ["Sadnice + Supstrat", "Plants + substrate"],
  ["Subvencije i Dokumentacija", "Subsidies and documentation"],
  ["Stručna podrška / Konsultacije", "Technical support / consultation"],
];

const fields = [
  ["ime", "Ime", "First name", "text", "given-name", "Marko"],
  ["prezime", "Prezime", "Last name", "text", "family-name", "Marković"],
  ["telefon", "Telefon", "Phone", "tel", "tel", "064 8648 522"],
  ["email", "E-pošta", "Email", "email", "email", "ime@example.com"],
];

export const phonePattern = String.raw`\+?(?:[ \(\)\-\/]*[0-9]){6,15}[ \(\)]*`;
const label = "block text-[13.5px] font-semibold text-pine-900";
const required = <span className="text-rasp-600">*</span>;

export function InquiryFields({interest, message, showVariety = false, defaultVariety = ""}: {interest: string; message: string; showVariety?: boolean; defaultVariety?: string}) {
  const [selectedInterest,setSelectedInterest] = React.useState(interest);
  const chooseVariety = showVariety && (selectedInterest === interests[0][0] || selectedInterest === interests[2][0]);
  return (
    <div className="mt-6 grid sm:grid-cols-2 gap-4">
      {fields.map(([name, sr, en, type, auto, example]) => (
        <label key={name} className={label}>
          {english ? en : sr} {required}
          <input className="field mt-1.5 font-normal" type={type} autoComplete={auto}
            name={`mauticform[${name}]`} placeholder={example} required
            pattern={type === "tel" ? phonePattern : type === "text" ? ".*\\S.*" : undefined} />
        </label>
      ))}
      <label className={label + " sm:col-span-2"}>
        {english ? "Choose a product or service" : "Izaberite proizvod ili uslugu"} {required}
        <select name="mauticform[zainteresovan]" defaultValue={interest} onChange={e=>setSelectedInterest(e.target.value)}
          className="field mt-1.5 cursor-pointer font-normal" required>
          <option value="">{english ? "Select…" : "Izaberite…"}</option>
          {interests.map(([value, en], i) => (
            <option key={value} value={value}>{english ? en : INTERESTS[i]}</option>
          ))}
        </select>
      </label>
      {chooseVariety && <label className={label + " sm:col-span-2"}>
        {english ? "Variety (optional)" : "Sorta (opciono)"}
        <select name="_variety" defaultValue={defaultVariety} className="field mt-1.5 cursor-pointer font-normal">
          <option value="">{english ? "Not selected / multiple varieties" : "Nisam odabrao / više sorti"}</option>
          {["Ofelia SO", "Dolomia Plus", "Enrosadira"].map(v => <option value={v} key={v}>{v}</option>)}
        </select>
      </label>}
      <label className={label + " sm:col-span-2"}>
        {english ? "Your message (optional)" : "Poruka (opciono)"}
        <textarea key={message} name="mauticform[poruka__your_message]" rows={4} defaultValue={message}
          className="field mt-1.5 resize-y font-normal"
          placeholder={english ? "Crop, area, location, planting date…" : "Kultura, površina, lokacija, termin sadnje…"} />
      </label>
    </div>
  );
}
