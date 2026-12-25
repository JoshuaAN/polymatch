import Link from "next/link";
import { DirectoryShell } from "@/components/directory-shell";
import { Preview } from "@/components/preview";
import { events } from "@/features/events/sample";
import type { Team } from "./sample";
import { played } from "./played";
import { Trend } from "./trend";
import { trends } from "./trends";
import "./profile.css";

export function Profile({ team: t }: { team: Team }) {
  const count = t.record.split("–").reduce((sum, n) => sum + Number(n), 0);
  const full = t.team === 254;
  const trend = trends[t.team];
  const metrics = [
    ["Global rank", "#" + t.rank],
    ["EPA", t.epa.toFixed(1)],
    ["W–L–T", t.record],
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
  return (
    <DirectoryShell
      title="Teams"
      summary={
        <header className="grid min-h-[124px] gap-y-4 border-b border-rule bg-white px-4 py-5 md:pl-7 md:pr-[30px] xl:grid-cols-[46.4%_1fr] xl:pt-6">
          <div className="xl:pr-5">
            <div className="flex items-center justify-between font-mono text-muted">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-3 text-sm font-medium leading-[18px]"
              >
                <Link href="/teams" className="text-primary hover:underline">
                  Teams
                </Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page" className="font-semibold">
                  Team {t.team}
                </span>
              </nav>
              <span className="text-[10px] sm:text-xs md:hidden">
                2025 · SAMPLE DATA
              </span>
            </div>
            <h1 className="mt-[9px] text-[28px] font-bold leading-tight tracking-[-.035em] sm:text-4xl sm:leading-[44px]">
              {t.name}
            </h1>
          </div>
          <dl className="flex justify-between text-right font-mono xl:grid xl:grid-cols-[minmax(max-content,84fr)_155fr_216fr_181fr] xl:pt-1">
            {metrics.map(([label, value]) => (
              <div key={label}>
                <dt className="whitespace-nowrap text-[10px] font-medium uppercase tracking-[.04em] text-muted sm:text-xs">
                  {label}
                </dt>
                <dd
                  className={`mt-1 text-base font-semibold sm:text-[28px] sm:leading-9 xl:mt-2.5 ${label === "EPA" ? "text-primary" : ""}`}
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </header>
      }
    >
      <div className="grid xl:grid-cols-[62.75%_1fr] border-b border-rule">
        <section className="min-w-0 px-4 md:px-7 pt-6 pb-6 xl:border-r border-rule">
          <div className="profile-title">
            <h2>EPA by match</h2>
            <span>2025 / THROUGH M{trend.values.length * 2}</span>
          </div>
          <p className="text-[13px] text-muted font-mono mt-3">
            Season trend　 /　 Every second match
          </p>
          <Trend values={trend.values} />
        </section>
        <section className="px-4 md:px-7 pt-6 pb-6">
          <div className="profile-title">
            <h2>Scoring statistics</h2>
            <span>Expected points added</span>
          </div>
          <table className="profile-table phases mt-8">
            <thead>
              <tr>
                {["Phase", "Now", "Start", "Change"].map((h) => (
                  <th key={h}>{h}</th>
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
                    <td>{value.toFixed(1)}</td>
                    <td>{start.toFixed(1)}</td>
                    <td className="text-[#007566]">
                      {(value >= start ? "+" : "") + (value - start).toFixed(1)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      </div>
      <div className="px-4 md:pl-7 md:pr-[30px] pb-14">
        {!full && (
          <p className="py-6 text-muted">
            {history.length
              ? "Only matches included in the sample schedule are shown."
              : "No played matches are available for this sample team."}
          </p>
        )}
        {history.map(({ code, finish, matches }) => {
          const event = events.find((e) => e.code === code)!;
          const results = matches.map(([, red, , , r, b]) =>
            r === b ? "Tie" : red.includes(t.team) === r > b ? "Win" : "Loss",
          );
          const record = ["Win", "Loss", "Tie"]
            .map((v) => results.filter((r) => r === v).length)
            .join("–");
          return (
            <section
              key={code}
              className="border-t-2 border-[#a9b8c7] mb-10 last:mb-0"
            >
              <header className="flex items-center gap-3 min-h-[81px] py-2">
                <div className="mr-auto">
                  <h2 className="font-bold text-lg sm:text-[22px]">
                    {event.name}
                  </h2>
                  <p className="text-muted text-sm mt-1 whitespace-pre-wrap">
                    {event.dates} / {(full && finish) || event.status}
                  </p>
                </div>
                {code === "CABAY" && (
                  <Preview
                    className="text-primary underline text-sm whitespace-nowrap"
                    label={"View event " + event.name}
                    title={event.name}
                    details={[
                      ["Location", event.location],
                      ["Dates", event.dates],
                      ["Status", event.status],
                    ]}
                  >
                    View event
                  </Preview>
                )}
                <div className="font-mono text-right sm:w-[14%] sm:pr-5">
                  <p className="text-xs text-muted">W–L–T</p>
                  <p className="font-semibold sm:text-[21px]">{record}</p>
                </div>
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
                    {[10.6, 21, 19.2, 25.7, 12.5, 11].map((width, i) => (
                      <col key={i} style={{ width: width + "%" }} />
                    ))}
                  </colgroup>
                  <thead>
                    <tr>
                      <th>Match</th>
                      <th>Red alliance</th>
                      <th>Blue alliance</th>
                      <th>
                        <div className="flex justify-between">
                          <span className="text-[#b82a39]">Red win %</span>
                          <span className="text-primary">Blue win %</span>
                        </div>
                      </th>
                      <th>Red – Blue</th>
                      <th>{t.team} result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {matches.map(([id, red, blue, chance, r, b], i) => (
                      <tr key={id}>
                        <th scope="row">{id}</th>
                        {[red, blue].map((side, j) => (
                          <td key={j}>
                            <div className="flex justify-between">
                              {side.map((n) => (
                                <span
                                  key={n}
                                  className={`w-11 text-center py-0.5 ${n === t.team ? "bg-[#c2f0e3] text-[#004a40] font-semibold" : ""}`}
                                >
                                  {n}
                                </span>
                              ))}
                            </div>
                          </td>
                        ))}
                        <td>
                          <div className="flex items-center gap-3">
                            <span className="text-[#b82a39] w-10 text-center">
                              {chance}%
                            </span>
                            <span aria-hidden className="flex-1 h-2 bg-primary">
                              <span
                                className="block h-full bg-[#bc3345] border-r-2 border-white"
                                style={{ width: chance + "%" }}
                              />
                            </span>
                            <span className="text-primary w-10 text-center">
                              {100 - chance}%
                            </span>
                          </div>
                        </td>
                        <td>
                          {r} – {b}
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
