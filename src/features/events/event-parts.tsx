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
export function ScoreBar({ score }: { score: number }) {
  return (
    <div aria-hidden className="w-full h-2 bg-track">
      <div
        className="h-full bg-primary"
        style={{ width: Math.min(100, score * 25) + "%" }}
      />
    </div>
  );
}
