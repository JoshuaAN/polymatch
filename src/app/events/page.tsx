import { DirectoryShell } from "@/components/directory-shell";
import { EventsDirectory } from "@/features/events/directory";
export const metadata = { title: "Events · polymatch" };
export default function EventsPage() {
  return (
    <DirectoryShell title="Events">
      <EventsDirectory />
    </DirectoryShell>
  );
}
