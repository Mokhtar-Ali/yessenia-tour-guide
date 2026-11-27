"use client";

import { useState } from "react";
import { Card, PageTitle } from "./ui";

export function SettingsView({ policy, setPolicy }: { policy: string; setPolicy: (v: string) => void }) {
  const [saved, setSaved] = useState(false);
  const [notify, setNotify] = useState({ booking: true, message: true, weekly: false });
  return (
    <div className="space-y-6">
      <PageTitle lead="Your" word="settings" />
      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="Business">
          <div className="space-y-4 text-sm">
            {[["Business name", "Say Yes Medellín"], ["WhatsApp number", ""], ["Contact email", ""]].map(([label, value]) => (
              <label key={label} className="block">
                <span className="text-xs font-semibold uppercase tracking-widest text-muted">{label}</span>
                <input defaultValue={value} placeholder={value ? undefined : "[ASK YESSENIA]"} className="mt-2 w-full rounded-xl border border-line px-4 py-2.5 outline-none focus:border-burgundy" />
              </label>
            ))}
          </div>
        </Card>
        <Card title="Payments">
          <ul className="space-y-3 text-sm">
            <li className="flex justify-between"><span>Deposit online</span><span className="font-semibold">20%</span></li>
            <li className="flex justify-between"><span>Online provider</span><span className="font-semibold">Wompi (not connected yet)</span></li>
            <li className="flex justify-between"><span>Balance</span><span className="font-semibold">Cash or PayPal on the day</span></li>
            <li className="flex justify-between"><span>Prices shown to guests</span><span className="font-semibold">USD</span></li>
          </ul>
        </Card>
        <Card title="Cancellation policy" className="xl:col-span-2" action={saved ? <span className="text-sm text-burgundy">Saved</span> : undefined}>
          <p className="mb-3 text-sm text-muted">Guests must accept this and type their name before they pay the deposit.</p>
          <textarea value={policy} onChange={(e) => { setPolicy(e.target.value); setSaved(false); }} rows={5} className="w-full rounded-2xl border border-line p-4 text-sm outline-none focus:border-burgundy" />
          <button type="button" onClick={() => setSaved(true)} className="btn-signal mt-3 rounded-full px-6 py-2.5 text-sm font-semibold">Save policy</button>
        </Card>
        <Card title="Notifications" className="xl:col-span-2">
          <ul className="space-y-3 text-sm">
            {([["booking", "Email me when a booking is paid"], ["message", "Email me when someone writes through the site"], ["weekly", "Send me a summary every Monday"]] as const).map(([key, text]) => (
              <li key={key}>
                <label className="flex cursor-pointer items-center gap-3">
                  <input type="checkbox" checked={notify[key]} onChange={(e) => setNotify({ ...notify, [key]: e.target.checked })} className="h-4 w-4 accent-[#6d1230]" />
                  {text}
                </label>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
