# nylandconsulting.es · rediseño (versión 3 · Código Nyland)

Web completa en un solo `index.html` (CSS y JS dentro) + `assets/`.

**Idea:** un mapa de procesos que se desenreda al pulsar «Aplica el método». Entrada oscura
(bosque de Nyland, oro y menta), marfil en el centro y cierre oscuro con «Aplica el método».

Secciones interactivas: mapa de procesos por sector · persona → equipo → empresa ·
sectores (construcción, estética, odontología, inmobiliaria, otros) con voces y soluciones ·
efecto miércoles · ticket de tiempo (calculadora) · método Escucha · Transforma · Crece
(Mapa de fricciones, Ficha de puesto, Revisión mensual) · pacto firmado ·
preguntas · formulario.

**Código Nyland (v3):** fondo verde #1C3A2E, oro #D6B26C solo para la acción principal o
una decisión humana, menta #96E1BE para lo resuelto, marfil #F2F5F0 para leer. Solo
Newsreader + Geist. Sin degradados de color, sin cristal, sin rejillas de tres tarjetas con
icono. Motivo: línea Trabajador → Equipo → Empresa sobre cuadrícula de plano. Cada cifra
lleva fuente o se marca como ejemplo, y cada propuesta dice quién decide.

**Oferta:** llamada de 15 minutos sin coste; el siguiente paso es el Mapa de fricciones,
diagnóstico de pago con precio cerrado antes de empezar (no se muestra precio en la web).

**Formulario:** no guarda datos en la web; abre WhatsApp (+34 637 207 116) con el mensaje
redactado. Alternativa por email a contacto@nylandconsulting.es.

**Al publicar:** subir el contenido de esta carpeta a la raíz del dominio. Mantener en el
servidor `privacidad.html`, `aviso-legal.html` y `assets/og-nyland.jpg`.

Fuentes (alojadas en `assets/fuentes`, licencia OFL): Brygada 1918, Schibsted Grotesk y Fragment Mono.

**Hilo 3D (v6):** `assets/js/nyland-3d.js` dibuja con Three.js (licencia MIT) las tres líneas
Trabajador · Equipo · Empresa en un lienzo fijo detrás del contenido. Cambian de forma en cada
sección oscura: enredo → orden en la portada, aro de oro del filtro humano, raíles en sectores,
estaciones del método y convergencia en el pie. Las secciones claras las tapan. Si el navegador
no tiene WebGL, se queda el mapa SVG de antes. Fuente: `src/nyland-3d.src.js`; para regenerar:
`npx esbuild src/nyland-3d.src.js --bundle --minify --format=iife --outfile=assets/js/nyland-3d.js`
(con `three` instalado).

**v7:** fuentes propias (fuera de las típicas de las webs hechas con IA), estructura editorial
con filetes en vez de tarjetas y pastillas, método contado con documentos de trabajo (cuaderno de
entrevista, Ficha de puesto, Revisión mensual) y el globo del sello en 3D con siete anillos en la
portada y el pie: cada punto es una persona; con «Aplica el método» se ordenan en el mundo.
