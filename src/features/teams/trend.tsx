"use client";
import { useEffect, useRef, useState } from "react";
import { init, use as registerCharts } from "echarts/core";
import { LineChart } from "echarts/charts";
import { GridComponent } from "echarts/components";
import { SVGRenderer } from "echarts/renderers";
registerCharts([LineChart, GridComponent, SVGRenderer]);

export function Trend({ values }: { values: number[] }) {
  const last = values.length - 1;
  const max = Math.ceil((Math.max(...values) + 1) / 2) * 2;
  const host = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(Math.min(13, last));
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
    const font = getComputedStyle(host.current!).getPropertyValue("--plex");
    chart.current?.setOption({
      animation: false,
      grid: { left: 41, right: 25, top: 32, bottom: 43 },
      textStyle: { fontFamily: font, color: "#506478", fontWeight: 500 },
      xAxis: {
        type: "category",
        boundaryGap: false,
        data: values.map((_, i) => "M" + (i + 1) * 2),
        axisTick: { show: false },
        axisLine: { show: false },
        axisLabel: {
          margin: 14,
          interval: (i: number) => [0, 3, 6, 9, 13, last].includes(i),
          color: (_: string, i: number) =>
            i === index ? "#0057ba" : "#506478",
          hideOverlap: true,
        },
        splitLine: { show: true, interval: 0, lineStyle: { color: "#d6e0ec" } },
      },
      yAxis: {
        min: max - 10,
        max,
        interval: 2,
        axisLabel: { margin: 12 },
        splitLine: { lineStyle: { color: "#c7d1dc" } },
      },
      series: [
        {
          type: "line",
          silent: true,
          symbol: "circle",
          symbolSize: 5,
          showAllSymbol: true,
          color: "#0057ba",
          lineStyle: { width: 3 },
          data: values,
        },
      ],
    });
  }, [index, values, last, max]);
  const percent = (index / last) * 100;
  const label = `M${(index + 1) * 2}   ${values[index].toFixed(1)} EPA`;
  return (
    <div className="relative focus-within:outline-2 focus-within:outline-primary h-[260px] md:-mr-0.5 mt-[5px]">
      <div className="absolute inset-0" ref={host} aria-hidden />
      <div className="absolute top-8 bottom-[43px] left-[41px] right-[25px]">
        <div
          className="absolute inset-0"
          style={{
            background: `repeating-linear-gradient(to right,transparent 0 calc(100% / ${last * 2} - 1px),#c7d1dc55 calc(100% / ${last * 2} - 1px) calc(100% / ${last * 2}))`,
          }}
        />
        <div
          className="absolute h-full w-px bg-primary"
          style={{ left: percent + "%" }}
        >
          <span
            className="absolute -translate-x-1/2 -translate-y-1/2 size-3.5 bg-white border-4 border-primary rounded-full"
            style={{ top: (max - values[index]) * 10 + "%" }}
          />
        </div>
        <output
          className="absolute -top-[13px] whitespace-pre bg-primary text-white font-mono text-sm font-semibold px-4 py-[5px]"
          style={{ left: `clamp(0px,calc(${percent}% - 76px),100% - 150px)` }}
        >
          {label}
        </output>
        <input
          type="range"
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
