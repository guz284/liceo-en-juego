/**
 * Encuesta "Contanos" de Liceo en juego
 * Crea en tu cuenta de Google un formulario anónimo con tres caminos
 * (estudiantes, familias y docentes) y una hoja de cálculo para las respuestas.
 *
 * Cómo usarlo
 * 1. Entrá a https://script.google.com con la cuenta del liceo y tocá "Nuevo proyecto".
 * 2. Borrá lo que aparece, pegá todo este archivo y guardá.
 * 3. Arriba, elegí la función crearEncuesta y tocá "Ejecutar".
 * 4. Google pide permiso para crear formularios y hojas en tu cuenta. Aceptá.
 *    Si aparece "Google no verificó esta app", entrá en "Configuración avanzada"
 *    y luego en "Ir a (nombre del proyecto)". El script es tuyo y no comparte nada.
 * 5. En el registro de ejecución aparecen tres enlaces. El de "responder" va en
 *    js/config.js del sitio, en encuesta.es (o encuesta.en si la hiciste en inglés).
 *
 * Para la versión en inglés, cambiá IDIOMA a "en" y ejecutá de nuevo.
 * El mismo formulario sirve para marzo y para noviembre, porque cada respuesta queda con fecha.
 */

var IDIOMA = "es"; // "es" o "en"
var CENTRO = "Colegio Rumbo";

