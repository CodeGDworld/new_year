/* ==========================================================================
   media-data.js — Audio track metadata, 5-photo gallery slots & credits
   for all 10 languages. Zero invented URLs: references local assets/ paths
   and provides clean editable credit placeholders for every file.
   ========================================================================== */
(function () {
  'use strict';
  var NY = window.NY2027;

  NY.media = {
    /* ----------------------------------------------------------------------
       1. HINDI (hi) — Sitar & tabla
       ---------------------------------------------------------------------- */
    hi: {
      audio: {
        file: 'assets/audio/hi.mp3',
        title: 'सितार और तबला — उत्सव धुन',
        instruments: 'सितार एवं तबला',
        artistCredit: 'अपना लाइसेंस प्राप्त ट्रैक जोड़ें (क्रेडिट यहाँ अपडेट करें)',
        synthLabel: 'बिल्ट-इन सितार व तबला सिंथ धुन बज रही है',
        fileLabel: 'स्थानीय ऑडियो चल रहा है: assets/audio/hi.mp3'
      },
      volumeLabel: 'आवाज़',
      gallery: {
        kicker: 'झलकियाँ',
        title: 'नव वर्ष उत्सव की तस्वीरें',
        subtitle: 'भोजन, परिधान, सजावट और प्रसिद्ध स्थलों की झलक देखें। किसी भी चित्र पर क्लिक कर बड़ा दृश्य खोलें।',
        illustrationTag: 'सांस्कृतिक चित्रण',
        closeLabel: 'बंद करें',
        prevLabel: 'पिछला',
        nextLabel: 'अगला',
        photos: [
          { file: 'assets/images/hi/rangoli.jpg', kind: 'decor', motif: 'rangoli', caption: 'फूलों और रंगों से सजी पारंपरिक रंगोली', alt: 'नव वर्ष पर घर के आँगन में फूलों और चटख रंगों से बनी रंगोली', credit: 'क्रेडिट: अपना फ़ोटोग्राफ़र नाम और लाइसेंस जोड़ें' },
          { file: 'assets/images/hi/diyas.jpg', kind: 'decor', motif: 'diya', caption: 'उजाले और मंगल की प्रतीक दीपों की पाँत', alt: 'अंधेरे में चमकते मिट्टी के सजावटी दीपक', credit: 'क्रेडिट: अपना फ़ोटोग्राफ़र नाम और लाइसेंस जोड़ें' },
          { file: 'assets/images/hi/sweets.jpg', kind: 'food', motif: 'food', caption: 'त्यौहार की मिठाइयाँ — लड्डू, बर्फी और गुलाब जामुन', alt: 'पीतल की थाली में सजी पारंपरिक भारतीय मिठाइयाँ', credit: 'क्रेडिट: अपना फ़ोटोग्राफ़र नाम और लाइसेंस जोड़ें' },
          { file: 'assets/images/hi/attire.jpg', kind: 'clothing', motif: 'attire', caption: 'रंग-बिरंगी साड़ी और पारंपरिक उत्सव परिधान', alt: 'केसरिया और गुलाबी रंग की सुनहरी कढ़ाई वाली पारंपरिक भारतीय पोशाक', credit: 'क्रेडिट: अपना फ़ोटोग्राफ़र नाम और लाइसेंस जोड़ें' },
          { file: 'assets/images/hi/landmark.jpg', kind: 'landmark', motif: 'landmark', caption: 'उत्सव की रोशनी से जगमगाता भारतीय स्मारक', alt: 'शाम के समय सुनहरी रोशनी से सजा ऐतिहासिक भारतीय भवन', credit: 'क्रेडिट: अपना फ़ोटोग्राफ़र नाम और लाइसेंस जोड़ें' }
        ]
      },
      credits: {
        kicker: 'आभार और स्रोत',
        title: 'फ़ोटो और संगीत क्रेडिट',
        subtitle: 'जब आप assets/ फ़ोल्डर में अपनी फ़ाइलें जोड़ें, तो कृपया js/media-data.js में कलाकार का नाम और लाइसेंस अपडेट करें।',
        audioKind: 'संगीत ट्रैक',
        photoKind: 'फ़ोटो'
      }
    },

    /* ----------------------------------------------------------------------
       2. ENGLISH (en) — Cheerful orchestral or jazz celebration
       ---------------------------------------------------------------------- */
    en: {
      audio: {
        file: 'assets/audio/en.mp3',
        title: 'Cheerful Orchestral & Jazz Celebration',
        instruments: 'Orchestra / Jazz ensemble',
        artistCredit: 'Add your licensed track details in js/media-data.js',
        synthLabel: 'Playing built-in jazz & celesta synth preview',
        fileLabel: 'Playing local track: assets/audio/en.mp3'
      },
      volumeLabel: 'Volume',
      gallery: {
        kicker: 'Gallery',
        title: 'Scenes of New Year Celebrations',
        subtitle: 'Food, festive attire, decorations, and midnight landmarks. Click any card to view full screen.',
        illustrationTag: 'Themed Illustration',
        closeLabel: 'Close',
        prevLabel: 'Previous',
        nextLabel: 'Next',
        photos: [
          { file: 'assets/images/en/fireworks.jpg', kind: 'landmark', motif: 'fireworks', caption: 'Midnight fireworks lighting up a city skyline', alt: 'Golden New Year fireworks exploding above a dark city riverfront', credit: 'Credit: add photographer name & license' },
          { file: 'assets/images/en/clock.jpg', kind: 'landmark', motif: 'clock', caption: 'Historic clock tower striking twelve at midnight', alt: 'Illuminated clock tower showing midnight against a night sky', credit: 'Credit: add photographer name & license' },
          { file: 'assets/images/en/feast.jpg', kind: 'food', motif: 'food', caption: 'Festive midnight buffet and celebratory dessert', alt: 'Warmly lit New Year dinner table with appetizers and cake', credit: 'Credit: add photographer name & license' },
          { file: 'assets/images/en/attire.jpg', kind: 'clothing', motif: 'attire', caption: 'Sparkling evening attire and midnight accessories', alt: 'Gold and midnight-blue formal wear with festive confetti accents', credit: 'Credit: add photographer name & license' },
          { file: 'assets/images/en/decor.jpg', kind: 'decor', motif: 'decor', caption: 'Gold streamers, balloons, and warm string lights', alt: 'Elegant gold and ivory New Year decorations with glowing lights', credit: 'Credit: add photographer name & license' }
        ]
      },
      credits: {
        kicker: 'Attribution',
        title: 'Photo & Music Credits',
        subtitle: 'Every slot below maps to a local file in assets/. Replace placeholders with creator, source, and license once you add your media.',
        audioKind: 'Music Track',
        photoKind: 'Photo'
      }
    },

    /* ----------------------------------------------------------------------
       3. JAPANESE (ja) — Koto & shakuhachi
       ---------------------------------------------------------------------- */
    ja: {
      audio: {
        file: 'assets/audio/ja.mp3',
        title: '琴と尺八 — 新春の調べ',
        instruments: '琴・尺八',
        artistCredit: '楽曲を追加後、js/media-data.js にクレジットを記入してください',
        synthLabel: '内蔵の琴・尺八風シンセ旋律を再生中',
        fileLabel: 'ローカル音源を再生中: assets/audio/ja.mp3'
      },
      volumeLabel: '音量',
      gallery: {
        kicker: 'ギャラリー',
        title: '日本のお正月風景',
        subtitle: '料理、着物、飾り、名所を写真でご紹介。クリックすると全画面でご覧いただけます。',
        illustrationTag: 'イラスト表示',
        closeLabel: '閉じる',
        prevLabel: '前へ',
        nextLabel: '次へ',
        photos: [
          { file: 'assets/images/ja/osechi.jpg', kind: 'food', motif: 'food', caption: '重箱に美しく詰められたおせち料理', alt: '彩り鮮やかな日本のおせち料理が重箱に並んでいる様子', credit: 'クレジット：撮影者名・ライセンスを記入' },
          { file: 'assets/images/ja/kimono.jpg', kind: 'clothing', motif: 'attire', caption: '新年の初詣に装う晴れやかな着物', alt: '紅白と花柄が美しい伝統的な着物姿', credit: 'クレジット：撮影者名・ライセンスを記入' },
          { file: 'assets/images/ja/kadomatsu.jpg', kind: 'decor', motif: 'decor', caption: '年神様を迎える玄関先の門松としめ飾り', alt: '竹と松で作られた伝統的な門松の正月飾り', credit: 'クレジット：撮影者名・ライセンスを記入' },
          { file: 'assets/images/ja/fuji.jpg', kind: 'landmark', motif: 'landmark', caption: '初日の出に染まる富士山の雄姿', alt: '朝焼けの空と雪化粧の富士山', credit: 'クレジット：撮影者名・ライセンスを記入' },
          { file: 'assets/images/ja/shrine.jpg', kind: 'landmark', motif: 'shrine', caption: '新年の願いを届ける神社の鳥居と提灯', alt: '赤い鳥居と温かい光が灯る初詣の神社', credit: 'クレジット：撮影者名・ライセンスを記入' }
        ]
      },
      credits: {
        kicker: 'クレジット',
        title: '写真・音楽の出典表記',
        subtitle: 'assets/ フォルダに実ファイルを配置した後、作者名・出典・ライセンス情報を更新してください。',
        audioKind: '音楽',
        photoKind: '写真'
      }
    },

    /* ----------------------------------------------------------------------
       4. KOREAN (ko) — Gayageum
       ---------------------------------------------------------------------- */
    ko: {
      audio: {
        file: 'assets/audio/ko.mp3',
        title: '가야금 선율 — 새해의 아침',
        instruments: '가야금',
        artistCredit: '음원 추가 후 js/media-data.js에 출처를 입력하세요',
        synthLabel: '내장 가야금풍 멜로디 재생 중',
        fileLabel: '로컬 음원 재생 중: assets/audio/ko.mp3'
      },
      volumeLabel: '음량',
      gallery: {
        kicker: '갤러리',
        title: '한국의 새해 풍경',
        subtitle: '음식, 한복, 장식, 한옥의 아름다움을 만나보세요. 클릭하면 전체 화면으로 열립니다.',
        illustrationTag: '테마 일러스트',
        closeLabel: '닫기',
        prevLabel: '이전',
        nextLabel: '다음',
        photos: [
          { file: 'assets/images/ko/tteokguk.jpg', kind: 'food', motif: 'food', caption: '정성스럽게 차린 따뜻한 떡국 한 상', alt: '계란 지단과 김 가루가 올라간 하얀 떡국 그릇', credit: '출처: 사진작가 이름 및 라이선스 입력' },
          { file: 'assets/images/ko/hanbok.jpg', kind: 'clothing', motif: 'attire', caption: '고운 색감의 전통 한복', alt: '오방색과 파스텔 톤이 어우러진 한국 전통 한복', credit: '출처: 사진작가 이름 및 라이선스 입력' },
          { file: 'assets/images/ko/bokjumeoni.jpg', kind: 'decor', motif: 'decor', caption: '복을 가득 담은 오색 복주머니 장식', alt: '금박 무늬와 매듭이 달린 한국 전통 복주머니들', credit: '출처: 사진작가 이름 및 라이선스 입력' },
          { file: 'assets/images/ko/hanok.jpg', kind: 'landmark', motif: 'landmark', caption: '겨울 햇살이 내려앉은 고즈넉한 한옥 마을', alt: '기와지붕이 아름답게 늘어선 전통 한옥 골목', credit: '출처: 사진작가 이름 및 라이선스 입력' },
          { file: 'assets/images/ko/yutnori.jpg', kind: 'decor', motif: 'tradition', caption: '온 가족이 웃으며 즐기는 설날 민속놀이', alt: '나무 윷과 놀이판이 놓인 따뜻한 명절 풍경', credit: '출처: 사진작가 이름 및 라이선스 입력' }
        ]
      },
      credits: {
        kicker: '크레딧',
        title: '사진 및 음악 출처',
        subtitle: 'assets/ 폴더에 파일을 추가한 뒤 제작자, 출처, 라이선스를 업데이트해 주세요.',
        audioKind: '음악 트랙',
        photoKind: '사진'
      }
    },

    /* ----------------------------------------------------------------------
       5. CHINESE (zh) — Guzheng, erhu & festive drums
       ---------------------------------------------------------------------- */
    zh: {
      audio: {
        file: 'assets/audio/zh.mp3',
        title: '古筝、二胡与喜庆鼓乐',
        instruments: '古筝 · 二胡 · 鼓',
        artistCredit: '添加授权音乐后请在 js/media-data.js 中更新署名',
        synthLabel: '正在播放内置古筝与鼓乐合成旋律',
        fileLabel: '正在播放本地音乐：assets/audio/zh.mp3'
      },
      volumeLabel: '音量',
      gallery: {
        kicker: '图集',
        title: '新春民俗与风物',
        subtitle: '从年味美食、传统服饰到红灯笼与古建风光。点击任意图片即可全屏欣赏。',
        illustrationTag: '主题插画',
        closeLabel: '关闭',
        prevLabel: '上一张',
        nextLabel: '下一张',
        photos: [
          { file: 'assets/images/zh/dumplings.jpg', kind: 'food', motif: 'food', caption: '寓意招财进宝的团圆饺子', alt: '热气腾腾的中国传统饺子摆放在喜庆红盘中', credit: '署名：请填写摄影师与许可信息' },
          { file: 'assets/images/zh/hanfu.jpg', kind: 'clothing', motif: 'attire', caption: '红金相映的新年传统服饰', alt: '绣有祥云纹样的红色传统中式礼服', credit: '署名：请填写摄影师与许可信息' },
          { file: 'assets/images/zh/lanterns.jpg', kind: 'decor', motif: 'decor', caption: '高高挂起的红灯笼与金穗', alt: '夜晚点亮的成排大红灯笼', credit: '署名：请填写摄影师与许可信息' },
          { file: 'assets/images/zh/papercut.jpg', kind: 'decor', motif: 'papercut', caption: '吉祥精致的新春剪纸窗花', alt: '贴在窗玻璃上的红色对称剪纸图案', credit: '署名：请填写摄影师与许可信息' },
          { file: 'assets/images/zh/landmark.jpg', kind: 'landmark', motif: 'landmark', caption: '灯火辉煌的中国古典楼阁', alt: '夜色中灯火通明的飞檐古建筑', credit: '署名：请填写摄影师与许可信息' }
        ]
      },
      credits: {
        kicker: '致谢与署名',
        title: '图片与音乐来源',
        subtitle: '将自由授权素材放入 assets/ 后，请在 js/media-data.js 中补充作者、来源与协议信息。',
        audioKind: '背景音乐',
        photoKind: '摄影图片'
      }
    },

    /* ----------------------------------------------------------------------
       6. SPANISH (es) — Flamenco-style guitar
       ---------------------------------------------------------------------- */
    es: {
      audio: {
        file: 'assets/audio/es.mp3',
        title: 'Guitarra flamenca festiva',
        instruments: 'Guitarra española',
        artistCredit: 'Añade el autor y licencia de tu pista en js/media-data.js',
        synthLabel: 'Reproduciendo melodía de guitarra flamenca generada',
        fileLabel: 'Reproduciendo archivo local: assets/audio/es.mp3'
      },
      volumeLabel: 'Volumen',
      gallery: {
        kicker: 'Galería',
        title: 'Estampas de Nochevieja',
        subtitle: 'Gastronomía, moda festiva, decoración y plazas históricas. Pulsa una imagen para verla a pantalla completa.',
        illustrationTag: 'Ilustración temática',
        closeLabel: 'Cerrar',
        prevLabel: 'Anterior',
        nextLabel: 'Siguiente',
        photos: [
          { file: 'assets/images/es/grapes.jpg', kind: 'food', motif: 'food', caption: 'Las tradicionales doce uvas de la suerte', alt: 'Racimo de uvas verdes frescas listas para las doce campanadas', credit: 'Crédito: añade fotógrafo y licencia' },
          { file: 'assets/images/es/sol.jpg', kind: 'landmark', motif: 'clock', caption: 'El reloj de la Puerta del Sol iluminado en Madrid', alt: 'Edificio de la Puerta del Sol iluminado de noche en Fin de Año', credit: 'Crédito: añade fotógrafo y licencia' },
          { file: 'assets/images/es/turron.jpg', kind: 'food', motif: 'sweets', caption: 'Mesa dulce de Año Nuevo con turrón y polvorones', alt: 'Bandeja festiva de turrones y dulces navideños españoles', credit: 'Crédito: añade fotógrafo y licencia' },
          { file: 'assets/images/es/attire.jpg', kind: 'clothing', motif: 'attire', caption: 'Trajes de gala con detalles en rojo y dorado', alt: 'Vestimenta festiva española de Nochevieja en tonos cálidos', credit: 'Crédito: añade fotógrafo y licencia' },
          { file: 'assets/images/es/lights.jpg', kind: 'decor', motif: 'decor', caption: 'Guirnaldas cálidas y balcones iluminados', alt: 'Calles españolas decoradas con luces doradas de Año Nuevo', credit: 'Crédito: añade fotógrafo y licencia' }
        ]
      },
      credits: {
        kicker: 'Créditos',
        title: 'Atribución de fotos y música',
        subtitle: 'Actualiza el autor, fuente y licencia cuando coloques tus archivos en assets/.',
        audioKind: 'Pista musical',
        photoKind: 'Fotografía'
      }
    },

    /* ----------------------------------------------------------------------
       7. FRENCH (fr) — Accordion
       ---------------------------------------------------------------------- */
    fr: {
      audio: {
        file: 'assets/audio/fr.mp3',
        title: 'Valse à l’accordéon — Paris en fête',
        instruments: 'Accordéon',
        artistCredit: 'Ajoutez le crédit de votre piste dans js/media-data.js',
        synthLabel: 'Lecture de la valse d’accordéon synthétisée',
        fileLabel: 'Lecture du fichier local : assets/audio/fr.mp3'
      },
      volumeLabel: 'Volume',
      gallery: {
        kicker: 'Galerie',
        title: 'Le Réveillon à la française',
        subtitle: 'Gastronomie, élégance, illuminations et monuments parisiens. Cliquez pour ouvrir en plein écran.',
        illustrationTag: 'Illustration thématique',
        closeLabel: 'Fermer',
        prevLabel: 'Précédent',
        nextLabel: 'Suivant',
        photos: [
          { file: 'assets/images/fr/eiffel.jpg', kind: 'landmark', motif: 'landmark', caption: 'La tour Eiffel scintillant sur la Seine', alt: 'Tour Eiffel illuminée d’or dans la nuit parisienne', credit: 'Crédit : ajouter photographe et licence' },
          { file: 'assets/images/fr/champagne.jpg', kind: 'food', motif: 'champagne', caption: 'Flûtes de champagne dorées prêtes pour le toast', alt: 'Deux flûtes de champagne pétillantes dans une lumière chaude', credit: 'Crédit : ajouter photographe et licence' },
          { file: 'assets/images/fr/pastry.jpg', kind: 'food', motif: 'food', caption: 'Macarons et desserts festifs du Réveillon', alt: 'Assortiment de pâtisseries françaises raffinées sur plateau doré', credit: 'Crédit : ajouter photographe et licence' },
          { file: 'assets/images/fr/attire.jpg', kind: 'clothing', motif: 'attire', caption: 'Tenue de soirée chic en noir et or', alt: 'Tenue élégante de Saint-Sylvestre inspirée de la mode parisienne', credit: 'Crédit : ajouter photographe et licence' },
          { file: 'assets/images/fr/champs.jpg', kind: 'decor', motif: 'decor', caption: 'Avenue parisienne parée de guirlandes lumineuses', alt: 'Boulevard parisien illuminé pour les fêtes de fin d’année', credit: 'Crédit : ajouter photographe et licence' }
        ]
      },
      credits: {
        kicker: 'Crédits',
        title: 'Crédits photo et musique',
        subtitle: 'Complétez le nom de l’auteur, la source et la licence après ajout des fichiers dans assets/.',
        audioKind: 'Musique',
        photoKind: 'Photo'
      }
    },

    /* ----------------------------------------------------------------------
       8. GERMAN (de) — Lively brass band
       ---------------------------------------------------------------------- */
    de: {
      audio: {
        file: 'assets/audio/de.mp3',
        title: 'Fröhliche Blasmusik zum Neujahr',
        instruments: 'Blaskapelle',
        artistCredit: 'Trage Künstler und Lizenz in js/media-data.js ein',
        synthLabel: 'Eingebaute Blasmusik-Melodie wird abgespielt',
        fileLabel: 'Lokale Audiodatei aktiv: assets/audio/de.mp3'
      },
      volumeLabel: 'Lautstärke',
      gallery: {
        kicker: 'Galerie',
        title: 'Silvester und Neujahr in Bildern',
        subtitle: 'Gebäck, festliche Kleidung, Glücksbringer und verschneite Städte. Klicke für die Vollansicht.',
        illustrationTag: 'Themen-Illustration',
        closeLabel: 'Schließen',
        prevLabel: 'Zurück',
        nextLabel: 'Weiter',
        photos: [
          { file: 'assets/images/de/town.jpg', kind: 'landmark', motif: 'landmark', caption: 'Verschneite Fachwerkstadt im warmen Winterlicht', alt: 'Alte deutsche Fachwerkhäuser mit Schnee auf den Dächern bei Nacht', credit: 'Quelle: Fotograf und Lizenz ergänzen' },
          { file: 'assets/images/de/berliner.jpg', kind: 'food', motif: 'food', caption: 'Frische Berliner Pfannkuchen für den Jahreswechsel', alt: 'Mit Puderzucker bestäubte Berliner auf einem festlichen Teller', credit: 'Quelle: Fotograf und Lizenz ergänzen' },
          { file: 'assets/images/de/charms.jpg', kind: 'decor', motif: 'decor', caption: 'Glücksschwein, Kleeblatt und Hufeisen als Glücksbringer', alt: 'Traditionelle deutsche Neujahrs-Glücksbringer auf Tannenzweigen', credit: 'Quelle: Fotograf und Lizenz ergänzen' },
          { file: 'assets/images/de/attire.jpg', kind: 'clothing', motif: 'attire', caption: 'Warme Winterkleidung mit Schal und festlichen Akzenten', alt: 'Winterliche Festkleidung in Tannengrün und Cremetönen', credit: 'Quelle: Fotograf und Lizenz ergänzen' },
          { file: 'assets/images/de/fireworks.jpg', kind: 'decor', motif: 'fireworks', caption: 'Funkelndes Silvesterfeuerwerk über dem Marktplatz', alt: 'Buntes Feuerwerk am dunklen Winterhimmel', credit: 'Quelle: Fotograf und Lizenz ergänzen' }
        ]
      },
      credits: {
        kicker: 'Nachweise',
        title: 'Foto- und Musiknachweise',
        subtitle: 'Bitte ergänze Urheber, Quelle und Lizenz, sobald du eigene Dateien in assets/ ablegst.',
        audioKind: 'Musikstück',
        photoKind: 'Foto'
      }
    },

    /* ----------------------------------------------------------------------
       9. RUSSIAN (ru) — Balalaika
       ---------------------------------------------------------------------- */
    ru: {
      audio: {
        file: 'assets/audio/ru.mp3',
        title: 'Балалайка — Зимняя сказка',
        instruments: 'Балалайка',
        artistCredit: 'Укажите автора и лицензию трека в js/media-data.js',
        synthLabel: 'Играет встроенная мелодия балалайки',
        fileLabel: 'Локальный файл: assets/audio/ru.mp3'
      },
      volumeLabel: 'Громкость',
      gallery: {
        kicker: 'Галерея',
        title: 'Зимний праздник в картинах',
        subtitle: 'Угощения, наряды, украшения и снежные виды. Нажмите на карточку для полноэкранного просмотра.',
        illustrationTag: 'Тематическая иллюстрация',
        closeLabel: 'Закрыть',
        prevLabel: 'Назад',
        nextLabel: 'Вперёд',
        photos: [
          { file: 'assets/images/ru/yolka.jpg', kind: 'decor', motif: 'decor', caption: 'Пышная новогодняя ёлка со стеклянными игрушками', alt: 'Наряженная ёлка с золотыми и рубиновыми шарами и гирляндами', credit: 'Автор: добавьте имя фотографа и лицензию' },
          { file: 'assets/images/ru/mandarins.jpg', kind: 'food', motif: 'food', caption: 'Ароматные мандарины и праздничные сладости', alt: 'Свежие мандарины и еловые ветки на зимнем столе', credit: 'Автор: добавьте имя фотографа и лицензию' },
          { file: 'assets/images/ru/attire.jpg', kind: 'clothing', motif: 'attire', caption: 'Тёплый зимний наряд с традиционным орнаментом', alt: 'Узорчатый зимний платок и праздничная одежда', credit: 'Автор: добавьте имя фотографа и лицензию' },
          { file: 'assets/images/ru/square.jpg', kind: 'landmark', motif: 'landmark', caption: 'Заснеженная праздничная площадь с огнями', alt: 'Вечерняя зимняя площадь, украшенная световыми арками', credit: 'Автор: добавьте имя фотографа и лицензию' },
          { file: 'assets/images/ru/gifts.jpg', kind: 'decor', motif: 'gifts', caption: 'Подарки от Деда Мороза под сияющей ёлкой', alt: 'Красиво упакованные новогодние коробки с золотыми лентами', credit: 'Автор: добавьте имя фотографа и лицензию' }
        ]
      },
      credits: {
        kicker: 'Благодарности',
        title: 'Авторы фото и музыки',
        subtitle: 'После добавления файлов в папку assets/ обновите имена авторов, источники и лицензии.',
        audioKind: 'Музыка',
        photoKind: 'Фото'
      }
    },

    /* ----------------------------------------------------------------------
       10. ARABIC (ar) — Oud & darbuka (STRICTLY CRESCENT-FREE!)
       ---------------------------------------------------------------------- */
    ar: {
      audio: {
        file: 'assets/audio/ar.mp3',
        title: 'العود والدربكة — سهرة العام الجديد',
        instruments: 'عود ودربكة',
        artistCredit: 'أضف اسم الفنان والترخيص في js/media-data.js بعد وضع الملف',
        synthLabel: 'يتم الآن تشغيل لحن العود والدربكة المدمج',
        fileLabel: 'تشغيل الملف المحلي: assets/audio/ar.mp3'
      },
      volumeLabel: 'مستوى الصوت',
      gallery: {
        kicker: 'معرض الصور',
        title: 'ملامح الاحتفال والضيافة',
        subtitle: 'المأكولات والملابس والزينة والمعالم المضيئة. انقر على أي صورة لعرضها بملء الشاشة.',
        illustrationTag: 'رسم زخرفي',
        closeLabel: 'إغلاق',
        prevLabel: 'السابق',
        nextLabel: 'التالي',
        photos: [
          { file: 'assets/images/ar/lanterns.jpg', kind: 'decor', motif: 'lanterns', caption: 'فوانيس هندسية مضيئة تزين الأمسيات الاحتفالية', alt: 'فوانيس معدنية مزخرفة بنجوم هندسية دافئة الإضاءة', credit: 'المصدر: أضف اسم المصوّر والترخيص' },
          { file: 'assets/images/ar/sweets.jpg', kind: 'food', motif: 'food', caption: 'ضيافة الضيوف بالحلويات والتمور والقهوة العربية', alt: 'صينية نحاسية مزخرفة بالتمور والبقلاوة وفناجين القهوة', credit: 'المصدر: أضف اسم المصوّر والترخيص' },
          { file: 'assets/images/ar/attire.jpg', kind: 'clothing', motif: 'attire', caption: 'أزياء تقليدية فاخرة بتطريزات ذهبية دقيقة', alt: 'منسوجات عربية تقليدية مزينة بخيوط ذهبية وألوان هادئة', credit: 'المصدر: أضف اسم المصوّر والترخيص' },
          { file: 'assets/images/ar/geometry.jpg', kind: 'decor', motif: 'geometry', caption: 'فسيفساء هندسية بنجوم ثمانية متناسقة', alt: 'بلاط هندسي إسلامي متناظر باللون الفيروزي والذهبي', credit: 'المصدر: أضف اسم المصوّر والترخيص' },
          { file: 'assets/images/ar/courtyard.jpg', kind: 'landmark', motif: 'landmark', caption: 'فناء عربي مضاء تحت سماء صافية مرصعة بالنجوم', alt: 'ساحة معمارية مضاءة بأقواس زخرفية تحت سماء ليلية صافية', credit: 'المصدر: أضف اسم المصوّر والترخيص' }
        ]
      },
      credits: {
        kicker: 'الاعتمادات والمصادر',
        title: 'حقوق الصور والموسيقى',
        subtitle: 'عند إضافة ملفاتك المرخصة داخل مجلد assets/، حدّث اسم المصوّر أو الفنان والترخيص هنا.',
        audioKind: 'مقطوعة موسيقية',
        photoKind: 'صورة'
      }
    }
  };
})();
