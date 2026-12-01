(function () {
  const $ = id => document.getElementById(id);
  const f = n => n.toLocaleString('es-ES');
  function calc() {
    const p = +$('cPres').value, no = +$('cNo').value, imp = +$('cImp').value;
    $('vPres').textContent = p; $('vNo').textContent = no; $('vImp').textContent = f(imp);
    const trat = Math.round(p * no / 10 * 0.25 * 10) / 10;
    $('rTrat').textContent = f(trat);
    $('rEur').textContent = f(Math.round(trat * imp)) + ' €';
  }
  ['cPres', 'cNo', 'cImp'].forEach(id => $(id).addEventListener('input', calc));
  calc();
  $('formGuia').addEventListener('submit', e => { e.preventDefault(); $('okGuia').hidden = false; });
  $('formContacto').addEventListener('submit', e => { e.preventDefault(); $('okContacto').hidden = false; });
})();
