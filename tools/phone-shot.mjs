#!/usr/bin/env node
// Full-page screenshots as a real phone sees them (true device emulation).
// `chromium --window-size=390,...` is not enough: headless windows are at least
// ~500 px wide, so narrow shots are a wider layout cropped.
//
// Usage: node tools/phone-shot.mjs <url> <out-prefix> [width=390] [light|dark] [tap-selector]
// Writes <out-prefix>.png (the full page; with a tap-selector, the first screen after tapping it)
// and prints the layout width, the dock state and JS errors.
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [url, out, width = "390", scheme = "light", tap] = process.argv.slice(2);
if (!url || !out) { console.error("usage: phone-shot.mjs <url> <out-prefix> [width] [light|dark]"); process.exit(2); }
const W = Number(width), H = 844, port = 9400 + Math.floor(Math.random() * 400);
const chrome = spawn(process.env.CHROMIUM || "chromium",
  ["--headless=new", `--remote-debugging-port=${port}`, "--hide-scrollbars", "--no-first-run",
   `--user-data-dir=${mkdtempSync(join(tmpdir(), "phone-shot-"))}`, "about:blank"], { stdio: "ignore" });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const kill = code => { try { chrome.kill(); } catch {} process.exit(code); };
setTimeout(() => { console.error("phone-shot: timed out"); kill(1); }, 45000);

let ws;
for (let i = 0; i < 60 && !ws; i++) {
  try { const pg = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === "page"); if (pg) ws = new WebSocket(pg.webSocketDebuggerUrl); } catch {}
  if (!ws) await sleep(150);
}
await new Promise(r => (ws.onopen = r));
let id = 0; const pending = {}, errors = [];
ws.onmessage = e => {
  const m = JSON.parse(e.data);
  if (m.id && pending[m.id]) { pending[m.id](m); delete pending[m.id]; }
  if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  if (m.method === "Log.entryAdded" && m.params.entry.level === "error" && !/cloudflareinsights/.test(m.params.entry.url || "")) errors.push(m.params.entry.text);
};
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async x => (await send("Runtime.evaluate", { expression: x, returnByValue: true })).result?.result?.value;

await send("Runtime.enable"); await send("Log.enable"); await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 2, mobile: true });
await send("Emulation.setTouchEmulationEnabled", { enabled: true });
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: scheme }] });
await send("Page.navigate", { url });
await sleep(2500);
if (tap) { await ev(`document.querySelector(${JSON.stringify(tap)}).click()`); await send("Page.captureScreenshot", { format: "png" }); await sleep(400); }
const info = await ev(`JSON.stringify({ layoutWidth: document.documentElement.scrollWidth, viewport: innerWidth,
  dock: (document.getElementById('lai-dock') || {}).className || null })`);
// Note: headless Chromium does not tick requestAnimationFrame between captures; never await it here.
const shot = tap ? await send("Page.captureScreenshot", { format: "png" })
  : await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true,
      clip: { x: 0, y: 0, width: W, height: await ev("document.documentElement.scrollHeight"), scale: 1 } });
writeFileSync(out + ".png", Buffer.from(shot.result.data, "base64"));
console.log(info, errors.length ? "ERRORS " + JSON.stringify(errors) : "no JS errors");
kill(0);
