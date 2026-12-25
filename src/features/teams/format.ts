export function metric(value: number | null | undefined) {
  return value == null || !Number.isFinite(value) ? "—" : value.toFixed(1);
}

export function signedChange(
  value: number | undefined,
  start: number | undefined,
) {
  if (value == null || start == null || !Number.isFinite(value - start))
    return "—";
  return (value >= start ? "+" : "") + metric(value - start);
}

export function outcome(
  onRed: boolean,
  red: number | null,
  blue: number | null,
) {
  if (red == null || blue == null) return "Pending";
  if (red === blue) return "Tie";
  return red > blue === onRed ? "Win" : "Loss";
}
