import { FinalScore } from "@/components/final-score";
import Link from "next/link";
import { DirectoryShell } from "@/components/directory-shell";

import { events } from "@/features/events/sample";
import type { Team } from "./sample";
import { played } from "./played";
import { metric, signedChange, outcome } from "./format";
import { Trend } from "./trend";
import { trends } from "./trends";
import "./profile.css";

export function Profile({ team: t }: { team: Team }) {
  const count = t.record.split("–").reduce((sum, n) => sum + Number(n), 0);
  const full = t.team === 254;
  const trend = trends[t.team];
  const metrics = [
    ["Global rank", "#" + t.rank],
    ["EPA", metric(t.epa)],
    ["Record (W–L–T)", t.record],
    ["Matches", count],
  ];
  const history = played
    .map((event) => ({
      ...event,
      matches: event.matches.filter(
        ([, r, b]) => r.includes(t.team) || b.includes(t.team),
      ),
    }))
    .filter((e) => e.matches.length);
  const covered = history.flatMap((event) =>
    event.matches.map(([, red, , , r, b]) =>
      outcome(red.includes(t.team), r, b),
    ),
  );
  const conflict = ["Win", "Loss", "Tie"].some(
    (result, i) =>
      covered.filter((value) => value === result).length >
      Number(t.record.split("–")[i]),
  );
  const change = signedChange(t.epa, trend.start[3]);
  const last = trend.values.length * 2;
  return (
    <DirectoryShell
      title="Teams"
      summary={
        <header className="team-summary">
          <div>
            <nav aria-label="Breadcrumb">
              <Link href="/teams" className="text-primary hover:underline">
                Teams
              </Link>{" "}
              / 2025
            </nav>
            <h1>
              {t.team} · {t.name}
            </h1>
          </div>
          <dl>
            {metrics.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
                {label === "EPA" && change !== "—" && (
                  <dd className="delta">{change} since season start</dd>
                )}
              </div>
            ))}
          </dl>
        </header>
      }
    >
      <div className="performance">
        <section>
          <h2>EPA by match</h2>
          <p>
            {count} matches · EPA sampled every second match through M{last}
          </p>
          <Trend values={trend.values} />
        </section>
        <section>
          <h2>Scoring breakdown</h2>
          <table className="profile-table phases">
            <thead>
              <tr>
                {["Phase", "Current", "Start", "Change"].map((label) => (
                  <th scope="col" key={label}>
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[t.auto, t.teleop, t.endgame, t.epa].map((value, i) => {
                const start = trend.start[i];
                return (
                  <tr key={i}>
                    <th scope="row">
                      {["Auto", "Teleop", "Endgame", "Total EPA"][i]}
                    </th>
                    <td>{metric(value)}</td>
                    <td>{metric(start)}</td>
                    <td>{signedChange(value, start)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      </div>
      <div className="match-history">
        {!full && (
          <p className="coverage">
            {covered.length} of {count} season matches in the sample schedule.
            {conflict && " The sample results conflict with the season record."}
          </p>
        )}
        {history.map(({ code, finish, matches }) => {
          const event = events.find((e) => e.code === code)!;
          const results = matches.map(([, red, , , r, b]) =>
            outcome(red.includes(t.team), r, b),
          );
          const record = ["Win", "Loss", "Tie"]
            .map((v) => results.filter((r) => r === v).length)
            .join("–");
          return (
            <section key={code}>
              <header>
                <div>
                  <h2>{event.name}</h2>
                  <p>
                    {event.dates} · {(full && finish) || event.status}
                  </p>
                </div>
                <div className="event-record">
                  <span>Event W–L–T</span>
                  <strong>{record}</strong>
                </div>
                <Link
                  className="text-primary hover:underline"
                  href={`/events/${code}`}
                  aria-label={"View event " + event.name}
                >
                  View event
                </Link>
              </header>
              <div
                className="overflow-x-auto"
                role="region"
                tabIndex={0}
                aria-label={event.name + " matches"}
              >
                <table className="profile-table games">
                  <caption className="sr-only">
                    Played matches with pre-match win predictions and final
                    scores
                  </caption>
                  <colgroup>
                    {[8, 20, 20, 26, 16, 10].map((width, i) => (
                      <col key={i} style={{ width: width + "%" }} />
                    ))}
                  </colgroup>
                  <thead>
                    <tr>
                      <th>Match</th>
                      <th>
                        <span className="red-side">Red</span> alliance
                      </th>
                      <th>
                        <span className="blue-side">Blue</span> alliance
                      </th>
                      <th>Predicted win %</th>
                      <th>Final · Red – Blue</th>
                      <th>{t.team} result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {matches.map(([id, red, blue, chance, r, b], i) => (
                      <tr key={id}>
                        <th scope="row">{id}</th>
                        {[red, blue].map((side, j) => (
                          <td key={j}>
                            <div className="alliance">
                              {side.map((n) => (
                                <span
                                  key={n}
                                  className={
                                    n === t.team ? "viewed" : undefined
                                  }
                                >
                                  {n}
                                </span>
                              ))}
                            </div>
                          </td>
                        ))}
                        <td>
                          <div className="forecast">
                            <span className="red-side">
                              <span className="sr-only">Red </span>
                              {chance}%
                            </span>
                            <span
                              aria-hidden
                              className="flex-1 h-2 rounded-sm overflow-hidden bg-primary"
                            >
                              <span
                                className="block h-full bg-[#bc3345] border-r-2 border-white"
                                style={{ width: chance + "%" }}
                              />
                            </span>
                            <span className="blue-side">
                              <span className="sr-only">Blue </span>
                              {100 - chance}%
                            </span>
                          </div>
                        </td>
                        <td>
                          <FinalScore red={r} blue={b} />
                        </td>
                        <td
                          className={
                            results[i] === "Win"
                              ? "text-[#007566]"
                              : results[i] === "Loss"
                                ? "text-[#b82a39]"
                                : ""
                          }
                        >
                          {results[i]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })}
      </div>
    </DirectoryShell>
  );
}
