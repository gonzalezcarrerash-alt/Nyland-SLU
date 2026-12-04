(function(){
  'use strict';
  const D = JSON.parse(document.getElementById('datos').textContent);
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  let estados = {}; try { estados = JSON.parse(localStorage.getItem('radar-nyland') || '{}'); } catch (e) {}
  const guarda = () => { try { localStorage.setItem('radar-nyland', JSON.stringify(estados)); } catch (e) {} };
  const zonas = [...new Set(D.map(x => x.z.split('/')[0].trim()))].sort();
  $('fZona').innerHTML = '<option value="">Todas las zonas</option>' + zonas.map(z => `<option>${esc(z)}</option>`).join('');
  const top = D.filter(x => x.p >= 75).length;
  $('rTotal').textContent = D.length; $('rTop').textContent = top;
  $('rVisita').textContent = D.filter(x => x.c === 'Visita').length; $('rLlamada').textContent = D.filter(x => x.c === 'Llamada').length;
  function guion(x) {
    return `<b>Llamada (2 min):</b> «Hola, soy Héctor, de Nyland Consulting, de aquí cerca, en Calafell. ¿Me pasas con quien lleva la gestión de ${esc(x.n)}? … Te llamo por una pregunta rápida: ${esc(x.g)} … Te propongo 15 minutos esta semana para que me cuentes cómo trabajáis y te digo con sinceridad si podemos ayudaros. ¿Jueves o viernes?»<br><b>Si no está quien decide:</b> pregunta su nombre y la mejor hora, y «¿qué día se os hace más cuesta arriba?».<br><b>Correo:</b> solo después de hablar con ellos o si piden información (modelos en correos-leads-espana.md).`;
  }
  function pinta() {
    const z = $('fZona').value, s = $('fSector').value, c = $('fCanal').value, t = $('fTexto').value.toLowerCase(), oc = $('fOcultar').checked;
    const l = D.filter(x => (!z || x.z.startsWith(z)) && (!s || x.s.toLowerCase().includes(s)) && (!c || x.c === c) && (!t || x.n.toLowerCase().includes(t)) && (!oc || !['Cita agendada', 'No interesa'].includes(estados[x.n])));
    $('lista').innerHTML = l.map((x, i) => `<article class="tj ${['Cita agendada','No interesa'].includes(estados[x.n]) ? 'hecho' : ''}" data-n="${esc(x.n)}">
      <div class="punt" style="--p:${x.p}"><span>${x.p}</span></div>
      <div><h3>${i + 1}. ${esc(x.n)}</h3><div class="meta">${esc(x.z)} · ${esc(x.s)} · ~${x.km} km de Calafell</div>
        <span class="chip ${x.c === 'Llamada' ? 'll' : ''}">${x.c === 'Visita' ? '🚶 Visita' : '📞 Llamada'}</span>${x.pr ? `<span class="chip">Prioridad ${esc(x.pr)}</span>` : ''}
        <ul class="motivos">${x.m.map(m => `<li>${esc(m)}</li>`).join('')}</ul>
        ${x.tel ? `<div class="meta">📞 ${x.tel.split(' · ').map(t => `<a href="tel:+34${t.replace(/\s/g, '')}">${esc(t)}</a>`).join(' · ')}${x.mail ? ` · ✉️ ${esc(x.mail)}` : ''}${x.nota ? `<br><small>${esc(x.nota)}</small>` : ''}</div>` : ''}
        <div class="gancho"><b>Frase de apertura</b>${esc(x.g)}</div></div>
      <div class="acc"><a class="btn" href="${x.maps}" target="_blank" rel="noopener">📍 Teléfono y dirección</a>
        <button class="btn sec" data-g>📝 Guion</button>
        <select class="estado" data-e><option>Sin contactar</option><option>Llamado, sin respuesta</option><option>Hablé con recepción</option><option>Hablé con dirección</option><option>Cita agendada</option><option>No interesa</option></select></div>
      <div class="guion">${guion(x)}</div></article>`).join('') || '<p>No hay clínicas con estos filtros.</p>';
    document.querySelectorAll('[data-e]').forEach(sel => { const n = sel.closest('.tj').dataset.n; if (estados[n]) sel.value = estados[n]; });
  }
  ['fZona','fSector','fCanal','fTexto','fOcultar'].forEach(id => $(id).addEventListener('input', pinta));
  $('lista').addEventListener('click', e => { if (e.target.closest('[data-g]')) e.target.closest('.tj').classList.toggle('abierto'); });
  $('lista').addEventListener('change', e => { const s = e.target.closest('[data-e]'); if (!s) return; estados[s.closest('.tj').dataset.n] = s.value; guarda(); pinta(); });
  pinta();
})();
