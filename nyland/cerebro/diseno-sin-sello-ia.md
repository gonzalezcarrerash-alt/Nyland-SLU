# Diseño Nyland sin sello de IA

*Método de Nyland para que cualquier web, página, carrusel, banner o vídeo que montemos con IA parezca hecho a mano por alguien con criterio, y no salido de una plantilla. Se aplica a Nyland y a cada cliente. Va junto a `tipografia/README.md` (letras) y `metodos-nyland.md` (mensajes).*

**Idea central:** la IA tiende a lo de siempre: tres tarjetas iguales, degradados morados, frases huecas, animaciones en todo y cifras inventadas. El buen diseño es lo contrario: **una idea clara, contenido real, pocas cosas bien hechas**.

---

## 0. Antes de diseñar: cinco preguntas
1. **¿Qué tiene que hacer quien entra?** (pedir un diagnóstico, entender el método, llamar). Todo se ordena alrededor de esa acción.
2. **¿Qué material real tenemos?** Fotos propias, capturas del producto, vídeos, textos del cliente. Lo que no tenemos **no existe**: no se inventa.
3. **¿Qué tipo de página es?**
   - **Convencer** (portada, landing, servicio): aquí sí cabe la voz de la marca, con titulares grandes y un momento memorable.
   - **Usar** (panel, formulario, herramienta): precisión y calma. Nada de efectos.
   - **Leer** (artículo, guía, aviso legal): buena lectura y nada más.
4. **¿Cuál es la firma?** Una sola cosa memorable, mostrada en su mejor versión. En la web de Nyland son el reloj de las 13:47 y el selector de días; en logística, la ruta de un pedido.
5. **Prueba del espejo:** si esta página pudiera llevar el logo de otra consultora sin cambiar nada, todavía no es nuestra.

## 1. Lo que delata a la IA (no se hace)

**Estructura**
- La plantilla de siempre: portada, tres ventajas en tarjetas iguales (icono, título y texto), llamada a la acción y pie. Cada sección debe tener su propia forma.
- Tarjetas dentro de tarjetas. Nunca.
- Todas las secciones separadas igual. Hay que alternar: aire, una línea fina, un cambio de fondo.
- Bloques de «gran cifra + etiqueta pequeña» sin una cifra real detrás.
- Modales para cosas que no lo necesitan.

**Superficie**
- Degradados morado-azul, morado-rosa o cian sobre negro. En Nyland: **verde, oro, menta y marfil**, sin violetas.
- Texto con degradado. El énfasis se da con peso o tamaño.
- Brillos, auras, manchas desenfocadas flotando y cristal esmerilado de adorno.
- Barra de color en un solo lado de una caja redondeada.
- Sombras duras desplazadas, o sombras de color sin desplazamiento (halos).
- Negro #000 y blanco #fff puros. Usamos el verde casi negro (#121915) y el marfil (#F4F3EF).
- Emojis como iconos, o mezclar dos familias de iconos.
- Dibujos hechos con código que imitan una foto o un producto, ventanas de navegador falsas o maquetas de un producto que existe. Si existe, se captura el real.
- Cuadros de color vacíos en lugar de una imagen.

**Texto**
- Palabras huecas: «potencia», «impulsa», «revoluciona», «transforma tu negocio», «sin fisuras», «de vanguardia», «solución integral», «lleva tu empresa al siguiente nivel», «descubre», «en el mundo actual».
- La fórmula «No es X. Es Y.» repetida, los tríos de adjetivos y «Tanto si eres X como si eres Y».
- Botones genéricos junto al principal: «Saber más», «Empezar», «Descubre más».
- Raya larga (—) para unir frases. Mejor coma, dos puntos o punto.
- Tiras de datos con puntos medios («Rápido · Fácil · Seguro») y flechas «→» en todos los enlaces.
- **Inventar**: cifras, testimonios, logos de clientes, número de casos, premios. Si falta un dato, se deja un hueco visible («Precio a consultar») o se quita la sección.

**Movimiento**
- Que cada sección aparezca con un fundido al bajar. Como mucho, entradas suaves y cortas, y el contenido **visible aunque falle el JavaScript**.
- Paralaje, cursores personalizados, carruseles que pasan solos, marquesinas de logos, rebotes, tarjetas que se inclinan o brillan, botones «magnéticos».
- Animar `width`, `height`, `top`, `left` o márgenes, o usar `transition: all`.
- Bucles infinitos sin necesidad: un parpadeo se para tras unos pocos latidos.

**Formularios**
- Mensaje de «¡Enviado!» sin que se haya enviado nada. El éxito solo se muestra cuando el servidor responde bien; si no está conectado, se dice.

