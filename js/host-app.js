/* ==========================================================================
   host-app.js — Mounts Famous Song Player (auto-pauses BG music!) and
   Star Virtual Host (stage entrance, blinking/waving/talking, chat & voice)
   ========================================================================== */
(function () {
  'use strict';
  var NY = window.NY2027;

  var songAudio = null;
  var songPlaying = false;
  var voiceEnabled = false;
  var talkTimer = null;

  function stopSpeech() {
    if (window.speechSynthesis && window.speechSynthesis.cancel) {
      try { window.speechSynthesis.cancel(); } catch (err) {}
    }
  }

  function speakText(text, locale, stageCard, onDone) {
    // Visual talking mouth animation even if speech is muted/unavailable
    stageCard.classList.add('is-talking');
    if (talkTimer) window.clearTimeout(talkTimer);

    if (!voiceEnabled || !window.speechSynthesis) {
      talkTimer = window.setTimeout(function () {
        stageCard.classList.remove('is-talking');
        if (onDone) onDone();
      }, Math.min(3600, Math.max(1200, text.length * 36)));
      return;
    }

    stopSpeech();
    var utter = new SpeechSynthesisUtterance(text);
    utter.lang = locale || 'en-US';
    utter.rate = 0.98;
    utter.pitch = 1.08;
    utter.onend = function () {
      stageCard.classList.remove('is-talking');
      if (onDone) onDone();
    };
    utter.onerror = function () {
      stageCard.classList.remove('is-talking');
    };
    try {
      window.speechSynthesis.speak(utter);
    } catch (err) {
      stageCard.classList.remove('is-talking');
    }
  }

  /** Renders the Famous Festive Song player; pauses BG music while song plays. */
  NY.mountSongPlayer = function (langCode, lang, ctx) {
    var hd = NY.hostData && NY.hostData[langCode];
    if (!hd) return;

    var secKicker = document.getElementById('song-kicker');
    var secTitle = document.getElementById('song-title');
    var secSub = document.getElementById('song-subtitle');
    var container = document.getElementById('song-player');
    if (!container) return;

    if (secKicker) secKicker.textContent = hd.songSection.kicker;
    if (secTitle) secTitle.textContent = hd.songSection.title;
    if (secSub) secSub.textContent = hd.songSection.subtitle;

    NY.clearEl(container);
    var s = hd.song;

    var disc = NY.el('div', { className: 'song-disc', 'aria-hidden': 'true', text: '♪' });
    var discWrap = NY.el('div', { className: 'song-disc-wrap' }, disc);

    var titleRow = NY.el(
      'div',
      { className: 'song-title-row' },
      NY.el('h3', { className: 'song-title', text: s.title }),
      NY.el('span', { className: 'song-badge' + (s.uncertain ? ' uncertain' : ''), text: s.badge })
    );

    var statusNote = NY.el('p', {
      className: 'song-file-note',
      'aria-live': 'polite',
      text: s.file + (s.youtubeId ? ' · YouTube Embed' : '')
    });

    var playBtn = NY.el('button', {
      type: 'button',
      className: 'primary-btn',
      'aria-pressed': 'false',
      text: s.playLabel
    });

    var resumeBgBtn = NY.el('button', {
      type: 'button',
      className: 'ghost-btn',
      hidden: true,
      text: s.resumeBgLabel,
      onClick: function () {
        pauseSong();
        if (NY.audio) NY.audio.start(langCode);
        resumeBgBtn.hidden = true;
      }
    });

    var embedHolder = NY.el('div', { hidden: true });

    function pauseSong() {
      songPlaying = false;
      disc.classList.remove('spinning');
      playBtn.setAttribute('aria-pressed', 'false');
      playBtn.textContent = s.playLabel;
      if (songAudio) {
        try { songAudio.pause(); } catch (err) {}
      }
      NY.clearEl(embedHolder);
      embedHolder.hidden = true;
    }

    function pauseBgMusicIfPlaying() {
      if (NY.audio && NY.audio.isPlaying()) {
        NY.audio.stop();
        resumeBgBtn.hidden = false;
      }
    }

    playBtn.addEventListener('click', function () {
      if (songPlaying) {
        pauseSong();
        return;
      }

      // Always pause background music when the famous song starts
      pauseBgMusicIfPlaying();

      // Option A: Official YouTube embed configured by site owner
      if (s.youtubeId && /^[a-zA-Z0-9_-]{11}$/.test(s.youtubeId)) {
        NY.clearEl(embedHolder);
        var wrap = NY.el('div', { className: 'song-embed-wrap' });
        wrap.appendChild(NY.el('iframe', {
          src: 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(s.youtubeId) + '?autoplay=1&rel=0',
          title: s.title,
          allow: 'autoplay; encrypted-media; picture-in-picture',
          allowfullscreen: true
        }));
        embedHolder.appendChild(wrap);
        embedHolder.hidden = false;
        songPlaying = true;
        disc.classList.add('spinning');
        playBtn.setAttribute('aria-pressed', 'true');
        playBtn.textContent = s.pauseLabel;
        return;
      }

      // Option B: Licensed local MP3 file in assets/songs/<code>.mp3
      if (!songAudio) {
        songAudio = new Audio();
        songAudio.preload = 'none';
      }
      songAudio.src = s.file;
      songAudio.volume = NY.audio ? NY.audio.getVolume() : 0.7;

      var failed = false;
      function onMissing() {
        if (failed) return;
        failed = true;
        pauseSong();
        statusNote.textContent = s.missingMsg;
        if (ctx && ctx.toast) ctx.toast(s.missingMsg);
      }

      songAudio.addEventListener('error', onMissing, { once: true });
      var pr = songAudio.play();
      songPlaying = true;
      disc.classList.add('spinning');
      playBtn.setAttribute('aria-pressed', 'true');
      playBtn.textContent = s.pauseLabel;

      if (pr && typeof pr.then === 'function') {
        pr.catch(onMissing);
      }
    });

    var body = NY.el(
      'div',
      { className: 'song-body' },
      titleRow,
      NY.el('p', { className: 'song-desc', text: s.description }),
      NY.el('div', { className: 'song-controls' }, playBtn, resumeBgBtn),
      statusNote,
      embedHolder
    );

    container.appendChild(discWrap);
    container.appendChild(body);
  };

  /** Renders the Star Virtual Host stage, spotlights, chat & speech synthesis. */
  NY.mountStarHost = function (langCode, name, ctx) {
    var hd = NY.hostData && NY.hostData[langCode];
    if (!hd) return;

    var secKicker = document.getElementById('host-kicker');
    var secTitle = document.getElementById('host-title');
    var secSub = document.getElementById('host-subtitle');
    var stageCard = document.getElementById('host-stage');
    if (!stageCard) return;

    if (secKicker) secKicker.textContent = hd.hostSection.kicker;
    if (secTitle) secTitle.textContent = hd.hostSection.title;
    if (secSub) secSub.textContent = hd.hostSection.subtitle;

    var h = hd.host;
    NY.clearEl(stageCard);

    // Sweeping spotlights background
    var spots = NY.el(
      'div',
      { className: 'stage-spotlights', 'aria-hidden': 'true' },
      NY.el('div', { className: 'spotlight spotlight-left' }),
      NY.el('div', { className: 'spotlight spotlight-right' })
    );

    // Left visual column
    var visualCol = NY.el('div', { className: 'host-visual-col' });
    visualCol.appendChild(
      NY.el('span', { className: 'virtual-host-badge' }, NY.el('span', { className: 'live-dot', 'aria-hidden': 'true' }), h.badge)
    );

    ['sp1', 'sp2', 'sp3', 'sp4'].forEach(function (cls) {
      var sp = NY.el('span', { className: 'host-sparkle ' + cls, 'aria-hidden': 'true' });
      sp.appendChild(NY.parseSvg('<svg viewBox="0 0 24 24" fill="none"><polygon points="12,0 15,9 24,12 15,15 12,24 9,15 0,12 9,9" fill="#ffe89c"/></svg>'));
      visualCol.appendChild(sp);
    });

    var figWrap = NY.el('div', { className: 'host-figure-wrap' });
    if (typeof NY.createHostSvg === 'function') {
      figWrap.appendChild(NY.createHostSvg(langCode, h.name + ' — ' + h.badge));
    }
    visualCol.appendChild(figWrap);

    visualCol.appendChild(
      NY.el(
        'div',
        { className: 'host-nameplate' },
        NY.el('span', { className: 'host-name-display', text: h.name }),
        NY.el('span', { className: 'host-role-display', text: h.role })
      )
    );

    // Right chat & voice column
    var chatCol = NY.el('div', { className: 'host-chat-col' });
    var messages = NY.el('div', { className: 'host-messages', 'aria-live': 'polite' });

    function addBubble(who, text) {
      var b = NY.el('div', { className: 'chat-bubble ' + who, text: text });
      messages.appendChild(b);
      messages.scrollTop = messages.scrollHeight;
      if (who === 'host') {
        speakText(text, h.locale, stageCard);
      }
    }

    var voiceBtn = NY.el('button', {
      type: 'button',
      className: 'secondary-btn host-voice-btn',
      'aria-pressed': voiceEnabled ? 'true' : 'false',
      text: voiceEnabled ? h.voiceOn : h.voiceOff,
      onClick: function () {
        voiceEnabled = !voiceEnabled;
        voiceBtn.setAttribute('aria-pressed', voiceEnabled ? 'true' : 'false');
        voiceBtn.textContent = voiceEnabled ? h.voiceOn : h.voiceOff;
        if (!voiceEnabled) stopSpeech();
      }
    });

    function triggerStageEntrance() {
      figWrap.classList.remove('re-enter');
      void figWrap.offsetWidth;
      figWrap.classList.add('re-enter');
      var rect = visualCol.getBoundingClientRect();
      NY.burst({
        x: rect.left + rect.width * 0.5,
        y: Math.max(120, Math.min(window.innerHeight - 120, rect.top + rect.height * 0.35)),
        count: 42,
        colors: ['#ffd76a', '#ffffff', '#ff9db8', '#8ad6ff'],
        shape: 'confetti',
        speed: 7.4
      });
    }

    var replayBtn = NY.el('button', {
      type: 'button',
      className: 'ghost-btn host-voice-btn',
      text: h.replayBtn,
      onClick: function () {
        triggerStageEntrance();
        var greet = name ? NY.formatName(h.greetingPersonal, name) : h.greetingGeneral;
        addBubble('host', greet);
      }
    });

    var topRow = NY.el(
      'div',
      { className: 'host-chat-top' },
      NY.el('p', { className: 'host-persona-note', text: h.persona }),
      NY.el('div', { className: 'host-voice-controls' }, voiceBtn, replayBtn)
    );

    // Quick-prompt chips
    var chipRow = NY.el('div', { className: 'host-chips' });
    h.chips.forEach(function (chip) {
      chipRow.appendChild(NY.el('button', {
        type: 'button',
        className: 'host-chip-btn',
        text: chip.label,
        onClick: function () {
          addBubble('user', chip.label);
          window.setTimeout(function () { addBubble('host', chip.reply); }, 240);
        }
      }));
    });

    // Free-text chat input (ready-made keyword matching, 100% client-side)
    var chatInput = NY.el('input', {
      type: 'text',
      className: 'text-input',
      maxlength: '160',
      placeholder: h.placeholder,
      'aria-label': h.placeholder
    });

    function answerUser(rawText) {
      var clean = NY.sanitizeName(rawText);
      if (!clean) return;
      addBubble('user', clean);
      var low = clean.toLowerCase();
      var found = h.fallbackReply;
      for (var i = 0; i < h.chips.length; i++) {
        var keys = h.chips[i].keys || [];
        for (var k = 0; k < keys.length; k++) {
          if (low.indexOf(keys[k].toLowerCase()) !== -1) {
            found = h.chips[i].reply;
            break;
          }
        }
        if (found !== h.fallbackReply) break;
      }
      window.setTimeout(function () { addBubble('host', found); }, 280);
    }

    var chatForm = NY.el(
      'form',
      {
        className: 'host-input-row',
        autocomplete: 'off',
        onSubmit: function (ev) {
          ev.preventDefault();
          answerUser(chatInput.value);
          chatInput.value = '';
        }
      },
      chatInput,
      NY.el('button', { type: 'submit', className: 'primary-btn', text: h.sendBtn })
    );

    chatCol.appendChild(topRow);
    chatCol.appendChild(messages);
    chatCol.appendChild(chipRow);
    chatCol.appendChild(chatForm);
    chatCol.appendChild(NY.el('p', { className: 'host-disclaimer', text: h.disclaimer }));

    stageCard.appendChild(spots);
    stageCard.appendChild(visualCol);
    stageCard.appendChild(chatCol);

    // Initial welcome greeting (personalized when name exists)
    var welcome = name ? NY.formatName(h.greetingPersonal, name) : h.greetingGeneral;
    var firstBubble = NY.el('div', { className: 'chat-bubble host', text: welcome });
    messages.appendChild(firstBubble);

    // Ensure corner ornaments stay applied nicely
    if (typeof NY.applyCulturalArt === 'function') {
      NY.applyCulturalArt(langCode);
    }
  };
})();
