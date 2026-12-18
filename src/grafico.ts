// grafico.ts — deterministic SVG chart from the demo data.
import { analyze, DEMO_INPUT } from "./core.ts";
export function gerarGrafico():string {
  const d = analyze(DEMO_INPUT);
  const labels:string[] = d.hero.labels, values:number[] = d.hero.values;
  const mx = Math.max(...values, 1), bw = 760 / Math.max(values.length, 1);
  let bars = "";
  values.forEach((v,i)=>{
    const h = 24 + v/mx*250, x = 30 + i*bw, w = bw - 18;
    bars += `<rect x="${x.toFixed(1)}" y="${(330-h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="10" fill="#34d399" opacity="${(0.45+0.5*v/mx).toFixed(2)}"/>`
      + `<text x="${(x+w/2).toFixed(1)}" y="${(318-h).toFixed(1)}" fill="#eef2f8" font-size="17" font-weight="700" text-anchor="middle">${v}</text>`
      + `<text x="${(x+w/2).toFixed(1)}" y="356" fill="#9fb0c3" font-size="14" text-anchor="middle">${labels[i]}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 380" role="img" aria-label="Shot scores">`
    + `<rect width="820" height="380" rx="24" fill="#0b101c"/>`
    + `<text x="30" y="42" fill="#eef2f8" font-size="24" font-weight="800">ARA 1765 — Shot scores</text>`
    + bars + `</svg>\n`;
}
