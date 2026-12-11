// Verificación independiente de los acertijos: decodifica como el sitio y cuenta soluciones.
"use strict";
const fs = require("fs");
const vm = require("vm");
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(process.argv[2] || "../js/acertijos.js", "utf8"), ctx);
const B = ctx.window.RUMBO_ACERTIJOS;
// solutions.json es opcional: si está, además compara con la solución guardada
const SOL = fs.existsSync("solutions.json") ? JSON.parse(fs.readFileSync("solutions.json", "utf8")) : null;
const A = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

function decCarp(s) { const n = +s[0]; return { n, reg: s.slice(1).split("").map(ch => ch.charCodeAt(0) - 97) }; }
function decMate(s) {
  const [g, e] = s.split("|");
  const edges = [];
  for (let i = 0; i < e.length; i += 3) {
    const a = A.indexOf(e[i]);
    edges.push({ a, b: e[i + 1] === "h" ? a + 1 : a + 6, eq: e[i + 2] === "=" });
  }
  return { g: g.split("").map(ch => ch === "." ? null : ch === "M" ? 0 : 1), edges };
}
function decTrazo(s) {
  const [n, k, w] = s.split("|");
  const N = +n;
  const walls = new Set();
  for (let i = 0; i < w.length; i += 2) {
    const a = A.indexOf(w[i]);
    walls.add(a + "-" + (w[i + 1] === "h" ? a + 1 : a + N));
  }
  return { n: N, k: k.split("").map(ch => A.indexOf(ch)), walls };
}

let bad = 0;
// Carpinchos
B.carpinchos.forEach((s, idx) => {
  const { n, reg } = decCarp(s);
  if (reg.length !== n * n) { bad++; console.log("carp largo", idx); return; }
  for (let k = 0; k < n; k++) {
    const cells = reg.map((v, i) => v === k ? i : -1).filter(i => i >= 0);
    if (!cells.length) { bad++; console.log("carp región vacía", idx); return; }
    const seen = new Set([cells[0]]), st = [cells[0]];
    while (st.length) {
      const c = st.pop(), r = Math.floor(c / n), q = c % n;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => {
        const rr = r + dr, cc = q + dc;
        if (rr >= 0 && rr < n && cc >= 0 && cc < n && reg[rr * n + cc] === k && !seen.has(rr * n + cc)) { seen.add(rr * n + cc); st.push(rr * n + cc); }
      });
    }
    if (seen.size !== cells.length) { bad++; console.log("carp región partida", idx); return; }
  }
  // contar soluciones por celdas (sin asumir el orden por filas)
  const sols = [];
  const col = Array(n).fill(false), rg = Array(n).fill(false), pos = [];
  (function rec(r) {
    if (sols.length > 1) return;
    if (r === n) { sols.push(pos.slice()); return; }
    for (let c = 0; c < n; c++) {
      if (col[c] || rg[reg[r * n + c]]) continue;
      if (r > 0 && Math.abs(pos[r - 1] - c) <= 1) continue;
      col[c] = rg[reg[r * n + c]] = true; pos.push(c);
      rec(r + 1);
      col[c] = rg[reg[r * n + c]] = false; pos.pop();
    }
  })(0);
  if (sols.length !== 1 || (SOL && sols[0].join() !== SOL.carpinchos[idx].join())) { bad++; console.log("carp soluciones", idx, sols.length); }
});
// Mate y termo
B.mate.forEach((s, idx) => {
  const { g, edges } = decMate(s);
  const cur = g.slice();
  let count = 0, found = null;
  function lineOk(cells) {
    const v = cells.map(i => cur[i]);
    if (v.filter(x => x === 0).length > 3 || v.filter(x => x === 1).length > 3) return false;
    for (let i = 0; i < 4; i++) if (v[i] !== null && v[i] === v[i + 1] && v[i] === v[i + 2]) return false;
    return true;
  }
  function ok(i) {
    const r = Math.floor(i / 6), c = i % 6;
    if (!lineOk([0, 1, 2, 3, 4, 5].map(k => r * 6 + k))) return false;
    if (!lineOk([0, 1, 2, 3, 4, 5].map(k => k * 6 + c))) return false;
    for (const e of edges) if (cur[e.a] !== null && cur[e.b] !== null && (cur[e.a] === cur[e.b]) !== e.eq) return false;
    return true;
  }
  (function rec(i) {
    if (count > 1) return;
    if (i === 36) { count++; found = cur.slice(); return; }
    if (g[i] !== null) { if (ok(i)) rec(i + 1); return; }
    for (const v of [0, 1]) { cur[i] = v; if (ok(i)) rec(i + 1); }
    cur[i] = null;
  })(0);
  const want = SOL ? SOL.mate[idx].split("").map(ch => ch === "M" ? 0 : 1).join() : null;
  if (count !== 1 || (want && found.join() !== want)) { bad++; console.log("mate soluciones", idx, count); }
});
// De un trazo
B.trazo.forEach((s, idx) => {
  const { n, k, walls } = decTrazo(s);
  const total = n * n, end = k[k.length - 1];
  const order = new Map(k.map((c, i) => [c, i]));
  const blocked = (a, b) => walls.has(Math.min(a, b) + "-" + Math.max(a, b));
  const nb = i => {
    const r = Math.floor(i / n), c = i % n, out = [];
    if (r > 0) out.push(i - n); if (r < n - 1) out.push(i + n); if (c > 0) out.push(i - 1); if (c < n - 1) out.push(i + 1);
    return out.filter(j => !blocked(i, j));
  };
  const vis = new Uint8Array(total);
  let count = 0, found = null;
  const path = [k[0]];
  vis[k[0]] = 1;
  function reachableOk(cur) {
    // todas las libres alcanzables desde la actual
    const seen = new Uint8Array(total), st = [cur];
    seen[cur] = 1;
    let c = 0;
    while (st.length) { const x = st.pop(); for (const y of nb(x)) if (!vis[y] && !seen[y]) { seen[y] = 1; c++; st.push(y); } }
    return c === total - path.length;
  }
  (function rec(cur, nxt) {
    if (count > 1) return;
    if (path.length === total) { if (cur === end) { count++; found = path.slice(); } return; }
    for (const y of nb(cur)) {
      if (vis[y]) continue;
      let nn = nxt;
      if (order.has(y)) { if (order.get(y) !== nxt) continue; nn = nxt + 1; }
      if (y === end && path.length + 1 !== total) continue;
      vis[y] = 1; path.push(y);
      if (reachableOk(y)) rec(y, nn);
      vis[y] = 0; path.pop();
    }
  })(k[0], 1);
  if (count !== 1 || (SOL && found.join() !== SOL.trazo[idx].join())) { bad++; console.log("trazo soluciones", idx, count); }
  if (k.length > 13) { bad++; console.log("trazo demasiados números", idx); }
});
console.log(bad ? "PROBLEMAS: " + bad : "Todo bien: " + B.carpinchos.length + " carpinchos, " + B.mate.length + " mate, " + B.trazo.length + " trazo");
