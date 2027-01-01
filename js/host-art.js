/* ==========================================================================
   host-art.js — Original glamorous SVG illustrations for all 10 fictional
   star TV hosts. Includes blinking lids, smiling/talking mouth & waving arm.
   Zero resemblance to any real person; Arabic Noor is strictly crescent-free.
   ========================================================================== */
(function () {
  'use strict';
  var NY = window.NY2027;

  var SPECS = {
    hi: { // Anaya — saffron & magenta silk saree, bindi, jhumka earrings, jasmine
      skin: '#c98e68', skinHi: '#dca37d', blush: '#d96b76', lip: '#b63558',
      hair: '#1e1218', hairHi: '#422836', eye: '#3b2016',
      dress: '#b81d62', dress2: '#ff9d1c', trim: '#ffd76a', jewelry: '#ffd76a',
      hairStyle: 'longWave', ornament: 'bindiJasmine', sleeve: 'drape'
    },
    en: { // Grace — midnight blue & champagne gold velvet gown
      skin: '#e8c0a6', skinHi: '#f5d4bd', blush: '#e08b92', lip: '#b94456',
      hair: '#6e4526', hairHi: '#9b6b40', eye: '#3d5e7a',
      dress: '#142b64', dress2: '#23448f', trim: '#f1c662', jewelry: '#fff0ca',
      hairStyle: 'glamCurl', ornament: 'starComb', sleeve: 'strap'
    },
    ja: { // Hana — red & white floral furisode kimono with gold obi & sakura kanzashi
      skin: '#f2d8ca', skinHi: '#fae6da', blush: '#eb9ba4', lip: '#c63b47',
      hair: '#1c1820', hairHi: '#3d3345', eye: '#322226',
      dress: '#c4232c', dress2: '#fff8f2', trim: '#e5b961', jewelry: '#f6c2cc',
      hairStyle: 'updo', ornament: 'sakura', sleeve: 'kimono'
    },
    ko: { // Sora — rose, jade & gold modern hanbok
      skin: '#f1d4c5', skinHi: '#fbe2d5', blush: '#ec9ca4', lip: '#c84d64',
      hair: '#241b22', hairHi: '#493744', eye: '#3a2a2e',
      dress: '#d9788b', dress2: '#5aa89e', trim: '#f6cf8a', jewelry: '#f6cf8a',
      hairStyle: 'softBob', ornament: 'pin', sleeve: 'hanbok'
    },
    zh: { // Mei — crimson & gold brocade qipao with jade hairpin
      skin: '#efd1bf', skinHi: '#f9e1d2', blush: '#e68c94', lip: '#be2634',
      hair: '#18141c', hairHi: '#3a3040', eye: '#2a1e24',
      dress: '#a8121b', dress2: '#d9282f', trim: '#f6c453', jewelry: '#7dd4b2',
      hairStyle: 'chignon', ornament: 'jadePin', sleeve: 'collar'
    },
    es: { // Lucía — warm burgundy & amber flamenco evening gown + red camellia
      skin: '#d9a482', skinHi: '#eab897', blush: '#d9767a', lip: '#b3283d',
      hair: '#2b1918', hairHi: '#563430', eye: '#472a1c',
      dress: '#8c1a2e', dress2: '#f6b94c', trim: '#ffe097', jewelry: '#f6b94c',
      hairStyle: 'glamCurl', ornament: 'flower', sleeve: 'drape'
    },
    fr: { // Camille — Parisian noir & champagne couture gown
      skin: '#ebd0bc', skinHi: '#f6e0cf', blush: '#e2969c', lip: '#aa2f42',
      hair: '#3a241b', hairHi: '#624030', eye: '#4b6b58',
      dress: '#171926', dress2: '#2d3147', trim: '#e4c17a', jewelry: '#f6e1ad',
      hairStyle: 'softBob', ornament: 'none', sleeve: 'strap'
    },
    de: { // Lena — alpine emerald velvet festive gown & clover brooch
      skin: '#edd0bc', skinHi: '#f7e0d0', blush: '#e4989d', lip: '#b8495c',
      hair: '#a67642', hairHi: '#d4a668', eye: '#4c7491',
      dress: '#1c5a44', dress2: '#2b7d5e', trim: '#f4b6c2', jewelry: '#7ed17c',
      hairStyle: 'longWave', ornament: 'none', sleeve: 'collar'
    },
    ru: { // Anya — frost-blue & silver gala gown with kokoshnik headband
      skin: '#f2d9c9', skinHi: '#fae6da', blush: '#e89ba6', lip: '#be3b52',
      hair: '#b98d5c', hairHi: '#e2be8d', eye: '#4776a8',
      dress: '#16457d', dress2: '#cbe4ff', trim: '#f7d282', jewelry: '#eaf5ff',
      hairStyle: 'longWave', ornament: 'tiara', sleeve: 'collar'
    },
    ar: { // Noor — modest deep teal & gold embroidered kaftan (ZERO crescents!)
      skin: '#d8a482', skinHi: '#eab897', blush: '#d67e82', lip: '#a93a4d',
      hair: '#1f1519', hairHi: '#422c34', eye: '#3c2a1d',
      dress: '#0e4c56', dress2: '#1b6d74', trim: '#e9bf5e', jewelry: '#fae0a2',
      hairStyle: 'kaftanWrap', ornament: 'geoStar', sleeve: 'modest'
    }
  };

  function hairBack(s) {
    if (s.hairStyle === 'kaftanWrap') {
      // Elegant silk drape framing face modestly
      return '<path d="M74 88 C72 34, 168 34, 166 88 L176 196 C150 206, 90 206, 64 196 Z" fill="' + s.dress + '" stroke="' + s.trim + '" stroke-width="2.5"/>' +
        '<path d="M78 88 C78 44, 162 44, 162 88" fill="none" stroke="' + s.trim + '" stroke-width="2" opacity="0.8"/>';
    }
    if (s.hairStyle === 'updo' || s.hairStyle === 'chignon') {
      return '<circle cx="120" cy="40" r="24" fill="' + s.hair + '"/>' +
        '<ellipse cx="120" cy="86" rx="46" ry="50" fill="' + s.hair + '"/>';
    }
    if (s.hairStyle === 'softBob') {
      return '<path d="M72 90 C70 34, 170 34, 168 90 C170 130, 160 156, 146 156 L94 156 C80 156, 70 130, 72 90 Z" fill="' + s.hair + '"/>';
    }
    // longWave / glamCurl
    return '<path d="M68 88 C66 28, 174 28, 172 88 C182 140, 174 188, 158 214 L82 214 C66 188, 58 140, 68 88 Z" fill="' + s.hair + '"/>' +
      '<path d="M78 80 C76 40, 128 36, 134 54" stroke="' + s.hairHi + '" stroke-width="7" stroke-linecap="round" opacity="0.38" fill="none"/>';
  }

  function ornamentMarkup(s) {
    if (s.ornament === 'bindiJasmine') {
      return '<circle cx="120" cy="83" r="3" fill="#ff3b6b" stroke="' + s.trim + '" stroke-width="0.9"/>' +
        '<circle cx="152" cy="56" r="5" fill="#fffaf2"/><circle cx="159" cy="64" r="4.5" fill="#fffaf2"/><circle cx="145" cy="52" r="4" fill="#fffaf2"/>';
    }
    if (s.ornament === 'starComb') {
      return '<polygon points="150,46 153,53 160,54 155,59 156,66 150,62 144,66 145,59 140,54 147,53" fill="' + s.trim + '"/>';
    }
    if (s.ornament === 'sakura') {
      return '<circle cx="146" cy="54" r="7" fill="#ffd6e0"/><circle cx="155" cy="62" r="6" fill="#ff9eb5"/><circle cx="149" cy="59" r="2.5" fill="#f6c453"/>';
    }
    if (s.ornament === 'jadePin') {
      return '<line x1="88" y1="30" x2="158" y2="50" stroke="' + s.trim + '" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="158" cy="50" r="6" fill="' + s.jewelry + '" stroke="' + s.trim + '" stroke-width="1.5"/>';
    }
    if (s.ornament === 'flower') {
      return '<circle cx="84" cy="66" r="11" fill="#d92638"/><circle cx="84" cy="66" r="4.5" fill="#ffe097"/>';
    }
    if (s.ornament === 'tiara') {
      return '<path d="M84 62 Q120 26 156 62" stroke="' + s.jewelry + '" stroke-width="4" fill="rgba(203,228,255,0.28)"/>' +
        '<polygon points="120,30 124,42 136,42 126,48 120,56 114,48 104,42 116,42" fill="' + s.trim + '"/>';
    }
    if (s.ornament === 'geoStar') {
      // Strictly 8-point geometric star — ZERO crescents!
      return '<rect x="115" y="45" width="10" height="10" stroke="' + s.trim + '" stroke-width="1.5" fill="' + s.trim + '" opacity="0.9"/>' +
        '<rect x="115" y="45" width="10" height="10" stroke="' + s.trim + '" stroke-width="1.5" fill="' + s.jewelry + '" transform="rotate(45 120 50)"/>';
    }
    return '';
  }

  function dressMarkup(s) {
    if (s.sleeve === 'kimono') {
      return '<path d="M58 212 C62 184, 92 174, 120 174 C148 174, 178 184, 182 212 L190 318 H50 Z" fill="' + s.dress2 + '" stroke="' + s.trim + '" stroke-width="2"/>' +
        '<path d="M100 174 L120 226 L140 174" stroke="' + s.dress + '" stroke-width="14" fill="none"/>' +
        '<rect x="64" y="232" width="112" height="32" rx="4" fill="' + s.dress + '" stroke="' + s.trim + '" stroke-width="2.5"/>' +
        '<rect x="64" y="245" width="112" height="6" fill="' + s.trim + '"/>';
    }
    if (s.sleeve === 'hanbok') {
      return '<path d="M54 222 C60 184, 92 172, 120 172 C148 172, 180 184, 186 222 L196 318 H44 Z" fill="' + s.dress + '"/>' +
        '<path d="M62 184 C74 172, 166 172, 178 184 L182 232 H58 Z" fill="' + s.dress2 + '" stroke="' + s.trim + '" stroke-width="2"/>' +
        '<path d="M104 174 L120 206 L136 174" stroke="#fffaf2" stroke-width="6" fill="none"/>' +
        '<path d="M120 208 C110 222, 130 228, 122 252" stroke="' + s.trim + '" stroke-width="4" fill="none"/>';
    }
    if (s.sleeve === 'modest') {
      return '<path d="M50 224 C56 184, 88 172, 120 172 C152 172, 184 184, 190 224 L198 318 H42 Z" fill="' + s.dress + '" stroke="' + s.trim + '" stroke-width="2.5"/>' +
        '<path d="M102 172 H138 L130 318 H110 Z" fill="' + s.dress2 + '" stroke="' + s.trim + '" stroke-width="2"/>' +
        '<rect x="113" y="218" width="14" height="14" stroke="' + s.trim + '" stroke-width="1.5" fill="none"/>' +
        '<rect x="113" y="218" width="14" height="14" stroke="' + s.trim + '" stroke-width="1.5" fill="none" transform="rotate(45 120 225)"/>';
    }
    // Elegant evening gown / saree / qipao silhouette
    return '<path d="M56 226 C64 184, 92 174, 120 174 C148 174, 176 184, 184 226 L194 318 H46 Z" fill="' + s.dress + '" stroke="' + s.trim + '" stroke-width="2"/>' +
      (s.sleeve === 'drape'
        ? '<path d="M68 186 Q120 218 174 268 L160 318 H52 Z" fill="' + s.dress2 + '" opacity="0.82" stroke="' + s.trim + '" stroke-width="2"/>'
        : '<path d="M98 174 Q120 198 142 174" stroke="' + s.trim + '" stroke-width="3" fill="none"/>') +
      '<line x1="60" y1="258" x2="180" y2="258" stroke="' + s.trim + '" stroke-width="2" opacity="0.65"/>';
  }

  NY.createHostSvg = function (code, hostName) {
    var s = SPECS[code] || SPECS.en;
    var safeAlt = String(hostName || 'Virtual Host').replace(/"/g, '&quot;');

    return NY.parseSvg(
      '<svg viewBox="0 0 240 318" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + safeAlt + '">' +
      '<defs>' +
      '<linearGradient id="skin_' + code + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="' + s.skinHi + '"/>' +
      '<stop offset="100%" stop-color="' + s.skin + '"/>' +
      '</linearGradient>' +
      '</defs>' +

      // Back hair / head wrap
      hairBack(s) +

      // Waving right arm behind shoulder
      '<g class="host-wave-arm">' +
      '<path d="M174 198 Q206 168 212 126" stroke="' + s.skin + '" stroke-width="18" stroke-linecap="round" fill="none"/>' +
      '<circle cx="212" cy="122" r="11" fill="' + s.skinHi + '"/>' +
      '<circle cx="212" cy="140" r="6" fill="none" stroke="' + s.trim + '" stroke-width="3"/>' +
      '</g>' +

      // Neck & shoulders
      '<rect x="108" y="138" width="24" height="40" rx="8" fill="' + s.skin + '"/>' +
      '<ellipse cx="120" cy="150" rx="12" ry="6" fill="rgba(0,0,0,0.08)"/>' +

      // Glamorous festive dress
      dressMarkup(s) +

      // Necklace
      '<path d="M100 172 Q120 192 140 172" stroke="' + s.trim + '" stroke-width="2.6" fill="none"/>' +
      '<circle cx="120" cy="184" r="4" fill="' + s.jewelry + '"/>' +

      // Left arm holding sleek sparkling TV microphone
      '<path d="M68 200 Q48 232 76 238" stroke="' + s.skin + '" stroke-width="17" stroke-linecap="round" fill="none"/>' +
      '<g transform="translate(76,204) rotate(22)">' +
      '<rect x="0" y="12" width="10" height="42" rx="4" fill="#23202a" stroke="' + s.trim + '" stroke-width="1.4"/>' +
      '<circle cx="5" cy="9" r="9" fill="#d8d4de" stroke="' + s.trim + '" stroke-width="2"/>' +
      '</g>' +

      // Sculpted face
      '<ellipse cx="120" cy="98" rx="36" ry="44" fill="url(#skin_' + code + ')"/>' +

      // Subtle hair bangs / framing strands
      (s.hairStyle !== 'kaftanWrap'
        ? '<path d="M82 90 C84 52, 118 46, 126 62 C136 48, 156 56, 158 90 C152 72, 134 62, 120 68 C104 62, 88 72, 82 90 Z" fill="' + s.hair + '"/>'
        : '') +

      // Earrings
      '<circle cx="84" cy="112" r="4.5" fill="' + s.jewelry + '"/>' +
      '<circle cx="156" cy="112" r="4.5" fill="' + s.jewelry + '"/>' +

      // Soft eyebrows
      '<path d="M97 86 Q105 81 113 85" stroke="' + s.hair + '" stroke-width="2.4" stroke-linecap="round" fill="none"/>' +
      '<path d="M127 85 Q135 81 143 86" stroke="' + s.hair + '" stroke-width="2.4" stroke-linecap="round" fill="none"/>' +

      // Expressive eyes + catchlights + blinking eyelids
      '<g class="host-eyes">' +
      '<ellipse cx="105" cy="96" rx="6.2" ry="5.5" fill="#fff"/>' +
      '<circle cx="105" cy="96" r="3.6" fill="' + s.eye + '"/>' +
      '<circle cx="106.5" cy="94.5" r="1.4" fill="#fff"/>' +
      '<rect class="host-eyelid" x="98" y="90" width="14" height="12" rx="4" fill="' + s.skin + '"/>' +

      '<ellipse cx="135" cy="96" rx="6.2" ry="5.5" fill="#fff"/>' +
      '<circle cx="135" cy="96" r="3.6" fill="' + s.eye + '"/>' +
      '<circle cx="136.5" cy="94.5" r="1.4" fill="#fff"/>' +
      '<rect class="host-eyelid" x="128" y="90" width="14" height="12" rx="4" fill="' + s.skin + '"/>' +
      '</g>' +

      // Rosy blush
      '<ellipse cx="96" cy="109" rx="7" ry="4" fill="' + s.blush + '" opacity="0.34"/>' +
      '<ellipse cx="144" cy="109" rx="7" ry="4" fill="' + s.blush + '" opacity="0.34"/>' +

      // Nose highlight
      '<path d="M120 100 Q122 108 119 111" stroke="rgba(120,60,40,0.38)" stroke-width="1.6" stroke-linecap="round" fill="none"/>' +

      // Smiling mouth (default) & talking mouth (active while replying/speaking)
      '<path class="host-mouth-smile" d="M108 121 Q120 132 132 121 Q120 126 108 121 Z" fill="' + s.lip + '"/>' +
      '<ellipse class="host-mouth-talk" cx="120" cy="124" rx="8.5" ry="5.5" fill="' + s.lip + '"/>' +

      // Cultural hair ornament / bindi / star emblem
      ornamentMarkup(s) +
      '</svg>'
    );
  };
})();
