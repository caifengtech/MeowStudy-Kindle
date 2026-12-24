# MeowStudy-Kindle（小猫学堂）

**把抽屉里吃灰的旧 Kindle，变成守护全球儿童视力的离线电子宠物学习机。**  
*无蓝光、无广告、无短视频诱惑——让一只可爱的黑白墨水屏小猫，陪孩子在游戏中爱上拼音、汉语、英语和口算！*

[English](README.md) | [简体中文](README_ZH.md)

![MeowStudy 墨水屏模拟预览](docs/screenshots/preview_banner.png)

---

## 为什么做小猫学堂？

许多 4–9 岁小朋友每天盯着刺眼的手机和平板屏幕，而家里闲置的 Kindle 却有着天然护眼的 300 PPI 纸感墨水屏。**MeowStudy（小猫学堂）** 采用类似拓麻歌子的电子宠物养成玩法，让小朋友完全沉浸在护眼、纯净、寓教于乐的学习体验中：

- **专为墨水屏打造的护眼美学**：高对比度纯黑白矢量线稿、零闪烁动画、无残影，答题时自动隐藏冗余顶栏并把「下一题」固定在底部，**一屏全显零下滑**。
- **电子宠物小猫长期养成与过家家**：答题赚小鱼干与魔法水滴，给小猫喂食、泡泡浴、梳毛和哄睡盖被子；**12 级慢节奏成长进化**（`Lv.1 奶猫团子 → Lv.12 传说猫猫王`，8,000 经验可持续玩数月）、**22 款分槽位梦幻公主装扮与猫窝装饰**（头饰/脖颈/手持智能互斥替换）、**4 位动物小闺蜜**（垂耳兔、花仙小蝶、小独角兽、毛绒松鼠）、**12 枚荣誉勋章墙**与连续打卡天数。
- **猫咪甜品屋、三大思维游戏、魔法花圃与互动绘本**：
  - **猫咪甜品屋**：拼拼音/认英文做点心 + 算账找零钱，亲手烘焙点亮 **12 款甜品图鉴**。
  - **思维小游戏**：**猫爪翻翻乐**（零闪烁无定时器、下次点击翻回）、**穿珠子找规律**（图形与数字序列）、**滴答小闹钟**（认整点、半点与刻钟）。
  - **魔法花圃与 6 篇双语童话绘本**：学习赚水滴种出 **5 种花朵**（4 阶段发芽开花），阅读 **6 篇带拼音互动解谜绘本**开宝箱。
- **一键中英文双语切换（`中文 / EN`）**：不仅适合国内 6 岁幼小衔接与小学低年级儿童，也面向**海外华裔家庭及全球汉语启蒙儿童**。
- **688 条内置精品词条 + 无限口算题库（智能防重题）**：
  - **幼小衔接拼音识字（260 词）**：1星生活单字、2星易混声韵母（`b/d/p/q`、平翘舌、前后鼻音、`j/q/x` 去两点）与拼读小火车、3星高频双字词。
  - **双语学汉语 / Learn Chinese（120 词·HSK1 核心）**：看英文与简笔画认汉字、辨声调与日常礼貌问候，助力全球儿童轻松学中文。
  - **儿童英语启蒙（240 词）**：12 大生活主题，支持看图认词、认意思、字母填空拼写（`C _ T`）与首字母自然拼读（Phonics）。
  - **古诗儿歌 & 自然科普（新增 62 题）**：内置儿童经典古诗词（`zh_poetry_kids.js`）与自然、动物、安全百科（`kids_life_science.js`）。
  - **口算小鱼塘（无限随机）**：1星 10 以内加减法（配直观黑白小鱼数感图）、2星 20 以内凑十法/破十法与填空、3星连加连减与两位数加减。
- **开放可插拔题库包（支持随时增删与更换）**：Kindle 内置「题库包管理」一键开关；提供零代码可视化编辑器 `tools/pack_studio.html` 和 CSV 转换脚本，家长可随时制作古诗、学校生字、西班牙语/日语等任意新题库。
- **100% 离线安全 + 柔和护眼提醒 + 家长乘法锁**：全程飞行模式离线运行；支持 **15 分钟 / 20 分钟 / 关闭** 柔和护眼提示（「小猫揉眼睛打哈欠，回合结束后引导盖被子休息」）；奖励鱼干、延长护眼时间与重置存档需答对乘法题解锁。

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
   - 下载 Release 中的 `MeowStudy-Kindle-v4.0.0.zip`，将 `apps/com.kids.meowstudy/` 复制到 Kindle 的 `apps/` 目录；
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
# 运行全量测试（严格 ES5、零 Emoji、双语字典一致性、688 条词库审计、v4.0 玩法与存档迁移）
node tests/verify_all.js

# 一键打包 GitHub Release 压缩包
python tools/build_release.py
```

非常欢迎全球家长与开发者通过 PR 贡献更多语言和学科题库包（西班牙语、日语、法语、古诗词、科普百科等），详情请见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 开源协议

MIT License © 2026 [caifengtech](mailto:caifengtech@gmail.com)
