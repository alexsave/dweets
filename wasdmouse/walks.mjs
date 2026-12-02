// Runs the key handlers of the dweets outside the browser on seeded walks, and counts steps that end inside a wall.
// Usage: node walks.mjs [walks] [seed]
// A walk is: move the mouse to a whole pixel, press one key a number of times, repeat.
const S = Math.sin, C = Math.cos;
const SEED = Number(process.argv[3] ?? 1);
let state = SEED;
// One seedable source for every draw.
const draw = n => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return Math.floor(state / 4294967296 * n);
};
const wall = (X, Z) => !((X | Z) % 9 > 2);
const CODES = [65, 83, 68, 87];

const players = {
    // collide.js: probe one unit ahead, then step a ninth.
    collide: () => {
        let X = 7, Z = 7;
        const W = (D, R) => (X - R * S(D) | Z + R * C(D)) % 9 > 2;
        return {
            key(code, T) {
                const D = T + (code | 57) * 527;
                W(D, 1) && (X -= S(D) / 9, Z += C(D) / 9);
            },
            at: () => [X, Z],
        };
    },
    // land.js: step a ninth onto the probed point itself.
    land: () => {
        let X = 7, Z = 7, A, B;
        const W = (D, R, T) => ((A = X - R * S(D += T)) | (B = Z + R * C(D))) % 9 > 2;
        return {
            key(code, T) {
                W((code | 57) * 527, true / 9, T) && (X = A, Z = B);
            },
            at: () => [X, Z],
        };
    },
};

const walks = Number(process.argv[2] ?? 2000);
for (const [name, make] of Object.entries(players)) {
    state = SEED;
    let steps = 0, inside = 0, first = null, nearest = Infinity;
    for (let n = 0; n < walks; n++) {
        const p = make();
        const log = [];
        for (let leg = 0; leg < 40; leg++) {
            const mx = draw(1920), code = CODES[draw(4)], presses = 1 + draw(120);
            log.push(`mouse ${mx} 540`, `key ${"asdw"[CODES.indexOf(code)]} ${presses}`);
            for (let i = 0; i < presses; i++) {
                p.key(code, mx / 90);
                const [X, Z] = p.at();
                steps++;
                if (wall(X, Z)) {
                    inside++;
                    if (!first) first = { n, leg, i, X, Z, log: log.slice() };
                }
            }
        }
    }
    console.log(`${name}: ${steps} steps over ${walks} walks, ${inside} ended inside a wall`);
    if (first) {
        console.log(`  first: walk ${first.n} leg ${first.leg} press ${first.i + 1} at X ${first.X.toFixed(4)} Z ${first.Z.toFixed(4)}`);
        console.log("  " + first.log.join("\n  "));
    }
}
