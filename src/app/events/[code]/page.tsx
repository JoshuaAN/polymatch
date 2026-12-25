import { notFound } from "next/navigation";
import { DirectoryShell } from "@/components/directory-shell";
import { events } from "@/features/events/sample";
import { snapshot } from "@/features/events/snapshot";
import { EventView } from "@/features/events/event-view";

type Props = { params: Promise<{ code: string }> };
export function generateStaticParams() {
  return events.map(({ code }) => ({ code }));
}
async function getEvent({ params }: Props) {
  const { code } = await params;
  return events.find((e) => e.code === code.toUpperCase()) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const event = await getEvent(props);
  return { title: event.name + " · polymatch" };
}
export default async function EventPage(props: Props) {
  const event = await getEvent(props);
  const { games, standings } = snapshot(event);
  const next = games.find((g) => typeof g[4] === "string");
  const completed = games.filter((g) => typeof g[4] !== "string").length;
  const bay = event.code === "CABAY";
  return (
    <DirectoryShell
      title="Events"
      summary={
        <header className="bg-white border-b border-rule flex flex-wrap justify-between items-center gap-4 min-h-[124px] px-4 md:px-7 py-5">
          <div>
            <h1 className="font-bold text-[28px] lg:text-[33px] tracking-[-.03em] leading-tight">
              {event.name}
            </h1>
            <p className="font-mono text-muted text-xs sm:text-sm mt-3 sm:whitespace-pre-wrap">
              {[
                event.location,
                bay ? "Qualifications" : event.dates,
                bay ? "Pacific time" : event.status,
              ].join("   /   ")}
            </p>
          </div>
          <dl className="flex font-mono items-center text-xs text-muted uppercase w-full lg:w-[29.7%] lg:min-w-[245px]">
            {(
              [
                ["Completed", completed],
                ["Next", next?.[0] ?? "—"],
              ] as const
            ).map(([label, value]) => (
              <div
                key={label}
                className="border-l border-rule pl-4 lg:pl-5 w-[30%] lg:w-1/2 py-1.5"
              >
                <dt>{label}</dt>
                <dd
                  className={`font-semibold text-xl lg:text-[26px] leading-8 mt-1.5 ${label === "Next" ? "text-ink" : "text-primary"}`}
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </header>
      }
    >
      <EventView
        key={event.code}
        games={games}
        standings={standings}
        bay={bay}
      />
    </DirectoryShell>
  );
}
