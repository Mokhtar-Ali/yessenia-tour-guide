"use client";

import { useSearchParams } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { amountDueNow, calculatePrice, formatUsd, type PayOption } from "@/lib/pricing";

const noopSubscribe = () => () => {};
const tomorrowIso = () => new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

export type CheckoutTour = {
  slug: string;
  name: string;
  priceUsd: number;
  maxGuests: number;
};

type CheckoutFormProps = {
  locale: Locale;
  tours: CheckoutTour[];
  labels: Dictionary["checkout"];
};

export function CheckoutForm({ locale, tours, labels }: CheckoutFormProps) {
  const searchParams = useSearchParams();
  const initialSlug = searchParams.get("tour");

  const [slug, setSlug] = useState(tours.some((tour) => tour.slug === initialSlug) ? (initialSlug as string) : "");
  const [guests, setGuests] = useState(2);
  // Empty on the server, tomorrow's date in the browser, so the static page never depends on the clock.
  const minDate = useSyncExternalStore(noopSubscribe, tomorrowIso, () => "");
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "invalid" | "agree" | "signature">("idle");
  const [fullName, setFullName] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [signature, setSignature] = useState("");
  const [payOption, setPayOption] = useState<PayOption>("deposit");

  const tour = tours.find((item) => item.slug === slug);
  const guestCount = tour ? Math.min(guests, tour.maxGuests) : guests;
  const price = tour ? calculatePrice(tour.priceUsd) : null;
  const dueNow = price ? amountDueNow(price, payOption) : 0;

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!tour) {
      setStatus("invalid");
      return;
    }
    if (!accepted) {
      setStatus("agree");
      return;
    }
    if (signature.trim().toLowerCase() !== fullName.trim().toLowerCase() || !signature.trim()) {
      setStatus("signature");
      return;
    }
    setStatus("sending");
    const form = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, tourSlug: tour.slug, guests: guestCount, lang: locale, accepted, signature: signature.trim(), payOption }),
      });
      if (!response.ok) {
        setStatus("error");
        return;
      }
      const data: { url: string } = await response.json();
      window.location.assign(data.url);
    } catch {
      setStatus("error");
    }
  }

  const field =
    "mt-2 w-full rounded-2xl border border-line bg-white px-5 py-4 text-base outline-none transition focus:border-burgundy focus:ring-4 focus:ring-burgundy/10";
  const label = "block text-sm font-semibold text-foreground";

  return (
    <form onSubmit={onSubmit} className="grid gap-12 lg:grid-cols-[1fr_380px]">
      <div className="space-y-5">
        <label className={label}>
          {labels.tour}
          <select
            name="tourSelect"
            value={slug}
            onChange={(event) => setSlug(event.target.value)}
            required
            className={field}
          >
            <option value="" disabled>
              {labels.chooseTour}
            </option>
            {tours.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className={label}>
            {labels.date}
            <input name="date" type="date" required min={minDate} className={field} />
          </label>
          <label className={label}>
            {labels.guests}
            <input
              type="number"
              min={1}
              max={tour?.maxGuests ?? 20}
              value={guestCount}
              onChange={(event) => setGuests(Math.max(1, Number(event.target.value) || 1))}
              required
              className={field}
            />
          </label>
        </div>

        <label className={label}>
          {labels.name}
          <input
            name="name"
            required
            autoComplete="name"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            className={field}
          />
        </label>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className={label}>
            {labels.email}
            <input name="email" type="email" required autoComplete="email" className={field} />
          </label>
          <label className={label}>
            {labels.phone}
            <input name="phone" type="tel" autoComplete="tel" className={field} />
          </label>
        </div>
        <label className={label}>
          {labels.notes}
          <textarea name="notes" rows={3} className={field} />
        </label>

        <fieldset>
          <legend className="text-sm font-semibold text-foreground">{labels.payOptionTitle}</legend>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            {(
              [
                ["deposit", labels.payDeposit, labels.payDepositNote, price ? formatUsd(price.depositUsd) : ""],
                ["full", labels.payFull, labels.payFullNote, price ? formatUsd(price.totalUsd) : ""],
              ] as const
            ).map(([value, title, note, amount]) => (
              <label
                key={value}
                className={`cursor-pointer rounded-2xl border p-5 transition ${
                  payOption === value ? "border-burgundy bg-blush ring-4 ring-burgundy/10" : "border-line bg-white hover:border-burgundy"
                }`}
              >
                <input
                  type="radio"
                  name="payOption"
                  value={value}
                  checked={payOption === value}
                  onChange={() => setPayOption(value)}
                  className="sr-only"
                />
                <span className="flex items-baseline justify-between gap-3">
                  <span className="font-semibold text-foreground">{title}</span>
                  <span className="font-semibold text-burgundy">{amount}</span>
                </span>
                <span className="mt-1 block text-sm text-muted">{note}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="rounded-2xl border border-line bg-blush p-6">
          <legend className="px-2 text-sm font-semibold text-foreground">{labels.policyTitle}</legend>
          <p className="text-sm leading-relaxed text-muted">{labels.policyText}</p>
          <label className="mt-5 flex items-start gap-3 text-sm text-foreground">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(event) => setAccepted(event.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-burgundy"
            />
            {labels.agree}
          </label>
          <label className={`${label} mt-5`}>
            {labels.signature}
            <input
              value={signature}
              onChange={(event) => setSignature(event.target.value)}
              autoComplete="off"
              className={`${field} text-2xl italic`}
            />
          </label>
        </fieldset>
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-3xl border border-line bg-blush p-7">
          <p className="text-3xl font-semibold text-burgundy-deep">{labels.summary}</p>
          {tour && price ? (
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">{tour.name}</dt>
                <dd className="font-semibold">
                  {formatUsd(tour.priceUsd)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-line pt-3">
                <dt className="text-muted">{labels.total}</dt>
                <dd className="font-semibold">{formatUsd(price.totalUsd)}</dd>
              </div>
              <div className="flex justify-between text-base">
                <dt className="font-semibold text-burgundy">{labels.dueToday}</dt>
                <dd className="font-bold text-burgundy">{formatUsd(dueNow)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">{labels.balance}</dt>
                <dd className="font-semibold">{formatUsd(price.totalUsd - dueNow)}</dd>
              </div>
            </dl>
          ) : (
            <p className="mt-6 text-sm text-muted">{labels.noTour}</p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-8 w-full btn-signal rounded-full px-6 py-4 font-semibold disabled:opacity-60"
          >
            {status === "sending" ? labels.processing : payOption === "full" ? labels.payFullButton : labels.pay}
          </button>
          {status === "error" && <p className="mt-3 text-sm text-red-700">{labels.error}</p>}
          {status === "agree" && <p className="mt-3 text-sm text-red-700">{labels.agreeRequired}</p>}
          {status === "signature" && <p className="mt-3 text-sm text-red-700">{labels.signatureMismatch}</p>}
          {status === "invalid" && <p className="mt-3 text-sm text-red-700">{labels.required}</p>}
          <p className="mt-4 text-center text-xs text-muted">{labels.secure}</p>
        </div>
      </aside>
    </form>
  );
}
