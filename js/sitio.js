/* Karin del Perú · secciones bajo la portada: show, animaciones y dedicatorias.
   El idioma y el menú los maneja portada.js (window.KDP). */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* Dirección del Apps Script que guarda los mensajes en Google Sheets.
     Se pega aquí la URL que termina en /exec al publicar el script. */
  var ENDPOINT = '';

  /* El bloque del show se oculta solo al día siguiente (13 dic, hora de Florida). */
  var FIN_SHOW = Date.parse('2026-12-13T05:00:00Z');
  if (Date.now() > FIN_SHOW) document.documentElement.classList.add('sin-show');

  function t(k) { return (window.KDP && window.KDP.t(k)) || k; }
  function lang() { return (window.KDP && window.KDP.lang()) || 'es'; }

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
    if (f.web.value) { msg('ok', 'ok'); form.reset(); return; } /* trampa para robots */
    if (!ENDPOINT) { msg('e_pronto', 'mal'); return; }

    var datos = {
      nombre: nombre, motivo: f.motivo.value, mensaje: mensaje,
      ciudad: f.ciudad.value.trim(), email: email, whatsapp: wsp,
      acepta: f.acepta.checked ? 'Sí' : 'No', idioma: lang(), origen: location.hostname
    };
    boton.disabled = true; boton.textContent = t('f_enviando');
    fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', body: JSON.stringify(datos) })
      .then(function () { msg('ok', 'ok'); form.reset(); })
      .catch(function () { msg('e_red', 'mal'); })
      .then(function () { boton.disabled = false; boton.textContent = t('f_enviar'); });
  });
})();
