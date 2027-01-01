/* ==========================================================================
   scenes/batch2.js — Layered SVG parallax heroes, emblems & signature features
   for English (en), Korean (ko), Spanish (es), and French (fr)
   ========================================================================== */
(function () {
  'use strict';
  var NY = window.NY2027;

  /* ------------------------------------------------------------------------
     4. ENGLISH — Midnight clock at 12, fireworks pad & resolution card
     ------------------------------------------------------------------------ */
  NY.scenes.en = {
    heroSvg: function () {
      var root = NY.el('div', { style: { position: 'absolute', inset: '0' } });

      var clockLayer = NY.el('div', { className: 'parallax-layer', 'data-depth': '0.32' });
      clockLayer.appendChild(NY.parseSvg(
        '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">' +
        '<circle cx="720" cy="410" r="265" stroke="#f1c662" stroke-width="2" opacity="0.22"/>' +
        '<circle cx="720" cy="410" r="236" stroke="#f1c662" stroke-width="1" stroke-dasharray="6 14" opacity="0.28"/>' +
        '<line x1="720" y1="410" x2="720" y2="210" stroke="#ffe8a8" stroke-width="4" stroke-linecap="round" opacity="0.32"/>' +
        '<line x1="720" y1="410" x2="720" y2="265" stroke="#f1c662" stroke-width="5.5" stroke-linecap="round" opacity="0.38"/>' +
        '<circle cx="720" cy="410" r="9" fill="#f1c662" opacity="0.48"/>' +
        '</svg>'
      ));

      var skylineLayer = NY.el('div', { className: 'parallax-layer', 'data-depth': '0.88' });
      skylineLayer.appendChild(NY.parseSvg(
        '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none">' +
        '<path d="M0 900 L0 770 L90 770 L90 690 L165 690 L165 745 L245 745 L245 640 L315 640 L315 720 L405 720 L405 680 L470 680 L470 760 L600 760 L600 725 L670 725 L670 760 L810 760 L810 660 L880 660 L880 735 L980 735 L980 610 L1035 560 L1090 610 L1090 730 L1185 730 L1185 685 L1270 685 L1270 755 L1360 755 L1360 710 L1440 710 L1440 900 Z" fill="#040814" opacity="0.88"/>' +
        '</svg>'
      ));

      root.appendChild(clockLayer);
      root.appendChild(skylineLayer);
      return root;
    },
    emblemSvg: function () {
      return NY.parseSvg(
        '<svg viewBox="0 0 120 120" fill="none">' +
        '<circle cx="60" cy="60" r="46" stroke="#f1c662" stroke-width="3" fill="rgba(241,198,98,0.1)"/>' +
        '<circle cx="60" cy="60" r="38" stroke="#ffe8a8" stroke-width="1" stroke-dasharray="3 6"/>' +
        '<line x1="60" y1="60" x2="60" y2="26" stroke="#fff4d1" stroke-width="4" stroke-linecap="round"/>' +
        '<line x1="60" y1="60" x2="60" y2="36" stroke="#f1c662" stroke-width="3.5" stroke-linecap="round"/>' +
        '<circle cx="60" cy="60" r="4.5" fill="#f1c662"/>' +
        '</svg>'
      );
    },
    mountFeature: function (stage, lang, name, ctx) {
      var grid = NY.el('div', { className: 'en-grid' });

      // Left: Live countdown + interactive firework sky pad
      var left = NY.el('div', { style: { display: 'flex', 'flex-direction': 'column', gap: '12px' } });
      var strip = NY.el('div', { className: 'countdown-strip' });
      var valDays = NY.el('span', { className: 'count-val', text: '00' });
      var valHours = NY.el('span', { className: 'count-val', text: '00' });
      var valMins = NY.el('span', { className: 'count-val', text: '00' });
      var valSecs = NY.el('span', { className: 'count-val', text: '00' });

      [
        [valDays, lang.feature.days],
        [valHours, lang.feature.hours],
        [valMins, lang.feature.minutes],
        [valSecs, lang.feature.seconds]
      ].forEach(function (pair) {
        strip.appendChild(NY.el('div', { className: 'count-box' }, pair[0], NY.el('span', { className: 'count-lbl', text: pair[1] })));
      });

      function updateCountdown() {
        var now = new Date();
        var targetYear = now.getFullYear() >= 2027 ? now.getFullYear() + 1 : 2027;
        var target = new Date(targetYear, 0, 1, 0, 0, 0);
        var diff = Math.max(0, target.getTime() - now.getTime());
        var d = Math.floor(diff / 86400000);
        var h = Math.floor((diff % 86400000) / 3600000);
        var m = Math.floor((diff % 3600000) / 60000);
        var s = Math.floor((diff % 60000) / 1000);
        valDays.textContent = String(d).padStart(2, '0');
        valHours.textContent = String(h).padStart(2, '0');
        valMins.textContent = String(m).padStart(2, '0');
        valSecs.textContent = String(s).padStart(2, '0');
      }
      updateCountdown();
      var timer = window.setInterval(function () {
        if (!document.body.contains(strip)) {
          window.clearInterval(timer);
          return;
        }
        updateCountdown();
      }, 1000);

      var pad = NY.el('button', {
        type: 'button',
        className: 'firework-pad',
        'aria-label': lang.feature.padPrompt,
        text: lang.feature.padPrompt
      });

      function launchAt(x, y) {
        NY.burst({
          x: x,
          y: y,
          count: 42,
          colors: ['#f1c662', '#ffe8a8', '#80c4ff', '#ff8ab0', '#ffffff'],
          shape: 'star',
          speed: 8.6
        });
        if (NY.audio) NY.audio.chime('spark');
      }

      pad.addEventListener('click', function (ev) {
        var rect = pad.getBoundingClientRect();
        var x = ev.clientX ? ev.clientX : rect.left + rect.width / 2;
        var y = ev.clientY ? ev.clientY : rect.top + rect.height / 2;
        launchAt(x, y);
      });

      var salvoBtn = NY.el('button', {
        type: 'button',
        className: 'secondary-btn',
        text: lang.feature.launchBtn,
        onClick: function () {
          var rect = pad.getBoundingClientRect();
          launchAt(rect.left + rect.width * 0.25, rect.top + rect.height * 0.45);
          window.setTimeout(function () {
            launchAt(rect.left + rect.width * 0.75, rect.top + rect.height * 0.35);
          }, 180);
          window.setTimeout(function () {
            launchAt(rect.left + rect.width * 0.5, rect.top + rect.height * 0.25);
          }, 360);
        }
      });

      left.appendChild(strip);
      left.appendChild(NY.el('div', {
        style: { 'font-size': '0.86rem', color: 'var(--text-muted)', 'text-align': 'center' },
        text: lang.feature.countdownNote
      }));
      left.appendChild(pad);
      left.appendChild(salvoBtn);

      // Right: My 2027 Resolution Card (with recipient name)
      var resCard = NY.el('div', { className: 'resolution-card' });
      var resInput = NY.el('input', {
        type: 'text',
        className: 'text-input',
        maxlength: '120',
        placeholder: lang.feature.resPlaceholder,
        'aria-label': lang.feature.resPlaceholder
      });
      var resPreview = NY.el('div', {
        className: 'resolution-preview',
        text: '“' + lang.feature.resDefault + '”'
      });
      var resSig = NY.el('div', {
        className: 'name-plaque',
        style: { 'align-self': 'flex-start' },
        text: name ? NY.formatName(lang.feature.resSignedFor, name) : lang.feature.resSignedGeneral
      });

      var resBtn = NY.el('button', {
        type: 'button',
        className: 'primary-btn',
        text: lang.feature.resSaveBtn,
        onClick: function () {
          var txt = NY.sanitizeName(resInput.value) || lang.feature.resDefault;
          resPreview.textContent = '“' + txt + '”';
          ctx.toast(lang.feature.resSavedToast);
          ctx.celebrate();
        }
      });

      resCard.appendChild(NY.el('h3', {
        style: { margin: '0', 'font-family': 'var(--font-display)', 'font-size': '1.45rem' },
        text: lang.feature.resTitle
      }));
      resCard.appendChild(resInput);
      resCard.appendChild(resBtn);
      resCard.appendChild(resPreview);
      resCard.appendChild(resSig);

      grid.appendChild(left);
      grid.appendChild(resCard);
      stage.appendChild(grid);
    }
  };

  /* ------------------------------------------------------------------------
     5. KOREAN — Hanok rooftops, bokjumeoni lucky pouch & tteokguk bowl
     ------------------------------------------------------------------------ */
  NY.scenes.ko = {
    heroSvg: function () {
      var root = NY.el('div', { style: { position: 'absolute', inset: '0' } });

      var silkLayer = NY.el('div', { className: 'parallax-layer', 'data-depth': '0.28' });
      silkLayer.appendChild(NY.parseSvg(
        '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">' +
        '<circle cx="1100" cy="240" r="190" fill="#e8999c" opacity="0.16"/>' +
        '<circle cx="280" cy="340" r="240" fill="#5ca99e" opacity="0.16"/>' +
        '<circle cx="1060" cy="230" r="88" stroke="#f6cf8a" stroke-width="1.8" opacity="0.34"/>' +
        '</svg>'
      ));

      var hanokLayer = NY.el('div', { className: 'parallax-layer', 'data-depth': '0.84' });
      hanokLayer.appendChild(NY.parseSvg(
        '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none">' +
        // Graceful curved hanok giwa rooftops silhouette
        '<path d="M-20 900 L-20 710 Q 170 700 320 635 Q 480 710 660 720 L660 900 Z" fill="#0d1424" opacity="0.86"/>' +
        '<path d="M740 900 L740 735 Q 960 720 1120 620 Q 1280 700 1460 715 L1460 900 Z" fill="#0d1424" opacity="0.9"/>' +
        // Warm paper lattice window glow inside hanok
        '<rect x="1010" y="745" width="76" height="58" rx="3" fill="#f6cf8a" opacity="0.32"/>' +
        '<rect x="1115" y="745" width="76" height="58" rx="3" fill="#f6cf8a" opacity="0.28"/>' +
        '<rect x="240" y="750" width="84" height="58" rx="3" fill="#f6cf8a" opacity="0.26"/>' +
        '</svg>'
      ));

      root.appendChild(silkLayer);
      root.appendChild(hanokLayer);
      return root;
    },
    emblemSvg: function () {
      return NY.parseSvg(
        '<svg viewBox="0 0 120 120" fill="none">' +
        '<path d="M40 38 C40 24, 80 24, 80 38 L96 74 C102 92, 86 104, 60 104 C34 104, 18 92, 24 74 Z" fill="#c95b74" stroke="#f6cf8a" stroke-width="3"/>' +
        '<path d="M40 38 C50 46, 70 46, 80 38" stroke="#f6cf8a" stroke-width="3"/>' +
        '<line x1="60" y1="45" x2="60" y2="100" stroke="#f6cf8a" stroke-width="2" stroke-dasharray="4 4"/>' +
        '<circle cx="60" cy="24" r="6" fill="#f6cf8a"/>' +
        '</svg>'
      );
    },
    mountFeature: function (stage, lang, name, ctx) {
      var grid = NY.el('div', { className: 'ko-grid' });

      // Left: Lucky Pouch (Bokjumeoni)
      var pouchPanel = NY.el('div', { className: 'ko-panel' });
      var pouchBtn = NY.el('button', {
        type: 'button',
        className: 'pouch-btn',
        'aria-label': lang.feature.pouchBtnAria
      });
      pouchBtn.appendChild(NY.scenes.ko.emblemSvg());

      var pouchLabel = NY.el('div', {
        className: 'name-plaque',
        text: name ? NY.formatName(lang.feature.pouchFor, name) : lang.feature.pouchGeneral
      });
      var pouchResult = NY.el('div', {
        className: 'interactive-status',
        'aria-live': 'polite',
        text: lang.feature.pouchHint
      });

      pouchBtn.addEventListener('click', function () {
        var blessings = lang.feature.blessings;
        var pick = blessings[Math.floor(Math.random() * blessings.length)];
        pouchBtn.classList.add('opened');
        pouchResult.textContent = (name ? name + '님 — ' : '') + pick;
        if (NY.audio) NY.audio.chime('spark');
        ctx.celebrate();
      });

      pouchPanel.appendChild(pouchLabel);
      pouchPanel.appendChild(pouchBtn);
      pouchPanel.appendChild(pouchResult);

      // Right: Fill a bowl of Tteokguk
      var bowlPanel = NY.el('div', { className: 'ko-panel' });
      var bowlSvg = NY.parseSvg(
        '<svg class="tteokguk-bowl" viewBox="0 0 220 150" fill="none">' +
        '<ellipse cx="110" cy="70" rx="84" ry="26" fill="#f4eee2" stroke="#d8c3a5" stroke-width="3"/>' +
        '<path d="M26 70 C28 122, 62 138, 110 138 C158 138, 192 122, 194 70 Z" fill="#efe6d8" stroke="#cab290" stroke-width="3"/>' +
        '<ellipse class="tk-broth" cx="110" cy="70" rx="74" ry="20" fill="#f5deb3" opacity="0"/>' +
        '<g class="tk-tteok" opacity="0">' +
        '<ellipse cx="86" cy="70" rx="16" ry="7" fill="#fffdf8" stroke="#e2d8c5"/>' +
        '<ellipse cx="118" cy="66" rx="16" ry="7" fill="#fffdf8" stroke="#e2d8c5"/>' +
        '<ellipse cx="136" cy="76" rx="15" ry="6" fill="#fffdf8" stroke="#e2d8c5"/>' +
        '<ellipse cx="98" cy="78" rx="14" ry="6" fill="#fffdf8" stroke="#e2d8c5"/>' +
        '</g>' +
        '<g class="tk-egg" opacity="0">' +
        '<rect x="74" y="61" width="24" height="5" rx="2" fill="#f6d55c" transform="rotate(-12 86 63)"/>' +
        '<rect x="82" y="69" width="22" height="5" rx="2" fill="#ffffff" transform="rotate(-10 93 71)"/>' +
        '</g>' +
        '<g class="tk-gim" opacity="0">' +
        '<rect x="116" y="62" width="16" height="4" rx="1" fill="#2c3e2e" transform="rotate(15 124 64)"/>' +
        '<rect x="122" y="70" width="14" height="4" rx="1" fill="#2c3e2e" transform="rotate(-18 129 72)"/>' +
        '</g>' +
        '<g class="tk-scallion" opacity="0">' +
        '<circle cx="108" cy="73" r="4" fill="#4f9d5a"/>' +
        '<circle cx="116" cy="79" r="3.5" fill="#4f9d5a"/>' +
        '<circle cx="101" cy="65" r="3.5" fill="#4f9d5a"/>' +
        '</g>' +
        '</svg>'
      );

      var added = {};
      var chips = NY.el('div', { className: 'topping-chips' });
      var bowlStatus = NY.el('div', {
        className: 'interactive-status',
        'aria-live': 'polite',
        text: lang.feature.bowlStart
      });

      function refreshBowl() {
        var count = Object.keys(added).length;
        lang.feature.toppings.forEach(function (t) {
          var g = bowlSvg.querySelector('.tk-' + t.id);
          if (g) g.setAttribute('opacity', added[t.id] ? '1' : '0');
        });
        if (count >= lang.feature.toppings.length) {
          bowlStatus.textContent = name
            ? NY.formatName(lang.feature.bowlDone, name)
            : lang.feature.bowlDoneGeneral;
          ctx.celebrate();
        } else if (count === 0) {
          bowlStatus.textContent = lang.feature.bowlStart;
        } else {
          bowlStatus.textContent = lang.feature.bowlProgress
            .replace('{done}', String(count))
            .replace('{total}', String(lang.feature.toppings.length));
        }
      }

      var toppingBtns = [];
      lang.feature.toppings.forEach(function (t) {
        var b = NY.el('button', {
          type: 'button',
          className: 'topping-btn',
          'aria-pressed': 'false',
          text: t.label,
          onClick: function () {
            added[t.id] = true;
            b.classList.add('added');
            b.setAttribute('aria-pressed', 'true');
            if (NY.audio) NY.audio.chime('spark');
            refreshBowl();
          }
        });
        toppingBtns.push(b);
        chips.appendChild(b);
      });

      var resetBowlBtn = NY.el('button', {
        type: 'button',
        className: 'ghost-btn',
        text: lang.feature.resetBowl,
        onClick: function () {
          added = {};
          toppingBtns.forEach(function (b) {
            b.classList.remove('added');
            b.setAttribute('aria-pressed', 'false');
          });
          refreshBowl();
        }
      });

      bowlPanel.appendChild(bowlSvg);
      bowlPanel.appendChild(chips);
      bowlPanel.appendChild(bowlStatus);
      bowlPanel.appendChild(resetBowlBtn);

      grid.appendChild(pouchPanel);
      grid.appendChild(bowlPanel);
      stage.appendChild(grid);
    }
  };

  /* ------------------------------------------------------------------------
     6. SPANISH — Puerta del Sol clock tower & 12 lucky grapes
     ------------------------------------------------------------------------ */
  NY.scenes.es = {
    heroSvg: function () {
      var root = NY.el('div', { style: { position: 'absolute', inset: '0' } });

      var glowLayer = NY.el('div', { className: 'parallax-layer', 'data-depth': '0.3' });
      glowLayer.appendChild(NY.parseSvg(
        '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">' +
        '<circle cx="720" cy="360" r="270" fill="#f6b94c" opacity="0.14"/>' +
        '<circle cx="720" cy="360" r="180" stroke="#f6b94c" stroke-width="1.6" stroke-dasharray="10 10" opacity="0.28"/>' +
        '</svg>'
      ));

      var towerLayer = NY.el('div', { className: 'parallax-layer', 'data-depth': '0.82' });
      towerLayer.appendChild(NY.parseSvg(
        '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none">' +
        // Stylized Puerta del Sol clock tower silhouette
        '<rect x="640" y="510" width="160" height="390" fill="#16060b" opacity="0.82"/>' +
        '<path d="M625 510 L720 420 L815 510 Z" fill="#16060b" opacity="0.88"/>' +
        '<circle cx="720" cy="595" r="46" fill="#2c0d16" stroke="#f6b94c" stroke-width="4"/>' +
        '<line x1="720" y1="595" x2="720" y2="562" stroke="#ffe097" stroke-width="3.5" stroke-linecap="round"/>' +
        '<line x1="720" y1="595" x2="720" y2="572" stroke="#f6b94c" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="0" y="760" width="1440" height="140" fill="#120408" opacity="0.72"/>' +
        '</svg>'
      ));

      root.appendChild(glowLayer);
      root.appendChild(towerLayer);
      return root;
    },
    emblemSvg: function () {
      return NY.parseSvg(
        '<svg viewBox="0 0 120 120" fill="none">' +
        '<path d="M60 28 C64 14, 76 12, 86 14" stroke="#f6b94c" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="44" cy="46" r="13" fill="#9ad14b"/>' +
        '<circle cx="74" cy="46" r="13" fill="#7cb832"/>' +
        '<circle cx="59" cy="64" r="13" fill="#a8df58"/>' +
        '<circle cx="38" cy="68" r="12" fill="#6ca32a"/>' +
        '<circle cx="80" cy="68" r="12" fill="#82be38"/>' +
        '<circle cx="59" cy="88" r="13" fill="#78b133"/>' +
        '</svg>'
      );
    },
    mountFeature: function (stage, lang, name, ctx) {
      var wrap = NY.el('div', { className: 'es-wrap' });
      var plaque = NY.el('div', {
        className: 'name-plaque',
        text: name ? '¡Salud, ' + name + '! · 2027' : 'Puerta del Sol · 2027'
      });
      var progress = NY.el('div', {
        className: 'grape-progress',
        'aria-live': 'polite',
        text: lang.feature.progress.replace('{done}', '0')
      });
      var cluster = NY.el('div', { className: 'grapes-cluster' });
      var status = NY.el('div', { className: 'interactive-status', 'aria-live': 'polite' });

      var eaten = 0;
      var autoTimer = null;
      var grapeBtns = [];

      function updateStatus() {
        progress.textContent = lang.feature.progress.replace('{done}', String(eaten));
        if (eaten >= 12) {
          status.textContent = name
            ? NY.formatName(lang.feature.completeMsg, name)
            : lang.feature.completeGeneral;
          ctx.celebrate();
        }
      }

      function eatGrape(btn) {
        if (btn.classList.contains('eaten')) return;
        btn.classList.add('eaten');
        btn.setAttribute('aria-pressed', 'true');
        eaten++;
        if (NY.audio) NY.audio.chime('bell');
        updateStatus();
      }

      for (var i = 0; i < 12; i++) {
        (function (num) {
          var b = NY.el('button', {
            type: 'button',
            className: 'grape-btn',
            'aria-pressed': 'false',
            'aria-label': lang.feature.grapeAria.replace('{n}', String(num)),
            text: String(num),
            onClick: function () { eatGrape(b); }
          });
          grapeBtns.push(b);
          cluster.appendChild(b);
        })(i + 1);
      }

      var toolbar = NY.el(
        'div',
        { className: 'feature-toolbar' },
        NY.el('button', {
          type: 'button',
          className: 'primary-btn',
          text: lang.feature.autoBtn,
          onClick: function () {
            if (autoTimer) window.clearInterval(autoTimer);
            var idx = 0;
            autoTimer = window.setInterval(function () {
              if (!document.body.contains(cluster)) {
                window.clearInterval(autoTimer);
                autoTimer = null;
                return;
              }
              while (idx < grapeBtns.length && grapeBtns[idx].classList.contains('eaten')) {
                idx++;
              }
              if (idx >= grapeBtns.length) {
                window.clearInterval(autoTimer);
                autoTimer = null;
                return;
              }
              eatGrape(grapeBtns[idx]);
              idx++;
            }, 620);
          }
        }),
        NY.el('button', {
          type: 'button',
          className: 'ghost-btn',
          text: lang.feature.resetBtn,
          onClick: function () {
            if (autoTimer) {
              window.clearInterval(autoTimer);
              autoTimer = null;
            }
            eaten = 0;
            grapeBtns.forEach(function (b) {
              b.classList.remove('eaten');
              b.setAttribute('aria-pressed', 'false');
            });
            status.textContent = '';
            updateStatus();
          }
        })
      );

      wrap.appendChild(plaque);
      wrap.appendChild(progress);
      wrap.appendChild(cluster);
      wrap.appendChild(status);
      wrap.appendChild(toolbar);
      stage.appendChild(wrap);
    }
  };

  /* ------------------------------------------------------------------------
     7. FRENCH — Paris skyline, Eiffel Tower shimmer & popping champagne
     ------------------------------------------------------------------------ */
  NY.scenes.fr = {
    heroSvg: function () {
      var root = NY.el('div', { style: { position: 'absolute', inset: '0' } });

      var auraLayer = NY.el('div', { className: 'parallax-layer', 'data-depth': '0.3' });
      auraLayer.appendChild(NY.parseSvg(
        '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">' +
        '<circle cx="1060" cy="340" r="240" fill="#e4c17a" opacity="0.1"/>' +
        '<line x1="1060" y1="150" x2="1060" y2="900" stroke="#f6e1ad" stroke-width="1" opacity="0.16"/>' +
        '</svg>'
      ));

      var parisLayer = NY.el('div', { className: 'parallax-layer', 'data-depth': '0.86' });
      parisLayer.appendChild(NY.parseSvg(
        '<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none">' +
        // Graceful Eiffel Tower silhouette on the right
        '<g transform="translate(940, 220)" opacity="0.88">' +
        '<path d="M120 0 L108 160 L82 360 L20 680 L76 680 L120 490 L164 680 L220 680 L158 360 L132 160 Z" fill="#06070c" stroke="#e4c17a" stroke-width="1.5" opacity="0.92"/>' +
        '<rect x="86" y="290" width="68" height="10" rx="2" fill="#e4c17a" opacity="0.72"/>' +
        '<rect x="64" y="455" width="112" height="12" rx="2" fill="#e4c17a" opacity="0.72"/>' +
        '<circle cx="120" cy="0" r="6" fill="#ffe8aa"/>' +
        '</g>' +
        // Parisian Haussmann rooflines & Seine shimmer
        '<path d="M0 900 L0 790 L180 790 L180 750 L360 750 L360 790 L1440 790 L1440 900 Z" fill="#06070c" opacity="0.9"/>' +
        '<line x1="200" y1="848" x2="1240" y2="848" stroke="#e4c17a" stroke-width="1.5" stroke-dasharray="18 14" opacity="0.28"/>' +
        '</svg>'
      ));

      root.appendChild(auraLayer);
      root.appendChild(parisLayer);
      return root;
    },
    emblemSvg: function () {
      return NY.parseSvg(
        '<svg viewBox="0 0 120 120" fill="none">' +
        '<path d="M60 12 L42 102 H78 L60 12Z" fill="rgba(228,193,122,0.16)" stroke="#e4c17a" stroke-width="3"/>' +
        '<line x1="30" y1="102" x2="90" y2="102" stroke="#e4c17a" stroke-width="4" stroke-linecap="round"/>' +
        '<line x1="48" y1="68" x2="72" y2="68" stroke="#f6e1ad" stroke-width="3"/>' +
        '<line x1="53" y1="44" x2="67" y2="44" stroke="#f6e1ad" stroke-width="2.5"/>' +
        '<circle cx="60" cy="12" r="5" fill="#fff0be"/>' +
        '</svg>'
      );
    },
    mountFeature: function (stage, lang, name, ctx) {
      var wrap = NY.el('div', { className: 'fr-wrap' });
      var stageBox = NY.el('div', { className: 'champagne-stage' });
      var cork = NY.el('div', { className: 'champagne-cork', 'aria-hidden': 'true' });
      var bottle = NY.parseSvg(
        '<svg viewBox="0 0 140 210" width="140" height="210" fill="none">' +
        '<rect x="57" y="10" width="26" height="58" rx="4" fill="#1d3228" stroke="#e4c17a" stroke-width="2"/>' +
        '<path d="M57 58 C57 86, 26 98, 26 128 L26 196 C26 202, 114 202, 114 196 L114 128 C114 98, 83 86, 83 58 Z" fill="url(#frBot)" stroke="#e4c17a" stroke-width="2"/>' +
        '<defs><linearGradient id="frBot" x1="0" y1="0" x2="1" y2="0">' +
        '<stop offset="0%" stop-color="#13221c"/><stop offset="45%" stop-color="#2c4a3c"/><stop offset="100%" stop-color="#0f1b16"/>' +
        '</linearGradient></defs>' +
        '<rect x="34" y="128" width="72" height="44" rx="4" fill="#f7e4b2"/>' +
        '<text x="70" y="148" text-anchor="middle" fill="#18120a" font-family="Georgia, serif" font-weight="700" font-size="14">2027</text>' +
        '<text x="70" y="164" text-anchor="middle" fill="#4f3b16" font-family="Georgia, serif" font-size="9">PARIS</text>' +
        '</svg>'
      );
      stageBox.appendChild(cork);
      stageBox.appendChild(bottle);

      var toastCard = NY.el('div', {
        className: 'champagne-toast-card',
        'aria-live': 'polite',
        text: name ? 'Cuvée ' + name + ' · 2027' : lang.feature.toastIdle
      });

      var popBtn = NY.el('button', {
        type: 'button',
        className: 'primary-btn',
        text: lang.feature.popBtn,
        onClick: function () {
          stageBox.classList.add('popped');
          toastCard.textContent = name
            ? NY.formatName(lang.feature.toastPopped, name)
            : lang.feature.toastPoppedGeneral;
          if (NY.audio) NY.audio.chime('pop');
          var rect = stageBox.getBoundingClientRect();
          NY.burst({
            x: rect.left + rect.width / 2,
            y: rect.top + 85,
            count: 72,
            colors: ['#e4c17a', '#fff4d4', '#f6e1ad', '#d4a652'],
            shape: 'ring',
            speed: 9,
            lift: 4
          });
          ctx.celebrate();
        }
      });

      var resetBtn = NY.el('button', {
        type: 'button',
        className: 'ghost-btn',
        text: lang.feature.resetBtn,
        onClick: function () {
          stageBox.classList.remove('popped');
          toastCard.textContent = name ? 'Cuvée ' + name + ' · 2027' : lang.feature.toastIdle;
        }
      });

      wrap.appendChild(stageBox);
      wrap.appendChild(toastCard);
      wrap.appendChild(NY.el('div', { className: 'feature-toolbar' }, popBtn, resetBtn));
      stage.appendChild(wrap);
    }
  };
})();
