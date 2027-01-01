/* ==========================================================================
   data/batch2.js — Complete localized data for English (en), Korean (ko),
   Spanish (es), and French (fr)
   ========================================================================== */
(function () {
  'use strict';
  var NY = window.NY2027;

  /* ------------------------------------------------------------------------
     4. ENGLISH (en)
     ------------------------------------------------------------------------ */
  NY.languages.en = {
    code: 'en',
    dir: 'ltr',
    englishName: 'English',
    nativeName: 'English',
    cardFont: "'Playfair Display', Georgia, serif",
    layoutClass: 'layout-editorial',
    googleFontsUrl: 'https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Inter:wght@400;500;600&family=Playfair+Display:ital,wght@0,600;0,700;1,500;1,700&display=swap',
    yearLabel: 'New Year 2027',
    greeting: 'Happy New Year!',
    personalGreeting: 'Happy New Year, {name}! Wishing you a wonderful 2027!',
    personalSubtitle: 'Here is to midnight sparkles, fresh chapters, and joyful memories ahead, {name}.',
    wish: 'May 2027 greet you with calm mornings, bold dreams, good health, and people who make you laugh. As the clock strikes twelve, may every new beginning shine golden.',
    ambientMode: 'fireworks',
    ambientColors: ['#f1c662', '#ffe8a8', '#8fc6ff', '#f79cb4'],
    burst: { colors: ['#f1c662', '#ffe8a8', '#ffffff', '#7bb8ff'], shape: 'star', speed: 9.2 },
    ui: {
      back: 'Back',
      musicOff: 'Music: Off',
      musicOn: 'Music: On',
      changeName: 'Change name',
      exploreFeature: 'Countdown & Fireworks',
      copyLink: 'Copy link',
      downloadCard: 'Download card',
      copiedToast: 'Shareable greeting link copied!',
      copyFallbackToast: 'Please copy the link displayed above.',
      downloadedToast: 'Downloading your greeting card image.',
      musicStartedToast: 'Soft midnight tones playing.',
      musicStoppedToast: 'Music paused.',
      nameUpdatedToast: 'Greeting personalized for {name}!',
      nameClearedToast: 'Showing the general New Year greeting.',
      footerNote: 'Warm wishes for 2027 · Pure HTML, CSS & JavaScript, no tracking'
    },
    modal: {
      title: 'Who are we celebrating with?',
      subtitle: 'Enter your name for a personal 2027 greeting and to sign your resolution card.',
      placeholder: 'Type your name in any script...',
      submit: 'Celebrate!',
      skip: 'Skip for now'
    },
    feature: {
      kicker: 'Midnight Stage',
      title: 'Countdown, Fireworks & Resolution Card',
      subtitle: 'Track the live clock toward 2028, tap the sky pad to launch fireworks, and seal your 2027 resolution.',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Mins',
      seconds: 'Secs',
      countdownNote: 'Counting down to New Year 2028 while celebrating 2027!',
      padPrompt: 'Click, tap, or press Enter here to launch fireworks',
      launchBtn: 'Launch Salvo',
      resTitle: 'My 2027 Resolution',
      resPlaceholder: 'Write one promise or dream for 2027...',
      resDefault: 'Stay curious, be kind, and savor every ordinary moment.',
      resSaveBtn: 'Seal Resolution',
      resSignedFor: 'Sealed by {name} · 2027',
      resSignedGeneral: 'Sealed for 2027',
      resSavedToast: 'Your 2027 resolution card is ready!'
    },
    culture: {
      kicker: 'Tradition',
      title: 'Countdown at Midnight & Fresh Resolutions',
      body: 'Across English-speaking countries, New Year’s Eve builds toward the final ten-second countdown at midnight, accompanied by fireworks over iconic skylines, toasts with friends and family, songs like “Auld Lang Syne,” and setting thoughtful resolutions for the year ahead.',
      dateNote: 'Note: Gregorian New Year is celebrated on January 1 each year around the globe.'
    },
    share: {
      kicker: 'Personalize & Share',
      title: 'Create a Link for Someone Special',
      subtitle: 'Type a recipient’s name to update the greeting, copy a shareable link, or download a PNG card.',
      inputLabel: 'Recipient’s name',
      placeholder: 'Enter recipient’s name...',
      applyBtn: 'Update greeting'
    }
  };

  /* ------------------------------------------------------------------------
     5. KOREAN (ko)
     ------------------------------------------------------------------------ */
  NY.languages.ko = {
    code: 'ko',
    dir: 'ltr',
    englishName: 'Korean',
    nativeName: '한국어',
    cardFont: "'Nanum Myeongjo', serif",
    layoutClass: 'layout-asymmetric',
    googleFontsUrl: 'https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&family=Nanum+Myeongjo:wght@700;800&family=Noto+Sans+KR:wght@400;500;700&display=swap',
    yearLabel: '2027 새해 인사',
    greeting: '새해 복 많이 받으세요',
    personalGreeting: '{name}님, 새해 복 많이 받으세요!',
    personalSubtitle: '2027년이 {name}님께 따뜻하고 복된 한 해가 되기를 바랍니다.',
    wish: '한옥 처마 아래 스며드는 햇살처럼 포근한 한 해가 되시길 기원합니다. 건강과 웃음이 가득하고, 소망하시는 모든 일이 아름답게 이루어지는 2027년 보내세요.',
    ambientMode: 'petals',
    ambientColors: ['#e8999c', '#f6cf8a', '#74bdb1', '#fbf2e6'],
    burst: { colors: ['#e8999c', '#f6cf8a', '#5ca99e', '#ffffff'], shape: 'petal', speed: 7.8 },
    ui: {
      back: '돌아가기',
      musicOff: '음악: 꺼짐',
      musicOn: '음악: 켜짐',
      changeName: '이름 변경',
      exploreFeature: '복주머니와 떡국',
      copyLink: '링크 복사',
      downloadCard: '카드 저장',
      copiedToast: '공유 링크가 복사되었습니다!',
      copyFallbackToast: '위 링크를 직접 복사해 주세요.',
      downloadedToast: '새해 카드를 저장하는 중입니다.',
      musicStartedToast: '잔잔한 국악풍 선율이 시작되었습니다.',
      musicStoppedToast: '음악을 멈췄습니다.',
      nameUpdatedToast: '{name}님께 드리는 인사로 변경되었습니다!',
      nameClearedToast: '일반 새해 인사를 표시합니다.',
      footerNote: '2027년 새해의 복을 기원합니다 · 브라우저에서 안전하게 생성'
    },
    modal: {
      title: '성함을 알려주세요',
      subtitle: '이름을 입력하시면 복주머니와 새해 인사에 따뜻한 마음을 담아 드립니다.',
      placeholder: '예: 지민, 서연, 어떤 문자든 가능합니다',
      submit: '인사 열기',
      skip: '건너뛰기'
    },
    feature: {
      kicker: '새해의 복',
      title: '복주머니를 열고 떡국 한 그릇 채우기',
      subtitle: '복주머니를 눌러 덕담을 확인하고, 정성을 담아 고명을 올려 떡국을 완성해 보세요.',
      pouchBtnAria: '복주머니 열기',
      pouchHint: '복주머니를 눌러 보세요',
      pouchFor: '{name}님께 온 복주머니',
      pouchGeneral: '행운의 복주머니',
      blessings: [
        '건강과 평안이 늘 함께하는 한 해가 됩니다.',
        '기다리던 반가운 소식이 찾아오는 2027년입니다.',
        '작은 정성이 큰 기쁨으로 돌아오는 복된 해입니다.',
        '함께하는 사람들과 따뜻한 웃음이 넘쳐납니다.'
      ],
      toppings: [
        { id: 'broth', label: '사골 육수' },
        { id: 'tteok', label: '떡국떡' },
        { id: 'egg', label: '계란 지단' },
        { id: 'gim', label: '김 가루' },
        { id: 'scallion', label: '대파' }
      ],
      bowlStart: '재료를 눌러 떡국을 채워 보세요',
      bowlProgress: '{done} / {total} 가지 재료가 담겼습니다',
      bowlDone: '정성 가득 떡국 완성! {name}님, 건강하고 든든한 2027년 되세요.',
      bowlDoneGeneral: '정성 가득 떡국 완성! 건강하고 든든한 2027년 되세요.',
      resetBowl: '다시 담기'
    },
    culture: {
      kicker: '우리의 명절',
      title: '한복, 복주머니 그리고 떡국',
      body: '한국에서는 새해가 되면 고운 한복을 입고 어른들께 세배를 올리며 덕담을 나눕니다. 복을 담는 복주머니를 선물하고, 한 해의 무병장수를 기원하며 따뜻한 떡국 한 그릇을 함께 먹습니다.',
      dateNote: '문화 안내: 양력 1월 1일 신정과 함께, 한국 전통 명절인 설날(음력 1월 1일)은 매년 다른 날짜에 찾아옵니다. 2027년 설날은 2월 6일입니다.'
    },
    share: {
      kicker: '마음 전하기',
      title: '소중한 분께 링크 공유하기',
      subtitle: '받는 분의 이름을 입력해 링크를 복사하거나 PNG 카드로 저장해 보세요.',
      inputLabel: '받는 분 이름',
      placeholder: '이름을 입력하세요...',
      applyBtn: '적용'
    }
  };

  /* ------------------------------------------------------------------------
     6. SPANISH (Spain) (es)
     ------------------------------------------------------------------------ */
  NY.languages.es = {
    code: 'es',
    dir: 'ltr',
    englishName: 'Spanish',
    nativeName: 'Español',
    cardFont: "'DM Serif Display', serif",
    layoutClass: 'layout-framed',
    googleFontsUrl: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=DM+Serif+Display:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap',
    yearLabel: 'Año Nuevo 2027',
    greeting: '¡Feliz Año Nuevo!',
    personalGreeting: '¡Feliz Año Nuevo, {name}! ¡Te deseamos un maravilloso 2027!',
    personalSubtitle: 'Que cada una de las doce uvas traiga alegría, salud y buena fortuna para ti, {name}.',
    wish: 'Que el 2027 llegue lleno de luz, abrazos sinceros, proyectos ilusionantes y momentos inolvidables junto a las personas que más quieres. ¡Brindemos por un año extraordinario!',
    ambientMode: 'fireworks',
    ambientColors: ['#f6b94c', '#ffde8f', '#9cd44d', '#f26a6a'],
    burst: { colors: ['#f6b94c', '#a2d956', '#ffde8f', '#e85d5d'], shape: 'confetti', speed: 8.4 },
    ui: {
      back: 'Volver',
      musicOff: 'Música: No',
      musicOn: 'Música: Sí',
      changeName: 'Cambiar nombre',
      exploreFeature: 'Las 12 uvas',
      copyLink: 'Copiar enlace',
      downloadCard: 'Descargar tarjeta',
      copiedToast: '¡Enlace personalizado copiado!',
      copyFallbackToast: 'Copia manualmente el enlace mostrado arriba.',
      downloadedToast: 'Descargando tu tarjeta de Año Nuevo.',
      musicStartedToast: 'Sonido festivo activado.',
      musicStoppedToast: 'Música pausada.',
      nameUpdatedToast: '¡Saludo actualizado para {name}!',
      nameClearedToast: 'Mostrando el saludo general.',
      footerNote: '¡Próspero 2027! · Creado localmente sin rastreo'
    },
    modal: {
      title: '¿Cómo te llamas?',
      subtitle: 'Escribe tu nombre para dedicarte un saludo especial y celebrar las doce campanadas.',
      placeholder: 'Ej.: Lucía, Mateo o cualquier alfabeto',
      submit: '¡Celebrar!',
      skip: 'Omitir'
    },
    feature: {
      kicker: 'Nochevieja',
      title: 'Come las 12 uvas de la suerte',
      subtitle: 'Pulsa cada uva al ritmo de las campanadas o inicia el reloj de la Puerta del Sol.',
      grapeAria: 'Comer uva {n}',
      progress: 'Campanada {done} / 12',
      autoBtn: 'Iniciar campanadas',
      resetBtn: 'Empezar de nuevo',
      completeMsg: '¡12 de 12! ¡Feliz 2027, {name}, que se cumplan todos tus deseos!',
      completeGeneral: '¡12 de 12! ¡Feliz 2027, que se cumplan todos tus deseos!'
    },
    culture: {
      kicker: 'Tradición española',
      title: 'Puerta del Sol y las uvas de la suerte',
      body: 'En España, la Nochevieja gira en torno al reloj de la Puerta del Sol de Madrid. Con cada una de las doce campanadas de medianoche se come una uva para atraer un mes de buena suerte en el año que comienza.',
      dateNote: 'Nota cultural: En España el Año Nuevo se celebra la noche del 31 de diciembre al 1 de enero, seguido de la ilusión del Día de Reyes el 6 de enero.'
    },
    share: {
      kicker: 'Comparte el brindis',
      title: 'Crea un enlace personalizado',
      subtitle: 'Introduce un nombre, copia el enlace o descarga una tarjeta PNG para enviarla.',
      inputLabel: 'Nombre de la persona',
      placeholder: 'Escribe un nombre...',
      applyBtn: 'Aplicar'
    }
  };

  /* ------------------------------------------------------------------------
     7. FRENCH (fr)
     ------------------------------------------------------------------------ */
  NY.languages.fr = {
    code: 'fr',
    dir: 'ltr',
    englishName: 'French',
    nativeName: 'Français',
    cardFont: "'Cormorant Garamond', serif",
    layoutClass: 'layout-editorial',
    googleFontsUrl: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,700;1,500;1,700&family=Lato:wght@400;700&family=Playfair+Display:ital,wght@0,600;1,500&display=swap',
    yearLabel: 'Nouvel An 2027',
    greeting: 'Bonne année !',
    personalGreeting: 'Bonne année, {name} ! Tous nos meilleurs vœux pour 2027 !',
    personalSubtitle: 'Que cette nouvelle année scintille comme Paris à minuit pour vous, {name}.',
    wish: 'Je vous souhaite une année 2027 lumineuse, douce et inspirante, remplie de santé, de rires partagés, de belles découvertes et de petits bonheurs au quotidien.',
    ambientMode: 'bubbles',
    ambientColors: ['#e4c17a', '#f6e1ad', '#fff6dc', '#c99f51'],
    burst: { colors: ['#e4c17a', '#fff4d4', '#f6e1ad', '#d1a453'], shape: 'ring', speed: 7.5 },
    ui: {
      back: 'Retour',
      musicOff: 'Musique : Non',
      musicOn: 'Musique : Oui',
      changeName: 'Changer le nom',
      exploreFeature: 'Sabrer le champagne',
      copyLink: 'Copier le lien',
      downloadCard: 'Télécharger la carte',
      copiedToast: 'Lien de vœux copié !',
      copyFallbackToast: 'Veuillez copier le lien affiché ci-dessus.',
      downloadedToast: 'Téléchargement de votre carte en cours.',
      musicStartedToast: 'Ambiance parisienne activée.',
      musicStoppedToast: 'Musique arrêtée.',
      nameUpdatedToast: 'Vœux personnalisés pour {name} !',
      nameClearedToast: 'Affichage des vœux généraux.',
      footerNote: 'Meilleurs vœux 2027 · Conçu localement, sans suivi'
    },
    modal: {
      title: 'À qui portons-nous ce toast ?',
      subtitle: 'Indiquez votre prénom pour recevoir des vœux personnalisés et une étiquette de cuvée 2027.',
      placeholder: 'Ex. : Camille, Louis ou tout autre alphabet',
      submit: 'Découvrir mes vœux',
      skip: 'Passer'
    },
    feature: {
      kicker: 'Toast parisien',
      title: 'Faites sauter le bouchon !',
      subtitle: 'Cliquez ou appuyez sur la bouteille pour faire jaillir les bulles dorées de 2027.',
      popBtn: 'Faire sauter le bouchon',
      resetBtn: 'Reboucher',
      toastIdle: 'Cuvée Spéciale 2027 — Prête à être célébrée',
      toastPopped: 'Santé, {name} ! Que 2027 pétille de bonheur !',
      toastPoppedGeneral: 'Santé ! Que 2027 pétille de bonheur !'
    },
    culture: {
      kicker: 'Art de vivre',
      title: 'Le Réveillon de la Saint-Sylvestre',
      body: 'En France, le passage à la nouvelle année se célèbre autour d’un dîner festif appelé le Réveillon. À minuit, on s’embrasse sous les lumières, on trinque au champagne et l’on échange de chaleureux vœux de santé et de réussite tout au long du mois de janvier.',
      dateNote: 'Bon à savoir : Le Nouvel An est célébré le 1er janvier et les vœux s’échangent traditionnellement jusqu’au 31 janvier.'
    },
    share: {
      kicker: 'Partage élégant',
      title: 'Offrir un lien personnalisé',
      subtitle: 'Saisissez un prénom, copiez le lien ou téléchargez votre carte de vœux PNG.',
      inputLabel: 'Prénom du destinataire',
      placeholder: 'Écrire un prénom...',
      applyBtn: 'Mettre à jour'
    }
  };
})();
