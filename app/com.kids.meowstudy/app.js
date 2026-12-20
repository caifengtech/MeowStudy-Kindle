/* =========================================================
 * MeowStudy (小猫学堂) v3.0 - 中英双语开源主逻辑引擎
 * 严格 ES5：支持双语瞬切、可插拔题库包管理、12 级养成、口算鱼塘、多设备自适应
 * 100% 无损兼容 v1.0 / v2.0 已有存档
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

  var GEAR_ITEMS = [
    { id: "bow",       icon: { zh: "[蝴蝶结]", en: "[Bow]" },      name: { zh: "可爱蝴蝶结", en: "Cute Ribbon Bow" },      cost: 10,  desc: { zh: "戴在耳朵旁边，萌萌哒", en: "A sweet bow by the ear" } },
    { id: "bowtie",    icon: { zh: "[领结]", en: "[Tie]" },        name: { zh: "小小绅士领结", en: "Gentleman Bowtie" },   cost: 14,  desc: { zh: "彬彬有礼的小绅士猫", en: "Dapper little kitty tie" } },
    { id: "scarf",     icon: { zh: "[围巾]", en: "[Scarf]" },      name: { zh: "暖暖格子围巾", en: "Cozy Plaid Scarf" },   cost: 18,  desc: { zh: "冬天戴上暖呼呼", en: "Warm and cozy winter scarf" } },
    { id: "yarn",      icon: { zh: "[毛线球]", en: "[Yarn]" },     name: { zh: "滚滚毛线球", en: "Rolling Yarn Ball" },    cost: 22,  desc: { zh: "放在猫窝边随时玩耍", en: "Fun yarn toy in the room" } },
    { id: "pillow",    icon: { zh: "[抱枕]", en: "[Pillow]" },     name: { zh: "大号小鱼抱枕", en: "Plush Fish Pillow" },  cost: 28,  desc: { zh: "抱着小鱼睡得香", en: "Cuddly fish pillow for naps" } },
    { id: "glasses",   icon: { zh: "[眼镜]", en: "[Glasses]" },    name: { zh: "小小博士镜", en: "Scholar Glasses" },      cost: 34,  desc: { zh: "看起来像个大科学家", en: "Look like a tiny scientist" } },
    { id: "bag",       icon: { zh: "[书包]", en: "[Bag]" },        name: { zh: "小学生小书包", en: "School Backpack" },    cost: 42,  desc: { zh: "背上书包天天向上", en: "Ready for school every day" } },
    { id: "box",       icon: { zh: "[纸箱屋]", en: "[Box]" },      name: { zh: "秘密纸箱城堡", en: "Cardboard Castle" },   cost: 50,  desc: { zh: "小猫最爱的专属纸箱窝", en: "Every cat's favorite hideout" } },
    { id: "magnifier", icon: { zh: "[放大镜]", en: "[Lens]" },     name: { zh: "侦探放大镜", en: "Detective Glass" },      cost: 58,  desc: { zh: "拼音错字一眼全发现", en: "Spot tricky tones & letters" } },
    { id: "moonhang",  icon: { zh: "[挂饰]", en: "[Moon]" },       name: { zh: "月亮星星挂饰", en: "Moon & Star Mobile" }, cost: 68,  desc: { zh: "把猫窝打扮成小星空", en: "Starry sky room decoration" } },
    { id: "tower",     icon: { zh: "[猫爬架]", en: "[Tree]" },     name: { zh: "豪华猫爬架", en: "Deluxe Cat Tree" },      cost: 80,  desc: { zh: "站得高看得远的猫爬架", en: "Tall climbing cat tower" } },
    { id: "wizard",    icon: { zh: "[魔法帽]", en: "[Wizard]" },   name: { zh: "魔法星星帽", en: "Starry Wizard Hat" },    cost: 92,  desc: { zh: "戴上就是学堂小魔法师", en: "Become a word wizard" } },
    { id: "crown",     icon: { zh: "[皇冠]", en: "[Crown]" },      name: { zh: "闪闪小皇冠", en: "Royal Kitty Crown" },    cost: 105, desc: { zh: "学堂超级冠军小皇冠", en: "Crown for true champions" } },
    { id: "trophy",    icon: { zh: "[奖杯]", en: "[Trophy]" },     name: { zh: "学霸大金杯", en: "Champion Trophy" },      cost: 120, desc: { zh: "摆在猫窝里的荣耀奖杯", en: "Honor trophy in your room" } }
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
    { id: "b_fashion", name: { zh: "装扮达人", en: "Fashion Cat" },   cond: { zh: "收集6件装扮", en: "6 outfits" },      check: function (s) { return countKeys(s.ownedGears) >= 6; } }
  ];

  var state = null;
  var currentTab = "home";
  var currentCatMood = "happy";
  var currentSpeech = { py: "", cn: "" };
  var petTalkIndex = 0;

  var quiz = {
    active: false,
    mode: "mix",
    questions: [],
    index: 0,
    answered: false,
    correctCount: 0,
    streak: 0,
    earnedFish: 0,
    earnedExp: 0,
    oldLevel: 1
  };

  var parentLock = { action: null, answer: 0, options: [] };

  function T(key, params) {
    return window.MeowI18n.t(key, params);
  }

  function P(obj) {
    return window.MeowI18n.pick(obj);
  }

  function $(id) {
    return document.getElementById(id);
  }

  function setText(id, html) {
    var el = $(id);
    if (el) el.innerHTML = html;
  }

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
    for (var k in obj) {
      if (obj.hasOwnProperty(k)) n++;
    }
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

  // 自动适配多型号 Kindle (600x800 / 758x1024 / 1072x1448+) 与 PC/手机浏览器
  function applyResponsiveScale() {
    var isKindle = (typeof window.kindle !== "undefined") ||
      (window.top && typeof window.top.kindle !== "undefined") ||
      (typeof navigator !== "undefined" && /Kindle|Silk/i.test(navigator.userAgent || ""));
    var w = window.innerWidth || (document.documentElement ? document.documentElement.clientWidth : 1072);
    // Kindle 300 PPI (Voyage / PW3-5 / Oasis): 宽度 >= 960 且 dpr=1 -> 保持大字 screen-lg
    // PC 浏览器 / 手机 / 老款 600-800 Kindle -> 使用紧凑居中 screen-md
    var useCompact = (!isKindle) || (w < 920);
    if (document.body) {
      document.body.className = useCompact ? "screen-md" : "screen-lg";
    }
  }

  function createDefaultState() {
    var defaultLang = "zh";
    try {
      var navLang = (navigator && (navigator.language || navigator.userLanguage)) || "";
      if (navLang && navLang.toLowerCase().indexOf("zh") !== 0) {
        defaultLang = "en";
      }
    } catch (e) {}

    return {
      lang: defaultLang,
      catName: defaultLang === "en" ? "Mochi" : "汤圆",
      fish: 5,
      hunger: 75,
      mood: 85,
      exp: 0,
      difficulty: 2,
      roundSize: 5,
      enabledPacks: {},
      ownedGears: {},
      wornGears: {},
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
    try {
      raw = window.localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      raw = null;
    }
    var base = createDefaultState();
    if (raw) {
      try {
        var parsed = JSON.parse(raw);
        for (var k in parsed) {
          if (parsed.hasOwnProperty(k)) base[k] = parsed[k];
        }
        // 老存档默认保持中文，避免升级后界面语言突变
        if (!parsed.lang) base.lang = "zh";
      } catch (err) {}
    }

    if (!base.roundSize || (base.roundSize !== 5 && base.roundSize !== 10)) base.roundSize = 5;
    if (!base.enabledPacks) base.enabledPacks = {};
    if (!base.masteryMap) base.masteryMap = {};
    if (!base.recentIds) base.recentIds = [];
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
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function getDefaultMood() {
    if (state.hunger <= 30) return "hungry";
    if (state.mood <= 40) return "sleepy";
    return "happy";
  }

  function setSpeechByKey(pyKey, cnKey, params) {
    currentSpeech = {
      py: T(pyKey, params),
      cn: T(cnKey, params)
    };
  }

  // 根据当前语言更新全部静态文案
  function applyStaticLabels() {
    document.title = T("appTitle");
    setText("ui-lang-btn", T("langToggle"));
    setText("lbl-hunger", T("hunger"));
    setText("lbl-mood", T("mood"));
    setText("lbl-growth", T("growth"));
    setText("ui-stage-hint", T("stageHint"));
    setText("lbl-quick-feed", T("quickFeedBtn"));
    setText("lbl-quick-feed-sub", T("quickFeedSub"));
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

    setText("lbl-mode-pinyin-name", T("modePinyinName"));
    setText("lbl-mode-mandarin-name", T("modeMandarinName"));
    setText("lbl-mode-word-name", T("modeWordName"));
    setText("lbl-mode-math-name", T("modeMathName"));
    setText("lbl-mode-math-desc", T("modeMathDesc"));
    setText("lbl-mode-mix-name", T("modeMixName"));
    setText("lbl-mode-mix-desc", T("modeMixDesc"));
    setText("lbl-mode-review-name", T("modeReviewName"));

    setText("btn-quiz-exit", T("exitBtn"));
    setText("ui-quiz-wait-tip", T("quizWaitTip"));
    setText("btn-sum-home", T("backHomeBtn"));
    setText("btn-sum-replay", T("replayBtn"));

    setText("lbl-shop-food-title", T("shopFoodTitle"));
    setText("lbl-shop-gear-title", T("shopGearTitle"));

    setText("lbl-stats-title", T("statsTitle"));
    setText("lbl-stat-total", T("statTotalCorrect"));
    setText("lbl-stat-py", T("statPyMaster"));
    setText("lbl-stat-wd", T("statWdMaster"));
    setText("lbl-stat-math", T("statMathCorrect"));
    setText("lbl-stat-badge", T("statBadgeCount"));
    setText("lbl-packs-title", T("packsTitle"));
    setText("lbl-packs-hint", T("packsHint"));
    setText("lbl-badges-title", T("badgesTitle"));
    setText("lbl-rename-title", T("renameTitle"));
    setText("lbl-parent-title", T("parentTitle"));
    setText("lbl-parent-hint", T("parentHint"));
    setText("btn-parent-lang", T("parentSwitchLang"));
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
    setText("ui-cat-stage-svg", MeowArt.renderCatSVG(currentCatMood, stage.level, state.wornGears));

    var goalMsg = T("dailyGoalLine", {
      today: state.todayCorrect,
      total: state.totalCorrect,
      days: state.streakDays || 1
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

    $("btn-mode-pinyin").className = "btn mode-btn" + (pyN < 4 ? " btn-disabled" : "");
    setText("lbl-mode-pinyin-desc", pyN >= 4 ? T("modePinyinDesc", { n: pyN }) : T("modeNoPackHint"));

    $("btn-mode-mandarin").className = "btn mode-btn" + (mnN < 4 ? " btn-disabled" : "");
    setText("lbl-mode-mandarin-desc", mnN >= 4 ? T("modeMandarinDesc", { n: mnN }) : T("modeNoPackHint"));

    $("btn-mode-word").className = "btn mode-btn" + (wdN < 4 ? " btn-disabled" : "");
    setText("lbl-mode-word-desc", wdN >= 4 ? T("modeWordDesc", { n: wdN }) : T("modeNoPackHint"));

    var wCnt = state.wrongIds ? state.wrongIds.length : 0;
    $("btn-mode-review").className = "btn mode-btn" + (wCnt > 0 ? "" : " btn-disabled");
    setText("ui-mode-review-desc", wCnt > 0 ? T("modeReviewHas", { n: wCnt }) : T("modeReviewEmpty"));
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
      gHtml += '<div class="shop-icon">' + P(item.icon) + '</div>';
      gHtml += '<div class="shop-name">' + P(item.name) + '</div>';
      gHtml += '<div class="shop-effect">' + P(item.desc) + '</div>';
      gHtml += '<button class="' + btnClass + '" onclick="MeowApp.buyOrToggleGear(\'' + item.id + '\')">' + btnText + '</button>';
      gHtml += '</div></td>';
      if (i % 2 === 1) gHtml += "</tr>";
    }
    if (GEAR_ITEMS.length % 2 === 1) gHtml += "<td></td></tr>";
    gHtml += "</table>";
    setText("ui-shop-gears", gHtml);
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

    // 渲染可插拔题库包管理列表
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

    // 双语猫名选择
    var names = window.MeowI18n.getLang() === "en" ? CAT_NAMES_EN : CAT_NAMES_ZH;
    var nHtml = "";
    for (var j = 0; j < names.length; j++) {
      var nm = names[j];
      var cls = "name-choice-btn" + (state.catName === nm ? " name-choice-active" : "");
      nHtml += '<button class="' + cls + '" onclick="MeowApp.setCatName(\'' + nm + '\')">' + nm + '</button>';
    }
    setText("ui-name-choices", nHtml);
  }

  function setQuizChrome(inQuiz) {
    setHidden("ui-top-bar", inQuiz);
    setHidden("ui-bottom-tabs", inQuiz);
    setHidden("ui-bottom-quiz", !inQuiz);
  }

  function goTab(tabName) {
    currentTab = tabName;
    if (tabName !== "play" || !quiz.active) {
      setQuizChrome(false);
    }
    var tabs = ["home", "play", "shop", "stats"];
    for (var i = 0; i < tabs.length; i++) {
      var t = tabs[i];
      setHidden("view-" + t, t !== tabName);
      var nav = $("nav-" + t);
      if (nav) nav.className = "nav-btn" + (t === tabName ? " nav-btn-active" : "");
    }

    if (tabName === "home") {
      if (currentCatMood !== "eat" && currentCatMood !== "pet" && currentCatMood !== "cheer") {
        currentCatMood = getDefaultMood();
        if (currentCatMood === "hungry") {
          setSpeechByKey("speechHungryPy", "speechHungryCn");
        }
      }
      refreshHome();
    } else if (tabName === "play") {
      if (!quiz.active) {
        setHidden("sub-play-menu", false);
        setHidden("sub-play-quiz", true);
        setHidden("sub-play-summary", true);
        refreshPlayMenu();
      }
    } else if (tabName === "shop") {
      refreshShop();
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
    // 默认名字也友好联动（仅当名字是默认“汤圆/Mochi”时）
    if (next === "en" && state.catName === "汤圆") state.catName = "Mochi";
    if (next === "zh" && state.catName === "Mochi") state.catName = "汤圆";
    saveState();

    setSpeechByKey("speechWelcomePy", "speechWelcomeCn");
    applyStaticLabels();
    refreshTopBar();
    if (currentTab === "home") refreshHome();
    else if (currentTab === "play") {
      if (quiz.active) renderCurrentQuestion();
      else refreshPlayMenu();
    } else if (currentTab === "shop") refreshShop();
    else if (currentTab === "stats") refreshStats();
  }

  function togglePack(packId) {
    var pk = window.MeowPackRegistry.getById(packId);
    if (!pk) return;
    var cur = window.MeowPackRegistry.isEnabled(pk, state.enabledPacks);
    state.enabledPacks[packId] = !cur;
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
      setSpeechByKey("speechLevelUpPy", "speechLevelUpCn", {
        lv: newStage.level,
        title: window.MeowI18n.getStageTitle(newStage.level)
      });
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

    if (state.ownedGears[gearId]) {
      state.wornGears[gearId] = !state.wornGears[gearId];
      saveState();
      refreshShop();
      return;
    }

    if (state.fish < item.cost) return;

    state.fish -= item.cost;
    state.ownedGears[gearId] = true;
    state.wornGears[gearId] = true;
    state.mood = clamp(state.mood + 15, 0, 100);
    saveState();

    currentCatMood = "cheer";
    setSpeechByKey("speechGearPy", "speechGearCn", { name: P(item.name) });
    goTab("home");
  }

  function setDifficulty(level) {
    state.difficulty = level;
    saveState();
    refreshPlayMenu();
  }

  function setRoundSize(size) {
    state.roundSize = (size === 10) ? 10 : 5;
    saveState();
    refreshPlayMenu();
  }

  function setCatName(name) {
    state.catName = name;
    saveState();
    refreshTopBar();
    refreshStats();
  }

  // ==================== 答题闯关逻辑 ====================
  function startQuiz(mode) {
    if (mode === "review" && (!state.wrongIds || state.wrongIds.length === 0)) return;
    if (mode === "pinyin" && MeowQuestions.getPool("pinyin", state.enabledPacks).length < 4) return;
    if (mode === "mandarin" && MeowQuestions.getPool("mandarin_en", state.enabledPacks).length < 4) return;
    if (mode === "word" && MeowQuestions.getPool("word", state.enabledPacks).length < 4) return;

    var oldStage = MeowArt.getStageByExp(state.exp);
    var count = state.roundSize || 5;
    if (mode === "review" && state.wrongIds.length < count) count = state.wrongIds.length;

    quiz.active = true;
    quiz.mode = mode || "mix";
    quiz.questions = MeowQuestions.generateRound(
      quiz.mode,
      state.difficulty,
      state.wrongIds,
      count,
      state.masteryMap,
      state.recentIds,
      state.enabledPacks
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

    goTab("play");
    setQuizChrome(true);
    setHidden("sub-play-menu", true);
    setHidden("sub-play-summary", true);
    setHidden("sub-play-quiz", false);
    renderCurrentQuestion();
  }

  function replayQuiz() {
    if (quiz.mode === "review" && (!state.wrongIds || state.wrongIds.length === 0)) {
      exitQuiz();
      return;
    }
    startQuiz(quiz.mode);
  }

  function exitQuiz() {
    quiz.active = false;
    setQuizChrome(false);
    setHidden("sub-play-quiz", true);
    setHidden("sub-play-summary", true);
    setHidden("sub-play-menu", false);
    refreshPlayMenu();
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
      if (q.hanzi.length === 1) {
        mainHtml = '<div class="tian-grid">' + q.hanzi + '</div>';
      } else {
        for (var c = 0; c < q.hanzi.length; c++) {
          mainHtml += '<div class="tian-grid tian-grid-sm">' + q.hanzi.charAt(c) + '</div>';
        }
      }
    } else if (q.pinyin) {
      mainHtml = '<div class="pinyin-big">' + q.pinyin + '</div>';
    } else if (q.word) {
      mainHtml = '<div class="word-big">' + q.word + '</div>';
    } else if (q.trainText) {
      mainHtml = '<div class="train-formula">' + q.trainText + '</div>';
    } else if (q.mathText) {
      mainHtml = '<div class="math-formula">' + q.mathText + '</div>';
    }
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
      } else if (q.domain === "word") {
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

  function nextQuestion() {
    if (!quiz.active || !quiz.answered) return;
    quiz.index++;
    if (quiz.index >= quiz.questions.length) finishQuiz();
    else renderCurrentQuestion();
  }

  function finishQuiz() {
    quiz.active = false;
    setQuizChrome(false);
    var newStage = MeowArt.getStageByExp(state.exp);
    var leveledUp = newStage.level > quiz.oldLevel;

    var perfectBonus = 0;
    if (quiz.correctCount === quiz.questions.length) {
      perfectBonus = quiz.questions.length >= 10 ? 5 : 2;
      state.fish += perfectBonus;
      quiz.earnedFish += perfectBonus;
      saveState();
      refreshTopBar();
    }

    setHidden("sub-play-quiz", true);
    setHidden("sub-play-menu", true);
    setHidden("sub-play-summary", false);

    setText("ui-summary-cat", MeowArt.renderCatSVG("cheer", newStage.level, state.wornGears));

    var starCount = Math.round((quiz.correctCount / quiz.questions.length) * 5);
    var stars = "";
    for (var i = 0; i < 5; i++) stars += (i < starCount) ? "★" : "☆";
    setText("ui-summary-stars", stars);

    if (quiz.correctCount === quiz.questions.length) {
      setText("ui-summary-title", T("sumPerfect"));
    } else if (quiz.correctCount >= Math.ceil(quiz.questions.length * 0.6)) {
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

    setText("pm-desc", action === "reset" ? T("pmDescReset") : T("pmDescGift"));
    setText("pm-question", a + " × " + b + " = ?");
    for (var i = 0; i < 4; i++) setText("pm-opt-" + i, String(opts[i]));
    setHidden("parent-modal", false);
  }

  function closeParentLock() {
    setHidden("parent-modal", true);
  }

  function checkParentAnswer(idx) {
    if (parentLock.options[idx] !== parentLock.answer) {
      closeParentLock();
      return;
    }
    if (parentLock.action === "gift") {
      state.fish += 10;
      saveState();
      currentCatMood = "cheer";
      setSpeechByKey("speechGiftPy", "speechGiftCn");
      closeParentLock();
      goTab("home");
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
    quickFeed: quickFeed,
    buyFood: buyFood,
    buyOrToggleGear: buyOrToggleGear,
    setDifficulty: setDifficulty,
    setRoundSize: setRoundSize,
    setCatName: setCatName,
    startQuiz: startQuiz,
    replayQuiz: replayQuiz,
    exitQuiz: exitQuiz,
    answerOption: answerOption,
    nextQuestion: nextQuestion,
    openParentLock: openParentLock,
    closeParentLock: closeParentLock,
    checkParentAnswer: checkParentAnswer
  };
})();
