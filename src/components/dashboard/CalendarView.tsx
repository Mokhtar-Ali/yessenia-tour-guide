"use client";

import { useState } from "react";
import type { Booking } from "@/data/dashboard-sample";
import { formatDate, GhostButton, PageTitle, StatusBadge } from "./ui";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  { y: 2026, m: 10 },
  { y: 2026, m: 11 },
  { y: 2027, m: 0 },
  { y: 2027, m: 1 },
];
const pad = (n: number) => String(n).padStart(2, "0");

export function CalendarView({ bookings, off, toggle }: { bookings: Booking[]; off: Set<string>; toggle: (iso: string) => void }) {
  const [idx, setIdx] = useState(1);
  const [selected, setSelected] = useState<string | null>(null);
  const { y, m } = MONTHS[idx];
  const first = new Date(y, m, 1).getDay();
  const days = new Date(y, m + 1, 0).getDate();
  const label = new Date(y, m, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const cells = [...Array<null>(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  const iso = (d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
  const live = bookings.filter((b) => b.status !== "Cancelled");
  const onDay = (d: string) => live.filter((b) => b.date === d);
  const dayBookings = selected ? onDay(selected) : [];

  return (
    <div className="space-y-6">
      <PageTitle lead="Your" word="calendar" text="Tap a day to open or close it. Guests cannot book closed days. Google Calendar sync will keep this in line with your own diary." action={<GhostButton disabled className="opacity-60">Connect Google Calendar</GhostButton>} />

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="rounded-3xl border border-line bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <button type="button" aria-label="Previous month" disabled={idx === 0} onClick={() => setIdx(idx - 1)} className="h-10 w-10 rounded-full border border-line hover:bg-blush disabled:opacity-30">‹</button>
            <p className="text-lg font-semibold">{label}</p>
            <button type="button" aria-label="Next month" disabled={idx === MONTHS.length - 1} onClick={() => setIdx(idx + 1)} className="h-10 w-10 rounded-full border border-line hover:bg-blush disabled:opacity-30">›</button>
          </div>
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {WEEKDAYS.map((d) => <p key={d} className="pb-1 text-center text-xs uppercase tracking-widest text-muted">{d}</p>)}
            {cells.map((d, i) => {
              if (d === null) return <span key={`e${i}`} />;
              const key = iso(d);
              const b = onDay(key);
              const closed = off.has(key);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelected(key)}
                  className={`flex aspect-square flex-col items-start justify-between rounded-xl border p-1.5 text-left text-xs font-medium transition active:scale-95 sm:p-2 sm:text-sm ${
                    closed ? "border-burgundy-deep bg-burgundy-deep text-white" : b.length ? "border-burgundy bg-blush text-burgundy" : "border-line hover:border-burgundy"
                  } ${selected === key ? "ring-2 ring-burgundy ring-offset-2" : ""}`}
                >
                  <span>{d}</span>
                  {b.length > 0 && <span className="hidden text-[10px] font-semibold leading-tight sm:block">{b.length} tour{b.length > 1 ? "s" : ""}</span>}
                </button>
              );
            })}
          </div>
          <p className="mt-4 text-xs text-muted">Dark: closed to guests. Pink: has a booking.</p>
        </div>

        <div className="rounded-3xl border border-line bg-white p-6">
          {selected ? (
            <>
              <h2 className="text-lg font-semibold">{formatDate(selected)}</h2>
              <button type="button" onClick={() => toggle(selected)} className="btn-signal mt-3 rounded-full px-5 py-2.5 text-sm font-semibold">
                {off.has(selected) ? "Open this day" : "Close this day"}
              </button>
              <ul className="mt-5 divide-y divide-line">
                {dayBookings.map((b) => (
                  <li key={b.reference} className="py-3">
                    <p className="text-sm font-semibold">{b.tour}</p>
                    <p className="text-xs text-muted">{b.guest} · {b.guests} guests · {b.pickup}</p>
                    <div className="mt-2"><StatusBadge status={b.status} /></div>
                  </li>
                ))}
                {dayBookings.length === 0 && <li className="py-3 text-sm text-muted">No tours booked this day.</li>}
              </ul>
            </>
          ) : (
            <p className="text-sm text-muted">Pick a day to see its tours or to close it.</p>
          )}
        </div>
      </div>
    </div>
  );
}
