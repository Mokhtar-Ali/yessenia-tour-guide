"use client";

import { calculatePrice } from "@/lib/pricing";
import { PageTitle, usd } from "./ui";

export type TourImage = { id: string; name: string; url: string };
/** images[0] is the main photo; the rest form the carousel on the tour page. */
export type TourRow = { slug: string; name: string; priceUsd: number; active: boolean; maxGuests: number; images: TourImage[] };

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
