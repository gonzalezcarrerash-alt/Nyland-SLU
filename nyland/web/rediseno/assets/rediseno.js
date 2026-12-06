/* Nyland Consulting · web (rediseño V1)
   Los formularios se envían a /api/enviar.php, el mismo que usa la web actual:
   diagnóstico -> email a contacto@nylandconsulting.es; guía -> lista de Brevo. */
(function () {
  var ENDPOINT = '/api/enviar.php';
  var EMAIL = 'contacto@nylandconsulting.es';

  var cab = document.getElementById('cabecera');
  addEventListener('scroll', function () { cab.classList.toggle('solid', scrollY > 40); }, { passive: true });
  document.getElementById('anio').textContent = new Date().getFullYear();

  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .15, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.rv,.velo,.regla,#telefono').forEach(function (el) { io.observe(el); });

  var resp = document.querySelector('.respuesta');
  document.querySelectorAll('.opciones button').forEach(function (b, i, all) {
    b.addEventListener('click', function () {
      all.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      resp.classList.remove('in'); void resp.offsetWidth; resp.classList.add('in');
      if (window.nylandEvento) window.nylandEvento('pregunta', { respuesta: b.textContent });
    });
  });

  function enviar(form, aviso) {
    var boton = form.querySelector('button[type=submit]');
    var texto = boton.innerHTML; boton.disabled = true; boton.textContent = 'Enviando…';
    var datos = new FormData(form); datos.set('rgpd', '1');
    return fetch(ENDPOINT, { method: 'POST', body: datos, headers: { 'Accept': 'application/json' } })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.ok && j.ok) { if (window.nylandLead) window.nylandLead(datos.get('tipo')); return true; }
        aviso.textContent = j.error || 'No hemos podido enviarlo. Escríbenos a ' + EMAIL + '.';
        return false;
      }); })
      .catch(function () { aviso.textContent = 'Sin conexión. Inténtalo de nuevo o escríbenos a ' + EMAIL + '.'; return false; })
      .finally(function () { boton.disabled = false; boton.innerHTML = texto; });
  }

  // Solicitar un diagnóstico
  var modal = document.getElementById('modal'), form = document.getElementById('form'),
      ok = document.getElementById('ok'), err = document.getElementById('ferror');
  document.querySelectorAll('.abrir').forEach(function (b) {
    b.addEventListener('click', function () { form.hidden = false; ok.hidden = true; err.textContent = ''; modal.showModal(); });
  });
  modal.querySelector('.cerrar').addEventListener('click', function () { modal.close(); });
  modal.addEventListener('click', function (e) { if (e.target === modal) modal.close(); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    if (!f.nombre.value.trim() || !f.contacto.value.trim()) { err.textContent = 'Necesitamos tu nombre y una forma de contactarte.'; return; }
    if (!f.rgpd.checked) { err.textContent = 'Acepta la política de privacidad para continuar.'; return; }
    err.textContent = '';
    enviar(form, err).then(function (bien) { if (bien) { form.hidden = true; ok.hidden = false; form.reset(); } });
  });

  // Guía gratuita
  var gf = document.getElementById('guiaForm'), gok = document.getElementById('guiaOk');
  gf.addEventListener('submit', function (e) {
    e.preventDefault(); gok.classList.remove('bien');
    var em = gf.elements.email.value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { gok.textContent = 'Revisa tu email, por favor.'; return; }
    if (!document.getElementById('guiaRgpd').checked) { gok.textContent = 'Necesitamos que aceptes la política de privacidad.'; return; }
    gok.textContent = '';
    enviar(gf, gok).then(function (bien) {
      if (bien) { gok.classList.add('bien'); gok.textContent = '¡Listo! Revisa tu correo: confirma tu email y recibirás la guía.'; gf.reset(); }
    });
  });
})();
