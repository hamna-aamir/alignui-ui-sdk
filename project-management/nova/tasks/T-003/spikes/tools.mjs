import { spawn } from "node:child_process";
import { serverCommand } from "../../../../../.claude/skills/nova/engine/figwright-run.mjs";
const { command, args, env } = serverCommand(process.cwd());
const p = spawn(command, args, { env: { ...process.env, ...env }, stdio: ["pipe", "pipe", "ignore"] });
let buf = "";
const send = (m) => p.stdin.write(JSON.stringify({ jsonrpc: "2.0", ...m }) + "\n");
p.stdout.on("data", (d) => {
  buf += d;
  let i;
  while ((i = buf.indexOf("\n")) >= 0) {
    const line = buf.slice(0, i); buf = buf.slice(i + 1);
    const m = JSON.parse(line);
    if (m.id === 1) { send({ method: "notifications/initialized" }); send({ id: 2, method: "tools/list", params: {} }); }
    if (m.id === 2) { console.log(m.result.tools.map((t) => t.name).join("\n")); p.kill(); }
  }
});
send({ id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "x", version: "1" } } });
