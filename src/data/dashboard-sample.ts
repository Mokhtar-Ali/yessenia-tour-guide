import { tours } from "@/data/tours";

/** Sample data for the dashboard demo. Replace with real bookings and leads once a database is connected. */
export type SampleBooking = {
  reference: string;
  guest: string;
  tour: string;
  date: string;
  guests: number;
  depositUsd: number;
  balanceUsd: number;
  status: "Deposit paid" | "Completed";
};

export type SampleLead = {
  name: string;
  email: string;
  source: string;
  date: string;
};

const price = (index: number) => tours[index % tours.length].priceUsd;
const name = (index: number) => tours[index % tours.length].name.en;

export const sampleBookings: SampleBooking[] = [0, 1, 2, 3].map((i) => ({
  reference: `YT-SAMPLE-${i + 1}`,
  guest: `Sample guest ${i + 1}`,
  tour: name(i),
  date: ["2026-12-03", "2026-12-05", "2026-12-12", "2026-12-19"][i],
  guests: [2, 4, 3, 2][i],
  depositUsd: price(i) * 0.2,
  balanceUsd: price(i) * 0.8,
  status: "Deposit paid",
}));

export const sampleLeads: SampleLead[] = [
  { name: "Sample guest 1", email: "guest1@example.com", source: "Booking", date: "2026-11-20" },
  { name: "Sample guest 2", email: "guest2@example.com", source: "Contact form", date: "2026-11-22" },
  { name: "Sample guest 3", email: "guest3@example.com", source: "Booking", date: "2026-11-24" },
  { name: "Sample guest 4", email: "guest4@example.com", source: "Instagram link", date: "2026-11-25" },
];
