/* =========================================================
 * MeowStudy (小猫学堂) v5.0 - 极简护眼大字双语字典 (i18n)
 * 严格 ES5 语法，零现代 Emoji，中英键值 100% 对齐
 * ========================================================= */

window.MeowI18n = (function () {
  var currentLang = "zh";

  var DICT = {
    zh: {
      appTitle: "小猫学堂",
      langToggle: "EN",
      hunger: "饱食",
      mood: "开心",
      growth: "成长",
      waterLabel: "水滴",
      todayShort: "今日 {n} 题",
      maxLevel: "Lv.12满级★",

      // 底部 4 大极简主导航
      navHome: "小猫窝",
      navPlay: "去答题",
      navGarden: "小花园",
      navMore: "更多",

      // 首页极简按钮
      careFeed: "喂鱼干",
      careBath: "泡泡浴",
      careBrush: "梳毛发",
      careTuck: "哄睡觉",
      goPlayBtn: "开始答题",
      goGardenBtn: "去种花 ({w}滴)",
      reviewShortBtn: "复习 {n} 道错题",

      // 去答题菜单（零滚屏双标签）
      diff1: "★ 1星",
      diff2: "★★ 2星",
      diff3: "★★★ 3星",
      cnt5: "5题局",
      cnt10: "10题局",
      playTabCore: "学科答题",
      playTabFun: "趣味答题",

      modePinyinName: "拼音冒险",
      modeMandarinName: "双语汉语",
      modeWordName: "英语单词",
      modeMathName: "口算鱼塘",
      modeTriviaName: "思维百科",
      modeMixName: "全科混合",
      modeReviewName: "复习错题 ({n})",

      miniCafeName: "甜品屋",
      miniMatchName: "翻翻乐",
      miniPatternName: "找规律",
      miniClockName: "小闹钟",

      // 翻页器通用
      prevPage: "◀ 上一页",
      nextPage: "下一页 ▶",
      pageInfo: "{cur} / {total}",

      // 甜品屋（5题一轮）
      cafeTitle: "猫咪甜品屋",
      cafeOrderTag: "甜品点单",
      cafePayTag: "收银算账",
      cafeRightOrder: "做出【{dessert}】！+{fish}鱼",
      cafeWrongOrder: "答案是【{ans}】",
      cafeMakeBtn: "下一单 >>",

      // 翻翻乐
      matchTitle: "猫爪翻翻乐",
      matchGuide: "已配对 {ok} / {pairs} 组",
      matchTip: "记住位置配对，通关得鱼干与水滴！",
      matchDone: "全部配对成功！+{fish}鱼 · +1水滴",
      matchReplay: "再来一局 >>",

      // 找规律（5题一轮）
      patternTitle: "珍珠找规律",
      patternGuide: "问号处该放哪一个？",
      patternRight: "选对啦！+{fish}鱼",
      patternWrong: "正确答案：【{ans}】",

      // 小闹钟（5题一轮）
      clockTitle: "滴答小闹钟",
      clockGuide: "现在是几点？",
      clockRight: "答对啦！+{fish}鱼",
      clockWrong: "正确答案：【{ans}】",

      // 答题页
      exitBtn: "退出",
      quizWaitTip: "选出正确答案，赚鱼干和水滴！",
      nextBtn: "下一题 >>",
      finishBtn: "看奖励 >>",
      streakText: "连对 {n}",
      progressLong: "{cur}/{total} · 对{ok}",
      ansRightTitle: "答对！+{fish}鱼{bonus}",
      ansRightBonus: " (连对+1)",
      ansWrongTitle: "正确答案：{ans}",
      ansWrongReview: " (已收错题)",

      // 题型标签与引导（简短大字）
      tagPyH2P: "选拼音",
      guidePyH2P: "选出正确拼音：",
      tagPyP2H: "找汉字",
      guidePyP2H: "拼一拼，选汉字：",
      tagPyTrain: "拼读火车",
      guidePyTrain: "拼起来是哪个字？",
      hintPyTrain: "拼读出汉字",
      tagWdC2E: "找英文",
      guideWdC2E: "「{cn}」的英文：",
      tagWdE2C: "认意思",
      guideWdE2C: "单词的意思是：",
      tagWdSpell: "拼写字母",
      guideWdSpell: "补全「{cn}」：",
      tagWdPhonics: "自然拼读",
      guideWdPhonics: "{ch} 开头，「{cn}」：",
      tagCnEn2Hz: "看英文选汉字",
      guideCnEn2Hz: "「{en}」对应汉字：",
      tagCnHz2Py: "认声调拼音",
      guideCnHz2Py: "「{en}」的拼音：",
      tagCnHz2En: "认英文意思",
      guideCnHz2En: "这个词的意思：",
      tagCustomQA: "古诗与百科",
      hintTopic: "主题：{cat}",
      hintCnLabel: "{cn}",
      hintEnLabel: "{en}",

      // 口算标签与精简解析
      tagMathAdd10: "10以内加法",
      guideMathAdd10: "一共几条鱼？",
      expMathAdd10: "{a} + {b} = {ans}",
      tagMathSub10: "10以内减法",
      guideMathSub10: "还剩几条鱼？",
      expMathSub10: "{a} - {b} = {ans}",
      tagMathFill10: "找神秘数",
      guideMathFill10: "凑够 {c} 条鱼：",
      expMathFill10: "{a} + {ans} = {c}",
      tagMathMake10: "凑十法加法",
      guideMathMake10: "凑十算一算：",
      expMathMake10: "{a}+{need}=10，10+{rem}={ans}",
      tagMathBreak10: "破十法减法",
      guideMathBreak10: "破十算一算：",
      expMathBreak10: "10-{b}={left}，{left}+{ones}={ans}",
      tagMathFill20: "20以内填空",
      guideMathFill20Add: "括号里填几？",
      expMathFill20Add: "{a} + {ans} = {c}",
      guideMathFill20Sub: "减掉几剩 {c}？",
      expMathFill20Sub: "{a} - {ans} = {c}",
      tagMathChain: "连加挑战",
      guideMathChain: "一步步算：",
      expMathChain: "{a}+{b}={mid}，+{c}={ans}",
      tagMathMix: "加减混合",
      guideMathMix: "先加再减：",
      expMathMix: "{a}+{b}={mid}，-{c}={ans}",
      tagMathTwoAdd: "两位数进位加",
      guideMathTwoAdd: "小心进位算一算：",
      expMathTwoAdd: "{t1}+{t2}={ts}，{o1}+{o2}={os} -> {ans}",
      tagMathTwoSub: "两位数退位减",
      guideMathTwoSub: "小心退位算一算：",
      expMathTwoSub: "{t1}-{t2}={ts}，{o1}-{o2}={os} -> {ans}",
      tagMathCompare: "火眼金睛比大小",
      guideMathCompare: "哪道算式得数最大？",
      mathCompareMain: "比一比谁最大",
      tagMathMul: "乘法口诀大挑战",
      guideMathMul: "算一算乘法等于几：",
      tagMathMulFill: "乘法逆向填空",
      guideMathMulFill: "括号里填几？",
      tagMathDiv: "表内除法挑战",
      guideMathDiv: "平均分成几份？",
      guideMathDivFill: "除数是几？",
      tagMathMulMix: "先乘后加减混合",
      guideMathMulMix: "记住先算乘法哦：",

      // 结算页
      sumPerfect: "满分太棒啦！",
      sumGood: "闯关成功！对 {ok}/{total}",
      sumKeep: "继续加油！对 {ok}/{total}",
      sumReward: "+{fish}鱼{bonus} · +{exp}成长 · +{w}水滴",
      sumBonus: "(全对+{b})",
      sumNoteNormal: "快去小花园给 36 种花浇水吧！",
      sumNoteNoWater: "本轮需答对 ≥ {need} 题才给水滴，加油！",
      sumNoteLevelUp: "升级啦！Lv.{lv} {title}！",
      backHomeBtn: "回小猫窝",
      replayBtn: "再答一轮",

      // 小花园（36种花 · 稀有度分级）
      gardenTabPlant: "种花浇水",
      gardenTabAlbum: "36花图鉴 ({ok}/{total})",
      gardenWaterOwned: "魔法水滴：{w} 滴",
      gardenWaterBtn: "浇 1 滴水 ({w}滴)",
      gardenNoWaterBtn: "水滴不够，去答题赚水滴",
      gardenFullBtn: "已盛开！换下一朵",
      rarity1: "★ 普通花 · 需4滴水",
      rarity2: "★★ 珍稀花 · 需6滴水",
      rarity3: "★★★ 传说花 · 需8滴水",
      gardenStage0: "种子待浇水 (0/{need})",
      gardenStage1: "长出小嫩芽 ({cur}/{need})",
      gardenStage2: "结出花骨朵 ({cur}/{need})",
      gardenStage3: "盛开！+{f}鱼 · {tip}",
      gardenPlaceBtn: "摆进小猫窝",
      gardenPlacedBtn: "★ 已摆在猫窝",
      gardenPrevSeed: "◀ 上一朵",
      gardenNextSeed: "下一朵 ▶",
      gardenSeedPos: "{name} ({cur}/{total})",
      gardenBloomTag: "已盛开★",
      gardenLockTag: "未开花",

      // 更多（零食 / 衣橱 / 战绩图鉴 / 设置与重置）
      moreTabSnacks: "零食",
      moreTabWardrobe: "衣橱",
      moreTabStats: "战绩",
      moreTabSettings: "设置",

      foodEffect: "饱+{h} 乐+{m} 经验+{e}",
      feedCostBtn: "喂 ({c}鱼)",
      needFishBtn: "需 {c} 鱼",
      gearWornBtn: "已穿 (脱下)",
      gearWearBtn: "换上",
      gearBuyBtn: "买 ({c}鱼)",
      slotHead: "头饰",
      slotNeck: "颈饰",
      slotDress: "裙装",
      slotBack: "背饰",
      slotHand: "手持",
      slotRoom: "房间",

      statsSubSummary: "战绩与勋章",
      statsSubAlbums: "闺蜜与甜品",
      statTotalCorrect: "总答对",
      statTodayStreak: "今日 / {d}天",
      statMastered: "已掌握词",
      statBadgeCount: "勋章",
      badgeUnlocked: "已获得",
      friendsTitle: "动物闺蜜",
      dessertsTitle: "甜品图鉴 ({ok}/{total})",

      // 设置 & 数据重置
      setSubGeneral: "护眼与重置",
      setSubPacks: "题库开关",
      setSubNames: "小猫改名",
      parentSwitchLang: "语言：切换英文 (English)",
      parentEyeLabel: "护眼休息提醒：",
      eyeOpt15: "15分钟",
      eyeOpt20: "20分钟",
      eyeOpt0: "关闭",
      parentGiftBtn: "家长奖 10 鱼干",
      parentResetBtn: "重置全部数据",
      resetHint: "重置会清空鱼干、等级、装扮、花朵与答题记录（需家长验证）",
      packEnabled: "已开",
      packDisabled: "已关",
      packCountUnit: "{n}词",

      pmTitle: "家长验证",
      pmDescGift: "奖 10 鱼干，请答乘法题：",
      pmDescReset: "确认清空全部数据？请答乘法题：",
      pmDescEye: "继续玩一会，请答乘法题：",
      pmCancel: "取消",

      // 温柔护眼弹窗
      eyeTitle: "小猫揉眼睛啦~",
      eyePy: "ràng yǎn jing xiū xi yí xià ba!",
      eyeCn: "已玩 {m} 分钟，帮小猫盖被子，看看远处吧！",
      eyeTuckBtn: "盖被子休息眼睛",
      eyeSnoozeBtn: "家长解锁再玩",

      // 简洁大字对话
      speechWelcomePy: "miāo~ wǒ men qù dá tí zhòng huā ba!",
      speechWelcomeCn: "喵~ 去答题赚水滴种花吧！",
      speechHungryPy: "wǒ è la, kuài wèi wǒ yú gān!",
      speechHungryCn: "肚子饿啦，快喂我小鱼干！",
      speechNoFishPy: "yú gān bú gòu la, qù dá tí ba!",
      speechNoFishCn: "鱼干不够啦，去答题赚鱼干！",
      speechLevelUpPy: "tài bàng la! wǒ shēng jí la!",
      speechLevelUpCn: "升级啦！Lv.{lv} {title}！",
      speechGearPy: "xīn zhuāng bàn zhēn piào liang!",
      speechGearCn: "换上【{name}】好看吗？",
      speechGiftPy: "xiè xie bà ba mā ma!",
      speechGiftCn: "收到家长奖励 10 鱼干！",
      speechResetPy: "shù jù yǐ chóng zhì, xīn kāi shǐ!",
      speechResetCn: "全部数据已重置，重新出发！",
      speechAfterQuizPy: "nǐ zhēn bàng, zhuàn dào shuǐ dī la!",
      speechAfterQuizCn: "你真棒！快去浇花吧！",
      speechBathPy: "xǐ zǎo zǎo, xiāng pēn pēn!",
      speechBathCn: "洗完泡泡浴香喷喷！",
      speechBrushPy: "shū máo fà, hǎo kāi xīn!",
      speechBrushCn: "梳完毛发软绵绵！",
      speechTuckPy: "gài bèi zi, hù yǎn jing~",
      speechTuckCn: "盖好被子，休息眼睛吧~"
    },

    en: {
      appTitle: "MeowStudy",
      langToggle: "中文",
      hunger: "Full",
      mood: "Happy",
      growth: "EXP",
      waterLabel: "Drops",
      todayShort: "Today {n}",
      maxLevel: "Lv.12 MAX★",

      navHome: "Home",
      navPlay: "Quiz",
      navGarden: "Garden",
      navMore: "More",

      careFeed: "Feed",
      careBath: "Bath",
      careBrush: "Brush",
      careTuck: "Nap",
      goPlayBtn: "Start Quiz",
      goGardenBtn: "Garden ({w})",
      reviewShortBtn: "Review {n} Mistakes",

      diff1: "★ Lv.1",
      diff2: "★★ Lv.2",
      diff3: "★★★ Lv.3",
      cnt5: "5 Qs",
      cnt10: "10 Qs",
      playTabCore: "Subjects",
      playTabFun: "Fun Quizzes",

      modePinyinName: "Pinyin",
      modeMandarinName: "Chinese",
      modeWordName: "English",
      modeMathName: "Math",
      modeTriviaName: "Brain & Fact",
      modeMixName: "All Mix",
      modeReviewName: "Review ({n})",

      miniCafeName: "Cafe",
      miniMatchName: "Memory",
      miniPatternName: "Patterns",
      miniClockName: "Clock",

      prevPage: "◀ Prev",
      nextPage: "Next ▶",
      pageInfo: "{cur} / {total}",

      cafeTitle: "Kitty Cafe",
      cafeOrderTag: "Order",
      cafePayTag: "Cashier",
      cafeRightOrder: "Baked [{dessert}]! +{fish} Fish",
      cafeWrongOrder: "Answer: [{ans}]",
      cafeMakeBtn: "Next Order >>",

      matchTitle: "Memory Match",
      matchGuide: "Matched {ok} / {pairs}",
      matchTip: "Match all pairs to win fish & 1 drop!",
      matchDone: "All matched! +{fish} Fish · +1 Drop",
      matchReplay: "Play Again >>",

      patternTitle: "Pearl Pattern",
      patternGuide: "Which fills the '?'",
      patternRight: "Great! +{fish} Fish",
      patternWrong: "Answer: [{ans}]",

      clockTitle: "Kitty Clock",
      clockGuide: "What time is it?",
      clockRight: "Right! +{fish} Fish",
      clockWrong: "Time is [{ans}]",

      exitBtn: "Exit",
      quizWaitTip: "Tap an answer to win fish & drops!",
      nextBtn: "Next >>",
      finishBtn: "Rewards >>",
      streakText: "Streak {n}",
      progressLong: "{cur}/{total} · OK {ok}",
      ansRightTitle: "Right! +{fish} Fish{bonus}",
      ansRightBonus: " (+1)",
      ansWrongTitle: "Answer: {ans}",
      ansWrongReview: " (Saved)",

      tagPyH2P: "Pinyin",
      guidePyH2P: "Pick Pinyin:",
      tagPyP2H: "Hanzi",
      guidePyP2H: "Pick Character:",
      tagPyTrain: "Blend",
      guidePyTrain: "Blend to find Hanzi:",
      hintPyTrain: "Blend aloud",
      tagWdC2E: "English",
      guideWdC2E: "English for \"{cn}\":",
      tagWdE2C: "Meaning",
      guideWdE2C: "Meaning of word:",
      tagWdSpell: "Spelling",
      guideWdSpell: "Spell \"{cn}\":",
      tagWdPhonics: "Phonics",
      guideWdPhonics: "Starts with {ch} ({cn}):",
      tagCnEn2Hz: "Chinese",
      guideCnEn2Hz: "Hanzi for \"{en}\":",
      tagCnHz2Py: "Tones",
      guideCnHz2Py: "Pinyin for \"{en}\":",
      tagCnHz2En: "Meaning",
      guideCnHz2En: "What does this mean?",
      tagCustomQA: "Poems & Science",
      hintTopic: "Topic: {cat}",
      hintCnLabel: "{cn}",
      hintEnLabel: "{en}",

      tagMathAdd10: "Add (1-10)",
      guideMathAdd10: "How many fish?",
      expMathAdd10: "{a} + {b} = {ans}",
      tagMathSub10: "Sub (1-10)",
      guideMathSub10: "How many left?",
      expMathSub10: "{a} - {b} = {ans}",
      tagMathFill10: "Missing #",
      guideMathFill10: "Make {c} fish:",
      expMathFill10: "{a} + {ans} = {c}",
      tagMathMake10: "Make-10",
      guideMathMake10: "Use Make-10:",
      expMathMake10: "{a}+{need}=10, 10+{rem}={ans}",
      tagMathBreak10: "Break-10",
      guideMathBreak10: "Use Break-10:",
      expMathBreak10: "10-{b}={left}, {left}+{ones}={ans}",
      tagMathFill20: "Fill Blank",
      guideMathFill20Add: "Missing number?",
      expMathFill20Add: "{a} + {ans} = {c}",
      guideMathFill20Sub: "Subtract what?",
      expMathFill20Sub: "{a} - {ans} = {c}",
      tagMathChain: "Chain Add",
      guideMathChain: "Step by step:",
      expMathChain: "{a}+{b}={mid}, +{c}={ans}",
      tagMathMix: "Add & Sub",
      guideMathMix: "Add then sub:",
      expMathMix: "{a}+{b}={mid}, -{c}={ans}",
      tagMathTwoAdd: "2-Digit Carry Add",
      guideMathTwoAdd: "Watch the carry:",
      expMathTwoAdd: "{t1}+{t2}={ts}, {o1}+{o2}={os} -> {ans}",
      tagMathTwoSub: "2-Digit Borrow Sub",
      guideMathTwoSub: "Watch the borrow:",
      expMathTwoSub: "{t1}-{t2}={ts}, {o1}-{o2}={os} -> {ans}",
      tagMathCompare: "Pick Largest",
      guideMathCompare: "Which expression is largest?",
      mathCompareMain: "Find Largest",
      tagMathMul: "Multiplication",
      guideMathMul: "Multiply carefully:",
      tagMathMulFill: "Missing Factor",
      guideMathMulFill: "Find missing number:",
      tagMathDiv: "Division",
      guideMathDiv: "Divide equally:",
      guideMathDivFill: "Find the divisor:",
      tagMathMulMix: "Order of Ops",
      guideMathMulMix: "Multiply BEFORE add/sub:",

      sumPerfect: "Perfect Score!",
      sumGood: "Well Done! {ok}/{total}",
      sumKeep: "Keep Going! {ok}/{total}",
      sumReward: "+{fish} Fish{bonus} · +{exp} EXP · +{w} Drops",
      sumBonus: " (+{b})",
      sumNoteNormal: "Go water your 36 flowers in the Garden!",
      sumNoteNoWater: "Score at least {need} right to earn water drops!",
      sumNoteLevelUp: "Level Up! Lv.{lv} {title}!",
      backHomeBtn: "Home",
      replayBtn: "Play Again",

      gardenTabPlant: "Water Plant",
      gardenTabAlbum: "36 Flowers ({ok}/{total})",
      gardenWaterOwned: "Water Drops: {w}",
      gardenWaterBtn: "Water 1 Drop ({w})",
      gardenNoWaterBtn: "Need Drops! Go Quiz",
      gardenFullBtn: "Bloomed! Pick Next",
      rarity1: "★ Common · 4 Drops",
      rarity2: "★★ Rare · 6 Drops",
      rarity3: "★★★ Legend · 8 Drops",
      gardenStage0: "Seed (0/{need})",
      gardenStage1: "Sprout ({cur}/{need})",
      gardenStage2: "Flower Bud ({cur}/{need})",
      gardenStage3: "Bloomed! +{f} Fish · {tip}",
      gardenPlaceBtn: "Show in Room",
      gardenPlacedBtn: "★ In Room",
      gardenPrevSeed: "◀ Prev",
      gardenNextSeed: "Next ▶",
      gardenSeedPos: "{name} ({cur}/{total})",
      gardenBloomTag: "Bloomed★",
      gardenLockTag: "Locked",

      moreTabSnacks: "Food",
      moreTabWardrobe: "Closet",
      moreTabStats: "Stats",
      moreTabSettings: "Setup",

      foodEffect: "Full+{h} Happy+{m} EXP+{e}",
      feedCostBtn: "Feed ({c})",
      needFishBtn: "Need {c}",
      gearWornBtn: "Worn (Off)",
      gearWearBtn: "Wear",
      gearBuyBtn: "Buy ({c})",
      slotHead: "Head",
      slotNeck: "Neck",
      slotDress: "Dress",
      slotBack: "Back",
      slotHand: "Hand",
      slotRoom: "Room",

      statsSubSummary: "Stats & Badges",
      statsSubAlbums: "Friends & Cafe",
      statTotalCorrect: "Total OK",
      statTodayStreak: "Today / {d}d",
      statMastered: "Mastered",
      statBadgeCount: "Badges",
      badgeUnlocked: "Unlocked",
      friendsTitle: "Besties",
      dessertsTitle: "Desserts ({ok}/{total})",

      setSubGeneral: "Eye & Reset",
      setSubPacks: "Packs",
      setSubNames: "Rename",
      parentSwitchLang: "Language: Switch to 中文",
      parentEyeLabel: "Eye-Rest Timer:",
      eyeOpt15: "15 min",
      eyeOpt20: "20 min",
      eyeOpt0: "Off",
      parentGiftBtn: "Gift 10 Fish",
      parentResetBtn: "Reset All Data",
      resetHint: "Clears all fish, level, flowers, outfits & progress (Parent Lock).",
      packEnabled: "ON",
      packDisabled: "OFF",
      packCountUnit: "{n} items",

      pmTitle: "Parent Lock",
      pmDescGift: "Gift 10 fish. Solve:",
      pmDescReset: "Reset ALL data? Solve:",
      pmDescEye: "Play more? Solve:",
      pmCancel: "Cancel",

      eyeTitle: "Kitty is Sleepy~",
      eyePy: "Xiu xi yan jing ba!",
      eyeCn: "{m} min played! Tuck kitty in and rest your eyes!",
      eyeTuckBtn: "Tuck In & Rest Eyes",
      eyeSnoozeBtn: "Parent Unlock",

      speechWelcomePy: "Nǐ hǎo! Let's quiz & grow flowers!",
      speechWelcomeCn: "Meow~ Quiz to earn drops & grow flowers!",
      speechHungryPy: "Wǒ è la!",
      speechHungryCn: "Tummy rumbling! Feed me fish!",
      speechNoFishPy: "Méi yǒu yú gān!",
      speechNoFishCn: "No fish left! Go take a quiz!",
      speechLevelUpPy: "Tài bàng la!",
      speechLevelUpCn: "Level Up! Lv.{lv} {title}!",
      speechGearPy: "Hǎo piào liang!",
      speechGearCn: "Do you like [{name}]?",
      speechGiftPy: "Xiè xie!",
      speechGiftCn: "Got 10 gift fish from parents!",
      speechResetPy: "Xīn kāi shǐ!",
      speechResetCn: "All data reset! Fresh start!",
      speechAfterQuizPy: "Nǐ zhēn bàng!",
      speechAfterQuizCn: "Awesome! Go water your flowers!",
      speechBathPy: "Xǐ zǎo zǎo!",
      speechBathCn: "Bubble bath! Clean & fluffy!",
      speechBrushPy: "Shū máo fà!",
      speechBrushCn: "Brushed & super happy!",
      speechTuckPy: "Wǎn ān!",
      speechTuckCn: "Cozy blanket! Rest your eyes~"
    }
  };

  var STAGE_TITLES = {
    zh: [
      "奶猫团子", "好奇奶猫", "识字花猫", "拼音侦探",
      "单词达人", "小学猫咪", "博学猫长", "银星骑士",
      "智慧博士", "探险船长", "银河大侠", "传说猫王"
    ],
    en: [
      "Baby Kitty", "Curious Cat", "Tabby Star", "Pinyin Pro",
      "Word Star", "School Cat", "Scholar Cat", "Star Knight",
      "Dr. Kitty", "Cap. Meow", "Galaxy Cat", "Cat King"
    ]
  };

  var PET_TALKS = {
    zh: [
      { py: "miāo~ hǎo shū fu ya!", cn: "喵~ 摸摸头好舒服呀！" },
      { py: "qù dá tí zhuàn shuǐ dī zhòng huā ba!", cn: "去答题赚水滴种 15 种花吧！" },
      { py: "kàn kàn 15 duǒ huā néng kāi jǐ duǒ!", cn: "猜猜我们能种开多少朵花？" },
      { py: "dá tí hǎo wán yòu hù yǎn!", cn: "墨水屏大字答题不伤眼睛！" },
      { py: "tián pǐn wū hé nào zhōng yě néng zhuàn shuǐ dī!", cn: "甜品屋和闹钟也能赚水滴哦！" }
    ],
    en: [
      { py: "Nǐ hǎo! (Hello!)", cn: "Purr~ That head rub feels great!" },
      { py: "Zhòng huā! (Grow flowers!)", cn: "Quiz to earn drops for 15 flowers!" },
      { py: "Hù yǎn! (Eye-friendly!)", cn: "Big crisp E-Ink text protects eyes!" },
      { py: "Jiā yóu! (Go go!)", cn: "Every quiz gives fish & water drops!" }
    ]
  };

  function setLang(lang) { currentLang = (lang === "en") ? "en" : "zh"; }
  function getLang() { return currentLang; }

  function t(key, params) {
    var table = DICT[currentLang] || DICT.zh;
    var text = table.hasOwnProperty(key) ? table[key] : (DICT.zh[key] || key);
    if (params) {
      for (var k in params) {
        if (params.hasOwnProperty(k)) {
          text = text.replace(new RegExp("\\{" + k + "\\}", "g"), String(params[k]));
        }
      }
    }
    return text;
  }

  function pick(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[currentLang] || obj.en || obj.zh || "";
  }

  function getStageTitle(level) {
    var arr = STAGE_TITLES[currentLang] || STAGE_TITLES.zh;
    var idx = (level || 1) - 1;
    if (idx < 0) idx = 0;
    if (idx >= arr.length) idx = arr.length - 1;
    return arr[idx];
  }

  function getPetTalks() {
    return PET_TALKS[currentLang] || PET_TALKS.zh;
  }

  return {
    DICT: DICT,
    setLang: setLang,
    getLang: getLang,
    t: t,
    pick: pick,
    getStageTitle: getStageTitle,
    getPetTalks: getPetTalks
  };
})();
