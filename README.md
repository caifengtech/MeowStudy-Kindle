# MeowStudy-Kindle (小猫学堂)

**Turn an idle Kindle into an eye-friendly, offline virtual-pet learning machine for kids worldwide.**  
*Zero blue light. Zero ads. Zero distractions. Just an adorable E-Ink kitten growing alongside your child!*

[English](README.md) | [简体中文](README_ZH.md)

![MeowStudy E-Ink Preview](docs/screenshots/preview_banner.png)

---

## Why MeowStudy?

Millions of older Kindle e-readers sit unused in drawers, while young children (ages 4–9) spend hours staring at backlit phones and tablets. **MeowStudy** transforms any compatible Kindle into a **Tamagotchi-style gamified learning companion**:

- **Extra-Large Eye-Friendly E-Ink Design (Zero Scrolling)**: Forced large-print typography (`≥30px` labels, `38–60px` buttons/options) tailored for 300 PPI Kindle screens—every screen fits in a single page with E-Ink-friendly tap pagination (`◀ Prev / Next ▶`) instead of laggy scrolling!
- **Play-to-Feed & Pretend Care**: Answer quizzes to earn dried fish & magic water drops, feed/bathe/brush/tuck in your kitten, evolve through **12 long-term levels** (`Baby Kitten → Legend Cat King`), unlock **22 outfits & room decorations** (with Head/Neck/Hand slots + princess dresses/wings/wand), invite **4 animal besties**, display bloomed flowers in your kitty's room, and collect **12 Honor Badges**.
- **Bilingual UI (`中文 / English`)**: One-tap language switch in the top bar—designed for both Chinese families and global kids learning **Mandarin Chinese**, **English Vocabulary & Phonics**, **Poetry & Science**, and **Mental Math**.
- **Pure Quiz Fun & 15-Flower Magic Garden (No Long Reading)**:
  - **15-Flower Magic Garden**: Earn Magic Water Drops across ALL quiz modes and grow **15 distinct flowers** (Rose, Sunflower, Tulip, Bell Lily, Strawberry, Sakura, Lotus, Carnation, Morning Glory, Lavender, Daisy, Hyacinth, Hydrangea, Osmanthus, Orchid)—each with 4 growth stages and room display!
  - **Kitty Dessert Cafe & Brain Quizzes**: **Kitty Dessert Cafe** (Pinyin/English orders & cashier math for 12 desserts), **Kitty Clock** (analog time), **Pearl Pattern** (shapes & sequences), and **Paw Memory Match** (zero-timer flip-back).
- **688 Built-in Items + Endless Mental Math**:
  - **Learn Chinese (Mandarin & Pinyin, 120 HSK1 items)**: Pictures + English → Chinese characters (`猫 māo`, `熊猫 xióng māo`), tones, and greetings for global kids.
  - **Chinese Pinyin & Hanzi (260 items)**: Tones, confusing initials (`b/d/p/q`, `z/zh`), Pinyin blending train, and 2-character words.
  - **Kids English Vocabulary (240 items)**: 12 daily themes with vector illustrations, spelling fill-in-the-blank (`C _ T`), and starting-letter Phonics.
  - **Kids Poetry & Life Science (62 items)**: Classic children's poems (`zh_poetry_kids.js`) and nature/safety trivia (`kids_life_science.js`).
  - **Math Fish Pond (Endless)**: 1–10 visual fish counting, 1–20 Make-10 / Break-10 strategies, chain operations, and 2-digit math.
- **Open, Swappable Question Packs**: Toggle packs on/off right on your Kindle, or build your own packs (Spanish, Japanese, Poetry, Grade 1 vocab, etc.) with our zero-code **Pack Studio** (`tools/pack_studio.html`) or CSV converter!
- **Gentle Eye-Rest, One-Tap Data Reset & 100% Offline Safety**: Runs completely offline in Airplane Mode with local save persistence, a configurable **15m / 20m / Off** gentle eye-rest prompt between rounds, and a dedicated **Parent-Locked Full Data Reset** in Settings.

---

## Try It Online (Live Demo)

Once GitHub Pages is enabled on your repository, anyone can preview and play directly in a desktop or mobile browser:
- **Live Web Demo**: `https://caifengtech.github.io/MeowStudy-Kindle/`
- **Local Preview**:
  ```bash
  python preview_server.py
  # Open http://127.0.0.1:8765/
  ```

---

## Quick Installation on Kindle (No Full Jailbreak Required!)

