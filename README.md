# karindelperu-web

Web de artista de **Karin del Perú** — proyecto de EmpatIA.
En vivo en https://karindelperu.com (publicada el 23 dic 2026, aprobada por Karin).

## Estructura
- `index.html` — una sola página, celular primero: portada táctil animada (escenario, luces y KARIN en 3D) y debajo, en estilo editorial B/N: próximo show, biografía, fotos y dedicatorias. ES/EN.
- `css/estilo.css` + `js/portada.js` — portada (secuencia, movimiento) e idioma ES/EN de toda la página
- `css/sitio.css` — secciones de abajo, todo dentro de `.kp` (móvil por defecto, 600 y 900 px)
- `js/sitio.js` — ocultar el show cuando pasa la fecha, animaciones y envío del formulario
- `img/` — portada (Karin recortada, escenario, luces), `og.jpg` (vista previa al compartir) y `fotos/`
- `fonts/` — Cinzel, Great Vibes y Manrope (licencia OFL), servidas desde el repo
- `apps-script/dedicatorias.gs` — script que guarda los mensajes en la hoja de Google "Karin del Perú · Dedicatorias y contactos". Al publicarlo como aplicación web, su URL `/exec` va en `ENDPOINT` dentro de `js/sitio.js`.
