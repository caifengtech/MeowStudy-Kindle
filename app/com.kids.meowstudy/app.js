/* =========================================================
 * MeowStudy (小猫学堂) v5.0 - 护眼大字、零滚屏翻页与 15 花养成主引擎
 * 严格 ES5 语法，零现代 Emoji：
 *   - 4 大极简主导航（小猫窝 / 去答题 / 小花园 / 更多）全部一屏零滚动
 *   - 彻底移除长篇阅读，全部为学科答题与趣味答题，且全模式稳定掉水滴
 *   - 15 种魔法花朵独立 SVG + 保留浇水进度 + 猫窝花盆摆件
 *   - 22 件衣橱、15 花图鉴、12 勋章、12 甜品、题库开关全部点击翻页
 *   - 醒目数据重置（家长乘法锁防误触，彻底清空重置）+ 老存档 100% 无损迁移
 * ========================================================= */

window.MeowApp = (function () {
  var STORAGE_KEY = "meow_study_save_v1";

  var CAT_NAMES_ZH = ["汤圆", "橘子", "咪咪", "豆豆", "年糕", "布丁", "团团", "奶糖", "雪球", "花生"];
  var CAT_NAMES_EN = ["Mochi", "Milo", "Luna", "Nori", "Tofu", "Boba", "Pudding", "Snowball", "Peanut", "Mimi"];

  var FOOD_ITEMS = [
    {
      id: "fish",
      name: { zh: "小鱼干", en: "Fish" },
      cost: 1, hunger: 20, mood: 10, exp: 1,
      py: { zh: "xiǎo yú gān zhēn xiāng!", en: "Yú gān! (Dried Fish)" },
      cn: { zh: "咔嚓咔嚓！小鱼干真香！", en: "Crunch! Yummy fish!" }
    },
    {
      id: "milk",
      name: { zh: "小牛奶", en: "Warm Milk" },
      cost: 2, hunger: 28, mood: 18, exp: 2,
      py: { zh: "hē niú nǎi zhǎng gāo gāo!", en: "Niú nǎi! (Milk)" },
      cn: { zh: "咕嘟咕嘟~ 喝牛奶长高高！", en: "Gulp~ Warm milk!" }
    },
    {
      id: "can",
      name: { zh: "猫罐头", en: "Tuna Can" },
      cost: 4, hunger: 50, mood: 25, exp: 4,
      py: { zh: "háo huá māo guàn tou!", en: "Hǎo chī! (Yummy!)" },
      cn: { zh: "哇！豪华猫罐头太香啦！", en: "Whoa! Deluxe tuna!" }
    },
    {
      id: "starfood",
      name: { zh: "成长星粮", en: "Star Treat" },
      cost: 8, hunger: 40, mood: 25, exp: 10,
      py: { zh: "chī xīng liáng, jīng shén hǎo!", en: "Chéng zhǎng! (Grow!)" },
      cn: { zh: "吃了成长星粮精神百倍！", en: "Super star treat!" }
    }
  ];

  // 22 款梦幻衣橱与房间家具（v6.0 拉开 15~180 鱼干成长梯度，更有攒鱼成就感）
  var GEAR_ITEMS = [
    { id: "bow",       slot: "head",  name: { zh: "蝴蝶结",   en: "Ribbon Bow" },    cost: 15 },
    { id: "wreath",    slot: "head",  name: { zh: "樱花花环", en: "Blossom Crown" }, cost: 25 },
    { id: "unicorn",   slot: "head",  name: { zh: "独角兽角", en: "Unicorn Horn" },  cost: 45 },
    { id: "wizard",    slot: "head",  name: { zh: "魔法星帽", en: "Wizard Hat" },    cost: 100 },
    { id: "crown",     slot: "head",  name: { zh: "公主皇冠", en: "Princess Crown" },cost: 150 },

    { id: "dress",     slot: "dress", name: { zh: "蕾丝裙",   en: "Lace Dress" },    cost: 40 },
    { id: "wings",     slot: "back",  name: { zh: "仙子翅膀", en: "Fairy Wings" },   cost: 60 },
    { id: "bag",       slot: "back",  name: { zh: "小书包",   en: "School Bag" },    cost: 70 },

    { id: "necklace",  slot: "neck",  name: { zh: "珍珠项链", en: "Pearl Necklace" },cost: 30 },
    { id: "bowtie",    slot: "neck",  name: { zh: "小领结",   en: "Party Bowtie" },  cost: 22 },
    { id: "scarf",     slot: "neck",  name: { zh: "格子围巾", en: "Plaid Scarf" },   cost: 32 },

    { id: "wand",      slot: "hand",  name: { zh: "仙女棒",   en: "Star Wand" },     cost: 55 },
    { id: "magnifier", slot: "hand",  name: { zh: "放大镜",   en: "Magnifier" },     cost: 80 },
    { id: "glasses",   slot: "face",  name: { zh: "博士镜",   en: "Glasses" },       cost: 55 },

    { id: "yarn",      slot: "room",  name: { zh: "毛线球",   en: "Yarn Ball" },     cost: 24 },
    { id: "pillow",    slot: "room",  name: { zh: "小鱼抱枕", en: "Fish Pillow" },   cost: 42 },
    { id: "teatable",  slot: "room",  name: { zh: "茶话桌",   en: "Tea Table" },     cost: 75 },
    { id: "box",       slot: "room",  name: { zh: "纸箱屋",   en: "Castle Box" },    cost: 82 },
    { id: "musicbox",  slot: "room",  name: { zh: "八音盒",   en: "Music Box" },     cost: 95 },
    { id: "moonhang",  slot: "room",  name: { zh: "星空挂饰", en: "Moon Mobile" },   cost: 110 },
    { id: "tower",     slot: "room",  name: { zh: "猫爬架",   en: "Cat Tree" },      cost: 130 },
    { id: "trophy",    slot: "room",  name: { zh: "大金杯",   en: "Trophy" },        cost: 180 }
  ];

  var BADGES = [
    { id: "b_start",    name: { zh: "初露锋芒", en: "First Steps" },  cond: { zh: "答对20题", en: "20 OK" },      check: function (s) { return s.totalCorrect >= 20; } },
    { id: "b_hundred",  name: { zh: "百题小将", en: "100 Club" },     cond: { zh: "答对100题", en: "100 OK" },    check: function (s) { return s.totalCorrect >= 100; } },
    { id: "b_master",   name: { zh: "五百宗师", en: "500 Master" },   cond: { zh: "答对500题", en: "500 OK" },    check: function (s) { return s.totalCorrect >= 500; } },
    { id: "b_py50",     name: { zh: "汉语达人", en: "Hanzi Fan" },    cond: { zh: "掌握50词", en: "50 Hanzi" },   check: function (s) { return countKeys(s.masteredPy) >= 50; } },
    { id: "b_py150",    name: { zh: "汉语大师", en: "Hanzi Pro" },    cond: { zh: "掌握150词", en: "150 Hanzi" }, check: function (s) { return countKeys(s.masteredPy) >= 150; } },
    { id: "b_wd50",     name: { zh: "单词达人", en: "Word Fan" },     cond: { zh: "掌握50单词", en: "50 Words" }, check: function (s) { return countKeys(s.masteredWd) >= 50; } },
    { id: "b_wd150",    name: { zh: "单词大师", en: "Word Pro" },     cond: { zh: "掌握150单词", en: "150 Words" },check: function (s) { return countKeys(s.masteredWd) >= 150; } },
    { id: "b_math30",   name: { zh: "口算能手", en: "Math Whiz" },    cond: { zh: "口算30题", en: "30 Math" },    check: function (s) { return (s.mathCorrect || 0) >= 30; } },
    { id: "b_flower10", name: { zh: "花仙园丁", en: "Flower Fairy" }, cond: { zh: "种开10朵花", en: "10 Flowers" },check: function (s) { return s.garden && countKeys(s.garden.bloomed) >= 10; } },
    { id: "b_flower36", name: { zh: "百花女王", en: "Bloom Queen" },  cond: { zh: "种开36朵花", en: "36 Flowers" },check: function (s) { return s.garden && countKeys(s.garden.bloomed) >= 36; } },
    { id: "b_fashion",  name: { zh: "时尚公主", en: "Style Star" },   cond: { zh: "拥有5件装扮", en: "5 Outfits" },check: function (s) { return countKeys(s.ownedGears) >= 5; } },
    { id: "b_king",     name: { zh: "传说猫王", en: "Cat King" },     cond: { zh: "升至Lv.12", en: "Lv.12" },     check: function (s) { return MeowArt.getStageByExp(s.exp).level >= 12; } }
  ];

  // 运行时 UI 状态
  var state = null;
  var currentTab = "home";
  var playTab = "core";        // 'core' | 'fun'
  var activePlaySub = "menu";  // 'menu' | 'quiz' | 'summary' | 'cafe' | 'memory' | 'pattern' | 'clock'
  var gardenSub = "plant";     // 'plant' | 'album'
  var moreSub = "snacks";      // 'snacks' | 'wardrobe' | 'stats' | 'settings'
  var statsSub = "summary";    // 'summary' | 'albums'
  var settingsSub = "general"; // 'general' | 'packs' | 'names'

  var pages = {
    gardenAlbum: 0,
    wardrobe: 0,
    badges: 0,
    desserts: 0,
    packs: 0
  };

  var currentCatMood = "happy";
  var currentSpeech = { py: "", cn: "" };
  var sessionStartMs = new Date().getTime();
  var eyeReminderPending = false;

  var quiz = { active: false, mode: "mix", questions: [], index: 0, correctCount: 0, earnedFish: 0, earnedExp: 0, earnedWater: 0, streak: 0, answered: false, oldLevel: 1 };
  var miniRound = { kind: null, index: 0, total: 5, correct: 0, earnedFish: 0, earnedExp: 0, oldLevel: 1 };
  var lastReplayTarget = { type: "quiz", mode: "mix" };
  var cafe = { order: null, answered: false };
  var memory = { deck: null, openIdxs: [], lockedMismatch: false, matchedCount: 0, done: false };
  var pattern = { q: null, answered: false };
  var clock = { q: null, answered: false };
  var parentLock = { action: null, answer: 0, options: [] };

  // ==================== 工具函数 ====================
  function $(id) { return document.getElementById(id); }
  function T(key, params) { return window.MeowI18n.t(key, params); }
  function P(obj) { return window.MeowI18n.pick(obj); }
  function setText(id, html) { var el = $(id); if (el) el.innerHTML = html; }

  function setHidden(id, hide) {
    var el = $(id);
    if (!el) return;
    var cls = el.className || "";
    if (hide) {
      if (cls.indexOf("hidden") < 0) el.className = (cls ? cls + " " : "") + "hidden";
    } else {
      el.className = cls.replace(/\bhidden\b/g, "").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
    }
  }

  function countKeys(obj) {
    var n = 0;
    if (!obj) return 0;
    for (var k in obj) { if (obj.hasOwnProperty(k) && obj[k]) n++; }
    return n;
  }

  function clamp(val, min, max) {
    if (val < min) return min;
    if (val > max) return max;
    return val;
  }

  function getDateStr(offsetDays) {
    var d = new Date();
    if (offsetDays) d.setDate(d.getDate() + offsetDays);
    var m = d.getMonth() + 1;
    var day = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" + m : m) + "-" + (day < 10 ? "0" + day : day);
  }

  // Kindle 端强制锁定护眼大字档（screen-lg），防止误落紧凑小字档
  function applyResponsiveScale() {
    var isKindle = (typeof window.kindle !== "undefined") ||
      (window.top && typeof window.top.kindle !== "undefined") ||
      (typeof navigator !== "undefined" && /Kindle|Silk/i.test(navigator.userAgent || ""));
    var w = window.innerWidth || (document.documentElement ? document.documentElement.clientWidth : 1072);
    var useCompact = !isKindle && (w < 920);
    if (document.body) document.body.className = useCompact ? "screen-md" : "screen-lg";
  }

  function buildDefaultEnabledPacks() {
    var map = {};
    if (!window.MeowPackRegistry) return map;
    var all = window.MeowPackRegistry.listAll();
    for (var i = 0; i < all.length; i++) {
      map[all[i].id] = all[i].defaultEnabled !== false;
    }
    return map;
  }

  function createDefaultState() {
    var defaultLang = "zh";
    try {
      var navLang = (navigator && (navigator.language || navigator.userLanguage)) || "";
      if (navLang && navLang.toLowerCase().indexOf("zh") !== 0) defaultLang = "en";
    } catch (e) {}

    return {
      version: 6,
      lang: defaultLang,
      catName: defaultLang === "en" ? "Mochi" : "汤圆",
      fish: 3,
      waterDrops: 1,
      hunger: 80,
      mood: 90,
      exp: 0,
      difficulty: 1,
      roundSize: 5,
      ownedGears: {},
      wornGears: {},
      garden: { flowerId: "rose", water: 0, progress: {}, bloomed: {}, placedFlower: null },
      desserts: {},
      minigameCorrect: 0,
      careCount: 0,
      eyeRestMinutes: 15,
      enabledPacks: buildDefaultEnabledPacks(),
      totalCorrect: 0,
      todayCorrect: 0,
      todayDate: getDateStr(0),
      lastStudyDate: getDateStr(0),
      streakDays: 1,
      mathCorrect: 0,
      maxStreak: 0,
      masteredPy: {},
      masteredWd: {},
      wrongIds: [],
      lastVisit: new Date().getTime()
    };
  }

  function loadState() {
    var saved = null;
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) saved = JSON.parse(raw);
    } catch (e) { saved = null; }

    var base = createDefaultState();
    if (saved && typeof saved === "object") {
      for (var k in saved) {
        if (saved.hasOwnProperty(k)) base[k] = saved[k];
      }
      if (!saved.lang) base.lang = "zh";
      if (typeof saved.exp === "number" && saved.version < 2) base.exp = saved.exp * 2;
    }

    var defPacks = buildDefaultEnabledPacks();
    if (!base.enabledPacks || typeof base.enabledPacks !== "object") base.enabledPacks = defPacks;
    for (var pid in defPacks) {
      if (defPacks.hasOwnProperty(pid) && typeof base.enabledPacks[pid] === "undefined") {
        base.enabledPacks[pid] = defPacks[pid];
      }
    }

    if (!base.ownedGears) base.ownedGears = {};
    if (!base.wornGears) base.wornGears = {};
    if (!base.masteredPy) base.masteredPy = {};
    if (!base.masteredWd) base.masteredWd = {};
    if (!base.wrongIds) base.wrongIds = [];
    if (!base.desserts) base.desserts = {};
    if (!base.garden || typeof base.garden !== "object") {
      base.garden = { flowerId: "rose", water: 0, progress: {}, bloomed: {}, placedFlower: null };
    }
    if (!base.garden.bloomed) base.garden.bloomed = {};
    if (!base.garden.progress) base.garden.progress = {};
    // 迁移旧版单盆浇水进度到 progress 表
    if (base.garden.flowerId && typeof base.garden.water === "number" && typeof base.garden.progress[base.garden.flowerId] !== "number") {
      base.garden.progress[base.garden.flowerId] = base.garden.water;
    }
    if (typeof base.garden.placedFlower === "undefined") base.garden.placedFlower = null;

    if (typeof base.waterDrops !== "number") base.waterDrops = 1;
    if (typeof base.minigameCorrect !== "number") base.minigameCorrect = 0;
    if (typeof base.careCount !== "number") base.careCount = 0;
    if (typeof base.eyeRestMinutes !== "number") base.eyeRestMinutes = 15;
    if (typeof base.mathCorrect !== "number") base.mathCorrect = 0;
    if (typeof base.maxStreak !== "number") base.maxStreak = 0;
    if (typeof base.streakDays !== "number") base.streakDays = 1;
    base.version = 6;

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
    return unlocked[state.todayCorrect % unlocked.length];
  }

  function setSpeechByKey(pyKey, cnKey, params) {
    currentSpeech = { py: T(pyKey, params), cn: T(cnKey, params) };
  }

  function getFlowerIndex(flowerId) {
    var list = window.MeowMini.FLOWERS;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === flowerId) return i;
    }
    return 0;
  }

  function getFlowerObj(flowerId) {
    var list = window.MeowMini.FLOWERS;
    return list[getFlowerIndex(flowerId)];
  }

  function getFlowerWater(flowerId) {
    var fl = getFlowerObj(flowerId);
    var need = fl ? fl.needWater : 4;
    if (state.garden.bloomed[flowerId]) return need;
    return clamp(state.garden.progress[flowerId] || 0, 0, need);
  }

  // ==================== 温柔护眼防沉迷检查 ====================
  function checkEyeRestReminder() {
    if (!state.eyeRestMinutes || state.eyeRestMinutes <= 0) return false;
    var elapsedMin = (new Date().getTime() - sessionStartMs) / 60000;
    if (elapsedMin >= state.eyeRestMinutes) {
      eyeReminderPending = true;
      var stage = MeowArt.getStageByExp(state.exp);
      setText("eye-title", T("eyeTitle"));
      setText("eye-cat-svg", MeowArt.renderCatSVG("sleepy", stage.level, state.wornGears, null, state.garden.placedFlower));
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
    goTab("home");
  }

  // ==================== 专注模式顶底栏切换 ====================
  function isInActiveGame() {
    return currentTab === "play" && (
      activePlaySub === "quiz" || activePlaySub === "cafe" ||
      activePlaySub === "memory" || activePlaySub === "pattern" ||
      activePlaySub === "clock"
    );
  }

  function updateFocusChrome() {
    var focus = isInActiveGame();
    setHidden("ui-top-bar", focus);
    setHidden("ui-bottom-tabs", focus);
    setHidden("ui-bottom-quiz", !focus);
  }

  // ==================== 双语静态文案刷新 ====================
  function applyStaticLabels() {
    setText("ui-lang-btn", T("langToggle"));
    setText("lbl-water-top", T("waterLabel"));
    setText("lbl-hunger", T("hunger"));
    setText("lbl-mood", T("mood"));
    setText("lbl-growth", T("growth"));

    setText("nav-home", T("navHome"));
    setText("nav-play", T("navPlay"));
    setText("nav-garden", T("navGarden"));
    setText("nav-more", T("navMore"));

    setText("btn-care-feed", T("careFeed"));
    setText("btn-care-bath", T("careBath"));
    setText("btn-care-brush", T("careBrush"));
    setText("btn-care-tuck", T("careTuck"));
    setText("btn-home-play", T("goPlayBtn"));

    setText("diff-btn-1", T("diff1"));
    setText("diff-btn-2", T("diff2"));
    setText("diff-btn-3", T("diff3"));
    setText("play-tab-core", T("playTabCore"));
    setText("play-tab-fun", T("playTabFun"));

    setText("lbl-mode-pinyin-name", T("modePinyinName"));
    setText("lbl-mode-mandarin-name", T("modeMandarinName"));
    setText("lbl-mode-word-name", T("modeWordName"));
    setText("lbl-mode-math-name", T("modeMathName"));
    setText("lbl-mode-trivia-name", T("modeTriviaName"));
    setText("lbl-mode-mix-name", T("modeMixName"));

    setText("lbl-mini-cafe-name", T("miniCafeName"));
    setText("lbl-mini-match-name", T("miniMatchName"));
    setText("lbl-mini-pattern-name", T("miniPatternName"));
    setText("lbl-mini-clock-name", T("miniClockName"));

    var exits = ["btn-quiz-exit", "btn-cafe-exit", "btn-mem-exit", "btn-pat-exit", "btn-clk-exit"];
    for (var i = 0; i < exits.length; i++) setText(exits[i], T("exitBtn"));

    setText("btn-sum-home", T("backHomeBtn"));
    setText("btn-sum-replay", T("replayBtn"));

    setText("garden-tab-plant", T("gardenTabPlant"));
    setText("btn-seed-prev", T("gardenPrevSeed"));
    setText("btn-seed-next", T("gardenNextSeed"));

    var prevBtns = ["btn-galbum-prev", "btn-gear-prev", "btn-badge-prev", "btn-dessert-prev", "btn-pack-prev"];
    var nextBtns = ["btn-galbum-next", "btn-gear-next", "btn-badge-next", "btn-dessert-next", "btn-pack-next"];
    for (var p = 0; p < prevBtns.length; p++) setText(prevBtns[p], T("prevPage"));
    for (var n = 0; n < nextBtns.length; n++) setText(nextBtns[n], T("nextPage"));

    setText("more-tab-snacks", T("moreTabSnacks"));
    setText("more-tab-wardrobe", T("moreTabWardrobe"));
    setText("more-tab-stats", T("moreTabStats"));
    setText("more-tab-settings", T("moreTabSettings"));

    setText("stats-sub-summary", T("statsSubSummary"));
    setText("stats-sub-albums", T("statsSubAlbums"));
    setText("lbl-stat-total", T("statTotalCorrect"));
    setText("lbl-stat-mastered", T("statMastered"));
    setText("lbl-stat-badge", T("statBadgeCount"));

    setText("set-sub-general", T("setSubGeneral"));
    setText("set-sub-packs", T("setSubPacks"));
    setText("set-sub-names", T("setSubNames"));
    setText("btn-parent-lang", T("parentSwitchLang"));
    setText("lbl-parent-eye", T("parentEyeLabel"));
    setText("eye-opt-15", T("eyeOpt15"));
    setText("eye-opt-20", T("eyeOpt20"));
    setText("eye-opt-0", T("eyeOpt0"));
    setText("btn-parent-gift", T("parentGiftBtn"));
    setText("btn-parent-reset", T("parentResetBtn"));
    setText("lbl-reset-hint", T("resetHint"));
    setText("pm-title", T("pmTitle"));
    setText("pm-cancel", T("pmCancel"));
  }

  function toggleLang() {
    var next = window.MeowI18n.getLang() === "zh" ? "en" : "zh";
    state.lang = next;
    if (next === "en" && CAT_NAMES_ZH.indexOf(state.catName) >= 0) state.catName = "Mochi";
    else if (next === "zh" && CAT_NAMES_EN.indexOf(state.catName) >= 0) state.catName = "汤圆";
    window.MeowI18n.setLang(next);
    saveState();

    applyStaticLabels();
    setSpeechByKey("speechWelcomePy", "speechWelcomeCn");
    refreshAllVisible();
  }

  function refreshAllVisible() {
    refreshTopBar();
    if (currentTab === "home") refreshHome();
    else if (currentTab === "play") {
      if (activePlaySub === "menu") refreshPlayMenu();
      else if (activePlaySub === "quiz" && quiz.active) renderCurrentQuestion();
    } else if (currentTab === "garden") refreshGarden();
    else if (currentTab === "more") refreshMore();
  }

  // ==================== 界面渲染 ====================
  function refreshTopBar() {
    var stage = MeowArt.getStageByExp(state.exp);
    var nextStage = MeowArt.getNextStage(stage.level);

    setText("ui-cat-name", state.catName);
    setText("ui-cat-stage", "Lv." + stage.level + " " + window.MeowI18n.getStageTitle(stage.level));
    setText("ui-water-count", String(state.waterDrops || 0));
    setText("ui-fish-count", String(state.fish));
    setText("ui-hunger-text", state.hunger + "%");
    setText("ui-mood-text", state.mood + "%");

    var hb = $("ui-hunger-bar"); if (hb) hb.style.width = state.hunger + "%";
    var mb = $("ui-mood-bar"); if (mb) mb.style.width = state.mood + "%";

    var expPct = 100;
    var expTxt = T("maxLevel");
    if (nextStage) {
      var curSpan = state.exp - stage.minExp;
      var totalSpan = nextStage.minExp - stage.minExp;
      expPct = clamp(Math.round((curSpan / totalSpan) * 100), 0, 100);
      expTxt = state.exp + "/" + nextStage.minExp;
    }
    setText("ui-exp-text", expTxt);
    var eb = $("ui-exp-bar"); if (eb) eb.style.width = expPct + "%";
  }

  function refreshHome() {
    var stage = MeowArt.getStageByExp(state.exp);
    var guestId = getGuestFriendId();
    setText("ui-cat-stage-svg", MeowArt.renderCatSVG(currentCatMood, stage.level, state.wornGears, guestId, state.garden.placedFlower));
    setText("ui-speech-py", currentSpeech.py);
    setText("ui-speech-cn", currentSpeech.cn);

    setText("btn-home-garden", T("goGardenBtn", { w: state.waterDrops || 0 }));
    setText("ui-home-today", T("todayShort", { n: state.todayCorrect }) + " · " + state.streakDays + (window.MeowI18n.getLang() === "en" ? "d" : "天"));

    var wrongCount = state.wrongIds ? state.wrongIds.length : 0;
    if (wrongCount > 0) {
      setText("ui-review-banner-btn", T("reviewShortBtn", { n: wrongCount }));
      setHidden("ui-review-banner-btn", false);
    } else {
      setHidden("ui-review-banner-btn", true);
    }
  }

  function refreshPlayMenu() {
    for (var i = 1; i <= 3; i++) {
      var b = $("diff-btn-" + i);
      if (b) b.className = "btn diff-btn" + (state.difficulty === i ? " diff-active" : "");
    }
    setText("cnt-toggle-btn", state.roundSize === 10 ? T("cnt10") : T("cnt5"));

    var coreBtn = $("play-tab-core");
    var funBtn = $("play-tab-fun");
    if (coreBtn) coreBtn.className = "btn diff-btn" + (playTab === "core" ? " diff-active" : "");
    if (funBtn) funBtn.className = "btn diff-btn" + (playTab === "fun" ? " diff-active" : "");
    setHidden("play-panel-core", playTab !== "core");
    setHidden("play-panel-fun", playTab !== "fun");

    var pyCount = MeowQuestions.getPool("pinyin", state.enabledPacks).length;
    var mnCount = MeowQuestions.getPool("mandarin_en", state.enabledPacks).length;
    var wdCount = MeowQuestions.getPool("word", state.enabledPacks).length;
    var qaCount = MeowQuestions.getPool("custom_qa", state.enabledPacks).length;

    var btnPy = $("btn-mode-pinyin");
    if (btnPy) btnPy.className = "btn mode-btn" + (pyCount < 4 ? " btn-disabled" : "");
    var btnMn = $("btn-mode-mandarin");
    if (btnMn) btnMn.className = "btn mode-btn" + (mnCount < 4 ? " btn-disabled" : "");
    var btnWd = $("btn-mode-word");
    if (btnWd) btnWd.className = "btn mode-btn" + (wdCount < 4 ? " btn-disabled" : "");
    var btnQa = $("btn-mode-trivia");
    if (btnQa) btnQa.className = "btn mode-btn" + (qaCount < 1 ? " btn-disabled" : "");

    var wrongCount = state.wrongIds ? state.wrongIds.length : 0;
    if (wrongCount > 0) {
      setText("btn-mode-review", T("modeReviewName", { n: wrongCount }));
      setHidden("play-review-wrap", false);
    } else {
      setHidden("play-review-wrap", true);
    }
  }

  function setPlayTab(tab) {
    playTab = (tab === "fun") ? "fun" : "core";
    refreshPlayMenu();
  }

  // ==================== 视图 3：小花园（15 种花 + 翻页图鉴） ====================
  function setGardenSub(sub) {
    gardenSub = (sub === "album") ? "album" : "plant";
    refreshGarden();
  }

  function refreshGarden() {
    var list = window.MeowMini.FLOWERS;
    var bloomedCount = countKeys(state.garden.bloomed);

    setText("garden-tab-album", T("gardenTabAlbum", { ok: bloomedCount, total: list.length }));
    var pBtn = $("garden-tab-plant");
    var aBtn = $("garden-tab-album");
    if (pBtn) pBtn.className = "btn diff-btn" + (gardenSub === "plant" ? " diff-active" : "");
    if (aBtn) aBtn.className = "btn diff-btn" + (gardenSub === "album" ? " diff-active" : "");

    setHidden("sub-garden-plant", gardenSub !== "plant");
    setHidden("sub-garden-album", gardenSub !== "album");

    if (gardenSub === "plant") {
      renderGardenPlant();
    } else {
      renderGardenAlbum();
    }
  }

  function renderGardenPlant() {
    var list = window.MeowMini.FLOWERS;
    var idx = getFlowerIndex(state.garden.flowerId);
    var curFlower = list[idx];
    var need = curFlower.needWater || 4;
    var st = getFlowerWater(curFlower.id);

    setText("ui-garden-seed-pos", T("gardenSeedPos", { name: P(curFlower.name), cur: idx + 1, total: list.length }));
    setText("ui-garden-water", T("gardenWaterOwned", { w: state.waterDrops || 0 }));
    setText("ui-garden-rarity", T("rarity" + (curFlower.rarity || 1)));
    setText("ui-garden-pot", MeowArt.renderFlowerSVG(curFlower.id, st, need));
    setText("ui-seed-page", T("pageInfo", { cur: idx + 1, total: list.length }));

    if (st <= 0) setText("ui-garden-stage-text", T("gardenStage0", { need: need }));
    else if (st >= need) setText("ui-garden-stage-text", T("gardenStage3", { f: curFlower.rewardFish || 2, tip: P(curFlower.shortTip) }));
    else if (st / need < 0.5) setText("ui-garden-stage-text", T("gardenStage1", { cur: st, need: need }));
    else setText("ui-garden-stage-text", T("gardenStage2", { cur: st, need: need }));

    var wBtn = $("btn-garden-water");
    if (wBtn) {
      if (st >= need) {
        wBtn.className = "btn btn-full home-big-btn";
        wBtn.innerHTML = T("gardenFullBtn");
      } else if ((state.waterDrops || 0) > 0) {
        wBtn.className = "btn btn-primary btn-full home-big-btn";
        wBtn.innerHTML = T("gardenWaterBtn", { w: state.waterDrops });
      } else {
        wBtn.className = "btn btn-full home-big-btn";
        wBtn.innerHTML = T("gardenNoWaterBtn");
      }
    }

    if (st >= need) {
      setHidden("ui-garden-place-wrap", false);
      var isPlaced = state.garden.placedFlower === curFlower.id;
      var plBtn = $("btn-garden-place");
      if (plBtn) {
        plBtn.className = isPlaced ? "btn btn-primary btn-full" : "btn btn-full";
        plBtn.innerHTML = isPlaced ? T("gardenPlacedBtn") : T("gardenPlaceBtn");
      }
    } else {
      setHidden("ui-garden-place-wrap", true);
    }
  }

  function renderGardenAlbum() {
    var list = window.MeowMini.FLOWERS;
    var perPage = 6;
    var totalPages = Math.ceil(list.length / perPage);
    if (pages.gardenAlbum >= totalPages) pages.gardenAlbum = totalPages - 1;
    if (pages.gardenAlbum < 0) pages.gardenAlbum = 0;

    var start = pages.gardenAlbum * perPage;
    var slice = list.slice(start, start + perPage);
    var html = '<table class="album-grid">';
    for (var i = 0; i < slice.length; i++) {
      var f = slice[i];
      var need = f.needWater || 4;
      var curW = getFlowerWater(f.id);
      var has = !!state.garden.bloomed[f.id];
      var isPlaced = state.garden.placedFlower === f.id;
      var starTag = f.rarity === 3 ? "★★★" : (f.rarity === 2 ? "★★" : "★");
      if (i % 2 === 0) html += "<tr>";
      html += '<td class="album-btn' + (has ? '' : ' album-locked') + '" onclick="MeowApp.selectFlowerFromAlbum(\'' + f.id + '\')">';
      html += '<div class="album-icon">' + MeowArt.renderFlowerSVG(f.id, has ? need : curW, need) + '</div>';
      html += '<div class="album-name">' + P(f.name) + '</div>';
      html += '<div class="album-sub">' + (isPlaced ? T("gardenPlacedBtn") : (has ? (starTag + " " + T("gardenBloomTag")) : (starTag + " " + curW + "/" + need))) + '</div>';
      html += '</td>';
      if (i % 2 === 1) html += "</tr>";
    }
    if (slice.length % 2 === 1) html += '<td style="border:none;background:transparent;"></td></tr>';
    html += '</table>';
    setText("ui-garden-album", html);
    setText("ui-galbum-page", T("pageInfo", { cur: pages.gardenAlbum + 1, total: totalPages }));
  }

  function stepSeed(delta) {
    var list = window.MeowMini.FLOWERS;
    var idx = (getFlowerIndex(state.garden.flowerId) + delta + list.length) % list.length;
    state.garden.flowerId = list[idx].id;
    state.garden.water = getFlowerWater(state.garden.flowerId);
    saveState();
    refreshGarden();
  }

  function pickSeed(flowerId) {
    state.garden.flowerId = flowerId;
    state.garden.water = getFlowerWater(flowerId);
    saveState();
    refreshGarden();
  }

  function selectFlowerFromAlbum(flowerId) {
    state.garden.flowerId = flowerId;
    state.garden.water = getFlowerWater(flowerId);
    gardenSub = "plant";
    saveState();
    refreshGarden();
  }

  function waterGarden() {
    var fid = state.garden.flowerId || "rose";
    var fl = getFlowerObj(fid);
    var need = fl ? fl.needWater : 4;
    var cur = getFlowerWater(fid);
    if (cur >= need) {
      stepSeed(1);
      return;
    }
    if ((state.waterDrops || 0) <= 0) {
      goTab("play");
      return;
    }

    state.waterDrops -= 1;
    var nextW = cur + 1;
    state.garden.progress[fid] = nextW;
    state.garden.water = nextW;
    if (nextW >= need) {
      state.garden.bloomed[fid] = true;
      state.fish += (fl ? fl.rewardFish : 2);
      state.exp += 6;
      if (!state.garden.placedFlower) state.garden.placedFlower = fid;
    }
    saveState();
    refreshTopBar();
    refreshGarden();
  }

  function placeCurrentFlower() {
    var fid = state.garden.flowerId;
    if (!state.garden.bloomed[fid]) return;
    if (state.garden.placedFlower === fid) state.garden.placedFlower = null;
    else state.garden.placedFlower = fid;
    saveState();
    refreshGarden();
  }

  // ==================== 视图 4：更多（零食 / 衣橱 / 战绩 / 设置与重置） ====================
  function setMoreSub(sub) {
    moreSub = sub;
    refreshMore();
  }

  function setStatsSub(sub) {
    statsSub = (sub === "albums") ? "albums" : "summary";
    refreshStatsPanel();
  }

  function setSettingsSub(sub) {
    settingsSub = sub;
    refreshSettingsPanel();
  }

  function refreshMore() {
    var subs = ["snacks", "wardrobe", "stats", "settings"];
    for (var i = 0; i < subs.length; i++) {
      var s = subs[i];
      var b = $("more-tab-" + s);
      if (b) b.className = "btn diff-btn" + (moreSub === s ? " diff-active" : "");
      setHidden("sub-more-" + s, moreSub !== s);
    }
    if (moreSub === "snacks") renderSnacks();
    else if (moreSub === "wardrobe") renderWardrobe();
    else if (moreSub === "stats") refreshStatsPanel();
    else if (moreSub === "settings") refreshSettingsPanel();
  }

  function renderSnacks() {
    var html = '<table class="shop-table">';
    for (var i = 0; i < FOOD_ITEMS.length; i++) {
      var item = FOOD_ITEMS[i];
      var canBuy = state.fish >= item.cost;
      var btnClass = canBuy ? "btn btn-sm btn-primary btn-full" : "btn btn-sm btn-disabled btn-full";
      var btnText = canBuy ? T("feedCostBtn", { c: item.cost }) : T("needFishBtn", { c: item.cost });
      if (i % 2 === 0) html += "<tr>";
      html += '<td><div class="shop-item">';
      html += '<div class="shop-name">' + P(item.name) + '</div>';
      html += '<div class="shop-effect">' + T("foodEffect", { h: item.hunger, m: item.mood, e: item.exp }) + '</div>';
      html += '<button class="' + btnClass + '" onclick="MeowApp.buyFood(\'' + item.id + '\')">' + btnText + '</button>';
      html += '</div></td>';
      if (i % 2 === 1) html += "</tr>";
    }
    html += "</table>";
    setText("ui-shop-foods", html);
  }

  function renderWardrobe() {
    var slotKeys = { head: "slotHead", neck: "slotNeck", dress: "slotDress", back: "slotBack", hand: "slotHand", face: "slotHead", room: "slotRoom" };
    var perPage = 4;
    var totalPages = Math.ceil(GEAR_ITEMS.length / perPage);
    if (pages.wardrobe >= totalPages) pages.wardrobe = totalPages - 1;
    if (pages.wardrobe < 0) pages.wardrobe = 0;

    var start = pages.wardrobe * perPage;
    var slice = GEAR_ITEMS.slice(start, start + perPage);
    var html = '<table class="shop-table">';
    for (var i = 0; i < slice.length; i++) {
      var item = slice[i];
      var owned = !!state.ownedGears[item.id];
      var worn = !!state.wornGears[item.id];
      var canBuy = state.fish >= item.cost;
      var btnClass, btnText;
      if (owned) {
        btnClass = worn ? "btn btn-sm btn-primary btn-full" : "btn btn-sm btn-full";
        btnText = worn ? T("gearWornBtn") : T("gearWearBtn");
      } else {
        btnClass = canBuy ? "btn btn-sm btn-full" : "btn btn-sm btn-disabled btn-full";
        btnText = canBuy ? T("gearBuyBtn", { c: item.cost }) : T("needFishBtn", { c: item.cost });
      }
      if (i % 2 === 0) html += "<tr>";
      html += '<td><div class="shop-item' + (owned ? ' shop-item-owned' : '') + '">';
      html += '<div class="slot-tag">' + T(slotKeys[item.slot] || "slotRoom") + '</div>';
      html += '<div class="shop-name">' + P(item.name) + '</div>';
      html += '<div style="margin-top: 12px;"><button class="' + btnClass + '" onclick="MeowApp.buyOrToggleGear(\'' + item.id + '\')">' + btnText + '</button></div>';
      html += '</div></td>';
      if (i % 2 === 1) html += "</tr>";
    }
    if (slice.length % 2 === 1) html += '<td></td></tr>';
    html += "</table>";
    setText("ui-shop-gears", html);
    setText("ui-gear-page", T("pageInfo", { cur: pages.wardrobe + 1, total: totalPages }));
  }

  function refreshStatsPanel() {
    var bSum = $("stats-sub-summary");
    var bAlb = $("stats-sub-albums");
    if (bSum) bSum.className = "btn btn-sm btn-full" + (statsSub === "summary" ? " diff-active" : "");
    if (bAlb) bAlb.className = "btn btn-sm btn-full" + (statsSub === "albums" ? " diff-active" : "");
    setHidden("panel-stats-summary", statsSub !== "summary");
    setHidden("panel-stats-albums", statsSub !== "albums");

    var unlockedCount = 0;
    for (var bi = 0; bi < BADGES.length; bi++) {
      if (BADGES[bi].check(state)) unlockedCount++;
    }

    if (statsSub === "summary") {
      setText("stat-total-correct", String(state.totalCorrect));
      setText("stat-today-correct", String(state.todayCorrect));
      setText("lbl-stat-today", T("statTodayStreak", { d: state.streakDays || 1 }));
      setText("stat-mastered", String(countKeys(state.masteredPy) + countKeys(state.masteredWd)));
      setText("stat-badge-count", unlockedCount + "/" + BADGES.length);

      var perPage = 6;
      var totalPages = Math.ceil(BADGES.length / perPage);
      if (pages.badges >= totalPages) pages.badges = totalPages - 1;
      if (pages.badges < 0) pages.badges = 0;
      var slice = BADGES.slice(pages.badges * perPage, pages.badges * perPage + perPage);

      var bHtml = '<table class="badge-table">';
      for (var j = 0; j < slice.length; j++) {
        var b = slice[j];
        var ok = b.check(state);
        if (j % 2 === 0) bHtml += "<tr>";
        bHtml += '<td><div class="badge-card' + (ok ? ' badge-unlocked' : '') + '">';
        bHtml += '<span class="badge-name">' + (ok ? "★ " : "☆ ") + P(b.name) + '</span>';
        bHtml += '<span class="badge-cond">' + (ok ? T("badgeUnlocked") : P(b.cond)) + '</span>';
        bHtml += '</div></td>';
        if (j % 2 === 1) bHtml += "</tr>";
      }
      bHtml += '</table>';
      setText("ui-badges-wall", bHtml);
      setText("ui-badge-page", T("pageInfo", { cur: pages.badges + 1, total: totalPages }));
    } else {
      // 动物闺蜜（4位一排）
      var friends = window.MeowMini.FRIENDS;
      var fHtml = '<table class="album-grid"><tr>';
      for (var fi = 0; fi < friends.length; fi++) {
        var fr = friends[fi];
        var fOk = state.totalCorrect >= fr.unlockAt;
        fHtml += '<td style="width:25%;" class="' + (fOk ? '' : 'album-locked') + '">';
        fHtml += '<div class="album-icon-sm">' + MeowArt.renderFriendSVG(fr.id) + '</div>';
        fHtml += '<div class="album-sub" style="font-weight:bold;">' + P(fr.name) + '</div>';
        fHtml += '</td>';
      }
      fHtml += '</tr></table>';
      setText("ui-friends-album", fHtml);

      // 12 甜品图鉴（每页 6 款翻页）
      var dList = window.MeowMini.DESSERTS;
      var dDone = 0;
      for (var di = 0; di < dList.length; di++) {
        if ((state.desserts[dList[di].id] || 0) > 0) dDone++;
      }
      setText("lbl-desserts-title", T("dessertsTitle", { ok: dDone, total: dList.length }));

      var dPer = 6;
      var dTotalPages = Math.ceil(dList.length / dPer);
      if (pages.desserts >= dTotalPages) pages.desserts = dTotalPages - 1;
      if (pages.desserts < 0) pages.desserts = 0;
      var dSlice = dList.slice(pages.desserts * dPer, pages.desserts * dPer + dPer);

      var dHtml = '<table class="album-grid album-grid-3">';
      for (var k = 0; k < dSlice.length; k++) {
        var ds = dSlice[k];
        var cnt = state.desserts[ds.id] || 0;
        if (k % 3 === 0) dHtml += "<tr>";
        dHtml += '<td class="' + (cnt > 0 ? '' : 'album-locked') + '">';
        dHtml += '<div class="album-icon-sm">' + MeowArt.renderDessertSVG(ds.id) + '</div>';
        dHtml += '<div class="album-sub" style="font-weight:bold;">' + (window.MeowI18n.getLang() === "en" ? ds.en : ds.zh) + '</div>';
        dHtml += '</td>';
        if (k % 3 === 2) dHtml += "</tr>";
      }
      dHtml += '</table>';
      setText("ui-desserts-album", dHtml);
      setText("ui-dessert-page", T("pageInfo", { cur: pages.desserts + 1, total: dTotalPages }));
    }
  }

  function refreshSettingsPanel() {
    var subs = ["general", "packs", "names"];
    for (var i = 0; i < subs.length; i++) {
      var s = subs[i];
      var b = $("set-sub-" + s);
      if (b) b.className = "btn btn-sm btn-full" + (settingsSub === s ? " diff-active" : "");
      setHidden("panel-set-" + s, settingsSub !== s);
    }

    if (settingsSub === "general") {
      var eOpts = [15, 20, 0];
      for (var ei = 0; ei < eOpts.length; ei++) {
        var eb = $("eye-opt-" + eOpts[ei]);
        if (eb) eb.className = "btn diff-btn" + (state.eyeRestMinutes === eOpts[ei] ? " diff-active" : "");
      }
    } else if (settingsSub === "packs") {
      var packs = window.MeowPackRegistry ? window.MeowPackRegistry.listAll() : [];
      var perPage = 4;
      var totalPages = Math.max(1, Math.ceil(packs.length / perPage));
      if (pages.packs >= totalPages) pages.packs = totalPages - 1;
      if (pages.packs < 0) pages.packs = 0;
      var slice = packs.slice(pages.packs * perPage, pages.packs * perPage + perPage);

      var pHtml = "";
      for (var pi = 0; pi < slice.length; pi++) {
        var pk = slice[pi];
        var on = !!state.enabledPacks[pk.id];
        pHtml += '<div class="pack-row' + (on ? '' : ' pack-row-off') + '"><table class="pack-table"><tr>';
        pHtml += '<td><div class="pack-title">' + P(pk.title) + '</div>';
        pHtml += '<div class="pack-desc">' + T("packCountUnit", { n: pk.items.length }) + '</div></td>';
        pHtml += '<td style="text-align:right; width: 150px;">';
        pHtml += '<button class="btn btn-sm ' + (on ? 'btn-primary' : '') + '" onclick="MeowApp.togglePack(\'' + pk.id + '\')">' + (on ? T("packEnabled") : T("packDisabled")) + '</button>';
        pHtml += '</td></tr></table></div>';
      }
      setText("ui-packs-list", pHtml);
      setText("ui-pack-page", T("pageInfo", { cur: pages.packs + 1, total: totalPages }));
    } else if (settingsSub === "names") {
      var nameList = window.MeowI18n.getLang() === "en" ? CAT_NAMES_EN : CAT_NAMES_ZH;
      var nHtml = "";
      for (var ni = 0; ni < nameList.length; ni++) {
        var nm = nameList[ni];
        var cls = (nm === state.catName) ? "name-choice-btn name-choice-active" : "name-choice-btn";
        nHtml += '<button class="' + cls + '" onclick="MeowApp.setCatName(\'' + nm + '\')">' + nm + '</button>';
      }
      setText("ui-name-choices", nHtml);
    }
  }

  function turnPage(key, delta) {
    if (!pages.hasOwnProperty(key)) return;
    var total = 1;
    if (key === "gardenAlbum") total = Math.ceil(window.MeowMini.FLOWERS.length / 6);
    else if (key === "wardrobe") total = Math.ceil(GEAR_ITEMS.length / 4);
    else if (key === "badges") total = Math.ceil(BADGES.length / 6);
    else if (key === "desserts") total = Math.ceil(window.MeowMini.DESSERTS.length / 6);
    else if (key === "packs") {
      var packs = window.MeowPackRegistry ? window.MeowPackRegistry.listAll() : [];
      total = Math.max(1, Math.ceil(packs.length / 4));
    }
    pages[key] = (pages[key] + delta + total) % total;
    if (key === "gardenAlbum") refreshGarden();
    else refreshMore();
  }

  // ==================== 导航控制 ====================
  function showPlaySub(subName) {
    activePlaySub = subName;
    var all = ["menu", "quiz", "summary", "cafe", "memory", "pattern", "clock"];
    for (var i = 0; i < all.length; i++) {
      setHidden("sub-play-" + all[i], all[i] !== subName);
    }
    updateFocusChrome();
  }

  function goTab(tabName) {
    // 兼容旧版 Tab 名映射
    if (tabName === "shop") { tabName = "more"; moreSub = "wardrobe"; }
    else if (tabName === "stats") { tabName = "more"; moreSub = "stats"; }

    currentTab = tabName;
    var tabs = ["home", "play", "garden", "more"];
    for (var i = 0; i < tabs.length; i++) {
      var t = tabs[i];
      setHidden("view-" + t, t !== tabName);
      var nb = $("nav-" + t);
      if (nb) nb.className = "nav-btn" + (t === tabName ? " nav-btn-active" : "");
    }

    if (tabName === "home") {
      if (activePlaySub !== "menu") { quiz.active = false; activePlaySub = "menu"; }
      refreshHome();
    } else if (tabName === "play") {
      if (!isInActiveGame()) {
        showPlaySub("menu");
        refreshPlayMenu();
      }
    } else if (tabName === "garden") {
      refreshGarden();
    } else if (tabName === "more") {
      refreshMore();
    }

    updateFocusChrome();
    window.scrollTo(0, 0);
  }

  function exitPlaySub() {
    quiz.active = false;
    showPlaySub("menu");
    refreshPlayMenu();
    checkEyeRestReminder();
    window.scrollTo(0, 0);
  }

  function togglePack(packId) {
    state.enabledPacks[packId] = !state.enabledPacks[packId];
    saveState();
    refreshSettingsPanel();
  }

  // ==================== 小猫互动、过家家与商店 ====================
  function petCat() {
    var talks = window.MeowI18n.getPetTalks();
    var pickTalk = talks[Math.floor(Math.random() * talks.length)];
    currentCatMood = "pet";
    currentSpeech = pickTalk;
    state.mood = clamp(state.mood + 2, 0, 100);
    saveState();
    refreshTopBar();
    refreshHome();
  }

  function careCat(action) {
    state.careCount = (state.careCount || 0) + 1;
    if (action === "bath") {
      currentCatMood = "bath";
      state.mood = clamp(state.mood + 8, 0, 100);
      setSpeechByKey("speechBathPy", "speechBathCn");
    } else if (action === "brush") {
      currentCatMood = "brush";
      state.mood = clamp(state.mood + 10, 0, 100);
      setSpeechByKey("speechBrushPy", "speechBrushCn");
    } else if (action === "tuck") {
      currentCatMood = "tuck";
      state.mood = clamp(state.mood + 6, 0, 100);
      sessionStartMs = new Date().getTime();
      setSpeechByKey("speechTuckPy", "speechTuckCn");
    }
    saveState();
    refreshTopBar();
    refreshHome();
  }

  function quickFeed() { buyFood("fish", true); }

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
    if (stayHome || currentTab === "more") goTab("home");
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
      if (state.wornGears[gearId]) state.wornGears[gearId] = false;
      else applySlotWear(item);
      saveState();
      renderWardrobe();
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
  function toggleRoundSize() { state.roundSize = (state.roundSize === 10) ? 5 : 10; saveState(); refreshPlayMenu(); }
  function setRoundSize(size) { state.roundSize = (size === 10) ? 10 : 5; saveState(); refreshPlayMenu(); }
  function setCatName(name) { state.catName = name; saveState(); refreshTopBar(); refreshSettingsPanel(); }
  function setEyeRest(mins) { state.eyeRestMinutes = mins; sessionStartMs = new Date().getTime(); saveState(); refreshSettingsPanel(); }

  // ==================== 1. 标准学科答题闯关 ====================
  function startQuiz(mode) {
    if (mode === "review" && (!state.wrongIds || state.wrongIds.length === 0)) return;
    if (mode === "pinyin" && MeowQuestions.getPool("pinyin", state.enabledPacks).length < 4) return;
    if (mode === "mandarin" && MeowQuestions.getPool("mandarin_en", state.enabledPacks).length < 4) return;
    if (mode === "word" && MeowQuestions.getPool("word", state.enabledPacks).length < 4) return;
    if (mode === "trivia" && MeowQuestions.getPool("custom_qa", state.enabledPacks).length < 1) return;

    var count = state.roundSize === 10 ? 10 : 5;
    if (mode === "review") count = Math.min(count, state.wrongIds.length);

    var masteryMap = {};
    var mk;
    for (mk in state.masteredPy) { if (state.masteredPy.hasOwnProperty(mk)) masteryMap[mk] = 1; }
    for (mk in state.masteredWd) { if (state.masteredWd.hasOwnProperty(mk)) masteryMap[mk] = 1; }

    var qs = MeowQuestions.generateRound(mode, state.difficulty, state.wrongIds, count, masteryMap, [], state.enabledPacks);
    if (!qs || qs.length === 0) return;

    quiz.active = true;
    quiz.mode = mode;
    quiz.questions = qs;
    quiz.index = 0;
    quiz.correctCount = 0;
    quiz.earnedFish = 0;
    quiz.earnedExp = 0;
    quiz.earnedWater = 0;
    quiz.streak = 0;
    quiz.answered = false;
    quiz.oldLevel = MeowArt.getStageByExp(state.exp).level;
    lastReplayTarget = { type: "quiz", mode: mode };

    activePlaySub = "quiz";
    goTab("play");
    showPlaySub("quiz");
    renderCurrentQuestion();
  }

  function replayQuiz() {
    if (lastReplayTarget.type === "cafe") startCafe(false);
    else if (lastReplayTarget.type === "pattern") startPattern(false);
    else if (lastReplayTarget.type === "clock") startClock(false);
    else startQuiz(lastReplayTarget.mode || quiz.mode);
  }

  function renderCurrentQuestion() {
    var q = quiz.questions[quiz.index];
    quiz.answered = false;

    if (quiz.questions.length <= 5) {
      var paws = "";
      for (var p = 0; p < quiz.questions.length; p++) {
        if (p < quiz.index) paws += "★ ";
        else if (p === quiz.index) paws += "● ";
        else paws += "○ ";
      }
      setText("ui-quiz-paws", paws + "(" + (quiz.index + 1) + "/" + quiz.questions.length + ")");
    } else {
      setText("ui-quiz-paws", T("progressLong", { cur: quiz.index + 1, total: quiz.questions.length, ok: quiz.correctCount }));
    }

    setText("ui-quiz-fish", String(state.fish));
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
    } else {
      setHidden("ui-quiz-hint-sub", true);
    }

    var optClass = "opt-btn";
    if (q.optStyle === "cn") optClass += " opt-btn-cn";
    else if (q.optStyle === "word") optClass += " opt-btn-word";

    for (var i = 0; i < 4; i++) {
      var btn = $("opt-" + i);
      btn.innerHTML = q.options[i];
      btn.className = optClass;
      btn.disabled = false;
    }

    setHidden("ui-feedback", true);
    setText("ui-quiz-wait-tip", T("quizWaitTip"));
    setHidden("ui-quiz-wait-tip", false);
    setHidden("ui-next-btn", true);
    window.scrollTo(0, 0);
  }

  function answerOption(idx) {
    if (!quiz.active || quiz.answered) return;
    quiz.answered = true;

    var q = quiz.questions[quiz.index];
    var chosen = q.options[idx];
    var isRight = (chosen === q.answer);
    var stage = MeowArt.getStageByExp(state.exp);

    for (var i = 0; i < 4; i++) {
      var btn = $("opt-" + i);
      btn.disabled = true;
      if (q.options[i] === q.answer) btn.className += " opt-correct";
      else if (i === idx && !isRight) btn.className += " opt-wrong";
    }

    // v6.0 收紧单题鱼干：1~2星 +1 鱼，3星高难 +2 鱼（不再连对白送）
    var gainFish = (state.difficulty === 3) ? 2 : 1;
    if (isRight) {
      quiz.correctCount++;
      quiz.streak++;
      if (quiz.streak > (state.maxStreak || 0)) state.maxStreak = quiz.streak;

      var gainExp = 3 + state.difficulty;

      state.fish += gainFish;
      state.exp += gainExp;
      state.totalCorrect++;
      state.todayCorrect++;
      state.lastStudyDate = getDateStr(0);
      state.mood = clamp(state.mood + 2, 0, 100);
      quiz.earnedFish += gainFish;
      quiz.earnedExp += gainExp;

      if (q.domain === "pinyin" || q.domain === "mandarin") state.masteredPy[q.itemId] = true;
      else if (q.domain === "word") state.masteredWd[q.itemId] = true;
      else if (q.domain === "math") state.mathCorrect = (state.mathCorrect || 0) + 1;

      var wi = state.wrongIds.indexOf(q.itemId);
      if (wi >= 0) state.wrongIds.splice(wi, 1);

      setText("ui-feedback-cat", MeowArt.renderCatSVG("cheer", stage.level, state.wornGears));
      setText("ui-feedback-title", T("ansRightTitle", { fish: gainFish, bonus: "" }));
      setText("ui-feedback-detail", q.explain);
    } else {
      quiz.streak = 0;
      state.exp += 1;
      quiz.earnedExp += 1;

      var savedToReview = false;
      if (q.domain !== "math" && state.wrongIds.indexOf(q.itemId) < 0) {
        state.wrongIds.push(q.itemId);
        if (state.wrongIds.length > 40) state.wrongIds.shift();
        savedToReview = true;
      }

      setText("ui-feedback-cat", MeowArt.renderCatSVG("encourage", stage.level, state.wornGears));
      setText("ui-feedback-title", T("ansWrongTitle", { ans: q.answer }) + (savedToReview ? T("ansWrongReview") : ""));
      setText("ui-feedback-detail", q.explain);
    }

    setText("ui-quiz-fish", String(state.fish));
    setText("ui-quiz-streak", quiz.streak >= 2 ? T("streakText", { n: quiz.streak }) : "");
    setText("ui-next-btn", (quiz.index + 1 >= quiz.questions.length) ? T("finishBtn") : T("nextBtn"));
    setHidden("ui-feedback", false);
    setHidden("ui-quiz-wait-tip", true);
    setHidden("ui-next-btn", false);
    saveState();
    refreshTopBar();
  }

  // 统一整轮结算（学科答题 + 5题趣味闯关共用严格水滴门槛！）
  function showRoundSummary(correctCount, totalCount, earnedFish, earnedExp, oldLevel) {
    var needRight = totalCount >= 10 ? 8 : Math.min(4, totalCount);
    var isPerfect = (correctCount === totalCount && totalCount > 0);
    var perfectBonus = 0;
    if (isPerfect) {
      perfectBonus = totalCount >= 10 ? 3 : 1;
      state.fish += perfectBonus;
      earnedFish += perfectBonus;
    }

    // 必须答对 >= needRight 才给珍贵水滴！答错太多不给水滴
    var gainWater = 0;
    if (correctCount >= needRight) {
      if (totalCount >= 10) gainWater = (isPerfect && state.difficulty === 3) ? 3 : 2;
      else gainWater = (isPerfect && state.difficulty === 3) ? 2 : 1;
      state.waterDrops = (state.waterDrops || 0) + gainWater;
    }

    var newStage = MeowArt.getStageByExp(state.exp);
    var leveledUp = newStage.level > oldLevel;
    saveState();
    refreshTopBar();

    showPlaySub("summary");
    setText("ui-summary-cat", MeowArt.renderCatSVG("cheer", newStage.level, state.wornGears, null, state.garden.placedFlower));

    var starCount = totalCount > 0 ? Math.round((correctCount / totalCount) * 5) : 0;
    var stars = "";
    for (var i = 0; i < 5; i++) stars += (i < starCount) ? "★" : "☆";
    setText("ui-summary-stars", stars);

    if (isPerfect) setText("ui-summary-title", T("sumPerfect"));
    else if (correctCount >= needRight) setText("ui-summary-title", T("sumGood", { ok: correctCount, total: totalCount }));
    else setText("ui-summary-title", T("sumKeep", { ok: correctCount, total: totalCount }));

    var bonusTxt = perfectBonus > 0 ? T("sumBonus", { b: perfectBonus }) : "";
    setText("ui-summary-reward", T("sumReward", { fish: earnedFish, bonus: bonusTxt, exp: earnedExp, w: gainWater }));

    if (leveledUp) {
      var lvTitle = window.MeowI18n.getStageTitle(newStage.level);
      setText("ui-summary-note", T("sumNoteLevelUp", { lv: newStage.level, title: lvTitle }));
      currentCatMood = "cheer";
      setSpeechByKey("speechLevelUpPy", "speechLevelUpCn", { lv: newStage.level, title: lvTitle });
    } else if (gainWater === 0) {
      setText("ui-summary-note", T("sumNoteNoWater", { need: needRight }));
      currentCatMood = "encourage";
      setSpeechByKey("speechWelcomePy", "speechWelcomeCn");
    } else {
      setText("ui-summary-note", T("sumNoteNormal"));
      currentCatMood = "happy";
      setSpeechByKey("speechAfterQuizPy", "speechAfterQuizCn");
    }
    window.scrollTo(0, 0);
    checkEyeRestReminder();
  }

  function finishQuiz() {
    quiz.active = false;
    showRoundSummary(quiz.correctCount, quiz.questions.length, quiz.earnedFish, quiz.earnedExp, quiz.oldLevel);
  }

  function initMiniRound(kind) {
    miniRound.kind = kind;
    miniRound.index = 0;
    miniRound.total = 5;
    miniRound.correct = 0;
    miniRound.earnedFish = 0;
    miniRound.earnedExp = 0;
    miniRound.oldLevel = MeowArt.getStageByExp(state.exp).level;
    lastReplayTarget = { type: kind, mode: kind };
  }

  // ==================== 2. 猫咪甜品屋（5题一轮闯关） ====================
  function startCafe(keepRound) {
    if (!keepRound) initMiniRound("cafe");
    cafe.order = window.MeowMini.generateCafeOrder(state.difficulty);
    cafe.answered = false;
    activePlaySub = "cafe";
    goTab("play");
    showPlaySub("cafe");

    setText("ui-cafe-title", T("cafeTitle"));
    setText("ui-cafe-paws", "(" + (miniRound.index + 1) + "/" + miniRound.total + ")");
    setText("ui-cafe-tag", cafe.order.kind === "pay" ? T("cafePayTag") : T("cafeOrderTag"));
    setText("ui-cafe-guest-svg", MeowArt.renderFriendSVG(cafe.order.guestId));
    setText("ui-cafe-guide", cafe.order.guide);
    setText("ui-cafe-order", cafe.order.orderDisplay);

    var cls = "opt-btn" + (cafe.order.optStyle === "cn" ? " opt-btn-cn" : (cafe.order.optStyle === "word" ? " opt-btn-word" : ""));
    for (var i = 0; i < 4; i++) {
      var btn = $("cafe-opt-" + i);
      btn.innerHTML = cafe.order.options[i];
      btn.className = cls;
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
      var gainFish = (state.difficulty === 3) ? 2 : 1;
      var gainExp = 3 + state.difficulty;
      state.fish += gainFish;
      state.exp += gainExp;
      state.totalCorrect++;
      state.todayCorrect++;
      state.minigameCorrect = (state.minigameCorrect || 0) + 1;
      state.desserts[ds.id] = (state.desserts[ds.id] || 0) + 1;
      miniRound.correct++;
      miniRound.earnedFish += gainFish;
      miniRound.earnedExp += gainExp;
      setText("ui-cafe-fb-title", T("cafeRightOrder", { dessert: dsName, fish: gainFish }));
    } else {
      state.exp += 1;
      miniRound.earnedExp += 1;
      setText("ui-cafe-fb-title", T("cafeWrongOrder", { ans: cafe.order.answer }));
    }
    setText("ui-cafe-fb-detail", cafe.order.explain);

    saveState();
    refreshTopBar();
    setHidden("ui-cafe-feedback", false);
    setHidden("ui-quiz-wait-tip", true);
    setText("ui-next-btn", (miniRound.index + 1 >= miniRound.total) ? T("finishBtn") : T("cafeMakeBtn"));
    setHidden("ui-next-btn", false);
  }

  // ==================== 3. 翻翻乐配对（8/10/12张牌 · 通关 +1 水滴） ====================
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
    var cols = d.cards.length >= 12 ? 3 : 2;
    var tblCls = cols === 3 ? "mem-table mem-table-3" : "mem-table";
    var cardSize = d.cards.length >= 10 ? " mem-card-sm" : "";
    var html = '<table class="' + tblCls + '">';
    for (var i = 0; i < d.cards.length; i++) {
      var c = d.cards[i];
      if (i % cols === 0) html += "<tr>";
      var cls = "mem-card" + cardSize;
      var label = "★";
      if (c.matched) { cls += " mem-card-open mem-card-matched"; label = c.text; }
      else if (c.flipped) { cls += " mem-card-open"; label = c.text; }
      html += '<td><button class="' + cls + '" onclick="MeowApp.flipMemory(' + i + ')">' + label + '</button></td>';
      if (i % cols === cols - 1) html += "</tr>";
    }
    html += "</table>";
    setText("ui-mem-grid", html);
  }

  function flipMemory(idx) {
    if (memory.done) return;
    var cards = memory.deck.cards;
    var card = cards[idx];
    if (!card || card.matched || card.flipped) return;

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
          var fishWin = state.difficulty === 3 ? 3 : 2;
          state.fish += fishWin;
          state.exp += 6 + state.difficulty;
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

  // ==================== 4. 穿珠子找规律（5题一轮闯关） ====================
  function startPattern(keepRound) {
    if (!keepRound) initMiniRound("pattern");
    pattern.q = window.MeowMini.generatePatternQuestion(state.difficulty);
    pattern.answered = false;
    activePlaySub = "pattern";
    goTab("play");
    showPlaySub("pattern");

    setText("ui-pat-title", T("patternTitle"));
    setText("ui-pat-paws", "(" + (miniRound.index + 1) + "/" + miniRound.total + ")");
    setText("ui-pat-guide", T("patternGuide"));

    var sHtml = "";
    for (var i = 0; i < pattern.q.seq.length; i++) {
      var v = pattern.q.seq[i];
      var isMiss = (v === "?");
      sHtml += '<span class="bead-slot' + (isMiss ? ' bead-slot-miss' : '') + '">';
      if (isMiss) sHtml += "?";
      else if (pattern.q.kind === "shape") sHtml += MeowArt.renderBeadItemSVG(v);
      else sHtml += String(v);
      sHtml += '</span>';
    }
    setText("ui-pat-strip", sHtml);

    for (var k = 0; k < 4; k++) {
      var btn = $("pat-opt-" + k);
      var ov = pattern.q.options[k];
      btn.innerHTML = pattern.q.kind === "shape" ? MeowArt.renderBeadItemSVG(ov) : String(ov);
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
      var gainFish = (state.difficulty === 3) ? 2 : 1;
      var gainExp = 3 + state.difficulty;
      state.fish += gainFish;
      state.exp += gainExp;
      state.totalCorrect++;
      state.todayCorrect++;
      state.minigameCorrect = (state.minigameCorrect || 0) + 1;
      miniRound.correct++;
      miniRound.earnedFish += gainFish;
      miniRound.earnedExp += gainExp;
      setText("ui-pat-fb-title", T("patternRight", { fish: gainFish }));
    } else {
      state.exp += 1;
      miniRound.earnedExp += 1;
      setText("ui-pat-fb-title", T("patternWrong", { ans: pattern.q.answerLabel }));
    }
    setText("ui-pat-fb-detail", pattern.q.explain);

    saveState();
    refreshTopBar();
    setHidden("ui-pat-feedback", false);
    setHidden("ui-quiz-wait-tip", true);
    setText("ui-next-btn", (miniRound.index + 1 >= miniRound.total) ? T("finishBtn") : T("nextBtn"));
    setHidden("ui-next-btn", false);
  }

  // ==================== 5. 滴答小闹钟（5题一轮 · 60格刻度进阶） ====================
  function startClock(keepRound) {
    if (!keepRound) initMiniRound("clock");
    clock.q = window.MeowMini.generateClockQuestion(state.difficulty);
    clock.answered = false;
    activePlaySub = "clock";
    goTab("play");
    showPlaySub("clock");

    setText("ui-clk-title", T("clockTitle"));
    setText("ui-clk-paws", "(" + (miniRound.index + 1) + "/" + miniRound.total + ")");
    setText("ui-clk-guide", clock.q.guide || T("clockGuide"));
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
      var gainFish = (state.difficulty === 3) ? 2 : 1;
      var gainExp = 3 + state.difficulty;
      state.fish += gainFish;
      state.exp += gainExp;
      state.totalCorrect++;
      state.todayCorrect++;
      state.minigameCorrect = (state.minigameCorrect || 0) + 1;
      miniRound.correct++;
      miniRound.earnedFish += gainFish;
      miniRound.earnedExp += gainExp;
      setText("ui-clk-fb-title", T("clockRight", { fish: gainFish }));
    } else {
      state.exp += 1;
      miniRound.earnedExp += 1;
      setText("ui-clk-fb-title", T("clockWrong", { ans: clock.q.answer }));
    }
    setText("ui-clk-fb-detail", clock.q.explain);

    saveState();
    refreshTopBar();
    setHidden("ui-clk-feedback", false);
    setHidden("ui-quiz-wait-tip", true);
    setText("ui-next-btn", (miniRound.index + 1 >= miniRound.total) ? T("finishBtn") : T("nextBtn"));
    setHidden("ui-next-btn", false);
  }

  // ==================== 统一底部固定大按钮（零下滑！） ====================
  function handleBottomNext() {
    if (activePlaySub === "quiz") {
      if (!quiz.active || !quiz.answered) return;
      quiz.index++;
      if (quiz.index >= quiz.questions.length) finishQuiz();
      else renderCurrentQuestion();
    } else if (activePlaySub === "cafe") {
      if (!cafe.answered) return;
      miniRound.index++;
      if (miniRound.index >= miniRound.total) showRoundSummary(miniRound.correct, miniRound.total, miniRound.earnedFish, miniRound.earnedExp, miniRound.oldLevel);
      else startCafe(true);
    } else if (activePlaySub === "memory") {
      if (!memory.done) return;
      if (!checkEyeRestReminder()) startMemory();
    } else if (activePlaySub === "pattern") {
      if (!pattern.answered) return;
      miniRound.index++;
      if (miniRound.index >= miniRound.total) showRoundSummary(miniRound.correct, miniRound.total, miniRound.earnedFish, miniRound.earnedExp, miniRound.oldLevel);
      else startPattern(true);
    } else if (activePlaySub === "clock") {
      if (!clock.answered) return;
      miniRound.index++;
      if (miniRound.index >= miniRound.total) showRoundSummary(miniRound.correct, miniRound.total, miniRound.earnedFish, miniRound.earnedExp, miniRound.oldLevel);
      else startClock(true);
    }
  }

  // ==================== 家长防误触乘法锁 & 数据彻底重置 ====================
  function resetAllData() {
    var keepLang = state ? state.lang : "zh";
    try { window.localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    state = createDefaultState();
    state.lang = keepLang;
    state.catName = keepLang === "en" ? "Mochi" : "汤圆";
    pages.gardenAlbum = 0;
    pages.wardrobe = 0;
    pages.badges = 0;
    pages.desserts = 0;
    pages.packs = 0;
    sessionStartMs = new Date().getTime();
    saveState();

    currentCatMood = "happy";
    setSpeechByKey("speechResetPy", "speechResetCn");
    refreshTopBar();
    goTab("home");
  }

  function openParentLock(action) {
    parentLock.action = action;
    var a = 6 + Math.floor(Math.random() * 4);
    var b = 6 + Math.floor(Math.random() * 4);
    var ans = a * b;
    parentLock.answer = ans;

    var opts = [ans];
    var deltas = [-6, -4, -2, 2, 4, 6, 8];
    while (opts.length < 4) {
      var cand = ans + deltas[Math.floor(Math.random() * deltas.length)];
      if (cand > 10 && opts.indexOf(cand) < 0) opts.push(cand);
    }
    opts.sort(function () { return Math.random() - 0.5; });
    parentLock.options = opts;

    var descKey = action === "reset" ? "pmDescReset" : (action === "snooze_eye" ? "pmDescEye" : "pmDescGift");
    setText("pm-desc", T(descKey));
    setText("pm-question", a + " × " + b + " = ?");
    for (var i = 0; i < 4; i++) {
      var btn = $("pm-opt-" + i);
      btn.innerHTML = String(opts[i]);
      btn.className = "opt-btn";
    }
    setHidden("parent-modal", false);
  }

  function closeParentLock() { setHidden("parent-modal", true); }

  function checkParentAnswer(idx) {
    if (parentLock.options[idx] !== parentLock.answer) { closeParentLock(); return; }
    if (parentLock.action === "gift") {
      state.fish += 10;
      saveState();
      refreshTopBar();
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
      closeParentLock();
      resetAllData();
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
    setPlayTab: setPlayTab,
    setGardenSub: setGardenSub,
    setMoreSub: setMoreSub,
    setStatsSub: setStatsSub,
    setSettingsSub: setSettingsSub,
    turnPage: turnPage,
    stepSeed: stepSeed,
    pickSeed: pickSeed,
    selectFlowerFromAlbum: selectFlowerFromAlbum,
    waterGarden: waterGarden,
    placeCurrentFlower: placeCurrentFlower,
    buyFood: buyFood,
    buyOrToggleGear: buyOrToggleGear,
    setDifficulty: setDifficulty,
    toggleRoundSize: toggleRoundSize,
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
    confirmEyeRest: confirmEyeRest,
    openParentLock: openParentLock,
    closeParentLock: closeParentLock,
    checkParentAnswer: checkParentAnswer,
    _debugForceEyeTimerExpired: function () { sessionStartMs = 0; return checkEyeRestReminder(); },
    _debugResetDirect: resetAllData
  };
})();
