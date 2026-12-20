# Contributing to MeowStudy-Kindle / 参与贡献指南

Thank you for helping protect children's eyesight worldwide through joyful E-Ink learning!  
感谢你一起用护眼墨水屏和游戏化学习陪伴全球小朋友快乐成长！

## 1. Adding a New Question Pack / 贡献新语言或学科题库包

We warmly welcome community packs for **Mandarin (HSK1/HSK2), Primary School Chinese, English Phonics, Japanese Kana, Spanish, French, Science Trivia, Poetry**, and more!

1. Open `tools/pack_studio.html` in your browser, OR use `tools/csv_to_pack.py` to generate a standard pack file.
2. Place your pack file inside `app/com.kids.meowstudy/packs/<your_pack_id>.js`.
3. Register it using `window.MeowPackRegistry.register({ ... })` with bilingual `title` and `desc`.
4. Load the script in `app/com.kids.meowstudy/index.html` (or test locally via `packs/user_custom.js`).
5. Run `node tests/verify_all.js` to make sure all checks pass before opening a Pull Request!

## 2. Kindle WebKit Compatibility Rules / Kindle 兼容性铁律

Old Kindle firmware (such as Kindle 5.13.x Mesquite WebKit) uses a legacy browser engine and grayscale e-ink display without modern color emoji fonts. Every PR touching `app/` **must** follow:

- **Strict ES5 JavaScript only**: Use `var` and `function`. Never use `let`, `const`, arrow functions `=>`, template literals, or `async/await`.
- **Zero modern Unicode Emoji**: Avoid supplementary-plane emojis (which render as missing squares on Kindle). Use classic symbols (`★ ☆ ● ○ ♥`) or inline black-and-white `<svg>`.
- **Zero CSS animations / transitions**: Keep refreshes crisp and ghosting-free on E-Ink screens.
- **High-contrast monochrome palette**: Pure white `#FFFFFF`, pure black `#000000`, and crisp borders.
- **Pass all automated tests**:
  ```bash
  node tests/verify_all.js
  ```
