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
- **Pure Quiz Challenge & 36-Flower Magic Garden (Balanced Long-Term Economy)**:
  - **36-Flower Magic Garden (3 Rarity Tiers)**: Collect **36 distinct vector flowers** across ★ Common (4 drops), ★★ Rare (6 drops), and ★★★ Legend (8 drops)—requiring **192 earned water drops** in total, with room display for bloomed favorites!
  - **Challenging Brain Quizzes (5-Question Rounds)**: **Precision Kitty Clock** (60-tick dial with quarter-hours, 5-min trap choices, 1-min exact reading, and elapsed time math), **Advanced Pearl Patterns** (Fibonacci, interleaved sequences, squares & growing diffs), **Kitty Dessert Cafe** (multi-item & multiplication cashier math), and **Paw Memory Match** (8/10/12 cards with multiplication & antonyms).
  - **Rewarding Economy**: Tight fish & water-drop pacing requiring high round accuracy (`≥ 4/5` or `≥ 8/10`) to earn water drops.
- **1,008 Built-in Items + Advanced Mental Math**:
  - **Chinese Pinyin & Hanzi (260)**, **Kids English Vocabulary (240)**, **Learn Chinese HSK1 (120)**
  - **Chinese Idioms, Antonyms, Measure Words & Riddles (120)** (`zh_idioms_riddles.js`)
  - **Kids Logic, Math Word Problems & Brain Teasers (120)** (`kids_logic_brain.js`)
  - **Kids Poetry (70)** (`zh_poetry_kids.js`) & **Nature/Space Science & Safety (72)** (`kids_life_science.js`)
  - **Advanced Math Fish Pond (Endless)**: 20-range carry/borrow & expression comparison → 100-range carry/borrow & multiplication → 9×9 multiplication/division blanks & order-of-operations!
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
   - Either download `MeowStudy-Kindle-v6.0.0.zip` from Releases and copy `apps/com.kids.meowstudy/` to your Kindle's `apps/` folder;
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
│   ├── cats.js                   # 12-level cat SVG art, 22 outfits, 36 flowers & 60-tick clock
│   ├── minigames.js              # Hard Clock, Patterns, Cafe, 8-12 Card Memory & 36-Flower Garden
│   ├── questions.js              # Strict star-level engine + advanced multiplication/division math
│   ├── app.js                    # Zero-scroll pagination UI, balanced economy, eye-rest & reset
│   └── packs/                    # Pluggable question packs (1,008 built-in items)
│       ├── registry.js           # Pack registry
│       ├── zh_pinyin_starter.js  # 260 Chinese Pinyin & Hanzi items
│       ├── en_vocab_starter.js   # 240 Kids English & Phonics items
│       ├── mandarin_for_en.js    # 120 Learn Chinese (HSK1) items
│       ├── zh_poetry_kids.js     # 70 Kids Classic Poems & Meanings
│       ├── kids_life_science.js  # 72 Nature, Space & Safety Trivia items
│       ├── zh_idioms_riddles.js  # 120 Idioms, Antonyms, Measure Words & Riddles
│       ├── kids_logic_brain.js   # 120 Logic, Math Word Problems & Brain Teasers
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
# Run full automated audit (Strict ES5, Zero Emoji, i18n parity, 1,008 items, 36 flowers, hard clock/math & reset)
node tests/verify_all.js

# Build GitHub Release ZIP
python tools/build_release.py
```

Contributions of new language packs (Spanish, Japanese, French, German, HSK2, primary school textbooks) are warmly welcomed! See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT License © 2026 [caifengtech](mailto:caifengtech@gmail.com)
