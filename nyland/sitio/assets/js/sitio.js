/* Interacción de la portada de nylandconsulting.es.
   Va en archivo aparte porque la política de seguridad (CSP) del servidor bloquea los scripts en línea. */
{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = id => document.getElementById(id);
const NS = 'http://www.w3.org/2000/svg';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; };

/* Reloj, fecha, año */
const tz = {timeZone:'Europe/Madrid'};
const tick = () => { $('reloj').textContent = 'Barcelona · ' + new Date().toLocaleTimeString('es-ES',{...tz,hour:'2-digit',minute:'2-digit'}); };
tick(); setInterval(tick, 20000);
$('fecha').textContent = 'Barcelona, ' + new Date().toLocaleDateString('es-ES',{...tz,day:'numeric',month:'long',year:'numeric'});
$('anio').textContent = new Date().getFullYear();

/* Cabecera sólida */
const cab = $('top');
const onScroll = () => cab.classList.toggle('solida', scrollY > 30);
addEventListener('scroll', onScroll, {passive:true}); onScroll();

/* ——— Sectores ——— */
const SECT = [
  {id:'construccion', frase:'El presupuesto salió el viernes; el cliente ya había firmado con otro.', herr:'Obra al Día', lin:['Cliente','Obra','Oficina'], cta:'Hablemos de tu obra', dato:{n:'11,4 %', t:'de las constructoras españolas usa IA, frente al 25,7 % en servicios.', f:'Interempresas, marzo de 2026', u:'https://www.interempresas.net/Construccion/626859-Solo-el-11-por-ciento-de-las-constructoras-espanolas-utiliza-la-inteligencia-artificial.html'}, dec:['Jefe de obra','Administración','Encargado'], nombre:'Construcción', form:'Construcción y reformas',
   tit:'La obra va rápido. <em>Los papeles, no.</em>',
   desc:'Partes, pedidos y certificaciones viven en WhatsApp y en hojas sueltas. Ordenamos la oficina para que siga el ritmo de la obra.',
   lineas:[['Primera llamada','Visita y medición','Presupuesto'],['Pedido de material','Partes de obra','Certificación'],['Factura','Cobro','Postventa']],
   pares:[['Me paso la tarde pasando a limpio los partes que llegan por WhatsApp.','Jefe de obra','Partes de obra desde el móvil, que llegan ordenados a la oficina.'],
          ['Cada certificación la monto a mano a partir de tres hojas distintas.','Administración','La certificación se genera con los datos que ya existen.'],
          ['Hago los presupuestos en casa, de noche, porque de día estoy en obra.','Encargado','Plantillas por partidas: un presupuesto en minutos, no en una noche.']]},
  {id:'estetica', frase:'La clienta del bono de diez sesiones no ha vuelto desde la cuarta, y nadie la ha llamado.', herr:'Agenda Viva', lin:['Clienta','Cabina','Caja'], cta:'Hablemos de tu centro', dec:['Recepción','Esteticista','Dirección'], nombre:'Estética', form:'Estética',
   tit:'Agenda llena. <em>Medio día en mensajes.</em>',
   desc:'Instagram, WhatsApp, bonos y fotos repartidas entre móviles. Lo juntamos para que el equipo vuelva a estar con el cliente.',
   lineas:[['Mensaje en Instagram','Valoración','Reserva'],['Agenda de cabinas','Tratamiento','Fotos antes y después'],['Cobro y bonos','Recordatorio','Reseña']],
   pares:[['Contesto los mismos diez mensajes de Instagram todos los días.','Recepción','Respuestas automáticas a lo repetido; el equipo atiende lo importante.'],
          ['Las fotos del antes y el después están en mi móvil personal.','Esteticista','Cada foto en la ficha de su clienta, no en un teléfono.'],
          ['No sé qué bonos están a medio consumir hasta que la clienta pregunta.','Dirección','Bonos y sesiones visibles en un panel, al momento.']]},
  {id:'odontologia', frase:'Son las nueve del miércoles, la sala está llena y el teléfono no para.', herr:'Recepción Nyland', lin:['Paciente','Gabinete','Administración'], cta:'Hablemos de tu clínica', dec:['Recepción','Auxiliar','Coordinación'], nombre:'Odontología', form:'Odontología',
   tit:'Planes que no se aceptan, <em>revisiones que nadie recuerda.</em>',
   desc:'Entre la recepción, el gabinete y el laboratorio se pierde información todos los días. La ponemos en un solo sitio.',
   lineas:[['Llamada','Primera visita','Plan de tratamiento'],['Agenda de gabinetes','Pedido al laboratorio','Seguimiento'],['Financiación','Aseguradoras','Revisión anual']],
   pares:[['Llamo uno a uno a los pacientes para recordarles la revisión.','Recepción','Recordatorios de revisión automáticos por WhatsApp.'],
          ['Los pedidos al laboratorio van por email y nadie sabe en qué punto están.','Auxiliar','Cada pedido con su estado y su fecha, a la vista de todos.'],
          ['El plan de tratamiento se explica en consulta y se olvida en el pasillo.','Coordinación','El paciente se lleva su plan explicado y recibe seguimiento.']]},
  {id:'inmobiliaria', frase:'El propietario pidió la valoración el lunes; el jueves firmó la exclusiva con otra agencia.', herr:'Captación Nyland', lin:['Comprador','Inmueble','Operación'], cta:'Hablemos de tu agencia', dec:['Agente','Captación','Dirección'], nombre:'Inmobiliaria', form:'Inmobiliaria',
   tit:'El que responde primero <em>se lleva la visita.</em>',
   desc:'Los contactos llegan de los portales a cualquier hora y las fichas se rehacen una y otra vez. Ganamos esas horas para vender.',
   lineas:[['Contacto del portal','Cualificación','Visita'],['Captación','Ficha y fotos','Seguimiento'],['Arras','Notaría','Postventa']],
   pares:[['Los contactos del portal me llegan a las once de la noche y respondo al día siguiente.','Agente','Primera respuesta inmediata con la visita propuesta, a cualquier hora.'],
          ['Rehago la misma ficha del inmueble en tres portales.','Captación','Una ficha, publicada en todos los portales a la vez.'],
          ['No sé cuántas visitas acaban en oferta.','Dirección','Un recorrido claro: de contacto a visita, de visita a oferta.']]},
  {id:'otro', frase:'Lo urgente se come el día y lo importante pasa a la semana que viene.', herr:'', lin:['Cliente','Equipo','Administración'], cta:'Hablemos de tu empresa', dec:['Recepción','Comercial','Técnica'], nombre:'Otro sector', form:'Otro sector',
   tit:'Cada empresa tiene <em>sus cuellos de botella.</em>',
   desc:'Los encontramos hablando con quien los sufre cada día, y los resolvemos sin cambiar lo que te hace distinto.',
   lineas:[['Contacto','Propuesta','Cierre'],['Planificación','Ejecución','Control'],['Factura','Cobro','Fidelización']],
   pares:[['Cada mañana copio a mano las citas del WhatsApp a la agenda.','Recepción','Las citas entran solas en la agenda.'],
          ['Me contrataron para vender y paso el día rellenando hojas.','Comercial','Los datos se escriben una vez y sirven para todo.'],
          ['No me voy por el sueldo. Me voy porque siempre apago los mismos fuegos.','Técnica','Los fuegos repetidos se convierten en procesos que no fallan.']]}
];
const COL = ['#F2F5F0','#B4CABD','#7FA392'];
let sectorActual = 2;