## 2. Tipografía
- Pareja de Nyland: **Unbounded** (titulares, 200 frente a 800) + **Michroma** (rótulos cortos) + **Jost** (párrafos de la web). **Tres familias como máximo** y **tres pesos como máximo** por página, elegidos en los extremos.
- Titulares: interletraje entre −0,02 y −0,04 em; interlineado de 1,0 a 1,15; con `text-wrap: balance`.
- Largo del titular: 20 caracteres o menos a tamaño máximo; de 21 a 50, a tamaño de titular; de 51 a 90, más pequeño o partido en dos líneas; más de 90, se reescribe.
- Párrafos: 16 px como mínimo (18 en la web de Nyland); interlineado de 1,5 a 1,65; ancho de línea de 45 a 75 caracteres (lo ideal, 65); `text-wrap: pretty`; nunca justificado ni todo en mayúsculas.
- Texto claro sobre fondo oscuro (nuestro caso): un poco más de interlineado y de interletraje, y un peso más si hace falta.
- Comillas tipográficas («»), puntos suspensivos de verdad (…) y espacio fino o de no separación entre la cifra y su unidad («15 min»).
- Cifras que se comparan, con `font-variant-numeric: tabular-nums`.
- **Excepción de marca, el kicker en Michroma:** es nuestra firma, pero se usa con medida. Va en la portada y en una o dos secciones que cambian de tema, y solo si nombra algo real («Sector · Logística»). Si al borrarlo no se pierde nada, sobra. Nunca va en tamaño de párrafo.
- Numeración 01/02/03 solo si el orden significa algo (los tres pasos del método, las cinco paradas de un pedido). Nunca de adorno.

