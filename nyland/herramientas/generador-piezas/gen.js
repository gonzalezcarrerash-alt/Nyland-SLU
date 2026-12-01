(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const sel = { etapa: 'tofu', formula: 'pas', formato: 'imagen' };
  const ETAPA = {
    tofu: { nombre: 'Atraer (TOFU)', img: 'una pregunta o dato grande que el dueño reconoce, con una metáfora visual sencilla', msg: 'nombrar un problema que el dueño vive pero no tiene medido', cta: 'Comenta {palabra} y te enviamos {regalo}', regalo: 'la guía «5 preguntas para hacerle mañana a tu equipo»', palabra: 'MIÉRCOLES',
      ganchos: ['¿Qué día de la semana se le hace cuesta arriba a tu clínica?', 'Tu marca no es tu logo: es cómo contesta tu recepción un miércoles a las 13:47.', 'Nadie te dice por qué tu equipo rinde menos un día concreto de la semana.', 'Si diriges una clínica, pregúntale esto mañana a tu equipo.', 'Tu clínica no tiene un problema de pacientes. Tiene un problema de miércoles.'] },
    mofu: { nombre: 'Convencer (MOFU)', img: 'un antes y después o la demo en un móvil, con el proceso en 3 pasos', msg: 'cómo se resuelve el problema y por qué funciona', cta: 'Mira la demo con datos de ejemplo', regalo: 'la demo de su especialidad', palabra: 'DEMO',
      ganchos: ['Un presupuesto sin seguimiento casi nunca es un no: es un «se me pasó».', 'Mira lo que pasa cuando tu clínica contesta a todos los pacientes a tiempo.', 'Con IA vs sin IA: el mismo martes en recepción.', 'Tu recepción no necesita trabajar más. Necesita trabajar distinto.'] },
    bofu: { nombre: 'Cerrar (BOFU)', img: 'un caso real con permiso, o una objeción frecuente con su respuesta', msg: 'por qué nosotros y por qué ahora, sin presión', cta: 'Pide tu diagnóstico de 15 minutos', regalo: '', palabra: 'DIAGNÓSTICO',
      ganchos: ['Antes de contratar otra recepcionista, mira esto.', '15 minutos para saber dónde se le escapa el tiempo a tu clínica.', 'Lo que siempre encontramos al escuchar a todo el equipo de una clínica.'] }
  };
  const FORMULA = {
    pas: ['PAS', 'Problema → Agitación → Solución'], aida: ['AIDA', 'Atención → Interés → Deseo → Acción'], adp: ['Antes · Después · Puente', 'Cómo está hoy → cómo podría estar → cómo llegar'],
    '4p': ['Las 4P', 'Problema → Promesa → Prueba → Propuesta'], hlc: ['Historia · Lección · CTA', 'Una escena real → lo que enseña → qué hacer'], mv: ['Mito · Verdad', 'La creencia equivocada → la verdad → el siguiente paso']
  };
  let iGancho = 0;
  const v = id => $(id).value.trim();

  function marcaTxt() {
    return v('marca') === 'nyland' ? 'Marca Nyland Consulting: verde bosque #1C3A2E, oro #D6B26C, menta #96E1BE, marfil #F2F5F0; tipografía serif elegante para titulares; lema «Forja tu identidad empresarial».' : `Marca del cliente: ${v('marcaCliente') || '[nombre y colores del cliente]'}.`;
  }
  function opcionales() {
    const o = [];
    if (v('subtitulo')) o.push(`Subtítulo: ${v('subtitulo')}`);
    if (v('cifra')) o.push(`Cifra protagonista (real): ${v('cifra')}`);
    if (v('puntos')) o.push('Puntos: ' + v('puntos').split(';').map(s => s.trim()).filter(Boolean).join(' · '));
    if (v('caso')) o.push(`Caso de cliente (con permiso): ${v('caso')}`);
    if (v('frase')) o.push(`Frase textual del cliente: «${v('frase')}»`);
    if (v('objecion')) o.push(`Objeción y respuesta: ${v('objecion')}`);
    return o;
  }
  function ctaFinal() {
    return v('cta').replace('{palabra}', v('palabra') || '…').replace('{regalo}', v('regalo') || 'el recurso');
  }

  function generar() {
    const e = ETAPA[sel.etapa], f = FORMULA[sel.formula], op = opcionales();
    const base = `Servicio: ${v('servicio')}\nPúblico: dueños y gerentes de ${v('nicho')}\nEtapa: ${e.nombre} · mensaje: ${e.msg}\nFórmula de copy: ${f[0]} (${f[1]})\nGancho: ${v('gancho')}\nCTA: ${ctaFinal()}\n${op.length ? op.join('\n') + '\n' : ''}${marcaTxt()}\nReglas: español de España, frases cortas, sin tecnicismos, sin cifras ni testimonios inventados.`;
    let p = '', p2 = '';
    if (sel.formato === 'imagen') {
      p = `Crea una imagen para Instagram de 1080×1350 px.\n\n${base}\n\nComposición: ${e.img}. El gancho como titular grande y legible en la parte superior, máximo 12 palabras. ${op.length ? 'Incluye los datos opcionales de forma limpia, sin saturar.' : ''} Un único elemento visual protagonista, mucho aire, aspecto editorial y profesional, nada de estética genérica de IA. CTA corto en la parte inferior.`;
      p2 = `Ahora escribe el texto del post para acompañar esta imagen.\n- Primera línea: el gancho «${v('gancho')}».\n- Desarrolla con la fórmula ${f[0]} (${f[1]}) en 4-6 frases cortas.\n- Termina con: ${ctaFinal()}.\n- 3-6 hashtags del sector en español. Tono cercano y en plural (hablamos como equipo).`;
    } else if (sel.formato === 'carrusel') {
      p = `Usa la skill carrusel-studio para crear un carrusel de 8 slides (1080×1350).\n\nDatos de marca: qué hacemos en una frase: ${v('servicio')} para ${v('nicho')}. Promesa: forjar su identidad empresarial escuchando al equipo. Diferencia: primero escuchamos, luego automatizamos. Adjetivos: humano, claro, elegante, directo.\n\n${base}\n\nEstructura: 1 gancho · 2 el problema · 3-6 desarrollo con la fórmula ${f[0]} · 7 la solución o prueba · 8 CTA «${ctaFinal()}». Usa mis fotos adjuntas si las hay. Entrega también el texto del post.`;
    } else if (sel.formato === 'video') {
      p = `Escribe el guion de un Reel o anuncio vertical de 30-40 segundos.\n\n${base}\n\nDevuélvelo como tabla con columnas: Tiempo · Qué se dice · Texto en pantalla (2-5 palabras) · Qué se ve (plano, a cámara o recurso).\nBloques: 0-3 s gancho · 3-25 s desarrollo con ${f[0]} · 25-35 s CTA. Después, el texto del anuncio para Meta (texto principal, título, descripción y botón).`;
    } else {
      p = `[ESCENA] ${v('escena')}. Estilo grabado con móvil, natural y creíble, plano medio, mirada a cámara.\nGancho (0-3 s): «${v('gancho')}». Tono: ${v('tono')}.\nMensaje (3-22 s): ${e.msg}; sigue la fórmula ${f[0]} (${f[1]}) en primera persona, con frases cortas y una solución simple: ${v('servicio')}.\nCierre (22-30 s): recomendación sincera y CTA: «${ctaFinal()}».\nFormato vertical 9:16, subtítulos grandes, sin logos ni texto inventado en pantalla.\n${marcaTxt()}`;
    }
    $('prompt').textContent = p;
    $('segundo').hidden = !p2; $('prompt2').textContent = p2;
  }

  function aplicarEtapa(primera) {
    const e = ETAPA[sel.etapa];
    $('notaEtapa').textContent = `Imagen: ${e.img}. Mensaje: ${e.msg}.`;
    iGancho = 0; $('gancho').value = e.ganchos[0];
    if (!primera || !$('cta').value) { $('cta').value = e.cta; $('regalo').value = e.regalo; $('palabra').value = e.palabra; }
  }
  document.querySelectorAll('.chips').forEach(g => g.addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    sel[g.dataset.grupo] = b.dataset.v; g.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    if (g.dataset.grupo === 'etapa') aplicarEtapa();
    if (g.dataset.grupo === 'formula') $('notaFormula').textContent = FORMULA[sel.formula][1];
    $('extraUgc').hidden = sel.formato !== 'ugc';
    generar();
  }));
  $('otroGancho').onclick = () => { const g = ETAPA[sel.etapa].ganchos; iGancho = (iGancho + 1) % g.length; $('gancho').value = g[iGancho]; generar(); };
  $('marca').onchange = () => { document.body.classList.toggle('cliente', v('marca') === 'cliente'); generar(); };
  document.querySelectorAll('input,select').forEach(el => el.addEventListener('input', generar));
  const copia = (id, b) => { navigator.clipboard.writeText($(id).textContent).then(() => { b.textContent = '¡Copiado!'; setTimeout(() => b.textContent = 'Copiar', 1500); }); };
  $('copiar').onclick = e => copia('prompt', e.target); $('copiar2').onclick = e => copia('prompt2', e.target);
  $('notaFormula').textContent = FORMULA.pas[1];
  aplicarEtapa(true); generar();
})();
