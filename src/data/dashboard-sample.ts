import { tours } from "@/data/tours";
import { calculatePrice } from "@/lib/pricing";

/** Sample data for the dashboard demo. Replace with real bookings and leads once a database is connected. */
export type BookingStatus = "Deposit paid" | "Paid in full" | "Completed" | "Cancelled";

export type Booking = {
  reference: string;
  guest: string;
  email: string;
  phone: string;
  tourSlug: string;
  tour: string;
  date: string;
  guests: number;
  totalUsd: number;
  depositUsd: number;
  balanceUsd: number;
  status: BookingStatus;
  balanceMethod?: "Cash" | "PayPal";
  bookedOn: string;
  signedBy: string;
  pickup: string;
  notes: string;
};

export type Lead = {
  name: string;
  email: string;
  source: "Booking" | "Contact form" | "Instagram link" | "WhatsApp";
  date: string;
  note: string;
};

function make(
  n: number,
  tourIndex: number,
  date: string,
  guests: number,
  status: BookingStatus,
  bookedOn: string,
  balanceMethod?: "Cash" | "PayPal",
  notes = "",
): Booking {
  const tour = tours[tourIndex % tours.length];
  const price = calculatePrice(tour.priceUsd);
  const guest = `Sample guest ${n}`;
  return {
    reference: `YT-${1000 + n}`,
    guest,
    email: `guest${n}@example.com`,
    phone: "+00 000 000 0000",
    tourSlug: tour.slug,
    tour: tour.name.en,
    date,
    guests,
    totalUsd: price.totalUsd,
    depositUsd: price.depositUsd,
    balanceUsd: price.balanceUsd,
    status,
    balanceMethod,
    bookedOn,
    signedBy: guest,
    pickup: "Hotel in El Poblado",
    notes,
  };
}

export const sampleBookings: Booking[] = [
  make(1, 0, "2026-11-21", 2, "Completed", "2026-11-09", "Cash"),
  make(2, 1, "2026-11-24", 4, "Completed", "2026-11-12", "PayPal"),
  make(3, 0, "2026-12-03", 2, "Deposit paid", "2026-11-20", undefined, "Celebrating an anniversary."),
  make(4, 1, "2026-12-05", 4, "Paid in full", "2026-11-18", "PayPal"),
  make(5, 2, "2026-12-12", 3, "Deposit paid", "2026-11-22"),
  make(6, 3, "2026-12-19", 2, "Deposit paid", "2026-11-25", undefined, "One guest is vegetarian."),
  make(7, 4, "2026-12-20", 5, "Deposit paid", "2026-11-26"),
  make(8, 0, "2026-12-08", 2, "Cancelled", "2026-11-10"),
  make(9, 1, "2026-12-27", 6, "Deposit paid", "2026-11-27"),
  make(10, 3, "2027-01-03", 2, "Deposit paid", "2026-11-27"),
];

export const sampleLeads: Lead[] = [
  { name: "Sample guest 1", email: "guest1@example.com", source: "Booking", date: "2026-11-09", note: "Booked Comuna 13" },
  { name: "Sample guest 2", email: "guest2@example.com", source: "Booking", date: "2026-11-12", note: "Booked Guatapé" },
  { name: "Sample guest 11", email: "guest11@example.com", source: "Contact form", date: "2026-11-22", note: "Asked about a private tour for 8" },
  { name: "Sample guest 12", email: "guest12@example.com", source: "Instagram link", date: "2026-11-23", note: "Came from the reel" },
  { name: "Sample guest 13", email: "guest13@example.com", source: "WhatsApp", date: "2026-11-24", note: "Asked about pickup times" },
  { name: "Sample guest 14", email: "guest14@example.com", source: "Contact form", date: "2026-11-25", note: "Wants Coffee Farm in January" },
  { name: "Sample guest 15", email: "guest15@example.com", source: "Instagram link", date: "2026-11-26", note: "Browsed tours, no booking yet" },
  { name: "Sample guest 3", email: "guest3@example.com", source: "Booking", date: "2026-11-20", note: "Booked Comuna 13" },
];

/** Revenue per month for the overview chart (sample numbers). */
export const sampleRevenue = [
  { month: "Jun", usd: 1180 },
  { month: "Jul", usd: 1460 },
  { month: "Aug", usd: 1920 },
  { month: "Sep", usd: 1640 },
  { month: "Oct", usd: 2310 },
  { month: "Nov", usd: 2760 },
];
