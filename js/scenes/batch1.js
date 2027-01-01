/* ==========================================================================
   scenes/batch1.js — Layered SVG parallax heroes, emblems & signature features
   for Hindi (hi), Japanese (ja), and Chinese (zh)
   ========================================================================== */
(function () {
  'use strict';
  var NY = window.NY2027;

  /* ------------------------------------------------------------------------
     1. HINDI — Saffron/magenta rangoli, marigold toran & tap-to-light diyas
     ------------------------------------------------------------------------ */
  NY.scenes.hi = {
    emblemSvg: function () {
      return NY.parseSvg(
        '<svg viewBox="0 0 120 120" fill="none">' +
        '<circle cx="60" cy="60" r="52" stroke="#ffb830" stroke-width="2" stroke-dasharray="5 5" opacity="0.7"/>' +
        '<circle cx="60" cy="60" r="40" fill="rgba(255,157,28,0.14)" stroke="#e82e78" stroke-width="2"/>' +
        '<path d="M22 68c0 20 17 30 38 30s38-10 38-30c-16 8-60 8-76 0Z" fill="#c95a1d" stroke="#ffd76a" stroke-width="2.2"/>' +
        '<path d="M60 22c11 16 14 26 0 40-14-14-11-24 0-40Z" fill="#ffad1e"/>' +
        '<path d="M60 36c6 9 7 14 0 21-7-7-6-12 0-21Z" fill="#fff6c4"/>' +
        '</svg>'
      );
    },
    mountFeature: function (stage, lang, name, ctx) {
      var total = 6;
      var litCount = 0;
      var buttons = [];

      var wrap = NY.el('div', { className: 'diya-rangoli-wrap' });
      var arena = NY.el('div', { className: 'rangoli-canvas-area' });

      // Rangoli SVG that blooms as diyas light up
      var rangoli = NY.parseSvg(
        '<svg class="rangoli-svg" viewBox="0 0 400 400" fill="none">' +
        '<defs>' +
        '<radialGradient id="hiGlow" cx="50%" cy="50%" r="50%">' +
        '<stop offset="0%" stop-color="#ffb830" stop-opacity="0.55"/>' +
        '<stop offset="60%" stop-color="#d62276" stop-opacity="0.22"/>' +
        '<stop offset="100%" stop-color="#250618" stop-opacity="0"/>' +
        '</radialGradient>' +
        '</defs>' +
        '<circle cx="200" cy="200" r="190" fill="url(#hiGlow)"/>' +
        '<g class="rangoli-petal-ring hi-ring-1" style="opacity:0.18;transform:scale(0.55) rotate(-18deg)">' +
        '<circle cx="200" cy="200" r="140" stroke="#ffb830" stroke-width="2" stroke-dasharray="8 8"/>' +
        Array.from({ length: 12 }).map(function (_, i) {
          var a = i * 30;
          return '<ellipse cx="200" cy="96" rx="18" ry="44" fill="' + (i % 2 === 0 ? '#e62e7b' : '#ff9d1c') + '" opacity="0.88" stroke="#ffd76a" stroke-width="1.5" transform="rotate(' + a + ' 200 200)"/>';
        }).join('') +
        '</g>' +
        '<g class="rangoli-petal-ring hi-ring-2" style="opacity:0.25;transform:scale(0.6) rotate(20deg)">' +
        Array.from({ length: 8 }).map(function (_, i) {
          var a = i * 45;
          return '<path d="M200 116 L222 172 L200 198 L178 172 Z" fill="' + (i % 2 === 0 ? '#ffd76a' : '#ff6fa0') + '" transform="rotate(' + a + ' 200 200)"/>';
        }).join('') +
        '</g>' +
        '<circle cx="200" cy="200" r="64" fill="#3a0a24" stroke="#ffd76a" stroke-width="3"/>' +
        '<circle cx="200" cy="200" r="54" stroke="#ff9d1c" stroke-width="1.5" stroke-dasharray="4 4"/>' +
        '</svg>'
      );
      arena.appendChild(rangoli);

      // Center blessing plaque showing recipient's name safely via textContent
      var centerText = NY.el('div', {
        className: 'rangoli-center-name',
        text: name ? name + ' जी' : lang.feature.centerLabel
      });
      arena.appendChild(centerText);

      var status = NY.el('div', {
        className: 'interactive-status',
        'aria-live': 'polite',
        text: NY.formatName(lang.feature.progress.replace('{done}', '0').replace('{total}', String(total)), name)
      });

      function updateRangoli() {
        var ratio = litCount / total;
        var r1 = rangoli.querySelector('.hi-ring-1');
        var r2 = rangoli.querySelector('.hi-ring-2');
        if (r1) {
          r1.style.opacity = String(0.18 + ratio * 0.82);
          r1.style.transform = 'scale(' + (0.55 + ratio * 0.45).toFixed(2) + ') rotate(' + (-18 + ratio * 18).toFixed(1) + 'deg)';
        }
        if (r2) {
          r2.style.opacity = String(0.25 + ratio * 0.75);
          r2.style.transform = 'scale(' + (0.6 + ratio * 0.4).toFixed(2) + ') rotate(' + (20 - ratio * 20).toFixed(1) + 'deg)';
        }

        if (litCount >= total) {
          rangoli.classList.add('rangoli-bloomed');
          status.textContent = name
            ? NY.formatName(lang.feature.completeMsg, name)
            : lang.feature.completeGeneral;
          ctx.celebrate();
          if (NY.audio) NY.audio.chime('bell');
        } else {
          rangoli.classList.remove('rangoli-bloomed');
          status.textContent = lang.feature.progress
            .replace('{done}', String(litCount))
            .replace('{total}', String(total));
        }
      }

      // Place 6 clickable diyas in a balanced ring around the rangoli
      for (var i = 0; i < total; i++) {
        (function (idx) {
          var angle = (Math.PI * 2 * idx) / total - Math.PI / 2;
          var leftPct = 50 + Math.cos(angle) * 42;
          var topPct = 50 + Math.sin(angle) * 42;

          var btn = NY.el('button', {
            type: 'button',
            className: 'diya-ring-btn',
            'aria-pressed': 'false',
            'aria-label': lang.feature.diyaAria.replace('{n}', String(idx + 1)),
            style: { left: leftPct + '%', top: topPct + '%' }
          });

          btn.appendChild(NY.parseSvg(
            '<svg viewBox="0 0 64 64" fill="none">' +
            '<path d="M12 36c0 12 9 18 20 18s20-6 20-18c-8 4-32 4-40 0Z" fill="#c95b1e" stroke="#ffd76a" stroke-width="2"/>' +
            '<g class="diya-flame">' +
            '<path d="M32 10c7 9 8 16 0 24-8-8-7-15 0-24Z" fill="#ffad1c"/>' +
            '<path d="M32 18c3 5 4 9 0 13-4-4-3-8 0-13Z" fill="#fff7c2"/>' +
            '</g>' +
            '</svg>'
          ));

          btn.addEventListener('click', function () {
            if (!btn.classList.contains('lit')) {
              btn.classList.add('lit');
              btn.setAttribute('aria-pressed', 'true');
              litCount++;
              if (NY.audio) NY.audio.chime('spark');
              var rect = btn.getBoundingClientRect();
              NY.burst({
                x: rect.left + rect.width / 2,
                y: rect.top + rect.height / 2,
                count: 20,
                colors: ['#ffd76a', '#ff9d1c', '#e82e78'],
                shape: 'petal',
                speed: 5
              });
              updateRangoli();
            }
          });

          buttons.push(btn);
          arena.appendChild(btn);
        })(i);
      }

      var toolbar = NY.el(
        'div',
        { className: 'feature-toolbar' },
        NY.el('button', {
          type: 'button',
          className: 'primary-btn',
          text: lang.feature.lightAllBtn,
          onClick: function () {
            buttons.forEach(function (b) {
              if (!b.classList.contains('lit')) {
                b.classList.add('lit');
                b.setAttribute('aria-pressed', 'true');
              }
            });
            litCount = total;
            updateRangoli();
          }
        }),
        NY.el('button', {
          type: 'button',
          className: 'ghost-btn',
          text: lang.feature.resetBtn,
          onClick: function () {
            buttons.forEach(function (b) {
              b.classList.remove('lit');
              b.setAttribute('aria-pressed', 'false');
            });
            litCount = 0;
            updateRangoli();
          }
        })
      );

      wrap.appendChild(arena);
      wrap.appendChild(status);
      wrap.appendChild(toolbar);
      stage.appendChild(wrap);
    }
  };

  // Build true HTML container with multi-layer parallax SVG scenery for Hindi
  NY.scenes.hi.heroSvg = function () {
    var root = NY.el('div', { style: { position: 'absolute', inset: '0' } });

    var layerBack = NY.el('div', { className: 'parallax-layer', 'data-depth': '0.35' });
    layerBack.appendChild(NY.parseSvg(
      '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">' +
      '<circle cx="720" cy="430" r="340" stroke="#ffb830" stroke-width="1.4" stroke-dasharray="10 10" opacity="0.22"/>' +
      '<circle cx="720" cy="430" r="240" stroke="#e62e7b" stroke-width="1.8" opacity="0.26"/>' +
      Array.from({ length: 16 }).map(function (_, i) {
        return '<ellipse cx="720" cy="145" rx="22" ry="72" fill="#ff9d1c" opacity="0.1" transform="rotate(' + (i * 22.5) + ' 720 430)"/>';
      }).join('') +
      '</svg>'
    ));

    var layerMid = NY.el('div', { className: 'parallax-layer', 'data-depth': '0.65' });
    layerMid.appendChild(NY.parseSvg(
      '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMin slice" fill="none">' +
      // Marigold garland toran draping across the top
      '<path d="M-20 40 Q 240 160 480 65 Q 720 170 960 65 Q 1200 160 1460 40" stroke="#ffd76a" stroke-width="3" fill="none" opacity="0.6"/>' +
      [40, 120, 200, 290, 380, 480, 570, 650, 720, 800, 880, 960, 1060, 1150, 1240, 1320, 1400].map(function (x, i) {
        var y = 65 + Math.sin(i * 0.9) * 34 + 28;
        var c = i % 3 === 0 ? '#e62e7b' : (i % 2 === 0 ? '#ff9d1c' : '#ffd147');
        return '<circle cx="' + x + '" cy="' + y + '" r="' + (i % 2 === 0 ? 15 : 12) + '" fill="' + c + '" opacity="0.82"/>';
      }).join('') +
      '</svg>'
    ));

    var layerFront = NY.el('div', { className: 'parallax-layer', 'data-depth': '0.95' });
    layerFront.appendChild(NY.parseSvg(
      '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none">' +
      // Bottom temple arch silhouette & glowing side diyas
      '<path d="M0 900 L0 790 Q 360 720 720 790 Q 1080 720 1440 790 L1440 900 Z" fill="#14020b" opacity="0.72"/>' +
      '<ellipse cx="220" cy="775" rx="68" ry="18" fill="#ff9d1c" opacity="0.22"/>' +
      '<ellipse cx="1220" cy="775" rx="68" ry="18" fill="#ff9d1c" opacity="0.22"/>' +
      '<path d="M180 765c0 20 18 28 40 28s40-8 40-28c-16 8-64 8-80 0Z" fill="#a84414" stroke="#ffd76a" stroke-width="2"/>' +
      '<path d="M220 715c10 15 12 24 0 38-12-14-10-23 0-38Z" fill="#ffba24"/>' +
      '<path d="M1180 765c0 20 18 28 40 28s40-8 40-28c-16 8-64 8-80 0Z" fill="#a84414" stroke="#ffd76a" stroke-width="2"/>' +
      '<path d="M1220 715c10 15 12 24 0 38-12-14-10-23 0-38Z" fill="#ffba24"/>' +
      '</svg>'
    ));

    root.appendChild(layerBack);
    root.appendChild(layerMid);
    root.appendChild(layerFront);
    return root;
  };

  /* ------------------------------------------------------------------------
     2. JAPANESE — Rising sun, Mount Fuji, kadomatsu, omikuji & temple bell
     ------------------------------------------------------------------------ */
  NY.scenes.ja = {
    heroSvg: function () {
      var root = NY.el('div', { style: { position: 'absolute', inset: '0' } });

      var sunLayer = NY.el('div', { className: 'parallax-layer', 'data-depth': '0.28' });
      sunLayer.appendChild(NY.parseSvg(
        '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">' +
        '<circle cx="720" cy="360" r="210" fill="#cf2630" opacity="0.24"/>' +
        '<circle cx="720" cy="360" r="145" fill="#cf2630" opacity="0.32"/>' +
        '</svg>'
      ));

      var fujiLayer = NY.el('div', { className: 'parallax-layer', 'data-depth': '0.55' });
      fujiLayer.appendChild(NY.parseSvg(
        '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none">' +
        '<path d="M0 900 L380 510 Q 600 415 720 392 Q 840 415 1060 510 L1440 900 Z" fill="#8b2932" opacity="0.28"/>' +
        '<path d="M555 470 Q 640 410 720 392 Q 800 410 885 470 L832 505 L784 472 L720 514 L656 472 L608 505 Z" fill="#ffffff" opacity="0.9"/>' +
        // Mist bands
        '<rect x="120" y="640" width="460" height="24" rx="12" fill="#fffaf4" opacity="0.6"/>' +
        '<rect x="860" y="680" width="460" height="26" rx="13" fill="#fffaf4" opacity="0.58"/>' +
        '</svg>'
      ));

      var kadomatsuLayer = NY.el('div', { className: 'parallax-layer', 'data-depth': '0.92' });
      kadomatsuLayer.appendChild(NY.parseSvg(
        '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none">' +
        // Left stylized kadomatsu bamboo motif
        '<g transform="translate(80, 620)" opacity="0.82">' +
        '<rect x="26" y="70" width="22" height="190" rx="6" fill="#4f7c54"/>' +
        '<rect x="52" y="38" width="24" height="222" rx="6" fill="#3f6a44"/>' +
        '<rect x="80" y="82" width="22" height="178" rx="6" fill="#5e8d62"/>' +
        '<path d="M10 185h110v95H10z" fill="#b89872" stroke="#7c5636" stroke-width="3"/>' +
        '<path d="M10 218h110M10 236h110" stroke="#7c5636" stroke-width="3"/>' +
        '</g>' +
        // Right stylized kadomatsu bamboo motif
        '<g transform="translate(1230, 620)" opacity="0.82">' +
        '<rect x="26" y="82" width="22" height="178" rx="6" fill="#5e8d62"/>' +
        '<rect x="52" y="38" width="24" height="222" rx="6" fill="#3f6a44"/>' +
        '<rect x="80" y="70" width="22" height="190" rx="6" fill="#4f7c54"/>' +
        '<path d="M10 185h110v95H10z" fill="#b89872" stroke="#7c5636" stroke-width="3"/>' +
        '<path d="M10 218h110M10 236h110" stroke="#7c5636" stroke-width="3"/>' +
        '</g>' +
        '</svg>'
      ));

      root.appendChild(sunLayer);
      root.appendChild(fujiLayer);
      root.appendChild(kadomatsuLayer);
      return root;
    },
    emblemSvg: function () {
      return NY.parseSvg(
        '<svg viewBox="0 0 120 120" fill="none">' +
        '<circle cx="60" cy="46" r="28" fill="#c4232c"/>' +
        '<path d="M12 96 L48 48 L60 64 L72 48 L108 96 Z" fill="#fffaf4" stroke="#8f161f" stroke-width="2.5"/>' +
        '<path d="M48 48 L36 68 H60 Z" fill="#fff"/>' +
        '<path d="M72 48 L62 66 H86 Z" fill="#fff"/>' +
        '</svg>'
      );
    },
    mountFeature: function (stage, lang, name, ctx) {
      var grid = NY.el('div', { className: 'jp-dual-grid' });

      // Left Panel: Omikuji fortune slip
      var omikujiPanel = NY.el('div', { className: 'jp-panel' });
      var slipHolder = NY.el('div', { className: 'omikuji-slip' });

      function showFortune(fortune) {
        NY.clearEl(slipHolder);
        slipHolder.appendChild(NY.el('div', {
          className: 'omikuji-recipient',
          text: name ? NY.formatName(lang.feature.slipFor, name) : lang.feature.slipGeneral
        }));
        slipHolder.appendChild(NY.el('div', {
          className: 'omikuji-rank',
          text: fortune.rank
        }));
        slipHolder.appendChild(NY.el('div', {
          className: 'omikuji-text',
          text: fortune.text
        }));
      }

      showFortune(lang.feature.fortunes[0]);

      var drawBtn = NY.el('button', {
        type: 'button',
        className: 'primary-btn',
        text: lang.feature.drawBtn,
        onClick: function () {
          var list = lang.feature.fortunes;
          var pick = list[Math.floor(Math.random() * list.length)];
          showFortune(pick);
          if (NY.audio) NY.audio.chime('spark');
          ctx.celebrate();
        }
      });

      omikujiPanel.appendChild(slipHolder);
      omikujiPanel.appendChild(drawBtn);

      // Right Panel: Temple Bell (Joya no Kane)
      var bellPanel = NY.el('div', { className: 'jp-panel' });
      var rings = 0;

      var bellBtn = NY.el('button', {
        type: 'button',
        className: 'temple-bell-btn',
        'aria-label': lang.feature.bellBtnAria
      });
      bellBtn.appendChild(NY.parseSvg(
        '<svg viewBox="0 0 160 180" fill="none">' +
        '<rect x="20" y="14" width="120" height="12" rx="4" fill="#5e3a28"/>' +
        '<rect x="74" y="24" width="12" height="18" rx="4" fill="#8b693c"/>' +
        '<path d="M46 58 C46 36, 114 36, 114 58 L126 142 C128 152, 32 152, 34 142 Z" fill="url(#jpBell)" stroke="#4c331e" stroke-width="3"/>' +
        '<defs><linearGradient id="jpBell" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0%" stop-color="#8b7352"/><stop offset="50%" stop-color="#4e453b"/><stop offset="100%" stop-color="#2e2923"/>' +
        '</linearGradient></defs>' +
        '<circle cx="80" cy="112" r="14" fill="#c49a52" opacity="0.72"/>' +
        '<line x1="42" y1="132" x2="118" y2="132" stroke="#c49a52" stroke-width="3" opacity="0.6"/>' +
        '</svg>'
      ));

      var bellCount = NY.el('div', {
        className: 'interactive-status',
        'aria-live': 'polite',
        text: lang.feature.bellCount.replace('{count}', '0')
      });
      var bellNote = NY.el('p', {
        style: { margin: '0', color: 'var(--text-secondary)', 'font-size': '0.92rem' },
        text: lang.feature.bellHint
      });

      bellBtn.addEventListener('click', function () {
        rings++;
        bellBtn.classList.remove('ringing');
        void bellBtn.offsetWidth;
        bellBtn.classList.add('ringing');
        if (NY.audio) NY.audio.chime('bell');
        bellCount.textContent = lang.feature.bellCount.replace('{count}', String(rings));
        bellNote.textContent = lang.feature.bellBlessing;
        var rect = bellBtn.getBoundingClientRect();
        NY.burst({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height * 0.55,
          count: 18,
          colors: ['#c4232c', '#f4b6c2', '#e8c47c'],
          shape: 'petal',
          speed: 5
        });
      });

      bellPanel.appendChild(bellBtn);
      bellPanel.appendChild(bellCount);
      bellPanel.appendChild(bellNote);

      grid.appendChild(omikujiPanel);
      grid.appendChild(bellPanel);
      stage.appendChild(grid);
    }
  };

  /* ------------------------------------------------------------------------
     3. CHINESE — Red & gold lanterns, paper-cut clouds, scrolls & sky lanterns
     ------------------------------------------------------------------------ */
  NY.scenes.zh = {
    heroSvg: function () {
      var root = NY.el('div', { style: { position: 'absolute', inset: '0' } });

      var latticeLayer = NY.el('div', { className: 'parallax-layer', 'data-depth': '0.28' });
      latticeLayer.appendChild(NY.parseSvg(
        '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">' +
        '<circle cx="720" cy="430" r="320" stroke="#f6c453" stroke-width="2" opacity="0.22"/>' +
        '<circle cx="720" cy="430" r="290" stroke="#f6c453" stroke-width="1" stroke-dasharray="14 8" opacity="0.26"/>' +
        '<rect x="52" y="52" width="1336" height="796" stroke="#f6c453" stroke-width="2" opacity="0.18"/>' +
        '</svg>'
      ));

      var lanternLayer = NY.el('div', { className: 'parallax-layer', 'data-depth': '0.72' });
      lanternLayer.appendChild(NY.parseSvg(
        '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMin slice" fill="none">' +
        // Left hanging imperial lantern
        '<line x1="170" y1="0" x2="170" y2="140" stroke="#f6c453" stroke-width="3"/>' +
        '<rect x="142" y="136" width="56" height="14" rx="4" fill="#f6c453"/>' +
        '<ellipse cx="170" cy="206" rx="58" ry="62" fill="#d92026" stroke="#f6c453" stroke-width="3"/>' +
        '<ellipse cx="170" cy="206" rx="28" ry="62" stroke="#f6c453" stroke-width="1.8"/>' +
        '<rect x="146" y="264" width="48" height="12" rx="4" fill="#f6c453"/>' +
        '<line x1="170" y1="276" x2="170" y2="338" stroke="#f6c453" stroke-width="4"/>' +
        // Right hanging imperial lantern
        '<line x1="1270" y1="0" x2="1270" y2="155" stroke="#f6c453" stroke-width="3"/>' +
        '<rect x="1242" y="151" width="56" height="14" rx="4" fill="#f6c453"/>' +
        '<ellipse cx="1270" cy="221" rx="58" ry="62" fill="#d92026" stroke="#f6c453" stroke-width="3"/>' +
        '<ellipse cx="1270" cy="221" rx="28" ry="62" stroke="#f6c453" stroke-width="1.8"/>' +
        '<rect x="1246" y="279" width="48" height="12" rx="4" fill="#f6c453"/>' +
        '<line x1="1270" y1="291" x2="1270" y2="352" stroke="#f6c453" stroke-width="4"/>' +
        '</svg>'
      ));

      var cloudLayer = NY.el('div', { className: 'parallax-layer', 'data-depth': '0.94' });
      cloudLayer.appendChild(NY.parseSvg(
        '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none">' +
        '<path d="M-20 900 L-20 790 Q 120 740 260 790 Q 390 735 540 790 Q 720 745 900 790 Q 1080 735 1230 790 Q 1350 755 1460 790 L1460 900 Z" fill="#2b0408" opacity="0.72"/>' +
        '</svg>'
      ));

      root.appendChild(latticeLayer);
      root.appendChild(lanternLayer);
      root.appendChild(cloudLayer);
      return root;
    },
    emblemSvg: function () {
      return NY.parseSvg(
        '<svg viewBox="0 0 120 120" fill="none">' +
        '<line x1="60" y1="8" x2="60" y2="26" stroke="#f6c453" stroke-width="4"/>' +
        '<rect x="40" y="22" width="40" height="9" rx="3" fill="#f6c453"/>' +
        '<ellipse cx="60" cy="60" rx="34" ry="31" fill="#cf1f28" stroke="#f6c453" stroke-width="3"/>' +
        '<ellipse cx="60" cy="60" rx="16" ry="31" stroke="#f6c453" stroke-width="2"/>' +
        '<rect x="44" y="88" width="32" height="8" rx="3" fill="#f6c453"/>' +
        '<line x1="60" y1="96" x2="60" y2="112" stroke="#f6c453" stroke-width="4"/>' +
        '</svg>'
      );
    },
    mountFeature: function (stage, lang, name, ctx) {
      var grid = NY.el('div', { className: 'zh-grid' });

      // Left: Pull down lucky scrolls
      var left = NY.el('div', { style: { display: 'flex', 'flex-direction': 'column', 'align-items': 'center', gap: '16px' } });
      var rack = NY.el('div', { className: 'scroll-rack' });
      var opened = 0;
      var scrollStatus = NY.el('div', {
        className: 'interactive-status',
        'aria-live': 'polite',
        text: lang.feature.scrollStatus.replace('{done}', '0').replace('{total}', '4')
      });

      lang.feature.scrollWords.forEach(function (phrase) {
        var btn = NY.el('button', {
          type: 'button',
          className: 'lucky-scroll',
          'aria-expanded': 'false',
          'aria-label': phrase
        });
        btn.appendChild(NY.el('div', { className: 'scroll-rod' }));
        btn.appendChild(NY.el('div', { className: 'scroll-paper', text: phrase }));
        btn.appendChild(NY.el('div', { className: 'scroll-rod' }));

        btn.addEventListener('click', function () {
          if (!btn.classList.contains('open')) {
            btn.classList.add('open');
            btn.setAttribute('aria-expanded', 'true');
            opened++;
            if (NY.audio) NY.audio.chime('spark');
            if (opened >= 4) {
              scrollStatus.textContent = name
                ? NY.formatName(lang.feature.scrollComplete, name)
                : lang.feature.scrollCompleteGeneral;
              ctx.celebrate();
            } else {
              scrollStatus.textContent = lang.feature.scrollStatus
                .replace('{done}', String(opened))
                .replace('{total}', '4');
            }
          }
        });
        rack.appendChild(btn);
      });

      left.appendChild(rack);
      left.appendChild(scrollStatus);

      // Right: Release a sky lantern with wish & recipient name
      var right = NY.el('div', { style: { display: 'flex', 'flex-direction': 'column', gap: '12px' } });
      var sky = NY.el('div', { className: 'lantern-sky', 'aria-live': 'polite' });
      var wishInput = NY.el('input', {
        type: 'text',
        className: 'text-input',
        maxlength: '40',
        placeholder: lang.feature.wishPlaceholder,
        'aria-label': lang.feature.wishPlaceholder
      });
      var skyStatus = NY.el('div', { className: 'interactive-status', 'aria-live': 'polite' });

      var releaseBtn = NY.el('button', {
        type: 'button',
        className: 'primary-btn',
        text: lang.feature.releaseBtn,
        onClick: function () {
          var wish = NY.sanitizeName(wishInput.value) || lang.feature.wishDefault;
          var label = name ? name + ' · ' + wish : wish;
          var lantern = NY.el('div', {
            className: 'floating-lantern',
            style: { left: (14 + Math.random() * 64) + '%' },
            text: label
          });
          sky.appendChild(lantern);
          window.setTimeout(function () {
            if (lantern.parentNode) lantern.parentNode.removeChild(lantern);
          }, 6400);
          skyStatus.textContent = lang.feature.lanternReleased.replace('{wish}', wish);
          if (NY.audio) NY.audio.chime('spark');
          ctx.celebrate();
        }
      });

      right.appendChild(sky);
      right.appendChild(wishInput);
      right.appendChild(releaseBtn);
      right.appendChild(skyStatus);

      grid.appendChild(left);
      grid.appendChild(right);
      stage.appendChild(grid);
    }
  };
})();
