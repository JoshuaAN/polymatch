"use client";

import { useRef, useId, type ReactNode } from "react";
import { X } from "lucide-react";
export function Preview({
  label,
  title: heading,
  details,
  children,
  className,
}: {
  label: string;
  title: string;
  details: [string, string | number][];
  children: ReactNode;
  className: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null),
    title = useId();
  return (
    <>
      <button
        type="button"
        className={className}
        aria-haspopup="dialog"
        aria-label={label}
        onClick={() => dialog.current?.showModal()}
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={title}
        className="fixed m-auto w-[min(92vw,460px)] p-6 text-left font-sans text-ink bg-surface backdrop:bg-[#10233766] whitespace-normal"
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
          {heading}
        </h2>
        <dl>
          {details.map(([label, value]) => (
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
