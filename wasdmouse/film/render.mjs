// Renders film.html frame by frame in headless Chrome and pipes the PNGs into ffmpeg.
// Usage:
//   node render.mjs out.mp4                 whole movie
//   node render.mjs --stills dir 0 300 ...  write chosen frames as PNGs (for checking)
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = 9333 + Math.floor(process.pid % 500);

const args = process.argv.slice(2);
const profile = mkdtempSync(join(tmpdir(), "movie-chrome-"));
const chrome = spawn(CHROME, [
    "--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
    "--hide-scrollbars", "--window-size=1920,1080", "--force-device-scale-factor=1", "about:blank",
], { stdio: "ignore" });

async function connect() {
    for (let n = 0; n < 100; n++) {
        try {
            const r = await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: "PUT" });
            return (await r.json()).webSocketDebuggerUrl;
        } catch {
            await new Promise(r => setTimeout(r, 100));
        }
    }
    throw new Error("chrome did not start");
}

const ws = new WebSocket(await connect());
await new Promise(r => ws.addEventListener("open", r, { once: true }));
let nextId = 1;
const pending = new Map();
ws.addEventListener("message", e => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) {
        pending.get(m.id)(m);
        pending.delete(m.id);
    }
});
const send = (method, params = {}) => new Promise(r => {
    const id = nextId++;
    pending.set(id, r);
    ws.send(JSON.stringify({ id, method, params }));
});
async function evaluate(expr) {
    const m = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true });
    if (m.result?.exceptionDetails) throw new Error(JSON.stringify(m.result.exceptionDetails));
    return m.result.result.value;
}

await send("Page.enable");
await send("Page.navigate", { url: "file://" + resolve(here, "film.html") + "?render" });
for (let n = 0; n < 100; n++) {
    if (await evaluate("typeof window.renderFrame === 'function'")) break;
    await new Promise(r => setTimeout(r, 100));
}
await evaluate("document.fonts.ready.then(() => true)");
const total = await evaluate("TOTAL_FRAMES");
const frame = async n => {
    const url = await evaluate(`renderFrame(${n}), document.getElementById('c').toDataURL('image/png')`);
    return Buffer.from(url.slice(url.indexOf(",") + 1), "base64");
};

if (args[0] === "--eval") {
    console.log(await evaluate(args[1]));
} else if (args[0] === "--stills") {
    const dir = args[1];
    mkdirSync(dir, { recursive: true });
    for (const s of args.slice(2)) {
        const n = Number(s);
        writeFileSync(join(dir, `f${String(n).padStart(5, "0")}.png`), await frame(n));
    }
    console.log(`total frames ${total}`);
} else {
    const out = args[0] ?? "film.mp4";
    writeFileSync(out.replace(/\.mp4$/, "") + ".srt", await evaluate("srt()"));
    const ff = spawn("ffmpeg", [
        "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", "30", "-i", "-",
        "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out,
    ], { stdio: ["pipe", "inherit", "inherit"] });
    for (let n = 0; n < total; n++) {
        const buf = await frame(n);
        if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once("drain", r));
        if (n % 300 === 0) console.log(`frame ${n}/${total}`);
    }
    ff.stdin.end();
    await new Promise(r => ff.on("close", r));
    console.log(`wrote ${out} (${total} frames)`);
}
ws.close();
chrome.kill();
