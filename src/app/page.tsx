import { DirectoryShell } from "@/components/directory-shell";
import { TeamsDirectory } from "@/features/teams/directory";
export default function TeamsPage() {
  return (
    <DirectoryShell title="Teams">
      <TeamsDirectory />
    </DirectoryShell>
  );
}
