# Rediseño de nylandconsulting.es (propuesta V1)

Propuesta para revisar antes de sustituir la web publicada. Una sola página
estática (`index.html` + `assets/`), sin dependencias más allá de Google Fonts.

## Qué cambia respecto a la web actual

- **De 21 secciones a 11.** Se quitan las piezas que repetían mensaje
  (calculadora, tarjetas volteables, antes/después, "destaca en tu sector",
  tabla "cualquiera puede…") para que la marca respire.
- **Una sola columna vertebral de marca:** el sello. Los tres verbos
  Escucha · Transforma · Crece estructuran el método, el globo del sello se
  dibuja en oro en la portada y el sello cierra la página.
- **Un lema por pieza:** "Forja tu identidad empresarial" firma la portada y
  el pie; "Sigue siendo tú" acompaña solo al Cambio Nyland.
- **Sectores actualizados:** clínicas dentales y estéticas (fuera fachadas).
- **Conceptos propios a la vista:** el efecto miércoles (con la guía de
  5 preguntas), "la IA propone y una persona decide" y el pacto de
  transparencia.
- **Paleta y tipografía Nyland:** verde #1C3A2E, oro #D6B26C, menta #96E1BE,
  marfil #F2F5F0; Cormorant Garamond + Inter. Mascota solo en 3 sitios.
- Sin cifras, testimonios ni clientes inventados; el panel móvil lleva la
  etiqueta "Datos de ejemplo".

## Conectado a lo que ya funciona en la web actual

Revisado contra el código de producción (rama `claude/project-thread-phu453`, `nyland/web/`):

- **Formulario de diagnóstico** → `POST /api/enviar.php` con `tipo=diagnostico`
  (email a contacto@nylandconsulting.es). Mismos campos y trampa antispam.
- **Guía 5 preguntas** → formulario de email con `tipo=guia` (lista de Brevo con
  doble confirmación), igual que ahora.
- **Cookies y medición** → carga `assets/cookies.js` (aviso, Analytics y píxel de
  Meta solo si se aceptan; `nylandLead` al enviar). Enlace «Cookies» en el pie.
- **Seguridad** → sin scripts en línea ni Google Fonts: funciona con la política
  de seguridad (CSP) del `.htaccess` actual. Fuentes alojadas en `assets/fonts/`.
- Se mantienen la verificación de dominio de Facebook y la imagen `og-nyland.jpg`.

Probado con un servidor local que aplica la misma CSP: sin errores, el aviso de
cookies aparece y los dos formularios envían los campos que espera `enviar.php`.

## Cómo publicar (cuando se apruebe)

Solo cambia la portada; todo lo demás (`api/`, `privacidad.html`,
`aviso-legal.html`, `guia-5-preguntas.pdf`, `demo/`, `.htaccess`) se queda como está.

1. Copia de seguridad de `public_html` desde hPanel → Copias de seguridad.
2. Sube a `public_html`: `index.html`, `assets/rediseno.js`, `assets/fuentes.css`
   y la carpeta `assets/fonts/` (las fuentes nuevas conviven con las actuales).
3. No sustituyas `assets/cookies.js`, `og-nyland.jpg`, el logo ni la mascota: son
   los mismos que ya hay en el servidor.
4. Abre la web, envía una solicitud de prueba y comprueba que llega a contacto@.
