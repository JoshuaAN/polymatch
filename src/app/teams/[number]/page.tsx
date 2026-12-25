import { notFound } from "next/navigation";
import { teams } from "@/features/teams/sample";
import { Profile } from "@/features/teams/profile";

type Props = { params: Promise<{ number: string }> };
export function generateStaticParams() {
  return teams.map((t) => ({ number: String(t.team) }));
}
async function getTeam({ params }: Props) {
  const { number } = await params;
  return teams.find((t) => String(t.team) === number) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const t = await getTeam(props);
  return { title: `${t.team} · ${t.name} · polymatch` };
}
export default async function TeamPage(props: Props) {
  return <Profile team={await getTeam(props)} />;
}
