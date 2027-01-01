# Asset Guide — Music, Photos & Credits

This site works **immediately out of the box** using built-in instrument-inspired synthesized music and bespoke themed SVG illustrations. Whenever you drop real licensed audio or image files into the folders below, the website automatically detects and uses them — and falls back cleanly if any file is missing.

> **Attribution Reminder:** After adding real photos or tracks, open `js/media-data.js` and replace each placeholder credit line (`artistCredit` and `credit`) with the real creator name, source platform, and license so the in-page **Credits** section stays accurate.

---

## Where to Find Free, Properly Licensed Assets

### Free Photos (check individual license before publishing)
- **Unsplash** — high-resolution photography (Unsplash License)
- **Pexels** — free stock photos (Pexels License)
- **Wikimedia Commons** — authentic cultural traditions, landmarks, food, and attire (check Public Domain / CC-BY / CC-BY-SA requirements)
- **Pixabay** — free photography and festive textures (Pixabay Content License)

### Free Music & Instrument Recordings (loop-friendly MP3s)
- **Free Music Archive (FMA)** — curated Creative Commons instrumentals (filter by genre/instrument and license)
- **Wikimedia Commons (Audio)** — traditional instruments and public-domain recordings
- **Pixabay Music** — royalty-free festive and acoustic tracks
- **Freesound** — traditional instrument loops and percussive textures (check CC0 / CC-BY license)
- **Musopen** — public-domain orchestral and classical recordings

*(Tip: Trim or export music as 128–192 kbps stereo MP3 so pages load fast, and crop/resize photos to roughly 4:3 landscape around 1200×900 px JPG.)*

---

## 1. Audio Files Needed (`assets/audio/`)

| Exact Filename | Culture | Instruments & Suggested Mood |
| --- | --- | --- |
| `assets/audio/hi.mp3` | Hindi | Sitar and tabla — warm, bright, festive raga feel |
| `assets/audio/en.mp3` | English | Cheerful orchestral or jazz celebration — upbeat midnight sparkle |
| `assets/audio/ja.mp3` | Japanese | Koto and shakuhachi — serene, dignified New Year (*Shogatsu*) tone |
| `assets/audio/ko.mp3` | Korean | Gayageum — graceful, warm traditional silk-string melody |
| `assets/audio/zh.mp3` | Chinese | Guzheng, erhu, and festive drums — joyful Spring Festival energy |
| `assets/audio/es.mp3` | Spanish | Flamenco-style acoustic guitar — warm, celebratory rhythm |
| `assets/audio/fr.mp3` | French | Accordion — classic Parisian waltz / *musette* atmosphere |
| `assets/audio/de.mp3` | German | Lively brass band — cheerful alpine / festive march |
| `assets/audio/ru.mp3` | Russian | Balalaika — sparkling winter folk melody |
| `assets/audio/ar.mp3` | Arabic | Oud and darbuka — warm, hospitable evening rhythm |

---

## 2. Photo Files Needed (`assets/images/<language-code>/`)

Each language gallery displays **5 images** (4:3 aspect ratio recommended).

### Hindi — `assets/images/hi/`
| Filename | What It Should Show |
| --- | --- |
| `rangoli.jpg` | Colorful flower-petal and powder rangoli at a doorway |
| `diyas.jpg` | Lit clay diyas glowing warmly in the evening |
| `sweets.jpg` | Indian festive sweets (laddoo, barfi, gulab jamun) on a brass tray |
| `attire.jpg` | Vibrant traditional attire (sari, kurta) in saffron/magenta/gold tones |
| `landmark.jpg` | Illuminated Indian heritage landmark or temple courtyard |

### English — `assets/images/en/`
| Filename | What It Should Show |
| --- | --- |
| `fireworks.jpg` | Midnight fireworks over a city skyline or waterfront |
| `clock.jpg` | Historic clock tower approaching or striking midnight |
| `feast.jpg` | Festive New Year buffet, appetizers, or celebratory dessert |
| `attire.jpg` | Evening formal attire in midnight blue, black, or gold |
| `decor.jpg` | Gold streamers, balloons, and warm string lights |

### Japanese — `assets/images/ja/`
| Filename | What It Should Show |
| --- | --- |
| `osechi.jpg` | Traditional *osechi-ryori* dishes arranged in lacquered boxes |
| `kimono.jpg` | Festive kimono worn for *hatsumode* (first shrine visit) |
| `kadomatsu.jpg` | Bamboo-and-pine *kadomatsu* New Year entrance decoration |
| `fuji.jpg` | Mount Fuji at sunrise (*hatsuhinode*) with snow cap |
| `shrine.jpg` | Shinto shrine torii gate with glowing paper lanterns |

### Korean — `assets/images/ko/`
| Filename | What It Should Show |
| --- | --- |
| `tteokguk.jpg` | Bowl of sliced rice cake soup (*tteokguk*) with egg garnish & gim |
| `hanbok.jpg` | Colorful traditional *hanbok* attire |
| `bokjumeoni.jpg` | Embroidered silk lucky pouches (*bokjumeoni*) with tassels |
| `hanok.jpg` | Traditional Korean *hanok* village rooftops in winter light |
| `yutnori.jpg` | Wooden *yut* sticks and board for traditional New Year family game |