MeowStudy runs natively via **[KindleModding/Mesquito](https://github.com/KindleModding/Mesquito)** (userspace web-app launcher for Kindle firmware `< 5.18.1`, tested on Kindle Voyage `5.13.6`)—fully reversible by deleting the files!

1. **Install Mesquito**: Follow the official [Mesquito](https://github.com/KindleModding/Mesquito) instructions to extract Mesquito to your Kindle root directory via USB.
2. **Deploy MeowStudy**:
   - Either download `MeowStudy-Kindle-v5.0.0.zip` from Releases and copy `apps/com.kids.meowstudy/` to your Kindle's `apps/` folder;
   - Or run our one-click cross-platform deployer:
     ```bash
     python tools/deploy_to_kindle.py
     ```
3. **Launch Offline**:
   - Safely eject USB, turn on **Airplane Mode**, and restart your Kindle.
   - Tap the **Kindle Store (Cart)** icon → tap **MeowStudy / 小猫学堂**!

### Optional Bonus: Auto-Pinyin Chinese Reading Font
Want every normal Chinese e-book on your Kindle to automatically show Pinyin above characters? Drop the open-source [Mengshen-pinyin-font](https://github.com/21d4e/Mengshen-pinyin-font) `.ttf` into your Kindle's `fonts/` folder!

---

## Add or Replace Question Packs (Zero Code!)

MeowStudy uses an open, pluggable pack registry (`app/com.kids.meowstudy/packs/`):

### Method A: Visual Pack Studio (Easiest)
1. Double-click `tools/pack_studio.html` in any browser.
2. Choose pack type (`Custom 4-Choice Q&A`, `Mandarin for Kids`, or `Vocabulary`) and paste or edit your items.
3. Click **Export `user_custom.js`** and overwrite `apps/com.kids.meowstudy/packs/user_custom.js` on your Kindle via USB.
4. Reopen MeowStudy—your new pack loads automatically!

### Method B: CSV Command-Line Converter
```bash
python tools/csv_to_pack.py \
  --input my_spanish.csv \
  --type custom_qa \
  --id es_kids \
  --title-zh "西班牙语启蒙" \
  --title-en "Kids Spanish Starter" \
  --out app/com.kids.meowstudy/packs/user_custom.js
```

You can also toggle any installed pack ON/OFF anytime inside **Profile → Question Packs**.

---

## Supported Devices & Responsive Scaling

| Device Class | Resolution | Support |
| :--- | :--- | :--- |
| Kindle Voyage / Paperwhite 3–5 / Oasis (300 PPI) | `1072×1448` / `1236×1648` | Full-screen large-print E-Ink layout (`screen-lg`) |
| Kindle Basic / Paperwhite 1–2 | `600×800` / `758×1024` | Auto-scaled compact layout (`screen-md`) |
| Desktop / Tablet / Phone Browsers | Responsive | Centered E-Ink style preview (`screen-md`) |

---

## Project Structure

```text
MeowStudy-Kindle/
├── app/com.kids.meowstudy/       # Self-contained ES5 Kindle & Web App
│   ├── index.html                # Main UI & focus-mode quiz layout
│   ├── style.css                 # Multi-resolution monochrome E-Ink CSS
│   ├── i18n.js                   # Full zh-CN / en-US bilingual dictionary
│   ├── cats.js                   # 12-level cat SVG art, 22 outfits, 15 flowers & 41+ illustrations
│   ├── minigames.js              # Dessert Cafe, Memory, Pattern, Clock & 15-Flower Garden
│   ├── questions.js              # Adaptive anti-repeat engine + endless math
│   ├── app.js                    # Zero-scroll pagination UI, pet care, garden, eye-rest & reset
│   └── packs/                    # Pluggable question packs
│       ├── registry.js           # Pack registry
│       ├── zh_pinyin_starter.js  # 260 Chinese Pinyin & Hanzi items
│       ├── en_vocab_starter.js   # 240 Kids English & Phonics items
│       ├── mandarin_for_en.js    # 120 Learn Chinese (HSK1) items
│       ├── zh_poetry_kids.js     # 30 Kids Classic Poems & Nursery Rhymes
│       ├── kids_life_science.js  # 32 Nature, Animals & Safety Trivia items
│       ├── custom_pack_sample.js # Sample custom trivia pack
│       └── user_custom.js        # Drop-in custom pack slot
├── tools/
│   ├── pack_studio.html          # Offline visual pack editor
│   ├── csv_to_pack.py            # CSV-to-pack CLI converter
│   ├── build_release.py          # GitHub Release zip builder
│   └── deploy_to_kindle.py       # Cross-platform USB deployer
├── tests/verify_all.js           # Automated ES5, i18n, pack & sandbox test suite
└── preview_server.py             # Local HTTP & LAN preview server
```

---

## Development & Verification

```bash
# Run full automated audit (Strict ES5, Zero Emoji, i18n parity, 688 items, 15 flowers, pagination & data reset)
node tests/verify_all.js

# Build GitHub Release ZIP
python tools/build_release.py
```

Contributions of new language packs (Spanish, Japanese, French, German, HSK2, primary school textbooks) are warmly welcomed! See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT License © 2026 [caifengtech](mailto:caifengtech@gmail.com)
