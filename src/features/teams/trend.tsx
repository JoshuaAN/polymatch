"use client";
import { useEffect, useRef, useState } from "react";
import { useChartColors } from "@/components/chart-colors";
import { init, use as registerCharts } from "echarts/core";
import { LineChart } from "echarts/charts";
import { GridComponent } from "echarts/components";
import { SVGRenderer } from "echarts/renderers";
registerCharts([LineChart, GridComponent, SVGRenderer]);

export function Trend({ values }: { values: number[] }) {
  const last = values.length - 1;
  const max = Math.ceil((Math.max(...values) + 1) / 2) * 2;
  const palette = useChartColors();
  const host = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(last);
  const chart = useRef<ReturnType<typeof init> | null>(null);
  useEffect(() => {
    const el = host.current!;
    const instance = init(el, undefined, { renderer: "svg" });
    chart.current = instance;
    const observer = new ResizeObserver(() => instance.resize());
    observer.observe(el);
    return () => {
      observer.disconnect();
      instance.dispose();
      chart.current = null;
    };
  }, []);
  useEffect(() => {
    const font = getComputedStyle(host.current!).getPropertyValue("--inter");
    chart.current?.setOption({
      animation: false,
      grid: { left: 34, right: 22, top: 12, bottom: 32 },
      textStyle: { fontFamily: font, color: palette.muted, fontWeight: 500 },
      xAxis: {
        type: "category",
        boundaryGap: false,
        data: values.map((_, i) => "M" + (i + 1) * 2),
        axisTick: { show: false },
        axisLine: { show: false },
        axisLabel: {
          margin: 10,
          interval: (i: number) =>
            [0, 0.25, 0.5, 0.75, 1].some(
              (step) => Math.round(last * step) === i,
            ),
          color: (_: string, i: number) =>
            i === index ? palette.blue : palette.muted,
          hideOverlap: true,
        },
        splitLine: { show: false },
      },
      yAxis: {
        min: max - 10,
        max,
        interval: 2,
        axisLabel: { margin: 12 },
        splitLine: { lineStyle: { color: palette.grid } },
      },
      series: [
        {
          type: "line",
          silent: true,
          symbol: "circle",
          symbolSize: (_: number, params: { dataIndex: number }) =>
            params.dataIndex === last ? 9 : 0,
          showAllSymbol: true,
          color: palette.blue,
          lineStyle: { width: 2.5 },
          data: values,
        },
      ],
    });
  }, [index, values, last, max, palette]);
  const percent = (index / last) * 100;
  const label = `M${(index + 1) * 2}   ${values[index].toFixed(1)} EPA`;
  return (
    <div className="trend relative focus-within:outline-2 focus-within:outline-primary">
      <div className="absolute inset-0" ref={host} aria-hidden />
      <div className="absolute top-3 bottom-8 left-[34px] right-[22px]">
        <div
          className="marker absolute h-full w-px bg-primary/40"
          style={{ left: percent + "%" }}
        >
          <span
            className="absolute -translate-x-1/2 -translate-y-1/2 size-3.5 bg-surface border-4 border-primary rounded-full"
            style={{ top: (max - values[index]) * 10 + "%" }}
          />
        </div>
        <output
          className="marker absolute whitespace-pre bg-navy text-white text-xs font-semibold py-1.5 text-center rounded-md w-[124px]"
          style={{
            left: `clamp(0px,calc(${percent}% - 62px),100% - 124px)`,
            top: max - values[index] < 4 ? "70%" : "6%",
          }}
        >
          {label}
        </output>
        <input
          type="range"
          onPointerLeave={(e) => {
            if (!e.currentTarget.matches(":focus")) setIndex(last);
          }}
          onBlur={() => setIndex(last)}
          min={0}
          max={last}
          value={index}
          aria-label="EPA by match"
          aria-valuetext={label}
          onChange={(e) => setIndex(+e.target.value)}
          onPointerMove={(e) => {
            const box = e.currentTarget.getBoundingClientRect();
            setIndex(
              Math.max(
                0,
                Math.min(
                  last,
                  Math.round(((e.clientX - box.left) / box.width) * last),
                ),
              ),
            );
          }}
          className="absolute inset-0 size-full opacity-0 cursor-crosshair"
        />
      </div>
    </div>
  );
}
