"""Generador de tableros para De un trazo.

Un solo trazo que une los números en orden y pasa por todas las casillas.
Algunas paredes cortan el paso. Cada tablero tiene solución única.
Salida: {n, k: celdas de los números en orden, w: paredes (celda*2 + 0 derecha / 1 abajo)}
"""
import random, json, sys

def neighbors(n):
    nb = []
    for i in range(n * n):
        r, c = divmod(i, n)
        out = []
        if r > 0: out.append(i - n)
        if r < n - 1: out.append(i + n)
        if c > 0: out.append(i - 1)
        if c < n - 1: out.append(i + 1)
        nb.append(out)
    return nb

def wall_id(a, b, n):
    a, b = min(a, b), max(a, b)
    return a * 2 + (0 if b == a + 1 else 1)

def random_path(n, rng, moves=None):
    # camino en serpentina y después muchos "mordiscos" (backbite) al azar
    path = []
    for r in range(n):
        row = [r * n + c for c in range(n)]
        path += row if r % 2 == 0 else row[::-1]
    nb = neighbors(n)
    moves = moves or n * n * 60
    for _ in range(moves):
        if rng.random() < 0.5:
            path.reverse()
        end = path[-1]
        prev = path[-2]
        choices = [q for q in nb[end] if q != prev]
        if not choices:
            continue
        q = rng.choice(choices)
        i = path.index(q)
        path = path[:i + 1] + path[i + 1:][::-1]
    return path

def count_paths(n, ks, walls, limit=2, want_alt=None):
    nb = neighbors(n)
    adj = [[q for q in nb[i] if wall_id(i, q, n) not in walls] for i in range(n * n)]
    total = n * n
    order = {cell: idx for idx, cell in enumerate(ks)}
    end = ks[-1]
    found = [0]
    alt = [None]
    path = [ks[0]]
    def connected_ok(visited, cur):
        # las casillas libres tienen que estar conectadas con la actual
        free = total - bin(visited).count("1")
        if free == 0:
            return True
        seen = 0
        stack = [cur]
        mark = 1 << cur
        while stack:
            x = stack.pop()
            for y in adj[x]:
                if not (visited >> y) & 1 and not (mark >> y) & 1:
                    mark |= 1 << y
                    seen += 1
                    stack.append(y)
        if seen != free:
            return False
        # ninguna casilla libre puede quedar como callejón, salvo el final
        dead = 0
        for x in range(total):
            if (visited >> x) & 1:
                continue
            d = 0
            for y in adj[x]:
                if not (visited >> y) & 1 or y == cur:
                    d += 1
            if d == 0:
                return False
            if d == 1 and x != end:
                dead += 1
                if dead > 0:
                    return False
        return True
    def rec(cur, visited, nxt, count):
        if count == total:
            if cur == end:
                found[0] += 1
                if want_alt is not None and path != want_alt and alt[0] is None:
                    alt[0] = list(path)
                return found[0] >= limit
            return False
        for y in adj[cur]:
            if (visited >> y) & 1:
                continue
            if y in order:
                if order[y] != nxt:
                    continue
                if y == end and count + 1 != total:
                    continue
                nn = nxt + 1
            else:
                nn = nxt
            v2 = visited | (1 << y)
            if not connected_ok(v2, y):
                continue
            path.append(y)
            if rec(y, v2, nn, count + 1):
                return True
            path.pop()
        return False
    rec(ks[0], 1 << ks[0], 1, 1)
    return found[0], alt[0]

def make(n, rng, kmin, kmax, wmax):
    while True:
        sol = random_path(n, rng)
        k = rng.randint(kmin, kmax)
        inner = sorted(rng.sample(range(1, n * n - 1), k - 2))
        # que los números no queden pegados uno atrás del otro
        if any(b - a < 2 for a, b in zip([0] + inner, inner + [n * n - 1])):
            continue
        idx = [0] + inner + [n * n - 1]
        ks = [sol[i] for i in idx]
        sol_edges = set(wall_id(sol[i], sol[i + 1], n) for i in range(len(sol) - 1))
        walls = set()
        tries = 0
        while True:
            tries += 1
            if tries > 40:
                break
            cnt, alt = count_paths(n, ks, walls, limit=2, want_alt=sol)
            if cnt == 1:
                break
            if alt is None:
                # buscar cualquier camino distinto de la solución
                cnt2, alt = count_paths(n, ks, walls, limit=3, want_alt=sol)
                if alt is None:
                    break
            alt_edges = [wall_id(alt[i], alt[i + 1], n) for i in range(len(alt) - 1)]
            cands = [e for e in alt_edges if e not in sol_edges and e not in walls]
            if len(walls) < wmax and cands:
                walls.add(rng.choice(cands))
            else:
                # sumar un número en un lugar donde la alternativa difiere
                pos = {cell: i for i, cell in enumerate(sol)}
                diffs = [i for i in range(1, n * n - 1) if sol[i] != alt[i] and sol[i] not in ks]
                if not diffs:
                    break
                j = rng.choice(diffs)
                idx = sorted(set(idx + [j]))
                ks = [sol[i] for i in idx]
        cnt, _ = count_paths(n, ks, walls, limit=2)
        if cnt != 1 or len(ks) > (11 if n == 6 else 13):
            continue
        return {"n": n, "k": ks, "w": sorted(walls), "s": sol}

if __name__ == "__main__":
    count = int(sys.argv[1]) if len(sys.argv) > 1 else 10
    seed = int(sys.argv[2]) if len(sys.argv) > 2 else 5
    rng = random.Random(seed)
    out, seen = [], set()
    i = 0
    while len(out) < count:
        n = 7 if i % 4 == 3 else 6
        pz = make(n, rng, 6 if n == 6 else 7, 9 if n == 6 else 11, 7 if n == 6 else 9)
        key = json.dumps([pz["k"], pz["w"]])
        if key in seen:
            continue
        seen.add(key)
        out.append(pz)
        i += 1
        if len(out) % 25 == 0:
            print(len(out), file=sys.stderr)
    json.dump(out, sys.stdout)