/* ——— Mapa de procesos ——— */
const ORDEN = [
  [[30,100],[120,100],[210,100],[300,100],[390,100],[470,175],[560,175],[650,175],[770,175]],
  [[30,255],[120,255],[210,255],[300,255],[390,255],[480,255],[560,255],[650,255],[770,255]],
  [[30,400],[120,400],[210,400],[290,330],[390,330],[480,330],[565,400],[650,400],[770,400]]
];
const EST = [2,4,7];
let seed = 11; const rnd = () => (seed = (seed*16807) % 2147483647) / 2147483647;
const CAOS = ORDEN.map(l => l.map(([x,y],i) => {
  if (i===0 || i===l.length-1) return [x, y + (rnd()-.5)*60];
  return [Math.max(40,Math.min(760, x + (rnd()-.5)*320)), Math.max(30,Math.min(440, 235 + (rnd()-.5)*400))];
}));
const NUDOS = [[300,170,'Datos copiados a mano'],[505,300,'Llamada sin devolver'],[200,330,'Doble trabajo']];

const svg = $('lienzo');
const gL = el('g',{},svg), gN = el('g',{},svg), gP = el('g',{},svg), gE = el('g',{},svg);
const sombras = [], lineas = [], ests = [], parts = [], noms = [];
COL.forEach((c,i) => {
  sombras.push(el('path',{class:'ln-s',stroke:c},gL));
  lineas.push(el('path',{class:'ln',stroke:c},gL));
  noms.push(el('text',{class:'nom'},gE));
  ests.push(EST.map(k => { const g = el('g',{class:'est'},gE); el('circle',{r:9,stroke:c},g); const t = el('text',{'text-anchor':'middle'},g); return {g,t,k}; }));
  for (let p=0;p<3;p++) parts.push({l:i, o:p/3, el:el('circle',{r:4.5,fill:c},gP)});
});
const nudos = NUDOS.map(([x,y,t]) => { const g = el('g',{class:'nudo',transform:`translate(${x} ${y})`},gN); el('circle',{class:'h',r:7},g); el('circle',{class:'n',r:6},g); el('text',{x:14,y:5},g).textContent = t; return g; });

