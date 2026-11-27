import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { getTour } from "@/data/tours";

type Payload = {
  name?: string;
  email?: string;
  phone?: string;
  guests?: number;
  lang?: string;
  days?: { date?: string; day?: string; night?: string }[];
};

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name = body.name?.trim();
  const email = body.email?.trim();
  const phone = body.phone?.trim();
  const guests = Number(body.guests);
  if (!name || !phone || !email || !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json({ error: "Name, a valid email and a phone number are required" }, { status: 400 });
  }
  if (!Number.isInteger(guests) || guests < 1 || guests > 50) {
    return NextResponse.json({ error: "Invalid guest count" }, { status: 400 });
  }

  // Rebuild the itinerary from the tour data so prices and names are never taken from the browser.
  const items: { date: string; part: "day" | "night"; tour: string; priceUsd: number }[] = [];
  for (const entry of body.days ?? []) {
    const date = entry.date ?? "";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(new Date(`${date}T12:00:00`).getTime())) {
      return NextResponse.json({ error: "Invalid date" }, { status: 400 });
    }
    for (const part of ["day", "night"] as const) {
      const slug = entry[part];
      if (!slug) continue;
      const tour = getTour(slug);
      if (!tour) return NextResponse.json({ error: "Unknown tour" }, { status: 400 });
      items.push({ date, part, tour: tour.name.en, priceUsd: tour.priceUsd });
    }
  }
  if (items.length === 0) return NextResponse.json({ error: "Add at least one tour" }, { status: 400 });

  const reference = `IT-${Date.now().toString(36).toUpperCase()}-${randomBytes(2).toString("hex").toUpperCase()}`;
  const totalUsd = items.reduce((sum, item) => sum + item.priceUsd, 0);

  // TODO: email this itinerary to Yessenia (Resend), send the guest a copy, and save the lead.
  // Also check each date against her real availability (database or Google Calendar) before accepting it.
  console.log("[itinerary] request", { reference, name, email, phone, guests, totalUsd, items });

  return NextResponse.json({ ok: true, reference });
}