### Chinese — `assets/images/zh/`
| Filename | What It Should Show |
| --- | --- |
| `dumplings.jpg` | Steaming festive dumplings (*jiaozi*) on a celebratory platter |
| `hanfu.jpg` | Red and gold traditional Chinese festive clothing (*hanfu* / *tangzhuang*) |
| `lanterns.jpg` | Rows of glowing red lanterns with gold tassels at night |
| `papercut.jpg` | Intricate red paper-cut window decorations (*chuanghua*) |
| `landmark.jpg` | Illuminated traditional Chinese pavilion or historic street |

### Spanish (Spain) — `assets/images/es/`
| Filename | What It Should Show |
| --- | --- |
| `grapes.jpg` | Fresh green grapes (*uvas de la suerte*) for the 12 chimes |
| `sol.jpg` | Puerta del Sol clock tower in Madrid illuminated at night |
| `turron.jpg` | Traditional Spanish holiday sweets (*turrón*, *polvorones*) |
| `attire.jpg` | Festive Nochevieja evening wear with warm crimson/gold accents |
| `lights.jpg` | Warm Spanish holiday street lights and festive balconies |

### French — `assets/images/fr/`
| Filename | What It Should Show |
| --- | --- |
| `eiffel.jpg` | Eiffel Tower illuminated golden over Paris at night |
| `champagne.jpg` | Two champagne flutes sparkling under warm lighting |
| `pastry.jpg` | Macarons and refined French holiday pastries |
| `attire.jpg` | Chic Parisian evening attire in black, ivory, and gold |
| `champs.jpg` | Parisian avenue decorated with golden festive lights |

### German — `assets/images/de/`
| Filename | What It Should Show |
| --- | --- |
| `town.jpg` | Snowy half-timbered German town glowing warmly at dusk |
| `berliner.jpg` | Powdered-sugar *Berliner* doughnuts for New Year's Eve |
| `charms.jpg` | Lucky pig (*Glücksschwein*), four-leaf clover, and horseshoe charms |
| `attire.jpg` | Cozy winter festive attire in pine green and cream |
| `fireworks.jpg` | New Year's Eve (*Silvester*) fireworks over a winter square |

### Russian — `assets/images/ru/`
| Filename | What It Should Show |
| --- | --- |
| `yolka.jpg` | Decorated New Year fir tree (*yolka*) with glass baubles and lights |
| `mandarins.jpg` | Fresh mandarins alongside evergreen branches and winter treats |
| `attire.jpg` | Warm winter festive clothing with traditional woven shawl patterns |
| `square.jpg` | Snowy city square lit with winter light arches and trees |
| `gifts.jpg` | Wrapped gift boxes with gold ribbons under the fir tree |

### Arabic — `assets/images/ar/`
| Filename | What It Should Show |
| --- | --- |
| `lanterns.jpg` | Ornate geometric lanterns (*fanous*) with **star/geometric cutouts** (avoid crescent imagery) |
| `sweets.jpg` | Brass tray with dates, baklava, and Arabic coffee cups |
| `attire.jpg` | Embroidered traditional attire in deep teal, ivory, and gold tones |
| `geometry.jpg` | Symmetrical Islamic geometric star mosaic tilework (*zellij* / *girih*) |
| `courtyard.jpg` | Lit courtyard arches under a clear, **crescent-free** starry night sky |

---

## 3. Famous Festive Song Files (`assets/songs/`)

These power the dedicated **"Festive Song"** player on each page. Playing a song **automatically pauses the background music**. Never copy lyrics without permission; use only licensed recordings or official YouTube embeds (configure `youtubeId` inside `js/host-data.js`).

| Exact Filename | Suggested Song Title | Status / Note |
| --- | --- | --- |
| `assets/songs/hi.mp3` | *Auld Lang Syne* (Hindi adaptation) / regional New Year folk song | **Suggested (uncertain)** — India celebrates many regional New Years without one single Jan 1 anthem |
| `assets/songs/en.mp3` | *"Auld Lang Syne"* | Classic traditional song (composition is public domain; check recording license) |
| `assets/songs/ja.mp3` | *"一月一日" (Ichigatsu Tsuitachi)* | Classic traditional Japanese New Year song |
| `assets/songs/ko.mp3` | *"까치 까치 설날" (Seollal)* | Well-known Korean New Year children's song |
| `assets/songs/zh.mp3` | *"恭喜恭喜" (Gongxi Gongxi)* | Classic Mandarin New Year song (verify recording/composition rights) |
| `assets/songs/es.mp3` | *"Un año más"* | Classic Spanish Nochevieja pop song (copyrighted — use official YouTube embed or licensed audio) |
| `assets/songs/fr.mp3` | *"Ce n'est qu'un au revoir"* | **Suggested (uncertain)** — France has no single universal Jan 1 vocal anthem |
| `assets/songs/de.mp3` | *"Nehmt Abschied, Brüder"* / *Blue Danube Waltz* | **Suggested (uncertain)** — *Silvester* also features orchestral classics |
| `assets/songs/ru.mp3` | *"В лесу родилась ёлочка"* | Classic Russian winter/New Year song |
| `assets/songs/ar.mp3` | *"سنة حلوة يا جميل"* / festive Arabic instrumental | **Suggested (uncertain)** — no single universal Arabic New Year song across all regions |
