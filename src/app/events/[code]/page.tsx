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
        <header className="event-summary">
          <h1>{event.name}</h1>
          <div className="event-meta">
            <p>
              <span className="min-[841px]:hidden">2025 · Sample data · </span>
              {[
                event.location,
                bay ? "Qualifications" : event.dates,
                bay ? "Pacific time" : event.status,
              ].join(" · ")}
            </p>
            <dl>
              <div><dt>Completed</dt><dd>{completed}</dd></div>
              <div><dt>Next</dt><dd>{next?.[0] ?? "—"}</dd></div>
            </dl>
          </div>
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
