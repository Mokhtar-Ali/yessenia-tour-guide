"use client";

import { calculatePrice } from "@/lib/pricing";
import { PageTitle, usd } from "./ui";

export type TourRow = { slug: string; name: string; priceUsd: number; active: boolean; maxGuests: number };

export function ToursView({ rows, setRows }: { rows: TourRow[]; setRows: (rows: TourRow[]) => void }) {
  const patch = (slug: string, p: Partial<TourRow>) => setRows(rows.map((r) => (r.slug === slug ? { ...r, ...p } : r)));
  return (
    <div className="space-y-6">
      <PageTitle lead="Your" word="tours" text="One price per tour, whatever the group size. Guests pay 20% online and the rest in cash or PayPal." />
      <div className="grid gap-4 lg:grid-cols-2">
        {rows.map((r) => {
          const price = calculatePrice(r.priceUsd);
          return (
            <div key={r.slug} className={`rounded-3xl border border-line bg-white p-6 transition ${r.active ? "" : "opacity-60"}`}>
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-lg font-semibold">{r.name}</h2>
                <label className="flex cursor-pointer items-center gap-2 text-sm">
                  <input type="checkbox" checked={r.active} onChange={(e) => patch(r.slug, { active: e.target.checked })} className="h-4 w-4 accent-[#6d1230]" />
                  Open for booking
                </label>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-4">
                <label className="text-sm">
                  <span className="text-xs font-semibold uppercase tracking-widest text-muted">Price (USD)</span>
                  <input type="number" min={0} value={r.priceUsd} onChange={(e) => patch(r.slug, { priceUsd: Number(e.target.value) || 0 })} className="mt-2 w-full rounded-xl border border-line px-4 py-2.5 outline-none focus:border-burgundy" />
                </label>
                <label className="text-sm">
                  <span className="text-xs font-semibold uppercase tracking-widest text-muted">Max guests</span>
                  <input type="number" min={1} value={r.maxGuests} onChange={(e) => patch(r.slug, { maxGuests: Number(e.target.value) || 1 })} className="mt-2 w-full rounded-xl border border-line px-4 py-2.5 outline-none focus:border-burgundy" />
                </label>
              </div>
              <p className="mt-4 text-sm text-muted">Deposit online: {usd(price.depositUsd)} · Balance on the day: {usd(price.balanceUsd)}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
