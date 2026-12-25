import Link from "next/link";
import { useEffect, useRef } from "react";
import { useChartColors } from "@/components/chart-colors";
import { init, use as registerCharts } from "echarts/core";
import { LineChart } from "echarts/charts";
import { GridComponent, TooltipComponent } from "echarts/components";
import { SVGRenderer } from "echarts/renderers";
import type { Game, Standing } from "./snapshot";
import { ScoreBar, TeamNumber } from "./event-parts";
registerCharts([LineChart, GridComponent, TooltipComponent, SVGRenderer]);
function AlliancePlot({ games }: { games: Game[] }) {
  const palette = useChartColors();
  const host = useRef<HTMLDivElement>(null);
  const recent = games
    .filter((g) => g[0].startsWith("Q") && typeof g[4] !== "string")
    .slice(-6);
  const scores = recent.map((g) => g[4] as number[]);
  useEffect(() => {
    if (!host.current) return;
    const el = host.current;
    const chart = init(el, undefined, { renderer: "svg" });
    const low = Math.floor((Math.min(...scores.flat()) - 5) / 5) * 5;
    const high = Math.ceil((Math.max(...scores.flat()) + 5) / 5) * 5;
    chart.setOption({
      animation: false,
      media: [
        {
          query: { maxWidth: 439 },
          option: {
            grid: { left: 62, right: 18 },
            xAxis: { axisLabel: { fontSize: 11 } },
            yAxis: { axisLabel: { fontSize: 11, margin: 10 } },
          },
        },
      ],
      grid: { left: 90, right: 30, top: 12, bottom: 48 },
      textStyle: {
        fontFamily: getComputedStyle(el).getPropertyValue("--inter"),
        color: palette.muted,
        fontSize: 13,
        fontWeight: 500,
      },
      tooltip: {
        trigger: "axis", confine: true, renderMode: "richText",
        backgroundColor: palette.surface, textStyle: { color: palette.ink },
      },
      xAxis: {
        type: "category",
        boundaryGap: false,
        data: recent.map((g) => g[0]),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { margin: 20, color: palette.ink, fontSize: 14, interval: 0 },
        splitLine: { show: true, lineStyle: { color: palette.grid } },
      },
      yAxis: {
        min: low,
        max: high,
        interval: high - low <= 50 ? 5 : 10,
        axisLabel: { margin: 18, fontSize: 13 },
        splitLine: { lineStyle: { color: palette.grid } },
      },
      series: ["Red", "Blue"].map((name, i) => ({
        name,
        type: "line",
        data: scores.map((s) => s[i]),
        symbol: i ? "rect" : "circle",
        symbolSize: 10,
        color: i ? palette.blue : palette.red,
        lineStyle: { width: 3, type: i ? "dashed" : "solid" },
      })),
    });
    const watcher = new ResizeObserver(() => chart.resize());
    watcher.observe(el);
    return () => {
      watcher.disconnect();
      chart.dispose();
    };
  }, [recent, scores, palette]);
  if (!recent.length)
    return (
      <p className="text-muted mt-8">
        Scores will appear after the first qualification match.
      </p>
    );
  return (
    <div
      className="overflow-x-auto"
      role="region"
      aria-label="Alliance scores"
      tabIndex={0}
    >
      <div className="min-w-[280px] @container">
        <div
          className="h-[265px] @[440px]:h-[393px] mt-7"
          ref={host}
          aria-hidden
        />
        <table className="w-full text-sm">
          <thead className="sr-only">
            <tr>
              <th>Alliance</th>
              {recent.map((g) => (
                <th key={g[0]}>{g[0]}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {["Red", "Blue"].map((name, i) => (
              <tr
                key={name}
                style={{ color: i ? "var(--color-primary)" : "var(--color-alliance-red)" }}
                className="flex items-center h-10"
              >
                <th
                  scope="row"
                  className="w-[44px] @[440px]:w-[60px] text-left font-sans text-xs @[440px]:text-[13px] font-medium"
                >
                  {i ? "■" : "●"} {name}
                </th>
                {scores.map((pair, j) => (
                  <td
                    className="w-9 @[440px]:w-[60px] text-xs @[440px]:text-sm text-center"
                    style={{ marginLeft: j ? "auto" : 0 }}
                    key={j}
                  >
                    {pair[i]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default function Charts({
  games,
  standings,
}: {
  games: Game[];
  standings: Standing[];
}) {
  return (
    <div className="grid xl:grid-cols-[1.6fr_1fr] border border-rule rounded-lg">
      <section className="min-w-0 p-4 sm:p-5 xl:border-r border-rule">
        <div className="flex items-center justify-between gap-4 flex-wrap xl:pr-[30px]">
          <h2 className="font-semibold">Alliance scores</h2>
          <div className="flex gap-8 text-sm font-medium">
            {["Red", "Blue"].map((name, i) => (
              <span
                key={name}
                className="flex gap-2 items-center"
                style={{ color: i ? "var(--color-primary)" : "var(--color-alliance-red)" }}
              >
                <span
                  aria-hidden
                  className={`w-10 border-t-[3px] relative ${i ? "border-dashed" : ""}`}
                >
                  <span
                    className={`absolute top-[-6px] left-3.5 size-2.5 bg-current ${i ? "" : "rounded-full"}`}
                  />
                </span>
                {name}
              </span>
            ))}
          </div>
        </div>
        <p className="text-sm text-muted mt-2">
          {games.length >= 6
            ? "Last six completed qualifications"
            : "Completed qualifications"}
        </p>
        <AlliancePlot games={games} />
        {games.length > 0 && (
          <p className="text-muted text-sm mt-10">
            Final scores only · Points per alliance
          </p>
        )}
      </section>
      <section className="min-w-0 p-4 sm:p-5 border-rule border-t xl:border-t-0 flex flex-col">
        <h2 className="font-semibold">Ranking score</h2>
        <p className="text-sm text-muted mt-2">
          Top ten teams · Ranking points per match
        </p>
        <ol className="mt-6">
          {standings.slice(0, 10).map(([number, , score]) => (
            <li
              key={number}
              className="grid grid-cols-[54px_1fr_52px] items-center gap-4 h-[47px] text-sm"
            >
              <span>
                <TeamNumber number={number} />
              </span>
              <ScoreBar score={score} />
              <span className="text-right">{score.toFixed(2)}</span>
            </li>
          ))}
        </ol>
        {!standings.length && (
          <p className="text-muted">
            Rankings will appear after qualifications begin.
          </p>
        )}
        {standings.some((r) => r[0] === 254) && (
          <Link
            className="text-primary text-sm font-medium hover:underline mt-auto pt-6"
            href="/teams/254"
          >
            View Team 254
          </Link>
        )}
      </section>
    </div>
  );
}
