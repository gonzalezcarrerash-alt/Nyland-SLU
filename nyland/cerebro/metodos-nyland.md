# Métodos de creación de Nyland

*Cómo creamos contenido, anuncios y agentes de IA con nuestras propias herramientas, sin depender de nadie. Se aplica a dos frentes: **nuestra captación** (Nyland) y **los entregables a clientes** (clínicas, SonCare, etc.).*

Herramienta propia: `nyland/herramientas/generador-piezas/index.html` (funciona sin conexión; también en `nylandconsulting.es/herramientas/generador/`).
Skill para Claude: `nyland-generador-piezas` · Agentes: `prompt-builder-agentes-n8n`.

---

## 1. Método EGMC · Escena, Gancho, Mensaje, Cierre

**Para:** cualquier vídeo con persona (UGC, reel, anuncio con avatar o grabado por el cliente).
**Principio:** un buen prompt no describe solo la imagen: **guía lo que dice el personaje, cómo y en qué orden**. Escena y guion van en el mismo bloque. Menos iteraciones, mensaje más coherente, resultado más cercano a un anuncio real.

| Pieza | Pregunta | Ejemplo clínica dental | Ejemplo Nyland |
|---|---|---|---|
| **Escena** | ¿Quién es y dónde está? | Dueña de clínica dental, 45 años, en su recepción a última hora | Consultor joven en una clínica, junto a recepción |
| **Gancho** | ¿Qué problema o emoción para el scroll? | «¿A tu clínica también se le escapan presupuestos?» | «Tu clínica no tiene un problema de pacientes. Tiene un problema de miércoles.» |
| **Mensaje** | ¿Cuál es la solución simple? | «Yo lo solucioné con un seguimiento automático…» | «Escuchamos a cada persona del equipo y desatascamos el proceso que falla.» |
| **Cierre** | ¿Qué recomienda o pide? | «Si tienes clínica, pruébalo. De verdad funciona.» | «Pide tu diagnóstico de 15 minutos. El enlace está aquí.» |

**Plantilla de prompt (pegar en el generador de vídeo o avatar):**
```
[ESCENA] {persona, edad, ropa, lugar, luz, plano}. Estilo grabado con móvil, natural.
Gancho (0-3 s): {frase de gancho}. Tono: {tono}.
Mensaje (3-20 s): {problema concreto} → {solución simple, en primera persona}.
Cierre (20-30 s): {recomendación + CTA}. Mira a cámara al terminar.
Formato vertical 9:16, subtítulos grandes, sin logos ni texto inventado.
```

**Pasos:** elige el producto o servicio → define el gancho (¿qué problema resuelve, qué emoción activa?) → escribe el prompt completo en un bloque → itera tono, personaje o escenario según el resultado.

---

## 2. Método «Del gancho a la pieza»

**Para:** crear cualquier pieza (imagen, carrusel o guion) en 5 decisiones.

1. **Especialidad y nicho:** qué vendemos y a quién (p. ej. «automatización de procesos» para «clínicas dentales de Tarragona»).
2. **Etapa del embudo:** cada etapa tiene su imagen, su mensaje y su CTA.
3. **Fórmula de copy.**
4. **Gancho + CTA + regalo + palabra clave.**
5. **Formato de salida:** imagen 1080×1350 + texto · carrusel · guion de vídeo.

### Etapas del embudo
| Etapa | En qué piensa el dueño | Tipo de imagen | Mensaje | CTA |
|---|---|---|---|---|
| **TOFU · Atraer** | «No sé que tengo un problema» | Dato o pregunta grande, metáfora visual (el efecto miércoles) | Nombrar un problema que reconoce | Comenta una palabra y te enviamos el regalo |
| **MOFU · Convencer** | «Lo tengo, ¿cómo se arregla?» | Antes/después, demo en móvil, proceso en pasos | Cómo se resuelve y por qué funciona | Ver la demo · descargar la guía |
| **BOFU · Cerrar** | «¿Sois vosotros los adecuados?» | Caso real (con permiso), objeción y respuesta, garantía | Por qué nosotros, ahora | Pide tu diagnóstico de 15 min |

### Fórmulas de copy (las nuestras)
- **PAS:** Problema → Agitación → Solución.
- **AIDA:** Atención → Interés → Deseo → Acción.
- **Antes · Después · Puente:** cómo está hoy → cómo podría estar → cómo llegar.
- **Las 4P:** Problema → Promesa → Prueba → Propuesta.
- **Historia · Lección · CTA:** una escena real del equipo → lo que enseña → qué hacer.
- **Mito · Verdad:** «La IA se compra como una herramienta» → «Empieza escuchando al equipo».

