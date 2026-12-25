import { useLayoutEffect, useRef, type ReactNode } from "react";

export function useDirectoryScroll(rows: readonly unknown[], sorting: readonly unknown[]) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (ref.current) ref.current.scrollTop = 0;
  }, [rows, sorting]);
  return ref;
}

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
