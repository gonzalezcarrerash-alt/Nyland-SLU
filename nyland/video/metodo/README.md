# Vídeo del método Nyland

Vídeo animado de 80 s («Así entra Nyland en una empresa»), hecho en HTML y renderizado a MP4.

- `video.html`: el vídeo. Ábrelo con `?t=30` para ver el segundo 30, o `?v=1` para la versión vertical.
- `guion-storyboard.md`: guion, tiempos y texto para publicar.
- Renderizar: `node render.js $(pwd)/video.html salida-16x9.mp4 1920 1080 0` y `node render.js $(pwd)/video.html salida-9x16.mp4 1080 1920 1` (necesita Playwright y ffmpeg).
- Para cambiar un texto o un tiempo, edita `video.html` (cada elemento lleva `data-a` con el segundo en que aparece) y vuelve a renderizar.

## Cortos de 10-15 s (Instagram y TikTok)

- `cortos.html?id=<corto>`: ocho cortos verticales (`miercoles`, `recepcion`, `todos`, `regla`, `presupuesto`, `mito`, `donde`, `crece`). Comparten `style.css` con el vídeo largo.
- Renderizar uno: `node render.js "$(pwd)/cortos.html?id=mito" corto-mito.mp4 1080 1920 0`.
- `cortos-textos.md`: el texto y los hashtags para publicar cada uno.
