# MeowStudy-Kindle（小猫学堂）

**把抽屉里吃灰的旧 Kindle，变成守护全球儿童视力的离线电子宠物学习机。**  
*无蓝光、无广告、无短视频诱惑——让一只可爱的黑白墨水屏小猫，陪孩子在游戏中爱上拼音、汉语、英语和口算！*

[English](README.md) | [简体中文](README_ZH.md)

![MeowStudy 墨水屏模拟预览](docs/screenshots/preview_banner.png)

---

## 为什么做小猫学堂？

许多 4–9 岁小朋友每天盯着刺眼的手机和平板屏幕，而家里闲置的 Kindle 却有着天然护眼的 300 PPI 纸感墨水屏。**MeowStudy（小猫学堂）** 采用类似拓麻歌子的电子宠物养成玩法，让小朋友完全沉浸在护眼、纯净、寓教于乐的学习体验中：

- **护眼超大字 + 全面一屏零滚屏**：专为 Kindle 300 PPI 调优的大字高对比度黑白线稿（消灭 `< 30px` 小字），全面取消上下拖屏，衣橱、花朵图鉴、勋章与题库统一改为**墨水屏点按翻页（`◀ 上一页 / 下一页 ▶`）**，答题自动隐藏顶栏并固定底部「下一题」。
- **36 种稀有度分层花朵 + 长期耐玩经济平衡**：
  - **36 种独立线稿花朵**（★ 普通 18 种需 4 滴水 / ★★ 珍稀 12 种需 6 滴水 / ★★★ 传说 6 种需 8 滴水，集齐共需 **192 滴魔法水滴**），6 页点击翻页图鉴，盛开后可摆进小猫窝展示！
  - **收紧鱼干与水滴产出**：彻底告别几分钟刷爆，学科答题与趣味答题（甜品/闹钟/找规律）统一改为 **5 题一轮闯关制**，必须高正确率（5 题答对 ≥ 4 题 / 10 题答对 ≥ 8 题）才发放珍贵水滴，衣橱定价拉开至 `15~180` 鱼干。
- **全面拉高题库深度与规模（1,008 条内置词库 + 高难无限口算与益智题）**：
  - **硬核 60 格刻度「滴答小闹钟」**：1 星刻钟防秒杀同小时干扰、2 星 5 分钟刻度与假整点陷阱（如 `6:55` vs `7:55`）、3 星 **1 分钟精准数刻度** 与 **跨小时时间推算应用题**（再过 25 分钟是几点？）。
  - **进阶口算与趣味思维**：口算升级至算式比大小、100 以内进退位加减、9×9 乘除法填空与先乘后加减混合；找规律升级至递增差、翻倍、斐波那契与双轨交替数列；翻翻乐升级至 8 / 10 / 12 张牌含乘除法配对。
  - **8 大内置题库包共 1,008 题（严格按星级分池，高星不再混入宝宝题）**：拼音识字（260）、英语启蒙（240）、双语汉语（120）、**成语反义词量词与字谜（120）**、**逻辑推理与思维应用题（120）**、小学必背古诗赏析（70）、自然天文与安全百科（72）等。
- **开放可插拔题库包 + 柔和护眼提醒 + 家长锁与一键数据重置**：Kindle 内置题库包翻页开关；支持 `15分钟 / 20分钟 / 关闭` 柔和护眼休息提示；在「更多 → 设置」提供醒目的**重置全部数据**功能（家长乘法锁防误触，一键彻底清零重新开始）。

---

## 在线体验与本地预览

- **GitHub Pages 在线试玩 Demo**（开启仓库 Pages 后自动部署）：`https://caifengtech.github.io/MeowStudy-Kindle/`
- **本地浏览器 / 局域网 Kindle 试玩**：
  ```bash
  python preview_server.py
  # 电脑打开 http://127.0.0.1:8765/
  ```

---

## 3 步安装到 Kindle（免完整越狱、随时可还原）

本项目基于开源用户态加载器 **[KindleModding/Mesquito](https://github.com/KindleModding/Mesquito)**（支持固件 `< 5.18.1`，已在 Kindle Voyage `5.13.6` 实机验证），无需刷机，删除文件即可 100% 还原：

1. **安装 Mesquito**：按 [Mesquito 官方指南](https://github.com/KindleModding/Mesquito) 将其解压到 USB 连接后的 Kindle 根目录。
2. **部署小猫学堂**：
   - 下载 Release 中的 `MeowStudy-Kindle-v6.0.0.zip`，将 `apps/com.kids.meowstudy/` 复制到 Kindle 的 `apps/` 目录；
   - 或直接运行一键部署脚本（自动识别 Kindle 盘符，保护已有存档）：
     ```bash
     python tools/deploy_to_kindle.py
     ```
3. **离线启动**：
   - 安全弹出 USB，**打开飞行模式**，长按电源键重启一次 Kindle。
   - 点击右上角「购物车 / Kindle 商店」图标 → 点击大大的小猫图标 **「小猫学堂」** 即可全屏离线畅玩！

### 额外阅读彩蛋：一键把普通中文电子书变成拼音注音书
将开源项目 [Mengshen-pinyin-font（萌神拼音体）](https://github.com/21d4e/Mengshen-pinyin-font) 的 `.ttf` 字体文件放入 Kindle 的 `fonts/` 目录，读任何中文故事书时选择该字体，汉字上方即可自动带多音字拼音！

---

## 如何增加或更换自定义题库（零代码！）

### 方式一：可视化题库编辑器（最简单）
1. 用电脑浏览器直接双击打开 `tools/pack_studio.html`。
2. 选择题库类型（通用四选一 / 双语汉语 / 外语词库），编辑或粘贴 CSV 题目列表并预览校验。
3. 点击 **「Export user_custom.js」**，通过 USB 直接覆盖 Kindle 里的 `apps/com.kids.meowstudy/packs/user_custom.js`。
4. 重新打开小猫学堂即可自动识别，无需改动任何代码！

### 方式二：命令行 CSV 批量转换
```bash
python tools/csv_to_pack.py \
  --input grade1_words.csv \
  --type custom_qa \
  --id grade1_zh \
  --title-zh "一年级上册生字" \
  --title-en "Grade 1 Chinese" \
  --out app/com.kids.meowstudy/packs/user_custom.js
```

随时可在 App 内 **「成长录 → 题库包管理」** 一键开启或关闭任意题库包。

---

## 自动化校验与参与贡献

```bash
# 运行全量测试（严格 ES5、零 Emoji、双语字典对齐、1,008 词库、36 花、高难钟表/口算与数据重置）
node tests/verify_all.js

# 一键打包 GitHub Release 压缩包
python tools/build_release.py
```

非常欢迎全球家长与开发者通过 PR 贡献更多语言和学科题库包（西班牙语、日语、法语、古诗词、科普百科等），详情请见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 开源协议

MIT License © 2026 [caifengtech](mailto:caifengtech@gmail.com)
