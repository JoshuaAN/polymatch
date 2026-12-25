// Adapted from shadcn/ui's New York Button and Input for the directory.
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Button({
  className,
  type = "button",
  ...props
}: ComponentProps<"button">) {
  return (
    <button
      type={type}
      data-slot="button"
      className={cn(
        "inline-flex shrink-0 items-center justify-center whitespace-nowrap text-sm font-semibold text-primary transition-colors hover:bg-highlight disabled:pointer-events-none disabled:text-[#758394]",
        className,
      )}
      {...props}
    />
  );
}
export function Input({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      className={cn(
        "h-11 w-full min-w-0 rounded-none border border-[#aebecd] bg-surface px-[15px] text-[15px] placeholder:text-muted",
        className,
      )}
      {...props}
    />
  );
}
