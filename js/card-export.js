/* ==========================================================================
   card-export.js — High-DPI Canvas 2D greeting card PNG generator (1200x675)
   Respects RTL for Arabic and is strictly crescent-free for Arabic cards.
   ========================================================================== */
(function () {
  'use strict';

  var NY = window.NY2027;

  var CARD_PALETTES = {
    hi: { bgA: '#3d0921', bgB: '#1c0411', accent: '#ffae2b', accent2: '#ffd977', text: '#fff7e6', sub: '#ffe0ae' },
    en: { bgA: '#0d1b44', bgB: '#050918', accent: '#f1c662', accent2: '#ffe9aa', text: '#fdf8ec', sub: '#e2d6bc' },
    ja: { bgA: '#fff8ef', bgB: '#f2dfd4', accent: '#c4232c', accent2: '#e2595f', text: '#2a1816', sub: '#5d3430' },
    ko: { bgA: '#1d2d4b', bgB: '#0f1629', accent: '#e8999c', accent2: '#f6cf8a', text: '#fbf6ee', sub: '#ebd8c2' },
    zh: { bgA: '#6c0a12', bgB: '#2d0407', accent: '#f6c453', accent2: '#ffe79f', text: '#fff4da', sub: '#ffdf9f' },
    es: { bgA: '#421422', bgB: '#1b070e', accent: '#f6b94c', accent2: '#ffe097', text: '#fff5e8', sub: '#f6d5b2' },
    fr: { bgA: '#151829', bgB: '#080910', accent: '#e4c17a', accent2: '#f7e4b2', text: '#fcf8ef', sub: '#e2d8c5' },
    de: { bgA: '#14322a', bgB: '#081612', accent: '#7ed17c', accent2: '#f4b6c2', text: '#f6faf2', sub: '#d1e6d2' },
    ru: { bgA: '#0c284b', bgB: '#040e1d', accent: '#f7d282', accent2: '#e8525d', text: '#f4f8ff', sub: '#cee0f8' },
    ar: { bgA: '#0a2934', bgB: '#041219', accent: '#e9bf5e', accent2: '#fae0a2', text: '#fcf6e8', sub: '#e5d5b3' }
  };

  function wrapText(ctx, text, maxWidth) {
    var words = String(text || '').split(' ');
    var lines = [];
    var current = '';
    for (var i = 0; i < words.length; i++) {
      var test = current ? current + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = words[i];
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    // Fallback for CJK strings without spaces
    if (lines.length === 1 && ctx.measureText(lines[0]).width > maxWidth) {
      lines = [];
      var chunk = '';
      for (var c = 0; c < text.length; c++) {
        var next = chunk + text[c];
        if (ctx.measureText(next).width > maxWidth && chunk) {
          lines.push(chunk);
          chunk = text[c];
        } else {
          chunk = next;
        }
      }
      if (chunk) lines.push(chunk);
    }
    return lines;
  }

  function drawEightPointStar(ctx, cx, cy, outerR, innerR, color) {
    ctx.save();
    ctx.beginPath();
    for (var i = 0; i < 16; i++) {
      var r = i % 2 === 0 ? outerR : innerR;
      var a = (Math.PI * i) / 8 - Math.PI / 2;
      if (i === 0) ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      else ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  function drawCornerDecor(ctx, lang, w, h, pal) {
    ctx.save();
    ctx.strokeStyle = pal.accent;
    ctx.globalAlpha = 0.25;
    if (lang === 'ar') {
      // Strictly geometric 8-point rosettes — NO crescents!
      drawEightPointStar(ctx, 130, 120, 68, 32, pal.accent);
      drawEightPointStar(ctx, w - 130, 120, 68, 32, pal.accent);
      drawEightPointStar(ctx, 130, h - 120, 68, 32, pal.accent);
      drawEightPointStar(ctx, w - 130, h - 120, 68, 32, pal.accent);
      drawEightPointStar(ctx, w / 2, h / 2, 230, 150, pal.accent2);
    } else if (lang === 'ja') {
      // Rising red sun behind typography
      ctx.globalAlpha = 0.16;
      ctx.fillStyle = pal.accent;
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.44, 175, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Soft radial celebratory halo + sparkling dots
      var halo = ctx.createRadialGradient(w / 2, h * 0.35, 20, w / 2, h * 0.35, 420);
      halo.addColorStop(0, pal.accent);
      halo.addColorStop(1, 'transparent');
      ctx.globalAlpha = 0.18;
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      ctx.globalAlpha = 0.45;
      ctx.fillStyle = pal.accent2;
      for (var i = 0; i < 40; i++) {
        var sx = (i * 197 + 80) % w;
        var sy = (i * 131 + 50) % h;
        ctx.beginPath();
        ctx.arc(sx, sy, (i % 3) + 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  NY.exportGreetingCard = function (langData, recipientName) {
    var w = 1200;
    var h = 675;
    var canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var pal = CARD_PALETTES[langData.code] || CARD_PALETTES.en;

    // Background gradient
    var grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, pal.bgA);
    grad.addColorStop(1, pal.bgB);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Decorative background motifs
    drawCornerDecor(ctx, langData.code, w, h, pal);

    // Double ornamental frame
    ctx.save();
    ctx.strokeStyle = pal.accent;
    ctx.globalAlpha = 0.72;
    ctx.lineWidth = 3;
    ctx.strokeRect(30, 30, w - 60, h - 60);
    ctx.globalAlpha = 0.36;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(46, 46, w - 92, h - 92);
    ctx.restore();

    // Direction setup (RTL for Arabic)
    ctx.direction = langData.dir === 'rtl' ? 'rtl' : 'ltr';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Top year pill
    ctx.fillStyle = pal.accent;
    ctx.font = '700 28px Georgia, serif';
    ctx.fillText('2027', w / 2, 118);

    // Divider line
    ctx.save();
    ctx.strokeStyle = pal.accent;
    ctx.globalAlpha = 0.65;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 120, 148);
    ctx.lineTo(w / 2 + 120, 148);
    ctx.stroke();
    ctx.restore();

    // Main greeting (personalized when name exists)
    var headline = recipientName
      ? NY.formatName(langData.personalGreeting, recipientName)
      : langData.greeting;
    ctx.fillStyle = pal.text;
    ctx.font = '700 54px "Segoe UI", "Noto Sans", Georgia, serif';
    var hLines = wrapText(ctx, headline, w - 190);
    var startY = hLines.length > 1 ? 256 : 292;
    hLines.slice(0, 3).forEach(function (line, idx) {
      ctx.fillText(line, w / 2, startY + idx * 72);
    });

    // Warm wish paragraph
    ctx.fillStyle = pal.sub;
    ctx.font = '400 27px "Segoe UI", "Noto Sans", Georgia, serif';
    var wLines = wrapText(ctx, langData.wish, w - 240);
    var wishStart = startY + Math.min(hLines.length, 3) * 72 + 28;
    wLines.slice(0, 3).forEach(function (line, idx) {
      ctx.fillText(line, w / 2, wishStart + idx * 42);
    });

    // Footer cultural signature
    ctx.fillStyle = pal.accent;
    ctx.font = '600 21px "Segoe UI", Georgia, serif';
    ctx.fillText(langData.nativeName + '  ·  ' + langData.yearLabel, w / 2, h - 84);

    // Trigger download
    var safeFile = 'new-year-2027-' + langData.code + (recipientName ? '-card' : '') + '.png';
    if (canvas.toBlob) {
      canvas.toBlob(function (blob) {
        if (!blob) return;
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = safeFile;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      }, 'image/png');
    } else {
      var a2 = document.createElement('a');
      a2.href = canvas.toDataURL('image/png');
      a2.download = safeFile;
      document.body.appendChild(a2);
      a2.click();
      a2.remove();
    }
  };
})();
