/* =========================================================
 * MeowStudy (小猫学堂) v3.0 - 中英文双语国际化模块 (i18n)
 * 严格 ES5 语法，兼容 Kindle 5.13.6 老版 WebKit 与现代浏览器
 * ========================================================= */

window.MeowI18n = (function () {
  var currentLang = "zh";

  var DICT = {
    zh: {
      appTitle: "小猫学堂",
      langToggle: "EN",
      langName: "中文",
      hunger: "饱食度",
      mood: "开心值",
      growth: "成长",
      maxLevel: "Lv.12满级★",
      stageHint: "[点一点小猫摸摸头，听它说带拼音的话]",
      quickFeedBtn: "喂小鱼干",
      quickFeedSub: "消耗 1 鱼干 · 饱食+20",
      goPlayBtn: "答题赚鱼干",
      goPlaySub: "拼音 · 汉语 · 单词 · 口算",
      dailyGoalTitle: "★ 今日喂猫小目标",
      dailyGoalLine: "今日答对 <b>{today}</b> 题 · 累计 <b>{total}</b> 题 · 连续打卡 <b>{days}</b> 天",
      dailyGoalBadge1: "【目标：今日10题】",
      dailyGoalBadge2: "【今日小学霸！】",
      dailyGoalBadge3: "【今日超级冠军！】",
      reviewBannerBtn: "[复习] 小复习篮里有 {count} 道题，帮小猫消灭它们！",

      // 底部导航
      navHome: "小猫窝",
      navPlay: "去答题",
      navShop: "小鱼店",
      navStats: "成长录",

      // 选关与难度
      diffCardTitle: "★ 难度星级 & 每轮题数",
      diff1: "★ 1星启蒙",
      diff2: "★★ 2星进阶",
      diff3: "★★★ 3星学霸",
      cnt5: "5题 轻松局",
      cnt10: "10题 大闯关(满分+5)",
      diffDesc1: "1星启蒙：基础高频字词 + 简单英语 + 10以内小鱼口算",
      diffDesc2: "2星进阶：易混声韵母与拼读火车 + 常用词 + 20以内凑十破十口算",
      diffDesc3: "3星学霸：双字词语 + 进阶词汇 + 连加减与两位数口算",
      modeCardTitle: "♥ 选择游戏关卡（已启用 {total} 词 + 无限口算）",
      modePinyinName: "拼音大冒险",
      modePinyinDesc: "{n}词 · 选拼音/找汉字/火车",
      modeMandarinName: "双语学汉语",
      modeMandarinDesc: "{n}词 · 中英对照认汉字声调",
      modeWordName: "小猫学单词",
      modeWordDesc: "{n}词 · 看图认词/拼写/拼读",
      modeMathName: "口算小鱼塘",
      modeMathDesc: "无限题 · 加减/凑十/连加减",
      modeMixName: "全科混合闯关",
      modeMixDesc: "已启用题库 + 口算大乱斗！",
      modeReviewName: "消灭小错题",
      modeReviewHas: "篮里有 {n} 道错题等你消灭！",
      modeReviewEmpty: "暂无错题，全部掌握啦！",
      modeNoPackHint: "请先在「成长录」启用对应题库包",

      // 答题页
      exitBtn: "退出",
      quizWaitTip: "请点上面 4 个按钮选择答案，答对赚小鱼干！",
      nextBtn: "下一题 >>",
      finishBtn: "查看本轮奖励 >>",
      streakText: "连对 {n} 题!",
      progressLong: "第 {cur} / {total} 题 · 已对 {ok}",
      ansRightTitle: "答对啦！小鱼干 +{fish} {bonus}",
      ansRightBonus: "（连对奖+1！）",
      ansWrongTitle: "没关系！正确答案是：{ans}",
      ansWrongReview: "（已收进小复习篮）",

      // 题型标签与引导
      tagPyH2P: "拼音大冒险 · 选拼音",
      guidePyH2P: "这个字的正确拼音是哪一个？",
      tagPyP2H: "拼音大冒险 · 找汉字",
      guidePyP2H: "拼一拼这个拼音，选出正确的字！",
      tagPyTrain: "拼读小火车 · 拼一拼",
      guidePyTrain: "把声母和韵母拼起来，是哪个字？",
      hintPyTrain: "大声拼读出来，找到正确的汉字！",
      tagWdC2E: "小猫学单词 · 找英文",
      guideWdC2E: "「{cn}」用英文怎么说？",
      tagWdE2C: "小猫学单词 · 认意思",
      guideWdE2C: "这个英文单词是什么意思呀？",
      tagWdSpell: "字母拼写秀",
      guideWdSpell: "补上缺少的字母，拼出「{cn}」：",
      tagWdPhonics: "自然拼读 · 找首字母",
      guideWdPhonics: "哪个单词以字母 {ch} 开头，意思是「{cn}」？",
      tagCnEn2Hz: "双语学汉语 · 看英文选汉字",
      guideCnEn2Hz: "英文「{en}」对应的汉字是哪一个？",
      tagCnHz2Py: "双语学汉语 · 认声调拼音",
      guideCnHz2Py: "这个汉字「{en}」的正确拼音是？",
      tagCnHz2En: "双语学汉语 · 认英文意思",
      guideCnHz2En: "这个汉语词是什么意思？",
      tagCustomQA: "自定义题库闯关",
      hintTopic: "主题：{cat}",
      hintCnLabel: "中文：{cn}",
      hintEnLabel: "英文：{en}",

      // 口算双语标签与解析
      tagMathAdd10: "小猫口算 · 10以内加法",
      guideMathAdd10: "帮小猫数一数，一共有几条鱼？",
      expMathAdd10: "{a} 加 {b} 等于 {ans}！（合起来一共 {ans} 条小鱼）",
      tagMathSub10: "小猫口算 · 10以内减法",
      guideMathSub10: "小猫吃掉了一些，还剩几条鱼？",
      expMathSub10: "{a} 减 {b} 等于 {ans}！（剩 {ans} 条小鱼）",
      tagMathFill10: "小猫口算 · 找神秘数",
      guideMathFill10: "括号里填几，小猫才能凑够 {c} 条鱼？",
      expMathFill10: "{a} 再加上 {ans} 就等于 {c} 啦！",
      tagMathMake10: "小猫口算 · 凑十法进位加",
      guideMathMake10: "用「凑十法」算一算等于几？",
      expMathMake10: "凑十法：把 {b} 分成 {need} 和 {rem}，{a}+{need}=10，10+{rem}={ans}！",
      tagMathBreak10: "小猫口算 · 破十法退位减",
      guideMathBreak10: "用「破十法」算一算还剩几？",
      expMathBreak10: "破十法：把 {a} 分成 10 和 {ones}，10-{b}={left}，{left}+{ones}={ans}！",
      tagMathFill20: "小猫口算 · 20以内填空",
      guideMathFill20Add: "想一想，括号里藏着数字几？",
      expMathFill20Add: "{c} 减去 {a} 等于 {ans}，所以 {a} + {ans} = {c}！",
      guideMathFill20Sub: "想一想，减掉几才会剩下 {c}？",
      expMathFill20Sub: "{a} 减去 {c} 等于 {ans}，所以 {a} - {ans} = {c}！",
      tagMathChain: "小猫口算 · 连加大挑战",
      guideMathChain: "从左到右一步步算一算！",
      expMathChain: "先算 {a} + {b} = {mid}，再加 {c} = {ans}！",
      tagMathMix: "小猫口算 · 加减混合",
      guideMathMix: "先加再减，小猫相信你一定行！",
      expMathMix: "先算 {a} + {b} = {mid}，再减 {c} = {ans}！",
      tagMathTwoAdd: "小猫口算 · 两位数加法",
      guideMathTwoAdd: "十位加十位，个位加个位！",
      expMathTwoAdd: "十位 {t1}+{t2}={ts}，个位 {o1}+{o2}={os}，合起来是 {ans}！",
      tagMathTwoSub: "小猫口算 · 两位数减法",
      guideMathTwoSub: "十位减十位，个位减个位！",
      expMathTwoSub: "十位 {t1}-{t2}={ts}，个位 {o1}-{o2}={os}，结果是 {ans}！",

      // 结算页
      sumPerfect: "满分大满贯！小猫为你鼓掌！",
      sumGood: "闯关成功！答对 {ok} / {total} 题",
      sumKeep: "继续加油！答对 {ok} / {total} 题",
      sumReward: "获得小鱼干 +{fish}{bonus} · 成长 +{exp}",
      sumBonus: "（含满分奖+{b}）",
      sumNoteNormal: "快回到小猫窝，喂给【{name}】或去小鱼店攒新装扮吧！",
      sumNoteLevelUp: "【恭喜升级！】{name} 进化成了 Lv.{lv} {title}！",
      backHomeBtn: "回去喂小猫",
      replayBtn: "再玩一轮",

      // 商店
      shopFoodTitle: "★ 美味猫零食（立刻喂给小猫）",
      shopGearTitle: "♥ 14 款装扮与猫窝玩具（永久收集）",
      foodEffect: "饱食+{h} · 开心+{m} · 成长+{e}",
      feedCostBtn: "喂给小猫 ({c} 鱼干)",
      needFishBtn: "需要 {c} 鱼干",
      gearWornBtn: "已穿戴（点此取下）",
      gearWearBtn: "穿上装扮",
      gearBuyBtn: "兑换 ({c} 鱼干)",

      // 成长录 & 题库包管理 & 家长锁
      statsTitle: "★ 小朋友成长档案",
      statTotalCorrect: "累计答对题数",
      statTodayStreak: "今日答对 / 连续 {d} 天",
      statPyMaster: "已掌握拼音/汉语",
      statWdMaster: "已掌握英语单词",
      statMathCorrect: "口算答对题数",
      statBadgeCount: "已解锁荣誉勋章",
      packsTitle: "★ 题库包管理（可自由增删与切换）",
      packsHint: "勾选启用需要的题库包，支持放入自定义 packs/*.js 文件扩展！",
      packEnabled: "已启用",
      packDisabled: "未启用",
      packCountUnit: "{n} 词",
      badgesTitle: "★ 12 枚荣誉勋章墙",
      badgeUnlocked: "已获得",
      renameTitle: "♥ 给小猫挑一个可爱的名字",
      parentTitle: "[家长专区] 语言与防误触设置",
      parentHint: "可用 tools/pack_studio.html 或编辑 packs/*.js 自由增加/更换任意语言和学科题库。",
      parentSwitchLang: "切换英文界面 (Switch to English)",
      parentGiftBtn: "家长奖 10 鱼干",
      parentResetBtn: "重置游戏存档",
      pmTitle: "[家长验证]",
      pmDescGift: "奖励 10 条小鱼干，请家长先答对这道乘法题：",
      pmDescReset: "重置存档前，请家长先答对这道乘法题：",
      pmCancel: "取消返回",

      // 猫猫默认对话与状态提示
      speechWelcomePy: "miāo~ huān yíng lái dào xiǎo māo xué táng!",
      speechWelcomeCn: "喵~ 欢迎来到小猫学堂！一起答题喂小鱼干吧！",
      speechHungryPy: "dù zi gū lū jiào la, kuài dá tí wèi wǒ ba!",
      speechHungryCn: "肚子咕噜叫啦，快答题喂我吧！",
      speechNoFishPy: "xiǎo yú gān bú gòu la! qù dá tí zhuàn yú gān ba!",
      speechNoFishCn: "小鱼干不够啦！去答题赚鱼干吧！",
      speechLevelUpPy: "tài bàng la! wǒ shēng dào Lv.{lv} la!",
      speechLevelUpCn: "太棒啦！我升级成【Lv.{lv} {title}】啦！",
      speechGearPy: "xiè xie nǐ! wǒ dài shàng xīn zhuāng bàn hǎo kàn ma?",
      speechGearCn: "谢谢你！我戴上【{name}】好看吗？",
      speechGiftPy: "bà ba mā ma jiǎng lì le 10 tiáo xiǎo yú gān!",
      speechGiftCn: "爸爸妈妈奖励了 10 条小鱼干！",
      speechResetPy: "xīn kāi shǐ! wǒ men yì qǐ kuài lè xué xí ba!",
      speechResetCn: "新开始！我们一起快乐学习吧！",
      speechAfterQuizPy: "nǐ zhēn lì hài! kuài gěi wǒ chī xiǎo yú gān ba!",
      speechAfterQuizCn: "你真厉害！快给我吃小鱼干吧！"
    },

    en: {
      appTitle: "MeowStudy",
      langToggle: "中文",
      langName: "English",
      hunger: "Fullness",
      mood: "Happy",
      growth: "EXP",
      maxLevel: "Lv.12 MAX★",
      stageHint: "[Tap your kitten to pet & hear bilingual greetings!]",
      quickFeedBtn: "Feed Fish",
      quickFeedSub: "Cost 1 Fish · Full+20",
      goPlayBtn: "Play & Earn",
      goPlaySub: "Chinese · English · Math",
      dailyGoalTitle: "★ Daily Learning Goal",
      dailyGoalLine: "Today: <b>{today}</b> · Total: <b>{total}</b> · Streak: <b>{days}</b> d",
      dailyGoalBadge1: "[Goal: 10 today]",
      dailyGoalBadge2: "[Great Learner!]",
      dailyGoalBadge3: "[Super Star Today!]",
      reviewBannerBtn: "[Review] {count} tricky items waiting. Help kitty clear them!",

      navHome: "Home",
      navPlay: "Quiz",
      navShop: "Shop",
      navStats: "Profile",

      diffCardTitle: "★ Difficulty & Round Length",
      diff1: "★ Starter",
      diff2: "★★ Explorer",
      diff3: "★★★ Master",
      cnt5: "5 Qs Quick",
      cnt10: "10 Qs Challenge (+5)",
      diffDesc1: "Starter: Basic Chinese/English words + 1-10 Fish Math",
      diffDesc2: "Explorer: Pinyin tones + daily vocab + 1-20 Make-10 Math",
      diffDesc3: "Master: 2-char Chinese words + longer vocab + 2-digit Math",
      modeCardTitle: "♥ Choose Adventure ({total} active items + ∞ Math)",
      modePinyinName: "Pinyin Quest",
      modePinyinDesc: "{n} items · Hanzi & Tones",
      modeMandarinName: "Learn Chinese",
      modeMandarinDesc: "{n} items · English ↔ Mandarin",
      modeWordName: "English Words",
      modeWordDesc: "{n} items · Pictures & Phonics",
      modeMathName: "Math Fish Pond",
      modeMathDesc: "Endless · Add/Sub & Make-10",
      modeMixName: "All-in-One Mix",
      modeMixDesc: "Chinese + English + Math!",
      modeReviewName: "Review Basket",
      modeReviewHas: "{n} items ready to review!",
      modeReviewEmpty: "All clear! Zero mistakes!",
      modeNoPackHint: "Enable a pack in Profile first",

      exitBtn: "Exit",
      quizWaitTip: "Tap one of the 4 big buttons above to earn fish!",
      nextBtn: "Next Question >>",
      finishBtn: "See Rewards >>",
      streakText: "{n} Streak!",
      progressLong: "Q {cur}/{total} · Correct {ok}",
      ansRightTitle: "Awesome! Fish +{fish} {bonus}",
      ansRightBonus: "(Streak +1!)",
      ansWrongTitle: "Nice try! Answer: {ans}",
      ansWrongReview: "(Added to Review Basket)",

      tagPyH2P: "Pinyin Quest · Pick Pinyin",
      guidePyH2P: "Which Pinyin matches this character?",
      tagPyP2H: "Pinyin Quest · Find Hanzi",
      guidePyP2H: "Read the Pinyin and pick the character!",
      tagPyTrain: "Pinyin Train · Blend It",
      guidePyTrain: "Blend the two sounds into a character:",
      hintPyTrain: "Say it out loud and pick the character!",
      tagWdC2E: "English Words · Picture Quiz",
      guideWdC2E: "Which English word means \"{cn}\"?",
      tagWdE2C: "English Words · Meaning",
      guideWdE2C: "What does this English word mean?",
      tagWdSpell: "Spelling & Missing Letter",
      guideWdSpell: "Fill in the missing letter ({cn}):",
      tagWdPhonics: "Phonics · Starting Letter",
      guideWdPhonics: "Which word starts with {ch} ({cn})?",
      tagCnEn2Hz: "Learn Chinese · Find Hanzi",
      guideCnEn2Hz: "Which Chinese character means \"{en}\"?",
      tagCnHz2Py: "Learn Chinese · Pinyin & Tone",
      guideCnHz2Py: "How do you read \"{en}\" in Pinyin?",
      tagCnHz2En: "Learn Chinese · Meaning",
      guideCnHz2En: "What does this Chinese word mean?",
      tagCustomQA: "Custom Study Pack",
      hintTopic: "Topic: {cat}",
      hintCnLabel: "Chinese: {cn}",
      hintEnLabel: "Meaning: {en}",

      tagMathAdd10: "Math Pond · Add within 10",
      guideMathAdd10: "Count the fish! How many in total?",
      expMathAdd10: "{a} + {b} = {ans}! ({ans} little fish altogether)",
      tagMathSub10: "Math Pond · Sub within 10",
      guideMathSub10: "Kitty ate some fish. How many are left?",
      expMathSub10: "{a} - {b} = {ans}! ({ans} fish left)",
      tagMathFill10: "Math Pond · Mystery Number",
      guideMathFill10: "What number makes {c} fish?",
      expMathFill10: "{a} plus {ans} equals {c}!",
      tagMathMake10: "Math Pond · Make-10 Add",
      guideMathMake10: "Use the Make-10 trick to solve:",
      expMathMake10: "Make 10: {a} + {need} = 10, then 10 + {rem} = {ans}!",
      tagMathBreak10: "Math Pond · Break-10 Sub",
      guideMathBreak10: "Use the Break-10 trick to solve:",
      expMathBreak10: "Break 10: 10 - {b} = {left}, then {left} + {ones} = {ans}!",
      tagMathFill20: "Math Pond · Missing Number",
      guideMathFill20Add: "Which number hides inside ( ? )?",
      expMathFill20Add: "{c} - {a} = {ans}, so {a} + {ans} = {c}!",
      guideMathFill20Sub: "Subtract which number to get {c}?",
      expMathFill20Sub: "{a} - {c} = {ans}, so {a} - {ans} = {c}!",
      tagMathChain: "Math Pond · Chain Addition",
      guideMathChain: "Add step by step from left to right:",
      expMathChain: "First {a} + {b} = {mid}, then + {c} = {ans}!",
      tagMathMix: "Math Pond · Add & Subtract",
      guideMathMix: "Add first, then subtract!",
      expMathMix: "First {a} + {b} = {mid}, then - {c} = {ans}!",
      tagMathTwoAdd: "Math Pond · 2-Digit Add",
      guideMathTwoAdd: "Add the tens, then add the ones!",
      expMathTwoAdd: "Tens {t1}+{t2}={ts}, ones {o1}+{o2}={os} → {ans}!",
      tagMathTwoSub: "Math Pond · 2-Digit Sub",
      guideMathTwoSub: "Subtract the tens, then the ones!",
      expMathTwoSub: "Tens {t1}-{t2}={ts}, ones {o1}-{o2}={os} → {ans}!",

      sumPerfect: "Perfect Score! Kitty is Cheering!",
      sumGood: "Stage Clear! {ok} / {total} Correct",
      sumKeep: "Keep Going! {ok} / {total} Correct",
      sumReward: "Earned +{fish} Fish{bonus} · +{exp} EXP",
      sumBonus: " (Perfect +{b})",
      sumNoteNormal: "Go home to feed [{name}] or unlock new outfits!",
      sumNoteLevelUp: "[LEVEL UP!] {name} evolved into Lv.{lv} {title}!",
      backHomeBtn: "Feed Kitty",
      replayBtn: "Play Again",

      shopFoodTitle: "★ Yummy Cat Treats (Feed Now)",
      shopGearTitle: "♥ 14 Outfits & Room Decor (Permanent)",
      foodEffect: "Full+{h} · Happy+{m} · EXP+{e}",
      feedCostBtn: "Feed ({c} Fish)",
      needFishBtn: "Need {c} Fish",
      gearWornBtn: "Wearing (Tap to Remove)",
      gearWearBtn: "Wear Item",
      gearBuyBtn: "Unlock ({c} Fish)",

      statsTitle: "★ Learning Profile",
      statTotalCorrect: "Total Correct",
      statTodayStreak: "Today / {d}-Day Streak",
      statPyMaster: "Chinese Mastered",
      statWdMaster: "English Mastered",
      statMathCorrect: "Math Solved",
      statBadgeCount: "Badges Unlocked",
      packsTitle: "★ Question Packs (Add & Switch)",
      packsHint: "Toggle packs on/off below. Drop custom packs/*.js to expand!",
      packEnabled: "ON",
      packDisabled: "OFF",
      packCountUnit: "{n} items",
      badgesTitle: "★ 12 Honor Badges",
      badgeUnlocked: "Unlocked",
      renameTitle: "♥ Choose a Cute Name for Kitty",
      parentTitle: "[Parent Zone] Language & Controls",
      parentHint: "Use tools/pack_studio.html or edit packs/*.js to add or swap any language/subject.",
      parentSwitchLang: "切换为简体中文界面 (Chinese)",
      parentGiftBtn: "Gift 10 Fish",
      parentResetBtn: "Reset Save",
      pmTitle: "[Parent Check]",
      pmDescGift: "Solve this multiplication to gift 10 fish:",
      pmDescReset: "Solve this multiplication to reset all progress:",
      pmCancel: "Cancel",

      speechWelcomePy: "Nǐ hǎo! (你好!)",
      speechWelcomeCn: "Meow~ Let's learn Chinese, English & Math for fish!",
      speechHungryPy: "Wǒ è la! (我饿啦!)",
      speechHungryCn: "My tummy is rumbling! Solve quizzes to feed me!",
      speechNoFishPy: "Méi yǒu yú gān la! (没有鱼干啦!)",
      speechNoFishCn: "No fish left! Play a quick quiz to earn more!",
      speechLevelUpPy: "Tài bàng la! (太棒啦!)",
      speechLevelUpCn: "Yay! I evolved into [Lv.{lv} {title}]!",
      speechGearPy: "Xiè xie nǐ! (谢谢你!)",
      speechGearCn: "Thank you! Do I look cute with [{name}]?",
      speechGiftPy: "Xiè xie bà ba mā ma! (谢谢爸爸妈妈!)",
      speechGiftCn: "Mom & Dad gifted 10 yummy fish!",
      speechResetPy: "Xīn kāi shǐ! (新开始!)",
      speechResetCn: "Fresh start! Let's learn together!",
      speechAfterQuizPy: "Nǐ zhēn bàng! (你真棒!)",
      speechAfterQuizCn: "You did awesome! Can I have a fish now?"
    }
  };

  // 双语成长阶段称号
  var STAGE_TITLES = {
    zh: [
      "奶猫团子", "好奇小奶猫", "识字小花猫", "拼音小侦探",
      "单词小达人", "书包小学生", "博学猫学长", "银星猫骑士",
      "智慧猫博士", "探险猫船长", "银河猫大侠", "传说猫猫王"
    ],
    en: [
      "Baby Kitten", "Curious Kitty", "Tabby Reader", "Pinyin Detective",
      "Word Explorer", "School Kitty", "Scholar Cat", "Star Knight",
      "Dr. Whiskers", "Captain Meow", "Galaxy Hero", "Legend Cat King"
    ]
  };

  // 双语摸头互动语（英文模式也保留拼音汉字彩蛋，寓教于乐）
  var PET_TALKS = {
    zh: [
      { py: "miāo~ nǐ mō de hǎo shū fu ya!", cn: "喵~ 你摸得好舒服呀！" },
      { py: "wǒ zuì xǐ huan hé nǐ yì qǐ xué pīn yīn!", cn: "我最喜欢和你一起学拼音！" },
      { py: "nǐ zhēn bàng! qù kǒu suàn yú táng zhuō yú ba!", cn: "你真棒！去口算鱼塘捉鱼吧！" },
      { py: "gū lū gū lū~ māo mi xǐ huan nǐ!", cn: "咕噜咕噜~ 猫咪喜欢你！" },
      { py: "měi tiān jìn bù yì diǎn diǎn, wǒ jiù néng zhǎng dà!", cn: "每天进步一点点，我就能长大！" },
      { py: "dá tí zhuàn yú gān, gěi wǒ mǎi xīn zhuāng bàn ba!", cn: "答题赚鱼干，给我买新装扮吧！" }
    ],
    en: [
      { py: "Nǐ hǎo! (你好 = Hello!)", cn: "Purr~ That head rub feels so cozy!" },
      { py: "Xiè xie! (谢谢 = Thank you!)", cn: "I love learning Chinese & English with you!" },
      { py: "Xiǎo māo (小猫 = Kitten)", cn: "Let's visit the Math Fish Pond!" },
      { py: "Nǐ zhēn bàng! (你真棒 = Great job!)", cn: "Every quiz helps me grow bigger!" },
      { py: "Yī èr sān (一二三 = 1, 2, 3)", cn: "E-Ink protects your eyes while we play!" },
      { py: "Hǎo péng you (好朋友 = Best friend)", cn: "Purr purr~ You are my best friend!" }
    ]
  };

  function setLang(lang) {
    currentLang = (lang === "en") ? "en" : "zh";
  }

  function getLang() {
    return currentLang;
  }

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
