/* Karin del Perú · secciones bajo la portada: show, animaciones y dedicatorias.
   El idioma y el menú los maneja portada.js (window.KDP). */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* Dirección del Apps Script que guarda los mensajes en Google Sheets.
     Se pega aquí la URL que termina en /exec al publicar el script. */
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbxuDmrE-LkKbmdKh6xdaaZrOpzyIyx0Aaoh9Z4XGc86dol6ut_0afY3PuSdOSB5McfI/exec';

  /* El bloque del show se oculta solo al día siguiente (13 dic, hora de Florida). */
  var FIN_SHOW = Date.parse('2026-12-13T05:00:00Z');
  if (Date.now() > FIN_SHOW) document.documentElement.classList.add('sin-show');

  function t(k) { return (window.KDP && window.KDP.t(k)) || k; }
  function lang() { return (window.KDP && window.KDP.lang()) || 'es'; }

  /* WhatsApp de contrataciones: solo números, con código de país (EE. UU.: 1 + 10 dígitos).
     Mientras esté vacío, los botones dorados llevan al formulario con "Contratar" marcado. */
  var WHATSAPP = '14078601375';
  if (WHATSAPP) {
    document.documentElement.classList.add('con-wsp');
    document.querySelectorAll('[data-wsp]').forEach(function (a) {
      function enlace() { a.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(t('wsp_msg')); }
      a.removeAttribute('data-motivo'); a.target = '_blank'; a.rel = 'noopener';
      enlace(); a.addEventListener('click', enlace);
    });
  }

  /* Aparición suave al bajar */
  var items = document.querySelectorAll('.kp .reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('visto'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('visto'); });
  }

  /* Dedicatorias */
  var form = document.getElementById('form-ded');
  if (!form) return;
  var estado = form.querySelector('.estado');
  var boton = form.querySelector('button[type="submit"]');
  function msg(k, tipo) { estado.textContent = t(k); estado.className = 'estado ' + (tipo || ''); }

  /* Datos del evento: solo si quiere contratarla */
  var evento = document.getElementById('f-evento'), motivo = document.getElementById('f-motivo');
  function verEvento() {
    var si = motivo.value === 'Contratar';
    evento.hidden = !si; evento.disabled = !si;
  }
  motivo.addEventListener('change', verEvento);
  form.addEventListener('reset', function () { setTimeout(verEvento, 0); });
  var hoy = new Date();
  document.getElementById('f-fecha').min = hoy.getFullYear() + '-' + ('0' + (hoy.getMonth() + 1)).slice(-2) + '-' + ('0' + hoy.getDate()).slice(-2);
  verEvento();

  /* "Contrátala" abre el formulario con esa opción ya marcada */
  document.querySelectorAll('[data-motivo]').forEach(function (a) {
    a.addEventListener('click', function () { motivo.value = a.getAttribute('data-motivo'); verEvento(); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    [f.nombre, f.mensaje].forEach(function (el) { el.classList.remove('err'); el.removeAttribute('aria-invalid'); });
    var nombre = f.nombre.value.trim(), mensaje = f.mensaje.value.trim();
    var email = f.email.value.trim(), wsp = f.whatsapp.value.trim();
    var falta = false;
    if (!nombre) { f.nombre.classList.add('err'); f.nombre.setAttribute('aria-invalid', 'true'); falta = true; }
    if (!mensaje) { f.mensaje.classList.add('err'); f.mensaje.setAttribute('aria-invalid', 'true'); falta = true; }
    if (falta) { msg('e_campos', 'mal'); (nombre ? f.mensaje : f.nombre).focus(); return; }
    if (f.acepta.checked && !email && !wsp) { msg('e_contacto', 'mal'); f.email.focus(); return; }
    if (f.motivo.value === 'Contratar' && !email && !wsp) { msg('e_contratar', 'mal'); f.email.focus(); return; }
    if (f.web.value) { msg('ok', 'ok'); form.reset(); return; } /* trampa para robots */

    var contrata = f.motivo.value === 'Contratar';
    var datos = {
      nombre: nombre, motivo: f.motivo.value, mensaje: mensaje,
      ciudad: f.ciudad.value.trim(), email: email, whatsapp: wsp,
      acepta: f.acepta.checked ? 'Sí' : 'No', idioma: lang(), origen: location.hostname,
      fechaEvento: contrata ? f.fechaEvento.value : '', tipoEvento: contrata ? f.tipoEvento.value : ''
    };
    boton.disabled = true; boton.textContent = t('f_enviando');
    fetch(ENDPOINT, { method: 'POST', body: JSON.stringify(datos) })
      .then(function (r) { return r.json(); })
      .then(function (r) { if (!r.ok) throw new Error('no guardado'); msg('ok', 'ok'); form.reset(); })
      .catch(function () { msg('e_red', 'mal'); })
      .then(function () { boton.disabled = false; boton.textContent = t('f_enviar'); });
  });
})();