### Ganchos Nyland (banco inicial)
- TOFU: «¿Qué día se le hace cuesta arriba a tu clínica?» · «Tu marca no es tu logo: es cómo contesta tu recepción un miércoles a las 13:47.» · «Nadie te dice por qué tu equipo rinde menos un día concreto.» · «Si diriges una clínica, pregúntale esto mañana a tu equipo.»
- MOFU: «Un presupuesto sin seguimiento casi nunca es un no: es un "se me pasó".» · «Mira lo que pasa cuando tu clínica contesta a todos a tiempo.» · «Con IA vs sin IA: el mismo martes en recepción.»
- BOFU: «Antes de contratar otra recepcionista, mira esto.» · «Lo que encontramos al escuchar a 6 personas de una clínica.» (solo con caso real) · «15 minutos para saber dónde se te escapa el tiempo.»

### Regalos y palabras clave
| Regalo | Palabra para comentar |
|---|---|
| Guía «5 preguntas para hacerle mañana a tu equipo» | MIÉRCOLES |
| Demo de su especialidad (dental / estética) | DEMO |
| Calculadora de lo que se escapa | CALCULA |
| Diagnóstico de 15 minutos | DIAGNÓSTICO |

### Campos de una imagen (rellenar solo con datos reales)
Con o sin foto · estilo visual · subtítulo · **cifra protagonista (solo si es real y demostrable)** · puntos (separados por «;») · caso de cliente (con permiso) · resultado real y plazo · frase textual del cliente · objeción y nuestra respuesta · marca y colores (verde #1C3A2E, oro #D6B26C, menta #96E1BE, marfil #F2F5F0 para Nyland; los del cliente para sus piezas).

### Salidas
- **Imagen:** prompt de imagen 1080×1350 + prompt del texto del post (se pega después, en el mismo chat).
- **Carrusel:** brief para la skill `carrusel-studio` (qué hacemos en una frase, para quién, promesa, diferencia, 3-5 adjetivos, nº de slides).
- **Guion de vídeo:** tabla con tiempo · qué se dice · texto en pantalla · qué se ve (plano). Para montarlo: `cofre-viral`.

---

## 3. Método de agentes Nyland (n8n)

**Para:** diseñar los agentes de IA que instalamos en clientes. Claude **no configura n8n**: formula el prompt con la skill `prompt-builder-agentes-n8n` (entrevista en 9 fases: objetivo, entradas, salidas, reglas, herramientas, lógica de decisión, restricciones y seguridad, errores, ejemplos) y nosotros lo montamos.

### Flujo de entrega
1. **Escucha:** del diagnóstico sale el proceso que más tiempo roba.
2. **Diseño:** entrevista con `prompt-builder-agentes-n8n` → prompt en `clientes/<empresa>/soluciones/<agente>/prompt.md`.
3. **Pruebas:** casos de prueba (como `test_cases.json` de la skill): entradas normales, incompletas, urgentes y fuera de ámbito.
4. **Montaje en n8n** y prueba con el equipo del cliente (la persona decide).
5. **Crece:** revisión mensual. **Cada cambio de prompt guarda la versión anterior** en `versiones/<nombre>_<AAAA-MM-DD_HHmm>.md`.

### Catálogo de agentes para clínicas
| Agente | Entrada | Salida | Escala a persona cuando… |
|---|---|---|---|
| **Recepción WhatsApp/Instagram** | Mensaje del paciente | Respuesta con tono de la clínica + cita propuesta | Urgencia médica, queja, precio no estándar |
| **Seguimiento de presupuestos** | Presupuesto entregado (CRM/hoja) | Recordatorios día 2, 7 y 15 + aviso de llamar | El paciente responde con dudas clínicas |
| **Confirmación de citas** | Agenda del día siguiente | Mensaje de confirmación y reprogramación | No confirma tras 2 intentos |
| **Preoperatorio (SonCare)** | Intervención programada | Cuestionario, ayuno y consentimiento al móvil; checklist | Respuesta de riesgo en el cuestionario (siempre a un médico) |
| **Documentos con IA** | Datos de la intervención | Borrador de consentimiento, informe o factura | Siempre: lo revisa y firma un profesional |
| **Reseñas** | Visita finalizada | Petición amable de reseña 24 h después | Valoración negativa → aviso privado a dirección |
| **Informe semanal de dirección** | Datos de agenda, presupuestos y mensajes | Resumen de 5 puntos el lunes | — |

**Líneas rojas:** nunca decisiones médicas, nunca datos de salud fuera de lo autorizado (RGPD), nunca enviar a contactos sin consentimiento.

---

## 4. Cómo encaja en el Cambio Nyland
- **Escucha:** el diagnóstico decide qué agentes y qué piezas tienen sentido.
- **Transforma:** agentes (método 3) + material de captación del cliente (métodos 1 y 2, con su marca).
- **Crece:** cada mes, nuevas piezas con el generador y revisión de prompts con versiones.
- **Para nosotros:** todo el contenido de Nyland sale del generador; los semáforos del embudo dicen qué gancho repetir.
