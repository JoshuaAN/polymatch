import { played } from "@/features/teams/played";
import { teams } from "@/features/teams/sample";
import type { events } from "./sample";

export type EventInfo = (typeof events)[number];
export type Game = [
  id: string,
  red: number[],
  blue: number[],
  redChance: number,
  outcome: [number, number] | string,
];
export type Standing = [team: number, played: number, rs: number];

// Bay Regional, as published in the sample design. A time means the match hasn't finished.
// prettier-ignore
const baySchedule:Game[]=[
  ["Q01",[254,115,114],[696,2489,3256],64,[162,143]],
  ["Q02",[649,840,3501],[972,751,199],48,[127,132]],
  ["Q03",[2473,4255,4990],[115,114,696],57,[148,153]],
  ["Q04",[2489,3256,649],[840,3501,972],42,[143,126]],
  ["Q05",[751,199,2473],[4255,4990,1323],71,[167,140]],
  ["Q06",[118,4414,100],[604,8,192],62,[151,144]],
  ["Q07",[971,973,846],[1678,766,581],44,[158,165]],
  ["Q08",[1323,3476,8],[100,4414,1868],59,[173,169]],
  ["Q09",[3476,604,192],[971,100,1868],53,[147,150]],
  ["Q10",[118,846,766],[1323,1678,581],38,[141,159]],
  ["Q11",[973,8,604],[4414,192,100],54,[156,142]],
  ["Q12",[254,971,604],[1678,846,100],57,"09:42"],
  ["Q13",[1868,8,4414],[118,766,973],46,"09:50"],
  ["Q14",[1323,581,192],[3476,100,846],63,"09:58"],
  ["Q15",[1678,8,118],[604,192,971],51,"10:06"],
  ["Q16",[1678,766,581],[1323,3476,1868],41,"10:11"],
  ["Q17",[115,114,696],[2489,3256,649],72,"10:16"],
  ["Q18",[840,3501,972],[751,199,2473],58,"10:21"],
  ["Q19",[4255,4990,118],[4414,100,604],39,"10:26"],
  ["Q20",[8,192,971],[973,846,1678],55,"10:31"],
  ["Q21",[766,581,1323],[3476,1868,115],67,"10:36"],
  ["Q22",[114,696,2489],[3256,649,840],43,"10:42"],
  ["Q23",[3501,972,751],[199,2473,4255],29,"10:48"],
  ["Q24",[4990,118,4414],[100,604,8],60,"10:54"],
  ["Q25",[192,971,973],[846,1678,766],47,"11:00"],
  ["Q26",[581,1323,3476],[1868,115,114],68,"11:06"],
  ["Q27",[696,2489,3256],[649,840,3501],45,"11:12"],
  ["Q28",[118,8,1323],[254,1868,766],52,"11:18"],
  ["Q29",[118,4414,100],[604,8,192],76,"12:30"],
  ["Q30",[971,973,846],[1678,766,581],49,"12:36"],
  ["Q31",[1323,3476,1868],[115,114,696],33,"12:42"],
  ["Q32",[2489,3256,649],[840,3501,972],62,"12:48"],
  ["Q33",[751,199,2473],[4255,4990,118],57,"12:54"],
  ["Q34",[4414,100,604],[8,192,971],44,"13:00"],
  ["Q35",[973,846,1678],[766,581,1323],51,"13:06"],
  ["Q36",[3476,1868,115],[114,696,2489],69,"13:12"],
  ["Q37",[3256,649,840],[3501,972,751],35,"13:18"],
  ["Q38",[199,2473,4255],[4990,118,4414],56,"13:24"],
  ["Q39",[100,604,8],[192,971,973],74,"13:30"],
  ["Q40",[846,1678,766],[581,1323,3476],39,"13:36"],
  ["Q41",[1868,115,114],[696,2489,3256],65,"13:42"],
  ["Q42",[649,840,3501],[972,751,199],42,"13:48"],
  ["Q43",[254,3476,973],[581,4414,192],61,"13:54"],
  ["Q44",[604,8,192],[971,973,846],54,"14:00"],
  ["Q45",[1678,766,581],[1323,3476,1868],46,"14:06"]
];
// Keep published order for tied ranking scores.
// prettier-ignore
const bayStandings:Standing[]=[
  [604,3,3.67],
  [1678,2,3.5],
  [971,2,3],
  [4414,3,2.67],
  [1323,3,2.33],
  [846,2,2],
  [254,1,2],
  [100,4,1.75],
  [973,2,1.5],
  [766,2,1.5],
  [118,2,1.5],
  [192,3,1.33],
  [8,3,1.33],
  [581,2,1],
  [3476,2,1],
  [1868,2,1],
  [115,2,1],
  [114,2,1],
  [696,2,1],
  [2489,2,1],
  [3256,2,1],
  [649,2,1],
  [840,2,0.5],
  [3501,2,0.5],
  [972,2,0.5],
  [751,2,0.5],
  [199,2,0.5],
  [2473,2,0],
  [4255,2,0],
  [4990,2,0]
];

// Fixed illustrative fixtures for events without a supplied match list.
// No forecasts or ranking scores here come from an analytical model.
function sampleSchedule(event: EventInfo): Game[] {
  const existing = played.find((e) => e.code === event.code);
  if (existing)
    return existing.matches.map(([id, r, b, p, a, c]) => [id, r, b, p, [a, c]]);
  const seed = Array.from(event.code).reduce(
    (n, ch) => n + ch.charCodeAt(0),
    0,
  );
  const roster = teams.filter((t) => t.team !== 254).map((t) => t.team);
  const finished =
    event.status === "Upcoming" ? 0 : event.status === "Complete" ? 15 : 8;
  return Array.from({ length: 15 }, (_, i) => {
    const ids = Array.from(
      { length: 6 },
      (_, j) =>
        roster[(seed + 6 * i + j + Math.floor(i / 5) * 7) % roster.length],
    );
    const minutes = 540 + 8 * i;
    const time = [Math.floor(minutes / 60), minutes % 60]
      .map((v) => String(v).padStart(2, "0"))
      .join(":");
    return [
      "Q" + String(i + 1).padStart(2, "0"),
      ids.slice(0, 3),
      ids.slice(3),
      28 + ((seed + i * 13) % 45),
      i < finished
        ? [125 + ((seed + i * 7) % 47), 121 + ((seed + i * 13) % 51)]
        : time,
    ];
  });
}
export function snapshot(event: EventInfo) {
  if (event.code === "CABAY")
    return { games: baySchedule, standings: bayStandings };
  const games = sampleSchedule(event);
  const appearances = new Map<number, number>();
  for (const [id, r, b, , result] of games) {
    if (!id.startsWith("Q") || typeof result === "string") continue;
    for (const team of [...r, ...b])
      appearances.set(team, (appearances.get(team) ?? 0) + 1);
  }
  const standings: Standing[] = Array.from(
    appearances,
    ([team, count]) =>
      [team, count, (team % 4) + (count > 1 ? 1 / count : 0)] as Standing,
  );
  standings.sort((a, b) => b[2] - a[2]);
  return { games, standings };
}
