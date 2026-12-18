// servidor.ts — local HTTP server on 127.0.0.1:17650 only.
import { createServer } from "node:http";
import { analyze, DEMO_INPUT, InputError } from "./core.ts";
import { PAGE } from "./pagina.ts";
export const PORTA_PADRAO = 17650;
export const VERSAO = "1.0.0";
export function handle(method:string, path:string, body:string):{status:number, contentType:string, body:string} {
  const json = (status:number, obj:any)=>({status, contentType:"application/json", body:JSON.stringify(obj)});
  if (method === "GET" && path === "/") return {status:200, contentType:"text/html; charset=utf-8", body:PAGE};
  if (method === "GET" && path === "/api/health") return json(200, {ok:true, agente:"ara1765", porta:17650});
  if (method === "GET" && path === "/api/demo") return json(200, analyze(DEMO_INPUT));
  if (method === "POST" && path === "/api/analyze") {
    try { return json(200, analyze(JSON.parse(body || "{}"))); }
    catch (e) { return json(400, {error: e instanceof InputError ? e.message : "invalid JSON"}); }
  }
  return json(404, {error:"not found"});
}
export function servir(porta:number = PORTA_PADRAO):void {
  const server = createServer((req,res)=>{
    let data = "";
    req.on("data", (c)=>{ data += c; if (data.length > 262144) req.destroy(); });
    req.on("end", ()=>{
      const path = (req.url || "/").split("?")[0];
      const out = handle(req.method || "GET", path, data);
      res.writeHead(out.status, {"Content-Type":out.contentType});
      res.end(out.body);
    });
  });
  server.listen(porta, "127.0.0.1", ()=>{
    console.log("ARA 1765 Shooting Sports Notebook at http://127.0.0.1:" + porta + "/");
  });
}
