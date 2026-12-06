/* Nyland · hilo 3D
   Tres líneas (Trabajador, Equipo, Empresa) que recorren toda la página.
   Cada sección oscura les da una forma: enredo → orden (portada), filtro humano (aro de oro),
   raíles en profundidad (sectores), estaciones del método, y convergencia en el cierre.
   Fuente original; se empaqueta con esbuild en assets/js/nyland-3d.js. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Vector3, CatmullRomCurve3, TubeGeometry,
  MeshStandardMaterial, Mesh, SphereGeometry, TorusGeometry, AmbientLight, DirectionalLight,
  PointLight, Color, MeshBasicMaterial, AdditiveBlending, SRGBColorSpace, ACESFilmicToneMapping
} from 'three';

(() => {
  const html = document.documentElement;
  const lienzo = document.getElementById('hilo3d');
  if (!lienzo) return;
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) { return; }
  if (!renderer.getContext()) return;
  html.classList.add('tres');

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const movil = () => innerWidth < 900;
  renderer.setPixelRatio(Math.min(devicePixelRatio, movil() ? 1.5 : 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const escena = new Scene();
  const camara = new PerspectiveCamera(35, 1, 0.1, 100);
  camara.position.set(0, 0, 11);

  escena.add(new AmbientLight(0xdfeee6, 0.55));
  const sol = new DirectionalLight(0xffffff, 1.6); sol.position.set(4, 6, 8); escena.add(sol);
  const contra = new DirectionalLight(0x96e1be, 0.9); contra.position.set(-6, -3, -4); escena.add(contra);
  const calido = new PointLight(0xd6b26c, 0, 9, 1.6); escena.add(calido);

  const grupo = new Group(); escena.add(grupo);

  /* ——— Formas ——— */
  const N = 8; // puntos de control por línea
  let semilla = 7;
  const azar = () => { semilla = (semilla * 16807) % 2147483647; return (semilla - 1) / 2147483646; };
  const formas = {};
  formas.caos = [0, 1, 2].map(() => Array.from({ length: N }, () => [(azar() - .5) * 4.6, (azar() - .5) * 3.4, (azar() - .5) * 3]));
  formas.orden = [0, 1, 2].map(i => Array.from({ length: N }, (_, k) => [-2.8 + k * 5.6 / (N - 1), (1 - i) * 0.95 + Math.sin(k * .9 + i) * .05, 0]));
  formas.filtro = [0, 1, 2].map(i => Array.from({ length: N }, (_, k) => {
    if (k < 3) return [-3.2 + k * 1.1, (azar() - .5) * 2.8, (azar() - .5) * 2.2];
    if (k === 3) return [-0.1, (1 - i) * 0.22, 0];
    if (k === 4) return [0.55, (1 - i) * 0.16, 0];
    return [0.55 + (k - 4) * 0.95, (1 - i) * 0.55, 0];
  }));
  formas.railes = [0, 1, 2].map(i => Array.from({ length: N }, (_, k) => {
    const t = k / (N - 1);
    return [-3.4 + t * 6.4, (1 - i) * (0.9 - t * 0.55) + Math.sin(t * 3.2) * .25, 2.2 - t * 7];
  }));
  const EST = [-2.1, 0, 2.1];
  formas.metodo = [0, 1, 2].map(i => Array.from({ length: N }, (_, k) => {
    const x = -3 + k * 6 / (N - 1);
    const cerca = Math.min(...EST.map(e => Math.abs(e - x)));
    const abre = Math.min(1, cerca / 1.05);
    return [x, (1 - i) * 0.85 * abre, Math.sin(k + i * 2) * 0.35 * abre];
  }));
    formas.cierre = [0, 1, 2].map(i => Array.from({ length: N }, (_, k) => {
    const t = k / (N - 1);
    return [-3 + t * 6.2, (1 - i) * 0.9 * (1 - t) ** 1.4, (1 - i) * 0.5 * (1 - t)];
  }));

  /* Dónde se coloca cada forma en pantalla (desplazamiento x en unidades de medio ancho visible) */
  const DESP = { caos: .42, orden: .42, filtro: -.02, railes: .5, metodo: .52, cierre: .56, oculto: .56 };
  // Ancla vertical: [borde de la sección, píxeles] → las líneas se desplazan con su sección
  const ANCLA = { caos: ['top', 'mitad'], orden: ['top', 'mitad'], filtro: ['bottom', -115], railes: ['top', 250], metodo: ['top', 272], cierre: ['top', 335], oculto: ['top', 0] };
  const ANCLA_MOVIL = { caos: ['top', .8], orden: ['top', .8], filtro: ['bottom', -80], railes: ['top', 0], metodo: ['top', 0], cierre: ['top', 300], oculto: ['top', 0] };
  const ESC = { caos: 1, orden: 1, filtro: 1, railes: .6, metodo: .55, cierre: .55, oculto: .55 };
  const OPAC = { caos: 1, orden: 1, filtro: .9, railes: .8, metodo: .8, cierre: 1, oculto: 0 };
  const OPAC_MOVIL = { caos: .55, orden: .55, filtro: .7, railes: 0, metodo: 0, cierre: .7, oculto: 0 };

  const COL = [0xF2F5F0, 0xB4CABD, 0x7FA392];
  const mats = COL.map(c => new MeshStandardMaterial({ color: c, roughness: .32, metalness: .15, transparent: true, emissive: new Color(c), emissiveIntensity: .12 }));
  const tubos = mats.map(m => { const t = new Mesh(new TubeGeometry(new CatmullRomCurve3([new Vector3(), new Vector3(1, 0, 0)]), 8, .04, 8), m); grupo.add(t); return t; });

  // Aro de oro: el filtro humano (oro = decisión de una persona)
  const aro = new Mesh(new TorusGeometry(0.62, 0.035, 20, 120), new MeshStandardMaterial({ color: 0xD6B26C, roughness: .25, metalness: .7, emissive: 0x6b4e1a, emissiveIntensity: .35, transparent: true, opacity: 0 }));
  aro.rotation.y = Math.PI / 2 - .75; aro.position.set(0.2, 0, 0); grupo.add(aro);

  // Estaciones del método
  const estaciones = EST.map(x => { const s = new Mesh(new SphereGeometry(0.13, 32, 16), new MeshStandardMaterial({ color: 0x96E1BE, roughness: .3, emissive: 0x2f7a58, emissiveIntensity: .4, transparent: true, opacity: 0 })); s.position.set(x, 0, 0); grupo.add(s); return s; });

  // Partículas que viajan por las líneas
  const partMat = new MeshBasicMaterial({ color: 0x96E1BE, transparent: true, opacity: .95, blending: AdditiveBlending, depthWrite: false });
  const partGeo = new SphereGeometry(0.045, 12, 8);
  const parts = Array.from({ length: 21 }, (_, n) => { const m = new Mesh(partGeo, partMat); grupo.add(m); return { m, l: n % 3, o: n / 21 }; });

  /* ——— Estado ——— */
  let actual = 'caos';
  let desde = formas.caos.map(l => l.map(p => p.slice()));
  let hacia = formas.caos;
  let k = 1, t0 = 0;
  const DUR = reduce ? 1 : 1500;
  const ir = nombre => {
    if (nombre === actual) return;
    desde = puntos.map(l => l.map(p => p.slice()));
    hacia = formas[nombre === 'oculto' ? 'cierre' : nombre]; actual = nombre; k = 0; t0 = performance.now();
  };
  let puntos = desde.map(l => l.map(p => p.slice()));
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  let desp = DESP.caos, opac = 0, aroO = 0, estO = 0, escala = 1;

  /* Portada: botón «Aplica el método» */
  let portadaOrden = false;
  const boton = document.getElementById('aplicar3d');
  const estado = document.getElementById('estado3d');
  if (boton) boton.addEventListener('click', () => {
    portadaOrden = !portadaOrden;
    boton.innerHTML = portadaOrden ? 'Ver cómo estaba <span class="fl">↺</span>' : 'Aplica el método <span class="fl">→</span>';
    if (estado) estado.textContent = portadaOrden ? 'Así queda cuando alguien pregunta.' : 'Así lo vive hoy tu equipo.';
    document.querySelector('.portada')?.classList.toggle('ordenada', portadaOrden);
    if (seccion === 'portada') ir(portadaOrden ? 'orden' : 'caos');
  });

  /* Qué sección manda */
  const MAPA = { portada: null, filtro: 'filtro', sectores: 'railes', metodo: 'metodo', contacto: 'oculto', pie: 'cierre' };
  const secs = [...document.querySelectorAll('[data-hilo]')];
  let seccion = 'portada', secEl = secs[0];
  const elegirSeccion = () => {
    const c = innerHeight * .5; let mejor = null, dist = 1e9;
    for (const s of secs) { const r = s.getBoundingClientRect(); if (r.top <= c && r.bottom >= c) { mejor = s; break; } const d = Math.min(Math.abs(r.top - c), Math.abs(r.bottom - c)); if (d < dist) { dist = d; mejor = s; } }
    if (!mejor) return;
    seccion = mejor.dataset.hilo; secEl = mejor;
    const f = MAPA[seccion] ?? (portadaOrden ? 'orden' : 'caos');
    ir(f);
  };
  addEventListener('scroll', elegirSeccion, { passive: true });

  /* Ratón */
  let mx = 0, my = 0, cx = 0, cy = 0;
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });

  const medir = () => {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false); camara.aspect = w / h; camara.updateProjectionMatrix();
  };
  addEventListener('resize', medir); medir(); elegirSeccion();

  const rehacer = (ahora) => {
    const e = ease(Math.min(1, k));
    const vivo = reduce ? 0 : 1;
    puntos = hacia.map((l, i) => l.map((p, j) => {
      const a = desde[i][j];
      const r = [a[0] + (p[0] - a[0]) * e, a[1] + (p[1] - a[1]) * e, a[2] + (p[2] - a[2]) * e];
      const caos = actual === 'caos' ? 1 : .25;
      r[1] += Math.sin(ahora / 1300 + j * 1.3 + i * 2) * .06 * caos * vivo;
      r[2] += Math.cos(ahora / 1700 + j + i) * .08 * caos * vivo;
      return r;
    }));
    const radio = movil() ? .05 : .042;
    return puntos.map((l, i) => {
      const curva = new CatmullRomCurve3(l.map(p => new Vector3(p[0], p[1], p[2])), false, 'catmullrom', .5);
      tubos[i].geometry.dispose();
      tubos[i].geometry = new TubeGeometry(curva, movil() ? 110 : 180, radio, 10, false);
      return curva;
    });
  };

  let visible = true;
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; });
  let curvas = rehacer(performance.now()), ultimo = performance.now();

  const bucle = ahora => {
    requestAnimationFrame(bucle);
    if (!visible) return;
    const dt = Math.max(0, Math.min(50, ahora - ultimo)); ultimo = ahora;
    if (k < 1) k = Math.min(1, (ahora - t0) / DUR);
    curvas = rehacer(ahora);

    // Colocación y opacidad
    const anchoVis = Math.tan((camara.fov / 2) * Math.PI / 180) * camara.position.z * camara.aspect;
    const objetivoDesp = movil() ? 0 : DESP[actual];
    desp += (objetivoDesp - desp) * .06;
    grupo.position.x = desp * anchoVis;
    const altoVis = Math.tan((camara.fov / 2) * Math.PI / 180) * camara.position.z;
    let objY = 0;
    if (secEl) {
      const rc = secEl.getBoundingClientRect(), vh = innerHeight;
      const [borde, v] = (movil() ? ANCLA_MOVIL : ANCLA)[actual];
      const px = v === 'mitad' ? Math.min(vh, rc.height) * .5 : (v > 0 && v < 1 ? vh * v : v);
      const Y = (borde === 'top' ? rc.top : rc.bottom) + px;
      objY = (vh / 2 - Y) * (2 * altoVis / vh) - camara.position.y * 0;
    }
    grupo.position.y += (objY - grupo.position.y) * (k < 1 ? .12 : .3);
    const escObj = movil() ? Math.min(1, anchoVis / 3.6) : ESC[actual];
    escala += (escObj - escala) * .06;
    grupo.scale.setScalar(escala);
    const objetivoOp = (movil() ? OPAC_MOVIL : OPAC)[actual];
    opac += (objetivoOp - opac) * .06;
    mats.forEach(m => m.opacity = opac);
    partMat.opacity = opac;
    aroO += ((actual === 'filtro' ? 1 : 0) - aroO) * .07;
    aro.material.opacity = aroO; aro.scale.setScalar(.6 + .4 * aroO); aro.visible = aroO > .01;
    calido.intensity = aroO * 6; calido.position.set(grupo.position.x + .2, 0, 1.2);
    estO += ((actual === 'metodo' ? 1 : 0) - estO) * .07;
    estaciones.forEach((s, i) => { s.material.opacity = estO; s.visible = estO > .01; s.scale.setScalar(.5 + .5 * estO + Math.sin(ahora / 600 + i) * .05 * estO); });
    if (!reduce) aro.rotation.z = Math.sin(ahora / 1800) * .12;

    // Partículas: atascadas en el caos, fluidas en el orden
    const fluido = actual === 'caos' ? .25 : 1;
    parts.forEach(p => {
      const atasco = actual === 'caos' ? (.5 + .5 * Math.sin(ahora / 500 + p.l * 2 + p.o * 6)) : 0;
      p.o = (p.o + dt * .00009 * fluido * (1 - atasco * .85) * (reduce ? 0 : 1)) % 1;
      const q = curvas[p.l].getPointAt(p.o); p.m.position.copy(q);
    });

    // Cámara con un poco de paralaje
    cx += (mx - cx) * .04; cy += (my - cy) * .04;
    camara.position.x = cx * 1.4; camara.position.y = -cy * .9;
    camara.lookAt(grupo.position.x * .35, 0, 0);
    grupo.rotation.y = (actual === 'railes' ? -.35 : actual === 'caos' ? .18 : 0) + cx * .25;
    grupo.rotation.x = cy * .12;

    renderer.render(escena, camara);
  };
  requestAnimationFrame(bucle);
})();
