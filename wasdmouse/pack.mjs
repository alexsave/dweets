// Packs dweet source into the 140 character form and measures it.
// Usage:
//   node pack.mjs pack   file.js    print the packed dweet and its measured length
//   node pack.mjs unpack file.txt   print the source inside a packed dweet
//   node pack.mjs readme            check the dweets in README.md against each other
// Dwitter counts code points, and every surrogate pair holds two source characters.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const LIMIT = 140;
const HEAD = "eval(unescape(escape`";
const TAIL = "`.replace(/u../g,'')))";

// Code points, which is what dwitter's counter shows.
export const count = s => [...s].length;

export function pack(source) {
    for (const ch of source) {
        if (ch.length > 1 || ch.charCodeAt(0) > 127) throw new Error(`source has a character outside ASCII: ${ch}`);
        if (ch === "\n" || ch === "\r") throw new Error("source has a line break");
    }
    // An odd source gets one trailing space, since a pair always carries two characters.
    const padded = source.length % 2 ? source + " " : source;
    let body = "";
    for (let i = 0; i < padded.length; i += 2) {
        body += String.fromCharCode(0xD800 + padded.charCodeAt(i), 0xDC00 + padded.charCodeAt(i + 1));
    }
    const packed = HEAD + body + TAIL;
    if (unpack(packed) !== padded) throw new Error("the packed dweet does not unpack to its source");
    return packed;
}

// The same steps the dweet runs on itself, with eval left off.
export function unpack(packed) {
    if (!packed.startsWith(HEAD) || !packed.endsWith(TAIL)) throw new Error("not a packed dweet");
    return unescape(escape(packed.slice(HEAD.length, -TAIL.length)).replace(/u../g, ""));
}

export function report(source) {
    const packed = pack(source);
    const packedLength = count(packed);
    const pairs = LIMIT - count(HEAD) - count(TAIL);
    return {
        source, packed, packedLength,
        sourceLength: source.length,
        fits: packedLength <= LIMIT,
        spare: pairs * 2 - source.length,
    };
}

const here = dirname(fileURLToPath(import.meta.url));
if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const [mode, file] = process.argv.slice(2);
    if (mode === "pack") {
        const r = report(readFileSync(file, "utf8").replace(/\n$/, ""));
        console.log(r.packed);
        console.log(`source ${r.sourceLength} characters, packed ${r.packedLength} of ${LIMIT}, `
            + (r.fits ? `${r.spare} source characters spare` : `${-r.spare} source characters TOO LONG`));
        process.exit(r.fits ? 0 : 1);
    } else if (mode === "unpack") {
        console.log(unpack(readFileSync(file, "utf8").trim()));
    } else if (mode === "readme") {
        // Every packed dweet in the README must fit, and the block after it must be the source it unpacks to.
        const text = readFileSync(join(here, "README.md"), "utf8");
        const blocks = [...text.matchAll(/```js\n([\s\S]*?)\n```/g)].map(m => m[1]);
        let bad = 0;
        blocks.forEach((b, i) => {
            if (!b.startsWith(HEAD)) return;
            const source = unpack(b);
            const n = count(b);
            const same = blocks[i + 1] === source || blocks[i + 1] === source.trimEnd();
            console.log(`packed ${n} of ${LIMIT}, source ${source.trimEnd().length} characters, `
                + `the block after it ${same ? "matches" : "DIFFERS"}`);
            if (n > LIMIT || !same) bad++;
        });
        process.exit(bad ? 1 : 0);
    } else {
        console.error("usage: node pack.mjs pack file.js | unpack file.txt | readme");
        process.exit(2);
    }
}
