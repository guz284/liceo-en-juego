"""Generador de tableros para Mate y termo (6x6, tres y tres por línea, nunca tres iguales seguidos).

Pistas: casillas ya puestas y signos entre casillas vecinas (= iguales, x distintas).
Cada tablero se resuelve razonando línea por línea, sin adivinar.
Salida: {g: 36 caracteres con . M T, e: lista de [celda, dir, tipo]}
  dir h = con la casilla de la derecha, v = con la de abajo; tipo = o x
"""
import random, json, sys, itertools

N = 6
H = N // 2

def lines():
    out = []
    for r in range(N):
        out.append([r * N + c for c in range(N)])
    for c in range(N):
        out.append([r * N + c for r in range(N)])
    return out

LINES = lines()

def line_ok(vals):
    # vals: lista con 0, 1 o None
    if vals.count(0) > H or vals.count(1) > H:
        return False
    for i in range(N - 2):
        a, b, c = vals[i], vals[i + 1], vals[i + 2]
        if a is not None and a == b == c:
            return False
    return True

def random_full(rng):
    g = [None] * (N * N)
    order = list(range(N * N))
    def ok_at(i):
        r, c = divmod(i, N)
        return line_ok([g[r * N + k] for k in range(N)]) and line_ok([g[k * N + c] for k in range(N)])
    def rec(k):
        if k == N * N:
            return True
        i = order[k]
        vs = [0, 1]; rng.shuffle(vs)
        for v in vs:
            g[i] = v
            if ok_at(i) and rec(k + 1):
                return True
        g[i] = None
        return False
    rec(0)
    return g

def all_line_fills(vals, edges_in_line):
    """Todas las formas de completar una línea respetando reglas y signos internos."""
    empties = [i for i, v in enumerate(vals) if v is None]
    res = []
    for bits in itertools.product((0, 1), repeat=len(empties)):
        cand = list(vals)
        for i, b in zip(empties, bits):
            cand[i] = b
        if cand.count(0) != H:
            continue
        if not line_ok(cand):
            continue
        good = True
        for (i, j, t) in edges_in_line:
            if (cand[i] == cand[j]) != (t == 'o'):
                good = False; break
        if good:
            res.append(cand)
    return res

def solve(givens, edges, allow_trial=False):
    """Resolución lógica por líneas. Devuelve (grilla, usó_prueba) o (None, _)."""
    g = list(givens)
    # signos por línea en coordenadas locales
    line_edges = []
    for L in LINES:
        pos = {cell: k for k, cell in enumerate(L)}
        le = []
        for (a, b, t) in edges:
            if a in pos and b in pos:
                le.append((pos[a], pos[b], t))
        line_edges.append(le)
    def propagate(g):
        changed = True
        while changed:
            changed = False
            for L, le in zip(LINES, line_edges):
                vals = [g[i] for i in L]
                if None not in vals:
                    if not line_ok(vals) or vals.count(0) != H:
                        return False
                    for (i, j, t) in le:
                        if (vals[i] == vals[j]) != (t == 'o'):
                            return False
                    continue
                fills = all_line_fills(vals, le)
                if not fills:
                    return False
                for k, cell in enumerate(L):
                    if g[cell] is None:
                        col = set(f[k] for f in fills)
                        if len(col) == 1:
                            g[cell] = col.pop()
                            changed = True
        return True
    if not propagate(g):
        return None, False
    used_trial = False
    if None in g and allow_trial:
        progress = True
        while None in g and progress:
            progress = False
            for i in range(N * N):
                if g[i] is not None:
                    continue
                for v in (0, 1):
                    t = list(g); t[i] = v
                    if not propagate(t):
                        g[i] = 1 - v
                        used_trial = True
                        progress = True
                        if not propagate(g):
                            return None, used_trial
                        break
                if progress:
                    break
    if None in g:
        return None, used_trial
    return g, used_trial

def simple_pass(g, edges):
    """Reglas que se le explican a quien juega. Devuelve True si avanzó, None si hay contradicción."""
    changed = False
    def setv(i, v):
        nonlocal changed
        if g[i] is None:
            g[i] = v; changed = True
            return True
        return g[i] == v
    for L in LINES:
        vals = [g[i] for i in L]
        for v in (0, 1):
            if vals.count(v) > H:
                return None
            if vals.count(v) == H:
                for i in L:
                    if g[i] is None:
                        setv(i, 1 - v)
        vals = [g[i] for i in L]
        for k in range(N - 1):
            a, b = vals[k], vals[k + 1]
            if a is not None and a == b:
                if k - 1 >= 0 and not setv(L[k - 1], 1 - a):
                    return None
                if k + 2 < N and not setv(L[k + 2], 1 - a):
                    return None
        vals = [g[i] for i in L]
        for k in range(N - 2):
            a, c = vals[k], vals[k + 2]
            if a is not None and a == c and not setv(L[k + 1], 1 - a):
                return None
    for (a, b, t) in edges:
        va, vb = g[a], g[b]
        if va is not None and vb is None:
            setv(b, va if t == 'o' else 1 - va)
        elif vb is not None and va is None:
            setv(a, vb if t == 'o' else 1 - vb)
        elif va is not None and vb is not None and (va == vb) != (t == 'o'):
            return None
    return changed

