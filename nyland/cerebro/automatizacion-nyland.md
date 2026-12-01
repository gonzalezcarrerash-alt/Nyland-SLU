# Automatización e IA aplicada · Conocimiento de Nyland

*Rama de conocimiento sobre presencia digital, correos inteligentes, APIs y agentes. Se aplica a dos frentes: **Nyland** (nuestra captación y operación) y **los clientes** (lo que les instalamos en la fase Transforma). Complementa a `metodos-nyland.md`.*

---

## 0. Ideología: cómo trabajamos con IA

1. **La IA monta, la persona publica.** Todo lo nuevo se crea en borrador (anuncios, flujos, correos, campañas). Nada sale ni gasta hasta que una persona lo revisa y lo activa. Lo que ya existe no se toca sin permiso: los cambios ahí se aplican al momento.
2. **Borrador, nunca envío automático** cuando el texto lo escribe la IA. Solo se automatiza el envío de textos fijos (acuses de recibo).
3. **No se inventa nada:** ni cifras, ni opiniones, ni historiales, ni datos que no estén en la fuente. Si falta, se dice «no lo encuentro». Se prueba a propósito que no inventa.
4. **Se prueba el caso límite, no el bonito:** el urgente que no lo es, el contacto sin historial, el dato vacío, el error de la API.
5. **La descripción es la instrucción.** Un asistente no ve el lienzo: lee el nombre y la descripción de cada flujo o herramienta (para qué sirve, qué datos necesita y cómo se llaman, qué devuelve).
6. **Las llaves van en credenciales**, nunca escritas en el flujo, en el código ni en el chat.
7. **Flujo o agente:** si los pasos son siempre los mismos → flujo. Si cada pregunta es distinta y hay que decidir qué consultar → agente con herramientas.
8. **Revisa siempre lo que monta la IA.** Puede equivocarse en un detalle; lo que se publica es responsabilidad nuestra.
9. **Legalidad:** en España la LSSI no permite correos comerciales no solicitados → prospección por LinkedIn, teléfono o en persona. Datos de salud: RGPD, solo quien debe.
10. **Una web ya no es solo una web:** es lo que Google, Instagram y ChatGPT saben de un negocio.

---

## 1. Presencia digital: de la web a Google, Meta y ChatGPT

**Encargo de web «como a una agencia» (6 bloques):** 1) el negocio (qué es, oferta, precios, horario), 2) las fotos reales en un zip («no inventes otras»), 3) el diseño (colores en código, tipografías, estilo), 4) las secciones en orden con el titular de portada, 5) lo que necesitan Google y ChatGPT (título, descripción, datos del negocio), 6) las reglas (ni opiniones ni cifras inventadas). Claude revisa su trabajo con capturas en ordenador y móvil.

**Una landing que convierte:** una promesa concreta en la portada; datos, no adjetivos; una oferta sin riesgo (clase/diagnóstico gratis); un botón siempre a mano (fijo en móvil). Sin varios objetivos a la vez, sin opiniones inventadas, sin relleno.

**Lo que no se ve:** título y descripción · datos del negocio en schema.org (LocalBusiness/ProfessionalService: qué es, dónde, horario, precios) · preguntas frecuentes en schema.org (FAQPage) · robots.txt · sitemap.xml.

**Google (Search Console):** propiedad por prefijo de URL → verificar con etiqueta HTML → enviar sitemap.xml → inspección de URL → solicitar indexación (pedirla varias veces no acelera). Informe de Rendimiento = con qué búsquedas aparece; Páginas = si está indexada.

**Meta Ads con conector oficial:** conector personalizado en Claude → nombre «Meta Ads», URL `https://mcp.facebook.com/ads` (hay que ser administrador de la cuenta publicitaria). Proceso: 1) Biblioteca de anuncios → qué hace la competencia (oferta, gancho, destino) y 3 ideas para diferenciarse, 2) 3 textos, 3) campaña → conjunto → anuncio **en borrador**, 4) vista previa en Instagram y Facebook, 5) la persona publica. Marcar las imágenes hechas con IA.

**ChatGPT Business (beta desde nov. 2026):** `chatgpt.com/business-hub` → Añadir → buscar o crear el negocio → demostrar que es tuyo (código al correo/teléfono o registro DNS) → verificar identidad (documento) → editar ficha, catálogo, agente y estadísticas.

**Dos formas de que Claude trabaje:** el **conector** (habla con la herramienta: rápido y exacto, solo lo que permite) y **Claude in Chrome** (usa tu navegador con tus sesiones: llega donde no hay conector; leer antes de dejarle pulsar algo irreversible).

---

## 2. Correos inteligentes: clasificar y redactar

