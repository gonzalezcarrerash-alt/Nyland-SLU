(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const eur = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €';
  // Tarifas de ejemplo por intervención (editables en la versión final desde el panel)
  const TARIFA = { consciente: 290, profunda: 350, general: 450 };
  const AJUSTE = { dental: 1, estetica: 1.1, endoscopia: 0.95, fertilidad: 1 };
  let sed = 'consciente';

  function costes() {
    const n = +$('cN').value;
    const acto = Math.round(TARIFA[sed] * AJUSTE[$('tClinica').value] / 5) * 5;
    const son = acto * n;
    const sueldo = (+$('sSueldo').value || 0) * (1 + (+$('sSS').value || 0) / 100) / 12;
    const pla = sueldo + (+$('sMat').value || 0) + (+$('sMed').value || 0) * n;
    const der = (+$('sHosp').value || 0) * n;
    return { n, acto, son, pla, der };
  }

  function pinta() {
    const c = costes();
    $('vN').textContent = c.n;
    $('pMes').innerHTML = eur(c.son) + '<small>/mes</small>';
    $('pActo').textContent = eur(c.acto) + ' por intervención · todo incluido';
    const max = Math.max(c.son, c.pla, c.der);
    const filas = [['Con SonCare', c.son, 'son'], ['En plantilla', c.pla, ''], ['Derivar', c.der, '']];
    $('miniComp').innerHTML = filas.map(f => `<div class="${f[2]}"><span>${f[0]}</span><i style="width:${Math.max(4, f[1] / max * 100)}%"></i><b>${eur(f[1])}</b></div>`).join('');
    $('cSon').textContent = eur(c.son) + '/mes';
    $('cPla').textContent = eur(c.pla) + '/mes';
    $('cDer').textContent = eur(c.der) + '/mes';
    const largos = [['Con SonCare', c.son, 'son'], ['Anestesiólogo en plantilla', c.pla, ''], ['Derivar a hospital', c.der, '']];
    $('grafico').innerHTML = largos.map(f => `<div class="barra ${f[2]}"><span>${f[0]}</span><div class="pista"><i style="width:${Math.max(3, f[1] / max * 100)}%"></i></div><b>${eur(f[1])}</b></div>`).join('');
    const ahorro = c.pla - c.son;
    const med = +$('sMed').value || 0; const equilibrio = Math.ceil((c.pla - med * c.n) / Math.max(1, c.acto - med));
    $('veredicto').textContent = ahorro > 0
      ? `Con ${c.n} intervenciones al mes, SonCare te ahorra ${eur(ahorro)} al mes frente a contratar (${eur(ahorro * 12)} al año) y ${eur(c.der - c.son)} frente a derivar.`
      : `A partir de unas ${equilibrio} intervenciones al mes, empieza a compensar tener anestesiólogo propio. Hasta entonces, SonCare es la opción más eficiente.`;
    $('resumen').innerHTML = `<b>Tu cálculo:</b> ${c.n} intervenciones al mes de ${$('tSed').querySelector('.on').textContent.toLowerCase()} · <b>${eur(c.son)}/mes</b>. Te lo enviamos por escrito.`;
  }
  $('tSed').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; sed = b.dataset.v; $('tSed').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); pinta(); });
  ['cN', 'tClinica', 'sSueldo', 'sSS', 'sMat', 'sMed', 'sHosp'].forEach(id => $(id).addEventListener('input', pinta));
  $('calcHero').addEventListener('submit', e => e.preventDefault());
  pinta();

  function ingresos() {
    const p = +$('cPres').value, no = +$('cNo').value, imp = +$('cImp').value;
    $('vPres').textContent = p; $('vNo').textContent = no; $('vImp').textContent = eur(imp);
    const trat = Math.round(p * no / 10 * 0.25 * 10) / 10;
    $('rTrat').textContent = trat.toLocaleString('es-ES');
    $('rEur').textContent = eur(trat * imp);
    const coste = trat * costes().acto;
    $('rNeto').textContent = `Coste de la sedación para esos tratamientos: ${eur(coste)} → te quedan ${eur(trat * imp - coste)} más al mes.`;
  }
  ['cPres', 'cNo', 'cImp'].forEach(id => $(id).addEventListener('input', ingresos));
  ingresos();

  $('form').addEventListener('submit', e => { e.preventDefault(); $('ok').hidden = false; });

  // Contadores y aparición suave al hacer scroll
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; const el = en.target; io.unobserve(el);
    if (el.dataset.cuenta !== undefined) {
      const fin = +el.dataset.cuenta, suf = el.dataset.suf || '', t0 = performance.now();
      const paso = t => { const k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(fin * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(paso); };
      requestAnimationFrame(paso);
    } else el.classList.add('visto');
  }), { threshold: .2 });
  document.querySelectorAll('[data-cuenta]').forEach(el => io.observe(el));
  document.querySelectorAll('section:not(.hero) .env > *').forEach(el => { el.classList.add('revela'); io.observe(el); });
  setTimeout(() => document.querySelectorAll('.revela').forEach(el => el.classList.add('visto')), 4000);
})();