## 3. Color
- La interfaz es **neutra en un 90–95 %**: verdes muy oscuros (#121915, #1c2722, #2b3b33), marfil para el texto y grises verdosos (#A4ADA8, #6F7B75), nunca grises puros.
- **Un acento:** el oro #D6B26C. Va en la palabra que golpea, en el foco del teclado y en los detalles; no pasa del 5 % de la pantalla. La menta #96C9AE es secundaria (rótulos).
- Contraste: el texto normal a 4,5:1 como mínimo (mejor 7:1); el texto grande, los iconos y los bordes de campos, a 3:1. Sobre un fondo de color, el texto secundario se tiñe de ese color, nunca va en gris.
- Una sola sombra suave como mucho, y nunca borde y sombra a la vez.

## 4. Espacio y composición
- **Escala de espacios fija:** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px. Nada de valores sueltos.
- Grupos apretados y separaciones generosas. Encima de un titular va el doble de espacio que debajo.
- Entre secciones, 96–144 px en ordenador, y no siempre igual.
- Orden de recursos para separar: primero aire, después una línea fina de 1 px, luego un cambio de fondo y, por último, una tarjeta.
- Elegir un eje: alineado a la izquierda o a la derecha. Centrarlo todo es la opción por defecto, no una decisión.
- **Prueba de entornar los ojos:** con la página borrosa se tiene que distinguir lo principal, lo secundario y los grupos.
- **Presupuesto de texto:** portada con un titular (7 palabras o menos, como norma), una frase (12 palabras o menos) y una o dos acciones. Unas 80 palabras por pantalla y unas 450 visibles en toda una landing.
- Portada con `svh`/`dvh`, nunca `vh`. `overflow-x: clip`, nunca `hidden` ni `100vw`.
- Contenedor con un ancho máximo y centrado; en pantallas grandes crecen los márgenes, no el texto.

## 5. Movimiento
- Sirve para explicar un estado, una relación o una jerarquía. **Un momento de autor por página** y nada más.
- Duraciones:
  - 100–150 ms: respuesta inmediata (pulsar).
  - 150–300 ms: cambio de estado (pasar el ratón, un menú).
  - 300–500 ms: paneles y transiciones.
  - 500–800 ms: la entrada de la portada.
- Curvas: llegada con `cubic-bezier(.16,1,.3,1)`. La salida es más rápida que la entrada (del 60 al 75 % del tiempo). Sin rebote ni curvas elásticas.
- Solo se animan `transform` y `opacity`; `blur`, `clip-path` y `mask` solo si van fluidos.
- Pasar el ratón: una sola señal por elemento, sin mover a los vecinos. Las tarjetas suben 2 px y las fotos amplían un 2–3 % dentro de su marco.
- Foco del teclado: aro de 2 px en oro, separado 2–3 px y **sin transición**.
- Cada animación tiene versión con `prefers-reduced-motion`: se quita el desplazamiento y se mantienen los cambios de color y de estado.
- Vídeos y bucles: silenciados, cargados solo cuando se ven, en pausa fuera de pantalla y con opción de parar si duran mucho.

## 6. Textos (cómo escribimos en una web)
- Se escribe como lo diría el dueño, con las palabras del cliente: «jefe de tráfico», «albarán», «recepción», no «stakeholders».
- **Prueba del intercambio:** si el titular sirve para la competencia, se reescribe con un sustantivo que solo tenemos nosotros. «Software que trabaja para ti» vale para cualquiera; «Tu camión llega a tiempo. Tu factura, no.» solo sirve para nosotros.
- Tres preguntas por frase: ¿se puede imaginar?, ¿se podría demostrar que es falsa?, ¿solo la podría decir esta empresa?
- Titulares de sección: qué va a ver o conseguir el lector, nunca «Servicios», «Nosotros» o «Por qué elegirnos».
- Botones con el verbo de la acción: «Pedir mi diagnóstico», «Ver la ruta de un pedido».
- Errores que digan qué ha pasado y cómo arreglarlo, sin «¡Ups!» ni exclamaciones. Mensajes vacíos que digan qué falta y den una acción.
- Etiquetas siempre visibles en los formularios: el texto de ejemplo no es una etiqueta.

## 7. Imágenes
- Lo real primero: fotos del cliente, capturas de su producto, nuestros renders 3D. Las imágenes generadas con IA se marcan y se revisan.
- Las imágenes ocupan como mucho un tercio de la página por debajo de la portada, y nunca hay dos secciones seguidas apoyadas en fotos.
- Siempre con `width`, `height` y `alt` (que describa el contenido, o vacío si es decoración), en WebP, con `srcset` y carga diferida, salvo la de la portada.
- Nada de fotos de bancos de imágenes presentadas como propias.

## 8. Adaptación al móvil
- Se piensa de nuevo para el móvil, no se encoge: una columna, botones de 44 px como mínimo (48 en táctil) y texto de 16 px como mínimo.
- Menú desplegable a pantalla completa con filas grandes, sin depender del paso del ratón.
- Tablas que pasan a bloques con etiqueta.
- Probar a 320, 390, 768, 1024, 1440 y 1920 px. Sin desplazamiento horizontal.

## 9. Lista de control antes de entregar (en una sola pasada)
- [ ] Una acción principal clara; se encuentra todo lo pedido en segundos.
- [ ] Ningún dato inventado; los huecos están señalados.
- [ ] Ninguna palabra hueca, ninguna raya larga, ningún «Saber más».
- [ ] Contraste de 4,5:1 en el texto y de 3:1 en el texto grande, los iconos y el foco.
- [ ] Foco visible en todo lo que se puede pulsar; estados de pasar el ratón, pulsar, desactivado, cargando y error.
- [ ] Contenido visible sin JavaScript; versión con movimiento reducido.
- [ ] Ni `transition: all` ni animaciones de `width`/`height`/`top`/`left`.
- [ ] Sin desplazamiento horizontal de 320 a 1920 px; los botones no parten la línea.
- [ ] Selección de texto, cursor de escritura y barra de desplazamiento con los colores de la marca.
- [ ] `lang`, título y descripción propios; los niveles de los encabezados no se saltan.
- [ ] El formulario solo dice «recibido» si de verdad se ha recibido.
- [ ] Prueba del espejo y prueba de entornar los ojos superadas.
- [ ] Revisado en capturas reales de ordenador y de móvil.
- [ ] Una persona lo revisa antes de publicar.

## 10. También fuera de la web
Las mismas reglas valen para carruseles, banners, anuncios y vídeos: una idea por pieza, un acento de color, dos pesos de letra, nada inventado, movimiento con sentido y la prueba del intercambio en cada titular.

## 11. Órdenes rápidas
Se aplican a una parte concreta de una web o pieza, nunca a todo a la vez.

| Orden | Para qué | Qué hace | Qué no hace |
|---|---|---|---|
| **revisar** | Saber qué falla antes de tocar nada | Lista de problemas de más grave a menos (bloqueante, importante, detalle), con dónde, por qué y cómo arreglarlo. Nota del 1 al 5 en idea clara, jerarquía, ejecución, personalidad, contención y textos | No cambia nada |
| **más atrevido** | Una parte sosa o demasiado de plantilla | Titular más grande, más contraste de pesos (200 frente a 800), composición menos centrada, imagen mayor, un momento memorable propio | No añade degradados, brillos, animaciones de adorno ni datos |
| **más tranquilo** | Una parte que grita o está recargada | Menos tamaños, menos oro, menos elementos, más aire; se quita antes de añadir | No cambia el mensaje ni la estructura |
| **repaso final** | Justo antes de publicar | Pasa la lista de la sección 9 entera y arregla los detalles: contraste, foco, estados, cortes de línea, espacios, palabras huecas, imágenes y movimiento reducido | No cambia el diseño |

Todas terminan con capturas de antes y después en ordenador y móvil. Si una nota de **revisar** baja de 3, se arregla antes de seguir.
