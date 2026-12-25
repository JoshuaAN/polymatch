import { useTheme } from "next-themes";

// ECharts needs resolved colors for SVG labels, series and tooltips.
const light = {
  ink: "#122334", muted: "#506478", grid: "#d6e0ec",
  red: "#b82a39", blue: "#0057ba", surface: "#ffffff",
};
const dark = {
  ink: "#ebedf0", muted: "#b1b6bf", grid: "#383e46",
  red: "#ff8491", blue: "#82baff", surface: "#23262b",
};

export function useChartColors() {
  return useTheme().resolvedTheme === "dark" ? dark : light;
}
