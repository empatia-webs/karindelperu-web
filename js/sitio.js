/* Karin del Perú · idioma, menú, show, animaciones y dedicatorias */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* Dirección del Apps Script que guarda los mensajes en Google Sheets.
     Se pega aquí la URL que termina en /exec al publicar el script. */
  var ENDPOINT = '';

  /* El bloque del show se oculta solo al día siguiente (13 dic, hora de Florida). */
  var FIN_SHOW = Date.parse('2026-12-13T05:00:00Z');

  var T = {
    es: {
      nav_inicio: 'Inicio', nav_bio: 'Biografía', nav_fotos: 'Fotos', nav_show: 'Próximo show', nav_ded: 'Dedicatorias',
      hero_k: 'Cantante peruana', hero_tag: 'Criollo y vals · Afroperuana · Baladas · Salsa',
      cta_ded: 'Déjale una dedicatoria', cta_show: 'Su próximo show', cta_bio: 'Conócela',
      show_k: 'Próxima presentación', show_dia: 'Sábado',
      show_txt: 'Canciones navideñas y música peruana en vivo, durante el Winter Buffet ($40 por persona).',
      show_mapa: 'Cómo llegar',
      bio_k: 'Biografía', bio_t1: 'Su voz,', bio_t2: 'su historia',
      bio_p1: 'Karin del Perú es una cantante peruana que lleva la música de su tierra a Estados Unidos. Su repertorio recorre la música criolla y el vals, los ritmos afroperuanos, las baladas y la salsa.',
      bio_p2: 'En el escenario es pura energía: carismática, cercana y con un carácter fuerte que contagia. Hace show y conecta con su público, ya sea en un restaurante, una feria peruana o una celebración privada.',
      bio_p3: 'Ha grabado cerca de 20 canciones en dos discos. Detrás de la artista hay una mujer luchadora, madre y emprendedora, de gran corazón.',
      p_energia: 'Energía', p_carisma: 'Carisma', p_corazon: 'Corazón',
      r_criollo: 'Criollo y vals', r_afro: 'Afroperuana', r_baladas: 'Baladas',
      fotos_k: 'Galería', fotos_t: 'Fotos',
      ded_k: 'Dedicatorias', ded_t1: 'Déjale un mensaje', ded_t2: 'a Karin',
      ded_p: '¿Te gustó el show? ¿Quieres dedicarle unas palabras o contratarla para tu evento? Escríbele aquí: Karin lee cada mensaje.',
      f_nombre: 'Tu nombre', f_motivo: '¿Qué quieres hacer?', m_ded: 'Dejarle una dedicatoria', m_contratar: 'Contratarla para un evento', m_otro: 'Otro',
      f_mensaje: 'Tu mensaje', f_email: 'Correo', opcional: '(opcional)', f_ciudad: 'Ciudad',
      f_acepta: 'Quiero que Karin me avise de sus próximas presentaciones.',
      f_priv: 'Tus datos solo los verá Karin y su equipo. No se comparten con nadie.',
      f_enviar: 'Enviar mensaje', f_enviando: 'Enviando…',
      ok: '¡Gracias! Tu mensaje le llegó a Karin.',
      e_campos: 'Escribe tu nombre y tu mensaje, por favor.',
      e_contacto: 'Para avisarte de sus shows, déjanos tu correo o WhatsApp.',
      e_red: 'No se pudo enviar. Revisa tu conexión e inténtalo otra vez.',
      e_pronto: 'Muy pronto podrás enviar tu mensaje desde aquí.',
      open: 'Abrir menú', close: 'Cerrar menú'
    },
    en: {
      nav_inicio: 'Home', nav_bio: 'About', nav_fotos: 'Photos', nav_show: 'Next show', nav_ded: 'Messages',
      hero_k: 'Peruvian singer', hero_tag: 'Criollo & vals · Afro-Peruvian · Ballads · Salsa',
      cta_ded: 'Leave her a message', cta_show: 'Her next show', cta_bio: 'Meet her',
      show_k: 'Next performance', show_dia: 'Saturday',
      show_txt: 'Christmas favorites and Peruvian songs, live during the Winter Buffet ($40 per person).',
      show_mapa: 'Get directions',
      bio_k: 'About', bio_t1: 'Her voice,', bio_t2: 'her story',
      bio_p1: 'Karin del Perú is a Peruvian singer bringing the music of her homeland to the United States. Her repertoire spans Peruvian criollo music and vals, Afro-Peruvian rhythms, ballads and salsa.',
      bio_p2: 'On stage she is pure energy: charismatic, warm and with a strong personality that is contagious. She puts on a show and connects with her audience, whether at a restaurant, a Peruvian festival or a private celebration.',
      bio_p3: 'She has recorded about 20 songs on two albums. Behind the artist is a fighter, a mother and an entrepreneur with a big heart.',
      p_energia: 'Energy', p_carisma: 'Charisma', p_corazon: 'Heart',
      r_criollo: 'Criollo & vals', r_afro: 'Afro-Peruvian', r_baladas: 'Ballads',
      fotos_k: 'Gallery', fotos_t: 'Photos',
      ded_k: 'Messages', ded_t1: 'Leave a message', ded_t2: 'for Karin',
      ded_p: 'Did you enjoy the show? Want to dedicate a few words or book her for your event? Write to her here: Karin reads every message.',
      f_nombre: 'Your name', f_motivo: 'What would you like to do?', m_ded: 'Leave a dedication', m_contratar: 'Book her for an event', m_otro: 'Other',
      f_mensaje: 'Your message', f_email: 'Email', opcional: '(optional)', f_ciudad: 'City',
      f_acepta: 'I want Karin to let me know about her upcoming shows.',
      f_priv: 'Only Karin and her team will see your details. They are never shared.',
      f_enviar: 'Send message', f_enviando: 'Sending…',
      ok: 'Thank you! Karin got your message.',
      e_campos: 'Please write your name and your message.',
      e_contacto: 'To hear about her shows, leave your email or WhatsApp.',
      e_red: 'Could not send. Check your connection and try again.',
      e_pronto: 'Soon you will be able to send your message from here.',
      open: 'Open menu', close: 'Close menu'
    }
  };

  var lang = 'es';
  try { if (localStorage.getItem('kdp-lang') === 'en') lang = 'en'; } catch (e) {}
  function t(k) { return (T[lang] && T[lang][k]) || T.es[k] || ''; }
  function aplicar() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n'));
      if (v) el.textContent = v;
    });
    document.querySelectorAll('.lang [data-l]').forEach(function (el) {
      el.classList.toggle('on', el.getAttribute('data-l') === lang);
    });
    burger.setAttribute('aria-label', t(burger.getAttribute('aria-expanded') === 'true' ? 'close' : 'open'));
  }

  /* Menú del celular */
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu-movil');
  function abrir(si) {
    burger.setAttribute('aria-expanded', si ? 'true' : 'false');
    burger.setAttribute('aria-label', t(si ? 'close' : 'open'));
    menu.hidden = !si;
    document.body.style.overflow = si ? 'hidden' : '';
  }
  burger.addEventListener('click', function () { abrir(burger.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) abrir(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) abrir(false); });

  document.querySelector('.lang').addEventListener('click', function () {
    lang = lang === 'es' ? 'en' : 'es';
    try { localStorage.setItem('kdp-lang', lang); } catch (e) {}
    aplicar();
  });

  /* Show: se oculta cuando ya pasó */
  if (Date.now() > FIN_SHOW) document.documentElement.classList.add('sin-show');

  /* Aparición suave al bajar */
  var items = document.querySelectorAll('.reveal');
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
      acepta: f.acepta.checked ? 'Sí' : 'No', idioma: lang, origen: location.hostname
    };
    boton.disabled = true; boton.textContent = t('f_enviando');
    fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', body: JSON.stringify(datos) })
      .then(function () { msg('ok', 'ok'); form.reset(); })
      .catch(function () { msg('e_red', 'mal'); })
      .then(function () { boton.disabled = false; boton.textContent = t('f_enviar'); });
  });

  aplicar();
})();
