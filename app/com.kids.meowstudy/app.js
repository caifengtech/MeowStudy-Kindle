/* =========================================================
 * MeowStudy (小猫学堂) v4.0 - 梦幻童话全功能主逻辑引擎
 * 严格 ES5：
 *   - 公主衣橱 (22件分部位穿搭) + 泡泡浴/梳毛/哄睡照顾 + 动物闺蜜来访
 *   - 猫咪甜品屋 + 翻翻乐配对 + 穿珠子找规律 + 滴答小闹钟 + 6篇互动童话绘本
 *   - 魔法小花园 (答题/游戏得水滴种5种花) + 植物/闺蜜/甜品三大图鉴
 *   - 温柔护眼防沉迷 ("小猫揉眼睛打哈欠")
 *   - 100% 无损兼容 v1.0 / v2.0 / v3.0 已有存档
 * ========================================================= */

window.MeowApp = (function () {
  var STORAGE_KEY = "meow_study_save_v1";

  var CAT_NAMES_ZH = ["汤圆", "橘子", "咪咪", "豆豆", "年糕", "布丁", "团团", "奶糖", "雪球", "花生"];
  var CAT_NAMES_EN = ["Mochi", "Milo", "Luna", "Nori", "Tofu", "Boba", "Pudding", "Snowball", "Peanut", "Mimi"];

  var FOOD_ITEMS = [
    {
      id: "fish",
      icon: { zh: "[鱼干]", en: "[Fish]" },
      name: { zh: "香脆小鱼干", en: "Crispy Fish" },
      cost: 1, hunger: 20, mood: 10, exp: 1,
      py: { zh: "kā chā kā chā! xiǎo yú gān zhēn xiāng!", en: "Yú gān! (鱼干 = Dried Fish)" },
      cn: { zh: "咔嚓咔嚓！小鱼干真香！", en: "Crunch crunch! Yummy crispy fish!" }
    },
    {
      id: "milk",
      icon: { zh: "[牛奶]", en: "[Milk]" },
      name: { zh: "温热小牛奶", en: "Warm Milk" },
      cost: 2, hunger: 28, mood: 18, exp: 2,
      py: { zh: "gū dū gū dū~ hē niú nǎi zhǎng gāo gāo!", en: "Niú nǎi! (牛奶 = Milk)" },
      cn: { zh: "咕嘟咕嘟~ 喝牛奶长高高！", en: "Gulp gulp~ Warm milk helps me grow!" }
    },
    {
      id: "can",
      icon: { zh: "[罐头]", en: "[Tuna]" },
      name: { zh: "豪华猫罐头", en: "Deluxe Tuna Can" },
      cost: 4, hunger: 50, mood: 25, exp: 4,
      py: { zh: "wā! shì háo huá māo guàn tou!", en: "Hǎo chī! (好吃 = Delicious!)" },
      cn: { zh: "哇！是豪华猫罐头！太幸福啦！", en: "Whoa! Deluxe tuna feast! So happy!" }
    },
    {
      id: "starfood",
      icon: { zh: "[星粮]", en: "[Star]" },
      name: { zh: "特级成长猫粮", en: "Star Growth Treat" },
      cost: 8, hunger: 40, mood: 25, exp: 10,
      py: { zh: "chī le tè jí māo liáng, jīng shén bǎi bèi!", en: "Chéng zhǎng! (成长 = Grow Up!)" },
      cn: { zh: "吃了特级猫粮，精神百倍！", en: "Super star treat! Full of energy!" }
    }
  ];

  // 22 款梦幻衣橱与房间家具（按 slot 分槽位混搭）
  var GEAR_ITEMS = [
    { id: "bow",       slot: "head",  icon: { zh: "[蝴蝶结]", en: "[Bow]" },      name: { zh: "可爱蝴蝶结", en: "Cute Ribbon Bow" },    cost: 10,  desc: { zh: "戴在耳朵旁边，萌萌哒", en: "A sweet bow by the ear" } },
    { id: "wreath",    slot: "head",  icon: { zh: "[花环]",   en: "[Wreath]" },   name: { zh: "樱花小花环", en: "Blossom Wreath" },     cost: 16,  desc: { zh: "花仙子同款漂亮花环", en: "Sweet flower crown" } },
    { id: "unicorn",   slot: "head",  icon: { zh: "[独角兽]", en: "[Unicorn]" },  name: { zh: "独角兽发箍", en: "Unicorn Headband" },   cost: 28,  desc: { zh: "闪亮梦幻的独角兽角", en: "Magical unicorn horn" } },
    { id: "wizard",    slot: "head",  icon: { zh: "[魔法帽]", en: "[Wizard]" },   name: { zh: "魔法星星帽", en: "Starry Wizard Hat" },  cost: 65,  desc: { zh: "戴上就是学堂小魔法师", en: "Become a word wizard" } },
    { id: "crown",     slot: "head",  icon: { zh: "[皇冠]",   en: "[Crown]" },    name: { zh: "闪闪小皇冠", en: "Princess Crown" },     cost: 88,  desc: { zh: "学堂小公主的闪亮皇冠", en: "Sparkly princess crown" } },

    { id: "dress",     slot: "dress", icon: { zh: "[公主裙]", en: "[Dress]" },    name: { zh: "蕾丝公主裙", en: "Lace Princess Dress" }, cost: 24, desc: { zh: "转圈圈的荷叶边公主裙", en: "Twirly ruffled lace dress" } },
    { id: "wings",     slot: "back",  icon: { zh: "[翅膀]",   en: "[Wings]" },    name: { zh: "花仙子翅膀", en: "Fairy Wings" },        cost: 36,  desc: { zh: "背上小翅膀飞进花园", en: "Delicate fairy wings" } },
    { id: "bag",       slot: "back",  icon: { zh: "[书包]",   en: "[Bag]" },      name: { zh: "小学生小书包", en: "School Backpack" },  cost: 42,  desc: { zh: "背上书包天天向上", en: "Ready for school every day" } },

    { id: "necklace",  slot: "neck",  icon: { zh: "[项链]",   en: "[Pearls]" },   name: { zh: "小珍珠项链", en: "Pearl Necklace" },     cost: 18,  desc: { zh: "优雅精致的圆圆珍珠", en: "Pretty pearl necklace" } },
    { id: "bowtie",    slot: "neck",  icon: { zh: "[领结]",   en: "[Tie]" },      name: { zh: "小小蝴蝶领结", en: "Party Bowtie" },     cost: 14,  desc: { zh: "派对礼服好搭档", en: "Cute party bowtie" } },
    { id: "scarf",     slot: "neck",  icon: { zh: "[围巾]",   en: "[Scarf]" },    name: { zh: "暖暖格子围巾", en: "Cozy Plaid Scarf" }, cost: 20,  desc: { zh: "冬天戴上暖呼呼", en: "Warm winter scarf" } },

    { id: "wand",      slot: "hand",  icon: { zh: "[仙女棒]", en: "[Wand]" },     name: { zh: "魔法仙女棒", en: "Magic Star Wand" },    cost: 32,  desc: { zh: "挥一挥变出小星星", en: "Sparkly star wand" } },
    { id: "magnifier", slot: "hand",  icon: { zh: "[放大镜]", en: "[Lens]" },     name: { zh: "侦探放大镜", en: "Detective Glass" },    cost: 52,  desc: { zh: "拼音错字一眼全发现", en: "Spot tricky tones & letters" } },
    { id: "glasses",   slot: "face",  icon: { zh: "[眼镜]",   en: "[Glasses]" },  name: { zh: "小小博士镜", en: "Scholar Glasses" },    cost: 34,  desc: { zh: "看起来像个大科学家", en: "Look like a tiny scientist" } },

    { id: "yarn",      slot: "room",  icon: { zh: "[毛线球]", en: "[Yarn]" },     name: { zh: "滚滚毛线球", en: "Rolling Yarn Ball" },  cost: 15,  desc: { zh: "放在猫窝边随时玩耍", en: "Fun yarn toy in the room" } },
    { id: "pillow",    slot: "room",  icon: { zh: "[抱枕]",   en: "[Pillow]" },   name: { zh: "大号小鱼抱枕", en: "Plush Fish Pillow" }, cost: 26, desc: { zh: "抱着小鱼睡得香", en: "Cuddly fish pillow for naps" } },
    { id: "teatable",  slot: "room",  icon: { zh: "[茶桌]",   en: "[Tea]" },      name: { zh: "下午茶小圆桌", en: "Tea Party Table" },  cost: 44,  desc: { zh: "和兔兔一起喝下午茶", en: "Cozy table for tea parties" } },
    { id: "box",       slot: "room",  icon: { zh: "[纸箱屋]", en: "[Box]" },      name: { zh: "秘密纸箱城堡", en: "Cardboard Castle" }, cost: 48,  desc: { zh: "小猫最爱的秘密基地", en: "Cozy secret fort" } },
    { id: "musicbox",  slot: "room",  icon: { zh: "[八音盒]", en: "[Music]" },    name: { zh: "旋转八音盒", en: "Music Box" },          cost: 58,  desc: { zh: "叮咚响起温柔童话曲", en: "Plays gentle fairy tunes" } },
    { id: "moonhang",  slot: "room",  icon: { zh: "[挂饰]",   en: "[Moon]" },     name: { zh: "月亮星星挂饰", en: "Moon & Star Mobile" }, cost: 68, desc: { zh: "把猫窝打扮成小星空", en: "Starry sky decoration" } },
    { id: "tower",     slot: "room",  icon: { zh: "[猫爬架]", en: "[Tree]" },     name: { zh: "豪华猫爬架", en: "Deluxe Cat Tree" },    cost: 80,  desc: { zh: "站得高看得远", en: "Tall climbing cat tower" } },
    { id: "trophy",    slot: "room",  icon: { zh: "[奖杯]",   en: "[Trophy]" },   name: { zh: "学霸大金杯", en: "Champion Trophy" },    cost: 120, desc: { zh: "摆在猫窝里的荣耀奖杯", en: "Honor trophy in your room" } }
  ];

  var BADGES = [
    { id: "b_start",   name: { zh: "初露锋芒", en: "First Steps" },   cond: { zh: "累计答对20题", en: "20 correct" },    check: function (s) { return s.totalCorrect >= 20; } },
    { id: "b_hundred", name: { zh: "百题小将", en: "Century Star" },  cond: { zh: "累计答对100题", en: "100 correct" },  check: function (s) { return s.totalCorrect >= 100; } },
    { id: "b_master",  name: { zh: "五百宗师", en: "Grand Master" },  cond: { zh: "累计答对500题", en: "500 correct" },  check: function (s) { return s.totalCorrect >= 500; } },
    { id: "b_py50",    name: { zh: "汉语达人", en: "Hanzi Fan" },     cond: { zh: "掌握50汉语词", en: "50 Chinese" },    check: function (s) { return countKeys(s.masteredPy) >= 50; } },
    { id: "b_py150",   name: { zh: "汉语大师", en: "Hanzi Master" },  cond: { zh: "掌握150汉语词", en: "150 Chinese" },  check: function (s) { return countKeys(s.masteredPy) >= 150; } },
    { id: "b_wd50",    name: { zh: "单词达人", en: "Word Explorer" }, cond: { zh: "掌握50英语词", en: "50 English" },    check: function (s) { return countKeys(s.masteredWd) >= 50; } },
    { id: "b_wd150",   name: { zh: "单词大师", en: "Word Wizard" },   cond: { zh: "掌握150英语词", en: "150 English" },  check: function (s) { return countKeys(s.masteredWd) >= 150; } },
    { id: "b_math30",  name: { zh: "口算能手", en: "Math Whiz" },     cond: { zh: "口算答对30题", en: "30 Math" },       check: function (s) { return (s.mathCorrect || 0) >= 30; } },
    { id: "b_math150", name: { zh: "口算神童", en: "Math Genius" },   cond: { zh: "口算答对150题", en: "150 Math" },     check: function (s) { return (s.mathCorrect || 0) >= 150; } },
    { id: "b_streak",  name: { zh: "连对之星", en: "10x Streak" },    cond: { zh: "单轮连对10题", en: "10 in a row" },   check: function (s) { return (s.maxStreak || 0) >= 10; } },
    { id: "b_days",    name: { zh: "坚持打卡", en: "3-Day Habit" },   cond: { zh: "连续学习3天", en: "3-day streak" },   check: function (s) { return (s.streakDays || 1) >= 3; } },
    { id: "b_fashion", name: { zh: "公主衣橱", en: "Princess Style" }, cond: { zh: "收集6件装扮", en: "6 outfits" },     check: function (s) { return countKeys(s.ownedGears) >= 6; } }
  ];

  var state = null;
  var currentTab = "home";
  var shopSub = "snacks";
  var activePlaySub = "menu"; // 'menu' | 'quiz' | 'summary' | 'cafe' | 'memory' | 'pattern' | 'clock' | 'story_menu' | 'story_read'
  var currentCatMood = "happy";
  var currentSpeech = { py: "", cn: "" };
  var petTalkIndex = 0;
  var sessionStartMs = new Date().getTime();
  var eyeReminderPending = false;

  var quiz = {
    active: false, mode: "mix", questions: [], index: 0,
    answered: false, correctCount: 0, streak: 0, earnedFish: 0, earnedExp: 0, oldLevel: 1
  };
  var cafe = { order: null, answered: false };
  var memory = { deck: null, openIdxs: [], lockedMismatch: false, matchedCount: 0, done: false };
  var pattern = { q: null, answered: false };
  var clock = { q: null, answered: false };
  var story = { book: null, pageIdx: 0, puzzleAnswered: false, puzzleSolved: false };
  var parentLock = { action: null, answer: 0, options: [] };

  function T(key, params) { return window.MeowI18n.t(key, params); }
  function P(obj) { return window.MeowI18n.pick(obj); }
  function $(id) { return document.getElementById(id); }
  function setText(id, html) { var el = $(id); if (el) el.innerHTML = html; }
  function setHidden(id, hide) {
    var el = $(id);
    if (!el) return;
    if (hide) {
      if (el.className.indexOf("hidden") < 0) el.className = (el.className + " hidden").replace(/^\s+/, "");
    } else {
      el.className = el.className.replace(/\bhidden\b/g, "").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
    }
  }
  function countKeys(obj) {
    if (!obj) return 0;
    var n = 0;
    for (var k in obj) { if (obj.hasOwnProperty(k)) n++; }
    return n;
  }
  function clamp(val, min, max) { return val < min ? min : (val > max ? max : val); }

  function getDateStr(offsetDays) {
    var d = new Date();
    if (offsetDays) d.setDate(d.getDate() + offsetDays);
    var m = d.getMonth() + 1;
    var day = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" + m : m) + "-" + (day < 10 ? "0" + day : day);
  }

  function applyResponsiveScale() {
    var isKindle = (typeof window.kindle !== "undefined") ||
      (window.top && typeof window.top.kindle !== "undefined") ||
      (typeof navigator !== "undefined" && /Kindle|Silk/i.test(navigator.userAgent || ""));
    var w = window.innerWidth || (document.documentElement ? document.documentElement.clientWidth : 1072);
    var useCompact = (!isKindle) || (w < 920);
    if (document.body) document.body.className = useCompact ? "screen-md" : "screen-lg";
  }

  function createDefaultState() {
    var defaultLang = "zh";
    try {
      var navLang = (navigator && (navigator.language || navigator.userLanguage)) || "";
      if (navLang && navLang.toLowerCase().indexOf("zh") !== 0) defaultLang = "en";
    } catch (e) {}

    return {
      lang: defaultLang,
      catName: defaultLang === "en" ? "Mochi" : "汤圆",
      fish: 6,
      waterDrops: 3,
      hunger: 75,
      mood: 85,
      exp: 0,
      difficulty: 2,
      roundSize: 5,
      enabledPacks: {},
      ownedGears: {},
      wornGears: {},
      garden: { activeSeed: "rose", water: 0, bloomed: {} },
      desserts: {},
      storyProgress: {},
      minigameCorrect: 0,
      careCount: 0,
      eyeRestMinutes: 15,
      totalCorrect: 0,
      mathCorrect: 0,
      maxStreak: 0,
      todayDate: getDateStr(0),
      todayCorrect: 0,
      streakDays: 1,
      lastStudyDate: getDateStr(0),
      masteredPy: {},
      masteredWd: {},
      masteryMap: {},
      recentIds: [],
      wrongIds: [],
      lastVisit: new Date().getTime()
    };
  }

  function loadState() {
    var raw = null;
    try { raw = window.localStorage.getItem(STORAGE_KEY); } catch (e) {}
    var base = createDefaultState();
    if (raw) {
      try {
        var parsed = JSON.parse(raw);
        for (var k in parsed) { if (parsed.hasOwnProperty(k)) base[k] = parsed[k]; }
        if (!parsed.lang) base.lang = "zh";
      } catch (err) {}
    }

    if (!base.roundSize || (base.roundSize !== 5 && base.roundSize !== 10)) base.roundSize = 5;
    if (!base.enabledPacks) base.enabledPacks = {};
    if (!base.masteryMap) base.masteryMap = {};
    if (!base.recentIds) base.recentIds = [];
    if (typeof base.waterDrops !== "number") base.waterDrops = 3;
    if (!base.garden) base.garden = { activeSeed: "rose", water: 0, bloomed: {} };
    if (!base.garden.bloomed) base.garden.bloomed = {};
    if (!base.desserts) base.desserts = {};
    if (!base.storyProgress) base.storyProgress = {};
    if (typeof base.minigameCorrect !== "number") base.minigameCorrect = 0;
    if (typeof base.careCount !== "number") base.careCount = 0;
    if (typeof base.eyeRestMinutes !== "number") base.eyeRestMinutes = 15;
    if (typeof base.mathCorrect !== "number") base.mathCorrect = 0;
    if (typeof base.maxStreak !== "number") base.maxStreak = 0;
    if (typeof base.streakDays !== "number") base.streakDays = 1;

    var today = getDateStr(0);
    var yesterday = getDateStr(-1);
    if (base.todayDate !== today) {
      if (base.lastStudyDate === yesterday) base.streakDays = (base.streakDays || 1) + 1;
      else if (base.lastStudyDate !== today) base.streakDays = 1;
      base.todayDate = today;
      base.todayCorrect = 0;
      base.lastStudyDate = today;
    }

    var now = new Date().getTime();
    if (base.lastVisit && now > base.lastVisit) {
      var hours = (now - base.lastVisit) / 3600000;
      if (hours >= 1) {
        var drop = Math.min(45, Math.floor(hours * 5));
        base.hunger = Math.max(15, base.hunger - drop);
        base.mood = Math.max(30, base.mood - Math.floor(drop / 2));
      }
    }
    base.lastVisit = now;
    state = base;
    window.MeowI18n.setLang(state.lang);
    saveState();
  }

  function saveState() {
    if (!state) return;
    state.lastVisit = new Date().getTime();
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function getDefaultMood() {
    if (state.hunger <= 30) return "hungry";
    if (state.mood <= 40) return "sleepy";
    return "happy";
  }

  function getGuestFriendId() {
    var list = window.MeowMini ? window.MeowMini.FRIENDS : [];
    var unlocked = [];
    for (var i = 0; i < list.length; i++) {
      if (state.totalCorrect >= list[i].unlockAt) unlocked.push(list[i].id);
    }
    if (unlocked.length === 0) return null;
    // 用今日答题数轮换来访的小动物闺蜜
    return unlocked[state.todayCorrect % unlocked.length];
  }

  function setSpeechByKey(pyKey, cnKey, params) {
    currentSpeech = { py: T(pyKey, params), cn: T(cnKey, params) };
  }

  // ==================== 温柔护眼防沉迷检查 ====================
  function checkEyeRestReminder() {
    if (!state.eyeRestMinutes || state.eyeRestMinutes <= 0) return false;
    var elapsedMin = (new Date().getTime() - sessionStartMs) / 60000;
    if (elapsedMin >= state.eyeRestMinutes) {
      eyeReminderPending = true;
      var stage = MeowArt.getStageByExp(state.exp);
      setText("eye-title", T("eyeTitle"));
      setText("eye-cat-svg", MeowArt.renderCatSVG("sleepy", stage.level, state.wornGears));
      setText("eye-py", T("eyePy"));
      setText("eye-cn", T("eyeCn", { m: state.eyeRestMinutes }));
      setText("eye-tuck-btn", T("eyeTuckBtn"));
      setText("eye-snooze-btn", T("eyeSnoozeBtn"));
      setHidden("eye-rest-modal", false);
      return true;
    }
    return false;
  }

  function confirmEyeRest() {
    eyeReminderPending = false;
    sessionStartMs = new Date().getTime();
    setHidden("eye-rest-modal", true);
    careCat("tuck");
  }

  // ==================== 静态文案全量同步 ====================
  function applyStaticLabels() {
    document.title = T("appTitle");
    setText("ui-lang-btn", T("langToggle"));
    setText("lbl-hunger", T("hunger"));
    setText("lbl-mood", T("mood"));
    setText("lbl-growth", T("growth"));
    setText("ui-stage-hint", T("stageHint"));

    setText("btn-care-feed", T("careFeed"));
    setText("btn-care-bath", T("careBath"));
    setText("btn-care-brush", T("careBrush"));
    setText("btn-care-tuck", T("careTuck"));
    setText("lbl-quick-garden", T("shopTabGarden"));
    setText("lbl-quick-garden-sub", T("shopTabWardrobe"));
    setText("lbl-go-play", T("goPlayBtn"));
    setText("lbl-go-play-sub", T("goPlaySub"));
    setText("lbl-daily-title", T("dailyGoalTitle"));

    setText("nav-home", T("navHome"));
    setText("nav-play", T("navPlay"));
    setText("nav-shop", T("navShop"));
    setText("nav-stats", T("navStats"));

    setText("lbl-diff-title", T("diffCardTitle"));
    setText("diff-btn-1", T("diff1"));
    setText("diff-btn-2", T("diff2"));
    setText("diff-btn-3", T("diff3"));
    setText("cnt-btn-5", T("cnt5"));
    setText("cnt-btn-10", T("cnt10"));

    setText("lbl-mini-title", T("miniCardTitle"));
    setText("lbl-mini-cafe-name", T("miniCafeName"));
    setText("lbl-mini-cafe-desc", T("miniCafeDesc"));
    setText("lbl-mini-match-name", T("miniMatchName"));
    setText("lbl-mini-match-desc", T("miniMatchDesc"));
    setText("lbl-mini-pattern-name", T("miniPatternName"));
    setText("lbl-mini-pattern-desc", T("miniPatternDesc"));
    setText("lbl-mini-clock-name", T("miniClockName"));
    setText("lbl-mini-clock-desc", T("miniClockDesc"));
    setText("lbl-mini-story-name", T("miniStoryName"));
    setText("lbl-mini-story-desc", T("miniStoryDesc"));

    setText("lbl-mode-pinyin-name", T("modePinyinName"));
    setText("lbl-mode-mandarin-name", T("modeMandarinName"));
    setText("lbl-mode-word-name", T("modeWordName"));
    setText("lbl-mode-math-name", T("modeMathName"));
    setText("lbl-mode-math-desc", T("modeMathDesc"));
    setText("lbl-mode-trivia-name", T("modeTriviaName"));
    setText("lbl-mode-mix-name", T("modeMixName"));
    setText("lbl-mode-mix-desc", T("modeMixDesc"));
    setText("lbl-mode-review-name", T("modeReviewName"));

    setText("btn-quiz-exit", T("exitBtn"));
    setText("btn-cafe-exit", T("exitBtn"));
    setText("btn-mem-exit", T("exitBtn"));
    setText("btn-pat-exit", T("exitBtn"));
    setText("btn-clk-exit", T("exitBtn"));
    setText("btn-story-menu-exit", T("exitBtn"));
    setText("btn-story-read-exit", T("exitBtn"));
    setText("ui-quiz-wait-tip", T("quizWaitTip"));
    setText("btn-sum-home", T("backHomeBtn"));
    setText("btn-sum-replay", T("replayBtn"));

    setText("shop-tab-snacks", T("shopTabSnacks"));
    setText("shop-tab-wardrobe", T("shopTabWardrobe"));
    setText("shop-tab-garden", T("shopTabGarden"));
    setText("lbl-shop-food-title", T("shopFoodTitle"));
    setText("lbl-shop-gear-title", T("shopGearTitle"));
    setText("lbl-garden-title", T("gardenTitle"));
    setText("lbl-garden-seed-title", T("gardenPickSeed"));

    setText("lbl-stats-title", T("statsTitle"));
    setText("lbl-stat-total", T("statTotalCorrect"));
    setText("lbl-stat-py", T("statPyMaster"));
    setText("lbl-stat-wd", T("statWdMaster"));
    setText("lbl-stat-math", T("statMathCorrect"));
    setText("lbl-stat-badge", T("statBadgeCount"));
    setText("lbl-friends-title", T("friendsTitle"));
    setText("lbl-friends-sub", T("friendsSub"));
    setText("lbl-packs-title", T("packsTitle"));
    setText("lbl-packs-hint", T("packsHint"));
    setText("lbl-badges-title", T("badgesTitle"));
    setText("lbl-rename-title", T("renameTitle"));
    setText("lbl-parent-title", T("parentTitle"));
    setText("lbl-parent-hint", T("parentHint"));
    setText("btn-parent-lang", T("parentSwitchLang"));
    setText("lbl-parent-eye", T("parentEyeLabel"));
    setText("eye-opt-15", T("eyeOpt15"));
    setText("eye-opt-20", T("eyeOpt20"));
    setText("eye-opt-0", T("eyeOpt0"));
    setText("btn-parent-gift", T("parentGiftBtn"));
    setText("btn-parent-reset", T("parentResetBtn"));
    setText("pm-title", T("pmTitle"));
    setText("pm-cancel", T("pmCancel"));
  }

  function refreshTopBar() {
    var stage = MeowArt.getStageByExp(state.exp);
    var stageTitle = window.MeowI18n.getStageTitle(stage.level);
    var nextStage = MeowArt.getNextStage(stage.level);

    setText("ui-cat-name", state.catName);
    setText("ui-cat-stage", "Lv." + stage.level + " " + stageTitle);
    setText("ui-fish-count", String(state.fish));
    setText("ui-quiz-fish", String(state.fish));

    setText("ui-hunger-text", state.hunger + "%");
    $("ui-hunger-bar").style.width = state.hunger + "%";
    setText("ui-mood-text", state.mood + "%");
    $("ui-mood-bar").style.width = state.mood + "%";

    if (nextStage) {
      var span = nextStage.minExp - stage.minExp;
      var pct = clamp(Math.floor(((state.exp - stage.minExp) / span) * 100), 0, 100);
      setText("ui-exp-text", state.exp + "/" + nextStage.minExp);
      $("ui-exp-bar").style.width = pct + "%";
    } else {
      setText("ui-exp-text", T("maxLevel"));
      $("ui-exp-bar").style.width = "100%";
    }
  }

  function refreshHome() {
    var stage = MeowArt.getStageByExp(state.exp);
    setText("ui-speech-py", currentSpeech.py);
    setText("ui-speech-cn", currentSpeech.cn);
    setText("ui-cat-stage-svg", MeowArt.renderCatSVG(currentCatMood, stage.level, state.wornGears, getGuestFriendId()));

    var goalMsg = T("dailyGoalLine", {
      today: state.todayCorrect,
      total: state.totalCorrect,
      days: state.streakDays || 1,
      water: state.waterDrops || 0
    });
    if (state.todayCorrect >= 20) goalMsg += " " + T("dailyGoalBadge3");
    else if (state.todayCorrect >= 10) goalMsg += " " + T("dailyGoalBadge2");
    else goalMsg += " " + T("dailyGoalBadge1");
    setText("ui-daily-goal", goalMsg);

    if (state.wrongIds && state.wrongIds.length > 0) {
      setText("ui-review-banner-btn", T("reviewBannerBtn", { count: state.wrongIds.length }));
      setHidden("ui-review-banner", false);
    } else {
      setHidden("ui-review-banner", true);
    }
  }

  function refreshPlayMenu() {
    for (var d = 1; d <= 3; d++) {
      var btn = $("diff-btn-" + d);
      if (btn) btn.className = "btn diff-btn" + (state.difficulty === d ? " diff-active" : "");
    }
    $("cnt-btn-5").className = "btn diff-btn" + (state.roundSize === 5 ? " diff-active" : "");
    $("cnt-btn-10").className = "btn diff-btn" + (state.roundSize === 10 ? " diff-active" : "");
    setText("ui-diff-desc", T("diffDesc" + state.difficulty));

    var totalEnabled = window.MeowPackRegistry.countEnabledTotal(state.enabledPacks);
    setText("lbl-mode-title", T("modeCardTitle", { total: totalEnabled }));

    var pyN = MeowQuestions.getPool("pinyin", state.enabledPacks).length;
    var mnN = MeowQuestions.getPool("mandarin_en", state.enabledPacks).length;
    var wdN = MeowQuestions.getPool("word", state.enabledPacks).length;
    var trN = MeowQuestions.getPool("custom_qa", state.enabledPacks).length;

    $("btn-mode-pinyin").className = "btn mode-btn" + (pyN < 4 ? " btn-disabled" : "");
    setText("lbl-mode-pinyin-desc", pyN >= 4 ? T("modePinyinDesc", { n: pyN }) : T("modeNoPackHint"));

    $("btn-mode-mandarin").className = "btn mode-btn" + (mnN < 4 ? " btn-disabled" : "");
    setText("lbl-mode-mandarin-desc", mnN >= 4 ? T("modeMandarinDesc", { n: mnN }) : T("modeNoPackHint"));

    $("btn-mode-word").className = "btn mode-btn" + (wdN < 4 ? " btn-disabled" : "");
    setText("lbl-mode-word-desc", wdN >= 4 ? T("modeWordDesc", { n: wdN }) : T("modeNoPackHint"));

    $("btn-mode-trivia").className = "btn mode-btn" + (trN < 1 ? " btn-disabled" : "");
    setText("lbl-mode-trivia-desc", trN >= 1 ? T("modeTriviaDesc", { n: trN }) : T("modeNoPackHint"));

    var wCnt = state.wrongIds ? state.wrongIds.length : 0;
    $("btn-mode-review").className = "btn btn-sm btn-full" + (wCnt > 0 ? "" : " btn-disabled");
    setText("ui-mode-review-desc", wCnt > 0 ? T("modeReviewHas", { n: wCnt }) : T("modeReviewEmpty"));
  }

  function setShopSub(sub) {
    shopSub = sub || "snacks";
    var subs = ["snacks", "wardrobe", "garden"];
    for (var i = 0; i < subs.length; i++) {
      var s = subs[i];
      setHidden("sub-shop-" + s, s !== shopSub);
      var b = $("shop-tab-" + s);
      if (b) b.className = "btn diff-btn" + (s === shopSub ? " diff-active" : "");
    }
    refreshShop();
  }

  function openGardenQuick() {
    shopSub = "garden";
    goTab("shop");
  }

  function refreshShop() {
    var fHtml = '<table class="shop-table">';
    var i, item, canBuy, btnClass, btnText;
    for (i = 0; i < FOOD_ITEMS.length; i++) {
      item = FOOD_ITEMS[i];
      if (i % 2 === 0) fHtml += "<tr>";
      canBuy = state.fish >= item.cost;
      btnClass = canBuy ? "btn btn-sm btn-primary btn-full" : "btn btn-sm btn-disabled btn-full";
      btnText = canBuy ? T("feedCostBtn", { c: item.cost }) : T("needFishBtn", { c: item.cost });
      fHtml += '<td><div class="shop-item">';
      fHtml += '<div class="shop-icon">' + P(item.icon) + '</div>';
      fHtml += '<div class="shop-name">' + P(item.name) + '</div>';
      fHtml += '<div class="shop-effect">' + T("foodEffect", { h: item.hunger, m: item.mood, e: item.exp }) + '</div>';
      fHtml += '<button class="' + btnClass + '" onclick="MeowApp.buyFood(\'' + item.id + '\')">' + btnText + '</button>';
      fHtml += '</div></td>';
      if (i % 2 === 1) fHtml += "</tr>";
    }
    if (FOOD_ITEMS.length % 2 === 1) fHtml += "<td></td></tr>";
    fHtml += "</table>";
    setText("ui-shop-foods", fHtml);

    var slotKeys = { head: "slotHead", neck: "slotNeck", dress: "slotDress", back: "slotBack", hand: "slotHand", face: "slotHead", room: "slotRoom" };
    var gHtml = '<table class="shop-table">';
    var owned, worn;
    for (i = 0; i < GEAR_ITEMS.length; i++) {
      item = GEAR_ITEMS[i];
      if (i % 2 === 0) gHtml += "<tr>";
      owned = !!state.ownedGears[item.id];
      worn = !!state.wornGears[item.id];
      if (owned) {
        btnClass = worn ? "btn btn-sm btn-full" : "btn btn-sm btn-primary btn-full";
        btnText = worn ? T("gearWornBtn") : T("gearWearBtn");
      } else {
        canBuy = state.fish >= item.cost;
        btnClass = canBuy ? "btn btn-sm btn-primary btn-full" : "btn btn-sm btn-disabled btn-full";
        btnText = canBuy ? T("gearBuyBtn", { c: item.cost }) : T("needFishBtn", { c: item.cost });
      }
      gHtml += '<td><div class="shop-item' + (owned ? ' shop-item-owned' : '') + '">';
      gHtml += '<div class="slot-tag">' + T(slotKeys[item.slot] || "slotRoom") + '</div>';
      gHtml += '<div class="shop-name">' + P(item.name) + '</div>';
      gHtml += '<div class="shop-effect">' + P(item.desc) + '</div>';
      gHtml += '<button class="' + btnClass + '" onclick="MeowApp.buyOrToggleGear(\'' + item.id + '\')">' + btnText + '</button>';
      gHtml += '</div></td>';
      if (i % 2 === 1) gHtml += "</tr>";
    }
    if (GEAR_ITEMS.length % 2 === 1) gHtml += "<td></td></tr>";
    gHtml += "</table>";
    setText("ui-shop-gears", gHtml);

    refreshGarden();
  }

  function refreshGarden() {
    var g = state.garden;
    var flowers = window.MeowMini.FLOWERS;
    var curFlower = flowers[0];
    for (var i = 0; i < flowers.length; i++) {
      if (flowers[i].id === g.activeSeed) { curFlower = flowers[i]; break; }
    }
    var st = Math.min(3, g.water || 0);
    setText("ui-garden-water", T("gardenWaterOwned", { w: state.waterDrops || 0 }));
    setText("ui-garden-pot", MeowArt.renderFlowerSVG(curFlower.id, st));
    setText("ui-garden-stage-text", T("gardenStage" + st, { flower: P(curFlower.name) }));

    if (st >= 3) {
      setText("ui-garden-tip-py", curFlower.tip.py);
      setText("ui-garden-tip-txt", window.MeowI18n.getLang() === "en" ? curFlower.tip.en : curFlower.tip.zh);
      setHidden("ui-garden-tip", false);
    } else {
      setHidden("ui-garden-tip", true);
    }

    var wBtn = $("btn-garden-water");
    if (st < 3 && (state.waterDrops || 0) > 0) {
      wBtn.className = "btn btn-primary btn-full";
      wBtn.innerHTML = T("gardenWaterBtn", { w: state.waterDrops });
    } else if (st >= 3) {
      wBtn.className = "btn btn-sm btn-disabled btn-full";
      wBtn.innerHTML = P(curFlower.name) + " ★";
    } else {
      wBtn.className = "btn btn-sm btn-disabled btn-full";
      wBtn.innerHTML = T("gardenNoWaterBtn");
    }

    var sHtml = "";
    for (var j = 0; j < flowers.length; j++) {
      var fl = flowers[j];
      var cls = "seed-btn" + (fl.id === curFlower.id ? " seed-btn-active" : "");
      sHtml += '<button class="' + cls + '" onclick="MeowApp.pickSeed(\'' + fl.id + '\')">' + P(fl.name) + (g.bloomed[fl.id] ? " ★" : "") + '</button>';
    }
    setText("ui-garden-seeds", sHtml);

    var okCnt = 0;
    var aHtml = '<table class="album-grid">';
    for (var k = 0; k < flowers.length; k++) {
      var f = flowers[k];
      var has = !!g.bloomed[f.id];
      if (has) okCnt++;
      if (k % 2 === 0) aHtml += "<tr>";
      aHtml += '<td class="' + (has ? '' : 'album-locked') + '">';
      aHtml += '<div class="album-icon">' + MeowArt.renderFlowerSVG(f.id, has ? 3 : 0) + '</div>';
      aHtml += '<div><b>' + P(f.name) + '</b></div>';
      aHtml += '</td>';
      if (k % 2 === 1) aHtml += "</tr>";
    }
    if (flowers.length % 2 === 1) aHtml += "<td></td></tr>";
    aHtml += "</table>";
    setText("lbl-garden-album-title", T("gardenAlbumTitle", { ok: okCnt, total: flowers.length }));
    setText("ui-garden-album", aHtml);
  }

  function waterGarden() {
    var g = state.garden;
    if ((g.water || 0) >= 3 || (state.waterDrops || 0) <= 0) return;
    state.waterDrops -= 1;
    g.water = (g.water || 0) + 1;
    if (g.water >= 3) {
      g.bloomed[g.activeSeed] = (g.bloomed[g.activeSeed] || 0) + 1;
      state.fish += 3;
      state.exp += 6;
      state.mood = clamp(state.mood + 10, 0, 100);
    }
    saveState();
    refreshTopBar();
    refreshGarden();
  }

  function pickSeed(seedId) {
    state.garden.activeSeed = seedId;
    state.garden.water = state.garden.bloomed[seedId] ? 3 : 0;
    saveState();
    refreshGarden();
  }

  function refreshStats() {
    var pyTotal = MeowQuestions.getPool("pinyin", state.enabledPacks).length +
      MeowQuestions.getPool("mandarin_en", state.enabledPacks).length;
    var wdTotal = MeowQuestions.getPool("word", state.enabledPacks).length;

    setText("stat-total-correct", String(state.totalCorrect));
    setText("stat-today-correct", String(state.todayCorrect));
    setText("lbl-stat-today", T("statTodayStreak", { d: state.streakDays || 1 }));
    setText("stat-py-master", countKeys(state.masteredPy) + "/" + pyTotal);
    setText("stat-wd-master", countKeys(state.masteredWd) + "/" + wdTotal);
    setText("stat-math-correct", String(state.mathCorrect || 0));

    // 好朋友纪念册
    var friends = window.MeowMini.FRIENDS;
    var fHtml = '<table class="album-grid">';
    for (var fi = 0; fi < friends.length; fi++) {
      var fr = friends[fi];
      var fOk = state.totalCorrect >= fr.unlockAt;
      if (fi % 2 === 0) fHtml += "<tr>";
      fHtml += '<td class="' + (fOk ? '' : 'album-locked') + '">';
      fHtml += '<div class="album-icon">' + MeowArt.renderFriendSVG(fr.id) + '</div>';
      fHtml += '<div><b>' + P(fr.name) + '</b></div>';
      fHtml += '<div style="font-size:0.75em;">' + (fOk ? "★ " + T("badgeUnlocked") : P(fr.desc)) + '</div>';
      fHtml += '</td>';
      if (fi % 2 === 1) fHtml += "</tr>";
    }
    fHtml += "</table>";
    setText("ui-friends-album", fHtml);

    // 甜品图鉴
    var desserts = window.MeowMini.DESSERTS;
    var dOk = 0;
    var dHtml = '<table class="album-grid">';
    for (var di = 0; di < desserts.length; di++) {
      var ds = desserts[di];
      var baked = state.desserts[ds.id] || 0;
      if (baked > 0) dOk++;
      if (di % 2 === 0) dHtml += "<tr>";
      dHtml += '<td class="' + (baked > 0 ? '' : 'album-locked') + '">';
      dHtml += '<div class="album-icon">' + MeowArt.renderDessertSVG(ds.id) + '</div>';
      dHtml += '<div><b>' + (window.MeowI18n.getLang() === "en" ? ds.en : ds.zh) + '</b>' + (baked > 0 ? (' ×' + baked) : '') + '</div>';
      dHtml += '</td>';
      if (di % 2 === 1) dHtml += "</tr>";
    }
    dHtml += "</table>";
    setText("lbl-desserts-title", T("dessertsTitle", { ok: dOk, total: desserts.length }));
    setText("ui-desserts-album", dHtml);

    // 12 枚荣誉勋章墙
    var unlockedCount = 0;
    var bHtml = '<table class="badge-table">';
    for (var i = 0; i < BADGES.length; i++) {
      var b = BADGES[i];
      var ok = b.check(state);
      if (ok) unlockedCount++;
      if (i % 3 === 0) bHtml += "<tr>";
      bHtml += '<td><div class="badge-card' + (ok ? ' badge-unlocked' : '') + '">';
      bHtml += '<span class="badge-star">' + (ok ? "★" : "☆") + '</span>';
      bHtml += '<span class="badge-name">' + P(b.name) + '</span>';
      bHtml += '<span class="badge-cond">' + (ok ? T("badgeUnlocked") : P(b.cond)) + '</span>';
      bHtml += '</div></td>';
      if (i % 3 === 2) bHtml += "</tr>";
    }
    bHtml += "</table>";
    setText("ui-badges-wall", bHtml);
    setText("stat-badge-count", unlockedCount + "/" + BADGES.length);

    // 题库包管理
    var packs = window.MeowPackRegistry.listAll();
    var pHtml = "";
    for (var pIdx = 0; pIdx < packs.length; pIdx++) {
      var pk = packs[pIdx];
      var on = window.MeowPackRegistry.isEnabled(pk, state.enabledPacks);
      pHtml += '<div class="pack-row' + (on ? '' : ' pack-row-off') + '"><table class="pack-table"><tr>';
      pHtml += '<td><div class="pack-title">' + P(pk.title) + '</div>';
      pHtml += '<div class="pack-desc">' + P(pk.desc) + ' (' + T("packCountUnit", { n: pk.items.length }) + ')</div></td>';
      pHtml += '<td style="width: 28%; text-align: right;">';
      pHtml += '<button class="btn btn-sm ' + (on ? 'btn-primary' : '') + '" onclick="MeowApp.togglePack(\'' + pk.id + '\')">' + (on ? T("packEnabled") : T("packDisabled")) + '</button>';
      pHtml += '</td></tr></table></div>';
    }
    setText("ui-packs-list", pHtml);

    // 猫名选择
    var names = window.MeowI18n.getLang() === "en" ? CAT_NAMES_EN : CAT_NAMES_ZH;
    var nHtml = "";
    for (var j = 0; j < names.length; j++) {
      var nm = names[j];
      var cls = "name-choice-btn" + (state.catName === nm ? " name-choice-active" : "");
      nHtml += '<button class="' + cls + '" onclick="MeowApp.setCatName(\'' + nm + '\')">' + nm + '</button>';
    }
    setText("ui-name-choices", nHtml);

    // 护眼提醒按钮高亮
    var eOpts = [15, 20, 0];
    for (var ei = 0; ei < eOpts.length; ei++) {
      var eb = $("eye-opt-" + eOpts[ei]);
      if (eb) eb.className = "btn diff-btn" + (state.eyeRestMinutes === eOpts[ei] ? " diff-active" : "");
    }
  }

  // ==================== 导航与专注模式 ====================
  function showPlaySub(subName) {
    activePlaySub = subName;
    var subs = ["menu", "quiz", "summary", "cafe", "memory", "pattern", "clock", "story-menu", "story-read"];
    for (var i = 0; i < subs.length; i++) {
      setHidden("sub-play-" + subs[i], subs[i] !== subName);
    }
    var inFocus = (subName !== "menu" && subName !== "summary" && subName !== "story-menu");
    setHidden("ui-top-bar", inFocus);
    setHidden("ui-bottom-tabs", inFocus);
    setHidden("ui-bottom-quiz", !inFocus);
  }

  function exitPlaySub() {
    quiz.active = false;
    showPlaySub("menu");
    refreshPlayMenu();
    refreshTopBar();
  }

  function goTab(tabName) {
    currentTab = tabName;
    if (tabName !== "play") {
      quiz.active = false;
      setHidden("ui-top-bar", false);
      setHidden("ui-bottom-tabs", false);
      setHidden("ui-bottom-quiz", true);
    }
    var tabs = ["home", "play", "shop", "stats"];
    for (var i = 0; i < tabs.length; i++) {
      var t = tabs[i];
      setHidden("view-" + t, t !== tabName);
      var nav = $("nav-" + t);
      if (nav) nav.className = "nav-btn" + (t === tabName ? " nav-btn-active" : "");
    }

    if (tabName === "home") {
      if (currentCatMood !== "eat" && currentCatMood !== "pet" && currentCatMood !== "cheer" &&
          currentCatMood !== "bath" && currentCatMood !== "brush" && currentCatMood !== "tuck") {
        currentCatMood = getDefaultMood();
        if (currentCatMood === "hungry") setSpeechByKey("speechHungryPy", "speechHungryCn");
      }
      refreshHome();
    } else if (tabName === "play") {
      if (!quiz.active && activePlaySub === "menu") {
        showPlaySub("menu");
        refreshPlayMenu();
      } else if (!quiz.active && activePlaySub === "summary") {
        showPlaySub("summary");
      } else {
        showPlaySub(activePlaySub);
      }
    } else if (tabName === "shop") {
      setShopSub(shopSub);
    } else if (tabName === "stats") {
      refreshStats();
    }
    refreshTopBar();
    window.scrollTo(0, 0);
  }

  function toggleLang() {
    var next = window.MeowI18n.getLang() === "zh" ? "en" : "zh";
    state.lang = next;
    window.MeowI18n.setLang(next);
    if (next === "en" && state.catName === "汤圆") state.catName = "Mochi";
    if (next === "zh" && state.catName === "Mochi") state.catName = "汤圆";
    saveState();

    setSpeechByKey("speechWelcomePy", "speechWelcomeCn");
    applyStaticLabels();
    refreshTopBar();
    if (currentTab === "home") refreshHome();
    else if (currentTab === "play") {
      if (activePlaySub === "quiz") renderCurrentQuestion();
      else if (activePlaySub === "menu") refreshPlayMenu();
      else if (activePlaySub === "story-menu") openStoryMenu();
    } else if (currentTab === "shop") refreshShop();
    else if (currentTab === "stats") refreshStats();
  }

  function togglePack(packId) {
    var pk = window.MeowPackRegistry.getById(packId);
    if (!pk) return;
    state.enabledPacks[packId] = !window.MeowPackRegistry.isEnabled(pk, state.enabledPacks);
    saveState();
    refreshStats();
  }

  function petCat() {
    currentCatMood = "pet";
    var talks = window.MeowI18n.getPetTalks();
    currentSpeech = talks[petTalkIndex % talks.length];
    petTalkIndex++;
    state.mood = clamp(state.mood + 3, 0, 100);
    saveState();
    refreshTopBar();
    refreshHome();
  }

  function careCat(action) {
    state.careCount = (state.careCount || 0) + 1;
    if (action === "bath") {
      currentCatMood = "bath";
      state.mood = clamp(state.mood + 12, 0, 100);
      setSpeechByKey("speechBathPy", "speechBathCn");
    } else if (action === "brush") {
      currentCatMood = "brush";
      state.mood = clamp(state.mood + 10, 0, 100);
      setSpeechByKey("speechBrushPy", "speechBrushCn");
    } else if (action === "tuck") {
      currentCatMood = "tuck";
      state.mood = clamp(state.mood + 8, 0, 100);
      sessionStartMs = new Date().getTime(); // 哄睡同时顺便重置护眼计时
      setSpeechByKey("speechTuckPy", "speechTuckCn");
    }
    saveState();
    refreshTopBar();
    refreshHome();
  }

  function quickFeed() {
    buyFood("fish", true);
  }

  function buyFood(foodId, stayHome) {
    var item = null;
    for (var i = 0; i < FOOD_ITEMS.length; i++) {
      if (FOOD_ITEMS[i].id === foodId) { item = FOOD_ITEMS[i]; break; }
    }
    if (!item) return;
    if (state.fish < item.cost) {
      currentCatMood = "hungry";
      setSpeechByKey("speechNoFishPy", "speechNoFishCn");
      goTab("home");
      return;
    }

    var oldStage = MeowArt.getStageByExp(state.exp);
    state.fish -= item.cost;
    state.hunger = clamp(state.hunger + item.hunger, 0, 100);
    state.mood = clamp(state.mood + item.mood, 0, 100);
    state.exp += item.exp;
    var newStage = MeowArt.getStageByExp(state.exp);
    saveState();

    if (newStage.level > oldStage.level) {
      currentCatMood = "cheer";
      setSpeechByKey("speechLevelUpPy", "speechLevelUpCn", { lv: newStage.level, title: window.MeowI18n.getStageTitle(newStage.level) });
    } else {
      currentCatMood = "eat";
      currentSpeech = { py: P(item.py), cn: P(item.cn) };
    }
    refreshTopBar();
    if (stayHome || currentTab === "shop") goTab("home");
    else refreshHome();
  }

  function buyOrToggleGear(gearId) {
    var item = null;
    for (var i = 0; i < GEAR_ITEMS.length; i++) {
      if (GEAR_ITEMS[i].id === gearId) { item = GEAR_ITEMS[i]; break; }
    }
    if (!item) return;

    function applySlotWear(targetItem) {
      if (targetItem.slot === "head" || targetItem.slot === "neck" || targetItem.slot === "hand") {
        for (var k = 0; k < GEAR_ITEMS.length; k++) {
          if (GEAR_ITEMS[k].slot === targetItem.slot && GEAR_ITEMS[k].id !== targetItem.id) {
            state.wornGears[GEAR_ITEMS[k].id] = false;
          }
        }
      }
      state.wornGears[targetItem.id] = true;
    }

    if (state.ownedGears[gearId]) {
      if (state.wornGears[gearId]) {
        state.wornGears[gearId] = false;
      } else {
        applySlotWear(item);
      }
      saveState();
      refreshShop();
      return;
    }

    if (state.fish < item.cost) return;
    state.fish -= item.cost;
    state.ownedGears[gearId] = true;
    applySlotWear(item);
    state.mood = clamp(state.mood + 15, 0, 100);
    saveState();

    currentCatMood = "cheer";
    setSpeechByKey("speechGearPy", "speechGearCn", { name: P(item.name) });
    goTab("home");
  }

  function setDifficulty(level) { state.difficulty = level; saveState(); refreshPlayMenu(); }
  function setRoundSize(size) { state.roundSize = (size === 10) ? 10 : 5; saveState(); refreshPlayMenu(); }
  function setCatName(name) { state.catName = name; saveState(); refreshTopBar(); refreshStats(); }
  function setEyeRest(mins) { state.eyeRestMinutes = mins; sessionStartMs = new Date().getTime(); saveState(); refreshStats(); }

  // ==================== 1. 标准答题闯关 ====================
  function startQuiz(mode) {
    if (mode === "review" && (!state.wrongIds || state.wrongIds.length === 0)) return;
    if (mode === "pinyin" && MeowQuestions.getPool("pinyin", state.enabledPacks).length < 4) return;
    if (mode === "mandarin" && MeowQuestions.getPool("mandarin_en", state.enabledPacks).length < 4) return;
    if (mode === "word" && MeowQuestions.getPool("word", state.enabledPacks).length < 4) return;
    if (mode === "trivia" && MeowQuestions.getPool("custom_qa", state.enabledPacks).length < 1) return;

    var oldStage = MeowArt.getStageByExp(state.exp);
    var count = state.roundSize || 5;
    if (mode === "review" && state.wrongIds.length < count) count = state.wrongIds.length;

    quiz.active = true;
    quiz.mode = mode || "mix";
    quiz.questions = MeowQuestions.generateRound(
      quiz.mode, state.difficulty, state.wrongIds, count,
      state.masteryMap, state.recentIds, state.enabledPacks
    );
    quiz.index = 0;
    quiz.answered = false;
    quiz.correctCount = 0;
    quiz.streak = 0;
    quiz.earnedFish = 0;
    quiz.earnedExp = 0;
    quiz.oldLevel = oldStage.level;

    for (var i = 0; i < quiz.questions.length; i++) {
      if (quiz.questions[i].domain !== "math") state.recentIds.push(quiz.questions[i].baseId);
    }
    if (state.recentIds.length > 40) state.recentIds = state.recentIds.slice(state.recentIds.length - 40);
    saveState();

    activePlaySub = "quiz";
    goTab("play");
    showPlaySub("quiz");
    renderCurrentQuestion();
  }

  function replayQuiz() {
    if (quiz.mode === "review" && (!state.wrongIds || state.wrongIds.length === 0)) { exitPlaySub(); return; }
    startQuiz(quiz.mode);
  }

  function renderCurrentQuestion() {
    var q = quiz.questions[quiz.index];
    if (!q) { finishQuiz(); return; }
    quiz.answered = false;

    var dots = [];
    for (var i = 0; i < quiz.questions.length; i++) {
      if (i < quiz.index) dots.push("★");
      else if (i === quiz.index) dots.push("●");
      else dots.push("○");
    }
    var progressStr = quiz.questions.length <= 5
      ? (dots.join(" ") + " (" + (quiz.index + 1) + "/" + quiz.questions.length + ")")
      : T("progressLong", { cur: quiz.index + 1, total: quiz.questions.length, ok: quiz.correctCount });
    setText("ui-quiz-paws", progressStr);
    setText("ui-quiz-streak", quiz.streak >= 2 ? T("streakText", { n: quiz.streak }) : "");

    setText("ui-quiz-tag", q.tag);
    setText("ui-quiz-guide", q.guide);

    if (q.illus) {
      setText("ui-quiz-illus", MeowArt.renderIllustration(q.illus));
      setHidden("ui-quiz-illus", false);
    } else {
      setText("ui-quiz-illus", "");
      setHidden("ui-quiz-illus", true);
    }

    var mainHtml = "";
    if (q.hanzi) {
      if (q.hanzi.length === 1) mainHtml = '<div class="tian-grid">' + q.hanzi + '</div>';
      else {
        for (var c = 0; c < q.hanzi.length; c++) mainHtml += '<div class="tian-grid tian-grid-sm">' + q.hanzi.charAt(c) + '</div>';
      }
    } else if (q.pinyin) mainHtml = '<div class="pinyin-big">' + q.pinyin + '</div>';
    else if (q.word) mainHtml = '<div class="word-big">' + q.word + '</div>';
    else if (q.trainText) mainHtml = '<div class="train-formula">' + q.trainText + '</div>';
    else if (q.mathText) mainHtml = '<div class="math-formula">' + q.mathText + '</div>';
    setText("ui-quiz-main", mainHtml);

    if (q.mathDots) {
      setText("ui-quiz-math-dots", MeowArt.renderMathDotsSVG(q.mathDots));
      setHidden("ui-quiz-math-dots", false);
    } else {
      setText("ui-quiz-math-dots", "");
      setHidden("ui-quiz-math-dots", true);
    }

    if (q.hintSub) {
      setText("ui-quiz-hint-sub", q.hintSub);
      setHidden("ui-quiz-hint-sub", false);
    } else setHidden("ui-quiz-hint-sub", true);

    var styleCls = "opt-btn";
    if (q.optStyle === "cn") styleCls += " opt-btn-cn";
    else if (q.optStyle === "word") styleCls += " opt-btn-word";

    for (var j = 0; j < 4; j++) {
      var btn = $("opt-" + j);
      btn.innerHTML = q.options[j] || "";
      btn.className = styleCls;
      btn.disabled = false;
    }

    setHidden("ui-feedback", true);
    setText("ui-quiz-wait-tip", T("quizWaitTip"));
    setHidden("ui-quiz-wait-tip", false);
    setHidden("ui-next-btn", true);
    window.scrollTo(0, 0);
  }

  function removeWrongId(baseId) {
    var next = [];
    for (var i = 0; i < state.wrongIds.length; i++) {
      if (state.wrongIds[i] !== baseId) next.push(state.wrongIds[i]);
    }
    state.wrongIds = next;
  }

  function addWrongId(baseId) {
    for (var i = 0; i < state.wrongIds.length; i++) {
      if (state.wrongIds[i] === baseId) return;
    }
    state.wrongIds.push(baseId);
    if (state.wrongIds.length > 40) state.wrongIds.shift();
  }

  function answerOption(optIdx) {
    if (quiz.answered) return;
    var q = quiz.questions[quiz.index];
    if (!q) return;
    quiz.answered = true;

    var chosen = q.options[optIdx];
    var isRight = (chosen === q.answer);
    var stage = MeowArt.getStageByExp(state.exp);

    for (var i = 0; i < 4; i++) {
      var btn = $("opt-" + i);
      btn.disabled = true;
      if (q.options[i] === q.answer) btn.className += " opt-correct";
      else if (i === optIdx && !isRight) btn.className += " opt-wrong";
    }

    if (isRight) {
      quiz.correctCount++;
      quiz.streak++;
      if (quiz.streak > (state.maxStreak || 0)) state.maxStreak = quiz.streak;

      var fishGain = 2 + (quiz.streak >= 3 ? 1 : 0);
      var expGain = 3 + state.difficulty;
      quiz.earnedFish += fishGain;
      quiz.earnedExp += expGain;

      state.fish += fishGain;
      state.exp += expGain;
      state.mood = clamp(state.mood + 3, 0, 100);
      state.totalCorrect++;
      state.todayCorrect++;

      if (q.domain === "pinyin") {
        state.masteredPy[q.baseId] = true;
        state.masteryMap[q.baseId] = (state.masteryMap[q.baseId] || 0) + 1;
        removeWrongId(q.baseId);
      } else if (q.domain === "word" || q.domain === "trivia") {
        state.masteredWd[q.baseId] = true;
        state.masteryMap[q.baseId] = (state.masteryMap[q.baseId] || 0) + 1;
        removeWrongId(q.baseId);
      } else if (q.domain === "math") {
        state.mathCorrect = (state.mathCorrect || 0) + 1;
      }

      setText("ui-feedback-cat", MeowArt.renderCatSVG("cheer", stage.level, state.wornGears));
      setText("ui-feedback-title", T("ansRightTitle", {
        fish: fishGain,
        bonus: quiz.streak >= 3 ? T("ansRightBonus") : ""
      }));
      setText("ui-feedback-detail", q.explain);
    } else {
      quiz.streak = 0;
      if (q.domain !== "math") addWrongId(q.baseId);
      quiz.earnedExp += 1;
      state.exp += 1;

      setText("ui-feedback-cat", MeowArt.renderCatSVG("encourage", stage.level, state.wornGears));
      setText("ui-feedback-title", T("ansWrongTitle", { ans: q.answer }));
      setText("ui-feedback-detail", q.explain + (q.domain !== "math" ? (" " + T("ansWrongReview")) : ""));
    }

    setText("ui-next-btn", (quiz.index === quiz.questions.length - 1) ? T("finishBtn") : T("nextBtn"));
    setHidden("ui-feedback", false);
    setHidden("ui-quiz-wait-tip", true);
    setHidden("ui-next-btn", false);
    saveState();
    refreshTopBar();
  }

  function finishQuiz() {
    quiz.active = false;
    var newStage = MeowArt.getStageByExp(state.exp);
    var leveledUp = newStage.level > quiz.oldLevel;

    // 每完成一轮学习奖 1 滴魔法水滴！
    state.waterDrops = (state.waterDrops || 0) + 1;

    var perfectBonus = 0;
    if (quiz.correctCount === quiz.questions.length) {
      perfectBonus = quiz.questions.length >= 10 ? 5 : 2;
      state.fish += perfectBonus;
      quiz.earnedFish += perfectBonus;
    }
    saveState();
    refreshTopBar();

    showPlaySub("summary");
    setText("ui-summary-cat", MeowArt.renderCatSVG("cheer", newStage.level, state.wornGears));

    var starCount = Math.round((quiz.correctCount / quiz.questions.length) * 5);
    var stars = "";
    for (var i = 0; i < 5; i++) stars += (i < starCount) ? "★" : "☆";
    setText("ui-summary-stars", stars);

    if (quiz.correctCount === quiz.questions.length) setText("ui-summary-title", T("sumPerfect"));
    else if (quiz.correctCount >= Math.ceil(quiz.questions.length * 0.6)) {
      setText("ui-summary-title", T("sumGood", { ok: quiz.correctCount, total: quiz.questions.length }));
    } else {
      setText("ui-summary-title", T("sumKeep", { ok: quiz.correctCount, total: quiz.questions.length }));
    }

    setText("ui-summary-reward", T("sumReward", {
      fish: quiz.earnedFish,
      bonus: perfectBonus ? T("sumBonus", { b: perfectBonus }) : "",
      exp: quiz.earnedExp
    }));

    var stageTitle = window.MeowI18n.getStageTitle(newStage.level);
    if (leveledUp) {
      setText("ui-summary-note", T("sumNoteLevelUp", { name: state.catName, lv: newStage.level, title: stageTitle }));
      currentCatMood = "cheer";
      setSpeechByKey("speechLevelUpPy", "speechLevelUpCn", { lv: newStage.level, title: stageTitle });
    } else {
      setText("ui-summary-note", T("sumNoteNormal", { name: state.catName }));
      currentCatMood = "happy";
      setSpeechByKey("speechAfterQuizPy", "speechAfterQuizCn");
    }
    checkEyeRestReminder();
  }

  // ==================== 2. 猫咪甜品屋 ====================
  function startCafe() {
    cafe.order = window.MeowMini.generateCafeOrder(state.difficulty);
    cafe.answered = false;
    activePlaySub = "cafe";
    goTab("play");
    showPlaySub("cafe");

    setText("ui-cafe-title", T("cafeTitle"));
    setText("ui-cafe-tag", cafe.order.kind === "pay" ? T("cafePayTag") : T("cafeOrderTag"));
    setText("ui-cafe-guest-svg", MeowArt.renderFriendSVG(cafe.order.guestId));
    setText("ui-cafe-guide", T("cafeCustomerSays", { guest: cafe.order.guestName }) + "<br/>" + cafe.order.guide);
    setText("ui-cafe-order", cafe.order.orderDisplay);

    for (var i = 0; i < 4; i++) {
      var btn = $("cafe-opt-" + i);
      btn.innerHTML = cafe.order.options[i];
      btn.className = "opt-btn " + (cafe.order.optStyle === "cn" ? "opt-btn-cn" : (cafe.order.optStyle === "word" ? "opt-btn-word" : ""));
      btn.disabled = false;
    }
    setHidden("ui-cafe-feedback", true);
    setText("ui-quiz-wait-tip", T("quizWaitTip"));
    setHidden("ui-quiz-wait-tip", false);
    setHidden("ui-next-btn", true);
    window.scrollTo(0, 0);
  }

  function answerCafe(idx) {
    if (cafe.answered || !cafe.order) return;
    cafe.answered = true;
    var chosen = cafe.order.options[idx];
    var isRight = (chosen === cafe.order.answer);

    for (var i = 0; i < 4; i++) {
      var btn = $("cafe-opt-" + i);
      btn.disabled = true;
      if (cafe.order.options[i] === cafe.order.answer) btn.className += " opt-correct";
      else if (i === idx && !isRight) btn.className += " opt-wrong";
    }

    var ds = cafe.order.dessert;
    var dsName = window.MeowI18n.getLang() === "en" ? ds.en : ds.zh;
    setText("ui-cafe-fb-svg", MeowArt.renderDessertSVG(ds.id));

    if (isRight) {
      state.fish += 3;
      state.exp += 5;
      state.waterDrops = (state.waterDrops || 0) + 1;
      state.totalCorrect++;
      state.todayCorrect++;
      state.minigameCorrect = (state.minigameCorrect || 0) + 1;
      state.desserts[ds.id] = (state.desserts[ds.id] || 0) + 1;
      setText("ui-cafe-fb-title", T("cafeRightOrder", { dessert: dsName, fish: 3 }));
    } else {
      state.exp += 1;
      setText("ui-cafe-fb-title", T("cafeWrongOrder", { ans: cafe.order.answer }));
    }
    setText("ui-cafe-fb-detail", cafe.order.explain);

    saveState();
    refreshTopBar();
    setHidden("ui-cafe-feedback", false);
    setHidden("ui-quiz-wait-tip", true);
    setText("ui-next-btn", T("cafeMakeBtn"));
    setHidden("ui-next-btn", false);
  }

  // ==================== 3. 翻翻乐记忆配对 ====================
  function startMemory() {
    memory.deck = window.MeowMini.generateMemoryDeck(state.difficulty, state.enabledPacks);
    memory.openIdxs = [];
    memory.lockedMismatch = false;
    memory.matchedCount = 0;
    memory.done = false;

    activePlaySub = "memory";
    goTab("play");
    showPlaySub("memory");
    setText("ui-mem-title", T("matchTitle"));
    setHidden("ui-mem-feedback", true);
    setText("ui-quiz-wait-tip", T("matchTip"));
    setHidden("ui-quiz-wait-tip", false);
    setHidden("ui-next-btn", true);
    renderMemoryGrid();
    window.scrollTo(0, 0);
  }

  function renderMemoryGrid() {
    var d = memory.deck;
    setText("ui-mem-guide", T("matchGuide", { ok: memory.matchedCount, pairs: d.pairCount }));
    var html = '<table class="mem-table">';
    for (var i = 0; i < d.cards.length; i++) {
      var c = d.cards[i];
      if (i % 2 === 0) html += "<tr>";
      var cls = "mem-card";
      var label = "★";
      if (c.matched) {
        cls += " mem-card-open mem-card-matched";
        label = c.text;
      } else if (c.flipped) {
        cls += " mem-card-open";
        label = c.text;
      }
      html += '<td><button class="' + cls + '" onclick="MeowApp.flipMemory(' + i + ')">' + label + '</button></td>';
      if (i % 2 === 1) html += "</tr>";
    }
    html += "</table>";
    setText("ui-mem-grid", html);
  }

  function flipMemory(idx) {
    if (memory.done) return;
    var cards = memory.deck.cards;
    var card = cards[idx];
    if (!card || card.matched || card.flipped) return;

    // 若上一次翻了两张不匹配，点击任意新牌时先优雅盖回那两张（零闪烁定时器）
    if (memory.lockedMismatch) {
      cards[memory.openIdxs[0]].flipped = false;
      cards[memory.openIdxs[1]].flipped = false;
      memory.openIdxs = [];
      memory.lockedMismatch = false;
    }

    card.flipped = true;
    memory.openIdxs.push(idx);

    if (memory.openIdxs.length === 2) {
      var c1 = cards[memory.openIdxs[0]];
      var c2 = cards[memory.openIdxs[1]];
      if (c1.pairId === c2.pairId) {
        c1.matched = true;
        c2.matched = true;
        memory.matchedCount++;
        memory.openIdxs = [];
        if (memory.matchedCount >= memory.deck.pairCount) {
          memory.done = true;
          var fishWin = state.difficulty === 1 ? 4 : 5;
          state.fish += fishWin;
          state.exp += 8;
          state.waterDrops = (state.waterDrops || 0) + 1;
          state.totalCorrect += memory.deck.pairCount;
          state.todayCorrect += memory.deck.pairCount;
          state.minigameCorrect = (state.minigameCorrect || 0) + 1;
          saveState();
          refreshTopBar();

          setText("ui-mem-fb-title", T("matchDone", { fish: fishWin }));
          setHidden("ui-mem-feedback", false);
          setHidden("ui-quiz-wait-tip", true);
          setText("ui-next-btn", T("matchReplay"));
          setHidden("ui-next-btn", false);
        }
      } else {
        memory.lockedMismatch = true;
      }
    }
    renderMemoryGrid();
  }

  // ==================== 4. 穿珠子找规律 ====================
  function startPattern() {
    pattern.q = window.MeowMini.generatePatternQuestion(state.difficulty);
    pattern.answered = false;
    activePlaySub = "pattern";
    goTab("play");
    showPlaySub("pattern");

    setText("ui-pat-title", T("patternTitle"));
    setText("ui-pat-guide", T("patternGuide"));

    var sHtml = "";
    var seq = pattern.q.seq;
    for (var i = 0; i < seq.length; i++) {
      var v = seq[i];
      var isMiss = (v === "?");
      sHtml += '<span class="bead-slot' + (isMiss ? ' bead-slot-miss' : '') + '">';
      sHtml += (pattern.q.kind === "shape" && !isMiss) ? MeowArt.renderBeadItemSVG(v) : String(v);
      sHtml += '</span>';
    }
    setText("ui-pat-strip", sHtml);

    for (var j = 0; j < 4; j++) {
      var opt = pattern.q.options[j];
      var btn = $("pat-opt-" + j);
      btn.innerHTML = pattern.q.kind === "shape" ? MeowArt.renderBeadItemSVG(opt) : String(opt);
      btn.className = "opt-btn";
      btn.disabled = false;
    }

    setHidden("ui-pat-feedback", true);
    setText("ui-quiz-wait-tip", T("quizWaitTip"));
    setHidden("ui-quiz-wait-tip", false);
    setHidden("ui-next-btn", true);
    window.scrollTo(0, 0);
  }

  function answerPattern(idx) {
    if (pattern.answered || !pattern.q) return;
    pattern.answered = true;
    var chosen = pattern.q.options[idx];
    var isRight = (String(chosen) === String(pattern.q.answer));

    for (var i = 0; i < 4; i++) {
      var btn = $("pat-opt-" + i);
      btn.disabled = true;
      if (String(pattern.q.options[i]) === String(pattern.q.answer)) btn.className += " opt-correct";
      else if (i === idx && !isRight) btn.className += " opt-wrong";
    }

    if (isRight) {
      state.fish += 2;
      state.exp += 5;
      state.totalCorrect++;
      state.todayCorrect++;
      state.minigameCorrect = (state.minigameCorrect || 0) + 1;
      setText("ui-pat-fb-title", T("patternRight", { fish: 2 }));
    } else {
      state.exp += 1;
      setText("ui-pat-fb-title", T("patternWrong", { ans: pattern.q.answerLabel }));
    }
    setText("ui-pat-fb-detail", pattern.q.explain);

    saveState();
    refreshTopBar();
    setHidden("ui-pat-feedback", false);
    setHidden("ui-quiz-wait-tip", true);
    setText("ui-next-btn", T("nextBtn"));
    setHidden("ui-next-btn", false);
  }

  // ==================== 5. 滴答小闹钟 ====================
  function startClock() {
    clock.q = window.MeowMini.generateClockQuestion(state.difficulty);
    clock.answered = false;
    activePlaySub = "clock";
    goTab("play");
    showPlaySub("clock");

    setText("ui-clk-title", T("clockTitle"));
    setText("ui-clk-guide", T("clockGuide"));
    setText("ui-clock-svg", MeowArt.renderClockSVG(clock.q.hour, clock.q.minute));

    for (var i = 0; i < 4; i++) {
      var btn = $("clk-opt-" + i);
      btn.innerHTML = clock.q.options[i];
      btn.className = "opt-btn";
      btn.disabled = false;
    }

    setHidden("ui-clk-feedback", true);
    setText("ui-quiz-wait-tip", T("quizWaitTip"));
    setHidden("ui-quiz-wait-tip", false);
    setHidden("ui-next-btn", true);
    window.scrollTo(0, 0);
  }

  function answerClock(idx) {
    if (clock.answered || !clock.q) return;
    clock.answered = true;
    var chosen = clock.q.options[idx];
    var isRight = (chosen === clock.q.answer);

    for (var i = 0; i < 4; i++) {
      var btn = $("clk-opt-" + i);
      btn.disabled = true;
      if (clock.q.options[i] === clock.q.answer) btn.className += " opt-correct";
      else if (i === idx && !isRight) btn.className += " opt-wrong";
    }

    if (isRight) {
      state.fish += 2;
      state.exp += 5;
      state.totalCorrect++;
      state.todayCorrect++;
      state.minigameCorrect = (state.minigameCorrect || 0) + 1;
      setText("ui-clk-fb-title", T("clockRight", { fish: 2 }));
    } else {
      state.exp += 1;
      setText("ui-clk-fb-title", T("clockWrong", { ans: clock.q.answer }));
    }
    setText("ui-clk-fb-detail", clock.q.explain);

    saveState();
    refreshTopBar();
    setHidden("ui-clk-feedback", false);
    setHidden("ui-quiz-wait-tip", true);
    setText("ui-next-btn", T("nextBtn"));
    setHidden("ui-next-btn", false);
  }

  // ==================== 6. 魔法童话屋（互动故事书） ====================
  function openStoryMenu() {
    activePlaySub = "story-menu";
    goTab("play");
    showPlaySub("story-menu");
    setText("ui-story-menu-title", T("storyMenuTitle"));

    var stories = window.MeowMini.STORIES;
    var html = "";
    for (var i = 0; i < stories.length; i++) {
      var st = stories[i];
      var done = !!state.storyProgress[st.id];
      html += '<button class="story-card-btn" onclick="MeowApp.openStoryBook(\'' + st.id + '\')">';
      html += '<table class="story-card-table"><tr>';
      html += '<td class="story-cover-cell">' + MeowArt.renderIllustration(st.coverIllus) + '</td>';
      html += '<td><div class="pack-title">' + P(st.title) + '</div>';
      html += '<div class="pack-desc">' + st.pages.length + ' ' + (window.MeowI18n.getLang() === "en" ? "pages" : "页") + ' · ' + (done ? T("storyDoneBadge") : T("storyNewBadge")) + '</div>';
      html += '</td></tr></table></button>';
    }
    setText("ui-story-list", html);
    window.scrollTo(0, 0);
  }

  function openStoryBook(storyId) {
    var stories = window.MeowMini.STORIES;
    var found = stories[0];
    for (var i = 0; i < stories.length; i++) {
      if (stories[i].id === storyId) { found = stories[i]; break; }
    }
    story.book = found;
    story.pageIdx = 0;
    activePlaySub = "story-read";
    showPlaySub("story-read");
    renderStoryPage();
  }

  function renderStoryPage() {
    var bk = story.book;
    var pg = bk.pages[story.pageIdx];
    story.puzzleAnswered = false;
    story.puzzleSolved = false;

    setText("ui-story-book-title", P(bk.title));
    setText("ui-story-page-num", T("storyPageProgress", { cur: story.pageIdx + 1, total: bk.pages.length }));
    setText("ui-story-illus", MeowArt.renderIllustration(pg.illus));
    setText("ui-story-py", pg.py);
    setText("ui-story-body", window.MeowI18n.getLang() === "en" ? pg.en : pg.zh);
    setHidden("ui-story-feedback", true);

    if (pg.puzzle) {
      var pz = pg.puzzle;
      var ans = P(pz.answer);
      var wrs = window.MeowI18n.getLang() === "en" ? pz.wrongs.en : pz.wrongs.zh;
      var opts = [ans].concat(wrs).slice(0, 4);
      // 简单打乱
      for (var i = opts.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = opts[i]; opts[i] = opts[j]; opts[j] = tmp;
      }
      story.curAnswer = ans;
      story.curOpts = opts;

      setText("ui-story-pz-guide", P(pz.guide) + " (" + P(pz.main) + ")");
      for (var k = 0; k < 4; k++) {
        var b = $("st-opt-" + k);
        b.innerHTML = opts[k];
        b.className = "opt-btn opt-btn-word";
        b.disabled = false;
      }
      setHidden("ui-story-puzzle", false);
      setText("ui-quiz-wait-tip", T("quizWaitTip"));
      setHidden("ui-quiz-wait-tip", false);
      setHidden("ui-next-btn", true);
    } else {
      setHidden("ui-story-puzzle", true);
      setHidden("ui-quiz-wait-tip", true);
      setText("ui-next-btn", (story.pageIdx >= bk.pages.length - 1) ? T("storyFinishBtn") : T("storyNextPage"));
      setHidden("ui-next-btn", false);
    }
    window.scrollTo(0, 0);
  }

  function answerStoryPuzzle(idx) {
    if (story.puzzleAnswered) return;
    story.puzzleAnswered = true;
    var chosen = story.curOpts[idx];
    var isRight = (chosen === story.curAnswer);

    for (var i = 0; i < 4; i++) {
      var b = $("st-opt-" + i);
      b.disabled = true;
      if (story.curOpts[i] === story.curAnswer) b.className += " opt-correct";
      else if (i === idx && !isRight) b.className += " opt-wrong";
    }

    if (isRight) {
      state.fish += 2;
      state.exp += 4;
      state.totalCorrect++;
      state.todayCorrect++;
      setText("ui-story-fb-title", T("ansRightTitle", { fish: 2, bonus: "" }));
    } else {
      state.exp += 1;
      setText("ui-story-fb-title", T("ansWrongTitle", { ans: story.curAnswer }));
    }
    saveState();
    refreshTopBar();
    setHidden("ui-story-feedback", false);
    setHidden("ui-quiz-wait-tip", true);
    setText("ui-next-btn", T("storyNextPage"));
    setHidden("ui-next-btn", false);
  }

  // 统一底部固定大按钮处理器（零下滑！）
  function handleBottomNext() {
    if (activePlaySub === "quiz") {
      if (!quiz.active || !quiz.answered) return;
      quiz.index++;
      if (quiz.index >= quiz.questions.length) finishQuiz();
      else renderCurrentQuestion();
    } else if (activePlaySub === "cafe") {
      if (!cafe.answered) return;
      if (!checkEyeRestReminder()) startCafe();
    } else if (activePlaySub === "memory") {
      if (!memory.done) return;
      if (!checkEyeRestReminder()) startMemory();
    } else if (activePlaySub === "pattern") {
      if (!pattern.answered) return;
      if (!checkEyeRestReminder()) startPattern();
    } else if (activePlaySub === "clock") {
      if (!clock.answered) return;
      if (!checkEyeRestReminder()) startClock();
    } else if (activePlaySub === "story-read") {
      var bk = story.book;
      if (!bk) return;
      if (story.pageIdx < bk.pages.length - 1) {
        story.pageIdx++;
        renderStoryPage();
      } else {
        // 读完发宝箱奖励
        state.fish += 5;
        state.waterDrops = (state.waterDrops || 0) + 2;
        state.exp += 12;
        state.storyProgress[bk.id] = true;
        saveState();
        refreshTopBar();
        currentCatMood = "cheer";
        currentSpeech = { py: T("speechAfterQuizPy"), cn: T("storyTreasureTitle", { title: P(bk.title) }) };
        openStoryMenu();
        checkEyeRestReminder();
      }
    }
  }

  // ==================== 家长防误触乘法锁 ====================
  function openParentLock(action) {
    parentLock.action = action;
    var a = 6 + Math.floor(Math.random() * 4);
    var b = 6 + Math.floor(Math.random() * 4);
    var ans = a * b;
    parentLock.answer = ans;

    var opts = [ans];
    var deltas = [-6, -2, 2, 4, 6, -4, 8];
    var idx = 0;
    while (opts.length < 4 && idx < deltas.length) {
      var cand = ans + deltas[idx++];
      if (cand > 10 && opts.indexOf(cand) < 0) opts.push(cand);
    }
    opts.sort(function () { return Math.random() - 0.5; });
    parentLock.options = opts;

    var descKey = action === "reset" ? "pmDescReset" : (action === "snooze_eye" ? "pmDescEye" : "pmDescGift");
    setText("pm-desc", T(descKey));
    setText("pm-question", a + " × " + b + " = ?");
    for (var i = 0; i < 4; i++) setText("pm-opt-" + i, String(opts[i]));
    setHidden("parent-modal", false);
  }

  function closeParentLock() { setHidden("parent-modal", true); }

  function checkParentAnswer(idx) {
    if (parentLock.options[idx] !== parentLock.answer) { closeParentLock(); return; }
    if (parentLock.action === "gift") {
      state.fish += 10;
      saveState();
      currentCatMood = "cheer";
      setSpeechByKey("speechGiftPy", "speechGiftCn");
      closeParentLock();
      goTab("home");
    } else if (parentLock.action === "snooze_eye") {
      sessionStartMs = new Date().getTime();
      eyeReminderPending = false;
      setHidden("eye-rest-modal", true);
      closeParentLock();
    } else if (parentLock.action === "reset") {
      var keepLang = state.lang;
      state = createDefaultState();
      state.lang = keepLang;
      state.catName = keepLang === "en" ? "Mochi" : "汤圆";
      saveState();
      currentCatMood = "happy";
      setSpeechByKey("speechResetPy", "speechResetCn");
      closeParentLock();
      goTab("home");
    }
  }

  function init() {
    applyResponsiveScale();
    loadState();

    try {
      if (window.mesquito && typeof window.mesquito.updateNavigation === "function") {
        window.mesquito.updateNavigation();
      }
    } catch (e) {}

    applyStaticLabels();

    currentCatMood = getDefaultMood();
    if (currentCatMood === "hungry") setSpeechByKey("speechHungryPy", "speechHungryCn");
    else setSpeechByKey("speechWelcomePy", "speechWelcomeCn");

    refreshTopBar();
    refreshPlayMenu();
    goTab("home");
  }

  if (window.addEventListener) {
    window.addEventListener("load", init, false);
    window.addEventListener("resize", applyResponsiveScale, false);
  } else {
    window.onload = init;
  }

  return {
    goTab: goTab,
    toggleLang: toggleLang,
    togglePack: togglePack,
    petCat: petCat,
    careCat: careCat,
    quickFeed: quickFeed,
    openGardenQuick: openGardenQuick,
    setShopSub: setShopSub,
    buyFood: buyFood,
    buyOrToggleGear: buyOrToggleGear,
    waterGarden: waterGarden,
    pickSeed: pickSeed,
    setDifficulty: setDifficulty,
    setRoundSize: setRoundSize,
    setCatName: setCatName,
    setEyeRest: setEyeRest,
    startQuiz: startQuiz,
    replayQuiz: replayQuiz,
    exitPlaySub: exitPlaySub,
    answerOption: answerOption,
    handleBottomNext: handleBottomNext,
    startCafe: startCafe,
    answerCafe: answerCafe,
    startMemory: startMemory,
    flipMemory: flipMemory,
    startPattern: startPattern,
    answerPattern: answerPattern,
    startClock: startClock,
    answerClock: answerClock,
    openStoryMenu: openStoryMenu,
    openStoryBook: openStoryBook,
    answerStoryPuzzle: answerStoryPuzzle,
    confirmEyeRest: confirmEyeRest,
    openParentLock: openParentLock,
    closeParentLock: closeParentLock,
    checkParentAnswer: checkParentAnswer,
    _debugForceEyeTimerExpired: function () { sessionStartMs = 0; return checkEyeRestReminder(); }
  };
})();
