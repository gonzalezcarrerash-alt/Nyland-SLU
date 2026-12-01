# Correos para clientes potenciales interesados · toda España

**A quién van:** personas que **ya han mostrado interés** (pidieron el diagnóstico, descargaron la guía, rellenaron un formulario de un anuncio, escribieron por WhatsApp o redes, o dieron su contacto en una visita o llamada). A ellas sí se les puede escribir por email.
**A quién NO:** listas compradas o direcciones sacadas de internet sin permiso. En España la LSSI lo prohíbe. A esas clínicas se llega por LinkedIn, teléfono o visita, y cuando muestran interés, entran aquí.

**Para toda España:** el diagnóstico de 15 minutos se hace por videollamada; la fase Escucha puede hacerse en remoto y con una visita presencial si el proyecto lo pide.

## Reglas de todos los correos (método de borradores de Nyland)
- Máximo 120 palabras. Una sola idea y **un solo siguiente paso**.
- **Menciona algo concreto** que esa persona dijo o hizo (su formulario, su clínica, su ciudad).
- Sin precio cerrado: horquilla o «depende, en 15 minutos te lo digo».
- Tono Nyland: cercano, claro, en plural cuando hablamos como equipo, sin tecnicismos ni hype.
- **Nunca inventar** historial, cifras ni casos. Si no sabemos algo, no lo decimos.
- Responder **en menos de 5 minutos** en horario laboral cuando entra un lead.
- Asunto corto, en minúsculas salvo nombres, que parezca escrito por una persona.
- Siempre firmado por una persona (Héctor) y con forma de darse de baja en los correos de seguimiento.

---

## 1. Ha pedido el diagnóstico (respuesta inmediata)
**Asunto:** tu diagnóstico de 15 minutos, {{nombre}}
> Hola, {{nombre}}:
>
> Gracias por escribirnos. He leído lo que nos cuentas de {{clínica}}: «{{lo que escribió en «qué os quita más tiempo»}}». Es justo lo que más vemos en clínicas como la vuestra, y casi siempre tiene arreglo sin cambiar de programa.
>
> Te propongo 15 minutos por videollamada para que me cuentes cómo funciona el día a día y te diga con sinceridad si podemos ayudaros. ¿Te va bien el {{día A}} a las {{hora A}} o el {{día B}} a las {{hora B}}?
>
> Un saludo,
> Héctor · Nyland Consulting

## 2. Ha descargado la guía (ya va solo por Brevo; este es para quien responde)
**Asunto:** re: tu guía de las 5 preguntas
> Hola, {{nombre}}:
>
> Me alegra que la guía te haya servido. Si al hacer las preguntas a tu equipo ha salido algo que os está costando —un día de la semana que se atasca, presupuestos que nadie llama—, lo vemos en 15 minutos por videollamada y te digo qué haría yo.
>
> ¿Te viene bien esta semana?
>
> Héctor · Nyland Consulting

## 3. Ha dejado sus datos en un anuncio (formulario de Meta o web)
**Asunto:** {{nombre}}, sobre {{su respuesta en el formulario}}
> Hola, {{nombre}}:
>
> Has dejado tus datos en nuestro anuncio y nos has dicho que lo que más se os atasca en {{clínica}} es {{respuesta}}. Gracias por contarlo.
>
> Antes de proponerte nada, prefiero entender cómo trabajáis. ¿Hablamos 15 minutos por videollamada? Te dejo dos huecos: {{día A}} a las {{hora A}} o {{día B}} a las {{hora B}}. Si te va mejor por WhatsApp, respóndeme con tu número y te escribo por ahí.
>
> Héctor · Nyland Consulting

## 4. Recordatorio el día antes de la llamada
**Asunto:** mañana a las {{hora}}
> Hola, {{nombre}}: te recuerdo nuestra videollamada de mañana a las {{hora}} ({{enlace}}). Son 15 minutos. Si te surge algo, respóndeme y lo movemos sin problema.
> Héctor

