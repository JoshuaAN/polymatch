"use client";

import { useRef, useId, type ReactNode } from "react";
import { X } from "lucide-react";
import { teams } from "./sample";

export function Preview({
  type,
  children,
  className,
}: {
  type: "events" | "team";
  children: ReactNode;
  className: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null),
    title = useId();
  const team = teams.find((t) => t.team === 254)!;
  return (
    <>
      <button
        type="button"
        className={className}
        aria-haspopup="dialog"
        aria-label={
          type === "team" ? "View Team 254, The Cheesy Poofs" : undefined
        }
        onClick={() => dialog.current?.showModal()}
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={title}
        className="fixed m-auto w-[min(92vw,460px)] p-6 text-left font-sans text-ink bg-white backdrop:bg-[#10233766] whitespace-normal"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-muted">
            2025 · SAMPLE DATA
          </span>
          <button
            type="button"
            className="p-2"
            onClick={() => dialog.current?.close()}
            aria-label="Close preview"
          >
            <X size={18} />
          </button>
        </div>
        <h2 id={title} className="text-2xl font-bold my-4">
          {type === "events" ? "Events" : team.team + " · " + team.name}
        </h2>
        <dl>
          {(type === "events"
            ? [
                ["Bay Regional", "Apr 05"],
                ["Silicon Valley Regional", "Mar 27–30"],
                ["Sacramento Regional", "Mar 13–16"],
              ]
            : [
                ["Global rank", "#" + team.rank],
                ["EPA", team.epa],
                ["Record", team.record],
              ]
          ).map(([label, value]) => (
            <div
              key={label}
              className="flex justify-between gap-3 py-4 border-t border-rule"
            >
              <dt>{label}</dt>
              <dd className="font-mono">{value}</dd>
            </div>
          ))}
        </dl>
      </dialog>
    </>
  );
}
