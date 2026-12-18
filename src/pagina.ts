// pagina.ts — trilingual page (EN default, PT, ES) for ARA 1765.
export const PAGE = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1765 — Shooting Sports Notebook</title>
<style>
*{box-sizing:border-box}:root{--accent:#34d399}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(900px 500px at 85% -10%,#34d39933,transparent 60%),linear-gradient(160deg,#070b13,#0b101c 55%,#070b13);color:#eef2f8;min-height:100vh}
.wrap{max-width:1140px;margin:0 auto;padding:28px 18px 48px}
header{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start;justify-content:space-between}
.badge{color:var(--accent);font-weight:900;letter-spacing:.22em}
h1{font-size:clamp(28px,5vw,46px);margin:4px 0;line-height:1.05}h2{margin:0 0 14px;font-size:20px}
.sub{color:#9fb0c3;max-width:660px;line-height:1.5}
.langs{display:flex;gap:6px;background:rgba(255,255,255,.06);padding:5px;border-radius:999px;border:1px solid rgba(255,255,255,.1)}
.langs button{border:0;background:transparent;color:#eef2f8;padding:8px 16px;border-radius:999px;cursor:pointer;font-weight:800}
.langs button.on{background:var(--accent);color:#08101c}
.grid{display:grid;gap:18px;margin-top:20px;grid-template-columns:1.15fr 1fr}
@media(max-width:860px){.grid{grid-template-columns:1fr}}
.card{background:rgba(17,24,39,.78);border:1px solid #34d39955;border-radius:24px;padding:22px;backdrop-filter:blur(14px);box-shadow:0 24px 60px rgba(0,0,0,.45);min-width:0}
.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin-top:16px}
.metric{background:rgba(255,255,255,.05);border-radius:18px;padding:16px;min-width:0}
.metric b{font-size:clamp(22px,4vw,34px);display:block;color:var(--accent);overflow-wrap:anywhere}
.metric span,.fld span{color:#9fb0c3;font-size:13px}
form{display:flex;flex-wrap:wrap;gap:12px;align-items:end}
.fld{display:flex;flex-direction:column;gap:6px;flex:1 1 150px;min-width:0}
.fld.wide{flex:1 1 100%}
.fld.check{flex-direction:row;align-items:center;gap:10px;background:rgba(255,255,255,.04);padding:12px;border-radius:14px}
input,select,textarea{background:#0a0f1a;border:1px solid #334155;color:#eef2f8;border-radius:12px;padding:12px;font-size:16px;width:100%;font-family:inherit}
input[type=checkbox]{width:22px;height:22px;accent-color:var(--accent);flex:none}
button.go{background:var(--accent);color:#08101c;border:0;border-radius:999px;padding:13px 26px;font-weight:900;cursor:pointer}
button.ghost{background:transparent;color:var(--accent);border:1px solid var(--accent);border-radius:999px;padding:12px 20px;font-weight:800;cursor:pointer}
table{width:100%;border-collapse:collapse;font-size:14px}
th,td{padding:9px 6px;border-bottom:1px solid rgba(255,255,255,.08);text-align:left;overflow-wrap:anywhere}
th{color:var(--accent)}td:last-child,th:last-child{text-align:right}
.scroll{overflow-x:auto}
.motif-note{color:#9fb0c3;text-align:center}
.notes li{margin:6px 0;color:#cbd5e1}
.disclaimer{border-color:#f59e0b66;color:#e7dcc3;line-height:1.55}
footer{color:#8fa1b5;margin-top:22px;font-size:13px}
svg.bars{width:100%;height:auto;display:block}
.lanes{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;perspective:600px}.lane{height:150px;border:1px solid rgba(52,211,153,.55);border-radius:10px 10px 4px 4px;cursor:pointer;color:#d1fae5;font-weight:900;font-size:20px;background:linear-gradient(180deg,rgba(52,211,153,.28),rgba(4,20,14,.92));transform:rotateX(18deg);display:flex;align-items:flex-start;justify-content:center;padding-top:12px}.lane.on{background:linear-gradient(180deg,var(--accent),rgba(4,32,22,.95));color:#04150d;box-shadow:0 0 26px rgba(52,211,153,.55)}
</style></head><body><div class="wrap">
<header><div><div class="badge">ARA 1765</div><h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p></div>
<nav class="langs" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<div class="grid">
<section class="card"><h2 data-i18n="hero"></h2><div class="lanes" id="lanes"><button type="button" class="lane" data-lane="1"><span>1</span></button><button type="button" class="lane" data-lane="2"><span>2</span></button><button type="button" class="lane" data-lane="3"><span>3</span></button><button type="button" class="lane" data-lane="4"><span>4</span></button><button type="button" class="lane" data-lane="5"><span>5</span></button></div><p class="motif-note"><span data-i18n="lane_pick"></span>: <b id="laneVal">3</b></p><div id="hero"></div><div class="metrics" id="metrics"></div></section>
<section class="card"><h2 data-i18n="inputs"></h2>
<form id="form"><label class="fld"><span data-i18n="in_discipline"></span><select id="f_discipline"><option value="air" data-i18n="opt_air"></option><option value="pistol" selected data-i18n="opt_pistol"></option><option value="rifle" data-i18n="opt_rifle"></option><option value="shotgun" data-i18n="opt_shotgun"></option></select></label><label class="fld"><span data-i18n="in_position"></span><select id="f_position"><option value="standing" selected data-i18n="opt_standing"></option><option value="kneeling" data-i18n="opt_kneeling"></option><option value="prone" data-i18n="opt_prone"></option><option value="bench" data-i18n="opt_bench"></option></select></label><label class="fld"><span data-i18n="in_distanceM"></span><input id="f_distanceM" type="number" step="any" value="25"></label><label class="fld"><span data-i18n="in_groupMm"></span><input id="f_groupMm" type="number" step="any" value="64"></label><label class="fld wide"><span data-i18n="in_shots"></span><input id="f_shots" type="text" value="9,10,8,9,10,9,7,9,10,8"></label><label class="fld check"><input id="f_eyeEar" type="checkbox" checked><span data-i18n="in_eyeEar"></span></label><label class="fld check"><input id="f_backstop" type="checkbox" checked><span data-i18n="in_backstop"></span></label><label class="fld check"><input id="f_rangeRules" type="checkbox" checked><span data-i18n="in_rangeRules"></span></label><label class="fld check"><input id="f_unloadedCheck" type="checkbox" checked><span data-i18n="in_unloadedCheck"></span></label><button class="go" type="submit" data-i18n="calculate"></button>
<button class="ghost" type="button" id="demoBtn" data-i18n="demo"></button></form>
<h2 style="margin-top:20px" data-i18n="result"></h2><div id="rows"></div>
<div class="scroll" id="tableWrap"></div>
<h2 style="margin-top:18px" data-i18n="notes"></h2><ul class="notes" id="notes"></ul></section>
</div>
<section class="card disclaimer" style="margin-top:18px"><h2 data-i18n="disclaimer"></h2><p data-i18n="disclaimerText"></p></section>
<footer data-i18n="footer"></footer></div>
<script>
var I18N = {"en": {"subtitle": "Log the session lane by lane: score, group size in MOA and safety first.", "hero": "Range lanes and target", "inputs": "Your inputs", "calculate": "Calculate", "demo": "Load demo", "result": "Result", "notes": "Notes", "disclaimer": "Honest limits & safety", "footer": "ARA 1765 · local and private · 127.0.0.1:17650 · no data leaves this machine", "error": "Check the inputs and try again.", "language": "Language", "title": "Shooting Sports Notebook", "in_discipline": "Discipline", "in_position": "Position", "in_distanceM": "Distance (m)", "in_groupMm": "Group size (mm)", "in_shots": "Shot scores (comma list)", "in_eyeEar": "Eye & ear protection", "in_backstop": "Safe backstop confirmed", "in_rangeRules": "Range rules & commands known", "in_unloadedCheck": "Unloaded check done", "opt_air": "Air", "opt_pistol": "Pistol", "opt_rifle": "Rifle", "opt_shotgun": "Shotgun", "opt_standing": "Standing", "opt_kneeling": "Kneeling", "opt_prone": "Prone", "opt_bench": "Bench", "m_total": "Total score", "m_avg": "Average shot", "m_moa": "Group (MOA)", "m_safety": "Safety checklist %", "r_grade": "Session grade", "r_streak": "Best streak ≥ 9", "r_consistency": "Consistency /100", "r_ready": "Ready to shoot", "r_recommendation": "Recommendation", "grade_excellent": "Excellent", "grade_solid": "Solid", "grade_building": "Building", "grade_early": "Early days", "ready_yes": "Checklist complete — still follow the range officer", "ready_no": "Do not shoot until the checklist is complete", "rec_hold": "Hold this position work; add distance slowly", "rec_dry": "Dry-fire and position drills before more live rounds", "rec_safety": "Safety first: complete every checklist item", "h_shot": "Shot", "h_score": "Score", "h_cumulative": "Cumulative", "h_zone": "Zone", "zone_center": "Centre", "zone_inner": "Inner", "zone_outer": "Outer", "zone_miss": "Off target", "note_muzzle": "Muzzle in a safe direction at all times.", "note_finger": "Finger off the trigger until sights are on target.", "lane_pick": "Pick your lane", "disclaimerText": "Notebook only — it never makes shooting safe. Follow all range rules and local law, treat every firearm as loaded, keep the muzzle in a safe direction, finger off the trigger until on target, and use eye and ear protection. Train under qualified supervision."}, "pt": {"subtitle": "Registre a sessão pista a pista: pontuação, agrupamento em MOA e segurança primeiro.", "hero": "Pistas do estande e alvo", "inputs": "Suas entradas", "calculate": "Calcular", "demo": "Carregar demo", "result": "Resultado", "notes": "Notas", "disclaimer": "Limites honestos e segurança", "footer": "ARA 1765 · local e privado · 127.0.0.1:17650 · nenhum dado sai desta máquina", "error": "Confira as entradas e tente de novo.", "language": "Idioma", "title": "Shooting Sports Notebook", "in_discipline": "Modalidade", "in_position": "Posição", "in_distanceM": "Distância (m)", "in_groupMm": "Agrupamento (mm)", "in_shots": "Pontos dos tiros (lista)", "in_eyeEar": "Proteção de olhos e ouvidos", "in_backstop": "Para-balas seguro confirmado", "in_rangeRules": "Regras e comandos do estande conhecidos", "in_unloadedCheck": "Verificação de arma descarregada feita", "opt_air": "Ar comprimido", "opt_pistol": "Pistola", "opt_rifle": "Carabina", "opt_shotgun": "Espingarda", "opt_standing": "Em pé", "opt_kneeling": "Ajoelhado", "opt_prone": "Deitado", "opt_bench": "Bancada", "m_total": "Pontuação total", "m_avg": "Média por tiro", "m_moa": "Agrupamento (MOA)", "m_safety": "Checklist de segurança %", "r_grade": "Avaliação da sessão", "r_streak": "Melhor sequência ≥ 9", "r_consistency": "Consistência /100", "r_ready": "Pronto para atirar", "r_recommendation": "Recomendação", "grade_excellent": "Excelente", "grade_solid": "Sólida", "grade_building": "Em construção", "grade_early": "Começo", "ready_yes": "Checklist completo — ainda siga o oficial do estande", "ready_no": "Não atire até o checklist estar completo", "rec_hold": "Mantenha o trabalho de posição; aumente a distância aos poucos", "rec_dry": "Treino a seco e de posição antes de mais tiros reais", "rec_safety": "Segurança primeiro: complete todos os itens", "h_shot": "Tiro", "h_score": "Pontos", "h_cumulative": "Acumulado", "h_zone": "Zona", "zone_center": "Centro", "zone_inner": "Interna", "zone_outer": "Externa", "zone_miss": "Fora do alvo", "note_muzzle": "Cano sempre em direção segura.", "note_finger": "Dedo fora do gatilho até a mira estar no alvo.", "lane_pick": "Escolha sua pista", "disclaimerText": "Apenas caderno — ele nunca torna o tiro seguro. Siga todas as regras do estande e a lei local, trate toda arma como carregada, mantenha o cano em direção segura, dedo fora do gatilho até estar no alvo e use proteção de olhos e ouvidos. Treine com supervisão qualificada."}, "es": {"subtitle": "Registra la sesión calle a calle: puntuación, grupo en MOA y seguridad primero.", "hero": "Calles del campo y diana", "inputs": "Tus datos", "calculate": "Calcular", "demo": "Cargar demo", "result": "Resultado", "notes": "Notas", "disclaimer": "Límites honestos y seguridad", "footer": "ARA 1765 · local y privado · 127.0.0.1:17650 · ningún dato sale de esta máquina", "error": "Revisa los datos e inténtalo de nuevo.", "language": "Idioma", "title": "Shooting Sports Notebook", "in_discipline": "Disciplina", "in_position": "Posición", "in_distanceM": "Distancia (m)", "in_groupMm": "Grupo (mm)", "in_shots": "Puntos de tiros (lista)", "in_eyeEar": "Protección ocular y auditiva", "in_backstop": "Parapeto seguro confirmado", "in_rangeRules": "Reglas y órdenes del campo conocidas", "in_unloadedCheck": "Comprobación de arma descargada hecha", "opt_air": "Aire", "opt_pistol": "Pistola", "opt_rifle": "Rifle", "opt_shotgun": "Escopeta", "opt_standing": "De pie", "opt_kneeling": "De rodillas", "opt_prone": "Tendido", "opt_bench": "Banco", "m_total": "Puntuación total", "m_avg": "Media por tiro", "m_moa": "Grupo (MOA)", "m_safety": "Lista de seguridad %", "r_grade": "Evaluación de la sesión", "r_streak": "Mejor racha ≥ 9", "r_consistency": "Consistencia /100", "r_ready": "Listo para disparar", "r_recommendation": "Recomendación", "grade_excellent": "Excelente", "grade_solid": "Sólida", "grade_building": "En construcción", "grade_early": "Comienzo", "ready_yes": "Lista completa: sigue igualmente al oficial del campo", "ready_no": "No dispares hasta completar la lista", "rec_hold": "Mantén el trabajo de posición; añade distancia poco a poco", "rec_dry": "Tiro en seco y posición antes de más disparos reales", "rec_safety": "Seguridad primero: completa todos los puntos", "h_shot": "Tiro", "h_score": "Puntos", "h_cumulative": "Acumulado", "h_zone": "Zona", "zone_center": "Centro", "zone_inner": "Interna", "zone_outer": "Externa", "zone_miss": "Fuera de la diana", "note_muzzle": "Boca siempre en dirección segura.", "note_finger": "Dedo fuera del disparador hasta estar en el blanco.", "lane_pick": "Elige tu calle", "disclaimerText": "Solo un cuaderno: nunca hace seguro el tiro. Sigue todas las reglas del campo y la ley local, trata toda arma como cargada, mantén la boca en dirección segura, dedo fuera del disparador hasta estar en el blanco y usa protección ocular y auditiva. Entrena con supervisión cualificada."}};
var FIELDS = [{"id": "discipline", "type": "select"}, {"id": "position", "type": "select"}, {"id": "distanceM", "type": "number"}, {"id": "groupMm", "type": "number"}, {"id": "shots", "type": "text"}, {"id": "eyeEar", "type": "checkbox"}, {"id": "backstop", "type": "checkbox"}, {"id": "rangeRules", "type": "checkbox"}, {"id": "unloadedCheck", "type": "checkbox"}];
var lang = localStorage.getItem("ara1765-lang") || "en";
if (!I18N[lang]) lang = "en";
var last = null;
function t(k){ return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k; }
function val(v){ v = String(v); return v.charAt(0) === "@" ? t(v.slice(1)) : v; }
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
function applyLang(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll(".langs button").forEach(function(b){ b.classList.toggle("on", b.dataset.lang === lang); });
  if (last) render(last);
}
document.querySelectorAll(".langs button").forEach(function(b){ b.onclick = function(){
  lang = b.dataset.lang; localStorage.setItem("ara1765-lang", lang); applyLang();
}; });
function render(d){
  last = d;
  document.getElementById("metrics").innerHTML = d.metrics.map(function(m){
    return '<div class="metric"><b>' + esc(val(m.v)) + '</b><span>' + esc(t("m_" + m.k)) + '</span></div>';
  }).join("");
  document.getElementById("rows").innerHTML = "<table>" + d.rows.map(function(r){
    return "<tr><td>" + esc(t("r_" + r.k)) + "</td><td>" + esc(val(r.v)) + "</td></tr>";
  }).join("") + "</table>";
  if (d.table && d.table.rows.length) {
    document.getElementById("tableWrap").innerHTML = "<table><tr>" +
      d.table.headers.map(function(h){ return "<th>" + esc(t("h_" + h)) + "</th>"; }).join("") + "</tr>" +
      d.table.rows.map(function(row){ return "<tr>" + row.map(function(c){ return "<td>" + esc(val(c)) + "</td>"; }).join("") + "</tr>"; }).join("") +
      "</table>";
  } else document.getElementById("tableWrap").innerHTML = "";
  document.getElementById("notes").innerHTML = (d.notes || []).map(function(k){
    return "<li>" + esc(t(k)) + "</li>";
  }).join("");
  var values = d.hero.values, labels = d.hero.labels;
  var mx = Math.max.apply(null, values.concat([1]));
  var bw = 700 / Math.max(values.length, 1);
  var bars = values.map(function(v, i){
    var h = 18 + (v / mx) * 170, x = i * bw + 8, w = bw - 16;
    return '<rect x="' + x + '" y="' + (218 - h) + '" width="' + w + '" height="' + h + '" rx="9" fill="#34d399" opacity="' + (0.45 + 0.5 * v / mx) + '"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (208 - h) + '" fill="#eef2f8" font-size="15" font-weight="700" text-anchor="middle">' + v + '</text>' +
      '<text x="' + (x + w / 2) + '" y="240" fill="#9fb0c3" font-size="13" text-anchor="middle">' + esc(labels[i]) + '</text>';
  }).join("");
  document.getElementById("hero").innerHTML = '<svg class="bars" viewBox="0 0 700 252">' + bars + "</svg>";
}
function loadDemo(){ fetch("/api/demo").then(function(r){ return r.json(); }).then(render); }
document.getElementById("demoBtn").onclick = loadDemo;
document.getElementById("form").onsubmit = function(e){
  e.preventDefault();
  var body = {}, safety = {}, hasSafety = false;
  FIELDS.forEach(function(f){
    var el = document.getElementById("f_" + f.id);
    if (f.type === "number") body[f.id] = parseFloat(el.value);
    else if (f.type === "checkbox") { safety[f.id] = el.checked; hasSafety = true; }
    else if (f.type === "textarea") { try { body[f.id] = JSON.parse(el.value); } catch (err) { body[f.id] = []; } }
    else body[f.id] = el.value;
  });
  if (hasSafety) body.safety = safety;
  fetch("/api/analyze", {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(body)})
    .then(function(r){ if (!r.ok) throw new Error("bad"); return r.json(); })
    .then(render)
    .catch(function(){ document.getElementById("rows").innerHTML = "<p>" + esc(t("error")) + "</p>"; });
};
document.querySelectorAll(".lane").forEach(function(b){b.onclick=function(){document.querySelectorAll(".lane").forEach(function(x){x.classList.remove("on");});b.classList.add("on");document.getElementById("laneVal").textContent=b.dataset.lane;};});
document.querySelector(".lane[data-lane=\"3\"]").classList.add("on");
applyLang(); loadDemo();
</script></body></html>
`;
