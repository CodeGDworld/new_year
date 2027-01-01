/* ==========================================================================
   data/batch3.js — Complete localized data for German (de), Russian (ru),
   and Arabic (ar — strictly RTL, crescent-free night sky & geometric stars)
   ========================================================================== */
(function () {
  'use strict';
  var NY = window.NY2027;

  /* ------------------------------------------------------------------------
     8. GERMAN (de)
     ------------------------------------------------------------------------ */
  NY.languages.de = {
    code: 'de',
    dir: 'ltr',
    englishName: 'German',
    nativeName: 'Deutsch',
    cardFont: "'Fraunces', Georgia, serif",
    layoutClass: 'layout-asymmetric',
    googleFontsUrl: 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600;0,9..144,700;1,9..144,500&family=Inter:wght@400;500;600&family=Lora:wght@500;600&display=swap',
    yearLabel: 'Neujahr 2027',
    greeting: 'Frohes neues Jahr!',
    personalGreeting: 'Frohes neues Jahr, {name}! Alles Gute und viel Glück für 2027!',
    personalSubtitle: 'Möge 2027 für dich voller Gesundheit, Zuversicht und kleiner Glücksmomente sein, {name}.',
    wish: 'Ein verschneites Willkommen im neuen Jahr: Möge dir 2027 ruhige Tage, mutige Pläne, herzliches Lachen und jede Menge Glücksbringer bescheren. Auf ein wunderbares Jahr!',
    ambientMode: 'snow',
    ambientColors: ['#ffffff', '#d8f2db', '#f4b6c2', '#e9f7ec'],
    burst: { colors: ['#7ed17c', '#f4b6c2', '#ffd76a', '#ffffff'], shape: 'petal', speed: 7.8 },
    ui: {
      back: 'Zurück',
      musicOff: 'Musik: Aus',
      musicOn: 'Musik: An',
      changeName: 'Namen ändern',
      exploreFeature: 'Zum Glücksschwein',
      copyLink: 'Link kopieren',
      downloadCard: 'Karte speichern',
      copiedToast: 'Grußlink wurde kopiert!',
      copyFallbackToast: 'Bitte kopiere den Link oben manuell.',
      downloadedToast: 'Deine Neujahrskarte wird heruntergeladen.',
      musicStartedToast: 'Sanfte Winterklänge gestartet.',
      musicStoppedToast: 'Musik pausiert.',
      nameUpdatedToast: 'Neujahrsgruß für {name} aktualisiert!',
      nameClearedToast: 'Allgemeiner Neujahrsgruß wird angezeigt.',
      footerNote: 'Viel Glück für 2027 · Lokal erstellt, ganz ohne Tracking'
    },
    modal: {
      title: 'Wie darf ich dich nennen?',
      subtitle: 'Gib deinen Namen ein für einen persönlichen Gruß und deinen Glücksspruch im Glücksschwein.',
      placeholder: 'z. B. Hannah, Lukas oder jede beliebige Schrift',
      submit: 'Gruß öffnen',
      skip: 'Überspringen'
    },
    feature: {
      kicker: 'Glücksbringer',
      title: 'Öffne das Glücksschwein',
      subtitle: 'Tippe dreimal auf das Glücksschwein (oder nutze Enter), um ein vierblättriges Kleeblatt und deinen Neujahrsspruch zu entdecken.',
      pigAria: 'Auf das Glücksschwein tippen',
      tapsLeft: 'Noch {left}× tippen, um das Glücksschwein zu öffnen',
      resetBtn: 'Neues Glücksschwein',
      cloverFor: 'Glücksbotschaft für {name}',
      cloverGeneral: 'Deine Glücksbotschaft für 2027',
      fortunes: [
        'Ein unerwarteter Zufall öffnet dir 2027 eine wunderbare neue Tür.',
        'Freundschaft, Gesundheit und ruhige Stunden tragen dich leicht durchs Jahr.',
        'Mutige kleine Schritte wachsen in diesem Jahr zu großen Erfolgen.',
        'Wo du mit Herzenswärme beginnst, begegnet dir echtes Glück.'
      ]
    },
    culture: {
      kicker: 'Silvester-Tradition',
      title: 'Glücksschwein, Kleeblatt & Winterzauber',
      body: 'In Deutschland wünscht man sich an Silvester mit Glücksbringern wie dem Glücksschwein, vierblättrigem Kleeblatt, Schornsteinfegern oder Hufeisen ein erfolgreiches neues Jahr. Dazu gehören Feuerwerk um Mitternacht, Wachsgießen und ein herzliches „Guten Rutsch!“.',
      dateNote: 'Hinweis: Silvester wird am 31. Dezember und Neujahr am 1. Januar gefeiert.'
    },
    share: {
      kicker: 'Persönlich teilen',
      title: 'Einen Grußlink versenden',
      subtitle: 'Trage einen Namen ein, kopiere den Link oder lade die Karte als PNG-Bild herunter.',
      inputLabel: 'Name des Empfängers',
      placeholder: 'Namen eingeben...',
      applyBtn: 'Übernehmen'
    }
  };

  /* ------------------------------------------------------------------------
     9. RUSSIAN (ru)
     ------------------------------------------------------------------------ */
  NY.languages.ru = {
    code: 'ru',
    dir: 'ltr',
    englishName: 'Russian',
    nativeName: 'Русский',
    cardFont: "'Cormorant Infant', serif",
    layoutClass: 'layout-framed',
    googleFontsUrl: 'https://fonts.googleapis.com/css2?family=Cormorant+Infant:ital,wght@0,600;0,700;1,600&family=Inter:wght@400;500;600&family=Spectral:wght@500;600&display=swap',
    yearLabel: 'Новый год 2027',
    greeting: 'С Новым годом!',
    personalGreeting: 'С Новым годом, {name}! Счастья и тепла в 2027 году!',
    personalSubtitle: 'Пусть зимняя сказка принесёт вам, {name}, мир, радость и исполнение желаний.',
    wish: 'Пусть 2027 год наполнит дом уютом, звонким смехом и добрыми новостями. Желаю крепкого здоровья, ясных зимних звёзд над головой и чудес в каждом новом дне!',
    ambientMode: 'snow',
    ambientColors: ['#ffffff', '#cbe4ff', '#f7d282', '#e4f1ff'],
    burst: { colors: ['#f7d282', '#e8525d', '#cbe4ff', '#ffffff'], shape: 'star', speed: 8.6 },
    ui: {
      back: 'Назад',
      musicOff: 'Музыка: выкл',
      musicOn: 'Музыка: вкл',
      changeName: 'Сменить имя',
      exploreFeature: 'Ёлка и подарок',
      copyLink: 'Копировать ссылку',
      downloadCard: 'Скачать открытку',
      copiedToast: 'Ссылка с поздравлением скопирована!',
      copyFallbackToast: 'Скопируйте ссылку, показанную выше.',
      downloadedToast: 'Открытка сохраняется на устройство.',
      musicStartedToast: 'Звучит нежная зимняя мелодия.',
      musicStoppedToast: 'Музыка выключена.',
      nameUpdatedToast: 'Поздравление для {name} готово!',
      nameClearedToast: 'Показано общее поздравление.',
      footerNote: 'С теплом на 2027 год · Создано локально в браузере'
    },
    modal: {
      title: 'Как к вам обращаться?',
      subtitle: 'Введите имя, чтобы получить личное поздравление и именной подарок от Деда Мороза.',
      placeholder: 'Например: Анна, Дмитрий или любой алфавит',
      submit: 'Открыть поздравление',
      skip: 'Пропустить'
    },
    feature: {
      kicker: 'Новогодняя сказка',
      title: 'Украсьте ёлку и откройте подарок',
      subtitle: 'Выберите цветные шары, чтобы нарядить ёлку, а затем откройте коробку с подарком от Деда Мороза.',
      decorateHint: 'Украшено игрушками: {done} / {total}',
      decorateDone: 'Ёлка сияет! Загадайте желание на 2027 год.',
      giftAria: 'Открыть подарок от Деда Мороза',
      giftHint: 'Нажмите на подарок от Деда Мороза',
      giftFor: 'От Деда Мороза для: {name}',
      giftGeneral: 'Подарок от Деда Мороза',
      wishes: [
        'Пусть сбудется самая заветная мечта, а рядом всегда будут родные люди.',
        'Желаю светлых открытий, крепкого здоровья и тёплых встреч круглый год.',
        'Пусть удача сопровождает каждый шаг в новом 2027 году!'
      ],
      resetBtn: 'Нарядить заново'
    },
    culture: {
      kicker: 'Зимняя традиция',
      title: 'Ёлка, Дед Мороз и бой курантов',
      body: 'Новый год — главный зимний праздник: в домах наряжают пушистую ёлку, накрывают праздничный стол, загадывают желания под бой курантов, а детям приносят подарки Дед Мороз и Снегурочка.',
      dateNote: 'Традиция: Основное празднование проходит в ночь на 1 января, а многие семьи также тепло отмечают Старый Новый год в ночь с 13 на 14 января.'
    },
    share: {
      kicker: 'Поделиться чудом',
      title: 'Создать именную ссылку',
      subtitle: 'Введите имя получателя, скопируйте ссылку или скачайте праздничную открытку PNG.',
      inputLabel: 'Имя получателя',
      placeholder: 'Введите имя...',
      applyBtn: 'Применить'
    }
  };

  /* ------------------------------------------------------------------------
     10. ARABIC (ar) — STRICTLY RTL & CRESCENT-FREE NIGHT SKY
     ------------------------------------------------------------------------ */
  NY.languages.ar = {
    code: 'ar',
    dir: 'rtl',
    englishName: 'Arabic',
    nativeName: 'العربية',
    cardFont: "'Amiri', serif",
    layoutClass: 'layout-editorial',
    googleFontsUrl: 'https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cairo:wght@400;600;700&family=Reem+Kufi:wght@500;700&display=swap',
    yearLabel: 'عام ٢٠٢٧ السعيد',
    greeting: 'كل عام وأنتم بخير',
    personalGreeting: 'كل عام وأنتم بخير، {name}! عام ٢٠٢٧ سعيد مليء بالسلام والبركة!',
    personalSubtitle: 'نسأل الله أن يجعل ٢٠٢٧ عاماً عامراً بالخير والطمأنينة لك يا {name}.',
    wish: 'أطيب الأمنيات بعام جديد يفيض بالصحة والسلام والفرح، وأن تتلألأ أيامكم بنور الأمل والود مع الأهل والأحبة. كل عام وأنتم في أتم خير وسعادة.',
    ambientMode: 'stars',
    ambientColors: ['#e9bf5e', '#fae0a2', '#7ad3cb', '#ffffff'],
    burst: { colors: ['#e9bf5e', '#fae0a2', '#52b8af', '#ffffff'], shape: 'star', speed: 8.2 },
    ui: {
      back: 'رجوع',
      musicOff: 'الموسيقى: إيقاف',
      musicOn: 'الموسيقى: تشغيل',
      changeName: 'تغيير الاسم',
      exploreFeature: 'إضاءة الفوانيس',
      copyLink: 'نسخ الرابط',
      downloadCard: 'تحميل البطاقة',
      copiedToast: 'تم نسخ رابط التهنئة بنجاح!',
      copyFallbackToast: 'يرجى نسخ الرابط الظاهر أعلاه يدوياً.',
      downloadedToast: 'جارٍ تحميل بطاقة التهنئة.',
      musicStartedToast: 'بدأت الألحان الهادئة.',
      musicStoppedToast: 'تم إيقاف الموسيقى.',
      nameUpdatedToast: 'تم تجهيز التهنئة باسم {name}!',
      nameClearedToast: 'يتم عرض التهنئة العامة.',
      footerNote: 'أطيب التمنيات لعام ٢٠٢٧ · تجربة محلية تحترم الخصوصية'
    },
    modal: {
      title: 'ما اسمك الكريم؟',
      subtitle: 'أدخل اسمك لنخصص لك تهنئة العام الجديد ونقشه وسط الزخرفة الهندسية المضيئة.',
      placeholder: 'مثال: سارة، عمر، أو بأي لغة تفضل',
      submit: 'عرض التهنئة',
      skip: 'تخطي'
    },
    feature: {
      kicker: 'أنوار وزخارف',
      title: 'أضئ الفوانيس المزخرفة',
      subtitle: 'انقر أو استخدم لوحة المفاتيح لإضاءة الفوانيس الأربعة وكشف النجمة الهندسية والدعاء المبارك.',
      lanternAria: 'إضاءة الفانوس {n}',
      lanternLabels: ['السلام', 'الصحة', 'البركة', 'الفرح'],
      progress: 'تمت إضاءة {done} من {total} فوانيس',
      completeMsg: 'تألقت الأنوار الهندسية! كل عام وأنت بخير يا {name}.',
      completeGeneral: 'تألقت الأنوار الهندسية! كل عام وأنتم بخير وسلام.',
      blessingText: 'عام جديد يحمل لك السكينة والتوفيق والخطوات المباركة.',
      lightAllBtn: 'إضاءة الجميع',
      resetBtn: 'إعادة الإطفاء'
    },
    culture: {
      kicker: 'تراث وضيافة',
      title: 'التجمعات الدافئة وتبادل التهاني',
      body: 'في العالم العربي يُستقبل العام الميلادي الجديد بلقاءات عائلية دافئة، وفوانيس مضيئة، وتبادل عبارات المودة مثل «كل عام وأنتم بخير» متبوعةً بأمنيات السلام والصحة والنجاح.',
      dateNote: 'معلومة ثقافية: إلى جانب مطلع السنة الميلادية في ١ يناير، يحتفي العالم الإسلامي أيضاً برأس السنة الهجرية في شهر محرم وفق التقويم القمري في تاريخ مختلف كل عام.'
    },
    share: {
      kicker: 'مشاركة المودة',
      title: 'أنشئ رابط تهنئة شخصياً',
      subtitle: 'اكتب اسم من تحب، وانسخ الرابط أو حمّل بطاقة تهنئة أنيقة بصيغة PNG.',
      inputLabel: 'اسم المرسل إليه',
      placeholder: 'اكتب الاسم هنا...',
      applyBtn: 'تحديث التهنئة'
    }
  };
})();
