import React, { useRef, useState } from "react";
import { english } from "../i18n/language";
import { Icons } from "../lib/ui";
import { submitToMautic } from "../lib/mauticInquiry";
import { InquiryFields } from "./InquiryFields";

type Label = { sr: string; en: string };
interface Props {
  defaultInterest?: string;
  defaultMessage?: string;
  showVariety?: boolean;
  defaultVariety?: string;
  formTitle?: Label;
  submitLabel?: Label;
  className?: string;
}

export function MauticInquiryForm({
  defaultInterest = "",
  defaultMessage = "",
  showVariety = true,
  defaultVariety = "",
  formTitle = { sr: "Forma za upit", en: "Inquiry form" },
  submitLabel = { sr: "Pošaljite upit", en: "Send inquiry" },
  className = "",
}: Props) {
  const lang = english ? "en" : "sr";
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const sending = useRef(false);
  const [previewSuccess, setPreviewSuccess] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const data = new FormData(event.currentTarget);
    if (data.get("_honey")) return;
    const chosen = data.get("_variety");
    data.delete("_variety");
    if (typeof chosen === "string" && ["Ofelia SO", "Dolomia Plus", "Enrosadira"].includes(chosen)) {
      const message = String(data.get("mauticform[poruka__your_message]") || "");
      data.set("mauticform[poruka__your_message]", (english ? "Variety: " : "Sorta: ") + chosen + (message ? "\n\n" + message : ""));
    }
    if (!/^(www\.)?insakma\.com$/i.test(window.location.hostname)) {
      setPreviewSuccess(true);
      return;
    }
    sending.current = true;
    setBusy(true);
    setFailed(false);
    const target = english ? "/en/thankyou/" : "/thankyou/";
    try {
      await submitToMautic(data, target);
    } catch {
      sending.current = false;
      setBusy(false);
      setFailed(true);
      return;
    }
    try {
      (window as any).dataLayer?.push({
        event: "lead", cta_id: "mautic-inquiry-form",
        lead_interest: data.get("mauticform[zainteresovan]"),
      });
    } finally {
      window.location.assign(target);
    }
  }

  return (
    <form id="cta-kontakt-form" onSubmit={submit} className={`scroll-mt-28 bg-white text-ink text-left border border-pine-800/15 p-6 sm:p-8 shadow-xl ${className}`}>
      <input name="_honey" type="text" tabIndex={-1} autoComplete="off" hidden />
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display font-bold text-pine-900 text-[22px]">{formTitle[lang]}</h2>
        <span className="font-mono text-[10.5px] uppercase tracking-wider text-moss-500">
          {english ? "* required" : "* obavezna polja"}
        </span>
      </div>
      <InquiryFields interest={defaultInterest} message={defaultMessage} showVariety={showVariety} defaultVariety={defaultVariety} />
      <button disabled={busy} aria-busy={busy} type="submit"
        className="btn btn-rasp w-full px-6 py-4 text-base mt-6 cursor-pointer">
        {busy ? (english ? "Sending…" : "Slanje…") : submitLabel[lang]}
        <Icons.arrow className="btn-arrow w-4.5 h-4.5 ml-2" />
      </button>
      {previewSuccess && <p role="status" className="mt-3 text-sm text-pine-800">{english ? "Local preview: form validated. No message was sent." : "Lokalni pregled: forma je proverena. Poruka nije poslata."}</p>}
      {failed && (
        <p role="alert" className="mt-3 text-sm text-rasp-600">
          {english ? "Delivery unconfirmed. Try again or call " : "Slanje poruke nije potvrđeno. Pokušajte ponovo ili pozovite "}
          <a href="tel:+381648648522" className="underline">064 8648 522</a>.
        </p>
      )}
    </form>
  );
}
