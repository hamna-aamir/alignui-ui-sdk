import { spawn } from "node:child_process";
import { serverCommand } from "../../.claude/skills/nova/engine/figwright-run.mjs";
const want = process.argv.slice(2);
const { command, args, env } = serverCommand(process.cwd());
const p = spawn(command, args, { env: { ...process.env, ...env }, stdio: ["pipe", "pipe", "ignore"] });
let buf = "";
const send = (m) => p.stdin.write(JSON.stringify({ jsonrpc: "2.0", ...m }) + "\n");
p.stdout.on("data", (d) => {
  buf += d; let i;
  while ((i = buf.indexOf("\n")) >= 0) {
    const m = JSON.parse(buf.slice(0, i)); buf = buf.slice(i + 1);
    if (m.id === 1) { send({ method: "notifications/initialized" }); send({ id: 2, method: "tools/list", params: {} }); }
    if (m.id === 2) { for (const t of m.result.tools.filter((t) => want.includes(t.name))) console.log(t.name, JSON.stringify(t.inputSchema.properties), (t.description||'').slice(0,300)); p.kill(); }
  }
});
send({ id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "x", version: "1" } } });
