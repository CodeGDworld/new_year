/* ==========================================================================
   greeting-app.js — Dynamic greeting controller driven by data objects
   Includes: URL routing, English fallback, RTL, dynamic fonts, cultural
   patterns/borders/dividers, MP3+synth music with volume, 5-photo gallery
   with SVG fallback & full-screen lightbox, credits, popup & PNG export.
   ========================================================================== */
(function () {
  'use strict';

  var NY = window.NY2027;

  // Read URL parameters safely
  var params = new URLSearchParams(window.location.search);
  var rawLang = (params.get('lang') || '').trim().toLowerCase();
  var langCode = NY.languages[rawLang] ? rawLang : 'en';
  var lang = NY.languages[langCode];
  var scene = NY.scenes[langCode] || NY.scenes.en;
  var media = (NY.media && NY.media[langCode]) || (NY.media && NY.media.en);

  var urlName = NY.sanitizeName(params.get('name') || '');
  var currentName = urlName;
  var cleanupParallax = null;
  var cleanupAmbient = null;
  var toastTimer = null;

  // Lightbox state
  var lightboxIndex = 0;
  var lightboxTriggerEl = null;
  var galleryResolved = []; // keeps track of loaded img vs SVG fallback

  // Apply document language, direction & theme class immediately
  document.documentElement.setAttribute('lang', lang.code);
  document.documentElement.setAttribute('dir', lang.dir || 'ltr');
  document.body.setAttribute('data-lang', lang.code);
  if (lang.layoutClass) document.body.classList.add(lang.layoutClass);
  document.title = lang.greeting + ' · ' + lang.yearLabel;

  // Load Google Fonts dynamically for this language
  var fontLink = document.getElementById('dynamic-fonts');
  if (fontLink && lang.googleFontsUrl) {
    fontLink.setAttribute('href', lang.googleFontsUrl);
  }

  // Grab DOM references
  var els = {
    btnBack: document.getElementById('btn-back'),
    labelBack: document.getElementById('label-back'),
    btnMusic: document.getElementById('btn-music'),
    labelMusic: document.getElementById('label-music'),
    volumeSlider: document.getElementById('volume-slider'),
    labelVolume: document.getElementById('label-volume'),
    musicStatusPill: document.getElementById('music-status-pill'),
    btnChangeName: document.getElementById('btn-change-name'),
    labelChangeName: document.getElementById('label-change-name'),
    heroScenery: document.getElementById('hero-scenery'),
    heroYearLabel: document.getElementById('hero-year-label'),
    heroGreeting: document.getElementById('hero-greeting'),
    heroPersonalNote: document.getElementById('hero-personal-note'),
    heroWish: document.getElementById('hero-wish'),
    btnScrollFeature: document.getElementById('btn-scroll-feature'),
    labelScrollFeature: document.getElementById('label-scroll-feature'),
    btnHeroDownload: document.getElementById('btn-hero-download'),
    labelHeroDownload: document.getElementById('label-hero-download'),
    featureKicker: document.getElementById('feature-kicker'),
    featureTitle: document.getElementById('feature-title'),
    featureSubtitle: document.getElementById('feature-subtitle'),
    featureStage: document.getElementById('feature-stage'),
    galleryKicker: document.getElementById('gallery-kicker'),
    galleryTitle: document.getElementById('gallery-title'),
    gallerySubtitle: document.getElementById('gallery-subtitle'),
    galleryGrid: document.getElementById('gallery-grid'),
    cultureEmblem: document.getElementById('culture-emblem'),
    cultureKicker: document.getElementById('culture-kicker'),
    cultureTitle: document.getElementById('culture-title'),
    cultureBody: document.getElementById('culture-body'),
    cultureDateNote: document.getElementById('culture-date-note'),
    shareKicker: document.getElementById('share-kicker'),
    shareTitle: document.getElementById('share-title'),
    shareSubtitle: document.getElementById('share-subtitle'),
    shareForm: document.getElementById('share-form'),
    labelRecipient: document.getElementById('label-recipient'),
    recipientInput: document.getElementById('recipient-input'),
    labelApplyName: document.getElementById('label-apply-name'),
    btnCopyLink: document.getElementById('btn-copy-link'),
    labelCopyLink: document.getElementById('label-copy-link'),
    btnDownloadCard: document.getElementById('btn-download-card'),
    labelDownloadCard: document.getElementById('label-download-card'),
    btnShareChange: document.getElementById('btn-share-change'),
    labelShareChange: document.getElementById('label-share-change'),
    shareLinkPreview: document.getElementById('share-link-preview'),
    creditsKicker: document.getElementById('credits-kicker'),
    creditsTitle: document.getElementById('credits-title'),
    creditsSubtitle: document.getElementById('credits-subtitle'),
    creditsList: document.getElementById('credits-list'),
    footerNote: document.getElementById('footer-note'),
    lightbox: document.getElementById('lightbox'),
    lightboxBackdrop: document.getElementById('lightbox-backdrop'),
    lightboxClose: document.getElementById('lightbox-close'),
    lightboxPrev: document.getElementById('lightbox-prev'),
    lightboxNext: document.getElementById('lightbox-next'),
    lightboxMedia: document.getElementById('lightbox-media'),
    lightboxCaption: document.getElementById('lightbox-caption'),
    lightboxCounter: document.getElementById('lightbox-counter'),
    modal: document.getElementById('name-modal'),
    modalBackdrop: document.getElementById('modal-backdrop'),
    modalOrnament: document.getElementById('modal-ornament'),
    modalTitle: document.getElementById('modal-title'),
    modalSubtitle: document.getElementById('modal-subtitle'),
    modalForm: document.getElementById('modal-form'),
    modalInputLabel: document.getElementById('modal-input-label'),
    modalNameInput: document.getElementById('modal-name-input'),
    modalSubmit: document.getElementById('modal-submit'),
    modalSkip: document.getElementById('modal-skip'),
    toast: document.getElementById('toast'),
    ambientCanvas: document.getElementById('ambient-canvas'),
    transitionCurtain: document.getElementById('transition-curtain')
  };

  function showToast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.hidden = false;
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      els.toast.hidden = true;
    }, 3200);
  }

  function buildShareUrl(name) {
    var base = window.location.href.split('?')[0].split('#')[0];
    var sp = new URLSearchParams();
    sp.set('lang', lang.code);
    if (name) sp.set('name', name);
    return base + '?' + sp.toString();
  }

  function updateSharePreview() {
    els.shareLinkPreview.textContent = buildShareUrl(currentName);
    els.recipientInput.value = currentName;
  }

  function updateMusicUi(state) {
    var playing = state && state.playing;
    els.btnMusic.setAttribute('aria-pressed', playing ? 'true' : 'false');
    els.labelMusic.textContent = playing ? lang.ui.musicOn : lang.ui.musicOff;

    if (els.musicStatusPill && media && media.audio) {
      if (playing && state.mode === 'file') {
        els.musicStatusPill.textContent = media.audio.fileLabel;
        els.musicStatusPill.hidden = false;
      } else if (playing && state.mode === 'synth') {
        els.musicStatusPill.textContent = media.audio.synthLabel;
        els.musicStatusPill.hidden = false;
      } else {
        els.musicStatusPill.hidden = true;
      }
    }
  }

  function triggerCultureCelebration() {
    var burstCfg = lang.burst || { colors: ['#ffd76a', '#ff9d1c', '#ffffff'], shape: 'confetti' };
    NY.burst({
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.34,
      count: 68,
      colors: burstCfg.colors,
      shape: burstCfg.shape,
      speed: burstCfg.speed || 8
    });
    if (NY.audio && NY.audio.isPlaying()) {
      NY.audio.chime('spark');
    }
  }

  function renderGreetingText(animate) {
    if (currentName) {
      els.heroGreeting.textContent = NY.formatName(lang.personalGreeting, currentName);
      els.heroPersonalNote.textContent = NY.formatName(lang.personalSubtitle, currentName);
      els.heroPersonalNote.hidden = false;
    } else {
      els.heroGreeting.textContent = lang.greeting;
      els.heroPersonalNote.textContent = '';
      els.heroPersonalNote.hidden = true;
    }

    if (animate) {
      els.heroGreeting.classList.remove('greeting-pop');
      void els.heroGreeting.offsetWidth;
      els.heroGreeting.classList.add('greeting-pop');
    }
  }

  function renderFeature() {
    NY.clearEl(els.featureStage);
    if (scene && typeof scene.mountFeature === 'function') {
      scene.mountFeature(els.featureStage, lang, currentName, {
        toast: showToast,
        celebrate: triggerCultureCelebration,
        getName: function () { return currentName; }
      });
    }
  }

  /* Photo Gallery + Themed SVG Fallback + Full-screen Lightbox */
  function openLightbox(idx, triggerEl) {
    if (!media || !media.gallery || !media.gallery.photos.length) return;
    lightboxIndex = (idx + media.gallery.photos.length) % media.gallery.photos.length;
    lightboxTriggerEl = triggerEl || null;
    renderLightboxSlide();
    els.lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    window.setTimeout(function () { els.lightboxClose.focus(); }, 40);
  }

  function closeLightbox() {
    if (els.lightbox.hidden) return;
    els.lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lightboxTriggerEl && typeof lightboxTriggerEl.focus === 'function') {
      lightboxTriggerEl.focus();
    }
  }

  function renderLightboxSlide() {
    var photos = media.gallery.photos;
    var photo = photos[lightboxIndex];
    if (!photo) return;
    NY.clearEl(els.lightboxMedia);

    if (galleryResolved[lightboxIndex] === 'img') {
      els.lightboxMedia.appendChild(NY.el('img', {
        src: photo.file,
        alt: photo.alt
      }));
    } else {
      els.lightboxMedia.appendChild(NY.createPhotoFallback(lang.code, photo));
    }
    els.lightboxCaption.textContent = photo.caption;
    els.lightboxCounter.textContent = (lightboxIndex + 1) + ' / ' + photos.length;
  }

  function renderGallery() {
    if (!media || !media.gallery || !els.galleryGrid) return;
    els.galleryKicker.textContent = media.gallery.kicker;
    els.galleryTitle.textContent = media.gallery.title;
    els.gallerySubtitle.textContent = media.gallery.subtitle;
    els.lightboxClose.setAttribute('aria-label', media.gallery.closeLabel);
    els.lightboxPrev.setAttribute('aria-label', media.gallery.prevLabel);
    els.lightboxNext.setAttribute('aria-label', media.gallery.nextLabel);

    NY.clearEl(els.galleryGrid);
    galleryResolved = [];

    media.gallery.photos.forEach(function (photo, idx) {
      galleryResolved[idx] = 'svg';
      var thumb = NY.el('div', { className: 'gallery-thumb' });
      var fallbackNode = NY.createPhotoFallback(lang.code, photo);
      var badge = NY.el('span', { className: 'gallery-badge', text: media.gallery.illustrationTag });
      thumb.appendChild(fallbackNode);
      thumb.appendChild(badge);

      // Attempt to load local photo from assets/images/<code>/; swap cleanly on load
      var img = new Image();
      img.alt = photo.alt;
      img.loading = 'lazy';
      img.addEventListener('load', function () {
        galleryResolved[idx] = 'img';
        NY.clearEl(thumb);
        thumb.appendChild(img);
      });
      img.addEventListener('error', function () {
        // Keep bespoke SVG illustration — zero broken image icons
        galleryResolved[idx] = 'svg';
      });
      img.src = photo.file;

      var card = NY.el(
        'button',
        {
          type: 'button',
          className: 'gallery-card',
          'aria-label': photo.caption,
          onClick: function () { openLightbox(idx, card); }
        },
        thumb,
        NY.el('p', { className: 'gallery-caption', text: photo.caption })
      );
      els.galleryGrid.appendChild(card);
    });
  }

  /* Credits section listing every track and photo slot */
  function renderCredits() {
    if (!media || !media.credits || !els.creditsList) return;
    els.creditsKicker.textContent = media.credits.kicker;
    els.creditsTitle.textContent = media.credits.title;
    els.creditsSubtitle.textContent = media.credits.subtitle;

    NY.clearEl(els.creditsList);

    // Audio track credit card
    els.creditsList.appendChild(
      NY.el(
        'div',
        { className: 'credit-row' },
        NY.el('span', { className: 'credit-kind', text: media.credits.audioKind }),
        NY.el('span', { className: 'credit-title', text: media.audio.title }),
        NY.el('span', { className: 'credit-file', text: media.audio.file }),
        NY.el('span', { className: 'credit-meta', text: media.audio.artistCredit })
      )
    );

    // Every photo slot credit card
    media.gallery.photos.forEach(function (photo) {
      els.creditsList.appendChild(
        NY.el(
          'div',
          { className: 'credit-row' },
          NY.el('span', { className: 'credit-kind', text: media.credits.photoKind }),
          NY.el('span', { className: 'credit-title', text: photo.caption }),
          NY.el('span', { className: 'credit-file', text: photo.file }),
          NY.el('span', { className: 'credit-meta', text: photo.credit })
        )
      );
    });
  }

  function applyName(raw, options) {
    var opts = options || {};
    currentName = NY.sanitizeName(raw);
    renderGreetingText(true);
    updateSharePreview();
    renderFeature();
    if (typeof NY.mountStarHost === 'function') {
      NY.mountStarHost(lang.code, currentName, { toast: showToast, celebrate: triggerCultureCelebration });
    }

    var newUrl = buildShareUrl(currentName);
    if (window.history && window.history.replaceState) {
      try {
        window.history.replaceState(null, '', newUrl);
      } catch (err) {}
    }

    if (opts.celebrate) triggerCultureCelebration();
    if (opts.toast) {
      showToast(currentName
        ? NY.formatName(lang.ui.nameUpdatedToast, currentName)
        : lang.ui.nameClearedToast);
    }
  }

  function openModal() {
    els.modalNameInput.value = currentName;
    els.modal.hidden = false;
    document.body.style.overflow = 'hidden';
    window.setTimeout(function () { els.modalNameInput.focus(); }, 60);
  }

  function closeModal() {
    els.modal.hidden = true;
    document.body.style.overflow = '';
  }

  function populateStaticUi() {
    els.labelBack.textContent = lang.ui.back;
    els.labelChangeName.textContent = lang.ui.changeName;
    els.heroYearLabel.textContent = lang.yearLabel;
    els.heroWish.textContent = lang.wish;
    els.labelScrollFeature.textContent = lang.ui.exploreFeature;
    els.labelHeroDownload.textContent = lang.ui.downloadCard;

    if (media && media.volumeLabel) {
      els.labelVolume.textContent = media.volumeLabel;
      els.volumeSlider.setAttribute('aria-label', media.volumeLabel);
    }

    els.featureKicker.textContent = lang.feature.kicker;
    els.featureTitle.textContent = lang.feature.title;
    els.featureSubtitle.textContent = lang.feature.subtitle;

    els.cultureKicker.textContent = lang.culture.kicker;
    els.cultureTitle.textContent = lang.culture.title;
    els.cultureBody.textContent = lang.culture.body;
    if (lang.culture.dateNote) {
      els.cultureDateNote.textContent = lang.culture.dateNote;
      els.cultureDateNote.hidden = false;
    } else {
      els.cultureDateNote.hidden = true;
    }

    els.shareKicker.textContent = lang.share.kicker;
    els.shareTitle.textContent = lang.share.title;
    els.shareSubtitle.textContent = lang.share.subtitle;
    els.labelRecipient.textContent = lang.share.inputLabel;
    els.recipientInput.setAttribute('placeholder', lang.share.placeholder);
    els.labelApplyName.textContent = lang.share.applyBtn;
    els.labelCopyLink.textContent = lang.ui.copyLink;
    els.labelDownloadCard.textContent = lang.ui.downloadCard;
    els.labelShareChange.textContent = lang.ui.changeName;
    els.footerNote.textContent = lang.ui.footerNote;

    els.modalTitle.textContent = lang.modal.title;
    els.modalSubtitle.textContent = lang.modal.subtitle;
    els.modalInputLabel.textContent = lang.share.inputLabel;
    els.modalNameInput.setAttribute('placeholder', lang.modal.placeholder);
    els.modalSubmit.textContent = lang.modal.submit;
    els.modalSkip.textContent = lang.modal.skip;
  }

  function mountVisuals() {
    if (cleanupParallax) cleanupParallax();
    if (cleanupAmbient) cleanupAmbient();

    NY.clearEl(els.heroScenery);
    NY.clearEl(els.cultureEmblem);
    NY.clearEl(els.modalOrnament);

    if (typeof NY.applyCulturalArt === 'function') {
      NY.applyCulturalArt(lang.code);
    }

    if (scene && typeof scene.heroSvg === 'function') {
      els.heroScenery.appendChild(scene.heroSvg());
      cleanupParallax = NY.setupParallax(els.heroScenery);
    }
    if (scene && typeof scene.emblemSvg === 'function') {
      els.cultureEmblem.appendChild(scene.emblemSvg());
      els.modalOrnament.appendChild(scene.emblemSvg());
    }

    cleanupAmbient = NY.startAmbient(
      els.ambientCanvas,
      lang.ambientMode || 'stars',
      lang.ambientColors || ['#ffd76a', '#ff9d1c', '#ffffff']
    );
  }

  function copyShareLink() {
    var url = buildShareUrl(currentName);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        showToast(lang.ui.copiedToast);
      }).catch(function () {
        fallbackCopy(url);
      });
    } else {
      fallbackCopy(url);
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(lang.ui.copiedToast);
    } catch (e) {
      showToast(lang.ui.copyFallbackToast);
    }
    ta.remove();
  }

  function handleDownloadCard() {
    NY.exportGreetingCard(lang, currentName);
    showToast(lang.ui.downloadedToast);
  }

  // Subscribe to audio player state changes (file vs synth vs stopped)
  if (NY.audio && typeof NY.audio.onChange === 'function') {
    NY.audio.onChange(updateMusicUi);
  } else {
    updateMusicUi({ playing: false, mode: 'stopped' });
  }

  // Bind UI events
  els.btnBack.addEventListener('click', function (ev) {
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button !== 0) return;
    if (NY.prefersReducedMotion() || !els.transitionCurtain) return;
    ev.preventDefault();
    els.transitionCurtain.classList.add('active');
    window.setTimeout(function () { window.location.href = 'index.html'; }, 300);
  });

  els.btnMusic.addEventListener('click', function () {
    var playing = NY.audio.toggle(lang.code);
    showToast(playing ? lang.ui.musicStartedToast : lang.ui.musicStoppedToast);
  });

  els.volumeSlider.addEventListener('input', function () {
    NY.audio.setVolume(Number(els.volumeSlider.value) / 100);
  });

  els.btnChangeName.addEventListener('click', openModal);
  els.btnShareChange.addEventListener('click', openModal);

  els.btnScrollFeature.addEventListener('click', function () {
    var target = document.getElementById('feature-section');
    if (target) {
      target.scrollIntoView({ behavior: NY.prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  });

  els.btnHeroDownload.addEventListener('click', handleDownloadCard);
  els.btnDownloadCard.addEventListener('click', handleDownloadCard);
  els.btnCopyLink.addEventListener('click', copyShareLink);

  els.shareForm.addEventListener('submit', function (ev) {
    ev.preventDefault();
    applyName(els.recipientInput.value, { celebrate: true, toast: true });
  });

  els.modalForm.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var entered = NY.sanitizeName(els.modalNameInput.value);
    closeModal();
    applyName(entered, { celebrate: true, toast: Boolean(entered) });
  });

  els.modalSkip.addEventListener('click', function () {
    closeModal();
    applyName('', { celebrate: false, toast: false });
  });

  els.modalBackdrop.addEventListener('click', closeModal);

  // Lightbox controls
  els.lightboxClose.addEventListener('click', closeLightbox);
  els.lightboxBackdrop.addEventListener('click', closeLightbox);
  els.lightboxPrev.addEventListener('click', function () {
    var total = media.gallery.photos.length;
    lightboxIndex = (lightboxIndex - 1 + total) % total;
    renderLightboxSlide();
  });
  els.lightboxNext.addEventListener('click', function () {
    var total = media.gallery.photos.length;
    lightboxIndex = (lightboxIndex + 1) % total;
    renderLightboxSlide();
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      if (!els.lightbox.hidden) closeLightbox();
      else if (!els.modal.hidden) closeModal();
      return;
    }
    if (!els.lightbox.hidden) {
      var isRtl = lang.dir === 'rtl';
      var total = media.gallery.photos.length;
      if (ev.key === 'ArrowRight') {
        lightboxIndex = (lightboxIndex + (isRtl ? -1 : 1) + total) % total;
        renderLightboxSlide();
      } else if (ev.key === 'ArrowLeft') {
        lightboxIndex = (lightboxIndex + (isRtl ? 1 : -1) + total) % total;
        renderLightboxSlide();
      }
    }
  });

  // Boot sequence
  populateStaticUi();
  mountVisuals();
  renderGreetingText(true);
  updateSharePreview();
  renderFeature();
  if (typeof NY.mountStarHost === 'function') {
    NY.mountStarHost(lang.code, currentName, { toast: showToast, celebrate: triggerCultureCelebration });
  }
  if (typeof NY.mountSongPlayer === 'function') {
    NY.mountSongPlayer(lang.code, lang, { toast: showToast });
  }
  renderGallery();
  renderCredits();

  if (urlName) {
    window.setTimeout(triggerCultureCelebration, 420);
  } else {
    window.setTimeout(openModal, 220);
  }
})();