const curva = pts => { let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i=0;i<pts.length-1;i++){ const p0 = pts[i-1]||pts[i], p1 = pts[i], p2 = pts[i+1], p3 = pts[i+2]||p2;
    d += ` C${p1[0]+(p2[0]-p0[0])/6},${p1[1]+(p2[1]-p0[1])/6} ${p2[0]-(p3[0]-p1[0])/6},${p2[1]-(p3[1]-p1[1])/6} ${p2[0]},${p2[1]}`; }
  return d; };
const ease = x => x<.5 ? 4*x*x*x : 1-Math.pow(-2*x+2,3)/2;
let t = 0, objetivo = 0, desde = 0, inicio = 0;
const DUR = 1700;
const pintar = () => {
  const e = ease(t);
  ORDEN.forEach((l,i) => {
    const pts = l.map((p,k) => [CAOS[i][k][0] + (p[0]-CAOS[i][k][0])*e, CAOS[i][k][1] + (p[1]-CAOS[i][k][1])*e]);
    const d = curva(pts); lineas[i].setAttribute('d',d); sombras[i].setAttribute('d',d);
    noms[i].setAttribute('x', pts[0][0] - 6); noms[i].setAttribute('y', pts[0][1] - 18); noms[i].style.opacity = Math.max(0,(e-.55)/.45);
    ests[i].forEach(s => { const [x,y] = pts[s.k]; s.g.setAttribute('transform',`translate(${x} ${y})`); s.t.setAttribute('y', i===0 ? -20 : 30); s.g.style.opacity = Math.max(0,(e-.55)/.45); });
  });
  nudos.forEach(n => n.style.opacity = Math.max(0, 1 - e*2.2));
};
const etiquetar = () => {
  const S = SECT[sectorActual];
  ests.forEach((fila,i) => fila.forEach((s,j) => s.t.textContent = S.lineas[i][j]));
  noms.forEach((n,i) => n.textContent = S.lin[i]);
  $('mapa-sector').textContent = S.nombre;
  $('leyenda').innerHTML = COL.map((c,i) => `<div style="--c:${c}"><b>${esc(S.lin[i])}</b>${S.lineas[i].map(esc).join(' → ')}</div>`).join('');
};
let ultimo = performance.now();
const bucle = ahora => {
  const dt = Math.min(50, ahora - ultimo); ultimo = ahora;
  if (t !== objetivo) { const k = Math.min(1,(ahora-inicio)/(reduce?1:DUR)); t = desde + (objetivo-desde)*k; if (k>=1) t = objetivo; pintar(); }
  const e = ease(t);
  parts.forEach(p => {
    const v = 0.00004 + 0.00011*e;
    const atasco = (1-e) * (0.5 + 0.5*Math.sin(ahora/500 + p.l*2 + p.o*6));
    p.o = (p.o + dt*v*(1-atasco*.85)) % 1;
    const L = lineas[p.l], q = L.getPointAtLength(p.o*L.getTotalLength());
    p.el.setAttribute('cx',q.x); p.el.setAttribute('cy',q.y);
  });
  requestAnimationFrame(bucle);
};
const aplicar = $('aplicar'), mapa = $('mapa'), estado = $('estado').querySelector('span');
aplicar.addEventListener('click', () => {
  const ord = objetivo === 0; desde = t; objetivo = ord ? 1 : 0; inicio = performance.now();
  mapa.classList.toggle('orden', ord);
  aplicar.innerHTML = ord ? 'Ver cómo estaba <span class="fl">↺</span>' : 'Aplica el método <span class="fl">→</span>';
  estado.textContent = ord ? 'Así queda cuando alguien pregunta.' : 'Así lo vive hoy tu equipo.';
});
pintar(); requestAnimationFrame(bucle);

