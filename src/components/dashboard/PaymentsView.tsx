import type { Booking } from "@/data/dashboard-sample";
import { Card, formatDate, PageTitle, usd } from "./ui";

export function PaymentsView({ bookings }: { bookings: Booking[] }) {
  const live = bookings.filter((b) => b.status !== "Cancelled");
  const rows = [
    ...live.map((b) => ({ date: b.bookedOn, guest: b.guest, kind: "Deposit", method: "Wompi (card)", amount: b.depositUsd, done: true })),
    ...live.map((b) => ({
      date: b.date,
      guest: b.guest,
      kind: "Balance",
      method: b.balanceMethod ?? "Cash or PayPal",
      amount: b.balanceUsd,
      done: b.status === "Paid in full" || b.status === "Completed",
    })),
  ].sort((a, b) => b.date.localeCompare(a.date));
  const received = rows.filter((r) => r.done).reduce((s, r) => s + r.amount, 0);
  const pending = rows.filter((r) => !r.done).reduce((s, r) => s + r.amount, 0);

  return (
    <div className="space-y-6">
      <PageTitle lead="Your" word="payments" text="Deposits arrive through Wompi. Balances are collected in cash or PayPal when you meet." />
      <div className="grid gap-4 sm:grid-cols-3">
        <Card title="Received"><p className="text-4xl font-light text-burgundy">{usd(received)}</p></Card>
        <Card title="Still to collect"><p className="text-4xl font-light text-burgundy">{usd(pending)}</p></Card>
        <Card title="Cancelled bookings"><p className="text-4xl font-light text-burgundy">{bookings.filter((b) => b.status === "Cancelled").length}</p></Card>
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
          </tbody>
        </table>
      </div>
    </div>
  );
}
