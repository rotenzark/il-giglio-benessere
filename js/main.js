/* Il Giglio Benessere — main.js
   PLUMBING_V 1 (da Agenzia/Toolkit/boilerplate) + codice-firma: il giglio (SVG)
   che si schiude allo scroll nella sezione Filosofia. GSAP SUBITO; reveal once;
   watchdog 1,5s; orari con sabato mezza giornata e domenica chiuso. */

(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) root.classList.add('reduced-motion');

  /* ══════════ CONFIG PER-SITO (PLUMBING_V 1) ══════════ */
  var SITE = {
    slug: 'il-giglio-benessere',
    hours: {
      0: [],
      1: [['09:00', '19:00']],
      2: [['09:00', '19:00']],
      3: [['09:00', '19:00']],
      4: [['09:00', '19:00']],
      5: [['09:00', '19:00']],
      6: [['09:00', '16:00']],
    },
    hoursStatusId: 'orarioStato',
    hoursTableSelector: '#orariTable tr[data-day]',
    todayClass: 'is-today',
    introId: 'intro',
    introDuration: 2000,
    inViewClass: 'in-view',
    breakpointMenu: 920,
    EN: {
      'nav.filosofia': 'Philosophy', 'nav.trattamenti': 'Treatments', 'nav.team': 'The team', 'nav.dove': 'Where & hours', 'nav.prenota': 'Book',
      'hero.rec': '314 reviews on Treatwell',
      'hero.kicker': 'An oasis of calm in Monte Rosa',
      'hero.sub': 'A beauty centre for <strong>over 20 years</strong>, authorised in the <strong>Henry Chenot method</strong>. Face, body and massage to find your own harmony.',
      'hero.cta1': 'Book: 02 4801 2521', 'hero.cta2': 'The treatments',
      'tk.1': 'face', 'tk.2': 'body', 'tk.3': 'massage', 'tk.4': 'Chenot method', 'tk.5': 'over 20 years', 'tk.6': 'Imageskincare', 'tk.7': 'an oasis of calm',
      'tk.1b': 'face', 'tk.2b': 'body', 'tk.3b': 'massage', 'tk.4b': 'Chenot method', 'tk.5b': 'over 20 years', 'tk.6b': 'Imageskincare', 'tk.7b': 'an oasis of calm',
      'fil.kicker': 'The philosophy', 'fil.t1': 'Beauty', 'fil.t2': 'comes from within',
      'fil.p1': 'Il Giglio is a centre authorised in the <strong>Henry Chenot method</strong>, built on a simple, profound principle: <em>a blemish is not an external factor, but a signal linked to your physical state</em>.',
      'fil.p2': 'That’s why we don’t just work on the surface: we listen to the person and help them find their own harmony. For over twenty years, in an oasis of calm in the heart of Monte Rosa.',
      'tr.kicker': 'The treatments', 'tr.t1': 'Face, body', 'tr.t2': 'and skilled hands',
      'tr.nota': 'The full menu (over 50 treatments) can be booked online on Treatwell.',
      't1.t': 'The face', 't1.p': 'Deep facial cleansing and the O’Key manual lifting treatment, with Imageskincare cosmetics.',
      't1.s1': 'Facial cleansing · 1h', 't1.s2': 'O’Key manual lifting · 1h15',
      't2.t': 'Body & massage', 't2.p': 'Massages that release and relax, from warm candle to lava stones to deep-tissue.',
      't2.s1': 'Candle massage · 1h', 't2.s2': 'Hot stone · 1h', 't2.s3': 'Deep-tissue · 30 min',
      't3.t': 'Hands, feet & waxing', 't3.p': 'Careful manicure and pedicure, quick and painless waxing, brow shaping. Care in the details.',
      't3.s1': 'Brazilian waxing · 15 min', 't3.s2': 'Manicure & pedicure', 't3.s2p': 'on request',
      'team.kicker': 'The team', 'team.t1': 'Cinzia', 'team.t2': '& Carmen',
      'team.p': 'For over twenty years, expert hands and genuine listening. With innovative equipment and high-quality products, to make every break unforgettable.',
      'team.c1': 'Beautician · owner', 'team.c2': 'Beautician',
      'gal.kicker': 'The oasis', 'gal.t1': 'A glimpse', 'gal.t2': 'inside Il Giglio',
      'rec.kicker': 'What people say', 'rec.t2': 'from 314 reviews',
      'rec.r1': '«Underarm waxing, always a great experience 🔝 quick and painless!»',
      'rec.r2': '«Everything perfect! Very kind and welcoming staff! I’ll definitely be back.»',
      'rec.r3': '«Welcoming and precise, the massage was truly relaxing!»',
      'rec.r4': '«I’ve known Il Giglio for many years. Always found it wonderful, professionalism at its best: always a pleasure to be pampered.»',
      'rec.r5': '«Clean environment, helpful, courteous and competent staff. Excellent waxing.»',
      'dove.kicker': 'Where & hours', 'dove.t1': 'On Via Carcano,', 'dove.t2': 'in Monte Rosa',
      'dove.metro': 'Via Filippo Carcano 4, 20149 Milan · a 4-minute walk from Amendola station on the M1 line',
      'dove.chiama': 'Call 02 4801 2521', 'dove.apri': 'Open in Maps',
      'giorni.lun': 'Monday', 'giorni.mar': 'Tuesday', 'giorni.mer': 'Wednesday', 'giorni.gio': 'Thursday', 'giorni.ven': 'Friday', 'giorni.sab': 'Saturday', 'giorni.dom': 'Sunday', 'giorni.chiuso': 'Closed',
      'faq.kicker': 'Frequently asked questions',
      'faq.q1': 'What is the Henry Chenot method?', 'faq.a1': 'Il Giglio is a centre authorised in the Henry Chenot method, based on the principle that a blemish is not an external factor but a signal linked to your physical state: we work on the person’s harmony, not just the surface.',
      'faq.q2': 'What treatments do you offer?', 'faq.a2': 'Facial treatments (cleansing, O’Key manual lifting), body and massage (relaxing, deep-tissue, hot stone), manicure, pedicure and waxing. Imageskincare and Effegilab products.',
      'faq.q3': 'What are your opening hours?', 'faq.a3': 'Monday to Friday 9am–7pm, Saturday 9am–4pm. We’re closed on Sundays.',
      'faq.q4': 'How long have you been around?', 'faq.a4': 'We’ve been in the Monte Rosa area for over 20 years, with Cinzia and Carmen.',
      'faq.q5': 'Where are you?', 'faq.a5': 'At Via Filippo Carcano 4 in Milan, Monte Rosa area, a 4-minute walk from Amendola station on the M1. To book, call 02 4801 2521.',
      'foot.dove': 'Via Filippo Carcano 4, 20149 Milan · <a href="tel:+390248012521">02 4801 2521</a>',
      'foot.demo': 'Demo website (concept) by Bespoke Studio, built from public data and photos — this is not the official website of the business.',
      'bar.prenota': 'Book', 'bar.orari': 'Hours', 'bar.mappa': 'Directions'
    },
  };
  /* ═══════════════════════════════════════════════════ */

  var hasGsap = typeof gsap !== 'undefined';
  var hasST = hasGsap && typeof ScrollTrigger !== 'undefined';
  if (hasST) gsap.registerPlugin(ScrollTrigger);

  function showAllReveals() {
    var els = document.querySelectorAll('.reveal, .reveal-hero');
    els.forEach(function (el) { el.classList.add(SITE.inViewClass); });
    if (hasGsap) { gsap.set(els, { opacity: 1, y: 0 }); }
    else { els.forEach(function (el) { el.style.opacity = 1; }); }
    document.querySelectorAll('.lily-line').forEach(function (l) { l.style.strokeDashoffset = 0; });
  }
  setTimeout(function () { if (!hasGsap || reducedMotion) showAllReveals(); }, 1500);

  if (hasGsap && !reducedMotion) {
    gsap.utils.toArray('.reveal:not(.tratt)').forEach(function (el) {
      gsap.fromTo(el, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .7, ease: 'power2.out', immediateRender: false, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
    gsap.to('#heroPhoto', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    /* GESTO-FIRMA: il giglio si schiude (stroke-draw) */
    var lines = gsap.utils.toArray('.lily-line');
    lines.forEach(function (l) { var len = l.getTotalLength ? l.getTotalLength() : 200; l.style.strokeDasharray = len; l.style.strokeDashoffset = len; });
    if (lines.length) {
      gsap.to(lines, {
        strokeDashoffset: 0, duration: 1.3, stagger: .22, ease: 'power2.inOut',
        scrollTrigger: { trigger: '#filosofia', start: 'top 68%', once: true },
      });
    }
    gsap.fromTo('.tratt', { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: .7, stagger: .14, ease: 'power2.out', immediateRender: false,
      scrollTrigger: { trigger: '.tratt-grid', start: 'top 80%', once: true },
    });
  } else {
    document.querySelectorAll('.reveal, .reveal-hero').forEach(function (el) { el.classList.add(SITE.inViewClass); el.style.opacity = 1; });
    document.querySelectorAll('.lily-line').forEach(function (l) { l.style.strokeDashoffset = 0; });
  }

  /* hero entrance */
  function heroEntrance() {
    if (!hasGsap || reducedMotion) { document.querySelectorAll('.reveal-hero').forEach(function (el) { el.style.opacity = 1; }); return; }
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .to('.hero-badge', { opacity: 1, y: 0, duration: .5 }, .05)
      .to('.hero-kicker', { opacity: 1, y: 0, duration: .5 }, .15)
      .fromTo('.hero-title', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .8 }, .25)
      .to('.hero-sub', { opacity: 1, y: 0, duration: .6 }, .55)
      .to('.hero-cta', { opacity: 1, y: 0, duration: .6 }, .75);
  }
  var intro = document.getElementById(SITE.introId);
  function hideIntro() { if (!intro) return; var el = intro; intro = null; el.classList.add('hide'); setTimeout(function () { el.remove(); }, 700); heroEntrance(); }
  if (reducedMotion || !intro) { if (intro) { intro.remove(); intro = null; } heroEntrance(); }
  else { setTimeout(hideIntro, SITE.introDuration); setTimeout(hideIntro, 6000); intro.addEventListener('click', hideIntro); }

  /* burger */
  var burger = document.getElementById('burger'); var nav = document.getElementById('mainNav');
  if (burger && nav) {
    var lastFocus = null;
    var closeNav = function () { nav.classList.remove('nav-open'); burger.setAttribute('aria-expanded', 'false'); if (lastFocus) { lastFocus.focus(); lastFocus = null; } };
    var openNav = function () { lastFocus = document.activeElement; nav.classList.add('nav-open'); burger.setAttribute('aria-expanded', 'true'); var f = nav.querySelector('a'); if (f) f.focus(); };
    burger.addEventListener('click', function () { nav.classList.contains('nav-open') ? closeNav() : openNav(); });
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeNav); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('nav-open')) closeNav(); });
    window.addEventListener('resize', function () { if (window.innerWidth > SITE.breakpointMenu) closeNav(); });
  }

  /* lightbox */
  var lightbox = document.getElementById('lightbox'), lightboxImg = document.getElementById('lightboxImg'), lightboxClose = document.getElementById('lightboxClose');
  if (lightbox && lightboxImg) {
    var opener = null;
    var openLb = function (src, alt) { lightboxImg.src = src; lightboxImg.alt = alt || ''; lightbox.hidden = false; document.body.style.overflow = 'hidden'; if (lightboxClose) lightboxClose.focus(); };
    var closeLb = function () { lightbox.hidden = true; lightboxImg.src = ''; document.body.style.overflow = ''; if (opener) { opener.focus(); opener = null; } };
    document.querySelectorAll('[data-full]').forEach(function (fig) {
      fig.setAttribute('tabindex', '0'); fig.setAttribute('role', 'button');
      var img = fig.querySelector('img');
      var go = function () { opener = fig; openLb(fig.getAttribute('data-full'), img ? img.alt : ''); };
      fig.addEventListener('click', go);
      fig.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
    if (lightboxClose) lightboxClose.addEventListener('click', closeLb);
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLb(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lightbox.hidden) closeLb(); });
  }

  /* orari dinamici Europe/Rome (PLUMBING_V 1) */
  function romeNow() {
    try {
      var f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false });
      var p = f.formatToParts(new Date());
      var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      var g = function (t) { return p.find(function (x) { return x.type === t; }).value; };
      return { day: map[g('weekday')], mins: parseInt(g('hour'), 10) * 60 + parseInt(g('minute'), 10) };
    } catch (e) { var d = new Date(); return { day: d.getDay(), mins: d.getHours() * 60 + d.getMinutes() }; }
  }
  var toMin = function (hm) { var a = hm.split(':'); return parseInt(a[0], 10) * 60 + parseInt(a[1], 10); };
  var fmt = function (m) { m = m % 1440; return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2); };
  var DIT = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
  var DEN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function hoursState() {
    var now = romeNow(), w = SITE.hours[now.day] || [];
    for (var i = 0; i < w.length; i++) { var s = toMin(w[i][0]), e = toMin(w[i][1]); if (now.mins >= s && now.mins < Math.min(e, 1440)) return { open: true, day: now.day, closesAt: fmt(e) }; }
    for (var k = 0; k < w.length; k++) { if (now.mins < toMin(w[k][0])) return { open: false, day: now.day, opensToday: fmt(toMin(w[k][0])) }; }
    for (var d = 1; d <= 7; d++) { var nd = (now.day + d) % 7, nw = SITE.hours[nd] || []; if (nw.length) return { open: false, day: now.day, opensDay: nd, opensAt: fmt(toMin(nw[0][0])) }; }
    return { open: false, day: now.day };
  }
  function renderHours() {
    var el = document.getElementById(SITE.hoursStatusId), st = hoursState();
    document.querySelectorAll(SITE.hoursTableSelector).forEach(function (row) { row.classList.toggle(SITE.todayClass, parseInt(row.getAttribute('data-day'), 10) === st.day); });
    if (!el) return;
    var en = root.lang === 'en', txt;
    if (st.open) txt = (en ? 'Open now' : 'Aperto ora') + ' · ' + (en ? 'closes at ' : 'chiude alle ') + st.closesAt;
    else if (st.opensToday) txt = (en ? 'Closed · opens today at ' : 'Chiuso · apre oggi alle ') + st.opensToday;
    else if (st.opensAt !== undefined) txt = (en ? 'Closed · opens ' + DEN[st.opensDay] + ' at ' : 'Chiuso · apre ' + DIT[st.opensDay] + ' alle ') + st.opensAt;
    else txt = en ? 'Closed' : 'Chiuso';
    el.textContent = txt;
  }
  renderHours(); setInterval(renderHours, 60000);

  /* i18n overlay (innerHTML per <strong>/<em>/<a>) */
  var originals = {};
  var I18N_ATTRS = [['data-i18n', null], ['data-i18n-aria', 'aria-label'], ['data-i18n-alt', 'alt']];
  function setLang(lang) {
    root.lang = lang === 'en' ? 'en' : 'it';
    I18N_ATTRS.forEach(function (pair) {
      var dattr = pair[0], target = pair[1];
      if (!originals[dattr]) originals[dattr] = {};
      document.querySelectorAll('[' + dattr + ']').forEach(function (el) {
        var key = el.getAttribute(dattr), store = originals[dattr];
        if (!(key in store)) store[key] = target ? el.getAttribute(target) : el.innerHTML;
        var val = lang === 'en' && SITE.EN[key] !== undefined ? SITE.EN[key] : store[key];
        if (target) el.setAttribute(target, val); else el.innerHTML = val;
      });
    });
    renderHours();
    var t = document.getElementById('langToggle'); if (t) t.textContent = lang === 'en' ? 'IT' : 'EN';
    try { localStorage.setItem(SITE.slug + '-lang', lang); } catch (e) {}
  }
  var langToggle = document.getElementById('langToggle');
  if (langToggle) langToggle.addEventListener('click', function () { setLang(root.lang === 'en' ? 'it' : 'en'); });
  try { if (localStorage.getItem(SITE.slug + '-lang') === 'en') setLang('en'); } catch (e) {}

  /* action-bar mobile */
  var actionBar = document.getElementById('actionBar');
  if (actionBar) {
    var onScroll = function () { actionBar.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.6); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }
})();
