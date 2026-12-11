import json
A = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
C = json.load(open('out_carpinchos.json'))
M = json.load(open('out_mate.json'))
T = json.load(open('out_trazo.json'))
car = [str(p['n']) + p['r'] for p in C]
mat = [p['g'] + "|" + "".join(A[a] + d + ('=' if t == 'o' else 'x') for a, d, t in p['e']) for p in M]
tra = [str(p['n']) + "|" + "".join(A[c] for c in p['k']) + "|" + "".join(A[w // 2] + ('h' if w % 2 == 0 else 'v') for w in p['w']) for p in T]
json.dump({'carpinchos': [p['s'] for p in C], 'mate': [p['s'] for p in M], 'trazo': [p['s'] for p in T]}, open('solutions.json', 'w'))
js = "/* Acertijos del día del nivel experto. Uno de cada juego por día, todos con solución única. */\n"
js += "window.RUMBO_ACERTIJOS = {\n"
js += '  carpinchos: ' + json.dumps(car, separators=(',', ':')) + ',\n'
js += '  mate: ' + json.dumps(mat, separators=(',', ':')) + ',\n'
js += '  trazo: ' + json.dumps(tra, separators=(',', ':')) + '\n'
js += "};\n"
open('acertijos.js', 'w').write(js)
print(len(js), 'bytes')
