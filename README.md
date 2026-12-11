# Liceo en juego

Sitio para estudiantes, familias y docentes de Colegio Rumbo. Tres desafíos entre grados, retos relámpago en dos niveles, un álbum de figuritas y un Modo show para el proyector. Funciona en español e inglés.

No usa base de datos. Los puntos y las figuritas quedan en el navegador de cada persona, y los datos para planificar el año llegan por una encuesta anónima de Google Forms.

## Lo que se cambia a mano

Todo está en `js/config.js`.

- `colegio` y `corto` son el nombre completo y el corto del centro (el corto aparece en frases como "Y en Rumbo").
- `encuesta.es` y `encuesta.en` son los enlaces de Google Forms. Mientras estén vacíos, el botón dice que la encuesta abre en marzo.
- `whatsapp` es el número del liceo para el botón "Quiero sumarme", con código de país y sin espacios (por ejemplo 59899123456). Si queda vacío, el botón lleva a la encuesta.

Los textos, preguntas, niveles y figuritas están en `js/data.js`. Cada texto tiene su versión `es` y `en`.

## Nivel experto

En la sección de retos hay un selector entre Clásico y Experto. El nivel clásico no cambió, y el experto se suma con su propio contenido, pensado para adolescentes de 12 a 16 años que quieren algo más difícil. Toma ideas de cómo aprenden en Finlandia, Alemania y Japón.

- **Acertijos del día.** Carpinchos, Mate y termo y De un trazo. Hay uno nuevo de cada juego por día, el mismo para todo el liceo, con reloj y racha de días seguidos. El N.º 1 es el del 11 de diciembre de 2026 y hay 365 de cada uno. Los de días anteriores se pueden jugar, pero no suman a la racha.
- **Retos expertos.** Carpi programador, con una función F que se arma una vez y se repite, en 6 niveles. Plata en serio y Detective digital, con 10 preguntas cada uno. Acertar suma 3, 4 o 5 puntos según la dificultad, errar resta 1 y se puede pasar, como en el Känguru de matemática.
- **Colección dorada.** Doce figuritas sobre Finlandia, Alemania y Japón, cada una con su fuente. Cada acertijo y cada reto experto da un sobre dorado de 2 figuritas la primera vez que se termina.
- **Modo show.** Arriba hay un selector entre preguntas clásicas y expertas.

El contenido experto está en `js/experto-data.js` y los acertijos en `js/acertijos.js`. Los estilos nuevos van aparte, en `css/experto.css`.

### Más acertijos

Los 365 alcanzan hasta el 10 de diciembre de 2027. Después vuelven a empezar desde el N.º 1. Para sumar otro año, en la carpeta `herramientas` (no se publica en Vercel):

1. Generar con una semilla nueva, por ejemplo `python3 carpinchos.py 365 2027 > out_carpinchos.json`, y lo mismo con `mate.py` y `trazo.py`.
2. Ejecutar `python3 encode.py`, que arma `acertijos.js`.
3. Verificar con `node verify.js acertijos.js`. Cuenta las soluciones de cada tablero y avisa si alguno no tiene una sola.
4. Agregar las listas nuevas al final de las que ya están en `js/acertijos.js`, sin cambiar las anteriores, así los números de días pasados siguen iguales.

`carpix.js` calcula la menor cantidad de bloques de cada nivel de Carpi programador, que es lo que da las tres estrellas.

## Crear la encuesta

1. Entrar a [script.google.com](https://script.google.com) con la cuenta del liceo y crear un proyecto nuevo.
2. Pegar el contenido de `encuesta/crear-encuesta.gs`, guardar y ejecutar `crearEncuesta`.
3. Aceptar los permisos. En el registro aparecen el enlace para responder, el de edición y la hoja de respuestas.
4. Pegar el enlace para responder en `js/config.js`.

Para la versión en inglés, cambiar `IDIOMA` a `"en"` en el script y ejecutarlo otra vez.

## Publicar en Vercel

1. En Vercel, "Add New Project" e importar este repositorio.
2. Framework "Other", sin comando de build y con la carpeta raíz como salida.
3. Cada cambio que se suba al repositorio se publica solo.

Si la dirección final no es `liceo-en-juego.vercel.app`, conviene actualizar `og:image` en `index.html` para que la vista previa de WhatsApp muestre la imagen.

## Atajos útiles

- `?demo` muestra el álbum completo, con la colección dorada incluida, ideal para presentar.
- `?nivel=experto` abre el sitio en el nivel experto, y `?nivel=clasico` lo vuelve al clásico.
- `?reset` borra el progreso en ese navegador y los puntos del Modo show.
- `?lang=en` abre el sitio en inglés.

En el Modo show, las teclas 1 a 4 suman un punto a cada casa, la barra espaciadora muestra la respuesta, la flecha derecha pasa de pregunta y la P abre el podio.

## Fuentes de las figuritas

Cada figurita enlaza a su fuente (Presidencia de Uruguay, Facultad de Ingeniería de la Udelar, Kids Web Japan, Ciudad de Helsinki, Tes, FIRST, JA Worldwide, iNaturalist, Montevideo Portal y Britannica).

Las doradas también (Tampere University, VOA, Sitra, University of Turku, BWINF, Ministerio de Educación de Renania del Norte-Westfalia, Sparkasse, Humboldt-Universität zu Berlin, Adlershof, International Trade Administration, The Japan Times, IAFOR, RIETI, Bloomberg y Wikipedia).

Tipografías Bricolage Grotesque, Atkinson Hyperlegible y Caveat, con licencia SIL Open Font License.
