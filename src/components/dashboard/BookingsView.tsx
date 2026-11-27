"use client";

import { useState } from "react";
import type { Booking, BookingStatus } from "@/data/dashboard-sample";
import { Card, download, formatDate, GhostButton, PageTitle, StatusBadge, toCsv, usd } from "./ui";

const FILTERS = ["All", "Upcoming", "Completed", "Cancelled"] as const;

export function BookingsView({ bookings, update }: { bookings: Booking[]; update: (ref: string, patch: Partial<Booking>) => void }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const [confirmCancel, setConfirmCancel] = useState(false);

  const rows = bookings
    .filter((b) =>
      filter === "All" ? true : filter === "Upcoming" ? b.status === "Deposit paid" || b.status === "Paid in full" : b.status === filter,
    )
    .filter((b) => `${b.guest} ${b.tour} ${b.reference}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => a.date.localeCompare(b.date));
  const selected = bookings.find((b) => b.reference === open) ?? null;

  function setStatus(ref: string, status: BookingStatus, balanceMethod?: "Cash" | "PayPal") {
    update(ref, { status, balanceMethod });
    setConfirmCancel(false);
  }

  function exportCsv() {
    download(
      "bookings.csv",
      toCsv([
        ["reference", "date", "tour", "guest", "email", "guests", "total", "deposit", "balance", "status"],
        ...rows.map((b) => [b.reference, b.date, b.tour, b.guest, b.email, String(b.guests), String(b.totalUsd), String(b.depositUsd), String(b.balanceUsd), b.status]),
      ]),
    );
  }

  return (
    <div className="space-y-6">
      <PageTitle lead="Your" word="bookings" text="Every reservation, with the signed policy kept as proof if a guest ever disputes a payment." action={<GhostButton onClick={exportCsv}>Download CSV</GhostButton>} />

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-1 rounded-full bg-blush p-1">
          {FILTERS.map((f) => (
            <button key={f} type="button" onClick={() => setFilter(f)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${filter === f ? "bg-burgundy text-white" : "text-burgundy hover:bg-white"}`}>
              {f}
            </button>
          ))}
        </div>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search guest, tour or reference" className="min-w-[16rem] flex-1 rounded-full border border-line px-5 py-2.5 text-sm outline-none focus:border-burgundy" />
      </div>

      <div className="overflow-x-auto rounded-3xl border border-line">
        <table className="w-full min-w-[46rem] text-left text-sm">
          <thead className="bg-blush text-xs uppercase tracking-widest text-muted">
            <tr>
              {["Date", "Tour", "Guest", "Guests", "Deposit", "Balance", "Status"].map((h) => (
                <th key={h} className="px-5 py-3 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((b) => (
              <tr key={b.reference} onClick={() => { setOpen(b.reference); setConfirmCancel(false); }} className="cursor-pointer transition hover:bg-blush/60">
                <td className="px-5 py-4 font-medium">{formatDate(b.date)}</td>
                <td className="px-5 py-4">{b.tour}</td>
                <td className="px-5 py-4">{b.guest}</td>
                <td className="px-5 py-4">{b.guests}</td>
                <td className="px-5 py-4">{usd(b.depositUsd)}</td>
                <td className="px-5 py-4">{usd(b.balanceUsd)}</td>
                <td className="px-5 py-4"><StatusBadge status={b.status} /></td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={7} className="px-5 py-10 text-center text-muted">No bookings match.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={() => setOpen(null)}>
          <aside onClick={(e) => e.stopPropagation()} className="h-full w-full max-w-md overflow-y-auto bg-white p-7 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted">{selected.reference}</p>
                <h2 className="mt-1 text-2xl font-semibold">{selected.tour}</h2>
                <p className="mt-1 text-sm text-muted">{formatDate(selected.date)} · {selected.guests} guests</p>
              </div>
              <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="h-10 w-10 rounded-full border border-line text-lg hover:bg-blush">✕</button>
            </div>
            <div className="mt-4"><StatusBadge status={selected.status} /></div>

            <Card title="Guest" className="mt-6 !p-5">
              <p className="font-semibold">{selected.guest}</p>
              <a href={`mailto:${selected.email}`} className="text-sm text-burgundy hover:underline">{selected.email}</a>
              <p className="mt-1 text-sm text-muted">{selected.phone}</p>
              <p className="mt-3 text-sm">Pickup: {selected.pickup}</p>
              {selected.notes && <p className="mt-2 rounded-xl bg-blush p-3 text-sm">{selected.notes}</p>}
            </Card>

            <Card title="Payment" className="mt-4 !p-5">
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between"><dt className="text-muted">Tour price</dt><dd>{usd(selected.totalUsd)}</dd></div>
                <div className="flex justify-between"><dt className="text-muted">Deposit (20%, paid online)</dt><dd>{usd(selected.depositUsd)}</dd></div>
                <div className="flex justify-between font-semibold"><dt>Balance</dt><dd>{usd(selected.balanceUsd)}</dd></div>
                {selected.balanceMethod && <div className="flex justify-between"><dt className="text-muted">Collected by</dt><dd>{selected.balanceMethod}</dd></div>}
              </dl>
            </Card>

            <Card title="Signed policy" className="mt-4 !p-5">
              <p className="text-sm">Accepted by <span className="font-semibold italic">{selected.signedBy}</span> when booking on {formatDate(selected.bookedOn)}. Keep this if a guest disputes the deposit.</p>
            </Card>

            <div className="mt-6 flex flex-wrap gap-3">
              {selected.status === "Deposit paid" && (
                <>
                  <button type="button" onClick={() => setStatus(selected.reference, "Paid in full", "Cash")} className="btn-signal rounded-full px-5 py-2.5 text-sm font-semibold">Balance paid in cash</button>
                  <GhostButton onClick={() => setStatus(selected.reference, "Paid in full", "PayPal")}>Balance paid by PayPal</GhostButton>
                </>
              )}
              {selected.status === "Paid in full" && (
                <button type="button" onClick={() => setStatus(selected.reference, "Completed", selected.balanceMethod)} className="btn-signal rounded-full px-5 py-2.5 text-sm font-semibold">Mark tour completed</button>
              )}
              {(selected.status === "Deposit paid" || selected.status === "Paid in full") &&
                (confirmCancel ? (
                  <GhostButton onClick={() => setStatus(selected.reference, "Cancelled")}>Yes, cancel this booking</GhostButton>
                ) : (
                  <GhostButton onClick={() => setConfirmCancel(true)}>Cancel booking</GhostButton>
                ))}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