var T = {
  es: {
    titulo: "Contanos (" + CENTRO + ")",
    descripcion: "Dos minutos para planificar el año con lo que nos digan. Es anónima, no pide nombre ni correo. " +
      "La hacemos en marzo y en noviembre para ver qué cambió.",
    gracias: "¡Gracias! Con esto planificamos el año. Si viniste desde Liceo en juego, tu figurita especial ya está en el álbum.",
    quien: "¿Quién responde?",
    roles: ["Estudiante", "Familia", "Docente o funcionaria/o"],
    acuerdo: ["Nada de acuerdo", "Muy de acuerdo"],
    desafios: ["Robots con propósito", "Emprendimiento digital", "Festival de lenguajes"],
    noSe: "Todavía no sé",
    cualquiera: "Cualquiera",
    hasta3: "Elegí hasta 3.",
    opcional: "Opcional.",
    est: {
      titulo: "Estudiantes",
      ayuda: "Respondé pensando en este año en el liceo. No hay respuestas buenas ni malas.",
      grado: "¿En qué grado estás?",
      grados: ["7.º", "8.º", "9.º", "1.º de EMS"],
      escala: [
        "En el liceo hay al menos un adulto con quien puedo hablar si algo me pasa.",
        "Tengo oportunidades reales de opinar y decidir cosas del liceo.",
        "Me siento parte de este liceo.",
        "Si falto, alguien lo nota y me pregunta."
      ],
      desafio: "¿Qué desafío del año te entusiasma más?",
      aprender: "¿Qué te gustaría aprender o hacer este año?",
      temas: ["Programar y armar robots", "Crear videojuegos", "Diseño, foto y video", "Música y sonido",
        "Teatro y expresión", "Manejar la plata y ahorrar", "Armar un emprendimiento", "Usar la IA con criterio",
        "Deportes y juegos"],
      ensenar: "¿Hay algo que sabés hacer y podrías enseñarle a otros?",
      contraturno: "¿Podrías quedarte a contraturno una tarde por semana?",
      contraturnoOps: ["Sí", "A veces", "No"],
      cambiar: "Si pudieras cambiar una cosa del liceo, ¿cuál sería?"
    },
    fam: {
      titulo: "Familias",
      ayuda: "Gracias por tomarte este rato. Tus respuestas nos ayudan a organizar talleres, encuentros y muestras.",
      escala: [
        "Recibo información del liceo que va más allá de las notas.",
        "Siento que el liceo valora mi opinión.",
        "Mi hija, hijo o adolescente a cargo se siente parte del liceo."
      ],
      canal: "¿Por dónde preferís recibir novedades?",
      canales: ["WhatsApp", "Correo electrónico", "Plataforma del liceo", "En persona"],
      horario: "¿En qué momento podrías venir a un taller o encuentro?",
      horarios: ["De mañana", "Al mediodía", "De tarde", "Después de las 19", "Sábado de mañana", "Por ahora no puedo"],
      saber: "¿Tenés un oficio, saber o hobby que te gustaría compartir con estudiantes?",
      saberAyuda: "Por ejemplo carpintería, cocina, contabilidad, música o programación. Opcional.",
      mentor: "¿Te gustaría acompañar a un equipo como mentora o mentor en el desafío de emprendimiento?",
      mentorAyuda: "Si decís que sí, avisanos por los canales de siempre para coordinar. Esta encuesta no guarda tu nombre.",
      mentorOps: ["Sí", "Tal vez, quiero saber más", "Por ahora no"],
      algo: "¿Algo más que quieras contarnos?"
    },
    doc: {
      titulo: "Docentes y funcionarios",
      ayuda: "Con esto armamos los equipos de cada desafío y la formación del año.",
      acompanar: "¿Qué desafío te gustaría acompañar?",
      formacion: "¿Qué formación te serviría?",
      formacionOps: ["Robótica con micro:bit o Arduino", "Programación por bloques",
        "Diseño Universal para el Aprendizaje (DUA)", "Educación financiera", "IA en el aula", "Evaluación de proyectos"],
      coordinar: "¿Cuándo podrías coordinar con otros docentes?",
      coordinarOps: ["Antes de clase", "Al mediodía", "Después de clase", "En la coordinación semanal", "En línea"],
      aporte: "¿Qué saber o hobby podrías aportar a un desafío?",
      escala: ["Siento que en este liceo puedo proponer y probar cosas nuevas."],
      algo: "¿Algo más?"
    },
    log: {
      responder: "Enlace para responder (va en js/config.js)",
      editar: "Enlace para editar el formulario",
      hoja: "Hoja con las respuestas"
    }
  },

  en: {
    titulo: "Tell us (" + CENTRO + ")",
    descripcion: "Two minutes to plan the year around what you tell us. It's anonymous, with no name or email. " +
      "We run it in March and November to see what changed.",
    gracias: "Thank you! This is how we plan the year. If you came from Liceo en juego, your special sticker is already in the album.",
    quien: "Who is answering?",
    roles: ["Student", "Family", "Teacher or staff"],
    acuerdo: ["Strongly disagree", "Strongly agree"],
    desafios: ["Robots with a purpose", "Digital venture", "Creative languages festival"],
    noSe: "Not sure yet",
    cualquiera: "Any of them",
    hasta3: "Pick up to 3.",
    opcional: "Optional.",
    est: {
      titulo: "Students",
      ayuda: "Answer thinking about this year at school. There are no right or wrong answers.",
      grado: "What grade are you in?",
      grados: ["7th", "8th", "9th", "10th"],
      escala: [
        "There is at least one adult at school I can talk to if something happens to me.",
        "I have real chances to give my opinion and decide things at school.",
        "I feel part of this school.",
        "If I'm absent, someone notices and asks about me."
      ],
      desafio: "Which challenge this year excites you most?",
      aprender: "What would you like to learn or do this year?",
      temas: ["Coding and building robots", "Making video games", "Design, photography and video", "Music and sound",
        "Theater and performance", "Managing and saving money", "Starting a venture", "Using AI wisely", "Sports and games"],
      ensenar: "Is there something you can do that you could teach others?",
      contraturno: "Could you stay for an afternoon session once a week?",
      contraturnoOps: ["Yes", "Sometimes", "No"],
      cambiar: "If you could change one thing about school, what would it be?"
    },
    fam: {
      titulo: "Families",
      ayuda: "Thank you for taking the time. Your answers help us organize workshops, meetings and showcases.",
      escala: [
        "I get information from the school that goes beyond grades.",
        "I feel the school values my opinion.",
        "My child feels part of the school."
      ],
      canal: "How would you prefer to get news?",
      canales: ["WhatsApp", "Email", "School platform", "In person"],
      horario: "When could you come to a workshop or meeting?",
      horarios: ["Morning", "Midday", "Afternoon", "After 7 pm", "Saturday morning", "I can't for now"],
      saber: "Do you have a trade, skill or hobby you'd like to share with students?",
      saberAyuda: "For example woodwork, cooking, accounting, music or coding. Optional.",
      mentor: "Would you like to mentor a team in the venture challenge?",
      mentorAyuda: "If you say yes, let us know through the usual channels so we can coordinate. This survey doesn't store your name.",
      mentorOps: ["Yes", "Maybe, I'd like to know more", "Not for now"],
      algo: "Anything else you'd like to tell us?"
    },
    doc: {
      titulo: "Teachers and staff",
      ayuda: "This helps us build the teams for each challenge and plan this year's training.",
      acompanar: "Which challenge would you like to support?",
      formacion: "Which training would help you?",
      formacionOps: ["Robotics with micro:bit or Arduino", "Block-based coding", "Universal Design for Learning (UDL)",
        "Financial education", "AI in the classroom", "Assessing projects"],
      coordinar: "When could you plan together with other teachers?",
      coordinarOps: ["Before class", "Midday", "After class", "In the weekly planning meeting", "Online"],
      aporte: "What skill or hobby could you bring to a challenge?",
      escala: ["I feel I can suggest and try out new things at this school."],
      algo: "Anything else?"
    },
    log: {
      responder: "Link to answer (goes in js/config.js)",
      editar: "Link to edit the form",
      hoja: "Responses spreadsheet"
    }
  }
};

