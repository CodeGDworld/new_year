/* ==========================================================================
   audio.js — Looping cultural music player (MP3 + Web Audio synth fallback)
   - Plays ONLY after user interaction (off by default).
   - Tries assets/audio/<language-code>.mp3 first.
   - If missing or unplayable, falls back to an instrument-inspired melody.
   - Live play/pause and volume control across both modes.
   ========================================================================== */
(function () {
  'use strict';

  var NY = window.NY2027;
  var ctx = null;
  var masterGain = null;
  var synthTimer = null;
  var stepIndex = 0;

  var audioEl = null;
  var currentLang = 'en';
  var mode = 'stopped'; // 'stopped' | 'file' | 'synth'
  var volume = 0.55;
  var onStateChange = null;
  var fileFailedFor = {};

  // Instrument-inspired Web Audio fallback profiles for all 10 cultures
  var PROFILES = {
    // Sitar (bright plucked wave) + tabla pulse
    hi: { scale: [261.63, 277.18, 329.63, 369.99, 392.0, 440.0, 493.88, 523.25], pattern: [0, 2, 4, 2, 5, 4, 3, 2, 0, 4, 7, 5, 4, 2, 1, 0], wave: 'sawtooth', tempo: 620, dur: 1.05, filter: 1650, perc: 'tabla' },
    // Orchestral / jazz celebration shimmer
    en: { scale: [261.63, 293.66, 329.63, 392.0, 440.0, 493.88, 523.25, 659.25], pattern: [0, 2, 4, 5, 6, 4, 3, 2, 1, 3, 5, 6, 7, 6, 4, 2], wave: 'triangle', tempo: 560, dur: 0.9, filter: 2200, perc: 'jazz' },
    // Koto (crisp pluck) + shakuhachi (airy drone note)
    ja: { scale: [293.66, 329.63, 392.0, 440.0, 523.25, 587.33], pattern: [0, 2, 3, 5, 3, 2, 1, 0, 3, 4, 5, 3, 2, 0], wave: 'triangle', tempo: 820, dur: 1.45, filter: 1850, perc: 'flute' },
    // Gayageum (warm resonant silk pluck)
    ko: { scale: [261.63, 293.66, 349.23, 392.0, 440.0, 523.25], pattern: [0, 2, 3, 4, 3, 2, 0, 1, 3, 5, 4, 3, 2, 0], wave: 'sine', tempo: 780, dur: 1.55, filter: 1400, perc: 'none' },
    // Guzheng + erhu warmth + festive drum pulse
    zh: { scale: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33], pattern: [0, 1, 2, 4, 5, 4, 2, 1, 2, 4, 6, 5, 4, 2, 0, 2], wave: 'sawtooth', tempo: 540, dur: 0.85, filter: 1500, perc: 'drum' },
    // Flamenco-style Spanish guitar (Phrygian flavor)
    es: { scale: [246.94, 261.63, 311.13, 329.63, 369.99, 392.0, 440.0, 493.88], pattern: [0, 1, 2, 3, 2, 1, 0, 3, 5, 4, 3, 2, 1, 2, 1, 0], wave: 'sawtooth', tempo: 430, dur: 0.58, filter: 1750, perc: 'claps' },
    // Parisian accordion (soft warm waltz 3/4 feel)
    fr: { scale: [220.0, 261.63, 293.66, 329.63, 392.0, 440.0, 523.25], pattern: [0, 2, 4, 5, 4, 2, 1, 3, 5, 6, 4, 3], wave: 'triangle', tempo: 580, dur: 1.05, filter: 1350, perc: 'waltz' },
    // Lively brass band (bright march bounce)
    de: { scale: [261.63, 329.63, 392.0, 440.0, 493.88, 523.25, 587.33], pattern: [0, 2, 4, 2, 5, 4, 2, 0, 1, 3, 5, 3, 6, 5, 4, 2], wave: 'sawtooth', tempo: 460, dur: 0.52, filter: 1150, perc: 'oompah' },
    // Balalaika (quick sparkling folk pluck)
    ru: { scale: [220.0, 246.94, 261.63, 329.63, 392.0, 440.0, 493.88], pattern: [0, 3, 2, 3, 5, 3, 4, 2, 0, 2, 3, 5, 6, 5, 3, 1], wave: 'triangle', tempo: 390, dur: 0.44, filter: 2100, perc: 'none' },
    // Oud & darbuka (Hijaz-inspired melody + gentle percussion)
    ar: { scale: [293.66, 311.13, 369.99, 392.0, 440.0, 466.16, 554.37, 587.33], pattern: [0, 1, 2, 3, 4, 3, 2, 1, 2, 3, 4, 5, 4, 3, 2, 0], wave: 'triangle', tempo: 610, dur: 0.98, filter: 1450, perc: 'darbuka' }
  };

  function emitState() {
    if (typeof onStateChange === 'function') {
      onStateChange({ playing: mode !== 'stopped', mode: mode, volume: volume });
    }
  }

  function ensureContext() {
    if (!ctx) {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = volume * 0.28;
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  function playFilteredNote(freq, dur, wave, cutoff, volMul) {
    var c = ensureContext();
    if (!c || !masterGain) return;
    var now = c.currentTime;
    var osc = c.createOscillator();
    var flt = c.createBiquadFilter();
    var g = c.createGain();

    osc.type = wave || 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(cutoff || 1600, now);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(volMul || 0.3, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(flt);
    flt.connect(g);
    g.connect(masterGain);

    osc.start(now);
    osc.stop(now + dur + 0.06);
  }

  function playPerc(kind, step) {
    var c = ensureContext();
    if (!c || !masterGain || kind === 'none') return;
    var now = c.currentTime;

    if (kind === 'tabla' || kind === 'darbuka' || kind === 'drum' || kind === 'oompah') {
      var lowBeat = step % 4 === 0;
      var midBeat = step % 4 === 2;
      if (!lowBeat && !midBeat) return;
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = 'sine';
      var startF = lowBeat ? (kind === 'oompah' ? 98 : 138) : 230;
      var endF = lowBeat ? 52 : 110;
      o.frequency.setValueAtTime(startF, now);
      o.frequency.exponentialRampToValueAtTime(endF, now + 0.14);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(lowBeat ? 0.36 : 0.2, now + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);
      o.connect(g);
      g.connect(masterGain);
      o.start(now);
      o.stop(now + 0.22);
    } else if (kind === 'flute' && step % 4 === 0) {
      playFilteredNote(293.66 * 1.5, 2.6, 'sine', 950, 0.11);
    } else if ((kind === 'waltz' || kind === 'jazz') && step % 3 === 0) {
      playFilteredNote(130.81, 0.9, 'sine', 600, 0.18);
    } else if (kind === 'claps' && step % 4 === 2) {
      playFilteredNote(980, 0.08, 'triangle', 1900, 0.1);
    }
  }

  function startSynth(langCode) {
    stopFile();
    stopSynth();
    var c = ensureContext();
    if (!c) {
      mode = 'stopped';
      emitState();
      return false;
    }

    var p = PROFILES[langCode] || PROFILES.en;
    stepIndex = 0;
    mode = 'synth';
    emitState();

    function tick() {
      if (mode !== 'synth') return;
      var idx = p.pattern[stepIndex % p.pattern.length] % p.scale.length;
      var freq = p.scale[idx];
      playFilteredNote(freq, p.dur, p.wave, p.filter, 0.26);
      if (stepIndex % 2 === 0) {
        playFilteredNote(freq * 0.5, p.dur * 1.35, 'sine', 780, 0.12);
      }
      playPerc(p.perc, stepIndex);
      stepIndex++;
    }

    tick();
    synthTimer = window.setInterval(tick, p.tempo);
    return true;
  }

  function stopSynth() {
    if (synthTimer) {
      window.clearInterval(synthTimer);
      synthTimer = null;
    }
  }

  function stopFile() {
    if (audioEl) {
      try {
        audioEl.pause();
      } catch (err) {}
    }
  }

  function tryFilePlayback(langCode) {
    var src = 'assets/audio/' + encodeURIComponent(langCode) + '.mp3';
    if (fileFailedFor[langCode]) {
      startSynth(langCode);
      return;
    }

    if (!audioEl) {
      audioEl = new Audio();
      audioEl.preload = 'none';
      audioEl.loop = true;
    }
    audioEl.volume = volume;

    var fellBack = false;
    function fallbackToSynth() {
      if (fellBack || mode === 'stopped') return;
      fellBack = true;
      fileFailedFor[langCode] = true;
      audioEl.removeEventListener('error', fallbackToSynth);
      startSynth(langCode);
    }

    audioEl.src = src;
    audioEl.addEventListener('error', fallbackToSynth, { once: true });

    mode = 'file';
    var playPromise = audioEl.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(function () {
        if (!fellBack && mode === 'file') {
          emitState();
        }
      }).catch(function () {
        fallbackToSynth();
      });
    } else {
      emitState();
    }
  }

  NY.audio = {
    onChange: function (cb) {
      onStateChange = cb;
      emitState();
    },

    start: function (langCode) {
      currentLang = langCode || 'en';
      stopSynth();
      stopFile();
      tryFilePlayback(currentLang);
      return true;
    },

    stop: function () {
      mode = 'stopped';
      stopSynth();
      stopFile();
      emitState();
    },

    toggle: function (langCode) {
      if (mode !== 'stopped') {
        this.stop();
        return false;
      }
      this.start(langCode || currentLang);
      return true;
    },

    setVolume: function (val) {
      var clamped = Math.max(0, Math.min(1, Number(val)));
      if (isNaN(clamped)) return;
      volume = clamped;
      if (audioEl) audioEl.volume = volume;
      if (masterGain && ctx) {
        masterGain.gain.setTargetAtTime(volume * 0.28, ctx.currentTime, 0.04);
      }
      emitState();
    },

    getVolume: function () {
      return volume;
    },

    getMode: function () {
      return mode;
    },

    isPlaying: function () {
      return mode !== 'stopped';
    },

    chime: function (kind) {
      var c = ensureContext();
      if (!c || !masterGain) return;
      var now = c.currentTime;

      if (kind === 'bell') {
        [196, 392, 588, 980].forEach(function (f, i) {
          var o = c.createOscillator();
          var g = c.createGain();
          o.type = 'sine';
          o.frequency.setValueAtTime(f, now);
          g.gain.setValueAtTime(0.0001, now);
          g.gain.exponentialRampToValueAtTime(0.28 / (i + 1), now + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 3.2 / (i * 0.4 + 1));
          o.connect(g);
          g.connect(masterGain);
          o.start(now);
          o.stop(now + 3.4);
        });
      } else if (kind === 'pop') {
        var o = c.createOscillator();
        var g = c.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(220, now);
        o.frequency.exponentialRampToValueAtTime(760, now + 0.09);
        g.gain.setValueAtTime(0.001, now);
        g.gain.exponentialRampToValueAtTime(0.45, now + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
        o.connect(g);
        g.connect(masterGain);
        o.start(now);
        o.stop(now + 0.25);
      } else if (kind === 'spark') {
        playFilteredNote(659.25, 0.5, 'sine', 2400, 0.2);
        window.setTimeout(function () { playFilteredNote(880, 0.6, 'sine', 2400, 0.14); }, 80);
      } else {
        playFilteredNote(523.25, 0.55, 'sine', 2000, 0.22);
      }
    }
  };
})();
