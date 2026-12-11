/* Karin del Perú · portada táctil e idioma de toda la página
   Secuencia: 0 Karin en B/N → 1 color + luces + KARIN → 2 "del Perú" → 3 menú y CTA → 4 mini reproductor.
   Se avanza tocando, con clic o bajando. Tras el primer toque, el resto sigue solo.
   Movimiento: mouse (desktop), dedo y giro del teléfono (celular), y un vaivén suave si nadie toca nada. */
(function () {
  'use strict';
  var hero = document.querySelector('.hero');
  var pin = document.querySelector('.hero-pin');
  if (!hero || !pin) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Idioma ES / EN ---------- */
  var T = {
    es: { nav_bio: 'Biografía', nav_fotos: 'Fotos', nav_show: 'Próximo show', nav_ded: 'Dedicatorias',
      cta_short: 'Contrátala', cta_long: 'Contrátala para tu evento', cta_ded_short: 'Dedicatoria', listen: 'Escúchala',
      song: 'Muy pronto, su música aquí', soon_song: 'Muy pronto, su música aquí',
      tagline: 'Música peruana · Baladas · Salsa',
      hint_touch: 'Toca para encender las luces', hint_mouse: 'Haz clic para encender las luces',
      play: 'Reproducir', pause: 'Pausar', open: 'Abrir menú', close: 'Cerrar menú',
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
      e_pronto: 'Muy pronto podrás enviar tu mensaje desde aquí.' },
    en: { nav_bio: 'About', nav_fotos: 'Photos', nav_show: 'Next show', nav_ded: 'Messages',
      cta_short: 'Book her', cta_long: 'Book her for your event', cta_ded_short: 'Message', listen: 'Listen',
      song: 'Her music, coming soon', soon_song: 'Her music, coming soon',
      tagline: 'Peruvian music · Ballads · Salsa',
      hint_touch: 'Tap to turn on the lights', hint_mouse: 'Click to turn on the lights',
      play: 'Play', pause: 'Pause', open: 'Open menu', close: 'Close menu',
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
      e_pronto: 'Soon you will be able to send your message from here.' }
  };
  var lang = 'es';
  try { if (localStorage.getItem('kdp-lang') === 'en') lang = 'en'; } catch (e) {}
  var playing = false;
  function t(k) { return (T[lang] && T[lang][k]) || T.es[k] || ''; }
  window.KDP = { t: t, lang: function () { return lang; } };
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (k === 'song' && playing) k = 'soon_song';
      var v = t(k);
      if (v) el.textContent = v;
    });
    document.querySelectorAll('.lang [data-l]').forEach(function (el) {
      el.classList.toggle('on', el.getAttribute('data-l') === lang);
    });
    var pb = document.querySelector('.play');
    if (pb) pb.setAttribute('aria-label', playing ? t('pause') : t('play'));
    var bg = document.querySelector('.burger');
    if (bg) bg.setAttribute('aria-label', bg.getAttribute('aria-expanded') === 'true' ? t('close') : t('open'));
  }
  document.querySelector('.lang').addEventListener('click', function (e) {
    e.stopPropagation();
    lang = lang === 'es' ? 'en' : 'es';
    try { localStorage.setItem('kdp-lang', lang); } catch (err) {}
    applyLang();
  });

  /* ---------- Globos de luz ---------- */
  function bubbles(box, n, seed, big) {
    var s = seed, html = '';
    function r() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
    for (var i = 0; i < n; i++) {
      var size = big ? 46 + r() * 80 : 6 + r() * 24;
      html += '<span class="bub' + (big ? ' soft' : '') + '" style="left:' + (r() * 100).toFixed(1) + '%;top:' +
        (6 + r() * 86).toFixed(1) + '%;width:' + size.toFixed(0) + 'px;height:' + size.toFixed(0) +
        'px;animation-duration:' + (9 + r() * 12).toFixed(1) + 's,' + (2 + r() * 3).toFixed(1) +
        's;animation-delay:-' + (r() * 10).toFixed(1) + 's,-' + (r() * 3).toFixed(1) + 's"></span>';
    }
    box.innerHTML = html;
  }
  var small = window.innerWidth < 600;
  bubbles(document.querySelector('.bubs-back'), small ? 14 : 18, 7, false);
  bubbles(document.querySelector('.bubs-front'), small ? 4 : 5, 31, true);

  /* ---------- Secuencia ---------- */
  var stage = 0, lastTap = 0, timers = [];
  function setStage(n) {
    n = Math.min(4, n);
    if (n <= stage) return;
    for (var i = stage + 1; i <= n; i++) hero.classList.add('s' + i);
    stage = n;
    if (stage === 1 && !reduce) {
      // tras encender, el resto de la secuencia sigue sola
      timers.push(setTimeout(function () { setStage(2); }, 1500));
      timers.push(setTimeout(function () { setStage(3); }, 3400));
      timers.push(setTimeout(function () { setStage(4); }, 5000));
    }
  }
  function next() {
    var now = Date.now();
    if (now - lastTap < 450) return;
    lastTap = now;
    setStage(stage + 1);
  }

  // Imágenes listas → aparece la escena
  var imgs = pin.querySelectorAll('.bg-bn, .k-bn');
  var pending = imgs.length;
  function done() { if (--pending <= 0) hero.classList.add('ready'); }
  imgs.forEach(function (im) { if (im.complete) done(); else { im.addEventListener('load', done); im.addEventListener('error', done); } });
  setTimeout(function () { hero.classList.add('ready'); }, 2500);
  setTimeout(function () { if (stage === 0) hero.classList.add('show-hint'); }, 1800);

  if (reduce) { setStage(4); }

  /* ---------- Toque / clic ---------- */
  var askedMotion = false;
  pin.addEventListener('click', function (e) {
    if (e.target.closest('a, button')) return;
    askMotion();
    next();
  });

  /* ---------- Scroll ---------- */
  var p = 0;
  function onScroll() {
    var run = hero.offsetHeight - pin.offsetHeight;
    var y = window.scrollY || document.documentElement.scrollTop;
    p = run > 0 ? Math.max(0, Math.min(1, y / run)) : 0;
    setStage(p > .6 ? 4 : p > .4 ? 3 : p > .2 ? 2 : p > .02 ? 1 : 0);
    if (!reduce) pin.style.setProperty('--p', p.toFixed(3));
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Movimiento: mouse, dedo, giro ---------- */
  var tx = 0, ty = 0, cx = 0, cy = 0, lastInput = 0, gyro = false, base = null;
  function clamp(v) { return Math.max(-1, Math.min(1, v)); }
  if (finePointer) {
    window.addEventListener('mousemove', function (e) {
      tx = (e.clientX / window.innerWidth - .5) * 2;
      ty = (e.clientY / window.innerHeight - .5) * 2;
      lastInput = Date.now();
    }, { passive: true });
  }
  function touch(e) {
    if (gyro) return;
    var tch = e.touches && e.touches[0]; if (!tch) return;
    tx = clamp((tch.clientX / window.innerWidth - .5) * 2.2);
    ty = clamp((tch.clientY / window.innerHeight - .5) * 1.6);
    lastInput = Date.now();
  }
  pin.addEventListener('touchstart', touch, { passive: true });
  pin.addEventListener('touchmove', touch, { passive: true });

  function onOrient(e) {
    if (e.gamma == null || e.beta == null) return;
    if (base === null) base = e.beta;
    var land = Math.abs(window.orientation || 0) === 90 || (screen.orientation && /landscape/.test(screen.orientation.type));
    var g = land ? (e.beta - base) : e.gamma;
    var b = land ? e.gamma : (e.beta - base);
    tx = clamp(g / 22); ty = clamp(b / 22);
    gyro = true; lastInput = Date.now();
  }
  function listenOrient() { window.addEventListener('deviceorientation', onOrient, { passive: true }); }
  function askMotion() {
    if (askedMotion || finePointer) return;
    askedMotion = true;
    var D = window.DeviceOrientationEvent;
    if (D && typeof D.requestPermission === 'function') {
      // iPhone: pide permiso en el primer toque
      D.requestPermission().then(function (s) { if (s === 'granted') listenOrient(); }).catch(function () {});
    }
  }
  if (!finePointer && window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission !== 'function') listenOrient();
  window.addEventListener('orientationchange', function () { base = null; });

  var t0 = performance.now();
  function loop(now) {
    if (Date.now() - lastInput > 1800) {
      // vaivén suave cuando nadie mueve nada
      var s = (now - t0) / 1000;
      tx = Math.sin(s * .55) * .45; ty = Math.sin(s * .37 + 1) * .3;
    }
    var k = gyro ? .12 : .07;
    cx += (tx - cx) * k; cy += (ty - cy) * k;
    pin.style.setProperty('--mx', cx.toFixed(3));
    pin.style.setProperty('--my', cy.toFixed(3));
    requestAnimationFrame(loop);
  }
  if (!reduce) requestAnimationFrame(loop);

  /* ---------- Mini reproductor (audio pendiente) ---------- */
  var player = document.querySelector('.player');
  document.querySelector('.play').addEventListener('click', function (e) {
    e.stopPropagation();
    playing = !playing;
    player.classList.toggle('playing', playing);
    applyLang();
  });

  /* ---------- Menú del celular ---------- */
  var burger = document.querySelector('.burger'), menu = document.getElementById('menu-movil');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    menu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    applyLang();
    if (open) menu.querySelector('.menu-close').focus(); else burger.focus();
  }
  burger.addEventListener('click', function (e) { e.stopPropagation(); setMenu(menu.hidden); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a, .menu-close')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });

  // Opciones de firma en prueba: ?firma=a|b|c|d
  var f = (new URLSearchParams(location.search).get('firma') || '').toLowerCase();
  if (/^[abcd]$/.test(f)) hero.classList.add('f-' + f);

  applyLang();
  onScroll();
})();
