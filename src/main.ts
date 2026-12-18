// main.ts — CLI of ARA 1765 Shooting Sports Notebook.
//   bin/ara1765 demo [--json]
//   bin/ara1765 analyze exemplo/session.json [--json]
//   bin/ara1765 grafico [file.svg]
//   bin/ara1765 serve [--porta 17650]
//   bin/ara1765 --version
import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demoReport, DEMO_INPUT, InputError } from "./core.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";
const AJUDA = `ARA 1765 · Shooting Sports Notebook ${VERSAO}
Log the session lane by lane: score, group size in MOA and safety first.
Local and private: 127.0.0.1:17650, zero dependencies, EN/PT/ES interface.

Usage:
  ./bin/ara1765 demo                          offline demo (fixed data, 2026-12-18)
  ./bin/ara1765 demo --json                   the same demo as JSON
  ./bin/ara1765 analyze exemplo/session.json   main calculation from a JSON file
  ./bin/ara1765 analyze file.json --json full result as JSON
  ./bin/ara1765 grafico [out.svg]             deterministic SVG chart
  ./bin/ara1765 serve                         web UI at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1765 --version                     version
`;
export function main(argv:string[]):number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log("ara1765 " + VERSAO);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      if (rest.includes("--json")) {
        console.log(JSON.stringify(analyze(DEMO_INPUT), null, 2));
      } else process.stdout.write(demoReport());
    } else if (cmd === "analyze") {
      const file = rest.find((x)=>!x.startsWith("--"));
      if (!file) throw new InputError("usage: ara1765 analyze <file.json> [--json]");
      const result = analyze(JSON.parse(readFileSync(file, "utf-8")));
      if (rest.includes("--json")) console.log(JSON.stringify(result, null, 2));
      else {
        for (const m of result.metrics) console.log(m.k + ": " + m.v);
        for (const r of result.rows) console.log(r.k + ": " + String(r.v).replace(/^@/, ""));
      }
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((x)=>!x.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log("wrote " + file); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const i = rest.indexOf("--porta");
      servir(i >= 0 ? Number(rest[i+1]) : PORTA_PADRAO);
    } else {
      console.error("unknown command: " + cmd + "\n" + AJUDA);
      return 1;
    }
  } catch (e) {
    console.error("error: " + (e instanceof Error ? e.message : String(e)));
    return 1;
  }
  return 0;
}
if (import.meta.url === "file://" + process.argv[1]) process.exitCode = main(process.argv.slice(2));
