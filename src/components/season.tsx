"use client";

import * as Select from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import { useSyncExternalStore, type ReactNode } from "react";

const sampleYear = "2025";
const years = ["2026", sampleYear, "2024", "2023", "2022"];
const storageKey = "polymatch-season";
let tabYear: string | undefined;

function currentYear() {
  if (tabYear) return tabYear;
  try {
    const saved = sessionStorage.getItem(storageKey);
    if (saved && years.includes(saved)) return saved;
  } catch {
    // Storage may be unavailable in private browsing.
  }
  return sampleYear;
}

function select(value: string) {
  tabYear = value;
  try {
    sessionStorage.setItem(storageKey, value);
  } catch {
    // Keep the in-memory selection when storage is disabled.
  }
  window.dispatchEvent(new Event(storageKey));
}

function subscribe(notify: () => void) {
  window.addEventListener(storageKey, notify);
  return () => window.removeEventListener(storageKey, notify);
}

function useSeason() {
  return useSyncExternalStore(subscribe, currentYear, () => sampleYear);
}

export function SeasonSelector() {
  const year = useSeason();
  return (
    <Select.Root value={year} onValueChange={select}>
      <Select.Trigger className="team-filter season-picker" aria-label="Season">
        <Select.Value>{year}</Select.Value>
        <Select.Icon asChild><ChevronDown size={15} aria-hidden /></Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content position="popper" align="end" sideOffset={5}
          collisionPadding={8} className="team-filter-menu season-menu">
          <Select.Viewport className="p-1">
            {years.map((value) => (
              <Select.Item key={value} value={value} className="team-filter-option">
                <Select.ItemText>{value}</Select.ItemText>
                <Select.ItemIndicator><Check size={16} aria-hidden /></Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}

export function SeasonContent({ children, search = false }: {
  children: ReactNode;
  search?: boolean;
}) {
  const year = useSeason();
  if (year === sampleYear) return children;
  if (search) return null;
  return (
    <section className="directory-heading flex-col pt-6" aria-live="polite">
      <h1>{year} season</h1>
      <p className="text-muted">No team or event data is available for {year}.</p>
      <button className="mt-3 text-primary hover:underline" onClick={() => select(sampleYear)}>
        Return to {sampleYear}
      </button>
    </section>
  );
}
