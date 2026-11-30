/* ============================================================================
   EL CABELLO QUE SE MUEVE · la firma de SUITE (WebGL, sin librerías)
   La foto de portada se pinta en la tarjeta gráfica y SOLO la melena se mueve:
   - assets/img/portada-movimiento.png dice cuánto se mueve cada zona (herramientas/preparar-cabello.py):
     las puntas al vuelo mucho, la raíz casi nada; la espalda, la bata y el fondo, nada (no se deforma el cuerpo);
   - ondas que nacen en la cabeza y viajan a las puntas, con «ruido» para que cada mechón vaya a su aire,
     luz que sube y baja con las ondas (volumen) y un brillo dorado que recorre el pelo;
   - profundidad: con el ratón, la melena (delante) se desplaza un poco más que el fondo; además lo «sopla»;
   - al bajar (salida, 0 → 1) la melena se desliza con el viento y se deshace en una estela sedosa;
   - se mueve SOLA, siempre: el scroll no hace falta para nada y nunca se frena.
   Respaldo: con «reducir movimiento» o ?movimiento=0, foto quieta; sin WebGL, con ahorro de datos, en equipos con
   poca memoria o si va a tirones (menos de ~24 imágenes por segundo), la foto «respira» solo con CSS (.ligero).
   ============================================================================ */
import { reducido, tactil } from '../nucleo/movimiento.js?v=202611301914';
import { t } from '../nucleo/i18n.js?v=202611301914';

