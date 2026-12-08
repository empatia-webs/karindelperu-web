/* Karin del Perú · portada táctil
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
    es: { nav_musica: 'Música', nav_envivo: 'En vivo', nav_bio: 'Biografía', nav_eventos: 'Eventos',
      cta_short: 'Contrátala', cta_long: 'Contrátala para tu evento', listen: 'Escúchala',
      song: '[Nombre de la canción]', soon_song: 'Muy pronto, su música aquí',
      tagline: 'Música peruana · Baladas · Salsa',
      hint_touch: 'Toca para encender las luces', hint_mouse: 'Haz clic para encender las luces',
      soon_k: 'Web en construcción', soon_t: 'Lo que viene', soon: 'Muy pronto',
      soon_ev: 'Bares, restaurantes, ferias peruanas y eventos privados',
      play: 'Reproducir', pause: 'Pausar', open: 'Abrir menú', close: 'Cerrar menú' },
    en: { nav_musica: 'Music', nav_envivo: 'Live', nav_bio: 'About', nav_eventos: 'Events',
      cta_short: 'Book her', cta_long: 'Book her for your event', listen: 'Listen',
      song: '[Song title]', soon_song: 'Her music, coming soon',
      tagline: 'Peruvian music · Ballads · Salsa',
      hint_touch: 'Tap to turn on the lights', hint_mouse: 'Click to turn on the lights',
      soon_k: 'Website in progress', soon_t: 'Coming soon', soon: 'Coming soon',
      soon_ev: 'Bars, restaurants, Peruvian festivals and private events',
      play: 'Play', pause: 'Pause', open: 'Open menu', close: 'Close menu' }
  };
  var lang = 'es';
  try { if (localStorage.getItem('kdp-lang') === 'en') lang = 'en'; } catch (e) {}
  var playing = false;
  function t(k) { return (T[lang] && T[lang][k]) || T.es[k] || ''; }
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (k === 'song' && playing) k = 'soon_song';
      el.textContent = t(k);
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
