# Liceo en juego

Sitio para estudiantes, familias y docentes de Colegio Rumbo. Tres desafíos entre grados, retos relámpago, un álbum de figuritas y un Modo show para el proyector. Funciona en español e inglés.

No usa base de datos. Los puntos y las figuritas quedan en el navegador de cada persona, y los datos para planificar el año llegan por una encuesta anónima de Google Forms.

## Lo que se cambia a mano

Todo está en `js/config.js`.

- `colegio` y `corto` son el nombre completo y el corto del centro (el corto aparece en frases como "Y en Rumbo").
- `encuesta.es` y `encuesta.en` son los enlaces de Google Forms. Mientras estén vacíos, el botón dice que la encuesta abre en marzo.
- `whatsapp` es el número del liceo para el botón "Quiero sumarme", con código de país y sin espacios (por ejemplo 59899123456). Si queda vacío, el botón lleva a la encuesta.

Los textos, preguntas, niveles y figuritas están en `js/data.js`. Cada texto tiene su versión `es` y `en`.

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

- `?demo` muestra el álbum completo, ideal para presentar.
- `?reset` borra el progreso en ese navegador y los puntos del Modo show.
- `?lang=en` abre el sitio en inglés.

En el Modo show, las teclas 1 a 4 suman un punto a cada casa, la barra espaciadora muestra la respuesta, la flecha derecha pasa de pregunta y la P abre el podio.

## Fuentes de las figuritas

Cada figurita enlaza a su fuente (Presidencia de Uruguay, Facultad de Ingeniería de la Udelar, Kids Web Japan, Ciudad de Helsinki, Tes, FIRST, JA Worldwide, iNaturalist, Montevideo Portal y Britannica).

Tipografías Bricolage Grotesque, Atkinson Hyperlegible y Caveat, con licencia SIL Open Font License.
