/* ==========================================================================
   scenes/batch3.js — Layered SVG parallax heroes, emblems & signature features
   for German (de), Russian (ru), and Arabic (ar — STRICTLY CRESCENT-FREE!)
   ========================================================================== */
(function () {
  'use strict';
  var NY = window.NY2027;

  /* ------------------------------------------------------------------------
     8. GERMAN — Snowy alpine town, lucky pig (Glücksschwein) & four-leaf clover
     ------------------------------------------------------------------------ */
  NY.scenes.de = {
    heroSvg: function () {
      var root = NY.el('div', { style: { position: 'absolute', inset: '0' } });

      var hillsLayer = NY.el('div', { className: 'parallax-layer', 'data-depth': '0.35' });
      hillsLayer.appendChild(NY.parseSvg(
        '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none">' +
        '<path d="M0 900 L0 640 Q 260 540 540 650 Q 900 500 1240 610 Q 1360 570 1440 600 L1440 900 Z" fill="#17382f" opacity="0.72"/>' +
        '</svg>'
      ));

      var townLayer = NY.el('div', { className: 'parallax-layer', 'data-depth': '0.86' });
      townLayer.appendChild(NY.parseSvg(
        '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none">' +
        // Cozy half-timbered snowy houses along the bottom horizon
        '<path d="M0 900 L0 770 L180 770 L180 710 L250 650 L320 710 L320 770 L460 770 L460 695 L535 630 L610 695 L610 770 L840 770 L840 720 L920 655 L1000 720 L1000 770 L1140 770 L1140 685 L1230 620 L1320 685 L1320 770 L1440 770 L1440 900 Z" fill="#091713" opacity="0.9"/>' +
        // Warm glowing windows
        '<rect x="234" y="726" width="32" height="32" rx="3" fill="#ffd98a" opacity="0.72"/>' +
        '<rect x="518" y="712" width="34" height="34" rx="3" fill="#ffd98a" opacity="0.7"/>' +
        '<rect x="904" y="732" width="32" height="28" rx="3" fill="#ffd98a" opacity="0.68"/>' +
        '<rect x="1212" y="704" width="36" height="36" rx="3" fill="#ffd98a" opacity="0.74"/>' +
        // Snow roofs
        '<path d="M174 714 L250 648 L326 714" stroke="#f2faf5" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M454 699 L535 628 L616 699" stroke="#f2faf5" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M834 724 L920 653 L1006 724" stroke="#f2faf5" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M1134 689 L1230 618 L1326 689" stroke="#f2faf5" stroke-width="6" stroke-linecap="round"/>' +
        '</svg>'
      ));

      root.appendChild(hillsLayer);
      root.appendChild(townLayer);
      return root;
    },
    emblemSvg: function () {
      return NY.parseSvg(
        '<svg viewBox="0 0 120 120" fill="none">' +
        '<circle cx="44" cy="44" r="19" fill="#68c76b"/>' +
        '<circle cx="76" cy="44" r="19" fill="#52b156"/>' +
        '<circle cx="44" cy="74" r="19" fill="#52b156"/>' +
        '<circle cx="76" cy="74" r="19" fill="#68c76b"/>' +
        '<path d="M60 76 C58 92, 50 100, 42 108" stroke="#9be396" stroke-width="5" stroke-linecap="round"/>' +
        '<circle cx="60" cy="59" r="5" fill="#d9f5d7"/>' +
        '</svg>'
      );
    },
    mountFeature: function (stage, lang, name, ctx) {
      var wrap = NY.el('div', { className: 'de-wrap' });
      var taps = 0;
      var maxTaps = 3;

      var pigStage = NY.el('div', { className: 'pig-stage' });
      var pigBtn = NY.el('button', {
        type: 'button',
        className: 'pig-btn',
        'aria-label': lang.feature.pigAria
      });
      pigBtn.appendChild(NY.parseSvg(
        '<svg viewBox="0 0 200 160" fill="none">' +
        '<ellipse cx="102" cy="90" rx="68" ry="50" fill="#f4a8b8" stroke="#ffd8e0" stroke-width="3"/>' +
        '<path d="M56 54 L44 26 L76 42 Z" fill="#f4a8b8" stroke="#ffd8e0" stroke-width="2.5"/>' +
        '<path d="M134 52 L148 26 L116 42 Z" fill="#f4a8b8" stroke="#ffd8e0" stroke-width="2.5"/>' +
        '<ellipse cx="164" cy="92" rx="18" ry="14" fill="#eb8ea2" stroke="#ffd8e0" stroke-width="2.5"/>' +
        '<circle cx="159" cy="92" r="3" fill="#6d2a3a"/>' +
        '<circle cx="169" cy="92" r="3" fill="#6d2a3a"/>' +
        '<circle cx="136" cy="74" r="4.5" fill="#3a1c24"/>' +
        '<rect x="64" y="130" width="16" height="20" rx="6" fill="#e58fa2"/>' +
        '<rect x="120" y="130" width="16" height="20" rx="6" fill="#e58fa2"/>' +
        '<rect x="86" y="42" width="26" height="6" rx="3" fill="#6d2a3a"/>' +
        '<circle cx="99" cy="24" r="10" fill="#ffd76a"/>' +
        '</svg>'
      ));
      pigStage.appendChild(pigBtn);

      var status = NY.el('div', {
        className: 'interactive-status',
        'aria-live': 'polite',
        text: lang.feature.tapsLeft.replace('{left}', String(maxTaps))
      });
      var revealSlot = NY.el('div', { style: { display: 'flex', 'justify-content': 'center', width: '100%' } });

      pigBtn.addEventListener('click', function () {
        if (taps >= maxTaps) return;
        taps++;
        pigBtn.classList.remove('shake');
        void pigBtn.offsetWidth;
        pigBtn.classList.add('shake');
        if (NY.audio) NY.audio.chime('spark');

        if (taps < maxTaps) {
          status.textContent = lang.feature.tapsLeft.replace('{left}', String(maxTaps - taps));
          return;
        }

        // Open lucky pig -> reveal four-leaf clover & fortune!
        pigBtn.style.opacity = '0.32';
        status.textContent = '';
        var fortune = lang.feature.fortunes[Math.floor(Math.random() * lang.feature.fortunes.length)];
        NY.clearEl(revealSlot);

        var card = NY.el('div', { className: 'clover-reveal' });
        var iconWrap = NY.el('div', { style: { width: '68px', height: '68px', margin: '0 auto 10px' } });
        iconWrap.appendChild(NY.scenes.de.emblemSvg());
        card.appendChild(iconWrap);
        card.appendChild(NY.el('div', {
          className: 'name-plaque',
          style: { 'margin-bottom': '10px' },
          text: name ? NY.formatName(lang.feature.cloverFor, name) : lang.feature.cloverGeneral
        }));
        card.appendChild(NY.el('p', {
          style: { margin: '0', 'font-size': '1.08rem', 'line-height': '1.65', color: '#f6faf2' },
          text: fortune
        }));
        revealSlot.appendChild(card);
        ctx.celebrate();
      });

      var resetBtn = NY.el('button', {
        type: 'button',
        className: 'ghost-btn',
        text: lang.feature.resetBtn,
        onClick: function () {
          taps = 0;
          pigBtn.style.opacity = '1';
          NY.clearEl(revealSlot);
          status.textContent = lang.feature.tapsLeft.replace('{left}', String(maxTaps));
        }
      });

      wrap.appendChild(pigStage);
      wrap.appendChild(status);
      wrap.appendChild(revealSlot);
      wrap.appendChild(resetBtn);
      stage.appendChild(wrap);
    }
  };

  /* ------------------------------------------------------------------------
     9. RUSSIAN — Snowy night, decorated Yolka tree & gift from Ded Moroz
     ------------------------------------------------------------------------ */
  NY.scenes.ru = {
    heroSvg: function () {
      var root = NY.el('div', { style: { position: 'absolute', inset: '0' } });

      var moonLayer = NY.el('div', { className: 'parallax-layer', 'data-depth': '0.3' });
      moonLayer.appendChild(NY.parseSvg(
        '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">' +
        '<circle cx="1130" cy="210" r="140" fill="#cbe4ff" opacity="0.1"/>' +
        '<circle cx="1130" cy="210" r="56" fill="#eef6ff" opacity="0.24"/>' +
        '</svg>'
      ));

      var forestLayer = NY.el('div', { className: 'parallax-layer', 'data-depth': '0.86' });
      forestLayer.appendChild(NY.parseSvg(
        '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none">' +
        '<path d="M0 900 L0 780 Q 360 720 720 770 Q 1080 715 1440 775 L1440 900 Z" fill="#071529" opacity="0.88"/>' +
        // Silhouetted fir trees along flanks
        '<g fill="#0e2c3e" opacity="0.9">' +
        '<path d="M120 790 L165 650 L210 790 Z"/><path d="M105 820 L165 695 L225 820 Z"/>' +
        '<path d="M235 805 L270 700 L305 805 Z"/>' +
        '<path d="M1180 800 L1225 660 L1270 800 Z"/><path d="M1165 825 L1225 705 L1285 825 Z"/>' +
        '<path d="M1290 795 L1335 675 L1380 795 Z"/>' +
        '</g>' +
        '</svg>'
      ));

      root.appendChild(moonLayer);
      root.appendChild(forestLayer);
      return root;
    },
    emblemSvg: function () {
      return NY.parseSvg(
        '<svg viewBox="0 0 120 120" fill="none">' +
        '<path d="M60 22 L34 54 H86 Z" fill="#2d7a5e"/>' +
        '<path d="M60 40 L26 78 H94 Z" fill="#23644c"/>' +
        '<path d="M60 58 L20 100 H100 Z" fill="#1a4e3b"/>' +
        '<path d="M60 8 L64 16 L72 17 L66 23 L68 31 L60 27 L52 31 L54 23 L48 17 L56 16 Z" fill="#f7d282"/>' +
        '<circle cx="48" cy="64" r="5" fill="#e8525d"/>' +
        '<circle cx="72" cy="82" r="5" fill="#f7d282"/>' +
        '<circle cx="42" cy="88" r="4.5" fill="#9ccfff"/>' +
        '</svg>'
      );
    },
    mountFeature: function (stage, lang, name, ctx) {
      var grid = NY.el('div', { className: 'ru-grid' });

      // Left: Interactive Yolka tree decorator
      var treeWrap = NY.el('div', { className: 'tree-wrap' });
      var spots = [
        [140, 108], [116, 148], [164, 152],
        [98, 196], [140, 190], [182, 200],
        [86, 244], [128, 248], [168, 242], [198, 250]
      ];
      var placed = 0;

      var treeSvg = NY.parseSvg(
        '<svg class="yolka-svg" viewBox="0 0 280 310" fill="none">' +
        '<rect x="122" y="264" width="36" height="36" rx="4" fill="#5e3a28"/>' +
        '<path d="M140 44 L86 130 H194 Z" fill="#2c7a5c" stroke="#9cd6c0" stroke-width="1.5"/>' +
        '<path d="M140 94 L66 196 H214 Z" fill="#24674e" stroke="#9cd6c0" stroke-width="1.5"/>' +
        '<path d="M140 144 L44 266 H236 Z" fill="#1c543f" stroke="#9cd6c0" stroke-width="1.5"/>' +
        '<path d="M140 18 L147 32 L162 34 L151 45 L154 60 L140 52 L126 60 L129 45 L118 34 L133 32 Z" fill="#f7d282"/>' +
        '<g class="ru-ornaments"></g>' +
        '</svg>'
      );
      var ornamentsGroup = treeSvg.querySelector('.ru-ornaments');
      var treeStatus = NY.el('div', {
        className: 'interactive-status',
        'aria-live': 'polite',
        text: lang.feature.decorateHint.replace('{done}', '0').replace('{total}', String(spots.length))
      });

      var palette = NY.el('div', { className: 'ornament-palette' });
      var baubleColors = ['#e8525d', '#f7d282', '#7bc4ff', '#f4a2c4', '#ffffff'];

      baubleColors.forEach(function (col) {
        palette.appendChild(NY.el('button', {
          type: 'button',
          className: 'ornament-btn',
          'aria-label': col,
          style: { background: col },
          onClick: function () {
            if (placed >= spots.length) return;
            var pt = spots[placed];
            var circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', String(pt[0]));
            circle.setAttribute('cy', String(pt[1]));
            circle.setAttribute('r', '10');
            circle.setAttribute('fill', col);
            circle.setAttribute('stroke', '#fff8e8');
            circle.setAttribute('stroke-width', '1.8');
            ornamentsGroup.appendChild(circle);
            placed++;
            if (NY.audio) NY.audio.chime('spark');

            if (placed >= spots.length) {
              treeStatus.textContent = lang.feature.decorateDone;
              ctx.celebrate();
            } else {
              treeStatus.textContent = lang.feature.decorateHint
                .replace('{done}', String(placed))
                .replace('{total}', String(spots.length));
            }
          }
        }));
      });

      treeWrap.appendChild(treeSvg);
      treeWrap.appendChild(palette);
      treeWrap.appendChild(treeStatus);
      treeWrap.appendChild(NY.el('button', {
        type: 'button',
        className: 'ghost-btn',
        text: lang.feature.resetBtn,
        onClick: function () {
          placed = 0;
          NY.clearEl(ornamentsGroup);
          treeStatus.textContent = lang.feature.decorateHint.replace('{done}', '0').replace('{total}', String(spots.length));
        }
      }));

      // Right: Ded Moroz Gift Box
      var right = NY.el('div', { style: { display: 'flex', 'flex-direction': 'column', 'align-items': 'center', gap: '16px', 'text-align': 'center' } });
      var giftBtn = NY.el('button', {
        type: 'button',
        className: 'gift-box-btn',
        'aria-label': lang.feature.giftAria
      });
      giftBtn.appendChild(NY.parseSvg(
        '<svg viewBox="0 0 160 160" fill="none">' +
        '<rect x="28" y="64" width="104" height="76" rx="8" fill="#c93642" stroke="#f7d282" stroke-width="3"/>' +
        '<rect x="20" y="46" width="120" height="22" rx="6" fill="#e04854" stroke="#f7d282" stroke-width="3"/>' +
        '<rect x="72" y="46" width="16" height="94" fill="#f7d282"/>' +
        '<path d="M80 46 C62 20, 36 28, 56 46 Z" fill="#f7d282"/>' +
        '<path d="M80 46 C98 20, 124 28, 104 46 Z" fill="#f7d282"/>' +
        '</svg>'
      ));

      var giftHint = NY.el('div', {
        className: 'name-plaque',
        text: name ? NY.formatName(lang.feature.giftFor, name) : lang.feature.giftGeneral
      });
      var giftSlot = NY.el('div', { style: { width: '100%', 'max-width': '380px' } });

      giftBtn.addEventListener('click', function () {
        var wish = lang.feature.wishes[Math.floor(Math.random() * lang.feature.wishes.length)];
        NY.clearEl(giftSlot);
        giftSlot.appendChild(NY.el('div', {
          className: 'ru-gift-card',
          text: (name ? name + ', ' : '') + wish
        }));
        if (NY.audio) NY.audio.chime('bell');
        ctx.celebrate();
      });

      right.appendChild(giftHint);
      right.appendChild(giftBtn);
      right.appendChild(NY.el('p', {
        style: { margin: '0', color: 'var(--text-muted)', 'font-size': '0.92rem' },
        text: lang.feature.giftHint
      }));
      right.appendChild(giftSlot);

      grid.appendChild(treeWrap);
      grid.appendChild(right);
      stage.appendChild(grid);
    }
  };

  /* ------------------------------------------------------------------------
     10. ARABIC — STRICTLY RTL & CRESCENT-FREE Geometric Night Sky & Lanterns
     Uses ONLY 8-point/12-point Islamic geometric rosettes & stars — zero crescents!
     ------------------------------------------------------------------------ */
  NY.scenes.ar = {
    heroSvg: function () {
      var root = NY.el('div', { style: { position: 'absolute', inset: '0' } });

      var geoLayer = NY.el('div', { className: 'parallax-layer', 'data-depth': '0.32' });
      geoLayer.appendChild(NY.parseSvg(
        '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">' +
        // Large subtle geometric 12-point rosette centered (no crescent anywhere!)
        '<g transform="translate(720,420)" opacity="0.22">' +
        '<polygon points="0,-290 54,-196 150,-252 146,-142 252,-146 196,-54 290,0 196,54 252,146 146,142 150,252 54,196 0,290 -54,196 -150,252 -146,142 -252,146 -196,54 -290,0 -196,-54 -252,-146 -146,-142 -150,-252 -54,-196" stroke="#e9bf5e" stroke-width="1.8" fill="none"/>' +
        '<polygon points="0,-210 148,-148 210,0 148,148 0,210 -148,148 -210,0 -148,-148" stroke="#7ad3cb" stroke-width="1.5" fill="none"/>' +
        '<rect x="-148" y="-148" width="296" height="296" stroke="#e9bf5e" stroke-width="1.2" opacity="0.7"/>' +
        '</g>' +
        '</svg>'
      ));

      var archLayer = NY.el('div', { className: 'parallax-layer', 'data-depth': '0.82' });
      archLayer.appendChild(NY.parseSvg(
        '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none">' +
        // Ornamental geometric courtyard horizon & glowing twin hanging lanterns (NO crescents!)
        '<path d="M0 900 L0 790 L220 790 Q 340 735 460 790 L980 790 Q 1100 735 1220 790 L1440 790 L1440 900 Z" fill="#041117" opacity="0.86"/>' +
        '<line x1="210" y1="0" x2="210" y2="180" stroke="#e9bf5e" stroke-width="2.5"/>' +
        '<polygon points="210,180 242,226 232,292 188,292 178,226" fill="rgba(233,191,94,0.22)" stroke="#e9bf5e" stroke-width="2.5"/>' +
        '<line x1="1230" y1="0" x2="1230" y2="195" stroke="#e9bf5e" stroke-width="2.5"/>' +
        '<polygon points="1230,195 1262,241 1252,307 1208,307 1198,241" fill="rgba(233,191,94,0.22)" stroke="#e9bf5e" stroke-width="2.5"/>' +
        '</svg>'
      ));

      root.appendChild(geoLayer);
      root.appendChild(archLayer);
      return root;
    },
    emblemSvg: function () {
      // Pure Islamic 8-point geometric star medallion (Rub el Hizb — ZERO crescents!)
      return NY.parseSvg(
        '<svg viewBox="0 0 120 120" fill="none">' +
        '<rect x="26" y="26" width="68" height="68" stroke="#e9bf5e" stroke-width="3" fill="rgba(233,191,94,0.14)"/>' +
        '<rect x="26" y="26" width="68" height="68" stroke="#fae0a2" stroke-width="3" fill="rgba(122,211,203,0.12)" transform="rotate(45 60 60)"/>' +
        '<circle cx="60" cy="60" r="14" stroke="#e9bf5e" stroke-width="2.5" fill="#09242f"/>' +
        '<circle cx="60" cy="60" r="5" fill="#e9bf5e"/>' +
        '</svg>'
      );
    },
    mountFeature: function (stage, lang, name, ctx) {
      var wrap = NY.el('div', { className: 'ar-wrap' });
      var row = NY.el('div', { className: 'lantern-row' });
      var litCount = 0;
      var total = lang.feature.lanternLabels.length;
      var btns = [];

      var status = NY.el('div', {
        className: 'interactive-status',
        'aria-live': 'polite',
        text: lang.feature.progress.replace('{done}', '0').replace('{total}', String(total))
      });

      var blessingSlot = NY.el('div', { style: { width: '100%', display: 'flex', 'justify-content': 'center' } });

      function updateProgress() {
        if (litCount >= total) {
          status.textContent = name
            ? NY.formatName(lang.feature.completeMsg, name)
            : lang.feature.completeGeneral;

          NY.clearEl(blessingSlot);
          var panel = NY.el('div', { className: 'ar-blessing-panel' });
          var starWrap = NY.el('div', { className: 'ar-geo-star' });
          starWrap.appendChild(NY.scenes.ar.emblemSvg());
          panel.appendChild(starWrap);
          panel.appendChild(NY.el('div', {
            className: 'name-plaque',
            text: name ? name + ' · ٢٠٢٧' : '٢٠٢٧'
          }));
          panel.appendChild(NY.el('p', {
            style: { margin: '0', 'font-size': '1.15rem', 'line-height': '1.8', color: '#fcf6e8', 'font-family': 'var(--font-display)' },
            text: lang.feature.blessingText
          }));
          blessingSlot.appendChild(panel);
          ctx.celebrate();
          if (NY.audio) NY.audio.chime('bell');
        } else {
          NY.clearEl(blessingSlot);
          status.textContent = lang.feature.progress
            .replace('{done}', String(litCount))
            .replace('{total}', String(total));
        }
      }

      lang.feature.lanternLabels.forEach(function (lbl, idx) {
        var b = NY.el('button', {
          type: 'button',
          className: 'ar-lantern-btn',
          'aria-pressed': 'false',
          'aria-label': lang.feature.lanternAria.replace('{n}', String(idx + 1)) + ' — ' + lbl
        });
        b.appendChild(NY.parseSvg(
          '<svg viewBox="0 0 80 110" fill="none">' +
          '<defs><radialGradient id="arGlow' + idx + '" cx="50%" cy="55%" r="50%">' +
          '<stop offset="0%" stop-color="#fff4bf"/><stop offset="65%" stop-color="#e9bf5e" stop-opacity="0.72"/><stop offset="100%" stop-color="#e9bf5e" stop-opacity="0"/>' +
          '</radialGradient></defs>' +
          '<line x1="40" y1="0" x2="40" y2="20" stroke="#e9bf5e" stroke-width="2.5"/>' +
          '<polygon points="40,18 62,36 54,84 26,84 18,36" fill="rgba(18,54,60,0.9)" stroke="#e9bf5e" stroke-width="2.5"/>' +
          '<ellipse class="ar-lantern-glow" cx="40" cy="56" rx="28" ry="30" fill="url(#arGlow' + idx + ')"/>' +
          '<rect x="33" y="49" width="14" height="14" stroke="#fae0a2" stroke-width="1.6"/>' +
          '<rect x="33" y="49" width="14" height="14" stroke="#fae0a2" stroke-width="1.6" transform="rotate(45 40 56)"/>' +
          '<rect x="28" y="84" width="24" height="8" rx="2" fill="#e9bf5e"/>' +
          '</svg>'
        ));
        b.appendChild(NY.el('span', { style: { 'font-weight': '600', color: 'var(--accent-secondary)' }, text: lbl }));

        b.addEventListener('click', function () {
          if (!b.classList.contains('lit')) {
            b.classList.add('lit');
            b.setAttribute('aria-pressed', 'true');
            litCount++;
            if (NY.audio) NY.audio.chime('spark');
            updateProgress();
          }
        });

        btns.push(b);
        row.appendChild(b);
      });

      var toolbar = NY.el(
        'div',
        { className: 'feature-toolbar' },
        NY.el('button', {
          type: 'button',
          className: 'primary-btn',
          text: lang.feature.lightAllBtn,
          onClick: function () {
            btns.forEach(function (b) {
              b.classList.add('lit');
              b.setAttribute('aria-pressed', 'true');
            });
            litCount = total;
            updateProgress();
          }
        }),
        NY.el('button', {
          type: 'button',
          className: 'ghost-btn',
          text: lang.feature.resetBtn,
          onClick: function () {
            btns.forEach(function (b) {
              b.classList.remove('lit');
              b.setAttribute('aria-pressed', 'false');
            });
            litCount = 0;
            updateProgress();
          }
        })
      );

      wrap.appendChild(row);
      wrap.appendChild(status);
      wrap.appendChild(blessingSlot);
      wrap.appendChild(toolbar);
      stage.appendChild(wrap);
    }
  };
})();
