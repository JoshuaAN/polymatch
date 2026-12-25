import { test } from "node:test";
import assert from "node:assert/strict";
import { metric, outcome, signedChange } from "../src/features/teams/format.ts";
import { teams } from "../src/features/teams/sample.ts";
import { trends } from "../src/features/teams/trends.ts";
import { played } from "../src/features/teams/played.ts";

test("missing metrics and missing baselines stay distinct from zero", () => {
  for (const value of [undefined, null, NaN]) assert.equal(metric(value), "—");
  assert.equal(metric(0), "0.0");
  assert.equal(signedChange(0, undefined), "—");
  assert.equal(signedChange(61.2, 58.8), "+2.4");
  assert.equal(signedChange(1.5, 2), "-0.5");
});
test("an incomplete match, tie or corrected score never defaults to a win", () => {
  assert.equal(outcome(true, 0, null), "Pending");
  for (const onRed of [true, false]) assert.equal(outcome(onRed, 0, 0), "Tie");
  assert.equal(outcome(true, 127, 121), "Win");
  assert.equal(outcome(true, 121, 127), "Loss");
  assert.equal(outcome(false, 121, 127), "Win");
});
test("the sample series covers every second match for each team", () => {
  for (const t of teams) {
    const count = t.record
      .split("–")
      .map(Number)
      .reduce((a, b) => a + b, 0);
    assert.equal(trends[t.team].values.length, Math.floor(count / 2), t.name);
  }
});
test("Midwest Q10 separates original prediction from both teams’ results", () => {
  const [, red, blue, p, r, b] = played
    .find((e) => e.code === "ILCH")
    .matches.find((m) => m[0] === "Q10");
  assert.equal(p, 71);
  assert.ok(red.includes(1690));
  assert.ok(blue.includes(3476));
  assert.equal(outcome(red.includes(1690), r, b), "Loss");
  assert.equal(outcome(red.includes(3476), r, b), "Win");
});
