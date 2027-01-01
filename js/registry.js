/* ==========================================================================
   registry.js — Shared namespace, safe DOM helpers, parallax & particle engine
   ========================================================================== */
(function () {
  'use strict';

  var NY = window.NY2027 || {};
  NY.languages = NY.languages || {};
  NY.scenes = NY.scenes || {};
  NY.languageOrder = ['hi', 'en', 'ja', 'ko', 'zh', 'es', 'fr', 'de', 'ru', 'ar'];

  /** Returns true when the visitor prefers reduced motion. */
  NY.prefersReducedMotion = function () {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };

  /**
   * Sanitizes a visitor name from input or URL.
   * Accepts letters, spaces, and punctuation in ANY script (Unicode safe).
   * Strips control characters and enforces a 60-character cap.
   */
  NY.sanitizeName = function (raw) {
    if (typeof raw !== 'string') return '';
    var cleaned = raw.replace(/[\u0000-\u001F\u007F]/g, '').replace(/\s+/g, ' ').trim();
    if (cleaned.length > 60) cleaned = cleaned.slice(0, 60).trim();
    return cleaned;
  };

  /** Replaces {name} safely in a plain-text sentence template. */
  NY.formatName = function (template, name) {
    return String(template || '').split('{name}').join(name);
  };

  /** Removes all child nodes from an element. */
  NY.clearEl = function (node) {
    while (node && node.firstChild) {
      node.removeChild(node.firstChild);
    }
  };

  /**
   * Safe DOM element builder.
   * Strings passed as children are ALWAYS inserted via createTextNode (XSS-safe).
   */
  NY.el = function (tag, attrs) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        var val = attrs[key];
        if (val === null || val === undefined || val === false) return;
        if (key === 'className') {
          node.className = val;
        } else if (key === 'text') {
          node.textContent = val;
        } else if (key === 'style' && typeof val === 'object') {
          Object.keys(val).forEach(function (prop) {
            node.style.setProperty(prop, val[prop]);
          });
        } else if (key.slice(0, 2) === 'on' && typeof val === 'function') {
          node.addEventListener(key.slice(2).toLowerCase(), val);
        } else {
          node.setAttribute(key, val === true ? '' : String(val));
        }
      });
    }
    for (var i = 2; i < arguments.length; i++) {
      var child = arguments[i];
      if (child === null || child === undefined || child === false) continue;
      if (Array.isArray(child)) {
        child.forEach(function (c) {
          if (c === null || c === undefined || c === false) return;
          node.appendChild(typeof c === 'string' || typeof c === 'number'
            ? document.createTextNode(String(c))
            : c);
        });
      } else {
        node.appendChild(typeof child === 'string' || typeof child === 'number'
          ? document.createTextNode(String(child))
          : child);
      }
    }
    return node;
  };

  /**
   * Parses trusted static SVG markup written by our own scene modules
   * (never pass user input into this helper!).
   */
  NY.parseSvg = function (svgMarkup) {
    var parser = new DOMParser();
    var doc = parser.parseFromString(svgMarkup, 'image/svg+xml');
    var svg = doc.documentElement;
    if (!svg || svg.nodeName.toLowerCase() === 'parsererror') {
      return document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    }
    return document.importNode(svg, true);
  };

  /** Smooth pointer + scroll parallax for layered SVG hero scenery. */
  NY.setupParallax = function (container) {
    if (!container || NY.prefersReducedMotion()) return function () {};
    var layers = Array.prototype.slice.call(container.querySelectorAll('[data-depth]'));
    if (!layers.length) return function () {};

    var targetX = 0;
    var targetY = 0;
    var currentX = 0;
    var currentY = 0;
    var scrollY = window.scrollY || 0;
    var rafId = null;

    function update() {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      for (var i = 0; i < layers.length; i++) {
        var depth = parseFloat(layers[i].getAttribute('data-depth')) || 0;
        var tx = currentX * depth * 28;
        var ty = currentY * depth * 20 + scrollY * depth * 0.16;
        layers[i].style.transform = 'translate3d(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,0)';
      }
      if (Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002) {
        rafId = requestAnimationFrame(update);
      } else {
        rafId = null;
      }
    }

    function schedule() {
      if (!rafId) rafId = requestAnimationFrame(update);
    }

    function onMove(e) {
      var w = window.innerWidth || 1;
      var h = window.innerHeight || 1;
      targetX = (e.clientX / w - 0.5) * 2;
      targetY = (e.clientY / h - 0.5) * 2;
      schedule();
    }

    function onScroll() {
      scrollY = Math.min(window.scrollY || 0, 900);
      schedule();
    }

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    schedule();

    return function () {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  };

  /**
   * One-shot celebration burst overlay (canvas) used on name submit & feature completion.
   * Supports palettes and shapes per culture.
   */
  var burstState = {
    canvas: null,
    ctx: null,
    particles: [],
    rafId: null,
    dpr: 1
  };

  function ensureBurstCanvas() {
    if (!burstState.canvas) {
      burstState.canvas = document.getElementById('celebration-canvas');
      if (burstState.canvas) {
        burstState.ctx = burstState.canvas.getContext('2d');
      }
    }
    if (!burstState.canvas) return false;
    burstState.dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = window.innerWidth;
    var h = window.innerHeight;
    if (burstState.canvas.width !== Math.floor(w * burstState.dpr) ||
        burstState.canvas.height !== Math.floor(h * burstState.dpr)) {
      burstState.canvas.width = Math.floor(w * burstState.dpr);
      burstState.canvas.height = Math.floor(h * burstState.dpr);
    }
    return true;
  }

  function stepBurst() {
    if (!burstState.ctx || !burstState.canvas) return;
    var ctx = burstState.ctx;
    var w = window.innerWidth;
    var h = window.innerHeight;
    ctx.setTransform(burstState.dpr, 0, 0, burstState.dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    var alive = [];
    for (var i = 0; i < burstState.particles.length; i++) {
      var p = burstState.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= p.drag;
      p.vy *= p.drag;
      p.rot += p.vrot;
      p.life -= p.decay;
      if (p.life <= 0) continue;
      alive.push(p);

      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;

      if (p.shape === 'petal') {
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 1.3, p.size * 0.65, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === 'star') {
        var spikes = 8;
        ctx.beginPath();
        for (var s = 0; s < spikes * 2; s++) {
          var rad = s % 2 === 0 ? p.size * 1.25 : p.size * 0.52;
          var ang = (Math.PI * s) / spikes;
          if (s === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        }
        ctx.closePath();
        ctx.fill();
      } else if (p.shape === 'ring') {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.stroke();
      } else if (p.shape === 'confetti') {
        ctx.fillRect(-p.size, -p.size * 0.45, p.size * 2, p.size * 0.9);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    burstState.particles = alive;
    if (alive.length > 0) {
      burstState.rafId = requestAnimationFrame(stepBurst);
    } else {
      ctx.clearRect(0, 0, w, h);
      burstState.rafId = null;
    }
  }

  /**
   * Triggers a celebratory burst at (x, y).
   * Respects prefers-reduced-motion.
   */
  NY.burst = function (options) {
    if (NY.prefersReducedMotion()) return;
    if (!ensureBurstCanvas()) return;
    var opts = options || {};
    var x = typeof opts.x === 'number' ? opts.x : window.innerWidth * 0.5;
    var y = typeof opts.y === 'number' ? opts.y : window.innerHeight * 0.36;
    var count = opts.count || 64;
    var colors = opts.colors || ['#ffd76a', '#ff9d1c', '#ffffff', '#ff5b8b'];
    var shape = opts.shape || 'confetti';
    var speed = opts.speed || 7.5;

    for (var i = 0; i < count; i++) {
      var angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      var mag = speed * (0.35 + Math.random() * 0.85);
      burstState.particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * mag,
        vy: Math.sin(angle) * mag - (opts.lift || 1.8),
        gravity: typeof opts.gravity === 'number' ? opts.gravity : 0.14,
        drag: opts.drag || 0.975,
        size: (opts.size || 5.2) * (0.6 + Math.random() * 0.75),
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.22,
        color: colors[i % colors.length],
        shape: shape,
        life: 0.95 + Math.random() * 0.35,
        decay: 0.011 + Math.random() * 0.01
      });
    }

    if (!burstState.rafId) {
      burstState.rafId = requestAnimationFrame(stepBurst);
    }
  };

  /**
   * Shared ambient background canvas runner.
   * Modes: 'marigolds' | 'sakura' | 'embers' | 'fireworks' | 'petals' | 'grapes' | 'bubbles' | 'snow' | 'stars'
   */
  NY.startAmbient = function (canvas, mode, palette) {
    if (!canvas) return function () {};
    var ctx = canvas.getContext('2d');
    if (!ctx) return function () {};

    var colors = palette || ['#ffd76a', '#ff9d1c', '#ffdf9a'];
    var w = window.innerWidth;
    var h = window.innerHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var items = [];
    var rockets = [];
    var rafId = null;
    var stopped = false;

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    function seedItem(randomY) {
      var base = {
        x: Math.random() * w,
        y: randomY ? Math.random() * h : (mode === 'bubbles' || mode === 'embers' ? h + 20 : -20),
        size: 3 + Math.random() * 6,
        alpha: 0.28 + Math.random() * 0.58,
        speedY: 0.35 + Math.random() * 1.1,
        speedX: (Math.random() - 0.5) * 0.65,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.03,
        color: colors[Math.floor(Math.random() * colors.length)]
      };
      if (mode === 'bubbles') {
        base.size = 2 + Math.random() * 7;
        base.speedY = -(0.5 + Math.random() * 1.4);
      } else if (mode === 'embers') {
        base.size = 1.6 + Math.random() * 3.4;
        base.speedY = -(0.4 + Math.random() * 1.1);
      } else if (mode === 'snow') {
        base.size = 1.8 + Math.random() * 4.2;
        base.speedY = 0.45 + Math.random() * 1.25;
      } else if (mode === 'stars') {
        base.size = 1 + Math.random() * 3.2;
        base.speedY = 0;
        base.y = Math.random() * h;
      }
      return base;
    }

    var count = mode === 'stars' ? 90 : (mode === 'fireworks' ? 50 : 42);
    for (var i = 0; i < count; i++) items.push(seedItem(true));

    function drawStatic() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < Math.min(items.length, 32); i++) {
        var it = items[i];
        ctx.save();
        ctx.globalAlpha = it.alpha * 0.55;
        ctx.fillStyle = it.color;
        ctx.beginPath();
        ctx.arc(it.x, it.y, it.size * 0.85, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    if (NY.prefersReducedMotion()) {
      drawStatic();
      window.addEventListener('resize', function () {
        resize();
        drawStatic();
      });
      return function () { stopped = true; };
    }

    function launchAmbientFirework() {
      var fx = w * (0.14 + Math.random() * 0.72);
      var fy = h * (0.12 + Math.random() * 0.34);
      var col = colors[Math.floor(Math.random() * colors.length)];
      for (var j = 0; j < 26; j++) {
        var ang = (Math.PI * 2 * j) / 26 + Math.random() * 0.2;
        var sp = 1.1 + Math.random() * 3.1;
        rockets.push({
          x: fx,
          y: fy,
          vx: Math.cos(ang) * sp,
          vy: Math.sin(ang) * sp,
          life: 1,
          color: col,
          size: 1.8 + Math.random() * 1.8
        });
      }
    }

    var frame = 0;
    function tick() {
      if (stopped) return;
      frame++;
      ctx.clearRect(0, 0, w, h);

      if (mode === 'fireworks' && frame % 85 === 15) {
        launchAmbientFirework();
      }

      for (var i = 0; i < items.length; i++) {
        var p = items[i];
        if (mode === 'stars') {
          var twinkle = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(frame * 0.025 + p.phase));
          ctx.save();
          ctx.globalAlpha = p.alpha * twinkle;
          ctx.fillStyle = p.color;
          ctx.translate(p.x, p.y);
          if (i % 5 === 0) {
            ctx.beginPath();
            for (var s = 0; s < 16; s++) {
              var r = s % 2 === 0 ? p.size * 2.1 : p.size * 0.8;
              var a = (Math.PI * s) / 8;
              if (s === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
              else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
            }
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
          continue;
        }

        if (mode === 'fireworks') {
          var tw = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(frame * 0.03 + p.phase));
          ctx.globalAlpha = p.alpha * tw * 0.65;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.38, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }

        p.y += p.speedY;
        p.x += p.speedX + Math.sin(frame * 0.018 + p.phase) * 0.45;
        p.rot += p.vrot;

        if ((p.speedY > 0 && p.y > h + 28) || (p.speedY < 0 && p.y < -28) || p.x < -30 || p.x > w + 30) {
          items[i] = seedItem(false);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);

        if (mode === 'sakura' || mode === 'marigolds' || mode === 'petals') {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 1.15, p.size * 0.62, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (mode === 'bubbles') {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = 'rgba(255,255,255,0.22)';
          ctx.beginPath();
          ctx.arc(-p.size * 0.3, -p.size * 0.3, p.size * 0.25, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (rockets.length > 0) {
        var next = [];
        for (var k = 0; k < rockets.length; k++) {
          var rk = rockets[k];
          rk.x += rk.vx;
          rk.y += rk.vy;
          rk.vy += 0.035;
          rk.vx *= 0.985;
          rk.life -= 0.017;
          if (rk.life <= 0) continue;
          next.push(rk);
          ctx.save();
          ctx.globalAlpha = rk.life * 0.85;
          ctx.fillStyle = rk.color;
          ctx.beginPath();
          ctx.arc(rk.x, rk.y, rk.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        rockets = next;
      }

      rafId = requestAnimationFrame(tick);
    }

    window.addEventListener('resize', resize);
    rafId = requestAnimationFrame(tick);

    return function () {
      stopped = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  };

  window.NY2027 = NY;
})();
