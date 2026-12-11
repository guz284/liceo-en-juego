/* Contenido de Liceo en juego, en español e inglés. */
window.RUMBO_DATA = (function () {
  var P = " %"; // espacio fino antes del signo de porcentaje

  var ui = {
    "meta.title": { es: "Liceo en juego", en: "Liceo en juego" },
    "skip": { es: "Saltar al contenido", en: "Skip to content" },
    "nav.desafios": { es: "Desafíos", en: "Challenges" },
    "nav.retos": { es: "Retos", en: "Games" },
    "nav.album": { es: "Álbum", en: "Album" },
    "nav.contanos": { es: "Contanos", en: "Tell us" },
    "nav.show": { es: "Modo show", en: "Show mode" },
    "lang.label": { es: "Idioma", en: "Language" },

    "hero.title": { es: "Este año, el liceo se juega en equipo.", en: "This year, school is a team game." },
    "hero.lead": {
      es: "Tres desafíos entre grados, cuatro casas y un carpincho que no se pierde ninguno. Marcá quién sos y arrancamos.",
      en: "Three cross-grade challenges, four houses and a capybara who won't miss a single one. Tick who you are and let's get going."
    },
    "role.legend": { es: "¿Quién sos? Marcá con una cruz.", en: "Who are you? Tick one." },
    "house.legend.est": { es: "¿En qué casa estás?", en: "Which house are you in?" },
    "house.legend.fam": { es: "¿En qué casa está tu hija o hijo?", en: "Which house is your child in?" },
    "house.legend.doc": { es: "¿Qué casa acompañás?", en: "Which house do you support?" },
    "house.none": { es: "Todavía no sé", en: "Not sure yet" },
    "house.badge": { es: "Casa {h}", en: "{h} House" },
    "house.of": { es: "Casa {h}", en: "{h} House" },

    "carpi.intro": { es: "¡Hola! Soy Carpi. ¿Quién sos?", en: "Hi! I'm Carpi. Who are you?" },
    "carpi.est": { es: "¡Buenísimo! Elegí tu casa y jugá por ella. Te regalo tu primer sobre de figuritas.", en: "Great! Pick your house and play for it. Here's your first sticker pack." },
    "carpi.fam": { es: "¡Qué bueno que viniste! Acá ves lo que va a pasar este año y cómo sumarte. Tomá, un sobre de regalo.", en: "So glad you came! Here's what's happening this year and how to join in. Have a free sticker pack." },
    "carpi.doc": { es: "¡Hola, profe! Hay un Modo show para jugar en clase con el proyector. Y un sobre de regalo.", en: "Hi, teacher! There's a Show mode for playing in class on the projector. And a free sticker pack." },
    "carpi.house": { es: "¡Vamos {h}! Lo que juegues, lo jugás por tu casa.", en: "Go {h}! Every game you play, you play for your house." },
    "carpi.houseNone": { es: "Tranqui, la casa se elige después. Igual podés jugar todo.", en: "No worries, houses come later. You can still play everything." },
    "carpi.pack": { es: "Tenés un sobre sin abrir. ¡Dale, abrilo!", en: "You've got an unopened pack. Go on, open it!" },
    "carpi.opened": { es: "¡Qué lindas! Ya están pegadas. Seguí juntando.", en: "Nice ones! They're in. Keep collecting." },
    "carpi.full": { es: "¡Llenaste el álbum! Ni yo lo tengo completo.", en: "You filled the album! Not even I have the full set." },
    "carpi.tip1": { es: "Los carpinchos nadamos muy bien. Yo además programo.", en: "Capybaras are great swimmers. I also code." },
    "carpi.tip2": { es: "Si te trancás en un reto, leé la explicación. Para eso está.", en: "Stuck on a game? Read the explanation. That's what it's for." },
    "carpi.tip3": { es: "Acá no hay figuritas repetidas. Cada sobre trae nuevas.", en: "No duplicates here. Every pack brings new stickers." },
    "carpi.tip4": { es: "El Modo show es para el proyector. Las casas compiten en vivo.", en: "Show mode is for the projector. Houses compete live." },
    "carpi.tip5": { es: "Lo que hacés en el sitio queda en tu celular. No guardamos nada.", en: "What you do here stays on your phone. We don't store anything." },
    "carpi.label": { es: "Carpi, la mascota. Tocalo para que te diga algo.", en: "Carpi, the mascot. Tap him and he'll say something." },

    "sec.desafios.title": { es: "El año, en tres desafíos", en: "The year in three challenges" },
    "sec.desafios.lead": {
      es: "Equipos que mezclan grados, de 7.º a 1.º de EMS. Cada desafío termina con una muestra abierta a las familias.",
      en: "Teams that mix grades, from 7th to 10th. Each challenge ends with a showcase open to families."
    },
    "for.you": { es: "Para vos", en: "For you" },
    "for.est": { es: "Estudiantes", en: "Students" },
    "for.fam": { es: "Familias", en: "Families" },
    "for.doc": { es: "Docentes", en: "Teachers" },

    "sec.retos.title": { es: "Retos relámpago", en: "Quick-fire games" },
    "sec.retos.lead": {
      es: "Dos minutos cada uno. Cada reto que terminás te da un sobre de figuritas. ¿Sacaste buen puntaje? Desafiá a alguien de otra casa.",
      en: "Two minutes each. Every game you finish earns you a sticker pack. Good score? Challenge someone from another house."
    },
    "game.play": { es: "Jugar", en: "Play" },
    "game.again": { es: "Jugar de nuevo", en: "Play again" },
    "game.packTodo": { es: "Te da un sobre", en: "Earns a pack" },
    "game.packDone": { es: "Sobre ganado", en: "Pack earned" },
    "game.bestStars": { es: "Récord {s} de 15 estrellas", en: "Best {s} of 15 stars" },
    "game.bestQuiz": { es: "Récord {s} de {t}", en: "Best {s} of {t}" },
    "dlg.close": { es: "Cerrar", en: "Close" },

    "cg.levels": { es: "Niveles", en: "Levels" },
    "cg.levelN": { es: "Nivel {n}", en: "Level {n}" },
    "cg.locked": { es: "Nivel {n}, bloqueado", en: "Level {n}, locked" },
    "cg.run": { es: "Ejecutar", en: "Run" },
    "cg.undo": { es: "Borrar", en: "Undo" },
    "cg.clear": { es: "De cero", en: "Start over" },
    "cg.repeat": { es: "Repetir", en: "Repeat" },
    "cg.repeatLabel": { es: "Repetir la última flecha una vez más", en: "Repeat the last arrow once more" },
    "cg.U": { es: "Arriba", en: "Up" },
    "cg.D": { es: "Abajo", en: "Down" },
    "cg.L": { es: "Izquierda", en: "Left" },
    "cg.R": { es: "Derecha", en: "Right" },
    "cg.prog": { es: "Tu programa", en: "Your program" },
    "cg.progEmpty": { es: "Tocá las flechas para armar el camino.", en: "Tap the arrows to build the path." },
    "cg.count": { es: "{n} de {m} bloques", en: "{n} of {m} blocks" },
    "cg.empty": { es: "Tu programa está vacío. Sumá flechas.", en: "Your program is empty. Add some arrows." },
    "cg.full": { es: "Llegaste al máximo de bloques. Probá con Repetir.", en: "That's the block limit. Try Repeat." },
    "cg.win": { es: "¡Llegó a la laguna!", en: "Made it to the pond!" },
    "cg.rock": { es: "Carpi chocó con una piedra.", en: "Carpi bumped into a rock." },
    "cg.out": { es: "Carpi se salió del mapa.", en: "Carpi walked off the map." },
    "cg.short": { es: "Carpi no llegó a la laguna.", en: "Carpi didn't reach the pond." },
    "cg.retry": { es: "Probar de nuevo", en: "Try again" },
    "cg.next": { es: "Siguiente nivel", en: "Next level" },
    "cg.improve": { es: "Probar con menos bloques", en: "Try with fewer blocks" },
    "cg.blocks": { es: "Usaste {b} bloques. Se puede con {m}.", en: "You used {b} blocks. It can be done with {m}." },
    "cg.blocksBest": { es: "Usaste {b} bloques, lo mínimo posible.", en: "You used {b} blocks, the fewest possible." },
    "cg.finish": { es: "Ver resultado", en: "See result" },
    "cg.total": { es: "{s} de 15 estrellas", en: "{s} of 15 stars" },
    "cg.board": { es: "Mapa del nivel con Carpi, piedras y la laguna", en: "Level map with Carpi, rocks and the pond" },
    "cg.stars": { es: "{n} de 3 estrellas", en: "{n} of 3 stars" },
    "cg.keys": { es: "Con teclado, las flechas suman bloques, R repite y la tecla de borrar quita el último.", en: "On a keyboard, arrows add blocks, R repeats and Backspace removes the last one." },
    "cg.of15": { es: "de 15 estrellas", en: "out of 15 stars" },
    "cg.msg15": { es: "¡15 estrellas! Programás mejor que yo.", en: "15 stars! You code better than I do." },
    "cg.msgGood": { es: "¡Muy bien! ¿Te animás a bajar bloques en algún nivel?", en: "Nice! Can you shave blocks off a level?" },
    "cg.msgOk": { es: "Llegaste a todas las lagunas. ¿Vas por más estrellas?", en: "You reached every pond. Going for more stars?" },

    "qz.of": { es: "Pregunta {n} de {t}", en: "Question {n} of {t}" },
    "qz.right": { es: "¡Correcto!", en: "Correct!" },
    "qz.wrong": { es: "No era esa.", en: "Not that one." },
    "qz.next": { es: "Siguiente", en: "Next" },
    "qz.finish": { es: "Ver resultado", en: "See result" },
    "qz.score": { es: "{s} de {t}", en: "{s} of {t}" },
    "qz.time": { es: "en {sec} segundos", en: "in {sec} seconds" },
    "qz.time1": { es: "en 1 segundo", en: "in 1 second" },
    "qz.perfect": { es: "¡Perfecto! Ahora desafiá a alguien de otra casa.", en: "Perfect! Now challenge someone from another house." },
    "qz.good": { es: "¡Muy bien! Te faltó poquito.", en: "Great! So close." },
    "qz.mid": { es: "Bien. La revancha está a un toque.", en: "Not bad. A rematch is one tap away." },
    "qz.low": { es: "Hay revancha. Mirá las explicaciones y probá otra vez.", en: "Rematch time. Check the explanations and try again." },
    "qz.timeNote": { es: "El reloj corre solo mientras pensás la respuesta.", en: "The clock only runs while you're answering." },

    "res.share": { es: "Desafiar a alguien", en: "Challenge someone" },
    "res.again": { es: "Jugar de nuevo", en: "Play again" },
    "res.pack": { es: "Ganaste un sobre de figuritas.", en: "You earned a sticker pack." },
    "res.openPack": { es: "Abrir sobre", en: "Open pack" },
    "res.newBest": { es: "¡Nuevo récord!", en: "New personal best!" },
    "share.carpi": { es: "Saqué {s} de 15 estrellas en Programá a Carpi{h}. ¿Me ganás?", en: "I got {s} out of 15 stars in Code Carpi{h}. Can you beat me?" },
    "share.quiz": { es: "Hice {s} de {t} en {g}{h}. ¿Me ganás?", en: "I scored {s} out of {t} in {g}{h}. Can you beat me?" },
    "share.house": { es: " jugando por Casa {h}", en: " playing for {h} House" },

    "sec.album.title": { es: "Álbum de figuritas", en: "Sticker album" },
    "sec.album.lead": {
      es: "Cada figurita trae un dato de Uruguay o del mundo, y lo que hacemos con eso en {centro}. Tocá una para darla vuelta.",
      en: "Each sticker has a fact from Uruguay or the world, and what we do with it at {centro}. Tap one to flip it."
    },
    "album.progress": { es: "{n} de {t} pegadas", en: "{n} of {t} collected" },
    "album.open": { es: "Abrir sobre", en: "Open pack" },
    "album.view": { es: "Ver figurita {name}", en: "View sticker {name}" },
    "album.empty": { es: "Figurita {n}, todavía no la tenés", en: "Sticker {n}, not collected yet" },
    "album.specialNote": { es: "Se pega al abrir la encuesta", en: "Unlocks when you open the survey" },
    "album.how": { es: "Los sobres se ganan terminando los retos.", en: "You earn packs by finishing the games." },
    "album.start": { es: "Marcá quién sos arriba y te llega el primer sobre.", en: "Tick who you are above and your first pack arrives." },
    "pack.title": { es: "Sobre nuevo", en: "New pack" },
    "pack.tap": { es: "Tocá el sobre para abrirlo", en: "Tap the pack to open it" },
    "pack.got": { es: "¡Te salieron {n} figuritas!", en: "You got {n} stickers!" },
    "pack.none": { es: "Ya tenés todas las figuritas.", en: "You already have every sticker." },
    "pack.done": { es: "Pegar en el álbum", en: "Stick them in" },
    "pill.one": { es: "Tenés 1 sobre", en: "1 pack to open" },
    "pill.many": { es: "Tenés {n} sobres", en: "{n} packs to open" },
    "figu.did": { es: "¿Sabías que…?", en: "Did you know…?" },
    "figu.rumbo": { es: "Y en {centro}", en: "And at {centro}" },
    "figu.source": { es: "Fuente", en: "Source" },
    "figu.flip": { es: "Dar vuelta", en: "Flip" },
    "figu.prev": { es: "Anterior", en: "Previous" },
    "figu.next": { es: "Siguiente", en: "Next" },
    "figu.title": { es: "Figurita", en: "Sticker" },

    "sec.survey.title": { es: "Dos minutos que cambian el año", en: "Two minutes that shape the year" },
    "sec.survey.lead": {
      es: "Contanos qué te gustaría aprender, cuándo podés venir y qué cambiarías. La encuesta es anónima y la hacemos en marzo y en noviembre, para ver qué cambió.",
      en: "Tell us what you'd like to learn, when you can come and what you'd change. The survey is anonymous, and we run it in March and November to see what changed."
    },
    "survey.btn": { es: "Responder la encuesta", en: "Take the survey" },
    "survey.note": { es: "No pide nombre ni correo. Al abrirla, se pega en tu álbum la figurita especial de Carpi.", en: "No name or email needed. Opening it adds Carpi's special sticker to your album." },
    "survey.soon": { es: "La encuesta abre en marzo. Te avisamos por los canales de siempre.", en: "The survey opens in March. We'll let you know through the usual channels." },
    "survey.unlocked": { es: "¡Figurita especial pegada en tu álbum!", en: "Special sticker added to your album!" },
    "survey.bubble": { es: "¡Contame todo!", en: "Tell me everything!" },

    "sec.fam.title": { es: "Familias, tres formas de sumarte", en: "Families, three ways to join in" },
    "fam.1.t": { es: "Contá lo que sabés hacer", en: "Share what you do" },
    "fam.1.p": { es: "Un taller corto sobre tu oficio o tu hobby. Carpintería, cocina, contabilidad, música, programación, lo que sea.", en: "A short workshop on your trade or hobby. Woodwork, cooking, accounting, music, coding, anything." },
    "fam.2.t": { es: "Acompañá a un equipo", en: "Mentor a team" },
    "fam.2.p": { es: "Como mentora o mentor en el desafío de emprendimiento, ayudando a pensar precios, cuentas y cómo vender.", en: "As a mentor in the venture challenge, helping with prices, numbers and how to sell." },
    "fam.3.t": { es: "Vení a las muestras", en: "Come to the showcases" },
    "fam.3.p": { es: "Robots en junio, feria en setiembre y festival en noviembre. Avisamos con tiempo por los canales de siempre.", en: "Robots in June, the fair in September and the festival in November. We'll give plenty of notice through the usual channels." },
    "fam.join": { es: "Quiero sumarme", en: "I want to join in" },
    "fam.waText": { es: "Hola, quiero sumarme a Liceo en juego. Puedo ayudar con ", en: "Hi, I'd like to join Liceo en juego. I can help with " },

    "sec.doc.title": { es: "Para la clase", en: "For the classroom" },
    "sec.doc.lead": { es: "El Modo show convierte el proyector en un tablero de casas. Preguntas rápidas, puntos en vivo y podio al final.", en: "Show mode turns the projector into a house scoreboard. Quick questions, live points and a podium at the end." },
    "doc.li1": { es: "Las teclas 1 a 4 suman un punto a cada casa, y los botones restan si hace falta.", en: "Keys 1 to 4 add a point to each house, and the buttons take points away if needed." },
    "doc.li2": { es: "Los puntos quedan guardados en esa computadora, así el tablero sigue todo el año.", en: "Points stay saved on that computer, so the scoreboard runs all year." },
    "doc.li3": { es: "En la encuesta podés elegir qué desafío acompañar y qué formación te sirve.", en: "In the survey you can pick a challenge to support and the training you'd like." },
    "doc.btn": { es: "Abrir Modo show", en: "Open Show mode" },

    "footer.privacy": { es: "Esta página no guarda datos personales. Tus puntos y figuritas quedan solo en este dispositivo.", en: "This page doesn't store personal data. Your points and stickers stay on this device only." },
    "footer.made": { es: "Hecho para {c}", en: "Made for {c}" },
    "footer.reset": { es: "Borrar mi progreso", en: "Reset my progress" },
    "footer.resetConfirm": { es: "¿Seguro? Tocá de nuevo para borrar", en: "Sure? Tap again to reset" },
    "footer.resetDone": { es: "Listo, empezás de cero.", en: "Done, you're starting fresh." },

    "show.title": { es: "Modo show", en: "Show mode" },
    "show.exit": { es: "Salir", en: "Exit" },
    "show.q": { es: "Pregunta {n} de {t}", en: "Question {n} of {t}" },
    "show.reveal": { es: "Mostrar respuesta", en: "Show answer" },
    "show.next": { es: "Siguiente pregunta", en: "Next question" },
    "show.podium": { es: "Podio", en: "Podium" },
    "show.reset": { es: "Reiniciar puntos", en: "Reset points" },
    "show.resetConfirm": { es: "¿Seguro? Tocá de nuevo", en: "Sure? Tap again" },
    "show.help": { es: "Las teclas 1 a 4 suman un punto. Espacio muestra la respuesta. Flecha derecha pasa de pregunta.", en: "Keys 1 to 4 add a point. Space shows the answer. Right arrow moves on." },
    "show.win": { es: "¡Gana Casa {h}!", en: "{h} House wins!" },
    "show.tie": { es: "¡Empate arriba!", en: "It's a tie at the top!" },
    "show.back": { es: "Volver a las preguntas", en: "Back to questions" },
    "show.points": { es: "{n} puntos", en: "{n} points" },
    "show.add": { es: "Sumar {n} a {h}", en: "Add {n} to {h}" },
    "show.sub": { es: "Restar 1 a {h}", en: "Take 1 from {h}" },
    "show.end": { es: "Se terminaron las preguntas. Mirá el podio o empezá otra ronda.", en: "That's all the questions. Check the podium or start another round." },
    "show.again": { es: "Otra ronda", en: "Another round" }
  };

  var roles = [
    { id: "est", label: { es: "Estudiante", en: "Student" } },
    { id: "fam", label: { es: "Familia", en: "Family" } },
    { id: "doc", label: { es: "Docente", en: "Teacher" } }
  ];

  var quick = {
    est: [
      { t: { es: "Jugar un reto", en: "Play a game" }, href: "#retos" },
      { t: { es: "Abrir mi sobre", en: "Open my pack" }, act: "pack", alt: { es: "Ver mi álbum", en: "See my album" } },
      { t: { es: "Contar qué quiero aprender", en: "Say what I want to learn" }, href: "#contanos" }
    ],
    fam: [
      { t: { es: "Ver cómo viene el año", en: "See the year ahead" }, href: "#desafios" },
      { t: { es: "Sumarme con lo que sé", en: "Join in with what I know" }, href: "#familias" },
      { t: { es: "Responder la encuesta", en: "Take the survey" }, href: "#contanos" }
    ],
    doc: [
      { t: { es: "Abrir el Modo show", en: "Open Show mode" }, act: "show" },
      { t: { es: "Ver los desafíos", en: "See the challenges" }, href: "#desafios" },
      { t: { es: "Responder la encuesta", en: "Take the survey" }, href: "#contanos" }
    ]
  };

  var houses = [
    { id: "ombu", name: "Ombú", color: "#2E7D4F", deep: "#276B43" },
    { id: "ceibo", name: "Ceibo", color: "#D0343A", deep: "#B82A30" },
    { id: "hornero", name: "Hornero", color: "#C98A2B", deep: "#8A5A10" },
    { id: "tero", name: "Tero", color: "#4F6D9A", deep: "#3F5A82" }
  ];

  var challenges = [
    {
      months: { es: "Mayo y junio", en: "May and June" },
      title: { es: "Robots con propósito", en: "Robots with a purpose" },
      what: {
        es: "Cada casa arma y programa un robot que resuelva un problema real del liceo o del barrio. Usamos placas como micro:bit y Arduino.",
        en: "Each house builds and codes a robot that solves a real problem at school or in the neighborhood, using boards like micro:bit and Arduino."
      },
      est: { es: "No hace falta saber de antes. Vas a probar, fallar y volver a probar hasta que ande.", en: "No experience needed. You'll try, fail and try again until it works." },
      fam: { es: "Si sabés de electricidad, carpintería o mecánica, tu ayuda vale oro. En junio, vení a ver los robots.", en: "If you know electrics, woodwork or mechanics, your help is gold. In June, come and see the robots." },
      doc: { es: "Matemática, Ciencias y Tecnologías tienen mucho para aportar. Elegí un equipo para acompañar.", en: "Math, Science and Technology all have plenty to add. Pick a team to support." }
    },
    {
      months: { es: "Agosto y setiembre", en: "August and September" },
      title: { es: "Emprendimiento digital", en: "Digital venture" },
      what: {
        es: "Cada casa crea un pequeño emprendimiento, de la idea a la venta en la feria del liceo. Entre todos deciden a qué destinar lo que ganen.",
        en: "Each house creates a small venture, from idea to sale at the school fair. Together, everyone decides what to do with the profits."
      },
      est: { es: "Vas a hacer un presupuesto, poner precios, armar una marca y aprender a cuidar la plata.", en: "You'll make a budget, set prices, build a brand and learn to look after money." },
      fam: { es: "Podés ser mentora o mentor de un equipo. Las ventas son solo dentro del liceo y sin pagos por internet.", en: "You can mentor a team. Sales happen only inside the school, with no online payments." },
      doc: { es: "Matemática, las lenguas y la ciudadanía se cruzan en un proyecto real.", en: "Math, languages and citizenship meet in a real project." }
    },
    {
      months: { es: "Octubre y noviembre", en: "October and November" },
      title: { es: "Festival de lenguajes", en: "Creative languages festival" },
      what: {
        es: "Música, teatro, video, imagen y código en un festival para toda la comunidad. Se puede usar IA, siempre contando cómo y para qué.",
        en: "Music, theater, video, images and code in a festival for the whole community. AI is allowed, as long as you explain how and why you used it."
      },
      est: { es: "Elegí tu lenguaje y mostrá lo que hiciste con tu casa.", en: "Pick your medium and show what you made with your house." },
      fam: { es: "Es el cierre del año y está abierto a todos. Te esperamos.", en: "It's the year's finale and it's open to everyone. See you there." },
      doc: { es: "Cada asignatura puede aportar una obra, un número o una instalación.", en: "Every subject can bring a piece, a performance or an installation." }
    }
  ];

  var gameList = [
    {
      id: "carpi",
      title: { es: "Programá a Carpi", en: "Code Carpi" },
      desc: { es: "Llevalo hasta la laguna con flechas. Cuantos menos bloques uses, más estrellas.", en: "Get him to the pond with arrows. Fewer blocks, more stars." },
      meta: { es: "5 niveles", en: "5 levels" }
    },
    {
      id: "precio",
      title: { es: "¿Precio justo o trampa?", en: "Fair price or trap?" },
      desc: { es: "Cuentas de todos los días, cuotas, descuentos y estafas que andan por ahí.", en: "Everyday math, installments, discounts and the scams going around." },
      meta: { es: "8 preguntas", en: "8 questions" }
    },
    {
      id: "mito",
      title: { es: "¿Mito o realidad?", en: "Myth or fact?" },
      desc: { es: "Lo que se dice de internet, la IA y tus datos. ¿Cuánto sabés?", en: "What people say about the internet, AI and your data. How much do you know?" },
      meta: { es: "8 preguntas", en: "8 questions" }
    }
  ];

  var carpiLevels = [
    {
      map: ["......", "......", "......", "S..G..", "......", "......"],
      repeat: false,
      goal: { es: "Llevá a Carpi hasta la laguna.", en: "Get Carpi to the pond." }
    },
    {
      map: ["......", "......", "..G...", ".#....", ".#....", "S#...."],
      repeat: false,
      goal: { es: "Ojo con las piedras.", en: "Watch out for the rocks." }
    },
    {
      map: [".....G", "......", "......", "###...", "......", "S....."],
      repeat: true,
      goal: { es: "Bloque nuevo, Repetir. Hace la última flecha una vez más y sigue contando como un solo bloque.", en: "New block, Repeat. It runs your last arrow once more and still counts as one block." }
    },
    {
      map: ["G....#", "####.#", ".....#", ".#####", "......", "S....."],
      repeat: true,
      goal: { es: "Un camino con vueltas. Con Repetir gastás menos bloques.", en: "A winding path. Repeat saves you blocks." }
    },
    {
      map: ["...#.G", ".#.#.#", ".#...#", ".####.", "......", "S#...."],
      repeat: true,
      goal: { es: "Hay un camino que parece corto y no lleva a ningún lado.", en: "One path looks short but leads nowhere." }
    }
  ];

  var precio = [
    {
      q: { es: "Un llavero cuesta $60 y un sticker, $40. Pagás con un billete de $200. ¿Cuánto vuelto te dan?", en: "A keyring costs $60 and a sticker $40. You pay with a $200 bill. How much change do you get?" },
      opts: [{ es: "$100", en: "$100" }, { es: "$140", en: "$140" }, { es: "$60", en: "$60" }], a: 0,
      why: { es: "60 + 40 = 100. Y de 200 te quedan 100.", en: "60 + 40 = 100, and 200 minus 100 leaves 100." }
    },
    {
      q: { es: "Unos championes cuestan $3.000 al contado o 6 cuotas de $600. ¿Cuánto más pagás en cuotas?", en: "Sneakers cost $3,000 upfront or 6 payments of $600. How much more do you pay in installments?" },
      opts: [{ es: "Nada, es lo mismo", en: "Nothing, it's the same" }, { es: "$600 más", en: "$600 more" }, { es: "$3.600 más", en: "$3,600 more" }], a: 1,
      why: { es: "6 × 600 = 3.600, o sea $600 más que al contado. Antes de elegir cuotas, multiplicá.", en: "6 × 600 = 3,600, which is $600 more than upfront. Before choosing installments, multiply." }
    },
    {
      q: { es: "Querés unos auriculares de $1.200 y ahorrás $150 por semana. ¿Cuántas semanas necesitás?", en: "You want $1,200 headphones and save $150 a week. How many weeks do you need?" },
      opts: [{ es: "6", en: "6" }, { es: "8", en: "8" }, { es: "12", en: "12" }], a: 1,
      why: { es: "150 × 8 = 1.200. En unos dos meses los tenés, sin deberle nada a nadie.", en: "150 × 8 = 1,200. In about two months they're yours, and you owe nobody." }
    },
    {
      q: { es: "Tu equipo vende 40 stickers a $50 cada uno. Hacerlos costó $800. ¿Cuánto ganaron?", en: "Your team sells 40 stickers at $50 each. Making them cost $800. How much did you earn?" },
      opts: [{ es: "$2.000", en: "$2,000" }, { es: "$1.200", en: "$1,200" }, { es: "$800", en: "$800" }], a: 1,
      why: { es: "Vendieron 2.000, pero 800 eran costos. La ganancia es lo que queda, 1.200.", en: "Sales were 2,000, but 800 was costs. Profit is what's left, 1,200." }
    },
    {
      q: { es: "Una remera de $1.000 tiene 20" + P + " de descuento. ¿Cuánto pagás?", en: "A $1,000 T-shirt is 20% off. How much do you pay?" },
      opts: [{ es: "$980", en: "$980" }, { es: "$800", en: "$800" }, { es: "$200", en: "$200" }], a: 1,
      why: { es: "El 20" + P + " de 1.000 es 200. Pagás 1.000 menos 200, o sea 800.", en: "20% of 1,000 is 200. You pay 1,000 minus 200, so 800." }
    },
    {
      q: { es: "Te escriben \"¡Ganaste un celular! Mandanos el código que te llegó por SMS para reclamarlo\". ¿Qué hacés?", en: "A message says \"You won a phone! Send us the code we just texted you to claim it\". What do you do?" },
      opts: [{ es: "Mando el código rápido", en: "Send the code quickly" }, { es: "No mando nada y le aviso a un adulto", en: "Send nothing and tell an adult" }, { es: "Contesto para pedir más datos", en: "Reply asking for details" }], a: 1,
      why: { es: "Es una estafa. Ese código es la llave de tu cuenta, y nadie que regale algo de verdad te lo pide.", en: "It's a scam. That code is the key to your account, and nobody giving a real prize would ask for it." }
    },
    {
      q: { es: "Un perfil promete duplicar tu plata en una semana si le transferís. ¿Precio justo o trampa?", en: "A profile promises to double your money in a week if you send it some. Fair price or trap?" },
      opts: [{ es: "Precio justo", en: "Fair price" }, { es: "Trampa", en: "Trap" }], a: 1,
      why: { es: "Ganar mucho, rápido y sin riesgo no existe. Si suena demasiado bueno, desconfiá.", en: "Big, fast, risk-free money doesn't exist. If it sounds too good, be suspicious." }
    },
    {
      q: { es: "Necesitás 3 cuadernos. El pack de 3 sale $270 y el suelto, $95. ¿Qué conviene?", en: "You need 3 notebooks. A 3-pack costs $270 and a single one $95. Which is better?" },
      opts: [{ es: "El pack", en: "The pack" }, { es: "Comprar sueltos", en: "Buying singles" }, { es: "Da igual", en: "No difference" }], a: 0,
      why: { es: "Tres sueltos son $285, así que el pack te ahorra $15. Comparar el precio por unidad siempre ayuda.", en: "Three singles cost $285, so the pack saves you $15. Comparing the price per item always helps." }
    }
  ];

  var mito = [
    {
      q: { es: "La IA puede inventar datos que suenan muy seguros.", en: "AI can make up facts that sound very convincing." }, a: 1,
      why: { es: "La IA arma respuestas que suenan probables, no siempre verdaderas. Por eso se chequea con otras fuentes.", en: "AI builds answers that sound likely, not always true ones. That's why you check other sources." }
    },
    {
      q: { es: "Si borrás una foto que mandaste, desaparece para siempre.", en: "If you delete a photo you sent, it's gone forever." }, a: 0,
      why: { es: "Alguien pudo guardarla o sacarle captura antes. Lo que mandás deja de estar en tus manos.", en: "Someone may have saved it or taken a screenshot. Once it's sent, it's out of your hands." }
    },
    {
      q: { es: "Una contraseña larga hecha de varias palabras puede ser más segura que una corta llena de símbolos.", en: "A long password made of several words can be safer than a short one full of symbols." }, a: 1,
      why: { es: "El largo pesa mucho. Una frase larga y fácil de recordar es muy difícil de adivinar.", en: "Length matters a lot. A long phrase that's easy to remember is very hard to guess." }
    },
    {
      q: { es: "Si una imagen está en internet, la podés usar como quieras.", en: "If an image is online, you can use it however you like." }, a: 0,
      why: { es: "Casi todo tiene autor. Buscá imágenes con licencia libre o pedí permiso, y nombrá a quien la hizo.", en: "Almost everything has an author. Look for openly licensed images or ask permission, and credit the creator." }
    },
    {
      q: { es: "Una foto puede guardar datos de dónde y cuándo se sacó.", en: "A photo can store data about where and when it was taken." }, a: 1,
      why: { es: "Muchos celulares guardan esos datos dentro del archivo. Algunas apps los borran al compartir y otras no.", en: "Many phones store that data inside the file. Some apps remove it when you share, others don't." }
    },
    {
      q: { es: "El modo incógnito te hace invisible en internet.", en: "Incognito mode makes you invisible online." }, a: 0,
      why: { es: "Solo evita que tu dispositivo guarde el historial. Los sitios que visitás y la red que usás igual ven tu actividad.", en: "It only stops your device saving your history. The sites you visit and the network you use can still see your activity." }
    },
    {
      q: { es: "Si una cuenta tiene muchos seguidores, lo que dice es verdad.", en: "If an account has lots of followers, what it says is true." }, a: 0,
      why: { es: "Los seguidores miden popularidad, no verdad. Y hasta se pueden comprar.", en: "Followers measure popularity, not truth. They can even be bought." }
    },
    {
      q: { es: "La verificación en dos pasos hace mucho más difícil que te roben la cuenta.", en: "Two-step verification makes it much harder for someone to steal your account." }, a: 1,
      why: { es: "Aunque alguien sepa tu contraseña, también necesita el código que llega a tu celular.", en: "Even if someone knows your password, they also need the code sent to your phone." }
    }
  ];

  var games = {
    precio: { items: precio },
    mito: { items: mito, binary: [{ es: "Mito", en: "Myth" }, { es: "Realidad", en: "Fact" }] }
  };

  var sets = [
    { id: "uy", name: { es: "Uruguay digital", en: "Digital Uruguay" }, color: "#2A6FAA" },
    { id: "mundo", name: { es: "Así lo hacen en el mundo", en: "How the world does it" }, color: "#7A4FA0" },
    { id: "casas", name: { es: "Nuestras casas", en: "Our houses" }, color: "#2E7D4F" },
    { id: "especial", name: { es: "Especial", en: "Special" }, color: "#7A5230" }
  ];

  var figus = [
    {
      id: "ceibal", num: 1, set: "uy",
      title: { es: "Ceibal, desde 2007", en: "Ceibal, since 2007" },
      fact: { es: "En 2007 arrancó Ceibal, y Uruguay se volvió el primer país en darle una computadora a cada niña y niño de la escuela pública.", en: "Ceibal started in 2007, and Uruguay became the first country to give a computer to every public school child." },
      rumbo: { es: "Acá la tecnología se usa para crear, no solo para mirar.", en: "Here, technology is for making things, not just watching." },
      src: { name: "Presidencia de Uruguay", url: "https://www.gub.uy/presidencia/comunicacion/noticias/uruguay-es-unico-pais-mundo-logro-cada-nino-educacion-publica-tuviera-su" }
    },
    {
      id: "microbit", num: 2, set: "uy",
      title: { es: "Placas que se programan", en: "Boards you can code" },
      fact: { es: "Entre 2018 y 2023, Ceibal repartió 157.640 placas micro:bit para que estudiantes de todo el país aprendan a programar.", en: "Between 2018 and 2023, Ceibal handed out 157,640 micro:bit boards so students across the country could learn to code." },
      rumbo: { es: "En el desafío de robots usamos placas como estas.", en: "We use boards like these in the robot challenge." },
      src: { name: "Presidencia de Uruguay", url: "https://www.gub.uy/presidencia/comunicacion/noticias/ceibal-entrego-3000000-dispositivos-desde-su-creacion" }
    },
    {
      id: "butia", num: 3, set: "uy",
      title: { es: "Butiá, robot uruguayo", en: "Butiá, a Uruguayan robot" },
      fact: { es: "Butiá es un robot educativo creado en la Facultad de Ingeniería de la Udelar. Funciona con una placa Arduino y llegó a 27 liceos públicos.", en: "Butiá is an educational robot made at Udelar's School of Engineering. It runs on an Arduino board and reached 27 public high schools." },
      rumbo: { es: "Cada casa arma su propio robot, con estudiantes de varios grados.", en: "Each house builds its own robot, with students from several grades." },
      src: { name: "Facultad de Ingeniería, Udelar", url: "https://www.fing.edu.uy/inco/proyectos/butia/files/butia_edu1a1_v1.4_ponencia_completa.pdf" }
    },
    {
      id: "olimpiada", num: 4, set: "uy",
      title: { es: "La gran Olimpíada", en: "The big Olympiad" },
      fact: { es: "En 2026, la Olimpíada de Robótica, Programación y Videojuegos de Ceibal juntó a más de 9.200 estudiantes y docentes de los 19 departamentos.", en: "In 2026, Ceibal's Robotics, Programming and Video Games Olympiad brought together more than 9,200 students and teachers from all 19 departments." },
      rumbo: { es: "¿Y si un robot de {centro} llega a la Olimpíada?", en: "What if a {centro} robot makes it to the Olympiad?" },
      src: { name: "Presidencia de Uruguay", url: "https://www.gub.uy/presidencia/comunicacion/noticias/ceibal-olimpiada-robotica-yamandu-orsi-visita-2026" }
    },
    {
      id: "japon", num: 5, set: "mundo",
      title: { es: "Japón limpia su escuela", en: "Japan cleans its schools" },
      fact: { es: "En Japón, los estudiantes limpian su escuela en equipos, con aulas, pasillos y patio incluidos. En muchas escuelas lo hacen unos 20 minutos después del almuerzo.", en: "In Japan, students clean their school in teams, classrooms, halls and yard included. Many schools set aside about 20 minutes after lunch for it." },
      rumbo: { es: "Cuidar el lugar donde estudiás también es sentirte parte.", en: "Looking after your school is part of belonging to it." },
      src: { name: "Kids Web Japan", url: "https://web-japan.org/kidsweb/explore/schools/" }
    },
    {
      id: "finlandia", num: 6, set: "mundo",
      title: { es: "Finlandia mezcla materias", en: "Finland mixes subjects" },
      fact: { es: "En Finlandia, cada escuela hace por año al menos un proyecto que junta varias materias. En Helsinki, como mínimo dos.", en: "In Finland, every school runs at least one project a year that mixes several subjects. In Helsinki, at least two." },
      rumbo: { es: "Cada desafío del año cruza varias asignaturas.", en: "Every challenge this year crosses several subjects." },
      src: { name: "Ciudad de Helsinki", url: "https://www.hel.fi/en/childhood-and-education/comprehensive-education/comprehensive-school-studies/learning-and-teaching-in-helsinki" }
    },
    {
      id: "tutorias", num: 7, set: "mundo",
      title: { es: "Grupos de todas las edades", en: "All-age tutor groups" },
      fact: { es: "En muchos colegios del Reino Unido, los grupos de tutoría juntan estudiantes de distintas edades, y los más grandes ayudan a los más chicos.", en: "In many UK schools, tutor groups mix students of different ages, and the older ones help the younger ones." },
      rumbo: { es: "Las casas juntan estudiantes de 7.º a 1.º de EMS.", en: "Houses bring together students from 7th to 10th grade." },
      src: { name: "Tes", url: "https://www.tes.com/magazine/archive/vertical-tutor-groups-radical-remix" }
    },
    {
      id: "fll", num: 8, set: "mundo",
      title: { es: "Robots de 9 a 16", en: "Robots from 9 to 16" },
      fact: { es: "En FIRST LEGO League compiten equipos de hasta 10 integrantes, de 9 a 16 años. Además de programar un robot, resuelven un problema real.", en: "FIRST LEGO League teams have up to 10 members aged 9 to 16. Besides coding a robot, they solve a real-world problem." },
      rumbo: { es: "Nuestro robot también tiene que resolver algo real.", en: "Our robot has to solve something real too." },
      src: { name: "FIRST", url: "https://firstinspires.org/robotics/fll/start-a-team" }
    },
    {
      id: "ja", num: 9, set: "mundo",
      title: { es: "Empresas de estudiantes", en: "Student companies" },
      fact: { es: "Desde 1919, Junior Achievement ayuda a jóvenes a armar su propia empresa, con el apoyo de personas que trabajan en negocios.", en: "Since 1919, Junior Achievement has helped young people set up their own company, guided by people from the business world." },
      rumbo: { es: "Las familias pueden ser mentoras de un equipo.", en: "Families can mentor a team." },
      src: { name: "JA Worldwide", url: "https://www.jaworldwide.org/news/ja-105-years" }
    },
    {
      id: "ombu", num: 10, set: "casas", house: "ombu",
      title: { es: "Ombú", en: "Ombú" },
      fact: { es: "El ombú parece un árbol enorme, pero su tronco no tiene madera verdadera. Muchos botánicos lo consideran una hierba gigante.", en: "The ombú looks like a huge tree, but its trunk has no true wood. Many botanists call it a giant herb." },
      rumbo: { es: "Casa Ombú da lugar a todos.", en: "Ombú House makes room for everyone." },
      src: { name: "iNaturalist", url: "https://www.inaturalist.org/guide_taxa/988228" }
    },
    {
      id: "ceibo", num: 11, set: "casas", house: "ceibo",
      title: { es: "Ceibo", en: "Ceibo" },
      fact: { es: "La flor del ceibo es la flor nacional de Uruguay. Argentina también la eligió como la suya.", en: "The ceibo flower is Uruguay's national flower. Argentina chose it as its own too." },
      rumbo: { es: "Casa Ceibo le pone color a todo.", en: "Ceibo House brings the color." },
      src: { name: "Presidencia de Uruguay", url: "https://medios.presidencia.gub.uy/legal/2024/proyectos/05/miem_609.pdf" }
    },
    {
      id: "hornero", num: 12, set: "casas", house: "hornero",
      title: { es: "Hornero", en: "Hornero" },
      fact: { es: "El hornero arma su nido en pareja, con barro y paja, y le da forma de horno. De ahí viene su nombre.", en: "The hornero builds its nest as a couple, out of mud and straw, shaped like an oven. That's where its name comes from (horno means oven)." },
      rumbo: { es: "Casa Hornero construye en equipo.", en: "Hornero House builds as a team." },
      src: { name: "Montevideo Portal", url: "https://www.montevideo.com.uy/Archivo/El-hornero-un-albanil-de-la-penillanura-que-todo-lo-hace-en-pareja-uc851739" }
    },
    {
      id: "tero", num: 13, set: "casas", house: "tero",
      title: { es: "Tero", en: "Tero" },
      fact: { es: "Su nombre imita su grito, teru teru. Cuando alguien se acerca al nido, usa distintos trucos para despistarlo y alejarlo.", en: "Its name copies its call, teru teru. When someone gets close to its nest, it uses all kinds of tricks to throw them off." },
      rumbo: { es: "Casa Tero cuida a los suyos.", en: "Tero House looks after its own." },
      src: { name: "Montevideo Portal", url: "https://www.montevideo.com.uy/Archivo/Tero-emplea-diferentes-estrategias-para-despistar-sobre-la-ubicacion-del-nido-uc783005" }
    },
    {
      id: "carpi", num: 14, set: "especial", special: true,
      title: { es: "Carpi", en: "Carpi" },
      fact: { es: "El carpincho es el roedor más grande del mundo. Vive en grupo, nada muy bien y se mete al agua para escapar del peligro.", en: "The capybara is the world's largest rodent. It lives in groups, swims very well and dives into water to escape danger." },
      rumbo: { es: "Como Carpi, en {centro} nadie anda solo.", en: "Like Carpi, nobody at {centro} goes it alone." },
      src: { name: "Britannica", url: "https://www.britannica.com/animal/capybara" }
    }
  ];

  var trivia = [
    {
      q: { es: "¿Qué pájaro arma su nido de barro con forma de horno?", en: "Which bird builds an oven-shaped mud nest?" },
      opts: [{ es: "El tero", en: "The tero" }, { es: "El hornero", en: "The hornero" }, { es: "El benteveo", en: "The great kiskadee" }], a: 1,
      why: { es: "Su nombre viene de horno, justamente por la forma del nido.", en: "Its name comes from horno, Spanish for oven, because of the nest's shape." }
    },
    {
      q: { es: "¿Cuál es el roedor más grande del mundo?", en: "What is the world's largest rodent?" },
      opts: [{ es: "El castor", en: "The beaver" }, { es: "El carpincho", en: "The capybara" }, { es: "La nutria", en: "The coypu" }], a: 1,
      why: { es: "El carpincho, como Carpi. Vive en grupo y nada muy bien.", en: "The capybara, like Carpi. It lives in groups and swims very well." }
    },
    {
      q: { es: "¿En qué año arrancó Ceibal?", en: "What year did Ceibal start?" },
      opts: [{ es: "2001", en: "2001" }, { es: "2007", en: "2007" }, { es: "2015", en: "2015" }], a: 1,
      why: { es: "En 2007. Uruguay fue el primer país en darle una computadora a cada escolar de la educación pública.", en: "In 2007. Uruguay was the first country to give every public school child a computer." }
    },
    {
      q: { es: "¿En qué país los estudiantes limpian su escuela en equipos?", en: "In which country do students clean their school in teams?" },
      opts: [{ es: "Japón", en: "Japan" }, { es: "Canadá", en: "Canada" }, { es: "Italia", en: "Italy" }], a: 0,
      why: { es: "En Japón. Aulas, pasillos y patio, muchas veces después del almuerzo.", en: "Japan. Classrooms, halls and yard, often after lunch." }
    },
    {
      q: { es: "¿Qué tiene de raro el ombú?", en: "What's odd about the ombú?" },
      opts: [{ es: "No tiene madera verdadera", en: "It has no true wood" }, { es: "Florece cada cien años", en: "It flowers once a century" }, { es: "Crece bajo el agua", en: "It grows underwater" }], a: 0,
      why: { es: "Su tronco es blando y esponjoso. Muchos botánicos lo consideran una hierba gigante.", en: "Its trunk is soft and spongy. Many botanists call it a giant herb." }
    },
    {
      q: { es: "¿Cuántas personas tiene, como máximo, un equipo de FIRST LEGO League?", en: "What's the most people a FIRST LEGO League team can have?" },
      opts: [{ es: "4", en: "4" }, { es: "10", en: "10" }, { es: "25", en: "25" }], a: 1,
      why: { es: "Hasta 10, de 9 a 16 años. Programan un robot y resuelven un problema real.", en: "Up to 10, aged 9 to 16. They code a robot and solve a real problem." }
    },
    {
      q: { es: "¿De dónde viene el nombre del tero?", en: "Where does the tero's name come from?" },
      opts: [{ es: "De su grito", en: "Its call" }, { es: "De su color", en: "Its color" }, { es: "De un río", en: "A river" }], a: 0,
      why: { es: "Imita su grito, teru teru.", en: "It copies its call, teru teru." }
    },
    {
      q: { es: "¿Cuántas placas micro:bit repartió Ceibal entre 2018 y 2023?", en: "How many micro:bit boards did Ceibal hand out between 2018 and 2023?" },
      opts: [{ es: "Unas 1.500", en: "About 1,500" }, { es: "Más de 150.000", en: "Over 150,000" }, { es: "Un millón", en: "A million" }], a: 1,
      why: { es: "Fueron 157.640 placas para aprender a programar.", en: "157,640 boards for learning to code." }
    }
  ];

  var mitoShow = mito.map(function (m) {
    return { q: m.q, opts: games.mito.binary, a: m.a, why: m.why };
  });
  var show = trivia.concat(precio, mitoShow);

  return {
    ui: ui, roles: roles, quick: quick, houses: houses, challenges: challenges,
    gameList: gameList, carpiLevels: carpiLevels, games: games,
    sets: sets, figus: figus, show: show
  };
})();