function crearEncuesta() {
  var t = T[IDIOMA] || T.es;
  var form = FormApp.create(t.titulo);
  form.setDescription(t.descripcion);
  form.setConfirmationMessage(t.gracias);
  form.setProgressBar(true);
  form.setShowLinkToRespondAgain(false);
  form.setAllowResponseEdits(false);
  intentar(function () { form.setCollectEmail(false); });
  intentar(function () { form.setLimitOneResponsePerUser(false); });
  intentar(function () { form.setRequireLogin(false); }); // solo aplica a cuentas de Google Workspace

  // Página 1, la pregunta que reparte los caminos
  var quien = form.addMultipleChoiceItem().setTitle(t.quien).setRequired(true);

  // Estudiantes
  var pEst = form.addPageBreakItem().setTitle(t.est.titulo).setHelpText(t.est.ayuda);
  form.addListItem().setTitle(t.est.grado).setChoiceValues(t.est.grados).setRequired(true);
  t.est.escala.forEach(function (txt) { escala(form, txt, t.acuerdo); });
  form.addMultipleChoiceItem().setTitle(t.est.desafio).setChoiceValues(t.desafios.concat([t.noSe])).setRequired(true);
  hastaTres(form.addCheckboxItem().setTitle(t.est.aprender).setHelpText(t.hasta3)
    .setChoiceValues(t.est.temas).showOtherOption(true), t.hasta3);
  form.addTextItem().setTitle(t.est.ensenar).setHelpText(t.opcional);
  form.addMultipleChoiceItem().setTitle(t.est.contraturno).setChoiceValues(t.est.contraturnoOps).setRequired(true);
  form.addParagraphTextItem().setTitle(t.est.cambiar).setHelpText(t.opcional);

  // Familias (al terminar la página de estudiantes, el formulario se envía)
  var pFam = form.addPageBreakItem().setTitle(t.fam.titulo).setHelpText(t.fam.ayuda);
  pFam.setGoToPage(FormApp.PageNavigationType.SUBMIT);
  t.fam.escala.forEach(function (txt) { escala(form, txt, t.acuerdo); });
  form.addCheckboxItem().setTitle(t.fam.canal).setChoiceValues(t.fam.canales).showOtherOption(true).setRequired(true);
  form.addCheckboxItem().setTitle(t.fam.horario).setChoiceValues(t.fam.horarios).setRequired(true);
  form.addTextItem().setTitle(t.fam.saber).setHelpText(t.fam.saberAyuda);
  form.addMultipleChoiceItem().setTitle(t.fam.mentor).setHelpText(t.fam.mentorAyuda).setChoiceValues(t.fam.mentorOps).setRequired(true);
  form.addParagraphTextItem().setTitle(t.fam.algo).setHelpText(t.opcional);

  // Docentes (al terminar la página de familias, el formulario se envía)
  var pDoc = form.addPageBreakItem().setTitle(t.doc.titulo).setHelpText(t.doc.ayuda);
  pDoc.setGoToPage(FormApp.PageNavigationType.SUBMIT);
  form.addCheckboxItem().setTitle(t.doc.acompanar).setChoiceValues(t.desafios.concat([t.cualquiera])).setRequired(true);
  hastaTres(form.addCheckboxItem().setTitle(t.doc.formacion).setHelpText(t.hasta3)
    .setChoiceValues(t.doc.formacionOps).showOtherOption(true), t.hasta3);
  form.addCheckboxItem().setTitle(t.doc.coordinar).setChoiceValues(t.doc.coordinarOps).setRequired(true);
  form.addTextItem().setTitle(t.doc.aporte).setHelpText(t.opcional);
  t.doc.escala.forEach(function (txt) { escala(form, txt, t.acuerdo); });
  form.addParagraphTextItem().setTitle(t.doc.algo).setHelpText(t.opcional);

  // Cada respuesta de la primera pregunta lleva a su página
  quien.setChoices([
    quien.createChoice(t.roles[0], pEst),
    quien.createChoice(t.roles[1], pFam),
    quien.createChoice(t.roles[2], pDoc)
  ]);

  // Hoja de cálculo para las respuestas
  var hoja = SpreadsheetApp.create(t.titulo + " respuestas");
  form.setDestination(FormApp.DestinationType.SPREADSHEET, hoja.getId());

  // Desde 2025 Google puede dejar los formularios nuevos sin publicar
  intentar(function () { form.setPublished(true); });
  form.setAcceptingResponses(true);

  var url = form.getPublishedUrl();
  intentar(function () { url = form.shortenFormUrl(url); });
  Logger.log(t.log.responder + "  " + url);
  Logger.log(t.log.editar + "  " + form.getEditUrl());
  Logger.log(t.log.hoja + "  " + hoja.getUrl());
}

function escala(form, titulo, etiquetas) {
  return form.addScaleItem().setTitle(titulo).setBounds(1, 5).setLabels(etiquetas[0], etiquetas[1]).setRequired(true);
}

function hastaTres(item, ayuda) {
  intentar(function () {
    item.setValidation(FormApp.createCheckboxValidation().setHelpText(ayuda).requireSelectAtMost(3).build());
  });
  return item;
}

function intentar(fn) {
  try { fn(); } catch (e) { Logger.log("Aviso " + e.message); }
}
