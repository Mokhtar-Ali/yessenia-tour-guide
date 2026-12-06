/**
 * Yessenia's WhatsApp number in international format, digits only (for example 573001234567).
 * Set NEXT_PUBLIC_WHATSAPP_NUMBER. Until it is set, the button sends visitors to the contact page.
 */
export function tourReserveMessage(locale: "en" | "es", tourName: string): string {
  return locale === "es"
    ? `Hola Yessenia, quisiera reservar el tour "${tourName}".`
    : `Hi Yessenia, I would like to book the "${tourName}" tour.`;
}

export function whatsappHref(fallbackHref: string, message: string): string {
  const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : fallbackHref;
}
