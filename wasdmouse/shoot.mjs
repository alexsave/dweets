// Plays a dweet in headless Chrome through harness.html, with real mouse and key events, and takes pictures.
// Usage:
//   node shoot.mjs outdir scenario.txt a.js [b.js ...]
// Each source file holds dweet source, or a packed dweet, which is unpacked first.
// Every source plays the same scenario, and each shot is compared with the first source's pixel by pixel.
// A scenario is one step per line:
//   frames N          run N frames
//   mouse X Y         move the mouse there
//   key K N           press key K (w, a, s or d) N times
//   walk K N          press key K N times, and after every press count whether the player is in a wall cell
//   place X Z         put the player at that spot of the map
//   shot NAME        write outdir/NAME-<source>.png and print the player's state
//   time N            run N frames and print how long one takes
import { spawn } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { unpack } from "./pack.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = 9400 + process.pid % 500;
// A frame that runs this long is a hang: the dweet's loop never ended.
const FRAME_LIMIT_MS = 4000;

const [outdir, scenarioFile, ...sourceFiles] = process.argv.slice(2);
if (!outdir || !scenarioFile || !sourceFiles.length) {
    console.error("usage: node shoot.mjs outdir scenario.txt a.js [b.js ...]");
    process.exit(2);
}
mkdirSync(outdir, { recursive: true });
const scenario = readFileSync(scenarioFile, "utf8").split("\n")
    .map(l => l.replace(/#.*/, "").trim()).filter(Boolean).map(l => l.split(/\s+/));
const sources = sourceFiles.map(f => {
    const text = readFileSync(f, "utf8").replace(/\n$/, "");
    return { label: basename(f).replace(/\.[^.]*$/, ""), code: text.startsWith("eval(unescape(") ? unpack(text) : text };
});

const chrome = spawn(CHROME, [
    "--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), "dweet-chrome-"))}`,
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
async function evaluate(expression, { timeout, awaitPromise = false } = {}) {
    const m = await send("Runtime.evaluate", { expression, returnByValue: true, timeout, awaitPromise });
    if (m.error) throw new Error(m.error.message);
    if (m.result.exceptionDetails) {
        const d = m.result.exceptionDetails;
        throw new Error(d.exception?.description ?? d.text);
    }
    return m.result.result.value;
}

const KEYS = { w: 87, a: 65, s: 83, d: 68 };

async function play(source, first) {
    await evaluate(`load(${JSON.stringify(source.code)})`, { awaitPromise: true });
    for (const [verb, a, b] of scenario) {
        if (verb === "frames") {
            // One frame per call, so a hang is pinned to its frame and cut off.
            for (let n = 0; n < Number(a); n++) {
                try {
                    await evaluate("step()", { timeout: FRAME_LIMIT_MS });
                } catch (err) {
                    const at = await evaluate("inner.frameNumber - 1");
                    console.log(`  FRAME ${at} FAILED: ${err.message.split("\n")[0]}`);
                    return false;
                }
            }
        } else if (verb === "time") {
            const from = process.hrtime.bigint();
            await evaluate(`step(${Number(a)})`);
            const ms = Number(process.hrtime.bigint() - from) / 1e6 / Number(a);
            console.log(`  ${ms.toFixed(1)} ms a frame over ${a} frames, X Z T = ${await evaluate("state()")}`);
        } else if (verb === "mouse") {
            await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: Number(a), y: Number(b) });
        } else if (verb === "key") {
            const key = { windowsVirtualKeyCode: KEYS[a], key: a, code: "Key" + a.toUpperCase() };
            for (let n = 0; n < Number(b ?? 1); n++) {
                await send("Input.dispatchKeyEvent", { type: "rawKeyDown", ...key });
                await send("Input.dispatchKeyEvent", { type: "keyUp", ...key });
            }
        } else if (verb === "place") {
            await evaluate(`inner.X = ${Number(a)}, inner.Z = ${Number(b)}`);
        } else if (verb === "walk") {
            const key = { windowsVirtualKeyCode: KEYS[a], key: a, code: "Key" + a.toUpperCase() };
            let inside = 0, first = "";
            for (let n = 0; n < Number(b ?? 1); n++) {
                await send("Input.dispatchKeyEvent", { type: "rawKeyDown", ...key });
                await send("Input.dispatchKeyEvent", { type: "keyUp", ...key });
                if (await evaluate("inWall()")) {
                    inside++;
                    first ||= `, first at press ${n + 1}, X Z T = ${await evaluate("state()")}`;
                }
            }
            console.log(`  walk ${a} ${b}: ${inside} presses ended in a wall${first}, now X Z T = ${await evaluate("state()")}`);
        } else if (verb === "shot") {
            const url = await evaluate("png()");
            const file = join(outdir, `${a}-${source.label}.png`);
            writeFileSync(file, Buffer.from(url.slice(url.indexOf(",") + 1), "base64"));
            let line = `  ${file}  X Z T = ${await evaluate("state()")}, ${await evaluate("inWall()") ? "IN A WALL" : "in the open"}, ${await evaluate("inked()")} pixels inked`;
            // The first source's pictures stay in the outer page to be compared against.
            if (first) await evaluate(`keep(${JSON.stringify(a)})`);
            else line += ` | against ${sources[0].label}: ${await evaluate(`diff(${JSON.stringify(a)})`)}`;
            console.log(line);
        } else {
            throw new Error(`unknown scenario step: ${verb}`);
        }
    }
    return true;
}

await send("Page.enable");
await send("Page.navigate", { url: "file://" + resolve(here, "harness.html") });
for (let n = 0; n < 100; n++) {
    if (await evaluate("typeof load === 'function' && document.readyState === 'complete'")) break;
    await new Promise(r => setTimeout(r, 50));
}
let ok = true;
for (const [i, source] of sources.entries()) {
    console.log(`${source.label}: ${source.code.length} characters`);
    ok = await play(source, i === 0) && ok;
}
ws.close();
chrome.kill();
process.exit(ok ? 0 : 1);
