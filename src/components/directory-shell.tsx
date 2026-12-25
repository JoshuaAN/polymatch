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
      <div className="md:flex min-h-screen">
        <aside className="flex bg-[#102337] text-white md:sticky md:top-0 md:w-[195px] md:h-dvh md:min-h-[380px] shrink-0 md:flex-col items-center md:items-stretch justify-between md:justify-start">
          <Link
            href="/"
            className="mx-2 sm:mx-4 md:ml-[22px] md:mt-[31px] text-[22px] md:text-[28px] font-black tracking-[-.045em] leading-[34px]"
          >
            polymatch
          </Link>
          <GlobalSearch directory={summary ? undefined : title} />
          <nav
            aria-label="Primary"
            className="flex md:flex-col gap-1 md:gap-1.5 font-semibold md:mt-7"
          >
            {(["Teams", "Events"] as const).map((item) => (
              <Link
                key={item}
                aria-current={title === item ? "page" : undefined}
                href={"/" + item.toLowerCase()}
                className="flex items-center h-[46px] px-2 sm:px-3 md:pl-[23px] hover:bg-[#203d58] aria-[current=page]:border-l-4 aria-[current=page]:border-[#7cd6f6] aria-[current=page]:bg-[#24425f] md:aria-[current=page]:pl-[19px]"
              >
                {item}
              </Link>
            ))}
          </nav>
          <div className="hidden md:block mt-auto pb-[26px] pl-[22px] font-mono font-medium">
            <p className="text-xs text-[#a6b5c8]">SEASON</p>
            <p className="mt-[7px] text-2xl font-semibold">2025</p>
            <p className="mt-[21px] text-[13px] leading-[17px] text-[#84c7ff]">
              SAMPLE DATA
            </p>
          </div>
        </aside>
        <main className="min-w-0 flex-1">
          {summary ?? (
            <header className="h-[84px] px-4 md:px-7 border-b border-rule bg-white flex items-center justify-between">
              <h1 className="font-bold pt-[3px] text-[33px] tracking-[-.03em]">
                {title}
              </h1>
              <span className="md:hidden text-xs font-mono text-muted">
                2025 · SAMPLE DATA
              </span>
            </header>
          )}
          {children}
        </main>
      </div>
    </SearchScope>
  );
}
