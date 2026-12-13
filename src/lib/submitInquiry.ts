type Inquiry = {
  name: string;
  phone: string;
  email: string;
  interest: string;
  message?: string;
};

export async function submitInquiry(inquiry: Inquiry) {
  const delivery = await fetch("https://formsubmit.co/ajax/sandra.capin@insakma.com", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    referrerPolicy: "origin",
    body: JSON.stringify({
      _subject: "INSA KMA — novi upit",
      _url: window.location.origin + "/",
      _honey: "",
      Ime: inquiry.name,
      Telefon: inquiry.phone,
      Email: inquiry.email,
      Tema: inquiry.interest,
      Poruka: inquiry.message || "",
    }),
  });
  if (!delivery.ok || String((await delivery.json()).success) !== "true") {
    throw new Error("Email submission failed");
  }
}
