"use client";

import { useState } from "react";
import type { Lead } from "@/data/dashboard-sample";
import { download, formatDate, GhostButton, PageTitle, toCsv } from "./ui";

const SOURCES = ["All", "Booking", "Contact form", "Instagram link", "WhatsApp"] as const;

export function GuestsView({ leads }: { leads: Lead[] }) {
  const [source, setSource] = useState<(typeof SOURCES)[number]>("All");
  const rows = leads.filter((l) => source === "All" || l.source === source).sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className="space-y-6">
      <PageTitle
        lead="Your"
        word="guests & leads"
        text="Everyone who booked or wrote to you, ready for your next offer."
        action={
          <GhostButton onClick={() => download("leads.csv", toCsv([["name", "email", "source", "date", "note"], ...rows.map((l) => [l.name, l.email, l.source, l.date, l.note])]))}>
            Download emails
          </GhostButton>
        }
      />
      <div className="flex flex-wrap gap-1 rounded-full bg-blush p-1 sm:w-fit">
        {SOURCES.map((s) => (
          <button key={s} type="button" onClick={() => setSource(s)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${source === s ? "bg-burgundy text-white" : "text-burgundy hover:bg-white"}`}>{s}</button>
        ))}
      </div>
      <div className="overflow-x-auto rounded-3xl border border-line">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead className="bg-blush text-xs uppercase tracking-widest text-muted">
            <tr>{["Name", "Email", "Came from", "Date", "Note", ""].map((h) => <th key={h} className="px-5 py-3 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((l) => (
              <tr key={l.email}>
                <td className="px-5 py-4 font-medium">{l.name}</td>
                <td className="px-5 py-4">{l.email}</td>
                <td className="px-5 py-4">{l.source}</td>
                <td className="px-5 py-4">{formatDate(l.date)}</td>
                <td className="px-5 py-4 text-muted">{l.note}</td>
                <td className="px-5 py-4"><a href={`mailto:${l.email}`} className="font-semibold text-burgundy hover:underline">Reply</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
