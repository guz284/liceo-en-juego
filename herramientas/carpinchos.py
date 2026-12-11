"""Generador de tableros para Carpinchos (una ficha por fila, columna y laguna, sin tocarse).

Cada tablero tiene solución única y se resuelve con deducciones, sin adivinar.
Salida: lista de dicts {n, r} donde r es la cadena de regiones fila por fila (letras a..i).
"""
import random, itertools, json, sys

def perm_ok(p):
    return all(abs(p[i] - p[i + 1]) > 1 for i in range(len(p) - 1))

def random_perm(n, rng):
    while True:
        p = list(range(n)); rng.shuffle(p)
        if perm_ok(p):
            return p

def grow(n, seeds, rng):
    reg = [[-1] * n for _ in range(n)]
    for k, (r, c) in enumerate(seeds):
        reg[r][c] = k
    left = n * n - n
    # pesos distintos por región para que haya lagunas grandes y chicas
    w = [rng.choice([1, 1, 2, 3, 4]) for _ in range(n)]
    while left:
        k = rng.choices(range(n), weights=w)[0]
        cand = []
        for r in range(n):
            for c in range(n):
                if reg[r][c] != k:
                    continue
                for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    rr, cc = r + dr, c + dc
                    if 0 <= rr < n and 0 <= cc < n and reg[rr][cc] == -1:
                        cand.append((rr, cc))
        if not cand:
            w[k] = 0
            if not any(w):
                return None
            continue
        r, c = rng.choice(cand)
        reg[r][c] = k
        left -= 1
    return reg

def count_solutions(reg, n, limit=2):
    cols = [False] * n
    regs = [False] * n
    sols = [0]
    def rec(r, pc):
        if r == n:
            sols[0] += 1
            return sols[0] >= limit
        for c in range(n):
            if cols[c] or regs[reg[r][c]] or abs(c - pc) <= 1:
                continue
            cols[c] = regs[reg[r][c]] = True
            if rec(r + 1, c):
                return True
            cols[c] = regs[reg[r][c]] = False
        return False
    rec(0, -10)
    return sols[0]

def solve_logic(reg, n):
    """Devuelve (resuelto, nivel máximo de técnica usado, solución)."""
    cand = [[True] * n for _ in range(n)]
    placed = {}
    units = []
    for r in range(n):
        units.append(('r', r, [(r, c) for c in range(n)]))
    for c in range(n):
        units.append(('c', c, [(r, c) for r in range(n)]))
    for k in range(n):
        units.append(('g', k, [(r, c) for r in range(n) for c in range(n) if reg[r][c] == k]))
    level = 0

    def unit_done(u):
        return any(cell in placed for cell in u[2])

    def cands(u):
        return [cell for cell in u[2] if cand[cell[0]][cell[1]] and cell not in placed]

    def kill_set(r, c):
        out = set()
        for cc in range(n):
            out.add((r, cc))
        for rr in range(n):
            out.add((rr, c))
        for rr in range(n):
            for cc in range(n):
                if reg[rr][cc] == reg[r][c]:
                    out.add((rr, cc))
        for dr in (-1, 0, 1):
            for dc in (-1, 0, 1):
                rr, cc = r + dr, c + dc
                if 0 <= rr < n and 0 <= cc < n:
                    out.add((rr, cc))
        out.discard((r, c))
        return out

    def place(r, c):
        placed[(r, c)] = True
        for (rr, cc) in kill_set(r, c):
            cand[rr][cc] = False

    def contradiction():
        for u in units:
            if not unit_done(u) and not cands(u):
                return True
        return False

    while len(placed) < n:
        if contradiction():
            return False, level, None
        progress = False
        # 1. únicos
        for u in units:
            if unit_done(u):
                continue
            cs = cands(u)
            if len(cs) == 1:
                place(*cs[0])
                level = max(level, 1)
                progress = True
                break
        if progress:
            continue
        # 2. confinamiento simple
        for u in units:
            if unit_done(u):
                continue
            cs = cands(u)
            for kind in ('r', 'c', 'g'):
                if kind == u[0]:
                    continue
                keys = set((cell[0] if kind == 'r' else cell[1] if kind == 'c' else reg[cell[0]][cell[1]]) for cell in cs)
                if len(keys) == 1:
                    key = keys.pop()
                    for (rr, cc) in [(a, b) for a in range(n) for b in range(n)]:
                        inunit = (rr == key) if kind == 'r' else (cc == key) if kind == 'c' else (reg[rr][cc] == key)
                        if inunit and (rr, cc) not in cs and cand[rr][cc] and (rr, cc) not in placed:
                            cand[rr][cc] = False
                            progress = True
            if progress:
                level = max(level, 2)
                break
        if progress:
            continue
        # 3. bloqueo: una ficha ahí dejaría a una fila, columna o laguna sin lugar
        for r in range(n):
            for c in range(n):
                if not cand[r][c] or (r, c) in placed:
                    continue
                ks = kill_set(r, c)
                for u in units:
                    if unit_done(u) or (r, c) in u[2]:
                        continue
                    cs = cands(u)
                    if cs and all(cell in ks for cell in cs):
                        cand[r][c] = False
                        progress = True
                        break
                if progress:
                    break
            if progress:
                break
        if progress:
            level = max(level, 3)
            continue
        # 4. confinamiento de k grupos (k = 2, 3)
        for k in (2, 3):
            for A, B in (('g', 'r'), ('g', 'c'), ('r', 'g'), ('c', 'g')):
                open_units = [u for u in units if u[0] == A and not unit_done(u)]
                for combo in itertools.combinations(open_units, k):
                    cells = set()
                    for u in combo:
                        cells.update(cands(u))
                    keyf = (lambda cell: cell[0]) if B == 'r' else (lambda cell: cell[1]) if B == 'c' else (lambda cell: reg[cell[0]][cell[1]])
                    keys = set(keyf(cell) for cell in cells)
                    if len(keys) == k:
                        for rr in range(n):
                            for cc in range(n):
                                if keyf((rr, cc)) in keys and (rr, cc) not in cells and cand[rr][cc] and (rr, cc) not in placed:
                                    cand[rr][cc] = False
                                    progress = True
                    if progress:
                        break
                if progress:
                    break
            if progress:
                level = max(level, 2 + k)  # 4 o 5
                break
        if not progress:
            return False, level, None
    sol = sorted(placed)
    return True, level, [c for (_, c) in sol]

