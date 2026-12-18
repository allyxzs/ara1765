import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, validate, parseShots, groupMoa, mmPerMoa, zoneOf, DEMO_INPUT, InputError } from "../src/core.ts";
test("demo totals: 89/100, average 8.9", ()=>{
  const d = analyze(DEMO_INPUT);
  assert.equal(d.totals.total, 89);
  assert.equal(d.totals.avg, 8.9);
  assert.equal(d.metrics[0].v, "89/100");
});
test("MOA conversion: 1 MOA at 100 m is about 29.09 mm", ()=>{
  assert.ok(Math.abs(mmPerMoa(100) - 29.0888) < 0.01);
  assert.ok(Math.abs(groupMoa(29.0888, 100) - 1) < 0.001);
  assert.ok(Math.abs(analyze(DEMO_INPUT).totals.moa - 64/7.2722) < 0.01);
});
test("safety checklist gates readiness", ()=>{
  const full = analyze(DEMO_INPUT);
  assert.equal(full.totals.ready, true);
  const partial = analyze({...DEMO_INPUT, safety:{eyeEar:true, backstop:false, rangeRules:true, unloadedCheck:true}});
  assert.equal(partial.totals.ready, false);
  assert.equal(partial.totals.safetyPct, 75);
  assert.equal(partial.rows[4].v, "@rec_safety");
});
test("shots parse from comma list", ()=>{
  assert.deepEqual(parseShots("9, 10,8"), [9,10,8]);
  assert.throws(()=>parseShots("9,11"), InputError);
  assert.throws(()=>parseShots([]), InputError);
});
test("zones and streaks", ()=>{
  assert.equal(zoneOf(10), "zone_center");
  assert.equal(zoneOf(0), "zone_miss");
  assert.equal(analyze(DEMO_INPUT).totals.bestStreak, 3);
});
test("invalid inputs are rejected", ()=>{
  assert.throws(()=>validate({...DEMO_INPUT, discipline:"cannon"}), InputError);
  assert.throws(()=>validate({...DEMO_INPUT, distanceM:0}), InputError);
  assert.throws(()=>validate({...DEMO_INPUT, groupMm:-5}), InputError);
  assert.throws(()=>validate(null), InputError);
});
test("result shape for the page", ()=>{
  const d = analyze(DEMO_INPUT);
  assert.equal(d.metrics.length, 4);
  assert.equal(d.table.rows.length, 10);
  assert.deepEqual(d.hero.values, DEMO_INPUT.shots);
});
