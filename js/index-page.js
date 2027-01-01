/* ==========================================================================
   index-page.js — Renders the 10 clickable cultural language cards
   ========================================================================== */
(function () {
  'use strict';

  var NY = window.NY2027;
  var grid = document.getElementById('language-grid');
  var canvas = document.getElementById('selector-canvas');
  var transition = document.getElementById('page-transition');

  // Start soft ambient stardust & distant golden sparkles
  NY.startAmbient(canvas, 'stars', ['#f7d27c', '#ffeeb8', '#f2a6b6', '#9cc6f2']);

  // Distinct card styling tokens matching each culture
  var CARD_THEMES = {
    hi: { accent: '#ffae2b', glow: 'rgba(255, 148, 36, 0.4)', bgA: 'rgba(84, 16, 48, 0.78)', bgB: 'rgba(32, 6, 20, 0.92)' },
    en: { accent: '#f1c662', glow: 'rgba(241, 198, 98, 0.36)', bgA: 'rgba(18, 34, 78, 0.78)', bgB: 'rgba(7, 13, 32, 0.92)' },
    ja: { accent: '#e85d63', glow: 'rgba(220, 52, 62, 0.35)', bgA: 'rgba(82, 26, 30, 0.78)', bgB: 'rgba(32, 12, 16, 0.92)' },
    ko: { accent: '#f0a6ad', glow: 'rgba(232, 153, 156, 0.38)', bgA: 'rgba(34, 52, 86, 0.78)', bgB: 'rgba(16, 24, 44, 0.92)' },
    zh: { accent: '#f6c453', glow: 'rgba(246, 196, 83, 0.4)', bgA: 'rgba(116, 14, 22, 0.8)', bgB: 'rgba(44, 6, 10, 0.92)' },
    es: { accent: '#f6b94c', glow: 'rgba(246, 185, 76, 0.38)', bgA: 'rgba(84, 24, 38, 0.78)', bgB: 'rgba(34, 10, 18, 0.92)' },
    fr: { accent: '#e4c17a', glow: 'rgba(228, 193, 122, 0.36)', bgA: 'rgba(32, 34, 50, 0.8)', bgB: 'rgba(12, 13, 22, 0.92)' },
    de: { accent: '#8ad988', glow: 'rgba(126, 209, 124, 0.34)', bgA: 'rgba(24, 60, 48, 0.78)', bgB: 'rgba(10, 26, 22, 0.92)' },
    ru: { accent: '#f2c97a', glow: 'rgba(138, 196, 255, 0.36)', bgA: 'rgba(18, 48, 86, 0.78)', bgB: 'rgba(8, 22, 42, 0.92)' },
    ar: { accent: '#e9bf5e', glow: 'rgba(233, 191, 94, 0.38)', bgA: 'rgba(14, 54, 64, 0.8)', bgB: 'rgba(6, 24, 30, 0.92)' }
  };

  // Small bespoke cultural SVG icons (Arabic is strictly crescent-free!)
  var ICONS = {
    hi: '<svg viewBox="0 0 64 64" fill="none"><path d="M12 36c0 12 9 18 20 18s20-6 20-18c-8 4-32 4-40 0Z" fill="#d96b27" stroke="#ffd76a" stroke-width="2"/><path d="M32 10c6 9 8 15 0 23-8-8-6-14 0-23Z" fill="#ffb830"/><path d="M32 18c3 5 4 8 0 12-4-4-3-7 0-12Z" fill="#fff6c2"/></svg>',
    en: '<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="22" stroke="#f1c662" stroke-width="2.5" fill="rgba(241,198,98,0.12)"/><line x1="32" y1="32" x2="32" y2="16" stroke="#fff3c4" stroke-width="3" stroke-linecap="round"/><line x1="32" y1="32" x2="32" y2="21" stroke="#f1c662" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="32" r="3" fill="#f1c662"/><circle cx="32" cy="12" r="1.8" fill="#f1c662"/><circle cx="52" cy="32" r="1.8" fill="#f1c662"/><circle cx="32" cy="52" r="1.8" fill="#f1c662"/><circle cx="12" cy="32" r="1.8" fill="#f1c662"/></svg>',
    ja: '<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="24" r="14" fill="#d63038"/><path d="M6 50 26 24l6 8 6-8 20 26H6Z" fill="#f8f2eb" stroke="#a63036" stroke-width="1.6"/><path d="M26 24 20 34h12l-6-10Z" fill="#fff" opacity="0.9"/><path d="M38 24l-4 7h10l-6-7Z" fill="#fff" opacity="0.9"/></svg>',
    ko: '<svg viewBox="0 0 64 64" fill="none"><path d="M22 22c0-5 20-5 20 0l8 16c3 8-4 16-18 16S11 46 14 38l8-16Z" fill="#d96a7e" stroke="#f6cf8a" stroke-width="2"/><path d="M22 22c4 4 16 4 20 0" stroke="#f6cf8a" stroke-width="2.5"/><path d="M32 25v24" stroke="#f6cf8a" stroke-width="1.6" stroke-dasharray="3 3"/><circle cx="32" cy="16" r="3" fill="#f6cf8a"/></svg>',
    zh: '<svg viewBox="0 0 64 64" fill="none"><line x1="32" y1="6" x2="32" y2="14" stroke="#f6c453" stroke-width="2.5"/><rect x="22" y="12" width="20" height="5" rx="2" fill="#f6c453"/><ellipse cx="32" cy="32" rx="18" ry="15" fill="#cf1f28" stroke="#f6c453" stroke-width="2"/><ellipse cx="32" cy="32" rx="9" ry="15" stroke="#f6c453" stroke-width="1.5"/><rect x="24" y="46" width="16" height="4" rx="2" fill="#f6c453"/><line x1="32" y1="50" x2="32" y2="59" stroke="#f6c453" stroke-width="2.5"/></svg>',
    es: '<svg viewBox="0 0 64 64" fill="none"><circle cx="24" cy="24" r="7" fill="#90c945"/><circle cx="38" cy="24" r="7" fill="#7bb534"/><circle cx="31" cy="35" r="7" fill="#a2d956"/><circle cx="20" cy="36" r="6" fill="#6da12b"/><circle cx="42" cy="36" r="6" fill="#82be38"/><circle cx="31" cy="47" r="6.5" fill="#78b133"/><path d="M32 18c2-6 7-8 12-7" stroke="#f6b94c" stroke-width="2.4" stroke-linecap="round"/></svg>',
    fr: '<svg viewBox="0 0 64 64" fill="none"><path d="M32 8 24 54h16L32 8Z" stroke="#e4c17a" stroke-width="2" fill="rgba(228,193,122,0.16)"/><path d="M18 54h28" stroke="#e4c17a" stroke-width="2.5" stroke-linecap="round"/><path d="M25 36h14M28 24h8" stroke="#f6e1ad" stroke-width="2"/><circle cx="32" cy="8" r="3" fill="#ffe8aa"/></svg>',
    de: '<svg viewBox="0 0 64 64" fill="none"><circle cx="24" cy="24" r="10" fill="#68c76b"/><circle cx="40" cy="24" r="10" fill="#52b156"/><circle cx="24" cy="38" r="10" fill="#52b156"/><circle cx="40" cy="38" r="10" fill="#68c76b"/><path d="M32 40c-2 8-6 12-10 15" stroke="#9be396" stroke-width="3" stroke-linecap="round"/></svg>',
    ru: '<svg viewBox="0 0 64 64" fill="none"><path d="M32 10 18 28h28L32 10Z" fill="#2d7a5e"/><path d="M32 22 14 42h36L32 22Z" fill="#24664e"/><path d="M32 34 10 54h44L32 34Z" fill="#1e5440"/><path d="M32 5l2 4 4 .5-3 3 .8 4-3.8-2-3.8 2 .8-4-3-3 4-.5 2-4Z" fill="#f7d282"/><circle cx="27" cy="36" r="2.8" fill="#e8525d"/><circle cx="38" cy="46" r="2.8" fill="#f7d282"/></svg>',
    ar: '<svg viewBox="0 0 64 64" fill="none"><polygon points="32,8 39,20 53,18 46,32 53,46 39,44 32,56 25,44 11,46 18,32 11,18 25,20" fill="rgba(233,191,94,0.18)" stroke="#e9bf5e" stroke-width="2.2"/><polygon points="32,16 37,25 47,25 41,32 47,39 37,39 32,48 27,39 17,39 23,32 17,25 27,25" fill="none" stroke="#fae0a2" stroke-width="1.5"/><circle cx="32" cy="32" r="4" fill="#e9bf5e"/></svg>'
  };

  if (!grid) return;

  NY.languageOrder.forEach(function (code, idx) {
    var data = NY.languages[code];
    if (!data) return;
    var th = CARD_THEMES[code] || CARD_THEMES.en;

    var symbolWrap = NY.el('div', { className: 'lang-card-symbol', 'aria-hidden': 'true' });
    symbolWrap.appendChild(NY.parseSvg(ICONS[code] || ICONS.en));

    var nativeStyle = {};
    if (data.cardFont) nativeStyle['font-family'] = data.cardFont;

    var card = NY.el(
      'a',
      {
        className: 'lang-card',
        href: 'greeting.html?lang=' + encodeURIComponent(code),
        'aria-label': data.englishName + ' — ' + data.nativeName + ' — ' + data.greeting,
        style: {
          '--card-accent': th.accent,
          '--card-glow': th.glow,
          '--card-bg-a': th.bgA,
          '--card-bg-b': th.bgB,
          'animation-delay': (idx * 55) + 'ms'
        }
      },
      symbolWrap,
      NY.el('div', {
        className: 'lang-card-native',
        dir: data.dir || 'ltr',
        lang: data.code,
        style: nativeStyle,
        text: data.nativeName
      }),
      NY.el('div', {
        className: 'lang-card-greeting',
        dir: data.dir || 'ltr',
        lang: data.code,
        text: data.greeting
      }),
      NY.el(
        'div',
        { className: 'lang-card-meta' },
        NY.el('span', { text: data.englishName }),
        NY.el('span', { className: 'lang-card-enter', text: '2027 →' })
      )
    );

    card.addEventListener('click', function (ev) {
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button !== 0) return;
      if (NY.prefersReducedMotion() || !transition) return;
      ev.preventDefault();
      var href = card.getAttribute('href');
      transition.style.background = 'radial-gradient(circle at center, ' + th.accent + ', #070b1a)';
      transition.classList.add('active');
      window.setTimeout(function () {
        window.location.href = href;
      }, 340);
    });

    grid.appendChild(card);
  });
})();
