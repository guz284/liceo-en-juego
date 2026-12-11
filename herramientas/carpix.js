// Busca el programa más corto para cada nivel de Carpi programador.
// Bloques: flecha xk (k 1..6) y F xk. Principal hasta 8 bloques, F hasta 4.
"use strict";
const DIRS = { U: [0, -1], D: [0, 1], L: [-1, 0], R: [1, 0] };
const DK = ["U", "D", "L", "R"];
const MAXREP = 6, MAXMAIN = 8, MAXF = 4;

function parse(map) {
  const g = { w: map[0].length, h: map.length, rocks: new Set(), leaves: [], start: null, goal: null };
  map.forEach((row, y) => row.split("").forEach((ch, x) => {
    if (ch === "#") g.rocks.add(x + "," + y);
    if (ch === "S") g.start = [x, y];
    if (ch === "G") g.goal = [x, y];
    if (ch === "*") g.leaves.push([x, y]);
  }));
  g.leafIdx = new Map(g.leaves.map((p, i) => [p[0] + "," + p[1], i]));
  g.full = (1 << g.leaves.length) - 1;
  return g;
}

// Ejecuta una lista de pasos (dirección) desde un estado. Devuelve "win", null (choque) o [x,y,mask]
function stepRun(g, st, dirs) {
  let [x, y, m] = st;
  for (const d of dirs) {
    x += DIRS[d][0]; y += DIRS[d][1];
    if (x < 0 || y < 0 || x >= g.w || y >= g.h || g.rocks.has(x + "," + y)) return null;
    const li = g.leafIdx.get(x + "," + y);
    if (li !== undefined) m |= 1 << li;
    if (x === g.goal[0] && y === g.goal[1] && m === g.full) return "win";
  }
  return [x, y, m];
}

function expand(blocks, F) {
  const out = [];
  for (const b of blocks) {
    for (let k = 0; k < b.n; k++) {
      if (b.d === "F") out.push(...expand(F, []));
      else out.push(b.d);
    }
  }
  return out;
}

function bfs(g, F, maxDepth) {
  // movimientos posibles del programa principal
  const moves = [];
  for (const d of DK) for (let n = 1; n <= MAXREP; n++) moves.push({ d, n });
  if (F) for (let n = 1; n <= MAXREP; n++) moves.push({ d: "F", n });
  const fDirs = F ? expand(F, []) : null;
  const key = s => s[0] + "," + s[1] + "," + s[2];
  let frontier = [{ s: [g.start[0], g.start[1], 0], prog: [] }];
  const seen = new Set([key(frontier[0].s)]);
  for (let depth = 1; depth <= maxDepth; depth++) {
    const next = [];
    for (const node of frontier) {
      for (const mv of moves) {
        let dirs;
        if (mv.d === "F") { dirs = []; for (let k = 0; k < mv.n; k++) dirs.push(...fDirs); }
        else dirs = Array(mv.n).fill(mv.d);
        const r = stepRun(g, node.s, dirs);
        if (r === null) continue;
        const prog = node.prog.concat([mv]);
        if (r === "win") return { depth, prog };
        const k2 = key(r);
        if (seen.has(k2)) continue;
        seen.add(k2);
        next.push({ s: r, prog });
      }
    }
    frontier = next;
    if (!frontier.length) break;
  }
  return null;
}

function* fBodies(len) {
  const opts = [];
  for (const d of DK) for (let n = 1; n <= MAXREP; n++) opts.push({ d, n });
  function* rec(pref) {
    if (pref.length === len) { yield pref; return; }
    for (const o of opts) {
      if (pref.length && pref[pref.length - 1].d === o.d) continue;
      yield* rec(pref.concat([o]));
    }
  }
  yield* rec([]);
}

function solve(map) {
  const g = parse(map);
  let best = Infinity, bestProg = null;
  const noF = bfs(g, null, MAXMAIN);
  if (noF) { best = noF.depth; bestProg = { main: noF.prog, F: [] }; }
  for (let L = 1; L <= MAXF; L++) {
    if (L + 1 >= best) break;
    for (const F of fBodies(L)) {
      const maxD = Math.min(MAXMAIN, best - L - 1);
      if (maxD < 1) break;
      const r = bfs(g, F, maxD);
      if (r && r.prog.some(b => b.d === "F") && r.depth + L < best) {
        best = r.depth + L;
        bestProg = { main: r.prog, F: F };
      }
    }
  }
  return { best, prog: bestProg, noF: noF ? noF.depth : null };
}

function fmt(blocks) { return blocks.map(b => b.d + (b.n > 1 ? "x" + b.n : "")).join(" "); }

module.exports = { solve, parse, fmt, stepRun, expand };

if (require.main === module) {
  const levels = require(process.argv[2]);
  levels.forEach((lv, i) => {
    const t = Date.now();
    const r = solve(lv.map);
    console.log("Nivel " + (i + 1) + ": mejor " + r.best + " bloques (sin F: " + r.noF + ")  principal [" + (r.prog ? fmt(r.prog.main) : "-") + "]  F [" + (r.prog ? fmt(r.prog.F) : "") + "]  " + (Date.now() - t) + " ms");
  });
}
