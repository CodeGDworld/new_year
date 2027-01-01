/* ==========================================================================
   host-data.js — Famous Festive Songs & Original Fictional Star Virtual Hosts
   - Zero invented YouTube URLs/IDs, zero copied lyrics.
   - Suggestions marked clearly where no single universal song exists.
   - All 10 hosts are original fictional adult characters clearly labeled as
     virtual hosts / virtual assistants.
   ========================================================================== */
(function () {
  'use strict';
  var NY = window.NY2027;

  NY.hostData = {
    /* ----------------------------------------------------------------------
       1. HINDI — Anaya (अनाया)
       ---------------------------------------------------------------------- */
    hi: {
      songSection: { kicker: 'प्रसिद्ध उत्सव गीत', title: 'नव वर्ष का विशेष गीत', subtitle: 'जब आप यह गीत चलाएँगे, तो पृष्ठभूमि संगीत अपने-आप रुक जाएगा।' },
      song: {
        title: '“ओल्ड लैंग साइन” (हिन्दी रूपांतरण) / क्षेत्रीय नव वर्ष लोकगीत',
        badge: 'सुझाव — निश्चित एकल गीत नहीं',
        uncertain: true,
        description: 'भारत में अनेक क्षेत्रीय नव वर्ष मनाए जाते हैं, इसलिए 1 जनवरी के लिए कोई एक सर्वमान्य पारंपरिक गीत नहीं है। आप अपने पसंदीदा लाइसेंस प्राप्त उत्सव गीत को यहाँ जोड़ सकते हैं। गीत के बोल कॉपी नहीं किए गए हैं।',
        file: 'assets/songs/hi.mp3',
        youtubeId: '',
        playLabel: 'गीत चलाएँ',
        pauseLabel: 'गीत रोकें',
        resumeBgLabel: 'पृष्ठभूमि संगीत फिर चलाएँ',
        missingMsg: 'स्थानीय गीत फ़ाइल अभी उपलब्ध नहीं है। assets/songs/hi.mp3 रखें या js/host-data.js में आधिकारिक YouTube आईडी जोड़ें। गीत चलते ही पृष्ठभूमि संगीत रुक जाएगा।'
      },
      hostSection: { kicker: 'स्टार वर्चुअल होस्ट', title: 'मिलिए अनाया से', subtitle: 'आपकी काल्पनिक, डिजिटल उत्सव होस्ट — नाम सहित स्वागत, गीत परिचय और आपके सवालों के लिए।' },
      host: {
        name: 'अनाया',
        role: 'वर्चुअल होस्ट · एआई सहायक',
        badge: 'वर्चुअल होस्ट',
        locale: 'hi-IN',
        persona: 'उत्साही, गरिमामय और बेहद मिलनसार अंदाज़ में आपका स्वागत करती है।',
        voiceOn: 'आवाज़: चालू',
        voiceOff: 'आवाज़: बंद',
        replayBtn: 'स्टेज एंट्री फिर देखें',
        placeholder: 'अनाया से कुछ पूछें...',
        sendBtn: 'भेजें',
        disclaimer: 'सूचना: अनाया एक पूरी तरह काल्पनिक वर्चुअल होस्ट है (किसी वास्तविक व्यक्ति पर आधारित नहीं)। उत्तर बिना सर्वर के पहले से तैयार किए गए हैं।',
        greetingPersonal: 'नमस्ते {name} जी! मैं आपकी वर्चुअल होस्ट अनाया हूँ। नव वर्ष 2027 की ढेरों शुभकामनाएँ! मंच की रोशनी में आपका हार्दिक स्वागत है!',
        greetingGeneral: 'नमस्ते! मैं आपकी वर्चुअल होस्ट अनाया हूँ। नव वर्ष 2027 की ढेरों शुभकामनाएँ! मंच पर आपका स्वागत है!',
        fallbackReply: 'बहुत प्यारा सवाल है! आप नीचे बने बटन से प्रसिद्ध गीत, भारतीय परंपराएँ, दीपक-रंगोली गतिविधि या शुभकामना कार्ड के बारे में पूछ सकते हैं।',
        chips: [
          { label: 'गीत के बारे में', keys: ['गीत', 'song', 'गाना', 'music'], reply: 'भारत में एक ही 1 जनवरी गीत सर्वमान्य नहीं है, इसलिए मैंने एक सुरक्षित सुझाव दिया है और उसे "अनिश्चित" चिह्नित किया है। गीत चलाते समय पृष्ठभूमि का सितार-तबला संगीत रुक जाएगा।' },
          { label: 'नव वर्ष परंपरा', keys: ['परंपरा', 'custom', 'culture', 'रंगोली'], reply: 'भारत में आँगन में रंगोली बनाना, गेंदे के तोरण सजाना, दीपक जलाना और मिठाइयाँ बाँटना शुभ माना जाता है। क्षेत्रीय नव वर्ष चैत्र, बैसाखी, उगादि आदि पर भी मनाए जाते हैं।' },
          { label: 'इस पेज का गाइड', keys: ['गाइड', 'guide', 'help', 'कैसे', 'feature'], reply: 'सबसे पहले ऊपर दिए गए 6 दीपक जलाकर रंगोली खिलाएँ! फिर फोटो गैलरी देखें, नीचे अपना नाम बदलें और अपना 2027 ग्रीटिंग कार्ड PNG रूप में डाउनलोड करें।' },
          { label: 'मेरी शुभकामना', keys: ['wish', 'शुभकामना', 'blessing', '2027'], reply: 'मैं कामना करती हूँ कि 2027 आपके जीवन में स्वास्थ्य, उजाला, हँसी और नई सफलताओं की बहार लेकर आए!' }
        ]
      }
    },

    /* ----------------------------------------------------------------------
       2. ENGLISH — Grace
       ---------------------------------------------------------------------- */
    en: {
      songSection: { kicker: 'Famous Festive Song', title: 'New Year’s Classic Anthem', subtitle: 'Background music automatically pauses while the festive song plays.' },
      song: {
        title: '“Auld Lang Syne”',
        badge: 'Classic Traditional Song (Public Domain)',
        uncertain: false,
        description: 'Based on the poem by Robert Burns paired with a traditional Scottish melody, “Auld Lang Syne” is sung across the English-speaking world at the stroke of midnight to celebrate friendship and new beginnings. No lyrics are reproduced here.',
        file: 'assets/songs/en.mp3',
        youtubeId: '',
        playLabel: 'Play song',
        pauseLabel: 'Pause song',
        resumeBgLabel: 'Resume background music',
        missingMsg: 'Place a licensed recording at assets/songs/en.mp3 or add an official YouTube video ID in js/host-data.js. Background music pauses automatically during playback.'
      },
      hostSection: { kicker: 'Star Virtual Host', title: 'Meet Grace', subtitle: 'An original fictional virtual host welcoming you to our 2027 midnight celebration.' },
      host: {
        name: 'Grace',
        role: 'Virtual Host · AI Assistant',
        badge: 'Virtual Host',
        locale: 'en-US',
        persona: 'Charismatic, warm, and witty—bringing live midnight-broadcast glamour to your screen.',
        voiceOn: 'Voice: On',
        voiceOff: 'Voice: Off',
        replayBtn: 'Replay entrance',
        placeholder: 'Ask Grace about the song, customs, or page...',
        sendBtn: 'Send',
        disclaimer: 'Note: Grace is a completely fictional virtual host, not modeled on any real person. Responses run locally using ready-made answers.',
        greetingPersonal: 'Ladies and gentlemen—and especially {name}! I’m Grace, your virtual host. Happy New Year 2027! What a thrill to celebrate this sparkling night with you!',
        greetingGeneral: 'Welcome to the stage! I’m Grace, your virtual host. Happy New Year 2027! Ready for spotlights, confetti, and a brand-new year?',
        fallbackReply: 'Lovely question! Tap a quick chip below to ask me about “Auld Lang Syne,” New Year traditions, the fireworks & resolution card, or sharing your personalized link.',
        chips: [
          { label: 'Famous song', keys: ['song', 'auld', 'music', 'sing'], reply: 'Our featured classic is “Auld Lang Syne”—the beloved midnight farewell to the old year. When you play a licensed recording or official embed below, the background music pauses automatically.' },
          { label: 'Traditions', keys: ['tradition', 'custom', 'culture', 'midnight'], reply: 'English-speaking New Year’s Eve traditions include the ten-second countdown at midnight, dazzling fireworks, toasts with friends, and writing hopeful resolutions for 2027.' },
          { label: 'Page guide', keys: ['guide', 'help', 'feature', 'how', 'card'], reply: 'Scroll down to watch the live countdown, click the sky pad to launch fireworks, seal your 2027 resolution card, browse the gallery, and download your personalized PNG greeting card.' },
          { label: '2027 Wish', keys: ['wish', '2027', 'happy', 'blessing'], reply: 'Here’s to calm mornings, bold adventures, warm laughter, and golden memories all through 2027!' }
        ]
      }
    },

    /* ----------------------------------------------------------------------
       3. JAPANESE — Hana (ハナ)
       ---------------------------------------------------------------------- */
    ja: {
      songSection: { kicker: '定番のお正月ソング', title: '新年の名曲', subtitle: 'この曲を再生している間は、BGMが自動的に一時停止します。' },
      song: {
        title: '「一月一日（いちがつついたち）」',
        badge: '日本の伝統的な正月唱歌',
        uncertain: false,
        description: '明治時代から親しまれている代表的なお正月の歌です。清々しい元旦の朝と新しい年の希望を象徴する一曲として広く知られています。歌詞の転載は行っていません。',
        file: 'assets/songs/ja.mp3',
        youtubeId: '',
        playLabel: '曲を再生',
        pauseLabel: '一時停止',
        resumeBgLabel: 'BGMを再開',
        missingMsg: 'ライセンス済みの音源を assets/songs/ja.mp3 に配置するか、js/host-data.js に公式YouTube IDを設定してください。再生中はBGMが自動停止します。'
      },
      hostSection: { kicker: 'スター・バーチャルホスト', title: 'ハナがご案内します', subtitle: 'オリジナル架空のバーチャル司会者が、新年のご挨拶と文化をご紹介します。' },
      host: {
        name: 'ハナ',
        role: 'バーチャルホスト・AIアシスタント',
        badge: 'バーチャルホスト',
        locale: 'ja-JP',
        persona: '華やかで上品、そして親しみやすいお正月特番スタイルの司会者です。',
        voiceOn: '音声：オン',
        voiceOff: '音声：オフ',
        replayBtn: '登場演出を再生',
        placeholder: 'ハナに質問してみましょう...',
        sendBtn: '送信',
        disclaimer: 'ご注意：ハナは完全に架空のバーチャルホストであり、実在の人物とは無関係です。回答はサーバーを使わずローカルに準備された内容です。',
        greetingPersonal: '{name}さん、明けましておめでとうございます！バーチャルホストのハナです。2027年が華やかで実りある一年になりますように！',
        greetingGeneral: '明けましておめでとうございます！バーチャルホストのハナです。新春ステージへようこそお越しくださいました！',
        fallbackReply: 'ご質問ありがとうございます！下のボタンから「一月一日」や初詣の風習、おみくじと鐘の楽しみ方などを気軽にお聞きくださいね。',
        chips: [
          { label: '名曲の紹介', keys: ['曲', '歌', '一月一日', 'song'], reply: '定番ソングは「一月一日」です。元旦の清らかな空気を感じさせる伝統曲ですよ。下のプレイヤーから音源を再生すると、BGMが自動で一時停止します。' },
          { label: 'お正月の風習', keys: ['風習', '文化', '正月', 'custom'], reply: '門松を飾り、除夜の鐘を108回ついて年を越します。三が日は初詣に出かけ、おせち料理やお雑煮で家族の健康と幸福を祈ります。' },
          { label: '楽しみ方', keys: ['ガイド', '使い方', 'おみくじ', 'guide'], reply: 'おみくじを引いて2027年の運勢を占い、鐘をついてみてください。写真ギャラリーや年賀カードの画像保存機能もぜひお試しくださいね。' },
          { label: '新年の願い', keys: ['願い', '2027', 'wish'], reply: '初日の出のように明るく、穏やかな笑顔に満ちた素晴らしい2027年をお過ごしください！' }
        ]
      }
    },

    /* ----------------------------------------------------------------------
       4. KOREAN — Sora (소라)
       ---------------------------------------------------------------------- */
    ko: {
      songSection: { kicker: '대표 명절 노래', title: '한국의 새해 동요', subtitle: '노래를 재생하는 동안 배경 음악은 자동으로 잠시 멈춥니다.' },
      song: {
        title: '「까치 까치 설날」 (설날)',
        badge: '전통 새해 노래',
        uncertain: false,
        description: '윤극영이 작사·작곡한 사랑받는 설날 대표 노래로, 세배와 떡국, 설빔을 기다리던 따뜻한 명절의 정서를 담고 있습니다. 가사는 저작권 보호를 위해 표시하지 않습니다.',
        file: 'assets/songs/ko.mp3',
        youtubeId: '',
        playLabel: '노래 재생',
        pauseLabel: '일시정지',
        resumeBgLabel: '배경 음악 다시 듣기',
        missingMsg: '라이선스가 확인된 음원을 assets/songs/ko.mp3에 넣거나 js/host-data.js에 공식 YouTube ID를 등록해 주세요. 재생 시 배경 음악이 자동으로 멈춥니다.'
      },
      hostSection: { kicker: '스타 버추얼 호스트', title: '소라를 만나보세요', subtitle: '오리지널 가상 MC 소라가 새해 인사와 명절 문화를 들려드립니다.' },
      host: {
        name: '소라',
        role: '버추얼 호스트 · AI 어시스턴트',
        badge: '버추얼 호스트',
        locale: 'ko-KR',
        persona: '발랄하고 단아하며 따뜻한 에너지로 무대를 빛내는 명절 특집 MC입니다.',
        voiceOn: '음성: 켜짐',
        voiceOff: '음성: 꺼짐',
        replayBtn: '등장 다시 보기',
        placeholder: '소라에게 무엇이든 물어보세요...',
        sendBtn: '보내기',
        disclaimer: '안내: 소라는 실존 인물과 무관한 완전 가상의 버추얼 호스트이며, 모든 답변은 서버 없이 미리 준비된 내용으로 동작합니다.',
        greetingPersonal: '{name}님, 새해 복 많이 받으세요! 버추얼 호스트 소라입니다. 빛나는 2027년 새해 무대에 모시게 되어 정말 기뻐요!',
        greetingGeneral: '새해 복 많이 받으세요! 여러분의 버추얼 호스트 소라입니다. 2027년 특집 무대에 오신 것을 환영합니다!',
        fallbackReply: '반가운 질문이에요! 아래 추천 버튼을 눌러 노래 소개, 설날 풍습, 복주머니와 떡국 체험 방법을 확인해 보세요.',
        chips: [
          { label: '유명한 노래', keys: ['노래', '까치', 'song', '음악'], reply: '이번 무대의 추천곡은 온 국민에게 사랑받는 「까치 까치 설날」입니다. 노래를 재생하면 배경의 가야금 음악은 자동으로 멈춰요.' },
          { label: '설날 문화', keys: ['문화', '풍습', '설날', 'custom'], reply: '한복을 곱게 차려입고 세배를 올리며 덕담을 나눈 뒤 떡국을 먹습니다. 2027년 음력 설날은 2월 6일이에요!' },
          { label: '이용 안내', keys: ['안내', '방법', '복주머니', 'guide'], reply: '아래에서 복주머니를 열어 덕담을 확인하고, 떡국에 고명을 올려 완성해 보세요. 완성된 새해 카드도 PNG로 저장할 수 있어요.' },
          { label: '새해 덕담', keys: ['덕담', '소원', '2027', 'wish'], reply: '올해는 건강과 평안, 반가운 소식이 가득 찾아오는 복된 2027년이 되시길 진심으로 응원합니다!' }
        ]
      }
    },

    /* ----------------------------------------------------------------------
       5. CHINESE — Mei (梅)
       ---------------------------------------------------------------------- */
    zh: {
      songSection: { kicker: '经典贺岁歌曲', title: '新春代表曲目', subtitle: '播放贺岁歌曲时，背景音乐会自动暂停。' },
      song: {
        title: '《恭喜恭喜》',
        badge: '经典新春贺岁歌',
        uncertain: false,
        description: '广为传唱的华语新春经典歌曲，旋律欢快喜庆，常在新年与春节期间响起，传递彼此最真诚的祝愿。为尊重版权，此处不刊载歌词。',
        file: 'assets/songs/zh.mp3',
        youtubeId: '',
        playLabel: '播放歌曲',
        pauseLabel: '暂停播放',
        resumeBgLabel: '恢复背景音乐',
        missingMsg: '请将正版授权音频放在 assets/songs/zh.mp3，或在 js/host-data.js 中填写官方 YouTube 视频 ID。播放时背景音乐会自动暂停。'
      },
      hostSection: { kicker: '星光虚拟主持', title: '欢迎光临 — 梅', subtitle: '原创虚构的春晚风虚拟主持人，为您送上专属祝福与文化导览。' },
      host: {
        name: '梅',
        role: '虚拟主持人 · AI 助手',
        badge: '虚拟主持人',
        locale: 'zh-CN',
        persona: '端庄大气、笑容温暖、富有舞台感染力的新春盛典主持人。',
        voiceOn: '语音：开',
        voiceOff: '语音：关',
        replayBtn: '重播登场',
        placeholder: '向梅提问歌曲、年俗或玩法...',
        sendBtn: '发送',
        disclaimer: '提示：梅为完全原创的虚构虚拟主持人，与任何真实人物无关；对话在本地运行，无需服务器。',
        greetingPersonal: '{name}，新年快乐！我是您的虚拟主持人梅，很高兴在 2027 新春舞台与您相逢，祝您阖家幸福、万事顺意！',
        greetingGeneral: '各位朋友新年好！我是虚拟主持人梅，欢迎来到 2027 新春盛典舞台！',
        fallbackReply: '感谢提问！您可以点击下方快捷按钮，了解《恭喜恭喜》、新春年俗、卷轴与放天灯互动以及贺卡下载方式。',
        chips: [
          { label: '贺岁金曲', keys: ['歌', '恭喜', 'song', '音乐'], reply: '今天为您推荐的是欢快喜庆的经典贺岁曲《恭喜恭喜》！播放授权音频或官方嵌播时，背景古筝音乐会自动暂停。' },
          { label: '年俗文化', keys: ['年俗', '春节', '文化', 'custom'], reply: '贴春联、剪窗花、挂灯笼和吃团圆饺子都是经典习俗。2027 年农历正月初一（春节）是公历 2 月 6 日（羊年）。' },
          { label: '互动导览', keys: ['怎么玩', '导览', '天灯', 'guide'], reply: '往下滚动即可展开四幅吉祥卷轴、写下心愿放飞天灯、欣赏新春图集，并下载专属 2027 贺卡。' },
          { label: '新年祝福', keys: ['祝福', '2027', 'wish'], reply: '祝您 2027 年红红火火、平安顺遂、所愿皆成真！' }
        ]
      }
    },

    /* ----------------------------------------------------------------------
       6. SPANISH — Lucía
       ---------------------------------------------------------------------- */
    es: {
      songSection: { kicker: 'Canción famosa', title: 'El himno de la Nochevieja', subtitle: 'La música de fondo se pausa automáticamente al reproducir la canción.' },
      song: {
        title: '«Un año más»',
        badge: 'Clásico español de Fin de Año',
        uncertain: false,
        description: 'Popularizada en España en los años 80, esta canción se ha convertido en todo un símbolo de la Nochevieja en la Puerta del Sol de Madrid. No se incluyen letras por derechos de autor.',
        file: 'assets/songs/es.mp3',
        youtubeId: '',
        playLabel: 'Reproducir canción',
        pauseLabel: 'Pausar canción',
        resumeBgLabel: 'Reanudar música de fondo',
        missingMsg: 'Coloca un archivo con licencia en assets/songs/es.mp3 o añade un ID oficial de YouTube en js/host-data.js. La música de fondo se pausará al reproducirla.'
      },
      hostSection: { kicker: 'Presentadora virtual', title: 'Conoce a Lucía', subtitle: 'Una presentadora ficticia llena de ritmo y alegría para despedir el año por todo lo alto.' },
      host: {
        name: 'Lucía',
        role: 'Presentadora virtual · Asistente IA',
        badge: 'Presentadora virtual',
        locale: 'es-ES',
        persona: 'Luminosa, espontánea y elegante, como la estrella de una gala televisiva de Nochevieja.',
        voiceOn: 'Voz: Sí',
        voiceOff: 'Voz: No',
        replayBtn: 'Repetir entrada',
        placeholder: 'Pregúntale a Lucía sobre la gala...',
        sendBtn: 'Enviar',
        disclaimer: 'Aviso: Lucía es un personaje ficticio y una presentadora virtual; no representa a ninguna persona real. Responde de forma local sin servidor.',
        greetingPersonal: '¡Buenas noches y feliz 2027, {name}! Soy Lucía, tu presentadora virtual. ¡Qué lujo celebrar las doce campanadas contigo!',
        greetingGeneral: '¡Hola y feliz Año Nuevo 2027! Soy Lucía, tu presentadora virtual. ¡Que empiece la gala!',
        fallbackReply: '¡Qué buena pregunta! Usa los botones rápidos para conocer «Un año más», las doce uvas, la galería o cómo compartir tu tarjeta.',
        chips: [
          { label: 'Canción famosa', keys: ['canción', 'song', 'año más', 'música'], reply: 'El gran clásico español es «Un año más», inseparable de la noche en la Puerta del Sol. Cuando suene, pausaremos la guitarra de fondo automáticamente.' },
          { label: 'Tradición', keys: ['tradición', 'uvas', 'custom', 'cultura'], reply: 'En España comemos doce uvas verdes, una por cada campanada de medianoche, para atraer suerte en los doce meses del año.' },
          { label: 'Guía de la página', keys: ['guía', 'ayuda', 'cómo', 'guide'], reply: 'Más abajo puedes seguir las campanadas con las 12 uvas, abrir la galería a pantalla completa y descargar tu tarjeta PNG personalizada.' },
          { label: 'Brindis 2027', keys: ['deseo', 'brindis', '2027', 'wish'], reply: '¡Por un 2027 cargado de salud, alegría, abrazos verdaderos y sueños cumplidos!' }
        ]
      }
    },

    /* ----------------------------------------------------------------------
       7. FRENCH — Camille
       ---------------------------------------------------------------------- */
    fr: {
      songSection: { kicker: 'Chanson emblématique', title: 'Mélodie du Nouvel An', subtitle: 'La musique d’ambiance se met en pause pendant la chanson.' },
      song: {
        title: '« Ce n’est qu’un au revoir » (adaptation d’Auld Lang Syne)',
        badge: 'Suggestion — pas d’hymne unique',
        uncertain: true,
        description: 'En France, il n’existe pas une unique chanson populaire universelle pour le 1er janvier. « Ce n’est qu’un au revoir » est souvent citée pour saluer l’année écoulée, aux côtés de airs festifs du Réveillon. Aucune parole n’est reproduite.',
        file: 'assets/songs/fr.mp3',
        youtubeId: '',
        playLabel: 'Lire la chanson',
        pauseLabel: 'Mettre en pause',
        resumeBgLabel: 'Relancer l’ambiance',
        missingMsg: 'Ajoutez un fichier sous licence dans assets/songs/fr.mp3 ou un identifiant YouTube officiel dans js/host-data.js. La musique de fond se coupera automatiquement.'
      },
      hostSection: { kicker: 'Animatrice virtuelle', title: 'Rencontrez Camille', subtitle: 'Une animatrice fictive au charme parisien pour présenter votre soirée 2027.' },
      host: {
        name: 'Camille',
        role: 'Animatrice virtuelle · Assistante IA',
        badge: 'Animatrice virtuelle',
        locale: 'fr-FR',
        persona: 'Raffinée, pétillante et chaleureuse, telle une présentatrice de grande soirée parisienne.',
        voiceOn: 'Voix : Oui',
        voiceOff: 'Voix : Non',
        replayBtn: 'Revoir l’entrée',
        placeholder: 'Posez une question à Camille...',
        sendBtn: 'Envoyer',
        disclaimer: 'Note : Camille est une animatrice virtuelle entièrement fictive, sans lien avec une personne réelle. Les réponses fonctionnent localement.',
        greetingPersonal: 'Bonsoir et bonne année 2027, {name} ! Je suis Camille, votre animatrice virtuelle. Quel plaisir de vous accueillir sous les lumières de Paris !',
        greetingGeneral: 'Bonne année 2027 ! Je suis Camille, votre animatrice virtuelle. Bienvenue sur notre scène parisienne !',
        fallbackReply: 'Excellente question ! Cliquez sur un raccourci ci-dessous pour parler de la chanson, du Réveillon, du champagne ou de la carte à télécharger.',
        chips: [
          { label: 'Chanson', keys: ['chanson', 'song', 'musique', 'revoir'], reply: 'Il n’y a pas qu’un seul hymne en France, mais « Ce n’est qu’un au revoir » est une belle suggestion signalée comme non exclusive. L’accordéon d’ambiance se met en pause pendant la lecture.' },
          { label: 'Réveillon', keys: ['réveillon', 'tradition', 'custom', 'paris'], reply: 'Le Réveillon réunit les proches autour d’un repas raffiné, d’un toast au champagne à minuit et de vœux échangés tout au long du mois de janvier.' },
          { label: 'Guide', keys: ['guide', 'aide', 'champagne', 'carte'], reply: 'Descendez pour faire sauter le bouchon de champagne, explorer la galerie en plein écran et télécharger votre carte PNG personnalisée.' },
          { label: 'Vœux 2027', keys: ['vœux', '2027', 'wish', 'bonheur'], reply: 'Je vous souhaite une année 2027 étincelante, sereine et remplie de petits bonheurs inoubliables !' }
        ]
      }
    },

    /* ----------------------------------------------------------------------
       8. GERMAN — Lena
       ---------------------------------------------------------------------- */
    de: {
      songSection: { kicker: 'Beliebtes Festlied', title: 'Musik zum Jahreswechsel', subtitle: 'Während des Liedes pausiert die Hintergrundmusik automatisch.' },
      song: {
        title: '«Nehmt Abschied, Brüder» / «An der schönen blauen Donau» (Vorschlag)',
        badge: 'Vorschlag — kein einzelnes Standardlied',
        uncertain: true,
        description: 'Zu Silvester gibt es im deutschsprachigen Raum nicht das eine einzige Gesangslied: Manche singen «Nehmt Abschied, Brüder» (Melodie von Auld Lang Syne), klassisch erklingen auch der Donauwalzer oder Beethovens 9. Sinfonie. Keine Liedtexte abgedruckt.',
        file: 'assets/songs/de.mp3',
        youtubeId: '',
        playLabel: 'Lied abspielen',
        pauseLabel: 'Pausieren',
        resumeBgLabel: 'Hintergrundmusik fortsetzen',
        missingMsg: 'Lege eine lizenzierte Datei unter assets/songs/de.mp3 ab oder trage eine offizielle YouTube-ID in js/host-data.js ein. Die Hintergrundmusik pausiert dann automatisch.'
      },
      hostSection: { kicker: 'Virtuelle Star-Moderatorin', title: 'Das ist Lena', subtitle: 'Eine komplett erfundene digitale Moderatorin mit festlichem Charme für dein Jahr 2027.' },
      host: {
        name: 'Lena',
        role: 'Virtuelle Moderatorin · KI-Assistentin',
        badge: 'Virtuelle Moderatorin',
        locale: 'de-DE',
        persona: 'Herzlich, lebendig und strahlend — wie die Gastgeberin einer großen Silvestershow.',
        voiceOn: 'Stimme: An',
        voiceOff: 'Stimme: Aus',
        replayBtn: 'Auftritt wiederholen',
        placeholder: 'Frag Lena etwas zum Fest...',
        sendBtn: 'Senden',
        disclaimer: 'Hinweis: Lena ist eine vollständig fiktive virtuelle Moderatorin und basiert auf keiner realen Person. Alle Antworten laufen lokal ohne Server.',
        greetingPersonal: 'Herzlich willkommen und frohes neues Jahr 2027, {name}! Ich bin Lena, deine virtuelle Moderatorin. Schön, dass du auf unserer Bühne bist!',
        greetingGeneral: 'Frohes neues Jahr 2027! Ich bin Lena, deine virtuelle Moderatorin. Scheinwerfer an für das neue Jahr!',
        fallbackReply: 'Tolle Frage! Nutze gern die Schnellbuttons für Infos zum Silvesterlied, zu Glücksbringern, zum Glücksschwein oder zur Grußkarte.',
        chips: [
          { label: 'Festlied', keys: ['lied', 'song', 'musik', 'donau'], reply: 'Weil es kein einzelnes Pflichtlied gibt, habe ich den Donauwalzer bzw. «Nehmt Abschied, Brüder» als Vorschlag markiert. Bei Wiedergabe pausiert die Blasmusik im Hintergrund.' },
          { label: 'Traditionen', keys: ['tradition', 'brauchtum', 'custom', 'silvester'], reply: 'An Silvester schenkt man Glücksbringer wie Glücksschwein und vierblättriges Kleeblatt, isst Berliner und wünscht sich um Mitternacht viel Glück!' },
          { label: 'Seiten-Guide', keys: ['guide', 'hilfe', 'glücksschwein', 'karte'], reply: 'Tippe dreimal auf das Glücksschwein, öffne die Fotogalerie im Vollbildmodus und lade deine persönliche PNG-Neujahrskarte herunter.' },
          { label: 'Glückwunsch', keys: ['wunsch', '2027', 'wish', 'glück'], reply: 'Ich wünsche dir ein wunderbares, gesundes und rundum glückliches Jahr 2027!' }
        ]
      }
    },

    /* ----------------------------------------------------------------------
       9. RUSSIAN — Anya (Аня)
       ---------------------------------------------------------------------- */
    ru: {
      songSection: { kicker: 'Знаменитая песня', title: 'Классика зимнего праздника', subtitle: 'Фоновая музыка автоматически ставится на паузу во время песни.' },
      song: {
        title: '«В лесу родилась ёлочка»',
        badge: 'Классическая новогодняя песня',
        uncertain: false,
        description: 'Самая известная русская зимняя и новогодняя песня, знакомая с детства нескольким поколениям. Текст песни не публикуется в целях соблюдения авторских прав.',
        file: 'assets/songs/ru.mp3',
        youtubeId: '',
        playLabel: 'Включить песню',
        pauseLabel: 'Пауза',
        resumeBgLabel: 'Вернуть фоновую музыку',
        missingMsg: 'Поместите лицензированный файл в assets/songs/ru.mp3 или укажите официальный ID YouTube в js/host-data.js. Фоновая музыка остановится автоматически.'
      },
      hostSection: { kicker: 'Звёздная виртуальная ведущая', title: 'Познакомьтесь с Аней', subtitle: 'Оригинальная вымышленная ведущая новогоднего эфира 2027.' },
      host: {
        name: 'Аня',
        role: 'Виртуальная ведущая · ИИ-помощник',
        badge: 'Виртуальная ведущая',
        locale: 'ru-RU',
        persona: 'Искренняя, сияющая и артистичная ведущая большого зимнего концерта.',
        voiceOn: 'Голос: вкл',
        voiceOff: 'Голос: выкл',
        replayBtn: 'Повторить выход',
        placeholder: 'Спросите Аню о празднике...',
        sendBtn: 'Отправить',
        disclaimer: 'Примечание: Аня — полностью вымышленная виртуальная ведущая, не похожая на реальных людей. Ответы работают локально без сервера.',
        greetingPersonal: 'С Новым годом, {name}! Я ваша виртуальная ведущая Аня. Рада приветствовать вас на сияющей сцене 2027 года!',
        greetingGeneral: 'С Новым годом 2027! Я ваша виртуальная ведущая Аня. Добро пожаловать на наш зимний праздник!',
        fallbackReply: 'Замечательный вопрос! Нажмите кнопку ниже, чтобы узнать о песне про ёлочку, традициях, подарке от Деда Мороза или открытке.',
        chips: [
          { label: 'О песне', keys: ['песня', 'ёлочка', 'song', 'музыка'], reply: 'Наша знаменитая песня — «В лесу родилась ёлочка». Когда вы её включите, фоновая балалайка автоматически поставится на паузу.' },
          { label: 'Традиции', keys: ['традиции', 'custom', 'новый год', 'дед мороз'], reply: 'В России наряжают ёлку, загадывают желание под бой курантов, а Дед Мороз со Снегурочкой приносят подарки. Многие отмечают и Старый Новый год 14 января!' },
          { label: 'Гид по странице', keys: ['гид', 'как', 'ёлка', 'подарок'], reply: 'Украсьте ёлку шарами, откройте именной подарок от Деда Мороза, посмотрите галерею и скачайте открытку в PNG.' },
          { label: 'Пожелание', keys: ['пожелание', '2027', 'wish', 'счастья'], reply: 'Пусть 2027 год подарит вам тепло близких, крепкое здоровье и настоящую зимнюю сказку!' }
        ]
      }
    },

    /* ----------------------------------------------------------------------
       10. ARABIC — Noor (نور) — STRICTLY CRESCENT-FREE & RTL
       ---------------------------------------------------------------------- */
    ar: {
      songSection: { kicker: 'أغنية احتفالية مقترحة', title: 'مقطوعة السهرة للعام الجديد', subtitle: 'تتوقف الموسيقى الخلفية تلقائياً أثناء تشغيل الأغنية.' },
      song: {
        title: '«سنة حلوة يا جميل» / معزوفة شرقية احتفالية (اقتراح)',
        badge: 'اقتراح — لا توجد أغنية عربية موحّدة',
        uncertain: true,
        description: 'تتنوع الأناشيد الاحتفالية في العالم العربي، ولا توجد أغنية واحدة موحّدة للعام الميلادي الجديد. يمكنك وضع تسجيل مرخّص يناسب ذوقك هنا. لا تُنشر أي كلمات محمية بحقوق النشر.',
        file: 'assets/songs/ar.mp3',
        youtubeId: '',
        playLabel: 'تشغيل الأغنية',
        pauseLabel: 'إيقاف مؤقت',
        resumeBgLabel: 'استئناف الموسيقى الخلفية',
        missingMsg: 'ضع ملفاً مرخّصاً في assets/songs/ar.mp3 أو أضف معرّف YouTube رسمياً داخل js/host-data.js. ستتوقف الموسيقى الخلفية تلقائياً أثناء التشغيل.'
      },
      hostSection: { kicker: 'المذيعة الافتراضية المتألقة', title: 'رحّبوا بنور', subtitle: 'شخصية خيالية أصلية تقدم لكم التهاني وتعرّفكم على تقاليد الاحتفال.' },
      host: {
        name: 'نور',
        role: 'مذيعة افتراضية · مساعدة ذكية',
        badge: 'مذيعة افتراضية',
        locale: 'ar-SA',
        persona: 'أنيقة ولبقة ودافئة الحضور، تستقبل الضيوف بأسلوب السهرات الاحتفالية الراقية.',
        voiceOn: 'الصوت: يعمل',
        voiceOff: 'الصوت: مكتوم',
        replayBtn: 'إعادة الظهور',
        placeholder: 'اسأل نور عن الأغنية أو التقاليد...',
        sendBtn: 'إرسال',
        disclaimer: 'ملاحظة: نور شخصية خيالية بالكامل ومذيعة افتراضية لا تشبه أو تمثل أي شخص حقيقي. الإجابات تعمل محلياً بدون خادم.',
        greetingPersonal: 'كل عام وأنت بخير يا {name}! أنا نور، المذيعة الافتراضية. يسعدني جداً استقبالك على مسرح ٢٠٢٧ المتألق بالنجوم الهندسية!',
        greetingGeneral: 'كل عام وأنتم بخير! أنا نور، المذيعة الافتراضية. أهلاً بكم في أمسية عام ٢٠٢٧ السعيد!',
        fallbackReply: 'سؤال جميل! استخدم الأزرار السريعة أدناه لتسألني عن الأغنية المقترحة أو التقاليد أو إضاءة الفوانيس أو تحميل بطاقة التهنئة.',
        chips: [
          { label: 'الأغنية المقترحة', keys: ['أغنية', 'song', 'موسيقى', 'سنة'], reply: 'بما أنه لا توجد أغنية عربية واحدة موحدة للعام الجديد، أضفت اقتراحاً واضحاً مع إشارة عدم يقين. عند تشغيل ملفك المرخص ستتوقف موسيقى العود تلقائياً.' },
          { label: 'تقاليد الاحتفال', keys: ['تقاليد', 'ثقافة', 'custom', 'ضيافة'], reply: 'نستقبل العام الجديد بالتجمعات العائلية والحلويات والقهوة العربية والفوانيس المضيئة، كما يُحتفل برأس السنة الهجرية في شهر محرم وفق التقويم القمري.' },
          { label: 'دليل الصفحة', keys: ['دليل', 'فوانيس', 'مساعدة', 'guide'], reply: 'أضئ الفوانيس الأربعة لتكشف النجمة الهندسية والدعاء، وتصفّح المعرض بملء الشاشة، وحمّل بطاقتك باسمك بصيغة PNG.' },
          { label: 'أمنية ٢٠٢٧', keys: ['أمنية', '٢٠٢٧', '2027', 'wish'], reply: 'أتمنى لك عاماً مليئاً بالسلام والصحة والسكينة والفرح المتجدد!' }
        ]
      }
    }
  };
})();