def enum_step(g, edges):
    """Un paso de razonamiento por línea completa. True si avanzó, None si contradicción."""
    for L in LINES:
        pos = {cell: k for k, cell in enumerate(L)}
        le = [(pos[a], pos[b], t) for (a, b, t) in edges if a in pos and b in pos]
        vals = [g[i] for i in L]
        if None not in vals:
            continue
        fills = all_line_fills(vals, le)
        if not fills:
            return None
        for k, cell in enumerate(L):
            if g[cell] is None:
                col = set(f[k] for f in fills)
                if len(col) == 1:
                    g[cell] = col.pop()
                    return True
    return False

def solve_graded(givens, edges):
    g = list(givens)
    stalls = 0
    while None in g:
        r = simple_pass(g, edges)
        if r is None:
            return None, stalls
        if r:
            continue
        r = enum_step(g, edges)
        if r is None or r is False:
            return None, stalls
        stalls += 1
    # verificación final
    for L in LINES:
        vals = [g[i] for i in L]
        if not line_ok(vals) or vals.count(0) != H:
            return None, stalls
    for (a, b, t) in edges:
        if (g[a] == g[b]) != (t == 'o'):
            return None, stalls
    return g, stalls

MAXSTALL = 2

def make(rng, want_trial=False):
    while True:
        sol = random_full(rng)
        cells = list(range(N * N))
        edge_c = []
        for r in range(N):
            for c in range(N):
                i = r * N + c
                if c < N - 1:
                    edge_c.append((i, i + 1, 'o' if sol[i] == sol[i + 1] else 'x'))
                if r < N - 1:
                    edge_c.append((i, i + N, 'o' if sol[i] == sol[i + N] else 'x'))
        pool = [('g', c) for c in cells] + [('e', e) for e in edge_c]
        rng.shuffle(pool)
        givens = [None] * (N * N)
        edges = []
        def good():
            res, st = solve_graded(givens, edges)
            return res is not None and st <= MAXSTALL
        for kind, item in pool:
            if kind == 'g':
                givens[item] = sol[item]
            else:
                edges.append(item)
            if good():
                break
        else:
            continue
        items = [('g', i) for i in range(N * N) if givens[i] is not None] + [('e', e) for e in edges]
        rng.shuffle(items)
        for kind, item in items:
            if kind == 'g':
                keep = givens[item]; givens[item] = None
                if not good():
                    givens[item] = keep
            else:
                edges.remove(item)
                if not good():
                    edges.append(item)
        res, st = solve_graded(givens, edges)
        assert res == sol
        ng = sum(1 for v in givens if v is not None)
        if len(edges) < 3 or ng < 4:
            continue
        gs = "".join('.' if v is None else ('M' if v == 0 else 'T') for v in givens)
        es = [[a, 'h' if b == a + 1 else 'v', t] for (a, b, t) in edges]
        sol_s = "".join('M' if v == 0 else 'T' for v in sol)
        return {"g": gs, "e": sorted(es), "s": sol_s, "st": st}

def unique_count(givens, edges, limit=2):
    g = list(givens)
    cnt = [0]
    def ok_cell(i):
        r, c = divmod(i, N)
        if not line_ok([g[r * N + k] for k in range(N)]):
            return False
        if not line_ok([g[k * N + c] for k in range(N)]):
            return False
        for (a, b, t) in edges:
            if g[a] is not None and g[b] is not None and (g[a] == g[b]) != (t == 'o'):
                return False
        return True
    def rec(i):
        if i == N * N:
            cnt[0] += 1
            return cnt[0] >= limit
        if g[i] is not None:
            return rec(i + 1)
        for v in (0, 1):
            g[i] = v
            if ok_cell(i) and rec(i + 1):
                return True
        g[i] = None
        return False
    rec(0)
    return cnt[0]

if __name__ == "__main__":
    count = int(sys.argv[1]) if len(sys.argv) > 1 else 10
    seed = int(sys.argv[2]) if len(sys.argv) > 2 else 11
    rng = random.Random(seed)
    out, seen = [], set()
    while len(out) < count:
        pz = make(rng)
        key = pz["g"] + json.dumps(pz["e"])
        if key in seen:
            continue
        givens = [None if ch == '.' else (0 if ch == 'M' else 1) for ch in pz["g"]]
        edges = [(a, a + 1 if d == 'h' else a + N, t) for a, d, t in pz["e"]]
        assert unique_count(givens, edges) == 1
        seen.add(key)
        out.append(pz)
        if len(out) % 25 == 0:
            print(len(out), file=sys.stderr)
    json.dump(out, sys.stdout)
