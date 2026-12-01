(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const est = (t, c) => `<span class="estado e-${c}">${esc(t)}</span>`;

  // ---------- Datos de ejemplo ----------
  const hoy = [
    ['08:30', 'Clínica Dental Diagonal', 'Implantes (2)', 'Sedación consciente', 'Dra. Puig', 'Finalizada', 'ok'],
    ['10:00', 'Estética Sarrià', 'Lipoescultura', 'Anestesia general', 'Dr. Vidal', 'En curso', 'info'],
    ['11:30', 'Dental Sant Cugat', 'Extracción cordales', 'Sedación consciente', 'Dra. Puig', 'Confirmada', 'ok'],
    ['13:00', 'Clínica Mar Bella', 'Endoscopia', 'Sedación profunda', 'Dr. Soler', 'Falta preoperatorio', 'pend'],
    ['16:00', 'Dental Gràcia', 'Rehabilitación completa', 'Sedación consciente', 'Dr. Vidal', 'Confirmada', 'ok'],
    ['17:30', 'Estética Pedralbes', 'Rinoplastia', 'Anestesia general', 'Dra. Ferrer', 'Falta consentimiento', 'mal']
  ];
  const equipo = ['Dra. Puig', 'Dr. Vidal', 'Dr. Soler', 'Dra. Ferrer'];
  const dias = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'];
  const turnos = {
    'Dra. Puig': [['Diagonal 8:30', 'Sant Cugat 11:30'], ['Gràcia 9:00'], [], ['Diagonal 9:00'], ['Sant Cugat 10:00']],
    'Dr. Vidal': [['Sarrià 10:00', 'Gràcia 16:00'], [], ['Sarrià 9:00'], ['Pedralbes 15:00'], []],
    'Dr. Soler': [['Mar Bella 13:00'], ['Mar Bella 9:00'], ['Diagonal 12:00'], [], ['Mar Bella 9:00']],
    'Dra. Ferrer': [['Pedralbes 17:30'], ['Pedralbes 10:00'], [], ['Sarrià 11:00'], []]
  };
  const clinicas = [
    ['Clínica Dental Diagonal', 'Barcelona', 'Dental', 14, 'Hoy', 'Activo', 'ok'],
    ['Estética Sarrià', 'Barcelona', 'Estética', 9, 'Hoy', 'Activo', 'ok'],
    ['Dental Sant Cugat', 'Sant Cugat', 'Dental', 7, 'Hoy', 'Activo', 'ok'],
    ['Clínica Mar Bella', 'Barcelona', 'Endoscopia', 11, 'Hoy', 'Activo', 'ok'],
    ['Dental Gràcia', 'Barcelona', 'Dental', 5, 'Hoy', 'Renovar en enero', 'pend'],
    ['Estética Pedralbes', 'Barcelona', 'Cirugía estética', 6, 'Hoy', 'Activo', 'ok']
  ];
  const pacientes = [
    ['P-0412', 'Dental Diagonal', 'Implantes', 'II', [1, 1, 1, 1]],
    ['P-0413', 'Estética Sarrià', 'Lipoescultura', 'I', [1, 1, 1, 1]],
    ['P-0414', 'Mar Bella', 'Endoscopia', 'II', [1, 0, 1, 0]],
    ['P-0415', 'Dental Gràcia', 'Rehabilitación', 'III', [1, 1, 0, 1]],
    ['P-0416', 'Estética Pedralbes', 'Rinoplastia', 'I', [1, 1, 1, 0]]
  ];
  const facturas = [
    ['Clínica Dental Diagonal', 14, '4.200 €', 'Pagada', 'ok'],
    ['Estética Sarrià', 9, '5.850 €', 'Pendiente', 'pend'],
    ['Dental Sant Cugat', 7, '2.100 €', 'Pagada', 'ok'],
    ['Clínica Mar Bella', 11, '2.750 €', 'Vencida 12 días', 'mal'],
    ['Dental Gràcia', 5, '1.500 €', 'Pagada', 'ok'],
    ['Estética Pedralbes', 6, '3.900 €', 'Pendiente', 'pend']
  ];
  const material = [
    ['Propofol 1 % · 20 ml', 'L-2291', 46, 60, 'mar 2027'],
    ['Midazolam 5 mg', 'L-1180', 12, 40, 'ene 2027'],
    ['Remifentanilo 1 mg', 'L-0937', 18, 25, 'feb 2027'],
    ['Mascarillas laríngeas T4', 'L-5521', 30, 30, 'dic 2028'],
    ['Sueroterapia 500 ml', 'L-7710', 8, 50, 'jun 2027']
  ];
  let leads = [
    ['Clínica Dental Eixample', 'Pidió información por la web', 0],
    ['Centro Estético Les Corts', 'Recomendada por Dra. Puig', 0],
    ['Dental Badalona Centre', 'Llamada el lunes · interesados', 1],
    ['Clínica Fertilitat BCN', 'Propuesta enviada el 25 nov', 2],
    ['Dental Sant Cugat', 'Cliente desde 2025', 3]
  ];
  const fases = [
    ['Interesadas', 'Han preguntado o nos han recomendado'],
    ['Primera llamada', 'Ya hemos hablado con ellos'],
    ['Propuesta enviada', 'Tienen nuestro precio y condiciones'],
    ['Clientes', 'Ya trabajamos juntos']
  ];

  // ---------- Documentos con IA ----------
  const plantillas = {
    consentimiento: { t: 'Consentimiento informado de sedación', d: 'Para que el paciente firme antes de la intervención', campos: ['Paciente (iniciales)', 'Procedimiento', 'Tipo de sedación', 'Clínica'] },
    instrucciones: { t: 'Instrucciones previas para el paciente', d: 'Ayuno, medicación y qué traer el día de la intervención', campos: ['Paciente (iniciales)', 'Fecha y hora', 'Clínica', 'Tipo de sedación'] },
    informe: { t: 'Informe de anestesia', d: 'Resumen clínico tras la intervención', campos: ['Paciente (iniciales)', 'Procedimiento', 'Duración (min)', 'Incidencias'] },
    presupuesto: { t: 'Propuesta para una clínica', d: 'Condiciones y tarifas para captar una clínica nueva', campos: ['Clínica', 'Tipo de clínica', 'Intervenciones al mes', 'Persona de contacto'] },
    factura: { t: 'Factura mensual a clínica', d: 'Se genera sola con las intervenciones del mes', campos: ['Clínica', 'Mes', 'Nº de intervenciones', 'Importe por acto (€)'] }
  };
  function borrador(tipo, v) {
    const [a, b, c, d] = v.map(x => x || '[sin rellenar]');
    switch (tipo) {
      case 'consentimiento': return `CONSENTIMIENTO INFORMADO PARA SEDACIÓN\n\nPaciente: ${a}\nProcedimiento: ${b}\nTipo de sedación: ${c}\nCentro: ${d}\n\nHe sido informado/a por el equipo de anestesiología de SonCare BCN de la naturaleza de la ${c.toLowerCase()}, sus beneficios, los riesgos frecuentes y poco frecuentes y las alternativas. He podido hacer preguntas y han sido respondidas.\n\nAutorizo al anestesiólogo/a a realizar la sedación necesaria para el procedimiento indicado y a adoptar las medidas que considere oportunas ante cualquier complicación.\n\nFirma del paciente: ____________   Firma del anestesiólogo/a: ____________\nFecha: ___/___/______`;
      case 'instrucciones': return `INSTRUCCIONES PARA EL DÍA DE SU INTERVENCIÓN\n\nHola, ${a}. Su intervención en ${c} está prevista el ${b}, con ${d.toLowerCase()}.\n\n• No coma nada en las 6 horas previas. Puede beber agua hasta 2 horas antes.\n• Tome su medicación habitual con un sorbo de agua, salvo que le indiquemos lo contrario.\n• Venga acompañado/a: no podrá conducir durante el resto del día.\n• Traiga ropa cómoda y su lista de alergias y medicación.\n\nSi tiene cualquier duda, responda a este mensaje. Estamos para ayudarle.\nEquipo SonCare BCN`;
      case 'informe': return `INFORME DE ANESTESIA\n\nPaciente: ${a}\nProcedimiento: ${b}\nDuración: ${c} min\n\nValoración preanestésica revisada. Monitorización estándar (ECG, SpO2, PANI, capnografía). Inducción y mantenimiento sin incidencias hemodinámicas relevantes.\nIncidencias: ${d}\n\nEl paciente sale de la sala consciente, orientado y con constantes estables. Alta según criterios de recuperación.\n\nAnestesiólogo/a: ____________`;
      case 'presupuesto': return `PROPUESTA DE COLABORACIÓN · SonCare BCN\n\nPara: ${a} (${b}) · A la atención de ${d}\n\nOs proponemos un servicio de anestesia y sedación a demanda para unas ${c} intervenciones al mes:\n• Anestesiólogo/a colegiado/a en vuestra clínica, con su material y medicación.\n• Valoración preoperatoria, consentimientos e informe de cada paciente.\n• Agenda compartida: pedís el hueco y os confirmamos en el día.\n• Facturación mensual única, sin costes fijos.\n\nTarifa por acto: [según tipo de procedimiento]\nPróximo paso: visita de 20 minutos para conocer vuestro circuito.`;
      case 'factura': return `FACTURA · SonCare BCN S.L.\n\nCliente: ${a}\nPeriodo: ${b}\n\nConcepto: servicios de anestesia y sedación\nNº de intervenciones: ${c}\nImporte por acto: ${d} €\n\nBase imponible: ${(parseFloat(c) || 0) * (parseFloat(d) || 0)} €\nIVA: exento (art. 20.Uno.3º LIVA, asistencia sanitaria) [a confirmar por la gestoría]\n\nForma de pago: transferencia a 30 días.`;
    }
  }

  // ---------- Secciones ----------
  const S = [
    { id: 'hoy', g: 'Día a día', ico: '🏠', n: 'Hoy', sub: 'Lo que pasa hoy',
      ayuda: ['La pantalla de inicio', 'Ves de un vistazo las intervenciones del día, quién va a cada clínica y qué falta por resolver.', ['Mira las tarjetas de arriba: lo rojo necesita atención.', 'Revisa la lista del día, ordenada por hora.', 'Pulsa «Avisar» para enviar un recordatorio a la clínica o al paciente.'], 'Ejemplo: a las 17:30 falta el consentimiento de la rinoplastia. Con un clic se lo reenviamos al paciente.'],
      pinta: () => `<div class="tarjetas"><div class="tj"><b>6</b><span>Intervenciones hoy</span></div><div class="tj"><b>4</b><span>Anestesiólogos trabajando</span></div><div class="tj alerta"><b>2</b><span>Documentos pendientes</span></div><div class="tj"><b>2</b><span>Clínicas nuevas interesadas</span></div></div>
      <div class="caja"><h3>Intervenciones de hoy</h3><table><tr><th>Hora</th><th>Clínica</th><th>Procedimiento</th><th>Sedación</th><th>Anestesiólogo</th><th>Estado</th><th></th></tr>${hoy.map(r => `<tr><td><b>${r[0]}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td><td>${esc(r[4])}</td><td>${est(r[5], r[6])}</td><td>${r[6] === 'pend' || r[6] === 'mal' ? '<button class="mini" data-acc="avisar">Avisar</button>' : ''}</td></tr>`).join('')}</table></div>` },
    { id: 'agenda', g: 'Día a día', ico: '📅', n: 'Agenda del equipo', sub: 'Quién va a dónde',
      ayuda: ['La agenda del equipo', 'Una sola agenda para todos los anestesiólogos y todas las clínicas. Se acabaron los WhatsApp para cuadrar turnos.', ['Cada fila es una persona del equipo y cada columna un día.', 'Los huecos grises están libres.', 'Pulsa «Asignar automáticamente» y el sistema propone quién cubre una petición nueva.'], 'Ejemplo: una clínica pide un hueco el miércoles a las 16:00. El sistema propone a la Dra. Puig porque está libre y cerca.'],
      pinta: () => `<div class="caja"><h3>Semana del 1 al 5 de diciembre</h3><div class="semana" id="semana"><div class="cab"></div>${dias.map(d => `<div class="cab">${d}</div>`).join('')}${equipo.map(p => `<div class="nom">${p}</div>${turnos[p].map((t, i) => `<div class="celda" data-p="${p}" data-d="${i}">${t.length ? t.map(x => `<span class="turno">${esc(x)}</span>`).join('') : '<span class="libre">Libre</span>'}</div>`).join('')}`).join('')}</div></div>
      <div class="caja"><h3>Petición nueva</h3><p style="margin:0 0 10px">Dental Gràcia pide <b>sedación consciente el miércoles a las 16:00</b>.</p><button class="btn" data-acc="asignar">Asignar automáticamente</button> <span id="asigRes" style="margin-left:8px;font-size:14px"></span></div>` },
    { id: 'pacientes', g: 'Día a día', ico: '🩺', n: 'Preoperatorio', sub: 'Lo que falta de cada paciente',
      ayuda: ['El preoperatorio de cada paciente', 'Antes de cada intervención hay 4 cosas que tienen que estar listas. Aquí ves cuáles faltan, sin llamar a nadie.', ['Verde: hecho. Rojo: falta.', 'Pulsa «Enviar recordatorio» y el paciente recibe un mensaje con el enlace para completarlo desde el móvil.', 'El cuestionario se rellena online y llega aquí solo.'], 'Los datos de salud están protegidos: solo los ve el equipo médico autorizado.'],
      pinta: () => `<div class="caja"><h3>Pacientes de esta semana</h3><table><tr><th>Paciente</th><th>Clínica</th><th>Procedimiento</th><th>ASA</th><th>Checklist</th><th></th></tr>${pacientes.map(p => { const nombres = ['Cuestionario', 'Consentimiento', 'Ayuno confirmado', 'Analítica']; const falta = p[4].includes(0); return `<tr><td><b>${p[0]}</b></td><td>${esc(p[1])}</td><td>${esc(p[2])}</td><td>${p[3]}</td><td><div class="check">${p[4].map((v, i) => `<span class="ck ${v ? 'si' : 'no'}">${v ? '✓' : '✗'} ${nombres[i]}</span>`).join('')}</div></td><td>${falta ? '<button class="mini" data-acc="recordatorio">Enviar recordatorio</button>' : est('Listo', 'ok')}</td></tr>`; }).join('')}</table></div>` },
    { id: 'clinicas', g: 'Negocio', ico: '🏥', n: 'Clínicas', sub: 'Vuestros clientes',
      ayuda: ['Las clínicas con las que trabajáis', 'La ficha de cada clínica cliente: cuántas intervenciones os piden, cuándo fue la última y en qué estado está el contrato.', ['Ordena por intervenciones al mes para ver las más importantes.', 'Las marcadas en ámbar necesitan atención (renovación, pago...).', 'Pulsa una clínica para ver su historial completo.'], 'Ejemplo: Dental Gràcia renueva en enero; el panel os lo recuerda con un mes de antelación.'],
      pinta: () => `<div class="caja"><h3>Clínicas cliente</h3><table><tr><th>Clínica</th><th>Ciudad</th><th>Tipo</th><th>Interv./mes</th><th>Último servicio</th><th>Contrato</th></tr>${clinicas.map(c => `<tr><td><b>${esc(c[0])}</b></td><td>${c[1]}</td><td>${c[2]}</td><td>${c[3]}</td><td>${c[4]}</td><td>${est(c[5], c[6])}</td></tr>`).join('')}</table></div>` },
    { id: 'captacion', g: 'Negocio', ico: '🤝', n: 'Clínicas interesadas', sub: 'Conseguir clientes nuevos',
      ayuda: ['Conseguir clínicas nuevas (lo que en marketing se llama «leads»)', 'Cada tarjeta es una clínica que podría trabajar con vosotros. Las vais moviendo de izquierda a derecha hasta que se convierten en clientes.', ['Columna 1: alguien ha preguntado o os han recomendado.', 'Pulsa «Siguiente paso» cuando hayáis llamado o enviado la propuesta.', 'Así nadie se queda sin respuesta y sabéis cuántas clínicas nuevas estáis a punto de cerrar.'], 'Un «lead» es simplemente una clínica que ha mostrado interés. Nada más.'],
      pinta: () => `<div class="caja"><div class="kanban">${fases.map((f, i) => `<div class="col"><h4>${f[0]} (${leads.filter(l => l[2] === i).length})</h4><p>${f[1]}</p>${leads.map((l, j) => l[2] === i ? `<div class="lead"><b>${esc(l[0])}</b><small>${esc(l[1])}</small>${i < 3 ? `<br><button class="mini" data-lead="${j}">Siguiente paso →</button>` : ''}</div>` : '').join('')}</div>`).join('')}</div></div>` },
    { id: 'facturacion', g: 'Negocio', ico: '💶', n: 'Facturación', sub: 'Lo que se cobra cada mes',
      ayuda: ['La facturación del mes', 'Cada intervención de la agenda se convierte en una línea de factura. A final de mes, una factura por clínica, sin hacerla a mano.', ['Revisa el resumen del mes.', 'Lo rojo está vencido: pulsa «Reclamar» y se envía un recordatorio amable.', 'Descarga todas las facturas para la gestoría en un clic.'], 'Importes de ejemplo. Las tarifas reales se configuran por clínica y por tipo de procedimiento.'],
      pinta: () => `<div class="tarjetas"><div class="tj"><b>20.300 €</b><span>Facturado en noviembre</span></div><div class="tj"><b>52</b><span>Intervenciones</span></div><div class="tj alerta"><b>2.750 €</b><span>Vencido</span></div></div><div class="caja"><h3>Noviembre por clínica</h3><table><tr><th>Clínica</th><th>Intervenciones</th><th>Importe</th><th>Estado</th><th></th></tr>${facturas.map(f => `<tr><td><b>${esc(f[0])}</b></td><td>${f[1]}</td><td>${f[2]}</td><td>${est(f[3], f[4])}</td><td>${f[4] === 'mal' ? '<button class="mini" data-acc="reclamar">Reclamar</button>' : ''}</td></tr>`).join('')}</table></div>` },
    { id: 'docs', g: 'Herramientas', ico: '✨', n: 'Documentos con IA', sub: 'Consentimientos, informes, facturas',
      ayuda: ['Documentos que se escriben solos', 'Eliges qué documento necesitas, rellenas 4 datos y la IA prepara el borrador en segundos. Un médico siempre lo revisa y firma.', ['Elige el tipo de documento.', 'Rellena los campos (o se rellenan solos desde la agenda).', 'Pulsa «Generar borrador», revísalo y descárgalo o envíalo.'], 'Ahorra el rato de copiar y pegar en Word cada consentimiento, informe o factura.'],
      pinta: () => `<div class="doc-grid">${Object.entries(plantillas).map(([k, p], i) => `<button class="doc-op ${i === 0 ? 'on' : ''}" data-doc="${k}"><b>${p.t}</b><span>${p.d}</span></button>`).join('')}</div><div class="caja" id="docForm"></div>` },
    { id: 'material', g: 'Herramientas', ico: '💊', n: 'Material y medicación', sub: 'Stock y caducidades',
      ayuda: ['Material y medicación', 'Control del stock de fármacos y material: cuánto queda, por qué lote vais y cuándo caduca. Avisa antes de quedaros sin nada.', ['Las barras rojas están por debajo del mínimo.', 'Cada uso en una intervención descuenta del stock automáticamente.', 'El registro por lote facilita la trazabilidad de la medicación controlada.'], 'Ejemplo: quedan 8 sueros de 50. El panel propone el pedido al proveedor.'],
      pinta: () => `<div class="caja"><h3>Stock actual</h3><table><tr><th>Producto</th><th>Lote</th><th>Stock</th><th></th><th>Caduca</th></tr>${material.map(m => { const pct = Math.round(m[2] / m[3] * 100); return `<tr><td><b>${esc(m[0])}</b></td><td>${m[1]}</td><td>${m[2]} / ${m[3]}</td><td><div class="barra"><i class="${pct < 40 ? 'baja' : ''}" style="width:${pct}%"></i></div></td><td>${m[4]}</td></tr>`; }).join('')}</table><p style="margin:12px 0 0"><button class="btn" data-acc="pedido">Preparar pedido de lo que falta</button> <span id="pedRes" style="margin-left:8px;font-size:14px"></span></p></div>` },
    { id: 'asistente', g: 'Herramientas', ico: '💬', n: 'Asistente IA', sub: 'Pregúntale lo que quieras',
      ayuda: ['El asistente', 'Escribe como si hablaras con una persona de la oficina. Consulta la agenda, las clínicas y las facturas por ti.', ['Pulsa una de las preguntas de ejemplo.', 'El asistente responde con los datos del panel.', 'Nunca toma decisiones médicas: solo informa y prepara tareas.'], 'Ideal para dirección: «¿cuánto hemos facturado este mes?» sin abrir ningún Excel.'],
      pinta: () => `<div class="caja"><div class="chat" id="chat"><div class="msg ia">Hola 👋 Soy el asistente de SonCare. ¿En qué te ayudo?</div></div><div class="sugerencias">${Object.keys(respuestas).map(q => `<button class="mini" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div></div>` }
  ];
  const respuestas = {
    '¿Quién está libre el miércoles por la tarde?': 'El miércoles por la tarde están libres la Dra. Puig y la Dra. Ferrer. La Dra. Puig está más cerca de Gràcia. ¿Quieres que le asigne la petición pendiente?',
    '¿Cuánto hemos facturado en noviembre?': 'En noviembre: 20.300 € en 52 intervenciones. Hay 2.750 € vencidos de Clínica Mar Bella (12 días). ¿Preparo un recordatorio de pago?',
    '¿Qué falta para las intervenciones de mañana?': 'Para mañana faltan 2 cosas:\n• P-0414: consentimiento y analítica.\n• P-0416: analítica.\nPuedo enviar los recordatorios a los pacientes ahora mismo.',
    '¿Qué clínica nos pide más trabajo?': 'Clínica Dental Diagonal, con 14 intervenciones al mes, seguida de Clínica Mar Bella (11). Entre las dos son el 48 % del trabajo.'
  };

  const glosario = [
    ['Lead', 'Una clínica (o persona) que ha mostrado interés en vuestros servicios. Todavía no es cliente.'],
    ['Embudo de venta', 'El camino que sigue una clínica desde que os conoce hasta que trabaja con vosotros: interesada → llamada → propuesta → cliente.'],
    ['CRM', 'La lista ordenada de vuestras clínicas cliente e interesadas, con todo lo que habéis hablado con cada una. En este panel es «Clínicas» + «Clínicas interesadas».'],
    ['Automatización', 'Algo que el panel hace solo: enviar un recordatorio, generar una factura, descontar stock.'],
    ['IA (inteligencia artificial)', 'Un asistente que escribe borradores y responde preguntas con vuestros datos. Siempre revisa y decide una persona.'],
    ['Panel o dashboard', 'Esta pantalla: todo vuestro negocio resumido en un solo sitio.']
  ];

  // ---------- Pintar ----------
  let actual = 0;
  function menu() {
    let g = '';
    $('menu').innerHTML = S.map((s, i) => { const cab = s.g !== g ? `<div class="grupo">${(g = s.g)}</div>` : ''; return `${cab}<button data-i="${i}" class="${i === actual ? 'on' : ''}"><span class="ico">${s.ico}</span><span>${s.n}<small>${s.sub}</small></span></button>`; }).join('');
  }
  function ir(i) {
    actual = i; const s = S[i];
    $('secK').textContent = s.g; $('secTitulo').textContent = s.n;
    $('vista').innerHTML = s.pinta();
    const [t, p, pasos, ej] = s.ayuda;
    $('ayuda').innerHTML = `<span class="k">¿Para qué sirve?</span><h3>${t}</h3><p>${p}</p><span class="k">Cómo se usa</span><ol>${pasos.map(x => `<li>${x}</li>`).join('')}</ol><div class="ejemplo">💡 ${ej}</div>`;
    menu();
    if (s.id === 'docs') formDoc('consentimiento');
  }
  function formDoc(tipo) {
    const p = plantillas[tipo];
    $('docForm').innerHTML = `<h3>${p.t}</h3><div class="form">${p.campos.map((c, i) => `<label>${c}<input data-c="${i}" placeholder="${c}"></label>`).join('')}</div><button class="btn" data-gen="${tipo}">✨ Generar borrador</button><div id="docRes"></div>`;
    const ej = { consentimiento: ['M. G.', 'Implantes dentales (2)', 'Sedación consciente', 'Clínica Dental Diagonal'], instrucciones: ['M. G.', 'jueves 4 de diciembre a las 10:00', 'Clínica Dental Diagonal', 'Sedación consciente'], informe: ['M. G.', 'Implantes dentales (2)', '75', 'Ninguna'], presupuesto: ['Clínica Dental Eixample', 'Clínica dental', '8', 'Dr. Ramos'], factura: ['Clínica Dental Diagonal', 'Noviembre 2026', '14', '300'] }[tipo];
    $('docForm').querySelectorAll('input').forEach((el, i) => el.value = ej[i]);
  }

  // ---------- Eventos ----------
  $('menu').addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) ir(+b.dataset.i); });
  $('vista').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.acc === 'avisar' || b.dataset.acc === 'recordatorio' || b.dataset.acc === 'reclamar') { b.disabled = true; b.textContent = b.dataset.acc === 'reclamar' ? 'Recordatorio enviado ✓' : 'Enviado ✓'; }
    if (b.dataset.acc === 'asignar') { const c = document.querySelector('.celda[data-p="Dra. Puig"][data-d="2"]'); c.innerHTML = '<span class="turno nuevo">Gràcia 16:00</span>'; $('asigRes').innerHTML = '✓ Asignada a la <b>Dra. Puig</b>: estaba libre y a 10 minutos. Clínica avisada.'; b.disabled = true; }
    if (b.dataset.acc === 'pedido') { $('pedRes').innerHTML = '✓ Borrador de pedido: 28 Midazolam, 42 sueros. Pendiente de aprobar.'; b.disabled = true; }
    if (b.dataset.doc) { document.querySelectorAll('.doc-op').forEach(x => x.classList.toggle('on', x === b)); formDoc(b.dataset.doc); }
    if (b.dataset.gen) { const v = [...$('docForm').querySelectorAll('input')].map(x => x.value.trim()); $('docRes').innerHTML = `<div class="borrador">${esc(borrador(b.dataset.gen, v))}</div><div class="aviso-ia">⚠️ Borrador generado por IA. Debe revisarlo y firmarlo el anestesiólogo/a responsable antes de usarlo.</div><p style="margin:10px 0 0"><button class="mini">Descargar PDF</button> <button class="mini">Enviar al paciente / clínica</button></p>`; }
    if (b.dataset.lead !== undefined) { leads[+b.dataset.lead][2]++; ir(actual); }
    if (b.dataset.q) { const chat = $('chat'); chat.insertAdjacentHTML('beforeend', `<div class="msg yo">${esc(b.dataset.q)}</div>`); setTimeout(() => { chat.insertAdjacentHTML('beforeend', `<div class="msg ia">${esc(respuestas[b.dataset.q])}</div>`); }, 500); }
  });

  // ---------- Visita guiada ----------
  const tour = [['Bienvenida', 'Este es el panel de SonCare BCN: todo vuestro trabajo en un solo sitio. En 1 minuto os enseñamos cada parte.', 0]].concat(S.map((s, i) => [s.n, s.ayuda[1], i])).concat([['¡Listo!', 'Eso es todo. Podéis tocar cualquier botón: todo funciona con datos de ejemplo. Si una palabra os suena rara, pulsad «Palabras clave».', 0]]);
  let tp = 0;
  function pasoTour() { const [t, x, i] = tour[tp]; ir(i); $('tourPaso').textContent = `Paso ${tp + 1} de ${tour.length}`; $('tourTitulo').textContent = t; $('tourTexto').textContent = x; $('tourAtras').disabled = tp === 0; $('tourSig').textContent = tp === tour.length - 1 ? 'Empezar a usarlo' : 'Siguiente →'; document.querySelectorAll('.menu button').forEach(b => b.classList.toggle('resalta', +b.dataset.i === i && tp > 0 && tp < tour.length - 1)); }
  $('empezarTour').onclick = () => { tp = 0; $('tour').hidden = false; pasoTour(); };
  $('tourSig').onclick = () => { if (tp < tour.length - 1) { tp++; pasoTour(); } else { $('tour').hidden = true; ir(0); } };
  $('tourAtras').onclick = () => { if (tp > 0) { tp--; pasoTour(); } };
  $('tourCerrar').onclick = () => { $('tour').hidden = true; menu(); };
  $('glosarioLista').innerHTML = glosario.map(g => `<dt>${g[0]}</dt><dd>${g[1]}</dd>`).join('');
  $('abrirGlosario').onclick = () => { $('glosario').hidden = false; };
  $('glosarioCerrar').onclick = () => { $('glosario').hidden = true; };

  ir(0);
  setTimeout(() => { $('tour').hidden = false; pasoTour(); }, 700);
})();
