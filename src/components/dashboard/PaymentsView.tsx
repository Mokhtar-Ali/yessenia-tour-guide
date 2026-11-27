"use client";

import { useState } from "react";
import type { Booking } from "@/data/dashboard-sample";
import { Card, formatDate, PageTitle, usd } from "./ui";

const TODAY = "2026-11-27";
const THIS_MONTH = TODAY.slice(0, 7);
const PERIODS = [
  { id: "month", label: "This month" },
  { id: "pick", label: "Pick a month" },
  { id: "3m", label: "Last 3 months" },
  { id: "6m", label: "Last 6 months" },
  { id: "year", label: "This year" },
  { id: "all", label: "All time" },
] as const;
type Period = (typeof PERIODS)[number]["id"];

const MONTHS = ["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12", "2027-01"];
const monthName = (ym: string) => new Date(`${ym}-15T12:00:00`).toLocaleDateString("en-US", { month: "long", year: "numeric" });

/** First day (YYYY-MM-01) of the month `back` months before the current one. */
function monthsBack(back: number): string {
  const d = new Date(`${THIS_MONTH}-15T12:00:00`);
  d.setMonth(d.getMonth() - back);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-01`;
}

function inPeriod(date: string, period: Period, picked: string): boolean {
  const ym = date.slice(0, 7);
  switch (period) {
    case "month":
      return ym === THIS_MONTH;
    case "pick":
      return ym === picked;
    case "3m":
      return date >= monthsBack(2) && ym <= THIS_MONTH;
    case "6m":
      return date >= monthsBack(5) && ym <= THIS_MONTH;
    case "year":
      return date.slice(0, 4) === TODAY.slice(0, 4);
    default:
      return true;
  }
}

export function PaymentsView({ bookings }: { bookings: Booking[] }) {
  const [period, setPeriod] = useState<Period>("month");
  const [picked, setPicked] = useState(THIS_MONTH);

  const live = bookings.filter((b) => b.status !== "Cancelled");
  const all = [
    ...live.map((b) => ({ date: b.bookedOn, guest: b.guest, kind: "Deposit", method: "Wompi (card)", amount: b.depositUsd, done: true })),
    ...live.map((b) => ({
      date: b.date,
      guest: b.guest,
      kind: "Balance",
      method: b.balanceMethod ?? "Cash or PayPal",
      amount: b.balanceUsd,
      done: b.status === "Paid in full" || b.status === "Completed",
    })),
  ];
  const rows = all.filter((r) => inPeriod(r.date, period, picked)).sort((a, b) => b.date.localeCompare(a.date));
  const received = rows.filter((r) => r.done).reduce((s, r) => s + r.amount, 0);
  const pending = rows.filter((r) => !r.done).reduce((s, r) => s + r.amount, 0);
  const cancelled = bookings.filter((b) => b.status === "Cancelled" && inPeriod(b.date, period, picked)).length;

  return (
    <div className="space-y-6">
      <PageTitle lead="Your" word="payments" text="Deposits arrive through Wompi. Balances are collected in cash or PayPal when you meet." />

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-1 rounded-3xl bg-blush p-1 sm:rounded-full">
          {PERIODS.map((p) => (
            <button key={p.id} type="button" onClick={() => setPeriod(p.id)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${period === p.id ? "bg-burgundy text-white" : "text-burgundy hover:bg-white"}`}>
              {p.label}
            </button>
          ))}
        </div>
        {period === "pick" && (
          <select value={picked} onChange={(e) => setPicked(e.target.value)} aria-label="Month" className="rounded-full border border-line bg-white px-4 py-2.5 text-sm outline-none focus:border-burgundy">
            {MONTHS.map((m) => <option key={m} value={m}>{monthName(m)}</option>)}
          </select>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card title="Received"><p className="text-4xl font-light text-burgundy">{usd(received)}</p></Card>
        <Card title="Still to collect"><p className="text-4xl font-light text-burgundy">{usd(pending)}</p></Card>
        <Card title="Cancelled bookings"><p className="text-4xl font-light text-burgundy">{cancelled}</p></Card>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-line">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead className="bg-blush text-xs uppercase tracking-widest text-muted">
            <tr>{["Date", "Guest", "Type", "Method", "Amount", "Status"].map((h) => <th key={h} className="px-5 py-3 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((r, i) => (
              <tr key={i}>
                <td className="px-5 py-4">{formatDate(r.date)}</td>
                <td className="px-5 py-4 font-medium">{r.guest}</td>
                <td className="px-5 py-4">{r.kind}</td>
                <td className="px-5 py-4">{r.method}</td>
                <td className="px-5 py-4">{usd(r.amount)}</td>
                <td className="px-5 py-4">{r.done ? "Received" : "Due on the day"}</td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={6} className="px-5 py-10 text-center text-muted">No payments in this period.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
