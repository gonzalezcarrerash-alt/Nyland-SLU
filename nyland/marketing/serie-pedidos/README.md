# Serie «Lo que no ves de tu pedido»

Serie de vídeos cortos con personajes 3D para TikTok, Reels, Shorts y LinkedIn. Cada capítulo abre con una pregunta que se ha hecho cualquier persona que compra por internet. Después enseña lo que pasa por dentro de la empresa y deja caer el método Nyland sin venderlo.

- **Doble objetivo:** alcance con un público amplio (curiosidad de consumidor) y captación de empresas de logística (quien trabaja en el sector se ve reflejado).
- **Página de apoyo:** `nyland/web/rediseno/serie.html` (borrador). Se enlaza desde la página de logística y desde el menú.
- **Regla:** la IA monta y una persona publica. No hay que inventar cifras, casos ni clientes.

## Estructura de cada capítulo (24 s)

| Tiempo | Bloque | Qué pasa |
|---|---|---|
| 0–2,5 s | **Gancho** | La pregunta en pantalla desde el primer fotograma, en grande y con la palabra clave en oro |
| 2,5–13,7 s | **Lo que no ves** | El pedido recorre la empresa y se ve dónde se atasca: papel, teléfono, copiar a mano |
| 13,9–17,4 s | **El giro** | «No se arregla con un robot. Se arregla preguntando a quien lo toca.» (el método, sin nombrarlo) |
| 17,5–20,9 s | **El después** | Tres líneas cortas de cómo queda |
| 20,9–24 s | **Bucle** | Título del próximo capítulo + «Síguenos» + «¿Tienes una empresa de logística?» |

Formato: 9:16 para TikTok, Reels y Shorts; 4:5 para el feed de LinkedIn e Instagram. Texto legible sin sonido, barra de progreso arriba y nada importante en los 400 px de abajo (ahí van los botones de TikTok).

## Capítulos

| # | Gancho | Lo que enseña | Estado |
|---|---|---|---|
| 01 | ¿Por qué tu pedido online llega tarde? | El camión va rápido; lo que frena es copiar a mano | **Hecho** (`cap-01-por-que-llega-tarde/`) |
| 02 | ¿Por qué nadie sabe dónde está tu pedido? | La llamada de «¿dónde está?» y el aviso que podría salir solo | Guion pendiente |
| 03 | ¿Por qué te llega incompleto? | Preparar en el almacén buscando papeles | Guion pendiente |
| 04 | ¿Qué pasa si cambias la dirección a última hora? | El cambio apuntado en un pósit que nunca llega al conductor | Guion pendiente |
| 05 | ¿Por qué en Navidad todo va más lento? | Temporada alta: el doble de pedidos con los mismos pasos de más | Guion pendiente |
| 06 | ¿Qué pasa cuando el jefe de tráfico se va de vacaciones? | Todo vive en la cabeza de una persona | Guion pendiente |

Ritmo propuesto: un capítulo por semana, el mismo día y a la misma hora. Cada capítulo anuncia el siguiente en su cierre.

## Textos para publicar el capítulo 01

### TikTok / Reels / Shorts (`cap-01-por-que-llega-tarde.mp4`)
```
¿Por qué tu pedido online llega tarde? Spoiler: no es el camión 🚚

Capítulo 1 de «Lo que no ves de tu pedido».
Sigue la serie para ver el capítulo 2: ¿por qué nadie sabe dónde está tu pedido?

#logistica #pedidos #compraonline #transporte #comofunciona
```

### LinkedIn (`cap-01-por-que-llega-tarde-4x5.mp4`, portada `portada.png`)
```
¿Por qué tu pedido online llega tarde?

Casi nunca es el camión. El camión va rápido.
Lo que frena un pedido pasa antes: alguien lo copia a mano, en el almacén se busca entre papeles y nadie sabe responder cuando el cliente pregunta «¿dónde está?».

Eso no se arregla comprando un robot. Se arregla preguntando a cada persona que toca el pedido y quitando los pasos que sobran.

Empezamos una serie: «Lo que no ves de tu pedido». Un capítulo cada semana.
Si trabajas en logística, cuéntame: ¿en qué punto se os atasca a vosotros?

#logistica #transporte #procesos #pymes
```
Primer comentario (publícalo tú justo después):
```
Si quieres ver dónde se atasca un pedido en tu empresa, lo seguimos de principio a fin contigo: https://nylandconsulting.es
```

## Cómo se fabrica un capítulo
1. Copia `cap-01-por-que-llega-tarde/` y cambia los textos de `video.html` (bloques `t0`–`t6` y el cierre `fin`).
2. Renderiza con Chromium sin pantalla (30 fps, 720 fotogramas) y monta con ffmpeg usando la música de Nyland.
3. Recorta el 4:5 con `crop=1080:1350:0:120` para que el gancho no quede pegado al borde.
4. Revisa los fotogramas clave antes de entregar.
