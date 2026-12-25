import type { ReactNode } from "react";

// A stretched, absolutely positioned link can cover the whole viewport
// when WebKit doesn't use the table row as its containing block.
export function DirectoryRow({ children }: { children: ReactNode }) {
  return (
    <tr
      className="cursor-pointer"
      onClick={(event) => {
        if (
          (event.target as HTMLElement).closest("a") ||
          window.getSelection()?.toString()
        )
          return;
        const link = event.currentTarget.querySelector("a");
        if (!link) return;
        if (event.metaKey || event.ctrlKey)
          window.open(link.href, "_blank", "noopener");
        else link.click();
      }}
    >
      {children}
    </tr>
  );
}
