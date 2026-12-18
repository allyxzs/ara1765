import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";
function dicts():any {
  const start = PAGE.indexOf("var I18N = ") + "var I18N = ".length;
  const end = PAGE.indexOf("var FIELDS") - 2;
  assert.ok(start > 0 && end > start, "I18N dictionary embedded");
  return JSON.parse(PAGE.slice(start, end));
}
test("three dictionaries with identical keys", ()=>{
  const d = dicts();
  assert.deepEqual(Object.keys(d.pt).sort(), Object.keys(d.en).sort());
  assert.deepEqual(Object.keys(d.es).sort(), Object.keys(d.en).sort());
  for (const lang of ["en","pt","es"]) for (const k of Object.keys(d.en))
    assert.ok(String(d[lang][k]).length > 0, lang + ":" + k);
});
test("language selector, localStorage, English default", ()=>{
  assert.ok(PAGE.includes('data-lang="en"') && PAGE.includes('data-lang="pt"') && PAGE.includes('data-lang="es"'));
  assert.ok(PAGE.includes('localStorage.getItem("ara1765-lang") || "en"'));
  assert.ok(PAGE.includes('localStorage.setItem("ara1765-lang"'));
  assert.ok(PAGE.includes('document.documentElement.lang'));
});
test("three READMEs exist and cross-link", ()=>{
  for (const f of ["README.md","README.pt-BR.md","README.es.md"]) assert.ok(existsSync(f), f);
  const en = readFileSync("README.md","utf-8");
  assert.ok(en.includes("README.pt-BR.md") && en.includes("README.es.md"));
  assert.ok(en.includes("assets/demo.gif"));
});
test("no external resources in page", ()=>{
  assert.ok(!/https?:\/\/(?!127\.0\.0\.1)/.test(PAGE.replace("http://127.0.0.1","")));
});
