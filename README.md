# Happy New Year 2027 — Multilingual Interactive Celebration

A responsive, animated **Happy New Year 2027** website built with **pure HTML, CSS, and vanilla JavaScript** (no frameworks, no build tools, no backend required).

## Features

- **Language Selector (`index.html`)** — 10 clickable cultural cards with native script names, custom SVG cultural symbols, hover shimmer animations, and smooth page transitions.
- **Single Dynamic Template (`greeting.html?lang=<code>`)** — One template powered by modular JavaScript data and scene objects. Falls back cleanly to English if `lang` is missing or invalid.
- **10 Distinct Cultural Experiences**:
  1. **Hindi (`hi`)** — Saffron & magenta palette, marigold toran, tap 6 diyas to bloom a rangoli.
  2. **English (`en`)** — Midnight blue & gold clock tower, live countdown, interactive fireworks pad, and personalized resolution card.
  3. **Japanese (`ja`)** — Red & white rising sun over Mount Fuji and kadomatsu, sakura petals, omikuji fortune draw, and temple bell.
  4. **Korean (`ko`)** — Hanok rooftops, obangsaek accents, bokjumeoni lucky pouch, and interactive tteokguk bowl.
  5. **Chinese (`zh`)** — Imperial red & gold hanging lanterns, pull-down lucky scrolls, and sky lanterns with personal wishes.
  6. **Spanish (`es`)** — Puerta del Sol clock tower and 12 lucky grapes synchronized with chimes.
  7. **French (`fr`)** — Paris skyline & Eiffel Tower shimmer, champagne cork pop with golden bubbles.
  8. **German (`de`)** — Snowy alpine town, tap the lucky pig (Glücksschwein) to reveal a four-leaf clover and fortune.
  9. **Russian (`ru`)** — Snowy fir forest, decorate the New Year tree (Yolka) and open a gift from Ded Moroz.
  10. **Arabic (`ar`)** — Strictly RTL layout, **crescent-free** night sky with Islamic geometric 8-point & 12-point star motifs, ornate lanterns revealing geometric blessing art.
- **Name Popup & Personalization** — Arrival popup asks for the visitor's name in that language (accepts any script, includes Skip). Shared links with `?name=...` bypass the popup and greet directly. Recipient names are always inserted safely via `textContent`.
- **Gentle Cultural Audio** — Plays `assets/audio/<code>.mp3` after user click with play/pause and volume controls; seamlessly falls back to instrument-inspired Web Audio synthesis if an MP3 is missing (**off by default**).
- **Photo Gallery & Full-Screen Viewer** — 5 culturally themed photo slots per language (`assets/images/<code>/`), captions and alt text in the selected language, keyboard/arrow lightbox viewer, and bespoke SVG fallback artwork if photos are missing.
- **Cultural Borders, Patterns & Credits** — Authentic repeating SVG motifs (rangoli, seigaiha waves, Korean dancheong, Chinese paper-cut fretwork, Andalusian tiles, frost lace, and crescent-free Arabic 8-point geometry), plus a localized Credits section listing every track and photo.
- **Share & Download** — Copy personalized shareable links, change name at any time, and download a 1200×675 PNG greeting card.
- **Accessibility** — Keyboard, mouse, and touch friendly, `aria-live` status updates, WCAG-minded contrast, and full `prefers-reduced-motion` support.

> See [ASSET_GUIDE.md](ASSET_GUIDE.md) for the exact list of all 10 audio filenames and 50 photo filenames, descriptions, and where to find free licensed media.

## File Structure

```text
new_year/
├── index.html              # 10-language selector landing page
├── greeting.html           # Dynamic greeting template
├── css/
│   ├── base.css            # Shared layout, controls, modal, toast, a11y
│   ├── index.css           # Selector page styling & card hover effects
│   └── themes.css          # 10 bespoke palettes, typography & widget styles
└── js/
    ├── registry.js         # Safe DOM helpers, parallax & particle engines
    ├── audio.js            # Web Audio gentle music & chimes (off by default)
    ├── card-export.js      # Canvas 2D PNG greeting card generator
    ├── index-page.js       # Renders selector cards & ambient stardust
    ├── greeting-app.js     # URL routing, RTL, popup, sharing & controls
    ├── data/
    │   ├── batch1.js       # Hindi, Japanese, Chinese localized data
    │   ├── batch2.js       # English, Korean, Spanish, French data
    │   └── batch3.js       # German, Russian, Arabic data
    └── scenes/
        ├── batch1.js       # Hindi, Japanese, Chinese parallax & widgets
        ├── batch2.js       # English, Korean, Spanish, French parallax & widgets
        └── batch3.js       # German, Russian, Arabic parallax & widgets
```

## How to Run

### Option 1: Open directly
Double-click `index.html` in your file explorer. Because all scripts use classic `<script>` tags (no bundler or CORS-restricted ES modules), it works straight from `file://`.

### Option 2: Run a local server (recommended for clipboard sharing)
From inside the `new_year` folder:

```bash
# Python 3
python -m http.server 8080

# Or Node.js
npx serve .
```

Then visit `http://localhost:8080/index.html` (or test a personalized link directly such as `http://localhost:8080/greeting.html?lang=ar&name=سارة`).
