import { test } from "node:test";
import assert from "node:assert/strict";
import { handle } from "../src/servidor.ts";
test("health endpoint", ()=>{
  const out = handle("GET","/api/health","");
  assert.equal(out.status, 200);
  assert.deepEqual(JSON.parse(out.body), {ok:true, agente:"ara1765", porta:17650});
});
test("demo endpoint is deterministic", ()=>{
  const a = handle("GET","/api/demo",""), b = handle("GET","/api/demo","");
  assert.equal(a.status, 200); assert.equal(a.body, b.body);
  const d = JSON.parse(a.body);
  assert.ok(d.metrics.length >= 4 && d.hero.values.length >= 2);
});
test("page is served at /", ()=>{
  const out = handle("GET","/","");
  assert.equal(out.status, 200);
  assert.ok(out.body.includes("ARA 1765"));
});
test("unknown route is 404 and bad input is 400", ()=>{
  assert.equal(handle("GET","/nope","").status, 404);
  assert.equal(handle("POST","/api/analyze", "{bad json").status, 400);
});