/* Chips y pestañas, sincronizados */
const chips = $('chips'), pest = $('pestanas'), panel = $('sector');
chips.innerHTML = SECT.map((s,i) => `<button class="chip" type="button" aria-pressed="${i===sectorActual}" data-i="${i}" aria-label="${esc(s.nombre)}"><span>${esc(s.nombre)}</span></button>`).join('');
pest.innerHTML = SECT.map((s,i) => `<button class="pestana" role="tab" aria-selected="${i===sectorActual}" data-i="${i}">${esc(s.nombre)}</button>`).join('');
const pintarSector = () => {
  const S = SECT[sectorActual];
  $('s-tit').textContent = '«' + S.frase + '»'; $('s-herr').innerHTML = S.herr ? `Herramienta Nyland para tu sector: <a href="#herramientas">${esc(S.herr)}</a>` : 'Partimos del Mapa de fricciones y construimos lo que tu empresa necesite.'; $('s-desc').textContent = S.desc;
  $('s-cta').innerHTML = esc(S.cta) + ' <span class="fl">→</span>';
  $('s-dato').innerHTML = S.dato ? `<p class="dato"><b>${esc(S.dato.n)}</b>${esc(S.dato.t)} Fuente: <a href="${esc(S.dato.u)}" target="_blank" rel="noopener">${esc(S.dato.f)}</a>.</p>` : '';
  $('s-pares').innerHTML = S.pares.map(([v,q,a],k) => `<div class="par"><div class="voz"><q>${esc(v)}</q><small>${esc(q)}</small></div><div class="flecha" aria-hidden="true">→</div><div class="arreglo"><small>Con el método</small><p>${esc(a)}</p><span class="decide"><span class="maq">Lo propone la IA</span><span class="hum">Decide ${esc(S.dec[k].toLowerCase())}</span></span></div></div>`).join('');
};
const elegir = i => {
  sectorActual = i;
  chips.querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i===i));
  pest.querySelectorAll('.pestana').forEach(b => b.setAttribute('aria-selected', +b.dataset.i===i));
  etiquetar();
  panel.classList.add('cambia'); setTimeout(() => { pintarSector(); panel.classList.remove('cambia'); }, reduce ? 0 : 230);
};
chips.addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) elegir(+b.dataset.i); });
pest.addEventListener('click', e => { const b = e.target.closest('.pestana'); if (b) elegir(+b.dataset.i); });
$('s-cta').addEventListener('click', () => { $('f-sector').value = SECT[sectorActual].form; });
etiquetar(); pintarSector();

