import React, { useState, useEffect } from "react";
import { translate } from "../i18n/language";
import { Icons } from "../lib/ui";

const MAUTIC_URL = "https://insakma.rs";
const FORM_ID = "1";
const FORM_NAME = "formazaupit";

const INTEREST_OPTIONS = [
  "Sadnice Maline (Enrosadira/Ofelia)",
  "Kokosov Supstrat",
  "Sadnice + Supstrat",
  "Subvencije i Dokumentacija",
  "Stručna podrška / Konsultacije",
];

interface MauticInquiryFormProps {
  defaultInterest?: string;
  defaultMessage?: string;
  formTitle?: { sr: string; en: string };
  submitLabel?: { sr: string; en: string };
  className?: string;
}

export function MauticInquiryForm({
  defaultInterest = "",
  defaultMessage = "",
  formTitle = { sr: "Forma za upit", en: "Inquiry form" },
  submitLabel = { sr: "Pošaljite upit", en: "Send inquiry" },
  className = "",
}: MauticInquiryFormProps) {
  const english = /^\/en(?=\/|$)/.test(location.pathname);
  const T = (sr: string, en: string) => (english ? en : sr);

  const [form, setForm] = useState({
    ime: "",
    prezime: "",
    telefon: "",
    email: "",
    zainteresovan: defaultInterest || "",
    poruka: defaultMessage || "",
    _honey: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>>>({});
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (defaultInterest && !form.zainteresovan) {
      setForm({ ...form, zainteresovan: defaultInterest });
    }
    if (defaultMessage && !form.poruka) {
      setForm({ ...form, poruka: defaultMessage });
    }
  }, [defaultInterest, defaultMessage]);

  const setField = (k: keyof typeof form) => (ev: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [k]: ev.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };

  const validate = () => {
    const e: Partial<Record<keyof typeof form, string>> = {};
    if (form.ime.trim().length < 2) e.ime = T("Unesite ime.", "Enter first name.");
    if (form.prezime.trim().length < 2) e.prezime = T("Unesite prezime.", "Enter last name.");
    if (!/^[\d][\d\s\/\-]{5,}$/.test(form.telefon.trim())) e.telefon = T("Unesite ispravan broj telefona (npr. 064 123 4567).", "Enter a valid phone number (e.g. 064 123 4567).");
    if (!/^[\w\-\.\%\+\/]+@[\w\-\.]+\.[\w]{2,}$/.test(form.email.trim())) e.email = T("Email adresa nije ispravna.", "Email address is not valid.");
    if (!form.zainteresovan) e.zainteresovan = T("Izaberite proizvod ili uslugu.", "Pick a product or service.");
    return e;
  };

  const submitToMautic = async (formData: FormData) => {
    const iframe = document.createElement("iframe");
    iframe.name = "mautic-submit-frame";
    iframe.style.display = "none";
    document.body.appendChild(iframe);

    const formElement = document.createElement("form");
    formElement.method = "POST";
    formElement.action = MAUTIC_URL;
    formElement.target = "mautic-submit-frame";
    formElement.style.display = "none";

    formData.forEach((value, key) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = String(value);
      formElement.appendChild(input);
    });

    document.body.appendChild(formElement);
    formElement.submit();

    setTimeout(() => {
      document.body.removeChild(formElement);
      document.body.removeChild(iframe);
    }, 3000);
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    if (busy) return;
    setBusy(true);
    setFailed(false);

    try {
      if (form._honey) {
        throw new Error("Honeypot triggered");
      }

      const formData = new FormData();
      formData.append("mauticform[ime]", form.ime);
      formData.append("mauticform[prezime]", form.prezime);
      formData.append("mauticform[telefon]", form.telefon);
      formData.append("mauticform[email]", form.email);
      formData.append("mauticform[zainteresovan]", form.zainteresovan);
      formData.append("mauticform[poruka__your_message]", form.poruka);
      formData.append("mauticform[formId]", FORM_ID);
      formData.append("mauticform[formName]", FORM_NAME);
      formData.append("mauticform[return]", "https://insakma.com/thankyou");
      formData.append("mauticform[submit]", "1");

      await submitToMautic(formData);

      ((window as any).dataLayer ||= []).push({
        event: "lead",
        cta_id: "mautic-inquiry-form",
        lead_interest: form.zainteresovan,
      });

      setSent(true);
      setTimeout(() => {
        window.location.href = "/thankyou";
      }, 500);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  if (sent) {
    return (
      <div className={`bg-white border border-moss-500/40 p-8 sm:p-10 text-center shadow-[0_30px_60px_-38px_rgba(12,26,18,0.4)] ${className}`}>
        <span className="mx-auto flex w-16 h-16 items-center justify-center bg-moss-500/15 text-moss-500">
          <Icons.check className="w-8 h-8" />
        </span>
        <h3 className="mt-6 font-display font-black text-pine-900 text-[26px] tracking-tight">
          {T("Primili smo vaš upit.", "We have received your inquiry.")}
        </h3>
        <p className="mt-3 text-[15.5px] leading-relaxed text-ink/75 max-w-md mx-auto">
          {T("Preusmeravamo vas na stranicu za hvalu...", "Redirecting to thank you page...")}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={`bg-white border border-pine-800/15 p-6 sm:p-8 shadow-[0_36px_70px_-44px_rgba(12,26,18,0.5)] ${className}`}>
      <input name="_honey" type="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form._honey} onChange={setField("_honey")} />

      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display font-bold text-pine-900 text-[22px] tracking-tight">
          {T(formTitle.sr, formTitle.en)}
        </h2>
        <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-moss-500">
          {T("* obavezna polja", "* mandatory fields")}
        </span>
      </div>

      <div className="mt-6 grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ime" className="block text-[13.5px] font-semibold text-pine-900 mb-1.5">
            {T("Ime", "First Name")} <span className="text-rasp-600">*</span>
          </label>
          <input
            id="ime"
            type="text"
            name="mauticform[ime]"
            value={form.ime}
            onChange={setField("ime")}
            placeholder={T("npr. Marko", "e.g. Marko")}
            className={`field ${errors.ime ? "err" : ""}`}
            autoComplete="given-name"
            required
          />
          {errors.ime && <p className="mt-1.5 text-[12.5px] text-rasp-600 font-medium">{errors.ime}</p>}
        </div>
        <div>
          <label htmlFor="prezime" className="block text-[13.5px] font-semibold text-pine-900 mb-1.5">
            {T("Prezime", "Last Name")} <span className="text-rasp-600">*</span>
          </label>
          <input
            id="prezime"
            type="text"
            name="mauticform[prezime]"
            value={form.prezime}
            onChange={setField("prezime")}
            placeholder={T("npr. Marković", "e.g. Markovic")}
            className={`field ${errors.prezime ? "err" : ""}`}
            autoComplete="family-name"
            required
          />
          {errors.prezime && <p className="mt-1.5 text-[12.5px] text-rasp-600 font-medium">{errors.prezime}</p>}
        </div>
      </div>

      <div className="mt-4 grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="telefon" className="block text-[13.5px] font-semibold text-pine-900 mb-1.5">
            {T("Telefon", "Phone")} <span className="text-rasp-600">*</span>
          </label>
          <input
            id="telefon"
            type="tel"
            name="mauticform[telefon]"
            value={form.telefon}
            onChange={setField("telefon")}
            placeholder={T("npr. 064 123 4567", "e.g. 064 123 4567")}
            className={`field ${errors.telefon ? "err" : ""}`}
            autoComplete="tel"
            required
          />
          {errors.telefon && <p className="mt-1.5 text-[12.5px] text-rasp-600 font-medium">{errors.telefon}</p>}
        </div>
        <div>
          <label htmlFor="email" className="block text-[13.5px] font-semibold text-pine-900 mb-1.5">
            {T("Email", "Email")} <span className="text-rasp-600">*</span>
          </label>
          <input
            id="email"
            type="email"
            name="mauticform[email]"
            value={form.email}
            onChange={setField("email")}
            placeholder="vasa.adresa@primer.rs"
            className={`field ${errors.email ? "err" : ""}`}
            autoComplete="email"
            required
          />
          {errors.email && <p className="mt-1.5 text-[12.5px] text-rasp-600 font-medium">{errors.email}</p>}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="zainteresovan" className="block text-[13.5px] font-semibold text-pine-900 mb-1.5">
          {T("Izaberite proizvod ili uslugu", "Pick product or service")} <span className="text-rasp-600">*</span>
        </label>
        <select
          id="zainteresovan"
          name="mauticform[zainteresovan]"
          value={form.zainteresovan}
          onChange={setField("zainteresovan")}
          className={`field cursor-pointer ${errors.zainteresovan ? "err" : ""}`}
          required
        >
          <option value="">{T("Izaberite...", "Select...")}</option>
          {INTEREST_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        {errors.zainteresovan && <p className="mt-1.5 text-[12.5px] text-rasp-600 font-medium">{errors.zainteresovan}</p>}
      </div>

      <div className="mt-4">
        <label htmlFor="poruka" className="block text-[13.5px] font-semibold text-pine-900 mb-1.5">
          {T("Poruka", "Your message")} <span className="text-ink/40 font-normal">{T("(opciono)", "(optional)")}</span>
        </label>
        <textarea
          id="poruka"
          name="mauticform[poruka__your_message]"
          rows={4}
          value={form.poruka}
          onChange={setField("poruka")}
          placeholder={T("Kultura, približna površina, lokacija, planirani termin sadnje…", "Crop, approximate area, location, planned planting date…")}
          className="field resize-y"
        />
      </div>

      <button
        disabled={busy}
        aria-busy={busy}
        type="submit"
        className="btn btn-rasp w-full px-6 py-4 text-base mt-6 cursor-pointer"
      >
        {busy ? T("Slanje…", "Sending…") : T(submitLabel.sr, submitLabel.en)}
        <Icons.arrow className="btn-arrow w-4.5 h-4.5 ml-2" />
      </button>
      {busy && <p role="status" className="mt-3 text-[13px] text-ink/60">{T("Slanje upita…", "Submitting inquiry…")}</p>}
      {failed && (
        <p role="alert" className="mt-3 text-[13px] text-rasp-600 font-medium">
          {T("Slanje poruke nije potvrđeno. Pokušajte ponovo ili pozovite ", "Sending failed. Please try again or call ")}
          <a href="tel:+381648648522" className="underline">064 8648 522</a>
          {T(".", ".")}
        </p>
      )}
    </form>
  );
}
