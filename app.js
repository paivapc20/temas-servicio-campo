'use strict';
const $ = s => document.querySelector(s);
const vista = $('#vista');
const leer = (k, d) => { try { return JSON.parse(localStorage.getItem('tsc_' + k)) ?? d; } catch { return d; } };
const guardar = (k, v) => { try { localStorage.setItem('tsc_' + k, JSON.stringify(v)); } catch {} };
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const fecha = ms => new Date(ms).toLocaleDateString('es', {day:'numeric', month:'short', year:'numeric'});
const externo = (url, texto, clase = 'btn') => `<a class="${clase}" href="${url}" target="_blank" rel="noopener">${texto}</a>`;

function inicio() {
  const vistos = leer('vistos', {});
  vista.innerHTML = `
  <article class="principal">
    <span class="etiqueta">Guía para la reunión</span>
    <h2>${PRINCIPAL.titulo}</h2>
    <ul>${PRINCIPAL.puntos.map(p => `<li>${p}</li>`).join('')}</ul>
    <p class="ref">Texto base: ${PRINCIPAL.texto}</p>
    <div class="fila"><button class="primario" id="sugerir">Sugerir tema para hoy</button>${externo(PRINCIPAL.url, 'Leer en jw.org')}</div>
  </article>
  <input class="buscador" id="q" type="search" placeholder="Buscar tema, texto o palabra…" aria-label="Buscar tema">
  <div class="rejilla" id="lista"></div>`;
  const pintar = () => {
    const q = norm($('#q').value.trim());
    // Coincide desde el inicio de palabra ("ateo" no debe encontrar "Mateo")
    const re = new RegExp('(^|[^a-z0-9])' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const hay = TEMAS.filter(t => !q || re.test(norm(JSON.stringify([t.titulo, t.sub, t.tarjetas.map(c => [c.t, c.r, c.i, c.p, c.x])]))));
    $('#lista').innerHTML = hay.map(t => `<a class="tema" href="#${t.id}"><span class="ico" aria-hidden="true">${t.ico}</span><span>
      <h3>${t.titulo}</h3><p class="sub">${t.sub}</p>${vistos[t.id] ? `<span class="visto">✓ Considerado el ${fecha(vistos[t.id])}</span>` : ''}</span></a>`).join('')
      || `<p>No hay coincidencias. ${externo('https://wol.jw.org/es/wol/s/r4/lp-s?q=' + encodeURIComponent($('#q').value), 'Buscar en la Biblioteca en línea')}</p>`;
  };
  $('#q').addEventListener('input', pintar);
  // Elige al azar entre los temas nunca considerados o considerados hace más tiempo
  $('#sugerir').onclick = () => {
    const min = Math.min(...TEMAS.map(t => vistos[t.id] || 0));
    const op = TEMAS.filter(t => (vistos[t.id] || 0) === min);
    location.hash = op[Math.floor(Math.random() * op.length)].id;
  };
  pintar();
}

function tema(t) {
  const vistos = leer('vistos', {}), notas = leer('notas', {});
  vista.innerHTML = `
  <a class="btn" href="#">← Todos los temas</a>
  <h2 style="margin-top:1rem">${t.ico} ${t.titulo}</h2>
  <p class="sub">${t.sub}</p>
  <div class="fila"><button class="primario" id="marcar"></button></div>
  <div class="rejilla" style="margin-top:1rem">${t.tarjetas.map(c => `
    <article class="tarjeta">
      <div><h3>${c.t}</h3><p class="ref">${c.ref}</p></div>
      <span class="etiqueta">${c.leido ? 'Resumen' : 'Orientación: ábralo y léalo antes'}</span>
      <p>${c.r}</p>
      <ul>${c.i.map(x => `<li>${x}</li>`).join('')}</ul>
      <p class="pregunta">${c.p}</p>
      ${c.x ? `<p class="ref">📖 ${c.x}</p>` : ''}
      <div class="fila">${externo(c.u, 'Abrir en jw.org', 'btn primario')}<button data-compartir="${esc(c.t)}" data-url="${c.u}">Compartir</button></div>
    </article>`).join('')}</div>
  <h3 style="margin-top:1.4rem">Buscar más información</h3>
  <div class="fila">
    ${externo('https://wol.jw.org/es/wol/s/r4/lp-s?q=' + encodeURIComponent(t.buscar), 'Biblioteca en línea')}
    ${externo('https://www.jw.org/es/b%C3%BAsquedas/?q=' + encodeURIComponent(t.buscar), 'jw.org')}
  </div>
  <h3 style="margin-top:1.4rem">Mis notas</h3>
  <textarea id="notas" placeholder="Puntos, textos o experiencias para este tema" aria-label="Mis notas">${esc(notas[t.id] || '')}</textarea>`;
  const boton = $('#marcar');
  const rotulo = () => boton.textContent = vistos[t.id] ? `✓ Considerado el ${fecha(vistos[t.id])} (quitar)` : 'Marcar como considerado';
  boton.onclick = () => { if (vistos[t.id]) delete vistos[t.id]; else vistos[t.id] = Date.now(); guardar('vistos', vistos); rotulo(); };
  rotulo();
  $('#notas').oninput = e => { notas[t.id] = e.target.value; guardar('notas', notas); };
  vista.querySelectorAll('[data-compartir]').forEach(b => b.onclick = async () => {
    const datos = { title: b.dataset.compartir, url: b.dataset.url };
    try {
      if (navigator.share) await navigator.share(datos);
      else { await navigator.clipboard.writeText(datos.url); b.textContent = 'Enlace copiado'; }
    } catch {}
  });
}

function ruta() {
  const t = TEMAS.find(x => x.id === location.hash.slice(1));
  t ? tema(t) : inicio();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', ruta);
ruta();

/* Tamaño de letra */
const tallas = [16, 19, 22];
let talla = leer('letra', 0);
const aplicar = () => document.documentElement.style.setProperty('--base', tallas[talla] + 'px');
$('#letra').onclick = () => { talla = (talla + 1) % tallas.length; guardar('letra', talla); aplicar(); };
aplicar();

/* Cronómetro: usa la hora real para no atrasarse con la pantalla apagada */
let desde = null, acumulado = 0, reloj;
function marcarTiempo() {
  const s = Math.floor((acumulado + (desde ? Date.now() - desde : 0)) / 1000);
  $('#tiempo').textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  const caja = $('.reloj');
  caja.classList.toggle('aviso', s >= 300 && s < 420);
  caja.classList.toggle('pasado', s >= 420);
  $('#estado').textContent = s >= 420 ? 'Tiempo cumplido' : s >= 300 ? 'Vaya concluyendo' : 'Meta: 5 a 7 min';
  if (s === 420 && desde && navigator.vibrate) navigator.vibrate(300);
}
$('#iniciar').onclick = e => {
  if (desde) { acumulado += Date.now() - desde; desde = null; clearInterval(reloj); e.target.textContent = 'Seguir'; }
  else { desde = Date.now(); reloj = setInterval(marcarTiempo, 1000); e.target.textContent = 'Pausar'; }
};
$('#reiniciar').onclick = () => { clearInterval(reloj); desde = null; acumulado = 0; $('#iniciar').textContent = 'Iniciar'; marcarTiempo(); };

/* Instalación y modo sin conexión */
let aviso;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); aviso = e; $('#instalar').hidden = false; });
$('#instalar').onclick = async () => { aviso.prompt(); await aviso.userChoice; $('#instalar').hidden = true; };
window.addEventListener('appinstalled', () => $('#instalar').hidden = true);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
