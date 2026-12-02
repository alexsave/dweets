// Searches short key-to-angle expressions for the collide dweet.
// Needed (relative to w): a = -pi/2, s = pi, d = +pi/2, and w lands on the ray center K + .5.
const P = Math.PI, TAU = 2 * P;
const KEYS = { a: 65, s: 83, d: 68, w: 87 };
const NEED = { a: -P / 2, s: P, d: P / 2 };
const wrap = v => ((v % TAU) + TAU + P) % TAU - P;
// numeric literals up to 4 chars
const lits = new Set();
for (let i = 0; i < 1000; i++) {
    for (const s of [String(i), "." + i, (i / 10).toString(), (i / 100).toString()]) if (s.length <= 4) lits.add(s);
}
for (let a = 1; a < 100; a++) for (let b = 0; b < 10; b++) { const s = a + "." + b; if (s.length <= 4) lits.add(s); }
const L = [...lits].filter(s => Number(s) > 0);
// shortest literal (with sign) for an offset K, as "+lit" or "-lit" or "" for 0
function bestK(target, tol) {
    let best = null;
    for (const s of ["", ...L]) {
        for (const sign of s ? ["+", "-"] : [""]) {
            const v = s ? (sign === "+" ? 1 : -1) * Number(s) : 0;
            const err = Math.abs(wrap(v - target));
            if (err < tol) {
                const str = sign + s;
                if (!best || str.length < best.str.length || (str.length === best.str.length && err < best.err)) best = { str, err };
            }
        }
    }
    return best;
}
const forms = [];
for (const k of L) {
    forms.push([`e.which*${k}`, n => n * Number(k)]);
    forms.push([`e.which/${k}`, n => n / Number(k)]);
    for (let m = 2; m < 200; m++) {
        forms.push([`e.which%${m}*${k}`, n => (n % m) * Number(k)]);
        forms.push([`e.which%${m}/${k}`, n => (n % m) / Number(k)]);
        forms.push([`e.which*${k}%${m}`, n => (n * Number(k)) % m]);
        forms.push([`(e.which&${m})*${k}`, n => (n & m) * Number(k)]);
        forms.push([`(e.which^${m})*${k}`, n => (n ^ m) * Number(k)]);
        forms.push([`(e.which|${m})*${k}`, n => (n | m) * Number(k)]);
        forms.push([`e.which%${m}%4*${k}`, n => (n % m % 4) * Number(k)]);
    }
}
const out = [];
for (const [s, f] of forms) {
    const fw = f(KEYS.w);
    let err = 0;
    for (const k of "asd") err = Math.max(err, Math.abs(wrap(f(KEYS[k]) - fw - NEED[k])));
    if (err > .045) continue;
    // ray center is T + j/w + K with center K + .5, so K = fw - .5
    const K = bestK(fw - .5, .045 - err + .03);
    if (!K) continue;
    out.push({ s, K: K.str, len: s.length + K.str.length, err: (err + K.err) * 180 / P });
}
out.sort((p, q) => p.len - q.len || p.err - q.err);
const seen = new Set();
for (const o of out) {
    if (seen.size > 25) break;
    const key = o.s + o.K;
    if (seen.has(key)) continue;
    seen.add(key);
    console.log(o.len, o.s, "  ray K:", JSON.stringify(o.K), "  worst err deg", o.err.toFixed(2));
}
