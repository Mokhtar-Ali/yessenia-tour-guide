import type { BookingStatus } from "@/data/dashboard-sample";
import { formatUsd } from "@/lib/pricing";

export const usd = formatUsd;

export function formatDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00`);
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

export function toCsv(rows: string[][]): string {
  return rows.map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(",")).join("\n");
}

export function download(filename: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/csv" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

const BADGE: Record<BookingStatus, string> = {
  "Deposit paid": "bg-blush text-burgundy",
  "Paid in full": "bg-burgundy text-white",
  Completed: "bg-line text-foreground/70",
  Cancelled: "bg-line text-foreground/40 line-through",
};

export function StatusBadge({ status }: { status: BookingStatus }) {
  return <span className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${BADGE[status]}`}>{status}</span>;
}

export function Card({ title, action, children, className = "" }: { title?: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-3xl border border-line bg-white p-6 ${className}`}>
      {(title || action) && (
        <div className="mb-5 flex items-center justify-between gap-4">
          {title && <h2 className="text-lg font-semibold">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function PageTitle({ lead, word, text, action }: { lead: string; word: string; text?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl font-light sm:text-4xl">
          {lead} <span className="font-semibold">{word}</span>
        </h1>
        {text && <p className="mt-2 max-w-xl text-sm text-muted">{text}</p>}
      </div>
      {action}
    </div>
  );
}

export function GhostButton(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...props}
      className={`rounded-full border border-burgundy px-5 py-2.5 text-sm font-semibold text-burgundy transition hover:bg-burgundy hover:text-white active:scale-95 ${props.className ?? ""}`}
    />
  );
}
