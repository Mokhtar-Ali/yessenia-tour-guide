import type { Booking, Lead } from "@/data/dashboard-sample";
import { sampleRevenue } from "@/data/dashboard-sample";
import { Card, formatDate, StatusBadge, usd } from "./ui";

const TODAY = "2026-11-27";

export function Overview({ bookings, leads, goTo }: { bookings: Booking[]; leads: Lead[]; goTo: (view: string) => void }) {
  const live = bookings.filter((b) => b.status !== "Cancelled");
  const upcoming = live.filter((b) => b.date >= TODAY).sort((a, b) => a.date.localeCompare(b.date));
  const deposits = live.reduce((s, b) => s + b.depositUsd, 0);
  const toCollect = upcoming.filter((b) => b.status === "Deposit paid").reduce((s, b) => s + b.balanceUsd, 0);
  const collected = live.filter((b) => b.status === "Paid in full" || b.status === "Completed").reduce((s, b) => s + b.balanceUsd, 0);
  const max = Math.max(...sampleRevenue.map((r) => r.usd));

  const kpis = [
    { label: "Deposits received", value: usd(deposits), note: `${live.length} bookings` },
    { label: "Balance still to collect", value: usd(toCollect), note: "Cash or PayPal on the day" },
    { label: "Upcoming tours", value: String(upcoming.length), note: upcoming[0] ? `Next: ${formatDate(upcoming[0].date)}` : "None booked" },
    { label: "New leads this week", value: String(leads.filter((l) => l.date >= "2026-11-20").length), note: "Contact form, Instagram, WhatsApp" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm text-muted">Friday, November 27</p>
        <h1 className="mt-1 text-4xl font-light sm:text-6xl">
          Good morning, <span className="font-semibold">Yessenia</span>
        </h1>
        <p className="mt-3 text-sm text-muted">
          You have {upcoming.length} upcoming tours and {usd(toCollect)} in balances to collect.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-3xl border border-line bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">{k.label}</p>
            <p className="mt-3 text-4xl font-light text-burgundy">{k.value}</p>
            <p className="mt-2 text-xs text-muted">{k.note}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Card title="Income by month">
          <div className="flex h-56 items-end gap-3 sm:gap-5" role="img" aria-label="Income by month, sample data">
            {sampleRevenue.map((r) => (
              <div key={r.month} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-xs font-semibold text-burgundy">{usd(r.usd)}</span>
                <div
                  className="w-full rounded-t-xl bg-burgundy transition-all duration-700 hover:bg-burgundy-deep"
                  style={{ height: `${(r.usd / max) * 150}px` }}
                />
                <span className="text-xs text-muted">{r.month}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Next tours" action={<button type="button" onClick={() => goTo("bookings")} className="text-sm font-semibold text-burgundy hover:underline">See all</button>}>
          <ul className="divide-y divide-line">
            {upcoming.slice(0, 4).map((b) => (
              <li key={b.reference} className="flex items-center justify-between gap-3 py-3">
                <div>
                  <p className="text-sm font-semibold">{b.tour}</p>
                  <p className="text-xs text-muted">{formatDate(b.date)} · {b.guests} guests · {b.guest}</p>
                </div>
                <StatusBadge status={b.status} />
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Needs your attention">
          <ul className="space-y-3 text-sm">
            <li className="flex justify-between gap-4 rounded-2xl bg-blush p-4">
              <span>{upcoming.filter((b) => b.status === "Deposit paid").length} bookings have a balance to collect on the day</span>
              <button type="button" onClick={() => goTo("payments")} className="font-semibold text-burgundy hover:underline">View</button>
            </li>
            <li className="flex justify-between gap-4 rounded-2xl bg-blush p-4">
              <span>{leads.filter((l) => l.source !== "Booking").length} leads are waiting for a reply</span>
              <button type="button" onClick={() => goTo("guests")} className="font-semibold text-burgundy hover:underline">Reply</button>
            </li>
            <li className="flex justify-between gap-4 rounded-2xl bg-blush p-4">
              <span>Your cancellation policy has not been reviewed yet</span>
              <button type="button" onClick={() => goTo("settings")} className="font-semibold text-burgundy hover:underline">Review</button>
            </li>
          </ul>
        </Card>
        <Card title="Recent activity">
          <ul className="space-y-3 text-sm">
            <li>New booking: Sample guest 10 booked Medellín Food Tour for Jan 3.</li>
            <li>Sample guest 9 paid the deposit for Guatapé & El Peñón.</li>
            <li>New message from Sample guest 14 about the Coffee Farm in January.</li>
            <li>Sample guest 2 paid the balance by PayPal. Total collected so far: {usd(collected)}.</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
