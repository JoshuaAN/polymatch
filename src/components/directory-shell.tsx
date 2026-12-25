import { ThemeToggle } from "./theme-toggle";
import { GlobalSearch, SearchScope } from "@/features/search/global-search";
import Link from "next/link";
import type { ReactNode } from "react";

export function DirectoryShell({
  title,
  summary,
  children,
}: {
  summary?: ReactNode;
  title: "Teams" | "Events";
  children: ReactNode;
}) {
  return (
    <SearchScope>
      <div className="site-bar">
        <div className="site-width">
          <Link href="/" className="wordmark">
            polymatch
          </Link>
          <nav aria-label="Primary">
            {(["Teams", "Events"] as const).map((item) => (
              <Link
                key={item}
                href={"/" + item.toLowerCase()}
                aria-current={title === item ? "page" : undefined}
              >
                {item}
              </Link>
            ))}
          </nav>
          <GlobalSearch directory={summary ? undefined : title} />
          <div className="season">
            <strong>2025</strong>
            <span>Sample data</span>
          </div>
          <ThemeToggle />
        </div>
      </div>
      <main className="site-width">
        {!summary && (
          <p className="mobile-season">2025 · Sample data</p>
        )}
        {summary}
        {children}
      </main>
    </SearchScope>
  );
}
