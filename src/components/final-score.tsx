export function FinalScore({ red, blue }: { red: number; blue: number }) {
  return (
    <span
      className="final-score"
      aria-label={`Red ${red}, Blue ${blue}. ${red === blue ? "Tie" : red > blue ? "Red won" : "Blue won"}`}
    >
      {red > blue ? <strong>{red}</strong> : red} –{" "}
      {blue > red ? <strong>{blue}</strong> : blue}
    </span>
  );
}