/* ——— Filtro humano ——— */
const hoja = $('hoja'), inter = $('interruptor');
new IntersectionObserver((es,o) => es.forEach(e => { if (e.isIntersecting) { setTimeout(() => hoja.classList.add('filtrada'), 500); o.disconnect(); } }), {threshold:.45}).observe(hoja);
inter.addEventListener('click', () => { const on = inter.getAttribute('aria-pressed') !== 'true'; inter.setAttribute('aria-pressed', on); hoja.classList.toggle('filtrada', on); });
/* ——— Trabajador → Equipo → Empresa ——— */
const PIL = [
  {t:'Damos a cada puesto lo que necesita para dejar de pelearse con lo que no es su trabajo.', n:['Deja de copiar datos a mano y de buscar papeles.','Nadie espera a que otro le pase la información.','El cliente recibe respuesta antes, y bien.']},
  {t:'Formamos a cada persona hasta que domina lo nuevo. Capacitar, no solo instalar.', n:['Domina la herramienta desde el primer día.','Nadie depende de que una sola persona sepa cómo se hace.','El cambio se queda aunque nosotros nos vayamos.']},
  {t:'Que cada persona sienta que se la escucha y que su puesto se profesionaliza.', n:['Siente que su trabajo cuenta y que se le pregunta.','Los errores se cuentan en vez de esconderse.','La gente buena se queda. El empresario lo nota.']}
];
const nodos = [...document.querySelectorAll('.nodo')], selB = [...document.querySelectorAll('#selector button')], viaje = $('viaje');
let pT = [];
const verPilar = i => {
  selB.forEach(b => b.setAttribute('aria-pressed', +b.dataset.i===i));
  $('pilar-txt').textContent = PIL[i].t;
  pT.forEach(clearTimeout); pT = [];
  nodos.forEach(n => n.classList.remove('on'));
  if (!reduce && viaje.animate) viaje.animate([{left:'16.66%',opacity:1},{left:'83.33%',opacity:1},{left:'83.33%',opacity:0}],{duration:1500,easing:'cubic-bezier(.5,0,.3,1)'});
  nodos.forEach((n,k) => {
    const p = n.querySelector('p'); p.classList.add('cambia');
    pT.push(setTimeout(() => { p.textContent = PIL[i].n[k]; p.classList.remove('cambia'); n.classList.add('on'); }, reduce ? 0 : 120 + k*560));
  });
};
selB.forEach(b => b.addEventListener('click', () => verPilar(+b.dataset.i)));
nodos.forEach((n,k) => n.querySelector('p').textContent = PIL[0].n[k]);
$('pilar-txt').textContent = PIL[0].t;

/* ——— Ticket ——— */
const fmt = n => n.toLocaleString('es-ES',{maximumFractionDigits:0});
const rango = r => r.style.setProperty('--p', ((r.value-r.min)/(r.max-r.min)*100) + '%');
const calc = () => {
  const m = +$('r-min').value, p = +$('r-per').value, e = +$('r-eur').value;
  ['r-min','r-per','r-eur'].forEach(id => rango($(id)));
  $('o-min').innerHTML = m + '<small>min</small>'; $('o-per').innerHTML = p + '<small>pers.</small>'; $('o-eur').innerHTML = e + '<small>€/h</small>';
  const dia = m*p, anio = dia*220/60;
  $('t-dia').textContent = Math.floor(dia/60) + ' h ' + String(dia%60).padStart(2,'0') + ' min';
  $('t-sem').textContent = fmt(dia*5/60) + ' h';
  $('t-anio').textContent = fmt(anio) + ' h';
  $('t-eur').textContent = fmt(anio*e) + ' €';
  const meses = anio/160;
  $('t-equiv').textContent = '≈ ' + meses.toLocaleString('es-ES',{maximumFractionDigits:1}) + (Math.abs(meses-1) < .05 ? ' mes' : ' meses') + ' de una persona a jornada completa';
};
['r-min','r-per','r-eur'].forEach(id => $(id).addEventListener('input', calc)); calc();