## 5. No se presentó a la llamada
**Asunto:** ¿lo dejamos para otro día?
> Hola, {{nombre}}:
>
> Hoy no hemos coincidido a las {{hora}}. Ningún problema: en una clínica los imprevistos son lo normal. ¿Te va bien {{día A}} o {{día B}}? Si ahora no es el momento, dímelo y te escribo más adelante.
>
> Héctor

## 6. Después de la llamada (resumen + siguiente paso)
**Asunto:** resumen de lo que hablamos, {{nombre}}
> Hola, {{nombre}}:
>
> Gracias por los 15 minutos. Resumo lo que me contaste:
> - {{problema 1 con sus palabras}}
> - {{problema 2}}
> - {{lo que le gustaría conseguir}}
>
> Lo siguiente sería el diagnóstico completo: hablamos con cada puesto del equipo y te entregamos el mapa de procesos y las prioridades. El informe es vuestro aunque no sigáis con nosotros. Te envío la propuesta con fechas y precio el {{día}}. ¿Te parece bien?
>
> Héctor · Nyland Consulting

## 7. Propuesta enviada sin respuesta (a los 4 días)
**Asunto:** ¿alguna duda con la propuesta?
> Hola, {{nombre}}:
>
> Te escribo por la propuesta del diagnóstico para {{clínica}}. Suele haber dos dudas: el precio y el tiempo del equipo. Lo primero lo medimos por lo que os ahorra; lo segundo son unas {{horas}} horas repartidas, sin parar la clínica. Si quieres, lo vemos en 10 minutos por teléfono.
>
> Héctor

## 8. Reactivar a un interesado que se enfrió (30-60 días; solo si dio su consentimiento)
**Asunto:** {{nombre}}, una pregunta rápida
> Hola, {{nombre}}:
>
> Hace unas semanas hablamos de {{tema}}. ¿Sigue pasando, o lo habéis resuelto? Te lo pregunto de verdad: si ya está, me alegro y no te molesto más. Si sigue, tengo 15 minutos esta semana.
>
> Héctor · Si prefieres no recibir más correos, respóndeme «baja».

## 9. Escribió desde otra parte de España
Añade en el correo 1 o 3:
> Trabajamos con clínicas de toda España: el diagnóstico y el seguimiento son por videollamada, y si el proyecto lo necesita vamos en persona.

---

## Prompt para generar cualquier correo nuevo (Claude o un flujo de n8n)
```
Eres Héctor, de Nyland Consulting, consultoría de procesos e IA para clínicas dentales y estéticas de toda España. Escuchamos al equipo antes de automatizar; lema «Forja tu identidad empresarial».

Te ha llegado esto de un cliente potencial interesado:
---
Origen: {{diagnóstico web / guía / anuncio / WhatsApp / visita}}
Nombre y clínica: {{...}}
Lo que nos ha contado: {{texto literal}}
Historial con nosotros: {{lo que conste en el CRM; si está vacío, escribe "ninguno"}}
---
Escribe la respuesta por email.
Reglas:
- Máximo 120 palabras, asunto incluido aparte.
- Menciona algo concreto de lo que nos ha contado.
- Un único siguiente paso: videollamada de 15 minutos con dos opciones de horario.
- Sin precio cerrado.
- Si el historial es "ninguno", es el primer contacto: NO inventes conversaciones anteriores.
- Tono cercano y claro, español de España, sin tecnicismos.
- Firma: Héctor · Nyland Consulting.
Devuelve: ASUNTO y CUERPO. Es un borrador: lo revisa Héctor antes de enviarlo.
```
**Automatización recomendada:** bandeja de contacto@ → clasificador (oportunidad / cliente / otros) → este prompt → **borrador** en el correo (nunca envío automático) → Héctor revisa y envía en 10 segundos.
