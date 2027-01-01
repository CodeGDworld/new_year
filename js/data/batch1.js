/* ==========================================================================
   data/batch1.js — Complete localized data for Hindi (hi), Japanese (ja), Chinese (zh)
   Every visible string, honorific, button, cultural note & fortune is in-language.
   ========================================================================== */
(function () {
  'use strict';
  var NY = window.NY2027;

  /* ------------------------------------------------------------------------
     1. HINDI (hi)
     ------------------------------------------------------------------------ */
  NY.languages.hi = {
    code: 'hi',
    dir: 'ltr',
    englishName: 'Hindi',
    nativeName: 'हिन्दी',
    cardFont: "'Noto Sans Devanagari', sans-serif",
    layoutClass: 'layout-framed',
    googleFontsUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;600;700&family=Tiro+Devanagari+Hindi:ital@0;1&family=Yatra+One&display=swap',
    yearLabel: 'नव वर्ष 2027',
    greeting: 'नव वर्ष की हार्दिक शुभकामनाएँ',
    personalGreeting: '{name} जी, आपको नव वर्ष की हार्दिक शुभकामनाएँ!',
    personalSubtitle: 'आपके लिए 2027 उजाले, खुशियाँ और अनगिनत मंगल पल लेकर आए।',
    wish: 'यह नया वर्ष आपके जीवन में दीपों की तरह उजास, गेंदे के फूलों जैसी ताज़गी और अपार सुख-समृद्धि लेकर आए। हर नया दिन आपके लिए प्रेम, स्वास्थ्य और सफलता का संदेश लाए।',
    ambientMode: 'marigolds',
    ambientColors: ['#ff9d1c', '#ffd147', '#e62e7b', '#ffb84d'],
    burst: { colors: ['#ff9d1c', '#ffd76a', '#e82e78', '#fff2c2'], shape: 'petal', speed: 8.5 },
    ui: {
      back: 'वापस जाएँ',
      musicOff: 'संगीत: बंद',
      musicOn: 'संगीत: चालू',
      changeName: 'नाम बदलें',
      exploreFeature: 'दीपक जलाएँ',
      copyLink: 'लिंक कॉपी करें',
      downloadCard: 'कार्ड डाउनलोड करें',
      copiedToast: 'शुभकामना लिंक कॉपी हो गया!',
      copyFallbackToast: 'ऊपर दिया गया लिंक चुनकर कॉपी करें।',
      downloadedToast: 'आपका शुभकामना कार्ड डाउनलोड हो रहा है!',
      musicStartedToast: 'मधुर संगीत शुरू हुआ।',
      musicStoppedToast: 'संगीत बंद किया गया।',
      nameUpdatedToast: '{name} जी के लिए शुभकामना तैयार है!',
      nameClearedToast: 'सामान्य शुभकामना दिखाई जा रही है।',
      footerNote: '2027 की मंगल शुभकामनाएँ · आपके ब्राउज़र में सुरक्षित रूप से निर्मित'
    },
    modal: {
      title: 'आपका शुभ नाम क्या है?',
      subtitle: 'अपना नाम लिखें ताकि हम आपको नाम सहित नव वर्ष की शुभकामना और रंगोली आशीर्वाद दे सकें।',
      placeholder: 'जैसे: आरव, प्रिया, या किसी भी लिपि में नाम',
      submit: 'शुभकामना देखें',
      skip: 'अभी छोड़ें'
    },
    feature: {
      kicker: 'दीप और रंगोली',
      title: 'दीपक जलाएँ और रंगोली खिलाएँ',
      subtitle: 'हर दीपक को एक-एक करके छुएँ या कीबोर्ड से चुनें। सभी 6 दीपक जलते ही आपके लिए भव्य रंगोली खिल उठेगी।',
      diyaAria: 'दीपक {n} जलाएँ',
      progress: '{done} / {total} दीपक जले',
      completeMsg: '{name} जी, रंगोली खिल उठी है! आपका 2027 मंगलमय हो।',
      completeGeneral: 'रंगोली खिल उठी है! आपका 2027 मंगलमय हो।',
      resetBtn: 'फिर से जलाएँ',
      lightAllBtn: 'सभी दीपक जलाएँ',
      centerLabel: 'शुभ 2027'
    },
    culture: {
      kicker: 'हमारी परंपरा',
      title: 'उत्सव, दीप और रंगोली',
      body: 'भारत भर में नए वर्ष का स्वागत घर के आँगन में रंगोली सजाकर, गेंदे के तोरण बाँधकर, दीप जलाकर और परिवार व मित्रों के साथ मिठाइयाँ बाँटकर किया जाता है।',
      dateNote: 'सांस्कृतिक जानकारी: 1 जनवरी के साथ-साथ पारंपरिक भारतीय नव वर्ष अलग-अलग क्षेत्रों में अलग तिथियों पर मनाया जाता है—जैसे चैत्र शुक्ल प्रतिपदा (गुड़ी पड़वा, उगादि, नवरेह) तथा बैसाखी, विशु, पुथांडु और दीपावली के समय।'
    },
    share: {
      kicker: 'व्यक्तिगत संदेश',
      title: 'किसी प्रियजन के लिए लिंक बनाएँ',
      subtitle: 'प्राप्तकर्ता का नाम लिखें, लिंक कॉपी करें या सुंदर PNG कार्ड डाउनलोड कर भेजें।',
      inputLabel: 'प्राप्तकर्ता का नाम',
      placeholder: 'प्राप्तकर्ता का नाम लिखें...',
      applyBtn: 'लागू करें'
    }
  };

  /* ------------------------------------------------------------------------
     2. JAPANESE (ja)
     ------------------------------------------------------------------------ */
  NY.languages.ja = {
    code: 'ja',
    dir: 'ltr',
    englishName: 'Japanese',
    nativeName: '日本語',
    cardFont: "'Noto Serif JP', serif",
    layoutClass: 'layout-framed',
    googleFontsUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&family=Noto+Serif+JP:wght@500;700&family=Shippori+Mincho:wght@600;800&display=swap',
    yearLabel: '2027年・元旦',
    greeting: '明けましておめでとうございます',
    personalGreeting: '{name}さん、明けましておめでとうございます！',
    personalSubtitle: '2027年が{name}さんにとって穏やかで幸多き一年となりますように。',
    wish: '初日の出のように希望にあふれ、皆様の毎日が健やかで笑顔に包まれますよう心よりお祈り申し上げます。本年もどうぞよろしくお願いいたします。',
    ambientMode: 'sakura',
    ambientColors: ['#f4b6c2', '#ffd8e0', '#d94c57', '#fff2f4'],
    burst: { colors: ['#d62832', '#ffffff', '#f4b6c2', '#e8c47c'], shape: 'petal', speed: 7.4 },
    ui: {
      back: '戻る',
      musicOff: '音楽：オフ',
      musicOn: '音楽：オン',
      changeName: '名前を変更',
      exploreFeature: 'おみくじと鐘へ',
      copyLink: 'リンクをコピー',
      downloadCard: 'カードを保存',
      copiedToast: 'お祝いリンクをコピーしました！',
      copyFallbackToast: '表示されたリンクをコピーしてください。',
      downloadedToast: '年賀カードを保存しています。',
      musicStartedToast: '穏やかな和の旋律を再生しています。',
      musicStoppedToast: '音楽を停止しました。',
      nameUpdatedToast: '{name}さんへのお祝いに更新しました！',
      nameClearedToast: '一般的な新年の挨拶を表示しています。',
      footerNote: '2027年 新春のお慶び · プライバシーに配慮したローカル生成'
    },
    modal: {
      title: 'お名前をお聞かせください',
      subtitle: 'お名前を入力いただくと、おみくじと新年のご挨拶にお名前をお入れします。',
      placeholder: '例：さくら、Ken、お好きな文字でどうぞ',
      submit: 'お祝いを開く',
      skip: 'スキップ'
    },
    feature: {
      kicker: '初詣の体験',
      title: 'おみくじを引き、除夜の鐘をつく',
      subtitle: '2027年の運勢を記したおみくじを引き、清らかな鐘の音で新しい年を迎えましょう。',
      drawBtn: 'おみくじを引く',
      slipFor: '{name}さんの運勢',
      slipGeneral: 'あなたの新年の運勢',
      bellBtnAria: '鐘をつく',
      bellHint: '鐘を押して音を鳴らす',
      bellCount: '鐘の音：{count} 回',
      bellBlessing: '澄んだ鐘の音が2027年の平穏を運びます。',
      fortunes: [
        { rank: '大吉', text: '願い事が思いのほか早く実る年。新しい挑戦が大きな実りと良いご縁を呼びます。' },
        { rank: '中吉', text: '焦らず一歩ずつ進むことで道が大きく開けます。周囲への感謝が幸運の鍵です。' },
        { rank: '吉', text: '穏やかで心豊かな日々が続きます。季節の移ろいを楽しむことで活力が満ちます。' },
        { rank: '小吉', text: '小さな工夫や優しい言葉が嬉しい出来事を引き寄せます。笑顔を大切に。' },
        { rank: '大吉', text: '初日の出のように希望が満ちあふれています。健康と学びに素晴らしい追い風です。' }
      ]
    },
    culture: {
      kicker: '日本の正月',
      title: 'お正月・初詣・おせち料理',
      body: '日本では門松や鏡餅を飾って年神様を迎え、大晦日に除夜の鐘を108回ついて心を清めます。元旦には初日の出を拝み、家族でおせち料理やお雑煮を囲んで新年の健康と幸福を願います。',
      dateNote: '豆知識：現在の日本の正月は新暦の1月1日〜3日（三が日）に盛大に祝われます。'
    },
    share: {
      kicker: '年賀メッセージ',
      title: '大切な方へリンクを贈る',
      subtitle: 'お名前を入れてURLをコピーするか、年賀状画像（PNG）として保存できます。',
      inputLabel: 'お相手のお名前',
      placeholder: 'お名前を入力してください...',
      applyBtn: '反映する'
    }
  };

  /* ------------------------------------------------------------------------
     3. CHINESE (zh)
     ------------------------------------------------------------------------ */
  NY.languages.zh = {
    code: 'zh',
    dir: 'ltr',
    englishName: 'Chinese',
    nativeName: '中文',
    cardFont: "'Noto Serif SC', serif",
    layoutClass: 'layout-editorial',
    googleFontsUrl: 'https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&family=Noto+Sans+SC:wght@400;500;700&family=Noto+Serif+SC:wght@600;700&display=swap',
    yearLabel: '2027 新年大吉',
    greeting: '新年快乐',
    personalGreeting: '{name}，祝你新年快乐！',
    personalSubtitle: '愿 2027 年带给{name}满满的平安、喜乐与好运。',
    wish: '愿新的一年红红火火、万事顺意。家人平安健康，事业蒸蒸日上，每一天都如灯火般温暖明亮，心想事成！',
    ambientMode: 'embers',
    ambientColors: ['#f6c453', '#ff8c42', '#ffd984', '#e03131'],
    burst: { colors: ['#f6c453', '#e02424', '#ffe79e', '#ff8744'], shape: 'star', speed: 8.6 },
    ui: {
      back: '返回',
      musicOff: '音乐：关',
      musicOn: '音乐：开',
      changeName: '更改姓名',
      exploreFeature: '拉开春联 · 放灯',
      copyLink: '复制链接',
      downloadCard: '下载贺卡',
      copiedToast: '祝福链接已复制！',
      copyFallbackToast: '请手动复制上方显示的链接。',
      downloadedToast: '正在下载您的新年贺卡。',
      musicStartedToast: '已开启轻柔国风旋律。',
      musicStoppedToast: '音乐已关闭。',
      nameUpdatedToast: '已为 {name} 更新专属祝福！',
      nameClearedToast: '已切换为通用新年祝福。',
      footerNote: '恭贺 2027 新禧 · 纯前端本地运行，保护隐私'
    },
    modal: {
      title: '请问怎么称呼您？',
      subtitle: '输入姓名后，我们将为您呈上专属祝福，并写在祈愿天灯上。',
      placeholder: '例如：林晓、明轩，支持任意文字',
      submit: '开启祝福',
      skip: '跳过'
    },
    feature: {
      kicker: '福运与天灯',
      title: '拉开吉祥卷轴，放飞祈愿天灯',
      subtitle: '点击或按回车展开四幅新年吉言卷轴，再写下心愿，放飞承载着祝福的孔明灯。',
      scrollWords: ['吉祥如意', '平安喜乐', '万事顺意', '财源广进'],
      scrollStatus: '已展开 {done} / {total} 幅卷轴',
      scrollComplete: '四福齐聚！祝{name}新岁大吉，前程似锦！',
      scrollCompleteGeneral: '四福齐聚！祝您新岁大吉，前程似锦！',
      wishPlaceholder: '写下你的 2027 新年心愿...',
      wishDefault: '平安喜乐，心想事成',
      releaseBtn: '放飞天灯',
      lanternReleased: '天灯已载着「{wish}」缓缓升空！',
      lanternNamePrefix: '祈愿：'
    },
    culture: {
      kicker: '年俗文化',
      title: '春联、灯笼与团圆暖意',
      body: '新年期间，人们喜欢张贴红彤彤的春联与剪纸窗花，挂起寓意团圆红火的灯笼，与亲友相聚守岁、互道祝福，也通过放飞祈愿天灯寄托对未来一年的美好期盼。',
      dateNote: '温馨提示：除了公历 1 月 1 日元旦外，中国传统农历新年（春节）在每年农历正月初一——2027 年春节为公历 2 月 6 日（羊年）。'
    },
    share: {
      kicker: '定制祝福',
      title: '生成专属新年祝福链接',
      subtitle: '输入收礼人姓名，一键复制链接或下载精美 PNG 贺卡分享给亲友。',
      inputLabel: '收礼人姓名',
      placeholder: '输入姓名...',
      applyBtn: '应用姓名'
    }
  };
})();
