"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Days Yessenia has closed. DEMO: stored in this browser (localStorage) so the dashboard calendar and the
 * itinerary builder agree. Replace with her real availability (database or Google Calendar) before launch.
 */
const KEY = "yt-off-days";
const EVENT = "yt-off-days-change";
export const DEFAULT_OFF_DAYS = ["2026-12-24", "2026-12-25", "2026-12-31"];

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT, callback);
  };
}

function snapshot(): string {
  try {
    return window.localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

function parse(raw: string): Set<string> {
  if (!raw) return new Set(DEFAULT_OFF_DAYS);
  try {
    const list: unknown = JSON.parse(raw);
    return new Set(Array.isArray(list) ? list.filter((d): d is string => typeof d === "string") : DEFAULT_OFF_DAYS);
  } catch {
    return new Set(DEFAULT_OFF_DAYS);
  }
}

/** Closed days plus a toggle. The raw string is the snapshot so React sees a stable value between renders. */
export function useOffDays(): [Set<string>, (iso: string) => void] {
  const raw = useSyncExternalStore(subscribe, snapshot, () => "");
  const off = parse(raw);
  const toggle = useCallback((iso: string) => {
    const next = parse(snapshot());
    if (next.has(iso)) next.delete(iso);
    else next.add(iso);
    try {
      window.localStorage.setItem(KEY, JSON.stringify([...next].sort()));
    } catch {
      /* private mode: the change just does not persist */
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return [off, toggle];
}
