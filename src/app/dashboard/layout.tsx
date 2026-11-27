import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Dashboard | Say Yes Medellín",
  robots: { index: false, follow: false },
};

// The dashboard is its own root layout, separate from the public site in [lang].
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
