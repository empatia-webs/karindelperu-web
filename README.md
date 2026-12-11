# karindelperu-web

Web de artista de **Karin del Perú** — proyecto de EmpatIA.
Versión de avance (no indexada). Sitio final: karindelperu.com

## Estructura
- `index.html` — una sola página, celular primero: portada (estilo editorial B/N), próximo show, biografía, fotos y dedicatorias. ES/EN.
- `css/sitio.css` — estilos (móvil por defecto, tablet desde 600 px, desktop desde 900 px)
- `js/sitio.js` — idioma, menú, ocultar el show cuando pasa la fecha, animaciones y envío del formulario
- `img/` — portada (`hero-karin*.webp`), `og.jpg` (vista previa al compartir) y `fotos/`
- `fonts/` — Cinzel, Great Vibes y Manrope (licencia OFL), servidas desde el repo
- `apps-script/dedicatorias.gs` — script que guarda los mensajes en la hoja de Google "Karin del Perú · Dedicatorias y contactos". Al publicarlo como aplicación web, su URL `/exec` va en `ENDPOINT` dentro de `js/sitio.js`.
