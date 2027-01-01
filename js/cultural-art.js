/* ==========================================================================
   cultural-art.js — Authentic repeating patterns, borders, dividers,
   corner flourishes & bespoke SVG photo fallbacks for all 10 cultures.
   Arabic art is strictly crescent-free (8-point & 12-point stars only).
   ========================================================================== */
(function () {
  'use strict';
  var NY = window.NY2027;

  var PAL = {
    hi: { bgA: '#4b0a28', bgB: '#1c0310', a: '#ff9d1c', b: '#ffd76a', c: '#e62e7b', ink: '#fff4dc' },
    en: { bgA: '#132559', bgB: '#060c20', a: '#f1c662', b: '#ffe8a8', c: '#7fb8ff', ink: '#fdf8ec' },
    ja: { bgA: '#fff4ea', bgB: '#f0d6cc', a: '#c4232c', b: '#e87f85', c: '#f4b6c2', ink: '#3b181a' },
    ko: { bgA: '#1d3252', bgB: '#101b30', a: '#e8999c', b: '#f6cf8a', c: '#5aa89e', ink: '#fbf6ee' },
    zh: { bgA: '#780b13', bgB: '#2d0407', a: '#f6c453', b: '#ffe69a', c: '#d62828', ink: '#fff4da' },
    es: { bgA: '#4f1826', bgB: '#1c070e', a: '#f6b94c', b: '#ffe097', c: '#92c949', ink: '#fff5e8' },
    fr: { bgA: '#1c1e32', bgB: '#090a12', a: '#e4c17a', b: '#f6e1ad', c: '#c9a45f', ink: '#fcf8ef' },
    de: { bgA: '#173a30', bgB: '#091a15', a: '#7ed17c', b: '#f4b6c2', c: '#ffe097', ink: '#f6faf2' },
    ru: { bgA: '#10315c', bgB: '#051122', a: '#f7d282', b: '#e8525d', c: '#9cd0ff', ink: '#f4f8ff' },
    ar: { bgA: '#0b2d38', bgB: '#041219', a: '#e9bf5e', b: '#fae0a2', c: '#5ab8af', ink: '#fcf6e8' }
  };

  function toDataUri(svgStr) {
    return 'url("data:image/svg+xml,' + encodeURIComponent(svgStr) + '")';
  }

  /* 1. Repeating full-screen subtle cultural pattern SVGs */
  function patternSvg(code) {
    var p = PAL[code] || PAL.en;
    switch (code) {
      case 'hi': // Rangoli kolam diamond & petal dots
        return '<svg xmlns="http://www.w3.org/2000/svg" width="84" height="84" viewBox="0 0 84 84" fill="none">' +
          '<circle cx="42" cy="42" r="24" stroke="' + p.b + '" stroke-width="1"/>' +
          '<path d="M42 10 L52 32 L74 42 L52 52 L42 74 L32 52 L10 42 L32 32 Z" stroke="' + p.a + '" stroke-width="1.2"/>' +
          '<circle cx="42" cy="42" r="5" fill="' + p.c + '"/>' +
          '<circle cx="0" cy="0" r="4" fill="' + p.b + '"/><circle cx="84" cy="0" r="4" fill="' + p.b + '"/>' +
          '<circle cx="0" cy="84" r="4" fill="' + p.b + '"/><circle cx="84" cy="84" r="4" fill="' + p.b + '"/></svg>';
      case 'ja': // Seigaiha traditional Japanese wave pattern
        return '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="40" viewBox="0 0 80 40" fill="none">' +
          '<path d="M0 40 A20 20 0 0 1 40 40 M40 40 A20 20 0 0 1 80 40" stroke="' + p.a + '" stroke-width="1.4"/>' +
          '<path d="M6 40 A14 14 0 0 1 34 40 M46 40 A14 14 0 0 1 74 40" stroke="' + p.a + '" stroke-width="1"/>' +
          '<path d="M-20 20 A20 20 0 0 1 20 20 M20 20 A20 20 0 0 1 60 20 M60 20 A20 20 0 0 1 100 20" stroke="' + p.b + '" stroke-width="1.2"/>' +
          '<path d="M-14 20 A14 14 0 0 1 14 20 M26 20 A14 14 0 0 1 54 20 M66 20 A14 14 0 0 1 94 20" stroke="' + p.b + '" stroke-width="0.9"/></svg>';
      case 'ko': // Dancheong inspired floral-lattice pattern
        return '<svg xmlns="http://www.w3.org/2000/svg" width="76" height="76" viewBox="0 0 76 76" fill="none">' +
          '<rect x="10" y="10" width="56" height="56" stroke="' + p.b + '" stroke-width="1.1"/>' +
          '<path d="M38 6 L70 38 L38 70 L6 38 Z" stroke="' + p.c + '" stroke-width="1.2"/>' +
          '<circle cx="38" cy="38" r="10" stroke="' + p.a + '" stroke-width="1.4"/>' +
          '<circle cx="38" cy="38" r="3" fill="' + p.b + '"/></svg>';
      case 'zh': // Chinese paper-cut huiwen meander fretwork
        return '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" fill="none">' +
          '<path d="M6 6 H58 V58 H16 V16 H48 V48 H26 V26 H38 V38" stroke="' + p.a + '" stroke-width="1.3"/>' +
          '<circle cx="32" cy="32" r="2.5" fill="' + p.b + '"/></svg>';
      case 'es': // Andalusian azulejo diamond tile pattern
        return '<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 72 72" fill="none">' +
          '<path d="M36 4 L68 36 L36 68 L4 36 Z" stroke="' + p.a + '" stroke-width="1.2"/>' +
          '<circle cx="36" cy="36" r="12" stroke="' + p.c + '" stroke-width="1.1"/>' +
          '<circle cx="36" cy="36" r="4" fill="' + p.b + '"/></svg>';
      case 'fr': // Art-nouveau Belle Époque diamond filigree
        return '<svg xmlns="http://www.w3.org/2000/svg" width="68" height="68" viewBox="0 0 68 68" fill="none">' +
          '<path d="M34 4 L64 34 L34 64 L4 34 Z" stroke="' + p.a + '" stroke-width="0.9"/>' +
          '<path d="M34 18 L50 34 L34 50 L18 34 Z" stroke="' + p.b + '" stroke-width="0.9"/>' +
          '<circle cx="34" cy="34" r="2.2" fill="' + p.a + '"/></svg>';
      case 'de': // Alpine lattice & clover motif
        return '<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 72 72" fill="none">' +
          '<path d="M0 36 L36 0 L72 36 L36 72 Z" stroke="' + p.a + '" stroke-width="1"/>' +
          '<circle cx="31" cy="31" r="4" fill="' + p.a + '"/><circle cx="41" cy="31" r="4" fill="' + p.a + '"/>' +
          '<circle cx="31" cy="41" r="4" fill="' + p.a + '"/><circle cx="41" cy="41" r="4" fill="' + p.a + '"/></svg>';
      case 'ru': // Frost-lace snowflake (snezinka) tessellation
        return '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80" fill="none">' +
          '<g stroke="' + p.c + '" stroke-width="1.1">' +
          '<line x1="40" y1="16" x2="40" y2="64"/><line x1="16" y1="40" x2="64" y2="40"/>' +
          '<line x1="23" y1="23" x2="57" y2="57"/><line x1="57" y1="23" x2="23" y2="57"/></g>' +
          '<circle cx="40" cy="40" r="6" stroke="' + p.a + '" stroke-width="1.1"/></svg>';
      case 'ar': // Islamic 8-point star geometric tessellation (CRESCENT-FREE!)
        return '<svg xmlns="http://www.w3.org/2000/svg" width="84" height="84" viewBox="0 0 84 84" fill="none">' +
          '<rect x="20" y="20" width="44" height="44" stroke="' + p.a + '" stroke-width="1.2"/>' +
          '<rect x="20" y="20" width="44" height="44" stroke="' + p.c + '" stroke-width="1.2" transform="rotate(45 42 42)"/>' +
          '<circle cx="42" cy="42" r="7" stroke="' + p.b + '" stroke-width="1.1"/></svg>';
      default: // en: Art Deco starburst fan
        return '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80" fill="none">' +
          '<path d="M40 8 L72 40 L40 72 L8 40 Z" stroke="' + p.a + '" stroke-width="1"/>' +
          '<line x1="40" y1="0" x2="40" y2="80" stroke="' + p.b + '" stroke-width="0.6" opacity="0.6"/>' +
          '<line x1="0" y1="40" x2="80" y2="40" stroke="' + p.b + '" stroke-width="0.6" opacity="0.6"/></svg>';
    }
  }

  /* 2. Top & bottom cultural border ribbons */
  function borderSvg(code) {
    var p = PAL[code] || PAL.en;
    if (code === 'ko') {
      // Iconic Korean dancheong striped architectural color band
      return '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="14" viewBox="0 0 120 14">' +
        '<rect x="0" y="0" width="24" height="14" fill="#c94b5b"/>' +
        '<rect x="24" y="0" width="24" height="14" fill="#3a9188"/>' +
        '<rect x="48" y="0" width="24" height="14" fill="#f2c464"/>' +
        '<rect x="72" y="0" width="24" height="14" fill="#2c4975"/>' +
        '<rect x="96" y="0" width="24" height="14" fill="#f4ebe0"/>' +
        '<line x1="0" y1="7" x2="120" y2="7" stroke="rgba(255,255,255,0.4)" stroke-width="1"/></svg>';
    }
    if (code === 'hi') {
      return '<svg xmlns="http://www.w3.org/2000/svg" width="60" height="14" viewBox="0 0 60 14">' +
        '<path d="M0 14 L15 2 L30 14 L45 2 L60 14 Z" fill="' + p.a + '" opacity="0.88"/>' +
        '<circle cx="15" cy="9" r="3" fill="' + p.c + '"/><circle cx="45" cy="9" r="3" fill="' + p.b + '"/></svg>';
    }
    if (code === 'ja') {
      return '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="14" viewBox="0 0 48 14">' +
        '<path d="M0 14 A12 12 0 0 1 24 14 A12 12 0 0 1 48 14" stroke="' + p.a + '" stroke-width="2" fill="none"/>' +
        '<circle cx="12" cy="11" r="2.2" fill="' + p.a + '"/><circle cx="36" cy="11" r="2.2" fill="' + p.a + '"/></svg>';
    }
    if (code === 'ar') {
      return '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="14" viewBox="0 0 48 14">' +
        '<polygon points="12,1 16,7 12,13 8,7" fill="' + p.a + '"/>' +
        '<polygon points="36,1 40,7 36,13 32,7" fill="' + p.c + '"/>' +
        '<circle cx="24" cy="7" r="2.4" fill="' + p.b + '"/></svg>';
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="14" viewBox="0 0 64 14">' +
      '<line x1="0" y1="7" x2="64" y2="7" stroke="' + p.a + '" stroke-width="1.6"/>' +
      '<polygon points="16,2 21,7 16,12 11,7" fill="' + p.b + '"/>' +
      '<polygon points="48,2 53,7 48,12 43,7" fill="' + p.c + '"/></svg>';
  }

  /* 3. Ornamental SVG section divider */
  function dividerSvg(code) {
    var p = PAL[code] || PAL.en;
    var center = '';
    if (code === 'hi') {
      center = '<circle cx="310" cy="18" r="10" fill="' + p.c + '" stroke="' + p.b + '" stroke-width="1.6"/>' +
        '<circle cx="310" cy="18" r="4" fill="' + p.b + '"/>' +
        '<circle cx="282" cy="18" r="5" fill="' + p.a + '"/><circle cx="338" cy="18" r="5" fill="' + p.a + '"/>';
    } else if (code === 'ja') {
      center = '<path d="M276 26 A17 17 0 0 1 310 26 A17 17 0 0 1 344 26" stroke="' + p.a + '" stroke-width="2" fill="none"/>' +
        '<circle cx="310" cy="15" r="5" fill="' + p.a + '"/>';
    } else if (code === 'ko') {
      center = '<rect x="286" y="12" width="14" height="12" rx="2" fill="' + p.c + '"/>' +
        '<rect x="303" y="9" width="14" height="18" rx="3" fill="' + p.a + '" stroke="' + p.b + '" stroke-width="1.5"/>' +
        '<rect x="320" y="12" width="14" height="12" rx="2" fill="' + p.b + '"/>';
    } else if (code === 'zh') {
      center = '<rect x="298" y="6" width="24" height="24" transform="rotate(45 310 18)" fill="#b9161e" stroke="' + p.a + '" stroke-width="2"/>' +
        '<circle cx="310" cy="18" r="4.5" fill="' + p.b + '"/>';
    } else if (code === 'ar') {
      // Strictly 8-point geometric star — ZERO crescents!
      center = '<rect x="299" y="7" width="22" height="22" stroke="' + p.a + '" stroke-width="1.8" fill="none"/>' +
        '<rect x="299" y="7" width="22" height="22" stroke="' + p.c + '" stroke-width="1.8" fill="none" transform="rotate(45 310 18)"/>' +
        '<circle cx="310" cy="18" r="3.5" fill="' + p.b + '"/>';
    } else {
      center = '<polygon points="310,4 324,18 310,32 296,18" fill="' + p.a + '" opacity="0.9"/>' +
        '<circle cx="282" cy="18" r="4" fill="' + p.b + '"/><circle cx="338" cy="18" r="4" fill="' + p.b + '"/>';
    }

    return NY.parseSvg(
      '<svg viewBox="0 0 620 36" fill="none">' +
      '<line x1="16" y1="18" x2="262" y2="18" stroke="' + p.a + '" stroke-width="1.4" opacity="0.65"/>' +
      '<line x1="358" y1="18" x2="604" y2="18" stroke="' + p.a + '" stroke-width="1.4" opacity="0.65"/>' +
      center +
      '</svg>'
    );
  }

  /* 4. Corner ornament SVG */
  function cornerSvg(code) {
    var p = PAL[code] || PAL.en;
    return NY.parseSvg(
      '<svg viewBox="0 0 32 32" fill="none">' +
      '<path d="M2 30 V8 Q 2 2 8 2 H30" stroke="' + p.a + '" stroke-width="2" fill="none"/>' +
      '<path d="M7 22 V10 Q 7 7 10 7 H22" stroke="' + p.b + '" stroke-width="1.2" opacity="0.8" fill="none"/>' +
      '<circle cx="7" cy="7" r="2.2" fill="' + p.a + '"/>' +
      '</svg>'
    );
  }

  NY.applyCulturalArt = function (code) {
    var patLayer = document.getElementById('cultural-pattern-layer');
    var topB = document.getElementById('cultural-border-top');
    var botB = document.getElementById('cultural-border-bottom');

    if (patLayer) patLayer.style.backgroundImage = toDataUri(patternSvg(code));
    var bUri = toDataUri(borderSvg(code));
    if (topB) topB.style.backgroundImage = bUri;
    if (botB) botB.style.backgroundImage = bUri;

    // Populate every section divider slot
    var dividers = document.querySelectorAll('[data-divider-slot]');
    for (var i = 0; i < dividers.length; i++) {
      NY.clearEl(dividers[i]);
      dividers[i].appendChild(dividerSvg(code));
    }

    // Add subtle corner ornaments to major cultural frames
    var frames = document.querySelectorAll('.cultural-frame');
    for (var j = 0; j < frames.length; j++) {
      var frame = frames[j];
      var existing = frame.querySelectorAll('.frame-corner');
      for (var k = 0; k < existing.length; k++) existing[k].remove();
      ['tl', 'tr', 'bl', 'br'].forEach(function (pos) {
        var holder = NY.el('span', { className: 'frame-corner frame-corner-' + pos, 'aria-hidden': 'true' });
        holder.appendChild(cornerSvg(code));
        frame.appendChild(holder);
      });
    }
  };

  /* 5. Bespoke themed 4:3 SVG fallback artwork for missing gallery photos */
  NY.createPhotoFallback = function (code, photo) {
    var p = PAL[code] || PAL.en;
    var m = photo.motif || photo.kind || 'decor';
    var centerArt = '';

    if (m === 'rangoli' || m === 'geometry') {
      centerArt =
        '<rect x="148" y="98" width="104" height="104" stroke="' + p.a + '" stroke-width="4" fill="rgba(255,255,255,0.06)"/>' +
        '<rect x="148" y="98" width="104" height="104" stroke="' + p.b + '" stroke-width="4" fill="rgba(255,255,255,0.06)" transform="rotate(45 200 150)"/>' +
        '<circle cx="200" cy="150" r="24" fill="' + p.c + '" stroke="' + p.b + '" stroke-width="3"/>' +
        '<circle cx="200" cy="150" r="9" fill="' + p.b + '"/>';
    } else if (m === 'diya') {
      centerArt =
        '<ellipse cx="200" cy="182" rx="88" ry="20" fill="' + p.a + '" opacity="0.22"/>' +
        '<path d="M126 168c0 34 32 52 74 52s74-18 74-52c-28 14-120 14-148 0Z" fill="#c95b1e" stroke="' + p.b + '" stroke-width="4"/>' +
        '<path d="M200 84c20 26 24 46 0 70-24-24-20-44 0-70Z" fill="' + p.a + '"/>' +
        '<path d="M200 108c10 14 12 24 0 36-12-12-10-22 0-36Z" fill="#fff6c2"/>';
    } else if (m === 'food' || m === 'sweets' || m === 'champagne') {
      centerArt =
        '<ellipse cx="200" cy="186" rx="96" ry="28" fill="rgba(255,255,255,0.16)" stroke="' + p.b + '" stroke-width="3"/>' +
        '<path d="M116 166c0 40 36 58 84 58s84-18 84-58Z" fill="' + p.a + '" opacity="0.88" stroke="' + p.b + '" stroke-width="3"/>' +
        '<circle cx="170" cy="152" r="20" fill="' + p.b + '"/>' +
        '<circle cx="205" cy="144" r="22" fill="' + p.c + '"/>' +
        '<circle cx="236" cy="154" r="18" fill="' + p.b + '"/>';
    } else if (m === 'attire') {
      centerArt =
        '<path d="M168 88 L200 112 L232 88 L266 122 L248 150 L236 142 L246 226 H154 L164 142 L152 150 L134 122 Z" fill="' + p.c + '" stroke="' + p.b + '" stroke-width="4" opacity="0.92"/>' +
        '<path d="M180 120 L200 142 L220 120" stroke="' + p.b + '" stroke-width="4" fill="none"/>' +
        '<line x1="162" y1="204" x2="238" y2="204" stroke="' + p.a + '" stroke-width="4" stroke-dasharray="8 6"/>';
    } else if (m === 'fireworks') {
      centerArt =
        Array.from({ length: 12 }).map(function (_, i) {
          var ang = (Math.PI * 2 * i) / 12;
          return '<line x1="200" y1="140" x2="' + (200 + Math.cos(ang) * 76).toFixed(1) + '" y2="' + (140 + Math.sin(ang) * 76).toFixed(1) + '" stroke="' + (i % 2 === 0 ? p.a : p.b) + '" stroke-width="4" stroke-linecap="round"/>';
        }).join('') +
        '<circle cx="200" cy="140" r="12" fill="' + p.b + '"/>';
    } else if (m === 'clock') {
      centerArt =
        '<circle cx="200" cy="150" r="76" fill="rgba(0,0,0,0.28)" stroke="' + p.a + '" stroke-width="5"/>' +
        '<circle cx="200" cy="150" r="64" stroke="' + p.b + '" stroke-width="1.5" stroke-dasharray="4 10"/>' +
        '<line x1="200" y1="150" x2="200" y2="96" stroke="' + p.ink + '" stroke-width="5" stroke-linecap="round"/>' +
        '<line x1="200" y1="150" x2="200" y2="112" stroke="' + p.a + '" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="200" cy="150" r="6" fill="' + p.a + '"/>';
    } else if (m === 'lanterns') {
      // Strictly geometric lantern (NO crescents!)
      centerArt =
        '<line x1="155" y1="40" x2="155" y2="96" stroke="' + p.a + '" stroke-width="3"/>' +
        '<polygon points="155,94 185,120 175,190 135,190 125,120" fill="' + p.a + '" opacity="0.82" stroke="' + p.b + '" stroke-width="3"/>' +
        '<line x1="245" y1="40" x2="245" y2="112" stroke="' + p.a + '" stroke-width="3"/>' +
        '<polygon points="245,110 275,136 265,206 225,206 215,136" fill="' + p.c + '" opacity="0.82" stroke="' + p.b + '" stroke-width="3"/>';
    } else {
      // Landmark / architecture / gifts / shrine silhouette
      centerArt =
        '<path d="M68 232 L68 182 L120 182 L120 140 L164 110 L200 84 L236 110 L280 140 L280 182 L332 182 L332 232 Z" fill="' + p.a + '" opacity="0.28" stroke="' + p.b + '" stroke-width="3.5"/>' +
        '<rect x="174" y="156" width="52" height="76" rx="22" fill="' + p.b + '" opacity="0.85"/>' +
        '<circle cx="200" cy="64" r="10" fill="' + p.b + '"/>';
    }

    return NY.parseSvg(
      '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' +
      String(photo.alt || '').replace(/"/g, '&quot;') + '">' +
      '<defs><linearGradient id="fb_' + code + '_' + m + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="' + p.bgA + '"/><stop offset="100%" stop-color="' + p.bgB + '"/>' +
      '</linearGradient></defs>' +
      '<rect width="400" height="300" fill="url(#fb_' + code + '_' + m + ')"/>' +
      '<rect x="16" y="16" width="368" height="268" rx="14" stroke="' + p.a + '" stroke-width="1.6" opacity="0.45" fill="none"/>' +
      centerArt +
      '</svg>'
    );
  };
})();