| Flujo | Cómo | Para Nyland | Para clínicas |
|---|---|---|---|
| **Bandeja que se etiqueta sola** | Disparador de Gmail → clasificador de texto (temperatura 0,2) → etiqueta por categoría (oportunidad, cliente, proveedor, otros) | contacto@ | recepción de la clínica |
| **Borrador con tu voz** | Rama «oportunidad» → cadena LLM (temperatura 0,7) → borrador en Gmail, nunca envío | respuestas a leads en minutos | respuestas a pacientes |
| **Informe semanal de ventas** | Programado → hoja → filtro → agregado → resumen IA → correo | resumen del embudo cada lunes | informe de dirección |
| **Análisis de tono/sentimiento** | Correo → análisis de sentimiento → aviso por Telegram si es negativo | clientes descontentos | quejas de pacientes |

**El prompt del borrador que funciona:** quién eres y a qué te dedicas + el correo recibido + reglas: máximo 120 palabras; menciona algo concreto de lo que te han contado; propone un siguiente paso claro; no des precio cerrado (horquilla o «depende»); firma con tu nombre. Para «tu voz»: ejemplos reales de correos tuyos (son para el tono, no para el idioma).
**Temperatura por nodo:** clasificar = baja (0,2, consistente); redactar = media (0,7, que no suene a plantilla).
**Mejoras avanzadas:** aviso solo de lo urgente de verdad (definido con ejemplos del negocio: pérdida de dinero, servicio caído, plazo que vence; lo que importa es el cuerpo, no la palabra «URGENTE» en el asunto; si suena más de 2-3 veces al día, la definición es demasiado amplia) · borrador que recuerda al contacto (buscar por email en la hoja/CRM antes de redactar; prohibido inventar historial) · responder en el idioma del correo (decidir qué hacer con idiomas que no puedes revisar).

---

## 3. Cuando no hay nodo: APIs, Claude y agentes

**Una API = una ventanilla para programas.** Las 4 piezas de una llamada: 📍 dirección (endpoint), 🔤 método (GET pide, POST envía), 📦 datos (parámetros o cuerpo), 🔑 llave (si la pide) → respuesta en JSON. En la documentación: Endpoint/Base URL, Parameters/Query/Body, Authentication/API key, ejemplo cURL (n8n lo importa con «Import cURL»).
**Buenas prácticas:** llave en credencial (Header Auth o Query Auth según la API) · Batching (1 por lote, 1 s de pausa) para no saturar · salida de error («Continue using error output») para que un fallo no pare a los demás · probar la API primero en el navegador.

**APIs útiles y gratuitas/baratas:** VIES (NIF-IVA europeo, sin llave) · Frankfurter (tipos de cambio BCE, sin llave) · PageSpeed Insights de Google (rendimiento y SEO de una web) · Photoroom (quitar fondos, de pago por foto).

**Claude usa tus flujos (n8n como conector MCP):** n8n → Settings → Instance-level MCP → activar; en cada flujo «Available in MCP»; copiar la Server URL (`…/mcp-server/http`) → Claude → Conectores → conector personalizado «n8n». Claude solo ejecuta los flujos marcados. No poner datos sensibles en nombres ni descripciones.
**Claude te monta el flujo:** se le encarga en lenguaje normal («créame un flujo que cada lunes a las 9 lea la hoja, filtre lo de los próximos 7 días y me avise por Telegram; no lo publiques») → lo crea con tus credenciales → tú lo revisas nodo a nodo → publicas.
**Agentes de n8n sin lienzo:** modelo + instrucciones + herramientas (p. ej. Google Sheets) + canal (Telegram en modo **Private**) → probar en «Test agent» → publicar. Para escribir datos: herramienta de actualización con **Require approval** (pide permiso antes de escribir).

**Prospección con un dato real (PageSpeed):** lista de negocios con su web → la API mide rendimiento y SEO en móvil → la IA escribe la frase de apertura con ese dato («vuestra web tarda 6 s en cargar en el móvil»; Google considera bueno ≤ 2,5 s) → para LinkedIn, llamada o visita, nunca correo frío.

---

## 4. Agentes en Make (patrón de los escenarios recibidos)

- **Agente de texto base:** subescenario reutilizable con agente de IA + memoria (si/no y fusión).
- **Formulario de demo:** formulario (Fillout) → busca/crea el contacto en Baserow → lee la base de conocimiento en Google Docs → agente de IA → actualiza el contacto → llamada HTTP (aviso/envío).
- **WhatsApp: recibir y responder:** webhook → busca la conversación en Baserow (memoria) → router → base de conocimiento en Google Docs → agente de IA → respuesta por HTTP a la API de WhatsApp → guarda la conversación.
**Patrón:** base de conocimiento editable por el cliente (un Google Doc) + memoria por contacto (una tabla) + agente + subescenarios reutilizables. Igual se monta en n8n.

---

## 5. Prompts maestros para construir producto