const VERT = `attribute vec2 aPos; varying vec2 vUv; void main() { vUv = aPos * .5 + .5; gl_Position = vec4(aPos, 0., 1.); }`;
const FRAG = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 vUv;
uniform sampler2D uFoto, uPeso;
uniform vec2 uRes, uTam, uFoco, uRaton, uProf;
uniform float uT, uViento, uRatonF, uZoom, uSalida;
const vec2 CABEZA = vec2(.628, -.04);
float azar(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float ruido(vec2 p) { vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
  return mix(mix(azar(i), azar(i + vec2(1., 0.)), u.x), mix(azar(i + vec2(0., 1.)), azar(i + vec2(1., 1.)), u.x), u.y); }
void main() {
  vec2 p = vec2(vUv.x, 1. - vUv.y);
  float esc = max(uRes.x / uTam.x, uRes.y / uTam.y) * uZoom;
  vec2 tam = uTam * esc, uv = (p * uRes - (uRes - tam) * uFoco) / tam;
  float w = texture2D(uPeso, uv).r, asp = uTam.x / uTam.y;
  vec2 d = uv - CABEZA; d.x *= asp;
  float r = length(d), ang = atan(d.y, d.x);
  vec2 dir = d / max(r, 1e-4), per = vec2(-dir.y, dir.x);
  // Ondas de la cabeza a las puntas + ruido orgánico + fuerza distinta para cada mechón
  float onda = sin(r * 9. - uT * 1.6) + .5 * sin(r * 17. - uT * 2.4 + 1.7);
  float org = ruido(vec2(r * 5. - uT * .7, ang * 6.)) * 2. - 1.;
  float mechon = ruido(vec2(ang * 22., r * 2. - uT * .35));
  float fuerza = (.0036 + .0052 * uViento) * w * (.5 + mechon);
  vec2 desp = per * (onda * .65 + org * .9) * fuerza;
  desp += dir * sin(r * 6. - uT * 1.1 + org) * .0022 * w * uViento;
  // Profundidad: la melena sigue al ratón algo más que el fondo
  desp += uProf * (.004 * w - .0015);
  // El ratón sopla: aparta el pelo que tiene cerca
  vec2 dm = uv - uRaton; dm.x *= asp;
  desp += dm / max(length(dm), 1e-3) * exp(-dot(dm, dm) * 26.) * .016 * uRatonF * w;
  // Al bajar, la melena se recoge con el viento (las puntas se van; nunca arrastra la piel)
  desp.x += uSalida * w * (.012 + .024 * r);
  desp.x /= asp;
  vec2 q = clamp(uv - desp, 0., 1.);
  vec3 col = texture2D(uFoto, q).rgb;
  if (uSalida > .02) {
    vec3 acc = col; float paso = uSalida * w * .007;
    for (int k = 1; k < 6; k++) acc += texture2D(uFoto, clamp(q - vec2(paso * float(k), -paso * .25 * float(k)), 0., 1.)).rgb;
    col = mix(col, acc / 6., clamp(uSalida * 1.2, 0., .5) * w);
  }
  col *= 1. + .07 * onda * w;
  float brillo = pow(max(0., sin(r * 12. - uT * 1.8 + onda * .6 + org)), 14.) * w;
  col += brillo * vec3(.30, .22, .12) * (.6 + .4 * uViento);
  gl_FragColor = vec4(col, 1.);
}`;

const cargar = src => new Promise((ok, mal) => { const i = new Image(); i.decoding = 'async'; i.onload = () => ok(i); i.onerror = mal; i.src = src; });

export function montarCabello(caja, { peso = 'assets/img/portada-movimiento.png', foco = [.5, .5], focoMovil = [.47, .5], boton = null } = {}) {
  const img = caja.querySelector('img');
  const quieto = reducido || new URLSearchParams(location.search).get('movimiento') === '0';
  let pausado = false, salida = 0, modo = 'webgl';
  const ctl = { pausar(si) { pausado = si; pintarBoton(); arrancar(); }, salida(v) { salida = v; } };

  // Pausa (accesibilidad: lo que se mueve solo más de 5 s se tiene que poder parar).
  // El texto va en un <span data-t>: el cambio de idioma lo traduce. Dice lo que hará el botón.
  const etq = boton?.querySelector('[data-t]');
  function pintarBoton() {
    if (!boton) return;
    boton.classList.toggle('pausado', pausado); caja.classList.toggle('parado', pausado);
    if (etq) { etq.dataset.t = pausado ? 'p_movimiento_on' : 'p_movimiento'; etq.textContent = t(etq.dataset.t); }
  }
  if (boton) boton.addEventListener('click', () => ctl.pausar(!pausado));
  if (!img || quieto) { if (boton) boton.hidden = true; return ctl; }

  // Respaldo ligero (solo CSS)
  function ligero() { modo = 'ligero'; caja.classList.remove('vivo'); caja.classList.add('ligero'); pintarBoton(); }
  const c = navigator.connection || {};
  if (c.saveData || (navigator.deviceMemory && navigator.deviceMemory < 4)) { ligero(); return ctl; }

  const lienzo = document.createElement('canvas');
  lienzo.className = 'cabello-lienzo'; lienzo.setAttribute('aria-hidden', 'true');
  const gl = lienzo.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false, preserveDrawingBuffer: false, powerPreference: 'low-power' });
  if (!gl) { ligero(); return ctl; }

  const sombreador = (tipo, src) => { const s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const prog = gl.createProgram();
  try { gl.attachShader(prog, sombreador(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, sombreador(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(prog); }
  catch (e) { console.warn('Cabello: versión ligera', e); ligero(); return ctl; }
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, 'aPos'); gl.enableVertexAttribArray(aPos); gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(prog, n);
  const u = Object.fromEntries(['uRes', 'uTam', 'uFoco', 'uRaton', 'uProf', 'uT', 'uViento', 'uRatonF', 'uZoom', 'uSalida', 'uFoto', 'uPeso'].map(n => [n, U(n)]));
  const textura = (unidad, imagen) => {
    gl.activeTexture(gl.TEXTURE0 + unidad); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imagen);
  };

  // Estado: viento (base que va y viene + rachas al bajar), ratón, profundidad y visibilidad
  let zoom = 1.04, ancho = 0, alto = 0, t0 = performance.now(), raf = 0, visible = false, listo = false;
  let racha = 0, ratonF = 0, raton = [-9, -9], prof = [0, 0], profObj = [0, 0], ultimoY = scrollY, ultimoT = performance.now();
  let previo = 0, cuadros = 0, lentos = 0;
  const focoActual = () => (matchMedia('(max-width: 760px)').matches ? focoMovil : foco);
  const tamFoto = [1672, 941];

  function medir() {
    // Tamaño sin transformaciones (la entrada y el arco hacen zoom a la caja y no hay que rehacer el lienzo)
    const cw = caja.clientWidth, ch = caja.clientHeight, dpr = Math.min(devicePixelRatio || 1, 1.5);
    const escala = Math.min(dpr, 2000 / Math.max(1, cw));
    const w = Math.max(1, Math.round(cw * escala)), h = Math.max(1, Math.round(ch * escala));
    if (w !== ancho || h !== alto) { ancho = lienzo.width = w; alto = lienzo.height = h; gl.viewport(0, 0, w, h); }
  }
  // Del punto de la pantalla al punto de la foto (el mismo encuadre «cover» que el sombreador)
  function aFoto(x, y) {
    const r = caja.getBoundingClientRect(), f = focoActual();
    const esc = Math.max(r.width / tamFoto[0], r.height / tamFoto[1]) * zoom;
    const tw = tamFoto[0] * esc, th = tamFoto[1] * esc;
    return [((x - r.left) - (r.width - tw) * f[0]) / tw, ((y - r.top) - (r.height - th) * f[1]) / th];
  }

  function pintar(ahora) {
    raf = 0;
    if (!visible || pausado || document.hidden || !listo || modo !== 'webgl') return;
    // ¿Va a tirones? Se miden los cuadros 15-75 (sin contar pausas largas): si van lentos, versión ligera
    const dt = ahora - previo; previo = ahora; cuadros++;
    if (cuadros > 15 && cuadros <= 75 && dt < 500 && dt > 42) lentos++;
    if (cuadros === 75 && lentos > 30) { lienzo.remove(); ligero(); return; }
    medir();
    const s = (ahora - t0) / 1000;
    racha *= .94; ratonF *= .965;
    prof[0] += (profObj[0] - prof[0]) * .05; prof[1] += (profObj[1] - prof[1]) * .05;
    const viento = .55 + .25 * Math.sin(s * .35) + .12 * Math.sin(s * 1.1) + Math.min(1.2, racha);
    zoom = 1.04 + .012 * Math.sin(s * .18);                          // una respiración muy lenta, de cine
    const f = focoActual();
    gl.uniform2f(u.uRes, ancho, alto); gl.uniform2f(u.uTam, tamFoto[0], tamFoto[1]); gl.uniform2f(u.uFoco, f[0], f[1]);
    gl.uniform2f(u.uRaton, raton[0], raton[1]); gl.uniform1f(u.uRatonF, ratonF); gl.uniform2f(u.uProf, prof[0], prof[1]);
    gl.uniform1f(u.uZoom, zoom); gl.uniform1f(u.uT, s); gl.uniform1f(u.uViento, viento); gl.uniform1f(u.uSalida, salida);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (!caja.classList.contains('vivo')) caja.classList.add('vivo');
    raf = requestAnimationFrame(pintar);
  }
  function arrancar() { if (!raf && visible && !pausado && listo && !document.hidden && modo === 'webgl') { previo = performance.now(); raf = requestAnimationFrame(pintar); } }

  Promise.all([cargar(img.currentSrc || img.src), cargar(peso)]).then(([foto, mapa]) => {
    tamFoto[0] = foto.naturalWidth; tamFoto[1] = foto.naturalHeight;
    textura(0, foto); textura(1, mapa);
    gl.uniform1i(u.uFoto, 0); gl.uniform1i(u.uPeso, 1);
    caja.appendChild(lienzo); t0 = performance.now(); listo = true; arrancar();
  }).catch(e => { console.warn('Cabello: no se pudo cargar', e); ligero(); });

  // Solo se dibuja mientras se ve
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) arrancar(); }, { rootMargin: '10% 0px' }).observe(caja);
  document.addEventListener('visibilitychange', arrancar);
  // Ratón (en el móvil no hay): sopla y da profundidad
  if (!tactil) {
    caja.closest('section').addEventListener('pointermove', e => {
      raton = aFoto(e.clientX, e.clientY); ratonF = Math.min(1, ratonF + .08);
      profObj = [(e.clientX / innerWidth - .5) * 2, (e.clientY / innerHeight - .5) * 2];
    }, { passive: true });
    caja.closest('section').addEventListener('pointerleave', () => { profObj = [0, 0]; });
  }
  // Al bajar, una racha de viento según la velocidad (solo se LEE el scroll)
  addEventListener('scroll', () => {
    const ahora = performance.now(), v = Math.abs(scrollY - ultimoY) / Math.max(16, ahora - ultimoT);
    racha = Math.min(1.2, racha + v * .35); ultimoY = scrollY; ultimoT = ahora;
  }, { passive: true });
  lienzo.addEventListener('webglcontextlost', e => { e.preventDefault(); listo = false; lienzo.remove(); ligero(); });
  pintarBoton();
  return ctl;
}