/* ——— Método ——— */
const MET = [
  ['Escucha <em>desde dentro</em>','Pasamos tiempo con cada persona antes de proponer nada: entrevistas, días acompañando a cada puesto y una puesta en común con dirección. Así sale el Mapa de fricciones: dónde se pierde el tiempo, quién lo sufre y cuánto cuesta. Esa medida es la línea base con la que comparamos cada mes.','Semanas 1 y 2 · Entregable: Mapa de fricciones. Es tuyo aunque no sigas con nosotros','«¿Por dónde empiezo, si todo parece urgente?»'],
  ['Transforma <em>puesto a puesto</em>','Empezamos por lo que más tiempo devuelve. Cada persona recibe su Ficha de puesto: qué cambia en su día, cómo se usa y quién lo aprueba. Lo que ya funciona, se queda.','Semanas 3 a 6 · Entregable: Ficha de puesto, con formación','«¿Y si mi equipo no lo usa?»'],
  ['Crece <em>con tu equipo</em>','Cada mes comparamos con la línea base: horas devueltas, presupuestos enviados, citas confirmadas. Ajustamos lo que no funciona. La IA propone el siguiente paso y dice de dónde sale; decide una persona de tu equipo.','Cada mes · Entregable: Revisión mensual','«¿Cómo sé que ha funcionado?»']
];
const pasos = [...document.querySelectorAll('.paso')], vis = [...$('vis').children];
let paso = 0, auto = null, ckT = [];
const verPaso = i => {
  paso = i;
  pasos.forEach((b,k) => { b.setAttribute('aria-selected', k===i); b.classList.toggle('hecho', k<i); });
  $('progreso').style.setProperty('--w', (i*100/3) + '%');
  $('m-tit').innerHTML = MET[i][0]; $('m-txt').textContent = MET[i][1]; $('m-tag').textContent = MET[i][2]; $('m-preg').textContent = MET[i][3];
  vis.forEach((v,k) => v.classList.toggle('on', k===i));
};
pasos.forEach((b,i) => b.addEventListener('click', () => { clearInterval(auto); auto = 'parado'; verPaso(i); }));
verPaso(0);
const ioM = new IntersectionObserver(es => es.forEach(e => {
  if (auto === 'parado') return;
  if (e.isIntersecting && !auto && !reduce) auto = setInterval(() => verPaso((paso+1)%3), 6500);
  if (!e.isIntersecting && auto) { clearInterval(auto); auto = null; }
}), {threshold:.35});
ioM.observe($('metodo'));

/* ——— Aparición ——— */
document.querySelectorAll('.trazo path').forEach(p => p.style.setProperty('--l', Math.ceil(p.getTotalLength()+2)));
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), {threshold:.2});
document.querySelectorAll('.rv,.trazo,.barras').forEach(x => io.observe(x));
const ioC = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { verPilar(0); ioC.disconnect(); } }), {threshold:.5});
ioC.observe($('cadena'));

/* ——— Formulario ——— */
const form = $('pedir'), err = $('error');
form.addEventListener('submit', e => {
  e.preventDefault(); const f = form.elements;
  if (!f.nombre.value.trim() || !f.contacto.value.trim() || !f.sector.value) { err.textContent = 'Completa nombre, contacto y sector.'; return; }
  if (!f.rgpd.checked) { err.textContent = 'Necesitamos que aceptes la política de privacidad.'; return; }
  err.textContent = '';
  let msg = 'Hola, soy ' + f.nombre.value.trim() + ' (' + f.sector.value + (f.equipo.value ? ', equipo de ' + f.equipo.value + ' personas' : '') + '). Quiero reservar la conversación de 15 minutos.';
  if (f.tiempo.value.trim()) msg += '\nLo que más tiempo nos quita: ' + f.tiempo.value.trim();
  msg += '\nMi contacto: ' + f.contacto.value.trim();
  window.open('https://wa.me/34637207116?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  form.style.display = 'none'; $('enviado').style.display = 'block';
});

/* Barra móvil */
const barra = $('barra-movil'), contacto = $('contacto');
const vb = () => barra.classList.toggle('ver', scrollY > innerHeight*.9 && contacto.getBoundingClientRect().top > innerHeight*.6);
addEventListener('scroll', vb, {passive:true}); vb();
}