def connected_without(reg, n, k, skip):
    cells = [(r, c) for r in range(n) for c in range(n) if reg[r][c] == k and (r, c) != skip]
    if not cells:
        return False
    seen = {cells[0]}
    st = [cells[0]]
    S = set(cells)
    while st:
        r, c = st.pop()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nb = (r + dr, c + dc)
            if nb in S and nb not in seen:
                seen.add(nb); st.append(nb)
    return len(seen) == len(cells)

def refine(reg, n, seeds, rng, iters=1500):
    seedset = set(seeds)
    cur = count_solutions(reg, n, limit=40)
    for _ in range(iters):
        if cur == 1:
            return reg
        r, c = rng.randrange(n), rng.randrange(n)
        if (r, c) in seedset:
            continue
        old = reg[r][c]
        nbs = set()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            rr, cc = r + dr, c + dc
            if 0 <= rr < n and 0 <= cc < n and reg[rr][cc] != old:
                nbs.add(reg[rr][cc])
        if not nbs:
            continue
        if not connected_without(reg, n, old, (r, c)):
            continue
        reg[r][c] = rng.choice(sorted(nbs))
        cnt = count_solutions(reg, n, limit=40)
        if cnt == 0 or cnt > cur:
            reg[r][c] = old
        else:
            cur = cnt
    return reg if cur == 1 else None

def make(n, rng, max_level):
    for _ in range(400):
        p = random_perm(n, rng)
        seeds = [(r, p[r]) for r in range(n)]
        reg = grow(n, seeds, rng)
        if reg is None:
            continue
        reg = refine(reg, n, seeds, rng)
        if reg is None:
            continue
        sizes = [sum(row.count(k) for row in reg) for k in range(n)]
        if sizes.count(1) > 1:
            continue
        ok, level, sol = solve_logic(reg, n)
        if not ok or level > max_level or level < 2:
            continue
        s = "".join("abcdefghi"[reg[r][c]] for r in range(n) for c in range(n))
        return {"n": n, "r": s, "lv": level, "s": sol}
    raise RuntimeError("no salió")

if __name__ == "__main__":
    count = int(sys.argv[1]) if len(sys.argv) > 1 else 10
    seed = int(sys.argv[2]) if len(sys.argv) > 2 else 7
    rng = random.Random(seed)
    out = []
    seen = set()
    i = 0
    while len(out) < count:
        # semana tipo: 7, 8, 7, 8, 8, 9, 8
        n = [7, 8, 7, 8, 8, 9, 8][i % 7]
        max_level = 3 if n == 7 else 4
        pz = make(n, rng, max_level)
        if pz["r"] in seen:
            continue
        seen.add(pz["r"])
        out.append(pz)
        i += 1
        if len(out) % 25 == 0:
            print(len(out), file=sys.stderr)
    json.dump(out, sys.stdout)
