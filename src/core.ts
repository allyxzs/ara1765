// core.ts — ARA 1765 Shooting Sports Notebook core (pure, testable, zero deps).
// Notebook only: scoring, group size in MOA and a safety checklist score.
export class InputError extends Error {}
export interface SessionInput { discipline:string; position:string; distanceM:number; groupMm:number;
  shots:number[]; safety:Record<string,boolean>; }
export const DEMO_INPUT: SessionInput = { discipline:"pistol", position:"standing", distanceM:25, groupMm:64,
  shots:[9,10,8,9,10,9,7,9,10,8],
  safety:{ eyeEar:true, backstop:true, rangeRules:true, unloadedCheck:true } };
const DISCIPLINES = ["air","pistol","rifle","shotgun"];
const POSITIONS = ["standing","kneeling","prone","bench"];
const SAFETY_KEYS = ["eyeEar","backstop","rangeRules","unloadedCheck"];
function num(v:unknown, name:string, min:number, max:number):number {
  const x = typeof v === "number" ? v : Number(v);
  if (!Number.isFinite(x) || x < min || x > max) throw new InputError(name + " must be between " + min + " and " + max);
  return x;
}
export function parseShots(raw:any):number[] {
  let list:any[] = [];
  if (Array.isArray(raw)) list = raw;
  else if (typeof raw === "string") list = raw.split(/[,\s]+/).filter(Boolean);
  else throw new InputError("shots must be an array or a comma list");
  const shots = list.map((v:any)=>num(v,"shot score",0,10));
  if (shots.length < 1 || shots.length > 100) throw new InputError("shots must have 1 to 100 scores");
  return shots;
}
export function validate(raw:any):SessionInput {
  if (!raw || typeof raw !== "object") throw new InputError("input must be a JSON object");
  const discipline = String(raw.discipline ?? "pistol");
  const position = String(raw.position ?? "standing");
  if (!DISCIPLINES.includes(discipline)) throw new InputError("unknown discipline");
  if (!POSITIONS.includes(position)) throw new InputError("unknown position");
  const safetyRaw = (raw.safety && typeof raw.safety === "object") ? raw.safety : {};
  const safety:Record<string,boolean> = {};
  for (const k of SAFETY_KEYS) safety[k] = safetyRaw[k] === true;
  return { discipline, position,
    distanceM: num(raw.distanceM ?? 25, "distanceM", 3, 1000),
    groupMm: num(raw.groupMm ?? 64, "groupMm", 1, 2000),
    shots: parseShots(raw.shots ?? DEMO_INPUT.shots), safety };
}
/** Millimetres subtended by 1 MOA at a distance in metres. */
export function mmPerMoa(distanceM:number):number { return distanceM * 1000 * Math.tan(Math.PI/(180*60)); }
export function groupMoa(groupMm:number, distanceM:number):number { return groupMm / mmPerMoa(distanceM); }
export function zoneOf(score:number):string {
  return score >= 10 ? "zone_center" : score >= 8 ? "zone_inner" : score >= 1 ? "zone_outer" : "zone_miss";
}
export function analyze(raw:any):any {
  const input = validate(raw);
  const total = input.shots.reduce((s,v)=>s+v,0);
  const avg = total / input.shots.length;
  const variance = input.shots.reduce((s,v)=>s+(v-avg)*(v-avg),0) / input.shots.length;
  const sd = Math.sqrt(variance);
  const consistency = Math.max(0, Math.min(100, Math.round(100 - sd*22)));
  let streak = 0, best = 0;
  for (const s of input.shots) { streak = s >= 9 ? streak+1 : 0; best = Math.max(best, streak); }
  const moa = groupMoa(input.groupMm, input.distanceM);
  const safetyDone = SAFETY_KEYS.filter(k=>input.safety[k]).length;
  const safetyPct = Math.round(safetyDone / SAFETY_KEYS.length * 100);
  const ready = safetyDone === SAFETY_KEYS.length;
  const grade = avg >= 9.3 ? "grade_excellent" : avg >= 8.4 ? "grade_solid" : avg >= 7 ? "grade_building" : "grade_early";
  const recommendation = !ready ? "rec_safety" : avg >= 8.4 ? "rec_hold" : "rec_dry";
  let cumulative = 0;
  const tableRows = input.shots.map((s,i)=>{ cumulative += s;
    return [String(i+1), String(s), String(cumulative), "@"+zoneOf(s)]; });
  return {
    input,
    metrics:[
      {k:"total", v: total + "/" + (input.shots.length*10)},
      {k:"avg", v: avg.toFixed(2)},
      {k:"moa", v: moa.toFixed(2)},
      {k:"safety", v: safetyPct + "%"},
    ],
    rows:[
      {k:"grade", v:"@" + grade},
      {k:"streak", v:String(best)},
      {k:"consistency", v:String(consistency)},
      {k:"ready", v:"@" + (ready ? "ready_yes" : "ready_no")},
      {k:"recommendation", v:"@" + recommendation},
    ],
    table:{ headers:["shot","score","cumulative","zone"], rows:tableRows },
    notes:["note_muzzle","note_finger"],
    hero:{ labels:input.shots.map((_,i)=>"S"+(i+1)), values:input.shots },
    totals:{ total, avg:Number(avg.toFixed(4)), sd:Number(sd.toFixed(4)), moa:Number(moa.toFixed(4)),
             consistency, bestStreak:best, safetyPct, ready },
  };
}
export function demoReport():string {
  const d = analyze(DEMO_INPUT);
  return ["ARA 1765 — Shooting Sports Notebook (demo, 2026-12-18)",
    "pistol, standing, 25 m, group 64 mm",
    "shots: " + DEMO_INPUT.shots.join(" "),
    "total " + d.totals.total + "/100 | average " + d.totals.avg.toFixed(2) +
      " | group " + d.totals.moa.toFixed(2) + " MOA | consistency " + d.totals.consistency + "/100",
    "safety checklist " + d.totals.safetyPct + "% — notebook only, follow range rules and local law.",
  ].join("\n") + "\n";
}
