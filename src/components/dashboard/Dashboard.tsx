"use client";

import { useState } from "react";
import { sampleBookings, sampleLeads } from "@/data/dashboard-sample";

const usd = (amount: number) => `$${amount.toFixed(amount % 1 === 0 ? 0 : 2)}`;

// December 2026 starts on a Tuesday and has 31 days.
const FIRST_WEEKDAY = 2;
const DAYS = 31;
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function Dashboard() {
  const [off, setOff] = useState<Set<number>>(new Set([24, 25, 31]));
  const booked = new Set(sampleBookings.map((booking) => Number(booking.date.slice(-2))));

  function toggle(day: number) {
    setOff((current) => {
      const next = new Set(current);
      if (next.has(day)) next.delete(day);
      else next.add(day);
      return next;
    });
  }

  function exportEmails() {
    const rows = ["name,email,source,date", ...sampleLeads.map((lead) => `${lead.name},${lead.email},${lead.source},${lead.date}`)];
    const url = URL.createObjectURL(new Blob([rows.join("\n")], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "leads.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  const cells = [...Array<null>(FIRST_WEEKDAY).fill(null), ...Array.from({ length: DAYS }, (_, i) => i + 1)];
  const depositTotal = sampleBookings.reduce((sum, booking) => sum + booking.depositUsd, 0);

  return (
    <div className="min-h-screen bg-white text-foreground">
      <header className="bg-burgundy-deep text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
          <p className="text-xl font-semibold">Say Yes Medellín</p>
          <p className="rounded-full border border-white/30 px-3 py-1 text-xs text-white/80">Sample data</p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-14 px-5 py-12 sm:px-8">
        <section>
          <h1 className="text-3xl font-light sm:text-4xl">Your <span className="font-semibold">bookings</span></h1>
          <p className="mt-3 text-sm text-muted">
            {sampleBookings.length} upcoming tours. Deposits received so far: {usd(depositTotal)}.
          </p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead className="bg-blush text-xs uppercase tracking-widest text-muted">
                <tr>
                  <th className="px-5 py-3 font-semibold">Date</th>
                  <th className="px-5 py-3 font-semibold">Tour</th>
                  <th className="px-5 py-3 font-semibold">Guest</th>
                  <th className="px-5 py-3 font-semibold">Guests</th>
                  <th className="px-5 py-3 font-semibold">Deposit paid</th>
                  <th className="px-5 py-3 font-semibold">Balance on the day</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {sampleBookings.map((booking) => (
                  <tr key={booking.reference}>
                    <td className="px-5 py-4 font-medium">{booking.date}</td>
                    <td className="px-5 py-4">{booking.tour}</td>
                    <td className="px-5 py-4">{booking.guest}</td>
                    <td className="px-5 py-4">{booking.guests}</td>
                    <td className="px-5 py-4">{usd(booking.depositUsd)}</td>
                    <td className="px-5 py-4">{usd(booking.balanceUsd)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-light sm:text-4xl">Your <span className="font-semibold">calendar</span></h2>
          <p className="mt-3 max-w-xl text-sm text-muted">
            Tap a day to mark it unavailable. Guests cannot book those days. When Google Calendar is connected, this
            stays in sync with it.
          </p>
          <p className="mt-6 text-sm font-semibold">December 2026</p>
          <div className="mt-3 grid max-w-xl grid-cols-7 gap-2">
            {WEEKDAYS.map((day) => (
              <p key={day} className="pb-1 text-center text-xs uppercase tracking-widest text-muted">{day}</p>
            ))}
            {cells.map((day, index) =>
              day === null ? (
                <span key={`empty-${index}`} />
              ) : (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggle(day)}
                  aria-pressed={off.has(day)}
                  className={`aspect-square rounded-xl border text-sm font-medium transition active:scale-95 ${
                    off.has(day)
                      ? "border-burgundy-deep bg-burgundy-deep text-white"
                      : booked.has(day)
                        ? "border-burgundy bg-blush text-burgundy"
                        : "border-line bg-white hover:border-burgundy"
                  }`}
                >
                  {day}
                </button>
              ),
            )}
          </div>
          <p className="mt-4 text-xs text-muted">Dark: unavailable. Pink: has a booking.</p>
        </section>

        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-light sm:text-4xl">Your <span className="font-semibold">guest list</span></h2>
              <p className="mt-3 text-sm text-muted">Everyone who booked or wrote to you, ready for your next offer.</p>
            </div>
            <button type="button" onClick={exportEmails} className="btn-signal rounded-full px-6 py-3 text-sm font-semibold">
              Download emails
            </button>
          </div>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[32rem] text-left text-sm">
              <thead className="bg-blush text-xs uppercase tracking-widest text-muted">
                <tr>
                  <th className="px-5 py-3 font-semibold">Name</th>
                  <th className="px-5 py-3 font-semibold">Email</th>
                  <th className="px-5 py-3 font-semibold">Came from</th>
                  <th className="px-5 py-3 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {sampleLeads.map((lead) => (
                  <tr key={lead.email}>
                    <td className="px-5 py-4 font-medium">{lead.name}</td>
                    <td className="px-5 py-4">{lead.email}</td>
                    <td className="px-5 py-4">{lead.source}</td>
                    <td className="px-5 py-4">{lead.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
