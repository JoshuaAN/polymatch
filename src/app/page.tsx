import Link from "next/link";
import { TeamsDirectory } from "@/features/teams/directory";
import { Preview } from "@/features/teams/preview";

export default function Home() {
  return (
    <div className="md:flex min-h-screen">
      <aside className="flex bg-[#102337] text-white md:sticky md:top-0 md:w-[195px] md:h-dvh md:min-h-[380px] shrink-0 md:flex-col items-center md:items-stretch justify-between md:justify-start">
        <Link
          href="/"
          className="mx-4 md:ml-[22px] md:mt-[31px] text-[22px] md:text-[28px] font-black tracking-[-.045em] leading-[34px]"
        >
          polymatch
        </Link>
        <nav
          aria-label="Primary"
          className="flex md:flex-col gap-1 md:gap-1.5 font-semibold md:mt-[67px]"
        >
          <Link
            aria-current="page"
            href="/teams"
            className="flex items-center h-[46px] px-3 md:pl-[19px] border-l-4 border-[#7cd6f6] bg-[#24425f]"
          >
            Teams
          </Link>
          <Preview
            type="events"
            className="h-[46px] px-3 md:pl-[23px] text-left hover:bg-[#203d58]"
          >
            Events
          </Preview>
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
        <header className="h-[84px] px-4 md:px-7 border-b border-rule bg-white flex items-center justify-between">
          <h1 className="font-bold pt-[3px] text-[33px] tracking-[-.03em]">
            Teams
          </h1>
          <span className="md:hidden text-xs font-mono text-muted">
            2025 · SAMPLE DATA
          </span>
        </header>
        <TeamsDirectory />
      </main>
    </div>
  );
}
