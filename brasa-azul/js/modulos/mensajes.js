/* TELÉFONO DE MENSAJES · enseña los mensajes automáticos (WhatsApp simulado) dentro de un teléfono animado.
   Reutilizable (reservas, panel del dueño…). No envía nada: es una representación.
   crearTelefono(raiz) → { mostrar(burbujas, { animar }) }
   burbujas: [{ de: 'local' | 'cliente', texto, hora, nota }] */
import { t } from '../nucleo/i18n.js?v=202611241732';
import { reducido } from '../nucleo/movimiento.js?v=202611241732';
import { emblema } from './azulejo.js?v=202611241732';

const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

export function crearTelefono(raiz) {
  raiz.classList.add('tel');
  raiz.innerHTML = `
    <div class="tel-marco">
      <div class="tel-isla" aria-hidden="true"></div>
      <div class="tel-cab"><span class="tel-av" aria-hidden="true">${emblema()}</span><div><b>Brasa Azul</b><small class="tel-sub"></small></div></div>
      <div class="tel-chat" role="log" aria-live="polite"></div>
      <div class="tel-pie" aria-hidden="true"><span></span><i></i></div>
    </div>`;
  const chat = raiz.querySelector('.tel-chat'), sub = raiz.querySelector('.tel-sub');
  let turno = 0;
  // de: 'local' (el restaurante), 'cliente' o 'sistema' (aviso centrado: por ejemplo, una automatización en pausa)
  const burbuja = b => b.de === 'sistema' ? `<div class="tel-sis">${b.nota ? `<b>${esc(b.nota)}</b>` : ''}${esc(b.texto)}</div>`
    : `<div class="tel-b ${b.de}">${b.nota ? `<p class="tel-nota-b">${esc(b.nota)}</p>` : ''}<p>${esc(b.texto).replace(/\n/g, '<br>')}</p><time>${esc(b.hora || '')}${b.de === 'cliente' ? ' ✓✓' : ''}</time></div>`;

  async function mostrar(burbujas, { animar = true } = {}) {
    const mio = ++turno;
    sub.textContent = t('ms_automatico');
    chat.innerHTML = '';
    if (!animar || reducido) { chat.innerHTML = burbujas.map(burbuja).join(''); return; }
    for (const b of burbujas) {
      if (mio !== turno) return;   // si llega otra petición, esta se abandona
      if (b.de === 'local') {
        sub.textContent = t('ms_escribiendo');
        chat.insertAdjacentHTML('beforeend', '<div class="tel-b local escribiendo"><i></i><i></i><i></i></div>');
        chat.scrollTop = chat.scrollHeight;
        await new Promise(r => setTimeout(r, 900));
        if (mio !== turno) return;
        chat.querySelector('.escribiendo')?.remove();
        sub.textContent = t('ms_automatico');
      } else await new Promise(r => setTimeout(r, 650));
      chat.insertAdjacentHTML('beforeend', burbuja(b).replace(/class="tel-(b|sis)/, 'class="entra tel-$1'));
      chat.scrollTop = chat.scrollHeight;
      await new Promise(r => setTimeout(r, 350));
    }
  }
  return { mostrar };
}
