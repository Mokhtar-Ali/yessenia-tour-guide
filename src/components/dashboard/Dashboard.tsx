"use client";

import { useState } from "react";
import { sampleBookings, sampleLeads, type Booking } from "@/data/dashboard-sample";
import { tours } from "@/data/tours";
import { BookingsView } from "./BookingsView";
import { CalendarView } from "./CalendarView";
import { GuestsView } from "./GuestsView";
import { Overview } from "./Overview";
import { PaymentsView } from "./PaymentsView";
import { SettingsView } from "./SettingsView";
import { ToursView, type TourRow } from "./ToursView";

const NAV = [
  { id: "overview", label: "Overview" },
  { id: "bookings", label: "Bookings" },
  { id: "calendar", label: "Calendar" },
  { id: "tours", label: "Tours" },
  { id: "guests", label: "Guests & leads" },
  { id: "payments", label: "Payments" },
  { id: "settings", label: "Settings" },
] as const;

export function Dashboard() {
  const [view, setView] = useState<string>("overview");
  const [bookings, setBookings] = useState<Booking[]>(sampleBookings);
  const [off, setOff] = useState<Set<string>>(new Set(["2026-12-24", "2026-12-25", "2026-12-31"]));
  const [tourRows, setTourRows] = useState<TourRow[]>(
    tours.map((t) => ({ slug: t.slug, name: t.name.en, priceUsd: t.priceUsd, active: true, maxGuests: 8, images: [] })),
  );
  const [policy, setPolicy] = useState("[ASK YESSENIA: cancellation and refund terms]");

  const update = (ref: string, patch: Partial<Booking>) =>
    setBookings((cur) => cur.map((b) => (b.reference === ref ? { ...b, ...patch } : b)));
  const toggle = (iso: string) =>
    setOff((cur) => {
      const next = new Set(cur);
      if (next.has(iso)) next.delete(iso);
      else next.add(iso);
      return next;
    });

  return (
    <div className="min-h-screen bg-[#fbf7f8] text-foreground lg:flex">
      <aside className="bg-burgundy-deep text-white lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0">
        <div className="flex items-center justify-between px-5 py-5 lg:block lg:px-7 lg:py-8">
          <p className="font-display text-2xl font-semibold">Say Yes Medellín</p>
          <p className="rounded-full border border-white/30 px-3 py-1 text-xs text-white/80 lg:mt-3 lg:inline-block">Sample data</p>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:px-4 lg:pb-0">
          {NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              className={`whitespace-nowrap rounded-xl px-4 py-2.5 text-left text-sm font-semibold transition ${
                view === item.id ? "bg-white text-burgundy-deep" : "text-white/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="min-w-0 flex-1 px-5 py-8 sm:px-10 lg:py-12">
        <div className="mx-auto max-w-6xl">
          {view === "overview" && <Overview bookings={bookings} leads={sampleLeads} goTo={setView} />}
          {view === "bookings" && <BookingsView bookings={bookings} update={update} />}
          {view === "calendar" && <CalendarView bookings={bookings} off={off} toggle={toggle} />}
          {view === "tours" && <ToursView rows={tourRows} setRows={setTourRows} />}
          {view === "guests" && <GuestsView leads={sampleLeads} />}
          {view === "payments" && <PaymentsView bookings={bookings} />}
          {view === "settings" && <SettingsView policy={policy} setPolicy={setPolicy} />}
        </div>
      </main>
    </div>
  );
}
