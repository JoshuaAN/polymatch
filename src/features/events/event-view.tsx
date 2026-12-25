"use client";
import { FinalScore } from "@/components/final-score";
import { ScoreBar, TeamNumber } from "./event-parts";
import dynamic from "next/dynamic";
import { useState } from "react";
import {
  createColumnHelper,
  createPaginatedRowModel,
  rowPaginationFeature,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { Preview } from "@/components/preview";
import type { Game, Standing } from "./snapshot";
import "./event.css";

const Charts = dynamic(() => import("./charts"), {
  ssr: false,
  loading: () => <p role="status">Loading charts…</p>,
});
const tabs = ["Matches", "Rankings", "Charts"];
function Alliance({ numbers }: { numbers: number[] }) {
  return (
    <>
      {numbers.map((number, i) => (
        <span key={number}>
          {i > 0 && " · "}
          <TeamNumber number={number} />
        </span>
      ))}
    </>
  );
}
function MatchPreview({
  game,
  action = false,
}: {
  game: Game;
  action?: boolean;
}) {
  const [id, r, b, p, outcome] = game;
  return (
    <Preview
      className={
        action
          ? "event-action font-sans"
          : "font-normal hover:underline hover:text-primary"
      }
      label={`Preview ${id}`}
      title={id.startsWith("Q") ? "Qualification " + Number(id.slice(1)) : id}
      details={[
        ["Red alliance", r.join(" · ")],
        ["Blue alliance", b.join(" · ")],
        ["Red win", p + "%"],
        ["Blue win", 100 - p + "%"],
        typeof outcome === "string"
          ? ["Scheduled", outcome]
          : ["Final score", outcome.join(" – ")],
      ]}
    >
      {action ? "Preview " : ""}
      {id}
    </Preview>
  );
}
function RangeNav({
  labels,
  page,
  select,
  name,
}: {
  labels: string[];
  page: number;
  select: (i: number) => void;
  name: string;
}) {
  return (
    <nav aria-label={name} className="flex flex-wrap ml-auto justify-end gap-1">
      {labels.map((label, i) => (
        <button
          key={label}
          onClick={() => select(i)}
          aria-current={page === i ? "page" : undefined}
          className="event-action px-3 lg:px-6 h-10"
        >
          {label}
        </button>
      ))}
    </nav>
  );
}
function Matches({
  games,
  bay,
  page,
  setPage,
}: {
  games: Game[];
  bay: boolean;
  page: number;
  setPage: (i: number) => void;
}) {
  const next = games.find((g) => typeof g[4] === "string");
  const starts = bay
    ? [0, 5, 15, 25, 35]
    : Array.from({ length: Math.ceil(games.length / 10) }, (_, i) => i * 10);
  const ranges = starts.map((start, i) => games.slice(start, starts[i + 1]));
  const labels = ranges.map((group) =>
    [group[0][0], group[group.length - 1][0]]
      .map((id) => id.replace(/^Q/, ""))
      .join("–"),
  );
  const active = ranges[page];
  return (
    <>
      <p className="event-scroll-note">Scroll for predictions, scores and times →</p>
      <div
        className="event-scroll"
        tabIndex={0}
        role="region"
        aria-label="Match schedule"
      >
        <table className="event-table schedule">
          <caption className="sr-only">
            Match schedule with pre-match probabilities, final scores and
            upcoming start times
          </caption>
          <colgroup>
            <col className="match-id" />
            <col span={2} className="match-alliance" />
            <col className="match-prediction" />
            <col className="match-score" />
            <col />
          </colgroup>
          <thead>
            <tr>
              <th>Match</th>
              <th><span className="text-alliance-red">Red</span> alliance</th>
              <th><span className="text-primary">Blue</span> alliance</th>
              <th>
                <div className="flex justify-between">
                  <span className="text-alliance-red">Red win %</span>
                  <span className="text-primary">Blue win %</span>
                </div>
              </th>
              <th>Score</th>
              <th>{bay ? "Time (PT)" : "Local time"}</th>
            </tr>
          </thead>
          <tbody>
            {active.map((game) => {
              const [id, red, blue, p, result] = game;
              return (
                <tr key={id} className={game === next ? "featured" : ""}>
                  <th scope="row">
                    <div className="flex justify-between items-center">
                      <MatchPreview game={game} />
                      {game === next && (
                        <span className="font-semibold text-xs text-win">
                          Next
                        </span>
                      )}
                    </div>
                  </th>
                  <td>
                    <Alliance numbers={red} />
                  </td>
                  <td>
                    <Alliance numbers={blue} />
                  </td>
                  <td>
                    <div className="flex items-center gap-3 lg:gap-5">
                      <span className="w-9 text-right text-alliance-red">
                        {p}%
                      </span>
                      <div aria-hidden className="bg-primary h-2 flex-1">
                        <div
                          className="h-full bg-alliance-red border-r-2 border-surface"
                          style={{ width: p + "%" }}
                        />
                      </div>
                      <span className="text-primary w-9 text-right">
                        {100 - p}%
                      </span>
                    </div>
                  </td>
                  <td>
                    {typeof result === "string" ? (
                      "—"
                    ) : (
                      <FinalScore red={result[0]} blue={result[1]} />
                    )}
                  </td>
                  <td>{typeof result === "string" ? result : "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="event-footer">
        <span>
          {active[0][0]}–{active[active.length - 1][0].replace(/^Q/, "")} of{" "}
          {games.length}
        </span>
        {next &&
          (active.includes(next) ? (
            <MatchPreview game={next} action />
          ) : (
            <button
              className="event-action font-sans"
              onClick={() =>
                setPage(ranges.findIndex((group) => group.includes(next)))
              }
            >
              Jump to next match · {next[0]}
            </button>
          ))}
        <RangeNav
          name="Match ranges"
          labels={labels}
          page={page}
          select={setPage}
        />
      </div>
      <p className="text-[13px] mt-1.5 text-muted">
        Pre-match win probabilities exclude ties. Completed matches retain their
        original forecast.
      </p>
    </>
  );
}
const features = tableFeatures({
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
});
const helper = createColumnHelper<typeof features, Standing>();
const columns = helper.columns([
  helper.accessor((r) => r[0], { id: "team" }),
  helper.accessor((r) => r[1], { id: "played" }),
  helper.accessor((r) => r[2], { id: "score" }),
]);
function Rankings({ standings }: { standings: Standing[] }) {
  const table = useTable({
    features,
    data: standings,
    columns,
    initialState: { pagination: { pageIndex: 0, pageSize: 10 } },
  });
  const { pageIndex, pageSize } = table.state.pagination;
  const labels = Array.from(
    { length: table.getPageCount() },
    (_, i) =>
      i * pageSize + 1 + "–" + Math.min((i + 1) * pageSize, standings.length),
  );
  if (!standings.length)
    return (
      <p className="text-muted">
        Rankings will appear after qualifications begin.
      </p>
    );
  return (
    <>
      <p className="event-scroll-note">Scroll for ranking scores →</p>
      <div
        className="event-scroll"
        tabIndex={0}
        role="region"
        aria-label="Event rankings"
      >
        <table className="event-table standings">
          <colgroup>
            {[13, 26, 23, 28, 10].map((w) => (
              <col key={w} style={{ width: w + "%" }} />
            ))}
          </colgroup>
          <thead>
            <tr>
              <th>Rank</th>
              <th>Team</th>
              <th>Played</th>
              <th>Ranking score</th>
              <th>RS</th>
            </tr>
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => {
              const [number, count, score] = row.original;
              return (
                <tr key={number}>
                  <td>{row.index + 1}</td>
                  <th scope="row">
                    <TeamNumber number={number} />
                  </th>
                  <td>{count}</td>
                  <td>
                    <ScoreBar score={score} />
                  </td>
                  <td className="font-normal">{score.toFixed(2)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="event-footer">
        <span>
          Ranks {labels[pageIndex]} of {standings.length}
        </span>
        <p className="font-sans">
          RS = ranking points per match. Equal scores follow the event’s
          published order.
        </p>
        <RangeNav
          name="Rank ranges"
          labels={labels}
          page={pageIndex}
          select={(i) => table.setPageIndex(i)}
        />
      </div>
    </>
  );
}
export function EventView({
  games,
  standings,
  bay,
}: {
  games: Game[];
  standings: Standing[];
  bay: boolean;
}) {
  const [tab, setTab] = useState(0);
  const [page, setPage] = useState(bay ? 1 : 0);
  const completed = games.filter((g) => typeof g[4] !== "string");
  return (
    <>
      <div className="event-tabs">
        <div
          role="tablist"
          aria-label="Event views"
          className="flex gap-6"
        >
          {tabs.map((name, i) => (
            <button
              key={name}
              role="tab"
              id={"tab-" + i}
              aria-controls={"panel-" + i}
              aria-selected={tab === i}
              tabIndex={tab === i ? 0 : -1}
              onClick={() => setTab(i)}
              onKeyDown={(e) => {
                const index = (
                  {
                    ArrowLeft: (i + 2) % 3,
                    ArrowRight: (i + 1) % 3,
                    Home: 0,
                    End: 2,
                  } as Record<string, number>
                )[e.key];
                if (index !== undefined) {
                  e.preventDefault();
                  setTab(index);
                  document.getElementById("tab-" + index)?.focus();
                }
              }}
              className="h-11 font-medium text-muted text-sm border-b-2 border-transparent aria-selected:text-primary aria-selected:border-primary hover:text-primary"
            >
              {name}
            </button>
          ))}
        </div>
        <span className="py-2 text-muted text-[13px]">
          {bay
            ? "Through Q11 · Updated 09:35 PT"
            : completed.length
              ? "Through " +
                completed[completed.length - 1][0] +
                " · Sample schedule"
              : "Sample schedule"}
        </span>
      </div>
      {tabs.map((name, i) => (
        <div
          key={name}
          role="tabpanel"
          tabIndex={0}
          hidden={tab !== i}
          id={"panel-" + i}
          aria-labelledby={"tab-" + i}
          className="pt-5 pb-10"
        >
          {i === 0 ? (
            <Matches games={games} bay={bay} page={page} setPage={setPage} />
          ) : i === 1 ? (
            <Rankings standings={standings} />
          ) : tab === 2 ? (
            <Charts games={completed} standings={standings} />
          ) : null}
        </div>
      ))}
    </>
  );
}
