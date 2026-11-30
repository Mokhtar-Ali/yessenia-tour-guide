"use client";

import { useState } from "react";
import { calculatePrice } from "@/lib/pricing";
import { PageTitle, usd } from "./ui";

export type TourImage = { id: string; name: string; url: string };
/** images[0] is the main photo; the rest form the carousel on the tour page. */
export type TourRow = { slug: string; name: string; priceUsd: number; active: boolean; maxGuests: number; images: TourImage[]; custom?: boolean };

export function ToursView({ rows, setRows }: { rows: TourRow[]; setRows: (rows: TourRow[]) => void }) {
  const patch = (slug: string, p: Partial<TourRow>) => setRows(rows.map((r) => (r.slug === slug ? { ...r, ...p } : r)));

  function addImages(row: TourRow, files: FileList | null) {
    if (!files) return;
    // Demo: previews stay in this browser. Real uploads will go to the R2 bucket (presigned PUT) and store the file name.
    const added = Array.from(files)
      .filter((f) => f.type.startsWith("image/"))
      .map((f) => ({ id: `${f.name}-${f.size}-${f.lastModified}`, name: f.name, url: URL.createObjectURL(f) }))
      .filter((img) => !row.images.some((i) => i.id === img.id));
    patch(row.slug, { images: [...row.images, ...added] });
  }
  const makeMain = (row: TourRow, id: string) =>
    patch(row.slug, { images: [...row.images.filter((i) => i.id === id), ...row.images.filter((i) => i.id !== id)] });
  const removeImage = (row: TourRow, id: string) => {
    const gone = row.images.find((i) => i.id === id);
    if (gone) URL.revokeObjectURL(gone.url);
    patch(row.slug, { images: row.images.filter((i) => i.id !== id) });
  };
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState({ name: "", priceUsd: "", maxGuests: "8" });
  const canAdd = draft.name.trim().length > 1 && Number(draft.priceUsd) > 0;
  function addTour(e: React.FormEvent) {
    e.preventDefault();
    if (!canAdd) return;
    // Demo: the new tour lives in this browser only. With the database connected it is saved and appears on the public Tours page.
    const slug = `${draft.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}-${rows.length + 1}`;
    setRows([{ slug, name: draft.name.trim(), priceUsd: Number(draft.priceUsd), active: true, maxGuests: Math.max(1, Number(draft.maxGuests) || 1), images: [], custom: true }, ...rows]);
    setDraft({ name: "", priceUsd: "", maxGuests: "8" });
    setAdding(false);
  }
  const removeTour = (slug: string) => setRows(rows.filter((r) => r.slug !== slug));
  const field = "mt-2 w-full rounded-xl border border-line px-4 py-2.5 outline-none focus:border-burgundy";
  return (
    <div className="space-y-6">
      <PageTitle lead="Your" word="tours" text="One price per tour, whatever the group size. Guests pay 20% online and the rest in cash or PayPal." />
      {adding ? (
        <form onSubmit={addTour} className="rounded-3xl border border-burgundy bg-white p-6">
          <h2 className="text-lg font-semibold">Add a tour</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-[2fr_1fr_1fr]">
            <label className="text-sm"><span className="text-xs font-semibold uppercase tracking-widest text-muted">Tour name</span>
              <input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="Rooftop night out" className={field} autoFocus /></label>
            <label className="text-sm"><span className="text-xs font-semibold uppercase tracking-widest text-muted">Price (USD)</span>
              <input type="number" min={1} value={draft.priceUsd} onChange={(e) => setDraft({ ...draft, priceUsd: e.target.value })} className={field} /></label>
            <label className="text-sm"><span className="text-xs font-semibold uppercase tracking-widest text-muted">Max guests</span>
              <input type="number" min={1} value={draft.maxGuests} onChange={(e) => setDraft({ ...draft, maxGuests: e.target.value })} className={field} /></label>
          </div>
          <p className="mt-3 text-xs text-muted">After saving, add photos on the new card. Description, duration and what is included come next.</p>
          <div className="mt-5 flex gap-3">
            <button type="submit" disabled={!canAdd} className="rounded-full bg-burgundy px-6 py-2.5 text-sm font-semibold text-white transition disabled:opacity-40">Add tour</button>
            <button type="button" onClick={() => setAdding(false)} className="rounded-full border border-line px-6 py-2.5 text-sm font-semibold transition hover:bg-blush">Cancel</button>
          </div>
        </form>
      ) : (
        <button type="button" onClick={() => setAdding(true)} className="rounded-full bg-burgundy px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-burgundy-deep">+ Add a tour</button>
      )}
      <div className="grid gap-4 lg:grid-cols-2">
        {rows.map((r) => {
          const price = calculatePrice(r.priceUsd);
          return (
            <div key={r.slug} className={`rounded-3xl border border-line bg-white p-6 transition ${r.active ? "" : "opacity-60"}`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold">{r.name}</h2>
                  {r.custom && <button type="button" onClick={() => removeTour(r.slug)} className="mt-1 text-xs font-semibold text-burgundy hover:underline">Remove this tour</button>}
                </div>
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
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted">Photos</p>
                <p className="mt-1 text-xs text-muted">The first photo is the main one on the tour card. Add more and guests get a carousel on the tour page.</p>
                <ul className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
                  {r.images.map((img, i) => (
                    <li key={img.id} className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-line bg-blush">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img.url} alt={img.name} className="h-full w-full object-cover" />
                      {i === 0 && <span className="absolute left-2 top-2 rounded-full bg-burgundy px-2 py-0.5 text-[10px] font-semibold text-white">Main</span>}
                      <div className="absolute inset-x-0 bottom-0 flex justify-between gap-1 bg-gradient-to-t from-black/70 to-transparent p-2 text-[11px] font-semibold text-white opacity-100 sm:opacity-0 sm:transition sm:group-hover:opacity-100">
                        {i !== 0 ? <button type="button" onClick={() => makeMain(r, img.id)} className="hover:underline">Make main</button> : <span />}
                        <button type="button" onClick={() => removeImage(r, img.id)} className="hover:underline">Remove</button>
                      </div>
                    </li>
                  ))}
                  <li>
                    <label className="flex aspect-[4/5] cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-burgundy text-center text-xs font-semibold text-burgundy transition hover:bg-blush">
                      <span className="text-2xl leading-none">+</span>
                      {r.images.length === 0 ? "Add main photo" : "Add photos"}
                      <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => { addImages(r, e.target.files); e.target.value = ""; }} />
                    </label>
                  </li>
                </ul>
              </div>
              <p className="mt-4 text-sm text-muted">Deposit online: {usd(price.depositUsd)} · Balance on the day: {usd(price.balanceUsd)}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
