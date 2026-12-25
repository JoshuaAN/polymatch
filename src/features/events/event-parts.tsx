import Link from "next/link";
import { teams } from "@/features/teams/sample";
const knownTeams = new Set(teams.map((t) => t.team));
export function TeamNumber({ number }: { number: number }) {
  return knownTeams.has(number) ? (
    <Link
      className="hover:text-primary hover:underline"
      href={`/teams/${number}`}
    >
      {number}
    </Link>
  ) : (
    <>{number}</>
  );
}
export function ScoreBar({
  score,
  highlight = false,
}: {
  score: number;
  highlight?: boolean;
}) {
  return (
    <div aria-hidden className="w-full h-2.5 bg-[#e6ecf2]">
      <div
        className={highlight ? "h-full bg-primary" : "h-full bg-[#506c88]"}
        style={{ width: Math.min(100, score * 25) + "%" }}
      />
    </div>
  );
}