**Sistema de landings por ángulos:** una plantilla dinámica por slugs (`/angulo1-a`, `/angulo1-b`) con toda la configuración (titular, subtítulo, ángulo, variante A/B) en un archivo central; añadir una landing = añadir una entrada. Secciones: hero con promesa + foto real + formulario visible sin scroll · de qué trata · prueba social · qué vas a conseguir · CTA con formulario repetido · pie legal. Formulario: nombre, WhatsApp con prefijo, email, consentimiento; guarda slug, ángulo, variante y UTM; validación en vivo; botón «Enviando…»; sin duplicados. Título y descripción propios por landing. Criterios de aceptación verificados antes de entregar.

**CRM interno (`/crm`):** sobre los mismos leads (sin base de datos nueva); copia maestra de todo lead. Tabla (nombre, WhatsApp, email, landing, ángulo, variante, UTM, fecha, estado); estados NUEVO · CONTACTADO · INTERESADO · CLIENTE · PERDIDO con color y cambio directo; ficha lateral con notas, consentimiento y su fecha, historial de cambios; buscador, filtros, tarjetas resumen, exportar CSV, WhatsApp clicable (wa.me), paginación; **con inicio de sesión** (datos personales).

---

## 6. Fórmula de contenido y anuncios (resumen; detalle en la skill `ads-ganadores`)

**Fase 0 obligatoria — contexto:** especialidad · cliente ideal · producto y lo que permite · problemas operativos reales del nicho · mecanismo de solución · Big Idea (creencia errónea → nueva verdad) · tono (educativo, claro, directo, lógico, ejemplos reales, sin hype ni tecnicismos; objetivo mental: «esto tiene sentido»). Sin contexto no se escribe.
**Fase 1 — tipo:** Follow Me (TOFU, 100 % valor, CTA comentar) · Captación (MOFU, 50/50, CTA demo) · Remarketing (BOFU, 100 % venta, CTA directo).
**Fase 2 — formato:** vídeo, carrusel o imagen.
**Fase 3 — 10 ganchos primero:** «¿Qué es mejor X o Y?» · «Si tu X se ve así, haz Y» · «Probablemente escuchaste mil veces hablar de X…» · «Nunca hagas X si no quieres Y» · «Me tomó X años aprender esto…» · «Mejores y peores X para Y» · «No hagas X después de Y». Se elige uno y solo entonces se desarrolla.
**Estructuras:**
- TOFU vídeo: gancho · problema · amplificación · cambio de creencia · explicación · ejemplo · aplicación · recurso · CTA. Carrusel: gancho · problema · amplificación · cambio de creencia · enseñanza · ejemplo · recurso · CTA. Imagen: título · subtítulo · solución · prueba · CTA.
- MOFU vídeo: gancho · problema · agitación · solución · amplificación · capacidades · fundamento lógico · implementación · autoridad · prueba social · oferta · CTA. Carrusel: gancho · problema · agitación · nueva creencia · solución · beneficios · prueba · CTA.
- BOFU vídeo: reconocimiento · validación · objeciones · normalización · reencuadre · tensión · resolución · reversión de riesgo · lógica económica · simplificación · sin presión · reencuadre de la oferta · transparencia · CTA. Carrusel: reconocimiento · objeción · validación · reencuadre · solución · prueba · garantía · CTA. Imagen: objeción · resolución · prueba · garantía · CTA.
**Siempre:** ejemplos reales, situaciones concretas, pérdidas, competencia, lenguaje simple. **Nunca:** abstracto, técnico, genérico.

---

## 7. Plan de aplicación en Nyland

| Qué | Estado | Siguiente paso |
|---|---|---|
| Web con datos para buscadores (schema, robots, sitemap) | Hecho en parte | Añadir schema ProfessionalService + FAQPage completo |
| Google Search Console de nylandconsulting.es | Pendiente | Verificar, enviar sitemap, pedir indexación |
| Ficha de Google Business | Hecha | Pedir reseñas a los primeros clientes |
| ChatGPT Business | Pendiente | Alta en chatgpt.com/business-hub (código al correo contacto@) |
| Conector oficial de Meta Ads (`mcp.facebook.com/ads`) | Pendiente | Añadirlo en Claude → montar campañas en borrador desde el chat |
| Bandeja inteligente de contacto@ (clasificar + borrador) | Pendiente | Flujo n8n con Gmail/IMAP de Hostinger |
| Prospección con PageSpeed de las 55 clínicas | Pendiente | Frase de apertura con dato real para LinkedIn/visita |
| Landings por ángulos + CRM de leads | Pendiente | Sustituir el aviso por email por una copia maestra de leads |
| Para clientes (clínicas, SonCare) | — | Catálogo de agentes de `metodos-nyland.md` + correos inteligentes + agentes con aprobación |
