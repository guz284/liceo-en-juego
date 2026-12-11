/* Nivel experto de Liceo en juego. Se suma al contenido clásico sin cambiarlo. */
(function () {
  var D = window.RUMBO_DATA;
  var P = " %"; // espacio fino antes del signo de porcentaje

  var ui = {
    "x.level.legend": { es: "Nivel de los retos", en: "Game level" },
    "x.level.c": { es: "Clásico", en: "Classic" },
    "x.level.cSub": { es: "Para arrancar", en: "A good place to start" },
    "x.level.x": { es: "Experto", en: "Expert" },
    "x.level.xSub": { es: "Para quien quiere más", en: "For when you want more" },
    "x.level.doodle": { es: "¿te animás?", en: "dare you?" },
    "x.level.on": { es: "Nivel experto. Lo que ganes acá es dorado.", en: "Expert level. Everything you win here is gold." },
    "x.level.off": { es: "Volviste al nivel clásico.", en: "Back to classic." },

    "x.lead": {
      es: "Un acertijo nuevo por día, el mismo para todo el liceo, y tres retos para pensar en serio. Lo que ganás acá va a la colección dorada del álbum.",
      en: "A new puzzle every day, the same for the whole school, and three games that take real thinking. Everything you win here goes into the album's gold collection."
    },
    "x.today": { es: "Acertijos de hoy", en: "Today's puzzles" },
    "x.todayNote": { es: "Cambian a la medianoche. Si resolvés el del día, tu racha sube.", en: "They change at midnight. Solve the daily one and your streak grows." },
    "x.gamesTitle": { es: "Retos expertos", en: "Expert games" },
    "x.goldNote": { es: "Cada acertijo y cada reto te da un sobre dorado la primera vez.", en: "Each puzzle and each game earns you a gold pack the first time." },
    "x.goldLink": { es: "Ver la colección dorada", en: "See the gold collection" },

    "x.pz.num": { es: "N.º {n}", en: "No. {n}" },
    "x.pz.play": { es: "Jugar", en: "Play" },
    "x.pz.solved": { es: "Resuelto en {t}", en: "Solved in {t}" },
    "x.pz.streak": { es: "Racha {n}", en: "Streak {n}" },
    "x.pz.streakLabel": { es: "Racha de {n} días seguidos", en: "{n}-day streak" },
    "x.pz.streakLabel1": { es: "Racha de 1 día", en: "1-day streak" },
    "x.pz.open": { es: "Jugar {g} N.º {n}", en: "Play {g} No. {n}" },
    "x.pz.title": { es: "{g} N.º {n}", en: "{g} No. {n}" },
    "x.pz.rules": { es: "Cómo se juega", en: "How to play" },
    "x.pz.undo": { es: "Deshacer", en: "Undo" },
    "x.pz.clear": { es: "Empezar de nuevo", en: "Start over" },
    "x.pz.prev": { es: "Anterior", en: "Previous" },
    "x.pz.next": { es: "Siguiente", en: "Next" },
    "x.pz.today": { es: "El de hoy", en: "Today's" },
    "x.pz.archive": { es: "Es de otro día y no suma a la racha.", en: "This one's from another day and doesn't count toward your streak." },
    "x.pz.startNote": { es: "El reloj arranca con tu primera jugada.", en: "The clock starts with your first move." },
    "x.pz.already": { es: "Ya lo resolviste en {t}. Si lo jugás de nuevo, queda el primer tiempo.", en: "You already solved it in {t}. Play again if you like, your first time stays." },
    "x.pz.win": { es: "¡Resuelto!", en: "Solved!" },
    "x.pz.winTime": { es: "en {t}", en: "in {t}" },
    "x.pz.again": { es: "Jugar el anterior", en: "Play the previous one" },
    "x.pz.board": { es: "Tablero", en: "Board" },
    "x.pz.time": { es: "Tiempo", en: "Time" },
    "x.share.pz": { es: "Resolví {g} N.º {n} en {t}{h}. ¿Me ganás?", en: "I solved {g} No. {n} in {t}{h}. Can you beat me?" },

    "x.ca.empty": { es: "vacía", en: "empty" },
    "x.ca.mark": { es: "con una X", en: "marked with an X" },
    "x.ca.carpi": { es: "con un carpincho", en: "with a capybara" },
    "x.ca.cell": { es: "Fila {r}, columna {c}, laguna {g}, {s}", en: "Row {r}, column {c}, pond {g}, {s}" },
    "x.ca.bad": { es: "Hay carpinchos que no pueden estar juntos.", en: "Some capybaras can't be there together." },
    "x.ca.count": { es: "{n} de {t} carpinchos", en: "{n} of {t} capybaras" },

    "x.ma.empty": { es: "vacía", en: "empty" },
    "x.ma.M": { es: "mate", en: "mate" },
    "x.ma.T": { es: "termo", en: "flask" },
    "x.ma.fixed": { es: "fija", en: "fixed" },
    "x.ma.cell": { es: "Fila {r}, columna {c}, {s}", en: "Row {r}, column {c}, {s}" },
    "x.ma.bad": { es: "Algo no cierra. Mirá lo marcado en rojo.", en: "Something's off. Check what's marked in red." },
    "x.ma.eqR": { es: "igual a la de la derecha", en: "same as the one on the right" },
    "x.ma.neR": { es: "distinta de la de la derecha", en: "different from the one on the right" },
    "x.ma.eqL": { es: "igual a la de la izquierda", en: "same as the one on the left" },
    "x.ma.neL": { es: "distinta de la de la izquierda", en: "different from the one on the left" },
    "x.ma.eqD": { es: "igual a la de abajo", en: "same as the one below" },
    "x.ma.neD": { es: "distinta de la de abajo", en: "different from the one below" },
    "x.ma.eqU": { es: "igual a la de arriba", en: "same as the one above" },
    "x.ma.neU": { es: "distinta de la de arriba", en: "different from the one above" },

    "x.tz.order": { es: "Antes pasá por el {n}.", en: "Go through {n} first." },
    "x.tz.end": { es: "El {n} es el final. Primero pasá por todas las casillas.", en: "{n} is the end. Fill every cell first." },
    "x.tz.wall": { es: "Ahí hay una pared.", en: "There's a wall there." },
    "x.tz.count": { es: "{n} de {t} casillas", en: "{n} of {t} cells" },
    "x.tz.keys": { es: "Con teclado, las flechas dibujan y la tecla de borrar vuelve un paso.", en: "On a keyboard, arrows draw and Backspace steps back." },
    "x.tz.board": { es: "Tablero de {n} por {n}. El trazo va por {k} casillas y está en la fila {r}, columna {c}.", en: "{n} by {n} board. The stroke covers {k} cells and is at row {r}, column {c}." },

    "x.cg.main": { es: "Principal", en: "Main" },
    "x.cg.fn": { es: "Función F", en: "Function F" },
    "x.cg.editing": { es: "Estás armando", en: "You're building" },
    "x.cg.F": { es: "Usar F", en: "Use F" },
    "x.cg.FLabel": { es: "Sumar un bloque que llama a la función F", en: "Add a block that calls function F" },
    "x.cg.fEmpty": { es: "Tocá Función F y armala con flechas.", en: "Tap Function F and build it with arrows." },
    "x.cg.mainEmpty": { es: "Sumá flechas o el bloque F.", en: "Add arrows or the F block." },
    "x.cg.fNeeded": { es: "La función F está vacía. Armala antes de usarla.", en: "Function F is empty. Build it before using it." },
    "x.cg.fFull": { es: "La función F lleva hasta 4 bloques.", en: "Function F holds up to 4 blocks." },
    "x.cg.mainFull": { es: "El programa principal lleva hasta 8 bloques. Probá con F.", en: "The main program holds up to 8 blocks. Try F." },
    "x.cg.noFinF": { es: "F no puede llamarse a sí misma.", en: "F can't call itself." },
    "x.cg.leaves": { es: "Le faltaron {n} hojitas.", en: "{n} leaves left behind." },
    "x.cg.leaf1": { es: "Le faltó 1 hojita.", en: "1 leaf left behind." },
    "x.cg.count": { es: "{n} de {m}", en: "{n} of {m}" },
    "x.cg.total": { es: "{n} bloques en total", en: "{n} blocks in total" },
    "x.cg.keys": { es: "Con teclado, las flechas suman bloques, F llama a la función, R repite y la tecla de borrar quita el último. Tocá Principal o Función F para elegir qué armás.", en: "On a keyboard, arrows add blocks, F calls the function, R repeats and Backspace removes the last one. Tap Main or Function F to choose what you're building." },
    "x.cg.board": { es: "Mapa del nivel con Carpi, piedras, hojitas y la laguna", en: "Level map with Carpi, rocks, leaves and the pond" },
    "x.cg.of": { es: "de 18 estrellas", en: "out of 18 stars" },
    "x.cg.msgAll": { es: "¡18 estrellas! Pensás como programador.", en: "18 stars! You think like a programmer." },
    "x.cg.best": { es: "Récord {s} de 18 estrellas", en: "Best {s} of 18 stars" },
    "x.share.carpi": { es: "Saqué {s} de 18 estrellas en Carpi programador{h}. ¿Me ganás?", en: "I got {s} out of 18 stars in Carpi codes{h}. Can you beat me?" },

    "x.qz.rules": {
      es: "Acertar suma 3, 4 o 5 puntos según la dificultad. Errar resta 1. Si no estás seguro, podés pasar.",
      en: "A right answer earns 3, 4 or 5 points depending on difficulty. A wrong one costs 1. Not sure? You can pass."
    },
    "x.qz.worth": { es: "Vale {p}", en: "Worth {p}" },
    "x.qz.level": { es: "Dificultad {n} de 3", en: "Difficulty {n} of 3" },
    "x.qz.pass": { es: "Paso", en: "Pass" },
    "x.qz.passLabel": { es: "Pasar, suma 0", en: "Pass, scores 0" },
    "x.qz.passed": { es: "Pasaste.", en: "You passed." },
    "x.qz.pts": { es: "{n} puntos", en: "{n} points" },
    "x.qz.pt1": { es: "{n} punto", en: "{n} point" },
    "x.qz.ptsLabel": { es: "Llevás {n} puntos", en: "{n} points so far" },
    "x.qz.plus": { es: "+{n}", en: "+{n}" },
    "x.qz.score": { es: "{s} de {t} puntos", en: "{s} of {t} points" },
    "x.qz.of": { es: "de {t} puntos", en: "out of {t} points" },
    "x.qz.detail": { es: "{r} bien, {w} mal y {p} sin responder, en {sec} segundos", en: "{r} right, {w} wrong and {p} passed, in {sec} seconds" },
    "x.qz.best": { es: "Récord {s} de {t} puntos", en: "Best {s} of {t} points" },
    "x.qz.top": { es: "¡Puntaje perfecto! Ni un error.", en: "Perfect score! Not a single slip." },
    "x.qz.high": { es: "Muy bien. Pocas trampas te agarran.", en: "Great. Few traps can catch you." },
    "x.qz.mid": { es: "Bien. Leé las explicaciones y vas por más.", en: "Good. Read the explanations and go for more." },
    "x.qz.low": { es: "Son difíciles a propósito. La revancha está a un toque.", en: "They're hard on purpose. A rematch is one tap away." },
    "x.share.quiz": { es: "Hice {s} de {t} puntos en {g}{h}. ¿Me ganás?", en: "I scored {s} of {t} points in {g}{h}. Can you beat me?" },

    "x.pack.todo": { es: "Te da un sobre dorado", en: "Earns a gold pack" },
    "x.pack.done": { es: "Sobre dorado ganado", en: "Gold pack earned" },
    "x.res.pack": { es: "Ganaste un sobre dorado.", en: "You earned a gold pack." },
    "x.pack.title": { es: "Sobre dorado", en: "Gold pack" },
    "x.pack.got": { es: "¡Te salieron {n} figuritas doradas!", en: "You got {n} gold stickers!" },
    "x.pack.got1": { es: "¡Te salió 1 figurita dorada!", en: "You got 1 gold sticker!" },
    "x.pack.none": { es: "Ya tenés todas las doradas.", en: "You already have every gold sticker." },
    "x.pill.gold1": { es: "Tenés 1 sobre dorado", en: "1 gold pack to open" },
    "x.pill.goldN": { es: "Tenés {n} sobres dorados", en: "{n} gold packs to open" },

    "x.gold.title": { es: "Colección dorada", en: "Gold collection" },
    "x.gold.lead": { es: "Cómo aprenden los adolescentes en Finlandia, Alemania y Japón. Se consigue en el nivel experto.", en: "How teenagers learn in Finland, Germany and Japan. You get it at the expert level." },
    "x.gold.progress": { es: "{n} de {t} doradas", en: "{n} of {t} gold" },
    "x.gold.open": { es: "Abrir sobre dorado", en: "Open gold pack" },
    "x.gold.how": { es: "Cada acertijo y cada reto experto da un sobre dorado de 2 figuritas la primera vez que lo terminás.", en: "Each puzzle and each expert game gives a gold pack of 2 stickers the first time you finish it." },
    "x.gold.full": { es: "¡Colección dorada completa!", en: "Gold collection complete!" },
    "x.gold.empty": { es: "Dorada {n}, todavía no la tenés", en: "Gold sticker {n}, not collected yet" },
    "x.gold.view": { es: "Ver figurita dorada {name}", en: "View gold sticker {name}" },
    "x.gold.figu": { es: "Dorada", en: "Gold" },
    "x.gold.sources": { es: "Fuentes", en: "Sources" },

    "x.carpi.on": { es: "Modo experto. Acá se piensa en serio y lo que ganás es dorado.", en: "Expert mode. Real thinking here, and everything you win is gold." },
    "x.carpi.gold": { es: "Tenés un sobre dorado sin abrir. ¡Dale!", en: "You've got an unopened gold pack. Go on!" },
    "x.carpi.goldFull": { es: "¡Colección dorada completa! Ni en Finlandia.", en: "Gold collection complete! Not even in Finland." },
    "x.carpi.streak": { es: "¡Racha de {n} días! No la cortes.", en: "{n}-day streak! Don't break it." },

    "x.show.deck": { es: "Preguntas", en: "Questions" },
    "x.show.c": { es: "Clásicas", en: "Classic" },
    "x.show.x": { es: "Expertas", en: "Expert" }
  };
  Object.keys(ui).forEach(function (k) { D.ui[k] = ui[k]; });

  // Acertijos del día
  var puzzles = [
    {
      id: "carpinchos",
      name: { es: "Carpinchos", en: "Capybaras" },
      desc: { es: "Uno por fila, por columna y por laguna. Sin tocarse.", en: "One per row, column and pond. No touching." },
      rules: {
        es: ["Poné un carpincho en cada fila, en cada columna y en cada laguna de color.", "Dos carpinchos nunca se tocan, ni siquiera en diagonal.", "Tocá una vez para marcar una X y dos veces para poner un carpincho."],
        en: ["Place one capybara in every row, every column and every colored pond.", "Two capybaras never touch, not even diagonally.", "Tap once to mark an X and twice to place a capybara."]
      }
    },
    {
      id: "mate",
      name: { es: "Mate y termo", en: "Mate & flask" },
      desc: { es: "Tres y tres en cada línea. Nunca tres iguales seguidos.", en: "Three of each in every line. Never three in a row." },
      rules: {
        es: ["Cada fila y cada columna lleva 3 mates y 3 termos.", "Nunca puede haber tres iguales seguidos, ni de costado ni de arriba abajo.", "Un = entre dos casillas dice que son iguales. Una × dice que son distintas.", "Tocá para pasar de vacío a mate y de mate a termo."],
        en: ["Every row and every column has 3 mates and 3 flasks.", "Never three of the same in a row, across or down.", "An = between two cells means they match. An × means they differ.", "Tap to go from empty to mate and from mate to flask."]
      }
    },
    {
      id: "trazo",
      name: { es: "De un trazo", en: "One stroke" },
      desc: { es: "Uní los números en orden pasando por todas las casillas.", en: "Connect the numbers in order through every cell." },
      rules: {
        es: ["Arrancá en el 1 y uní los números en orden con un solo trazo.", "El trazo pasa por todas las casillas, una sola vez.", "Las líneas gruesas son paredes y no se cruzan.", "Arrastrá el dedo o tocá casilla por casilla. Para volver, tocá una casilla del trazo."],
        en: ["Start at 1 and connect the numbers in order with a single stroke.", "The stroke passes through every cell, exactly once.", "Thick lines are walls and can't be crossed.", "Drag your finger or tap cell by cell. To go back, tap a cell on the stroke."]
      }
    }
  ];

  var games = [
    {
      id: "xcarpi",
      title: { es: "Carpi programador", en: "Carpi codes" },
      desc: { es: "Ahora con funciones. Armá un bloque F una vez y usalo las veces que quieras.", en: "Now with functions. Build an F block once and use it as often as you like." },
      meta: { es: "6 niveles", en: "6 levels" }
    },
    {
      id: "plata",
      title: { es: "Plata en serio", en: "Money, for real" },
      desc: { es: "Interés compuesto, inflación, cuotas y descuentos que no son lo que parecen.", en: "Compound interest, inflation, installments and discounts that aren't what they seem." },
      meta: { es: "10 preguntas con puntaje", en: "10 scored questions" }
    },
    {
      id: "detective",
      title: { es: "Detective digital", en: "Digital detective" },
      desc: { es: "Enlaces truchos, gráficos tramposos, voces clonadas y titulares que exageran.", en: "Fake links, sneaky charts, cloned voices and headlines that exaggerate." },
      meta: { es: "10 preguntas con puntaje", en: "10 scored questions" }
    }
  ];

  // Mapas de 7 por 7. S es Carpi, G la laguna, * una hojita y # una piedra.
  // par es la menor cantidad de bloques posible, calculada con un buscador exhaustivo.
  var carpiLevels = [
    {
      map: ["......G", ".....*.", "....*..", "...*...", "..*....", ".*.....", "S......"], par: 3,
      goal: { es: "Bloque nuevo, la función F. Armala una vez con flechas y llamala con un solo bloque. F ×6 la repite seis veces.", en: "New block, function F. Build it once with arrows and call it with a single block. F ×6 runs it six times." }
    },
    {
      map: ["......G", ".......", ".......", ".....#*", "...#*..", ".#*....", "S......"], par: 4,
      goal: { es: "Escalones más largos. Después de usar F podés seguir con flechas comunes.", en: "Longer steps. After using F you can carry on with plain arrows." }
    },
    {
      map: [".......", ".......", ".......", ".......", "..#..#.", "..#..#.", "S.#*.#G"], par: 4,
      goal: { es: "Hay que bajar a buscar la hojita y volver a subir. ¿Se repite algo?", en: "You have to go down for the leaf and climb back up. Does something repeat?" }
    },
    {
      map: [".......", ".......", ".......", ".......", ".......", "#*.*.*.", "S.*.*.G"], par: 4,
      goal: { es: "Hojitas arriba y abajo. Carpi también puede ir y volver.", en: "Leaves up and down. Carpi can go and come back too." }
    },
    {
      map: ["......G", ".....*.", "....#..", "...*...", "..#....", ".*.....", "S......"], par: 4,
      goal: { es: "La función no tiene por qué arrancar en el primer bloque.", en: "The function doesn't have to start on the first block." }
    },
    {
      map: ["G......", "*......", "......*", "*......", "......*", "*......", "S.....*"], par: 4,
      goal: { es: "El último. Con 5 bloques sale. Con 4 también, si lo mirás distinto.", en: "The last one. It can be done with 5 blocks. With 4 too, if you look at it differently." }
    }
  ];

  // Preguntas con puntaje. lv 1, 2 o 3 vale 3, 4 o 5 puntos.
  var plata = [
    {
      lv: 1,
      q: { es: "Este año los precios subieron 10" + P + " y tu mesada subió 5" + P + ". ¿Qué pasó con lo que podés comprar?", en: "This year prices went up 10% and your allowance went up 5%. What happened to what you can buy?" },
      opts: [{ es: "Podés comprar un poco más", en: "You can buy a bit more" }, { es: "Podés comprar lo mismo", en: "You can buy the same" }, { es: "Podés comprar un poco menos", en: "You can buy a bit less" }], a: 2,
      why: { es: "Tu plata creció menos que los precios. Eso es perder poder de compra, aunque tengas más billetes.", en: "Your money grew less than prices. That's losing purchasing power, even with more cash in hand." }
    },
    {
      lv: 1,
      q: { es: "Un refresco de 1,5 litros sale $90 y uno de 2,25 litros sale $126. ¿Cuál conviene por litro?", en: "A 1.5-liter soda costs $90 and a 2.25-liter one costs $126. Which is cheaper per liter?" },
      opts: [{ es: "El de 1,5 litros", en: "The 1.5-liter one" }, { es: "El de 2,25 litros", en: "The 2.25-liter one" }, { es: "Cuestan lo mismo por litro", en: "Same price per liter" }], a: 1,
      why: { es: "90 ÷ 1,5 = 60 por litro y 126 ÷ 2,25 = 56 por litro. Gana el grande, si lo vas a tomar.", en: "90 ÷ 1.5 = 60 per liter and 126 ÷ 2.25 = 56 per liter. The big one wins, if you'll actually drink it." }
    },
    {
      lv: 1,
      q: { es: "Te ofrecen entrar a un negocio donde pagás para sumarte y ganás por cada amigo que traigas y también pague. ¿Qué es lo más probable?", en: "You're offered a business where you pay to join and earn for every friend you bring who pays too. What's most likely?" },
      opts: [{ es: "Que todos ganen si invitan a bastante gente", en: "Everyone wins if they invite enough people" }, { es: "Que sea una estafa piramidal donde ganan solo los primeros", en: "It's a pyramid scheme where only the first ones win" }, { es: "Que sea una inversión segura", en: "It's a safe investment" }], a: 1,
      why: { es: "Si la ganancia sale de lo que pagan los nuevos y no de vender algo real, en algún momento no entra nadie más y la mayoría pierde.", en: "If the money comes from what newcomers pay and not from selling anything real, at some point nobody new joins and most people lose." }
    },
    {
      lv: 2,
      q: { es: "Ponés $1.000 a plazo fijo al 10" + P + " anual y no sacás nada. ¿Cuánto tenés al cabo de 2 años?", en: "You put $1,000 in a deposit at 10% a year and take nothing out. How much do you have after 2 years?" },
      opts: [{ es: "$1.020", en: "$1,020" }, { es: "$1.100", en: "$1,100" }, { es: "$1.200", en: "$1,200" }, { es: "$1.210", en: "$1,210" }], a: 3, ord: true,
      why: { es: "El primer año llegás a 1.100. El segundo, el 10" + P + " se calcula sobre 1.100 y suma 110. Intereses que generan intereses, eso es el interés compuesto.", en: "The first year you reach 1,100. The second, the 10% is on 1,100, so it adds 110. Interest earning interest is what compound interest means." }
    },
    {
      lv: 2,
      q: { es: "Un celular sale $12.000 al contado o 12 cuotas de $1.150. ¿Cuánto más pagás en cuotas?", en: "A phone costs $12,000 upfront or 12 payments of $1,150. How much more do installments cost?" },
      opts: [{ es: "Nada, es lo mismo", en: "Nothing, it's the same" }, { es: "$150 en total", en: "$150 in total" }, { es: "Un 15" + P + " más", en: "15% more" }, { es: "Un 1,5" + P + " más", en: "1.5% more" }], a: 2,
      why: { es: "12 × 1.150 = 13.800, o sea 1.800 más que al contado. Y 1.800 sobre 12.000 es un 15" + P + ".", en: "12 × 1,150 = 13,800, which is 1,800 more than upfront. And 1,800 out of 12,000 is 15%." }
    },
    {
      lv: 2,
      q: { es: "Tu casa vende pulseras en la feria. Los materiales de cada una cuestan $30 y la venden a $80. El stand costó $1.000. ¿Cuántas tienen que vender para no perder plata?", en: "Your house sells bracelets at the fair. Materials cost $30 each and they sell for $80. The stall cost $1,000. How many must they sell to not lose money?" },
      opts: [{ es: "13", en: "13" }, { es: "20", en: "20" }, { es: "34", en: "34" }, { es: "50", en: "50" }], a: 1, ord: true,
      why: { es: "Cada pulsera deja 80 − 30 = 50. Para cubrir los 1.000 del stand hacen falta 1.000 ÷ 50 = 20. Desde la 21 hay ganancia.", en: "Each bracelet leaves 80 − 30 = 50. Covering the 1,000 stall takes 1,000 ÷ 50 = 20. From the 21st on, it's profit." }
    },
    {
      lv: 2,
      q: { es: "Unos championes subieron 50" + P + " y después bajaron 50" + P + ". Antes costaban $2.000. ¿Cuánto cuestan ahora?", en: "Sneakers went up 50% and then down 50%. They used to cost $2,000. How much now?" },
      opts: [{ es: "$1.000", en: "$1,000" }, { es: "$1.500", en: "$1,500" }, { es: "$2.000, quedaron igual", en: "$2,000, back where they were" }, { es: "$2.500", en: "$2,500" }], a: 1, ord: true,
      why: { es: "Con la suba pasan a 3.000. La baja del 50" + P + " es sobre 3.000, o sea 1.500. Subas y bajas en porcentaje no se cancelan.", en: "The rise takes them to 3,000. The 50% drop is on 3,000, so 1,500. Percentage ups and downs don't cancel out." }
    },
    {
      lv: 3,
      q: { es: "Una tienda ofrece 30" + P + " de descuento y encima otro 20" + P + " sobre el precio ya rebajado. ¿Cuánto descuento es en total?", en: "A store offers 30% off and then another 20% off the reduced price. What's the total discount?" },
      opts: [{ es: "40" + P, en: "40%" }, { es: "44" + P, en: "44%" }, { es: "46" + P, en: "46%" }, { es: "50" + P, en: "50%" }], a: 1, ord: true,
      why: { es: "Primero pagás el 70" + P + " y después el 80" + P + " de eso. 0,7 × 0,8 = 0,56, o sea pagás 56" + P + ". El descuento real es 44" + P + ", no 50.", en: "First you pay 70%, then 80% of that. 0.7 × 0.8 = 0.56, so you pay 56%. The real discount is 44%, not 50." }
    },
    {
      lv: 3,
      q: { es: "Debés $10.000 en una tarjeta que cobra 5" + P + " de interés por mes. Si pagás $500 por mes, ¿qué pasa con la deuda?", en: "You owe $10,000 on a card charging 5% interest a month. If you pay $500 a month, what happens to the debt?" },
      opts: [{ es: "Baja $500 por mes", en: "It drops $500 a month" }, { es: "Se termina en 20 meses", en: "It's paid off in 20 months" }, { es: "Queda igual, el pago se va en intereses", en: "It stays the same, the payment goes to interest" }, { es: "Baja a la mitad en un año", en: "It halves in a year" }], a: 2,
      why: { es: "El 5" + P + " de 10.000 es 500 por mes. Todo lo que pagás se va en intereses y la deuda no baja nada. Por eso pagar el mínimo es una trampa.", en: "5% of 10,000 is 500 a month. Everything you pay goes to interest and the debt doesn't shrink at all. That's why paying the minimum is a trap." }
    },
    {
      lv: 3,
      q: { es: "Tu plazo fijo pagó 6" + P + " en el año, pero la inflación fue de 8" + P + ". ¿Qué pasó en realidad?", en: "Your deposit paid 6% this year, but inflation was 8%. What really happened?" },
      opts: [{ es: "Ganaste 6" + P, en: "You gained 6%" }, { es: "Ganaste 14" + P, en: "You gained 14%" }, { es: "Perdiste un poco de poder de compra, cerca de 2" + P, en: "You lost a little purchasing power, about 2%" }, { es: "Quedaste igual", en: "You broke even" }], a: 2,
      why: { es: "Tu plata creció 6" + P + ", pero las cosas subieron 8" + P + ". Con lo que tenés al final podés comprar un poco menos que al principio.", en: "Your money grew 6%, but things rose 8%. What you have at the end buys a bit less than at the start." }
    }
  ];

  var detective = [
    {
      lv: 1, url: true,
      q: { es: "¿Cuál de estos enlaces lleva de verdad a la tienda tiendacarpi.com.uy?", en: "Which of these links really goes to the tiendacarpi.com.uy store?" },
      opts: [{ es: "tiendacarpi.com.uy/ofertas", en: "tiendacarpi.com.uy/ofertas" }, { es: "tiendacarpi.com.uy.ofertas-hoy.com/login", en: "tiendacarpi.com.uy.ofertas-hoy.com/login" }, { es: "tiendacarpi-ofertas.net/promo", en: "tiendacarpi-ofertas.net/promo" }], a: 0,
      why: { es: "Manda lo que está justo antes de la primera barra. En el segundo, el sitio real es ofertas-hoy.com y lo demás es disfraz.", en: "What counts is what comes right before the first slash. In the second one, the real site is ofertas-hoy.com and the rest is a disguise." }
    },
    {
      lv: 1,
      q: { es: "Un youtuber dice que un juego es \"lo mejor que probó\" y abajo aparece \"contenido patrocinado\". ¿Qué quiere decir?", en: "A YouTuber says a game is \"the best thing I've ever played\" and below it says \"sponsored content\". What does that mean?" },
      opts: [{ es: "Que lo probó gratis", en: "They tried it for free" }, { es: "Que la marca le pagó por mostrarlo", en: "The brand paid them to show it" }, { es: "Que lo recomienda un experto", en: "An expert recommends it" }], a: 1,
      why: { es: "Patrocinado quiere decir que hay plata de por medio. Le puede gustar igual, pero ya no es una opinión independiente.", en: "Sponsored means money is involved. They may still like it, but it's no longer an independent opinion." }
    },
    {
      lv: 1,
      q: { es: "Una encuesta en las historias de un influencer dice que el 90" + P + " prefiere su marca. ¿Cuál es el problema?", en: "A poll in an influencer's stories says 90% prefer their brand. What's the problem?" },
      opts: [{ es: "Ninguno, 90" + P + " es mucho", en: "None, 90% is a lot" }, { es: "Respondieron sus seguidores, no la gente en general", en: "Their followers answered, not people in general" }, { es: "Las encuestas nunca sirven", en: "Polls are always useless" }], a: 1,
      why: { es: "Quien sigue a alguien ya suele pensar parecido. Para saber qué piensa la gente hay que preguntarle a un grupo que la represente.", en: "Followers already tend to agree. To know what people think, you have to ask a group that represents them." }
    },
    {
      lv: 2,
      q: { es: "Ves una noticia impactante en un sitio que no conocés. ¿Qué conviene hacer primero?", en: "You see a shocking story on a site you don't know. What should you do first?" },
      opts: [{ es: "Leerla entera con mucha atención", en: "Read it all very carefully" }, { es: "Fijarse si el sitio se ve profesional", en: "Check whether the site looks professional" }, { es: "Abrir otra pestaña y buscar qué dicen otros de ese sitio y de esa noticia", en: "Open another tab and search what others say about the site and the story" }, { es: "Compartirla para ver qué opinan", en: "Share it to see what people think" }], a: 2,
      why: { es: "Así trabajan quienes verifican noticias. Salen del sitio y averiguan quién está detrás. Un sitio puede verse muy prolijo y ser falso.", en: "That's how fact-checkers work. They leave the site and find out who's behind it. A site can look polished and still be fake." }
    },
    {
      lv: 2,
      q: { es: "En los meses en que más helado se vende también hay más quemaduras de sol. ¿Qué se puede concluir?", en: "In the months when the most ice cream is sold there are also more sunburns. What can you conclude?" },
      opts: [{ es: "El helado provoca quemaduras", en: "Ice cream causes sunburn" }, { es: "Las quemaduras dan ganas de helado", en: "Sunburn makes people want ice cream" }, { es: "Probablemente las dos cosas suben por el calor del verano", en: "Both probably rise because of summer heat" }], a: 2,
      why: { es: "Que dos cosas pasen juntas no quiere decir que una cause la otra. Muchas veces hay una tercera causa, acá el verano.", en: "Two things happening together doesn't mean one causes the other. Often there's a third cause, here it's summer." }
    },
    {
      lv: 2, fig: "axis",
      q: { es: "Este gráfico compara cuánto dura la carga de dos celulares. ¿Qué tiene de engañoso?", en: "This chart compares how long two phones' batteries last. What's misleading about it?" },
      opts: [{ es: "Nada, el B dura el triple", en: "Nothing, B lasts three times as long" }, { es: "El eje arranca en 95, así que una diferencia chica parece enorme", en: "The axis starts at 95, so a small gap looks huge" }, { es: "Le faltan colores", en: "It needs more colors" }], a: 1,
      why: { es: "La diferencia real es de 96 a 98 horas, apenas un 2" + P + ". Cortar el eje agranda las diferencias.", en: "The real difference is 96 versus 98 hours, about 2%. Cutting the axis blows differences up." }
    },
    {
      lv: 2,
      q: { es: "Circula una foto de una inundación \"de ayer en tu ciudad\". ¿Cuál es la mejor forma de saber si es de ayer?", en: "A photo of a flood \"in your city yesterday\" is going around. What's the best way to know if it's really from yesterday?" },
      opts: [{ es: "Ver cuántos me gusta tiene", en: "Check how many likes it has" }, { es: "Hacer una búsqueda inversa de la imagen para ver dónde apareció antes", en: "Do a reverse image search to see where it appeared before" }, { es: "Hacer zoom para ver si está editada", en: "Zoom in to see if it's edited" }, { es: "Preguntar en los comentarios", en: "Ask in the comments" }], a: 1,
      why: { es: "Muchas fotos falsas son reales pero viejas o de otro lugar. La búsqueda inversa muestra si ya circulaba antes.", en: "Many fake photos are real but old or from somewhere else. A reverse search shows whether it was already circulating." }
    },
    {
      lv: 3,
      q: { es: "Un titular dice que comer cierta comida \"duplica el riesgo\" de una enfermedad. Si el riesgo era de 1 en 10.000, ¿cómo queda?", en: "A headline says a certain food \"doubles the risk\" of a disease. If the risk was 1 in 10,000, what is it now?" },
      opts: [{ es: "Se va a enfermar la mitad de la gente", en: "Half of people will get sick" }, { es: "2 en 10.000", en: "2 in 10,000" }, { es: "2 en 100", en: "2 in 100" }, { es: "Igual que antes", en: "The same as before" }], a: 1,
      why: { es: "Duplicar un riesgo muy chico sigue siendo un riesgo chico. Los titulares prefieren el \"duplica\" porque asusta más que el número real.", en: "Doubling a tiny risk is still a tiny risk. Headlines prefer \"doubles\" because it sounds scarier than the real number." }
    },
    {
      lv: 3,
      q: { es: "Subís tres fotos sin decir dónde vivís, la puerta del liceo, la parada del ómnibus y la vista desde tu ventana. ¿Qué puede pasar?", en: "You post three photos without saying where you live, your school's door, the bus stop and the view from your window. What can happen?" },
      opts: [{ es: "Nada, no pusiste tu dirección", en: "Nothing, you didn't post your address" }, { es: "Juntando las tres, alguien puede deducir tu barrio y tu rutina", en: "Putting the three together, someone can work out your neighborhood and routine" }, { es: "Solo las ven tus amigos, así que da igual", en: "Only your friends see them, so it doesn't matter" }], a: 1,
      why: { es: "Cada foto sola parece inofensiva. Juntas arman un mapa de tu vida. Antes de subir algo, pensá qué se puede deducir y quién lo puede ver.", en: "Each photo alone seems harmless. Together they map out your life. Before posting, think about what can be worked out and who can see it." }
    },
    {
      lv: 3,
      q: { es: "Te llega un audio con la voz de tu tía pidiendo que le transfieras plata urgente a otra cuenta. ¿Qué hacés?", en: "You get a voice message from your aunt asking you to urgently transfer money to another account. What do you do?" },
      opts: [{ es: "Transfiero rápido, es urgente", en: "Send it fast, it's urgent" }, { es: "Le respondo el audio para preguntarle si es ella", en: "Reply to the message asking if it's really her" }, { es: "La llamo a su número de siempre antes de hacer nada", en: "Call her usual number before doing anything" }, { es: "Le pido que me mande una foto", en: "Ask her to send a photo" }], a: 2,
      why: { es: "Hoy se puede copiar una voz con pocos segundos de grabación. Si alguien pide plata con apuro, se confirma por otro canal. En el mismo chat te puede contestar quien te quiere estafar.", en: "Today a voice can be cloned from a few seconds of audio. If someone asks for money in a rush, confirm through another channel. In the same chat, the scammer can answer." }
    }
  ];

  var countries = [
    { id: "fi", name: { es: "Finlandia", en: "Finland" }, color: "#2F5FA7" },
    { id: "de", name: { es: "Alemania", en: "Germany" }, color: "#8A5A10" },
    { id: "jp", name: { es: "Japón", en: "Japan" }, color: "#B82A30" }
  ];

  var gold = [
    {
      id: "g-ciudad", num: 1, country: "fi",
      title: { es: "Una ciudad para practicar", en: "A town to practice in" },
      fact: { es: "En Finlandia, chicos de 12 años pasan un día trabajando en Yrityskylä, una ciudad en miniatura con empresas, banco y oficinas públicas. Va el 80" + P + " de los de 6.º del país.", en: "In Finland, 12-year-olds spend a day working in Yrityskylä, a miniature town with companies, a bank and public offices. 80% of the country's 6th graders go." },
      rumbo: { es: "En el desafío de emprendimiento, cada casa arma su propia empresa.", en: "In the venture challenge, each house runs its own company." },
      src: [{ name: "Tampere University, INTED 2023", url: "https://library.iated.org/view/OJALA2023STU" }, { name: "Tampere University", url: "https://www.tuni.fi/en/tau/news-and-events/diverse-learners-benefit-science-education-cooperation-between-yrityskyla-and" }]
    },
    {
      id: "g-noticias", num: 2, country: "fi",
      title: { es: "Detectives de noticias", en: "News detectives" },
      fact: { es: "Finlandia sale primera en el Índice Europeo de Alfabetización Mediática todos los años desde 2017. En clase, chicos de 14 y 15 años aprenden a preguntarse quién hizo lo que miran.", en: "Finland has topped the European Media Literacy Index every year since 2017. In class, 14 and 15-year-olds learn to ask who made what they watch." },
      rumbo: { es: "Detective digital entrena esas mismas preguntas.", en: "Digital detective trains those same questions." },
      src: [{ name: "VOA", url: "https://www.voanews.com/a/finnish-youth-taught-how-to-spot-disinformation-/7912218.html" }]
    },
    {
      id: "g-codigo", num: 3, country: "fi",
      title: { es: "Programar en matemática", en: "Coding in math class" },
      fact: { es: "Desde 2016, en Finlandia programar es parte del programa nacional de 1.º a 9.º, y se aprende dentro de matemática.", en: "Since 2016, coding has been part of Finland's national curriculum from grade 1 to 9, taught inside math." },
      rumbo: { es: "Carpi programador usa funciones, como un programa de verdad.", en: "Carpi codes uses functions, like a real program." },
      src: [{ name: "Sitra", url: "https://www.sitra.fi/?p=48795" }]
    },
    {
      id: "g-ville", num: 4, country: "fi",
      title: { es: "Corrección al instante", en: "Instant feedback" },
      fact: { es: "ViLLE, una plataforma creada en la Universidad de Turku, corrige al momento y le muestra a cada docente quién necesita ayuda. La usa gratis más del 70" + P + " de las escuelas finlandesas.", en: "ViLLE, a platform made at the University of Turku, gives instant feedback and shows teachers who needs help. Over 70% of Finnish schools use it for free." },
      rumbo: { es: "Cada reto te explica al toque por qué sí o por qué no.", en: "Every game tells you right away why or why not." },
      src: [{ name: "Sitra", url: "https://sitra.fi/en/cases/maths-assignments-tailored-with-edutens-data-improve-learning-outcomes" }, { name: "University of Turku", url: "https://www.utu.fi/en/news/press-release/ville-learning-platform-receives-unescos-ict-in-education-prize" }]
    },
    {
      id: "g-biber", num: 5, country: "de",
      title: { es: "Medio millón de castores", en: "Half a million beavers" },
      fact: { es: "Cada noviembre, estudiantes de toda Alemania hacen el Informatik-Biber, el castor de la informática. En 2023 fueron más de medio millón. Desde 7.º resuelven 15 acertijos en 40 minutos, sin saber programar.", en: "Every November, students all over Germany take the Informatik-Biber, the computer science beaver. In 2023 there were over half a million. From 7th grade on, they solve 15 puzzles in 40 minutes, no coding needed." },
      rumbo: { es: "Los acertijos del día son así, pura lógica.", en: "The daily puzzles are like that, pure logic." },
      src: [{ name: "BWINF", url: "https://bwinf.de/fileadmin/wettbewerbe/biber/2023/231213_Rekordzahlen_Informatik_Biber.pdf" }, { name: "Schulministerium NRW", url: "https://www.schulministerium.nrw/informatik-biber" }]
    },
    {
      id: "g-bolsa", num: 6, country: "de",
      title: { es: "Bolsa sin riesgo", en: "A risk-free stock market" },
      fact: { es: "En el Planspiel Börse, equipos de estudiantes reciben 50.000 euros de mentira y compran acciones a precios reales. Hace poco batió su récord, con unas 130.000 personas en Europa.", en: "In Planspiel Börse, student teams get 50,000 pretend euros and buy shares at real prices. It recently hit a record, with about 130,000 players across Europe." },
      rumbo: { es: "Plata en serio practica interés, riesgo y ahorro.", en: "Money, for real practices interest, risk and saving." },
      src: [{ name: "Sparkasse Schwarzwald-Baar", url: "https://www.spk-swb.de/content/dam/myif/spk-schwarzwald-baar/work/dokumente/pdf/allgemein/2_Basisinformationen_fuer_Teilnehmende.pdf" }, { name: "Berliner Sparkasse", url: "https://www.berliner-sparkasse.de/de/home/ihre-sparkasse/gut-fuer-berlin/bildung/PlanspielBoerse.html" }]
    },
    {
      id: "g-advent", num: 7, country: "de",
      title: { es: "Una puerta por día", en: "A door a day" },
      fact: { es: "Del 1 al 24 de diciembre, Mathe im Advent abre cada día un problema de matemática contado como historia. En 2025 se anotaron 164.000 estudiantes.", en: "From December 1 to 24, Mathe im Advent opens a math problem told as a story each day. 164,000 students signed up in 2025." },
      rumbo: { es: "Como los acertijos del día, uno por día y el mismo para todos.", en: "Like the daily puzzles, one a day and the same for everyone." },
      src: [{ name: "Berliner Sparkasse", url: "https://www.berliner-sparkasse.de/de/home/ihre-sparkasse/gut-fuer-berlin/bildung/Mathe-im-Advent.html" }]
    },
    {
      id: "g-canguro", num: 8, country: "de",
      title: { es: "El canguro que no adivina", en: "The kangaroo who doesn't guess" },
      fact: { es: "En el Känguru de matemática, dejar una pregunta en blanco suma cero y equivocarse resta un cuarto de sus puntos. En Alemania lo hacen más de 900.000 estudiantes.", en: "In the Känguru math contest, leaving a question blank scores zero and a wrong answer costs a quarter of its points. Over 900,000 students take it in Germany." },
      rumbo: { es: "Los retos expertos puntúan parecido, y podés pasar.", en: "The expert quizzes score in a similar way, and you can pass." },
      src: [{ name: "Humboldt-Universität zu Berlin", url: "https://didaktik.mathematik.hu-berlin.de/user/beierarx/kaenguru2024_78.pdf" }, { name: "Adlershof", url: "https://adlershof.de/news/lust-auf-mathematik-natuerlich-mit-dem-kaenguru" }]
    },
    {
      id: "g-giga", num: 9, country: "jp",
      title: { es: "Una compu para cada uno", en: "A computer each" },
      fact: { es: "Con el programa GIGA School, Japón se propuso darle un dispositivo a cada estudiante. Para marzo de 2021 ya había entregado el 97,6" + P + " de los equipos previstos.", en: "With the GIGA School program, Japan set out to give every student a device. By March 2021 it had delivered 97.6% of the planned devices." },
      rumbo: { es: "Uruguay lo hizo antes, con Ceibal en 2007.", en: "Uruguay got there first, with Ceibal in 2007." },
      src: [{ name: "International Trade Administration", url: "https://www.trade.gov/market-intelligence/japan-giga-update-edtech" }]
    },
    {
      id: "g-joho", num: 10, country: "jp",
      title: { es: "Informática para entrar a la facultad", en: "Computing to get into college" },
      fact: { es: "Desde 2022, Información I es obligatoria en los liceos de Japón, con programación incluida. Desde 2025 también forma parte del examen nacional de ingreso a la universidad.", en: "Since 2022, Information I has been compulsory in Japanese high schools, coding included. Since 2025 it's also part of the national university entrance exam." },
      rumbo: { es: "Pensar como programador ya es materia de examen.", en: "Thinking like a programmer is now an exam subject." },
      src: [{ name: "The Japan Times", url: "https://japantimes.co.jp/news/2023/09/29/japan/universities-entrance-exams-new-subject" }, { name: "IAFOR", url: "https://papers.iafor.org/submission100850/" }]
    },
    {
      id: "g-plata", num: 11, country: "jp",
      title: { es: "Finanzas en el liceo", en: "Finance in high school" },
      fact: { es: "Desde abril de 2022, los liceos japoneses enseñan a manejar la plata, con ahorro, seguros, acciones y fondos, dentro de la materia de economía del hogar.", en: "Since April 2022, Japanese high schools teach money management, savings, insurance, stocks and funds included, inside home economics." },
      rumbo: { es: "Plata en serio va por ese camino.", en: "Money, for real follows that path." },
      src: [{ name: "RIETI", url: "https://www.rieti.go.jp/en/papers/contribution/yamori-nobuyoshi/06.html" }, { name: "Bloomberg", url: "https://www.bnnbloomberg.ca/nomura-is-teaching-japan-high-school-kids-how-to-invest-1.1829165" }]
    },
    {
      id: "g-sudoku", num: 12, country: "jp",
      title: { es: "Números solteros", en: "Single numbers" },
      fact: { es: "El nombre Sudoku lo inventó Maki Kaji, de la revista japonesa Nikoli. Viene de una frase que dice que los números tienen que ir solos, como solteros.", en: "The name Sudoku was coined by Maki Kaji, of the Japanese magazine Nikoli. It comes from a phrase saying the numbers must stay single." },
      rumbo: { es: "Carpinchos, Mate y termo y De un trazo son parientes del sudoku.", en: "Capybaras, Mate & flask and One stroke are sudoku's cousins." },
      src: [{ name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Maki_Kaji" }]
    }
  ];

  // Preguntas expertas para el Modo show
  var show = [
    {
      q: { es: "¿Qué país sale primero en el Índice Europeo de Alfabetización Mediática todos los años desde 2017?", en: "Which country has topped the European Media Literacy Index every year since 2017?" },
      opts: [{ es: "Alemania", en: "Germany" }, { es: "Finlandia", en: "Finland" }, { es: "Italia", en: "Italy" }, { es: "Suecia", en: "Sweden" }], a: 1,
      why: { es: "Finlandia. En clase, chicos de 14 y 15 años aprenden a preguntarse quién hizo lo que miran.", en: "Finland. In class, 14 and 15-year-olds learn to ask who made what they watch." }
    },
    {
      q: { es: "¿Cuántos estudiantes hicieron el Informatik-Biber en Alemania en 2023?", en: "How many students took the Informatik-Biber in Germany in 2023?" },
      opts: [{ es: "Unos 5.000", en: "About 5,000" }, { es: "Unos 50.000", en: "About 50,000" }, { es: "Más de medio millón", en: "Over half a million" }], a: 2, ord: true,
      why: { es: "Más de medio millón. Desde 7.º resuelven 15 acertijos en 40 minutos, sin saber programar.", en: "Over half a million. From 7th grade on, they solve 15 puzzles in 40 minutes, no coding needed." }
    },
    {
      q: { es: "La palabra Sudoku viene de una frase japonesa. ¿Qué dice, más o menos?", en: "The word Sudoku comes from a Japanese phrase. What does it say, roughly?" },
      opts: [{ es: "Los números tienen que ir solos", en: "The numbers must stay single" }, { es: "Pensá rápido", en: "Think fast" }, { es: "Nueve casillas", en: "Nine squares" }], a: 0,
      why: { es: "Maki Kaji, de la revista Nikoli, la acortó de una frase que dice que los números tienen que ir solos, sin repetirse.", en: "Maki Kaji, of Nikoli magazine, shortened it from a phrase saying the numbers must stay single, never repeated." }
    },
    {
      q: { es: "En Japón, ¿desde qué año el examen nacional de ingreso a la universidad incluye Informática?", en: "In Japan, since what year has the national university entrance exam included computing?" },
      opts: [{ es: "2010", en: "2010" }, { es: "2018", en: "2018" }, { es: "2025", en: "2025" }], a: 2, ord: true,
      why: { es: "Desde 2025. La materia Información I, con programación, es obligatoria en los liceos desde 2022.", en: "Since 2025. The subject Information I, with coding, has been compulsory in high schools since 2022." }
    },
    {
      q: { es: "En el Planspiel Börse de Alemania, ¿con cuánto arranca cada equipo para invertir?", en: "In Germany's Planspiel Börse, how much does each team start with?" },
      opts: [{ es: "500 euros de verdad", en: "500 real euros" }, { es: "50.000 euros de mentira", en: "50,000 pretend euros" }, { es: "Nada, solo miran", en: "Nothing, they just watch" }], a: 1,
      why: { es: "Con 50.000 euros virtuales, comprando acciones a precios reales. Se aprende sin arriesgar plata.", en: "With 50,000 virtual euros, buying shares at real prices. You learn without risking money." }
    },
    {
      q: { es: "En Yrityskylä, en Finlandia, ¿qué hacen los chicos de 6.º durante un día?", en: "At Yrityskylä in Finland, what do 6th graders do for a day?" },
      opts: [{ es: "Trabajan en una ciudad en miniatura", en: "Work in a miniature town" }, { es: "Les dan clase a los maestros", en: "Teach their teachers" }, { es: "Viajan a Laponia", en: "Travel to Lapland" }], a: 0,
      why: { es: "Trabajan en las empresas de una ciudad en miniatura, con banco y todo. Va el 80" + P + " de los de 6.º del país.", en: "They work in the companies of a miniature town, bank included. 80% of the country's 6th graders go." }
    },
    {
      q: { es: "Una plata crece 8" + P + " por año con interés compuesto. ¿En cuánto tiempo se duplica, más o menos?", en: "Money grows 8% a year with compound interest. Roughly how long until it doubles?" },
      opts: [{ es: "4 años", en: "4 years" }, { es: "9 años", en: "9 years" }, { es: "12 años y medio", en: "12 and a half years" }, { es: "25 años", en: "25 years" }], a: 1, ord: true,
      why: { es: "Un atajo es la regla del 72, 72 ÷ 8 = 9. Con interés simple tardaría 12 años y medio.", en: "A shortcut is the rule of 72, 72 ÷ 8 = 9. With simple interest it would take 12 and a half years." }
    },
    {
      q: { es: "¿Qué baja más el riesgo de perder todos tus ahorros?", en: "What lowers the risk of losing all your savings the most?" },
      opts: [{ es: "Poner todo en lo que más subió el mes pasado", en: "Putting it all in whatever rose most last month" }, { es: "Repartirlos en varias cosas distintas", en: "Spreading them across different things" }, { es: "Hacerle caso a un influencer que sabe", en: "Following an influencer who knows" }], a: 1,
      why: { es: "Si repartís, un golpe en una no se lleva todo. Lo que subió mucho el mes pasado no dice nada del mes que viene.", en: "If you spread it out, one hit doesn't take everything. A big rise last month says nothing about next month." }
    },
    {
      q: { es: "Le pedís a una IA un trabajo con fuentes y una de las referencias no aparece en ningún lado. ¿Qué es lo más probable?", en: "You ask an AI for an essay with sources and one reference can't be found anywhere. What's most likely?" },
      opts: [{ es: "La borraron hace poco", en: "It was recently deleted" }, { es: "La IA la inventó", en: "The AI made it up" }, { es: "La IA lee libros secretos", en: "The AI reads secret books" }], a: 1,
      why: { es: "Las IA arman texto que suena probable y a veces inventan títulos, autores y enlaces. Toda fuente se chequea antes de usarla.", en: "AIs build text that sounds likely and sometimes invent titles, authors and links. Every source gets checked before you use it." }
    },
    {
      q: { es: "Mirás varios videos de un tema y la app te muestra cada vez más de lo mismo. ¿Por qué?", en: "You watch a few videos on one topic and the app shows you more and more of the same. Why?" },
      opts: [{ es: "Porque es el tema más importante del mundo", en: "It's the most important topic in the world" }, { es: "Porque el algoritmo aprende qué te retiene y te da más de eso", en: "The algorithm learns what keeps you watching and feeds you more" }, { es: "Porque borraron los otros temas", en: "Other topics were deleted" }], a: 1,
      why: { es: "Las recomendaciones se ajustan a lo que mirás. Para ver otras miradas hay que buscarlas a propósito.", en: "Recommendations adapt to what you watch. To see other views, you have to look for them on purpose." }
    },
    {
      q: { es: "Una pelota y una paleta cuestan $110 entre las dos. La paleta cuesta $100 más que la pelota. ¿Cuánto cuesta la pelota?", en: "A ball and a paddle cost $110 together. The paddle costs $100 more than the ball. How much is the ball?" },
      opts: [{ es: "$1", en: "$1" }, { es: "$5", en: "$5" }, { es: "$10", en: "$10" }], a: 1, ord: true,
      why: { es: "Si la pelota costara 10, la paleta costaría 110 y sumarían 120. Con 5 y 105 da justo 110.", en: "If the ball cost 10, the paddle would cost 110 and they'd add up to 120. With 5 and 105 it's exactly 110." }
    },
    {
      q: { es: "5 impresoras 3D hacen 5 piezas en 5 minutos. ¿Cuánto tardan 100 impresoras en hacer 100 piezas?", en: "5 3D printers make 5 parts in 5 minutes. How long do 100 printers take to make 100 parts?" },
      opts: [{ es: "5 minutos", en: "5 minutes" }, { es: "20 minutos", en: "20 minutes" }, { es: "100 minutos", en: "100 minutes" }], a: 0, ord: true,
      why: { es: "Cada impresora hace una pieza en 5 minutos. Con 100 impresoras, 100 piezas salen en 5 minutos.", en: "Each printer makes one part in 5 minutes. With 100 printers, 100 parts take 5 minutes." }
    },
    {
      q: { es: "Los camalotes de una laguna duplican su tamaño cada día. Si tardan 20 días en cubrirla toda, ¿cuántos tardan en cubrir la mitad?", en: "The water plants on a pond double in size every day. If they take 20 days to cover it all, how long to cover half?" },
      opts: [{ es: "10 días", en: "10 days" }, { es: "15 días", en: "15 days" }, { es: "19 días", en: "19 days" }], a: 2, ord: true,
      why: { es: "Si se duplican cada día, un día antes de cubrirla toda cubrían la mitad.", en: "If they double every day, the day before covering it all they covered half." }
    },
    {
      q: { es: "En binario, el número 101 es…", en: "In binary, the number 101 is…" },
      opts: [{ es: "3", en: "3" }, { es: "5", en: "5" }, { es: "101", en: "101" }], a: 1, ord: true,
      why: { es: "Cada lugar vale el doble que el de su derecha, 4, 2 y 1. Entonces 4 + 0 + 1 = 5.", en: "Each place is worth double the one on its right, 4, 2 and 1. So 4 + 0 + 1 = 5." }
    },
    {
      q: { es: "En el Känguru de matemática, ¿qué pasa si dejás una pregunta en blanco?", en: "In the Känguru math contest, what happens if you leave a question blank?" },
      opts: [{ es: "Te restan puntos", en: "You lose points" }, { es: "Suma cero", en: "It scores zero" }, { es: "Quedás afuera", en: "You're out" }], a: 1,
      why: { es: "En blanco suma cero y una respuesta equivocada resta un cuarto de sus puntos. Conviene pensar antes de adivinar.", en: "Blank scores zero and a wrong answer costs a quarter of its points. It pays to think before guessing." }
    },
    {
      q: { es: "En Japón, el programa GIGA School se propuso que cada estudiante tuviera…", en: "In Japan, the GIGA School program set out to give every student…" },
      opts: [{ es: "Un dispositivo propio", en: "Their own device" }, { es: "Un tutor por materia", en: "A tutor for each subject" }, { es: "Una tableta por clase", en: "One tablet per class" }], a: 0,
      why: { es: "Un dispositivo para cada estudiante. Uruguay lo había hecho antes, con Ceibal en 2007.", en: "A device for every student. Uruguay had done it first, with Ceibal in 2007." }
    }
  ];

  D.x = {
    launch: [2026, 12, 11],
    puzzles: puzzles,
    games: games,
    carpiLevels: carpiLevels,
    quizzes: { plata: plata, detective: detective },
    countries: countries,
    gold: gold,
    show: show
  };
})();
