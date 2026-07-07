/* ============================================================
   Abdullah Khalaf — the journey engine
   Scenes 0–5: scroll-scrubbed frame sequences on canvas.
   Scene 6: normal flow, light world.
   Chapters mode: mobile / reduced motion / no canvas.
   ============================================================ */
(function () {
  'use strict';

  var MANIFEST = window.FRAME_MANIFEST || {};
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var small = window.matchMedia('(max-width: 820px)').matches;
  var canvas = document.getElementById('world');
  var ctx = null;
  try { ctx = canvas.getContext('2d', { alpha: false }); } catch (e) { ctx = null; }
  var hasGSAP = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
  var forceFlat = /[?&]flat=1/.test(location.search);
  var cinematic = !!ctx && hasGSAP && !reduced && !small && !forceFlat;

  /* ---------- shared: contact form ---------- */
  function initForm() {
    var form = document.getElementById('contactForm');
    var msg = document.getElementById('formMsg');
    if (!form) return;
    form.querySelectorAll('input, textarea').forEach(function (el) {
      var sync = function () { el.closest('.field').classList.toggle('filled', el.value.trim() !== ''); };
      el.addEventListener('blur', sync);
      el.addEventListener('input', sync);
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      msg.textContent = 'Sending…';
      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      }).then(function (r) {
        if (r.ok) {
          form.reset();
          form.querySelectorAll('.field').forEach(function (f) { f.classList.remove('filled'); });
          msg.textContent = 'Got it. I read every one of these. Talk soon.';
        } else {
          msg.textContent = 'Something broke. Give it a minute and try again.';
        }
      }).catch(function () {
        msg.textContent = 'Something broke. Give it a minute and try again.';
      });
    });
  }

  function initAskOS() {
    var ask = document.getElementById('askOS');
    var message = document.getElementById('f-message');
    if (!ask || !message) return;
    ask.addEventListener('click', function () {
      message.value = 'Tell me about Claude OS.';
      message.closest('.field').classList.add('filled');
      setTimeout(function () { message.focus({ preventScroll: true }); }, 900);
    });
  }

  /* ---------- chapters mode (mobile / reduced motion / fallback) ---------- */
  function initChapters() {
    document.body.classList.add('chapters', 'lightui-safe');
    var loader = document.getElementById('loader');
    if (loader) loader.remove();

    document.querySelectorAll('.beat[data-bg]').forEach(function (beat) {
      var key = beat.getAttribute('data-bg');
      var suffix = small ? '-m' : '';
      beat.style.backgroundImage = "url('assets/img/poster-" + key + suffix + ".webp')";
      beat.setAttribute('data-parallax', '');
      // carry the background to sibling beats of the same scene
      var next = beat.nextElementSibling;
      while (next && next.classList.contains('beat') && !next.hasAttribute('data-bg')) {
        next.style.backgroundImage = beat.style.backgroundImage;
        next.setAttribute('data-parallax', '');
        next = next.nextElementSibling;
      }
    });

    // light theme once the future section is in view
    var future = document.getElementById('future');
    if ('IntersectionObserver' in window && future) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { document.body.classList.toggle('lightui', en.isIntersecting); });
      }, { rootMargin: '-40% 0px -40% 0px' }).observe(future);
    }

    if (!reduced && 'IntersectionObserver' in window) {
      // gentle content reveals
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.style.transition = 'opacity .9s ease, transform .9s ease';
            en.target.style.opacity = 1;
            en.target.style.transform = 'none';
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.25 });
      document.querySelectorAll('.beat > *, .claude-os .os-line, .promise, .pillar').forEach(function (el) {
        el.style.opacity = 0;
        el.style.transform = 'translateY(26px)';
        io.observe(el);
      });

      // soft parallax on scene backgrounds
      var pBeats = Array.prototype.slice.call(document.querySelectorAll('.beat[data-parallax]'));
      var ticking = false;
      function parallax() {
        ticking = false;
        var vh = window.innerHeight;
        pBeats.forEach(function (b) {
          var r = b.getBoundingClientRect();
          if (r.bottom < 0 || r.top > vh) return;
          var f = (r.top + r.height / 2 - vh / 2) / vh; // -1 .. 1
          b.style.backgroundPosition = 'center ' + (50 + f * 12) + '%';
        });
      }
      window.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; requestAnimationFrame(parallax); }
      }, { passive: true });
      parallax();
    }

    // simple progress line
    var line = document.querySelector('.progressline');
    window.addEventListener('scroll', function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      line.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
    }, { passive: true });

    initForm();
    initAskOS();
  }

  /* ---------- cinematic mode ---------- */
  function initCinematic() {
    gsap.registerPlugin(ScrollTrigger);
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (!location.hash) window.scrollTo(0, 0);

    /* ----- sequences ----- */
    function seq(key) {
      var m = MANIFEST[key] || { count: 0 };
      return {
        key: key,
        count: m.count || 0,
        path: 'frames/' + key + '/',
        pad: m.pad || 4,
        ext: m.ext || '.webp',
        imgs: [],
        ready: false,
        poster: null
      };
    }
    var SEQS = {
      hero: seq('hero'),
      cubicles: seq('cubicles'),
      office: seq('office'),
      storm: seq('storm'),
      order: seq('order')
    };

    // scene windows on the 0–100 master timeline
    var SCENES = [
      { key: 'hero',     a: 0.0,  b: 22.0 },
      { key: 'cubicles', a: 22.0, b: 36.75 },
      { key: 'office',   a: 36.75, b: 50.75 },
      { key: 'storm',    a: 50.75, b: 66.5 },
      { key: 'order',    a: 65.3,  b: 88.0 } // overlaps storm: crossfade
    ];
    // hero frames only scrub during the dive (8 → 22)
    var HERO_SCRUB_START = 8.0;

    var CRT_RECT = { x: 0.695, y: 0.276, w: 0.152, h: 0.270 }; // normalized, tuned to the hero frame
    var HERO_ANCHOR = { x: 0.770, y: 0.410 }; // center of the CRT screen: dive zooms into it

    var CACHE_VER = MANIFEST._v ? '?v=' + MANIFEST._v : '';

    function loadPoster(key, cb) {
      var img = new Image();
      img.onload = function () { SEQS[key].poster = img; if (cb) cb(); dirty = true; };
      img.onerror = function () { if (cb) cb(); };
      img.src = 'assets/img/poster-' + key + '.webp' + CACHE_VER;
    }

    function loadSeq(key, onProgress) {
      return new Promise(function (resolve) {
        var s = SEQS[key];
        if (!s.count) { resolve(); return; }
        var done = 0, i;
        var mark = function () {
          done++;
          if (onProgress) onProgress(done / s.count);
          if (done === s.count) { s.ready = true; dirty = true; resolve(); }
        };
        for (i = 0; i < s.count; i++) {
          (function (idx) {
            var img = new Image();
            img.onload = mark;
            img.onerror = mark;
            img.src = s.path + String(idx + 1).padStart(s.pad, '0') + s.ext + CACHE_VER;
            s.imgs[idx] = img;
          })(i);
        }
      });
    }

    /* ----- canvas ----- */
    var DPR = Math.min(window.devicePixelRatio || 1, 1.6);
    var cw = 0, ch = 0;
    var dirty = true;
    var crtFade = { v: 0 };
    var state = { p: 0, heroZoom: 1 };

    function resize() {
      cw = window.innerWidth; ch = window.innerHeight;
      canvas.width = Math.round(cw * DPR);
      canvas.height = Math.round(ch * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.imageSmoothingEnabled = true;
      placeCRT();
      dirty = true;
    }

    function coverPlacement(img, zoom, ax, ay) {
      var iw = img.naturalWidth, ih = img.naturalHeight;
      var s0 = Math.max(cw / iw, ch / ih);
      var s = s0 * zoom;
      var dx0 = (cw - iw * s0) / 2, dy0 = (ch - ih * s0) / 2;
      var X0 = dx0 + ax * iw * s0, Y0 = dy0 + ay * ih * s0;
      return { x: X0 - ax * iw * s, y: Y0 - ay * ih * s, w: iw * s, h: ih * s };
    }

    function frameFor(s, t) {
      if (!s.ready || !s.count) return s.poster;
      var i = Math.round(t * (s.count - 1));
      if (i < 0) i = 0; if (i > s.count - 1) i = s.count - 1;
      var img = s.imgs[i];
      return (img && img.complete && img.naturalWidth) ? img : s.poster;
    }

    function drawScene(key, t, alpha) {
      var s = SEQS[key];
      var img = frameFor(s, t);
      if (!img) return;
      var zoom = 1, ax = 0.5, ay = 0.5;
      if (key === 'hero') { zoom = state.heroZoom; ax = HERO_ANCHOR.x; ay = HERO_ANCHOR.y; }
      var r = coverPlacement(img, zoom, ax, ay);
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, r.x, r.y, r.w, r.h);
      ctx.globalAlpha = 1;
    }

    function render() {
      if (!dirty) return;
      dirty = false;
      var p = state.p;
      ctx.fillStyle = '#0c0b0e';
      ctx.fillRect(0, 0, cw, ch);

      // collect active scenes (max two during a crossfade)
      var active = [];
      for (var i = 0; i < SCENES.length; i++) {
        var sc = SCENES[i];
        if (p >= sc.a && p <= sc.b) active.push(sc);
      }
      if (!active.length) active.push(p < SCENES[0].a ? SCENES[0] : SCENES[SCENES.length - 1]);

      for (var j = 0; j < active.length; j++) {
        var scn = active[j];
        var t = (p - scn.a) / (scn.b - scn.a);
        if (scn.key === 'hero') {
          t = p <= HERO_SCRUB_START ? 0 : (p - HERO_SCRUB_START) / (scn.b - HERO_SCRUB_START);
        }
        if (t < 0) t = 0; if (t > 1) t = 1;
        var alpha = 1;
        if (j > 0) { // crossfading in over the previous
          var prev = active[j - 1];
          alpha = (p - scn.a) / Math.max(0.001, prev.b - scn.a);
          if (alpha < 0) alpha = 0; if (alpha > 1) alpha = 1;
        }
        drawScene(scn.key, t, alpha);
      }

      // CRT terminal overlay: intro fade-in × scroll fade-out, so the
      // intro and the scrub can never fight over its opacity.
      var pf = p <= 8 ? 1 : p >= 9.6 ? 0 : 1 - (p - 8) / 1.6;
      var co = crtFade.v * pf;
      crt.style.opacity = co;
      crt.style.visibility = co > 0.01 ? 'visible' : 'hidden';
    }
    gsap.ticker.add(render);

    /* ----- CRT terminal ----- */
    var crt = document.getElementById('crt');
    var crtText = document.getElementById('crtText');
    function placeCRT() {
      // reference frame: the hero poster/frames (all share aspect)
      var img = SEQS.hero.poster || (SEQS.hero.ready ? SEQS.hero.imgs[0] : null);
      if (!img || !img.naturalWidth) return;
      var r = coverPlacement(img, 1, 0.5, 0.5);
      var x = r.x + CRT_RECT.x * r.w;
      var y = r.y + CRT_RECT.y * r.h;
      var w = CRT_RECT.w * r.w;
      var h = CRT_RECT.h * r.h;
      crt.style.left = x + 'px';
      crt.style.top = y + 'px';
      crt.style.width = w + 'px';
      crt.style.height = h + 'px';
      crt.style.setProperty('--crt-fs', Math.max(8, w / 26) + 'px');
      crtText.style.fontSize = Math.max(8, w / 26) + 'px';
    }

    var BOOT = [
      '> loading business_as_usual',
      '> reports........ BY HAND',
      '> follow-ups..... LOST',
      '> knowledge...... IN HEADS',
      '> ERROR: TOO SLOW'
    ];
    function typeBoot() {
      var li = 0, ci = 0, out = '';
      function tick() {
        if (li >= BOOT.length) {
          crtText.innerHTML = out + '\n> <span class="cursor">█</span>';
          return;
        }
        var line = BOOT[li];
        ci++;
        if (ci >= line.length) { out += line + '\n'; li++; ci = 0; }
        crtText.innerHTML = out + line.slice(0, ci) + '<span class="cursor">█</span>';
        var delay = ci === 0 ? 340 : 22 + Math.random() * 30;
        setTimeout(tick, delay);
      }
      tick();
    }

    /* ----- word reveals ----- */
    function splitWords(el) {
      var walk = function (node) {
        var kids = Array.prototype.slice.call(node.childNodes);
        kids.forEach(function (k) {
          if (k.nodeType === 3) {
            var frag = document.createDocumentFragment();
            k.textContent.split(/(\s+)/).forEach(function (part) {
              if (!part) return;
              if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
              var m = document.createElement('span'); m.className = 'wm';
              var w = document.createElement('span'); w.className = 'w';
              w.textContent = part;
              m.appendChild(w); frag.appendChild(m);
            });
            node.replaceChild(frag, k);
          } else if (k.nodeType === 1 && !k.classList.contains('wm')) {
            walk(k);
          }
        });
      };
      walk(el);
      return el.querySelectorAll('.w');
    }

    /* ----- master timeline ----- */
    var tl = gsap.timeline({ paused: false });
    tl.to(state, { p: 100, duration: 100, ease: 'none' }, 0);
    tl.eventCallback('onUpdate', function () { dirty = true; });

    function beatIn(selector, at, opts) {
      opts = opts || {};
      var el = document.querySelector(selector);
      if (!el) return;
      var words = [];
      el.querySelectorAll('.display, .display-2, .line-l, .line-xl').forEach(function (t) {
        words = words.concat(Array.prototype.slice.call(splitWords(t)));
      });
      tl.set(el, { visibility: 'visible', pointerEvents: 'none' }, at);
      tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.7, ease: 'power2.out' }, at);
      if (words.length) {
        tl.fromTo(words, { yPercent: 112 }, {
          yPercent: 0, duration: 1.5, ease: 'power3.out',
          stagger: { each: Math.min(0.09, 1.2 / words.length) }
        }, at);
      }
      var rest = el.querySelectorAll('.kicker, .era, .sub, .hint');
      if (rest.length) {
        tl.fromTo(rest, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 1.1, ease: 'power2.out', stagger: 0.18 }, at + 0.35);
      }
      var hold = opts.hold || 3;
      var outAt = at + hold;
      tl.to(el, { opacity: 0, y: opts.exitY != null ? opts.exitY : -34, duration: 0.9, ease: 'power2.in' }, outAt);
      tl.set(el, { visibility: 'hidden', y: 0 }, outAt + 0.95);
    }

    /* Scene 0 — hold, then the dive (8–22) */
    tl.to(state, { heroZoom: 1.9, duration: 3.4, ease: 'power2.in' }, 18.6);

    // hero text: present from load (revealed by intro), exits as the dive starts
    tl.to('.beat-hero .hint', { opacity: 0, duration: 0.7 }, 7.2);
    tl.to('.beat-hero', { opacity: 0, y: -46, duration: 1.6, ease: 'power2.in' }, 8.6);
    tl.set('.beat-hero', { visibility: 'hidden' }, 10.4);

    // dive fx
    tl.fromTo('.aberr', { opacity: 0 }, { opacity: 0.9, duration: 5.5, ease: 'power1.in' }, 15.5);
    tl.fromTo('.glow', { opacity: 0 }, { opacity: 1, duration: 4.2, ease: 'power2.in' }, 17.4);
    tl.fromTo('.scanjitter', { opacity: 0 }, { opacity: 0.85, duration: 0.5 }, 21.2);
    tl.to('.scanjitter', {
      keyframes: [{ y: -14 }, { y: 9 }, { y: -6 }, { y: 12 }, { y: 0 }],
      duration: 1.2, ease: 'steps(5)'
    }, 21.2);
    tl.fromTo('.flash', { opacity: 0 }, { opacity: 1, duration: 0.55, ease: 'power3.in' }, 21.45);
    // the cut hides here: hero → cubicles at p=22
    tl.to('.flash', { opacity: 0, duration: 1.3, ease: 'power2.out' }, 22.05);
    tl.to('.scanjitter', { opacity: 0, duration: 0.6 }, 22.3);
    tl.to('.glow', { opacity: 0, duration: 1.0 }, 22.05);
    tl.to('.aberr', { opacity: 0, duration: 1.4 }, 22.2);

    /* Scene 2 — 1995 (22–36.75) */
    beatIn('.beat-a', 24.0, { hold: 4.6 });
    beatIn('.beat-b', 30.4, { hold: 3.8 });

    // era transition dip: cubicles → office
    tl.fromTo('.veil', { opacity: 0 }, { opacity: 1, duration: 1.05, ease: 'power2.in' }, 35.55);
    tl.to('.veil', { opacity: 0, duration: 1.2, ease: 'power2.out' }, 36.8);

    /* Scene 3 — 2015 (36.75–50.75) */
    beatIn('.beat-c', 38.6, { hold: 4.4 });
    beatIn('.beat-d', 44.8, { hold: 3.9 });

    tl.fromTo('.veil', { opacity: 0 }, { opacity: 1, duration: 1.05, ease: 'power2.in' }, 49.55);
    tl.to('.veil', { opacity: 0, duration: 1.2, ease: 'power2.out' }, 50.8);

    /* Scene 4 — the storm (50.75–66.5) */
    tl.fromTo('.aberr', { opacity: 0 }, { opacity: 0.4, duration: 3 }, 52);
    beatIn('.beat-e', 52.4, { hold: 3.4 });
    beatIn('.beat-f', 57.4, { hold: 3.4 });
    beatIn('.beat-g', 62.2, { hold: 3.2 });
    tl.to('.aberr', { opacity: 0, duration: 2.4 }, 65.4);

    /* Scene 5 — the turn (order clip crossfades in around 65.3–66.5) */
    beatIn('.beat-turn', 68.2, { hold: 4.6 });

    // pillars: one at a time, as order forms
    (function () {
      var el = document.querySelector('.beat-pillars');
      tl.set(el, { visibility: 'visible' }, 74.0);
      tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 74.0);
      gsap.utils.toArray('.pillar').forEach(function (pl, i) {
        tl.fromTo(pl, { opacity: 0, y: 44 }, { opacity: 1, y: 0, duration: 1.6, ease: 'power3.out' }, 74.4 + i * 2.1);
      });
      tl.to(el, { opacity: 0, y: -30, duration: 1.1, ease: 'power2.in' }, 82.6);
      tl.set(el, { visibility: 'hidden' }, 83.8);
    })();

    /* Arrival — wash to cream, the mark draws itself (84–97) */
    tl.fromTo('.wash', { opacity: 0 }, { opacity: 1, duration: 5.5, ease: 'power1.inOut' }, 84);
    tl.fromTo('.arrival-mark', { opacity: 0 }, { opacity: 1, duration: 1.2 }, 89);
    tl.fromTo('.arrival-mark .am-dot', { opacity: 0 }, { opacity: 1, duration: 0.7, stagger: 0.55 }, 89.4);
    tl.fromTo('.arrival-mark .am-line', { strokeDashoffset: 208 }, { strokeDashoffset: 0, duration: 3.4, ease: 'power2.inOut' }, 91);
    tl.fromTo('.arrival-mark .am-end', { opacity: 0 }, { opacity: 1, duration: 0.5 }, 94.4);
    tl.fromTo('.arrival-mark .am-ring', { opacity: 0, scale: 0.4, transformOrigin: 'center' }, { opacity: 1, scale: 1, duration: 1.1, ease: 'back.out(2.2)' }, 94.7);

    /* ----- scroll plumbing ----- */
    var lenis = new Lenis({ lerp: 0.095, wheelMultiplier: 1.0 });
    window.__lenis = lenis;
    window.__SEQS = SEQS; window.__state = state;
    // Lenis re-enters scroll handling while ScrollTrigger measures, corrupting
    // trigger positions on any mid-scroll refresh (e.g. window resize). Pause it.
    ScrollTrigger.addEventListener('refreshInit', function () { lenis.stop(); });
    ScrollTrigger.addEventListener('refresh', function () { lenis.start(); });
    window.__seek = function (p) { // test hook: jump scroll to journey progress p (0–100) and snap the scrub
      var st = window.__journeyST;
      var y = st.start + (st.end - st.start) * (p / 100);
      lenis.scrollTo(y, { immediate: true, force: true });
      ScrollTrigger.update();
      var tw = st.getTween && st.getTween();
      if (tw) tw.progress(1);
      dirty = true;
      render();
      return { y: y, p: state.p };
    };
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);

    // #journey starts at the very top of the page, so the trigger can use
    // absolute numbers — immune to any mid-scroll measurement weirdness.
    window.__journeyST = ScrollTrigger.create({
      start: 0,
      end: function () {
        return document.getElementById('journey').offsetHeight - window.innerHeight;
      },
      scrub: 0.65,
      animation: tl,
      onUpdate: function (self) {
        document.body.classList.toggle('lightui', self.progress > 0.84);
      }
    });
    document.body.classList.toggle('lightui', window.scrollY > window.innerHeight * 9);

    gsap.to('.progressline', {
      scaleX: 1, ease: 'none',
      scrollTrigger: {
        start: 0,
        end: function () { return ScrollTrigger.maxScroll(window); },
        scrub: 0.3
      }
    });

    // future section content reveals (normal flow world)
    gsap.utils.toArray('#future .display, #future .era, .claude-os .os-line, .promise').forEach(function (el) {
      gsap.fromTo(el, { opacity: 0, y: 34 }, {
        opacity: 1, y: 0, duration: 1.15, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 82%' }
      });
    });

    function smoothTo(selector, duration) {
      var before = window.scrollY;
      lenis.scrollTo(selector, { duration: duration, easing: function (t) { return 1 - Math.pow(1 - t, 3); } });
      setTimeout(function () { // belt: if Lenis didn't move, let the browser do it
        if (Math.abs(window.scrollY - before) < 40) {
          var el = document.querySelector(selector);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 350);
    }
    document.querySelector('.skip-pill').addEventListener('click', function (e) {
      e.preventDefault();
      smoothTo('#contact', 2.2);
    });
    var askOS = document.getElementById('askOS');
    if (askOS) askOS.addEventListener('click', function (e) {
      e.preventDefault();
      smoothTo('#contact', 1.4);
    });

    window.addEventListener('resize', function () { resize(); ScrollTrigger.refresh(); });
    resize();

    /* ----- loader: act zero ----- */
    var loader = document.getElementById('loader');
    var ldLine = document.getElementById('ld-line');
    var LD_LEN = 208;
    var heroBeats = document.querySelector('.beat-hero');

    // hero text starts hidden; intro reveals it
    gsap.set(heroBeats, { visibility: 'visible', opacity: 1 });
    var heroWords = [];
    heroBeats.querySelectorAll('.display').forEach(function (t) {
      heroWords = splitWords(t);
    });
    gsap.set(heroWords, { yPercent: 112 });
    gsap.set(heroBeats.querySelectorAll('.kicker, .sub, .hint'), { opacity: 0, y: 24 });
    gsap.set('#crt', { opacity: 0 });

    function setLoad(f) {
      ldLine.style.strokeDashoffset = String(LD_LEN * (1 - f));
    }
    setLoad(0.04);

    // preload: posters first (instant), then the hero sequence gates the reveal
    ['hero', 'cubicles', 'office', 'storm', 'order'].forEach(function (k) { loadPoster(k); });

    var revealed = false;
    function reveal() {
      if (revealed) return;
      revealed = true;
      placeCRT();
      setLoad(1);
      var intro = gsap.timeline();
      intro.to('#ld-end', { opacity: 1, duration: 0.3 }, 0);
      intro.fromTo('#ld-ring', { opacity: 0, scale: 0.4, transformOrigin: 'center' }, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' }, 0.05);
      intro.to('#loader', { opacity: 0, duration: 0.9, ease: 'power2.inOut' }, 0.55);
      intro.add(function () { loader.classList.add('done'); loader.style.display = 'none'; }, 1.5);
      intro.to(crtFade, { v: 1, duration: 1.4, ease: 'power2.out', onUpdate: function () { dirty = true; } }, 0.8);
      intro.add(typeBoot, 1.35);
      intro.to(heroWords, {
        yPercent: 0, duration: 1.6, ease: 'power3.out', stagger: 0.085
      }, 0.9);
      intro.to(heroBeats.querySelectorAll('.kicker, .sub, .hint'), {
        opacity: 1, y: 0, duration: 1.2, ease: 'power2.out', stagger: 0.16
      }, 1.35);
    }

    var loadChain = loadSeq('hero', function (f) { if (!revealed) setLoad(0.04 + f * 0.96); });
    loadChain.then(reveal);
    // never trap the visitor behind a loader
    setTimeout(reveal, 9000);
    // lazy-load the rest, one scene ahead of the camera
    loadChain
      .then(function () { return loadSeq('cubicles'); })
      .then(function () { return loadSeq('office'); })
      .then(function () { return loadSeq('storm'); })
      .then(function () { return loadSeq('order'); });

    initForm();
    initAskOS();
  }

  if (cinematic) {
    initCinematic();
  } else {
    initChapters();
  }
})();
