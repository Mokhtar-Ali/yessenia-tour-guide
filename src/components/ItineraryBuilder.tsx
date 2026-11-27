"use client";

import Image from "next/image";
import { media } from "@/lib/media";
import { useMemo, useState, useSyncExternalStore } from "react";
import { useOffDays } from "@/lib/availability";
import type { Dictionary, Locale } from "@/lib/i18n";
import { formatUsd } from "@/lib/pricing";

type Option = { slug: string; name: string; priceUsd: number };
type Slot = { day?: string; night?: string };

const noopSubscribe = () => () => {};
const todayIso = () => new Date().toISOString().slice(0, 10);
const pad = (n: number) => String(n).padStart(2, "0");

export function ItineraryBuilder({
  locale,
  tours,
  labels,
}: {
  locale: Locale;
  tours: Option[];
  labels: Dictionary["itinerary"];
}) {
  const today = useSyncExternalStore(noopSubscribe, todayIso, () => "");
  const [off] = useOffDays();
  const [monthOffset, setMonthOffset] = useState(0);
  const [plan, setPlan] = useState<Record<string, Slot>>({});
  const [guests, setGuests] = useState(2);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [sentTo, setSentTo] = useState("");
  const [sentName, setSentName] = useState("");

  const loc = locale === "es" ? "es-CO" : "en-US";
  const base = today ? new Date(`${today.slice(0, 7)}-01T12:00:00`) : null;
  const month = base ? new Date(base.getFullYear(), base.getMonth() + monthOffset, 1, 12) : null;

  const weekdays = useMemo(
    () => Array.from({ length: 7 }, (_, i) => new Date(2023, 0, 1 + i).toLocaleDateString(loc, { weekday: "short" })),
    [loc],
  );

  const dates = Object.keys(plan)
    .filter((d) => !off.has(d))
    .sort();
  const byslug = (slug?: string) => tours.find((t) => t.slug === slug);
  const chosen = dates.flatMap((d) => [byslug(plan[d].day), byslug(plan[d].night)]).filter((t): t is Option => Boolean(t));
  const total = chosen.reduce((sum, t) => sum + t.priceUsd, 0);
  const fmt = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString(loc, { weekday: "short", month: "short", day: "numeric" });

  function toggleDay(iso: string) {
    setPlan((cur) => {
      const next = { ...cur };
      if (next[iso]) delete next[iso];
      else next[iso] = {};
      return next;
    });
  }
  const setSlot = (iso: string, part: keyof Slot, slug: string) =>
    setPlan((cur) => ({ ...cur, [iso]: { ...cur[iso], [part]: slug || undefined } }));

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setStatus("sending");
    try {
      const response = await fetch("/api/itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          phone: form.get("phone"),
          guests,
          lang: locale,
          days: dates.map((d) => ({ date: d, day: plan[d].day, night: plan[d].night })),
        }),
      });
      if (!response.ok) {
        setStatus("error");
        return;
      }
      setSentTo(String(form.get("email")));
      setSentName(String(form.get("name")).trim().split(" ")[0]);
      setPlan({});
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const select = "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-burgundy focus:ring-4 focus:ring-burgundy/10";

  const cells = month
    ? [
        ...Array<null>(new Date(month.getFullYear(), month.getMonth(), 1).getDay()).fill(null),
        ...Array.from({ length: new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate() }, (_, i) => i + 1),
      ]
    : [];

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
      <div className="rounded-3xl border border-line bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <button type="button" aria-label={labels.prev} disabled={monthOffset === 0} onClick={() => setMonthOffset(monthOffset - 1)} className="h-10 w-10 rounded-full border border-line text-lg hover:bg-blush disabled:opacity-30">‹</button>
          <p className="text-lg font-semibold capitalize">{month ? month.toLocaleDateString(loc, { month: "long", year: "numeric" }) : " "}</p>
          <button type="button" aria-label={labels.next} disabled={monthOffset >= 8} onClick={() => setMonthOffset(monthOffset + 1)} className="h-10 w-10 rounded-full border border-line text-lg hover:bg-blush disabled:opacity-30">›</button>
        </div>
        <div className="grid min-h-[18rem] grid-cols-7 gap-1.5 sm:gap-2">
          {weekdays.map((w) => (
            <p key={w} className="pb-1 text-center text-xs uppercase tracking-widest text-muted">{w}</p>
          ))}
          {month &&
            cells.map((d, i) => {
              if (d === null) return <span key={`e${i}`} />;
              const iso = `${month.getFullYear()}-${pad(month.getMonth() + 1)}-${pad(d)}`;
              const past = iso <= today;
              const closed = off.has(iso);
              const picked = Boolean(plan[iso]);
              return (
                <button
                  key={iso}
                  type="button"
                  disabled={past || closed}
                  onClick={() => toggleDay(iso)}
                  aria-pressed={picked}
                  aria-label={closed ? `${fmt(iso)}, ${labels.unavailable}` : fmt(iso)}
                  className={`flex aspect-square flex-col items-center justify-center rounded-xl border text-sm font-semibold transition active:scale-95 ${
                    picked
                      ? "border-burgundy bg-burgundy text-white"
                      : closed
                        ? "cursor-not-allowed border-line bg-line/60 text-foreground/40 line-through"
                        : past
                          ? "cursor-not-allowed border-transparent text-foreground/25"
                          : "border-line hover:border-burgundy hover:bg-blush"
                  }`}
                >
                  {d}
                  {closed && <span className="mt-0.5 hidden text-[9px] font-semibold uppercase leading-none no-underline sm:block">{labels.unavailable}</span>}
                </button>
              );
            })}
        </div>
        <p className="mt-4 text-xs text-muted">{labels.legend}</p>
      </div>

      <div className="space-y-4">
        {status === "sent" ? (
          <div className="overflow-hidden rounded-3xl bg-burgundy-deep text-white">
            <div className="relative aspect-[16/10] w-full">
              <Image src={media("about me.jpeg")} alt="Yessenia" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-[50%_25%]" />
              <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep via-burgundy-deep/20 to-transparent" />
            </div>
            <div className="p-8 pt-2">
              <h3 className="font-display text-4xl font-light">{labels.sentTitle.replace("{name}", sentName)}</h3>
              <p className="mt-3 text-white/85">{labels.sentText.replace("{email}", sentTo)}</p>
              <p className="mt-2 text-sm text-white/70">{labels.sentNote}</p>
              <button type="button" onClick={() => setStatus("idle")} className="mt-6 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold hover:bg-white/10">{labels.again}</button>
            </div>
          </div>
        ) : dates.length === 0 ? (
          <p className="rounded-3xl border border-dashed border-burgundy/40 bg-white p-8 text-sm text-muted">{labels.empty}</p>
        ) : (
          dates.map((iso) => (
            <div key={iso} className="rounded-3xl border border-line bg-white p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-semibold capitalize">{fmt(iso)}</h3>
                <button type="button" onClick={() => toggleDay(iso)} className="text-xs font-semibold text-burgundy hover:underline">{labels.remove}</button>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {(["day", "night"] as const).map((part) => (
                  <label key={part} className="block text-xs font-semibold uppercase tracking-widest text-muted">
                    {part === "day" ? labels.day : labels.night}
                    <select value={plan[iso][part] ?? ""} onChange={(e) => setSlot(iso, part, e.target.value)} className={`${select} mt-2 normal-case tracking-normal text-foreground`}>
                      <option value="">{labels.noTour}</option>
                      {tours.map((t) => (
                        <option key={t.slug} value={t.slug}>{t.name} ({formatUsd(t.priceUsd)})</option>
                      ))}
                    </select>
                  </label>
                ))}
              </div>
            </div>
          ))
        )}

        {status !== "sent" && chosen.length > 0 && (
          <div className="rounded-3xl bg-burgundy-deep p-6 text-white">
            <h3 className="text-lg font-semibold">{labels.summaryTitle}</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/85">
              {dates.flatMap((d) =>
                (["day", "night"] as const)
                  .filter((p) => plan[d][p])
                  .map((p) => (
                    <li key={`${d}-${p}`} className="flex justify-between gap-4">
                      <span>{fmt(d)} · {p === "day" ? labels.day : labels.night} · {byslug(plan[d][p])?.name}</span>
                      <span>{formatUsd(byslug(plan[d][p])?.priceUsd ?? 0)}</span>
                    </li>
                  )),
              )}
            </ul>
            <p className="mt-4 flex justify-between border-t border-white/20 pt-4 text-base font-semibold">
              <span>{labels.total}</span>
              <span>{formatUsd(total)}</span>
            </p>
            <form onSubmit={onSubmit} className="mt-5 space-y-3">
              <label className="flex items-center gap-3 text-sm text-white/85">
                {labels.guests}
                <input type="number" min={1} value={guests} onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))} className="w-20 rounded-lg border border-white/30 bg-transparent px-3 py-1.5 text-white outline-none focus:border-white" />
              </label>
              {(
                [
                  ["name", labels.name, "text", "name"],
                  ["email", labels.email, "email", "email"],
                  ["phone", labels.phone, "tel", "tel"],
                ] as const
              ).map(([key, text, type, auto]) => (
                <label key={key} className="block text-xs font-semibold uppercase tracking-widest text-white/70">
                  {text}
                  <input name={key} type={type} required autoComplete={auto} className="mt-1.5 w-full rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-sm normal-case tracking-normal text-white outline-none transition focus:border-white focus:bg-white/15" />
                </label>
              ))}
              <p className="text-xs text-white/60">{labels.note}</p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button type="submit" disabled={status === "sending"} className="btn-signal rounded-full px-6 py-3 text-sm font-semibold disabled:opacity-60">
                  {status === "sending" ? labels.sending : labels.send}
                </button>
                <button type="button" onClick={() => setPlan({})} className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold hover:bg-white/10">{labels.clear}</button>
              </div>
              {status === "error" && <p className="text-sm text-white">{labels.error}</p>}
            </form>
          </div>
        )}
        {status !== "sent" && dates.length === 0 && (
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
            <Image src={media("about me.jpeg")} alt="Yessenia" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-[50%_25%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/85 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-6 right-6 font-display text-2xl text-white sm:text-3xl">{labels.photoCaption}</p>
          </div>
        )}
      </div>
    </div>
  );
}
