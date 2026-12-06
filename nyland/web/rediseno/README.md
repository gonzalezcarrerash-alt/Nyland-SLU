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

## Antes de publicar

1. **Formulario:** en el `<script>`, rellena `ENDPOINT` con el destino real
   que usa hoy la web. Si se deja vacío, el envío abre WhatsApp con el
   mensaje ya escrito al +34 637 207 116.
2. Comprueba que `/guia-5-preguntas.pdf`, `/privacidad.html` y
   `/aviso-legal.html` existen en el hosting (la página enlaza a ellos).
3. Sube el contenido de esta carpeta a la raíz del sitio (guarda antes una
   copia de la web actual desde hPanel → Copias de seguridad).
