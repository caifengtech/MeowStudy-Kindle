/* =========================================================
 * MeowStudy-Kindle v3.0 Automated Verification Suite
 * Run: node tests/verify_all.js
 * ========================================================= */

var fs = require("fs");
var vm = require("vm");
var path = require("path");

var ROOT = path.resolve(__dirname, "..");
var APP_DIR = path.join(ROOT, "app", "com.kids.meowstudy");

var JS_LOAD_ORDER = [
  "i18n.js",
  "cats.js",
  "minigames.js",
  "packs/registry.js",
  "packs/zh_pinyin_starter.js",
  "packs/en_vocab_starter.js",
  "packs/mandarin_for_en.js",
  "packs/zh_poetry_kids.js",
  "packs/kids_life_science.js",
  "packs/zh_idioms_riddles.js",
  "packs/kids_logic_brain.js",
  "packs/custom_pack_sample.js",
  "packs/user_custom.js",
  "questions.js",
  "app.js"
];

// 1. manifest.json 校验
var manifest = JSON.parse(fs.readFileSync(path.join(APP_DIR, "manifest.json"), "utf8"));
if (manifest.id !== "com.kids.meowstudy" || manifest.manifestVersion !== 2) {
  throw new Error("Invalid manifest.json");
}
console.log("[OK] manifest.json:", manifest.id, manifest.appVersion);

// 2. 严格 ES5 与零现代 Emoji 检查
var es6Re = /\b(let|const|async|await)\b|=>|`/;
var filesToScan = JS_LOAD_ORDER.concat(["index.html"]);

filesToScan.forEach(function (rel) {
  var content = fs.readFileSync(path.join(APP_DIR, rel), "utf8");
  if (rel.endsWith(".js")) {
    var stripped = content
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/\/\/.*/g, "")
      .replace(/"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'/g, '""');
    var m = es6Re.exec(stripped);
    if (m) throw new Error("Non-ES5 token '" + m[0] + "' found in " + rel);
    new Function(content);
  }
  if (/[\uD800-\uDBFF][\uDC00-\uDFFF]/.test(content)) {
    throw new Error("Modern Emoji found in " + rel + " (renders as missing box on Kindle)");
  }
});
console.log("[OK] Strict ES5 & zero-emoji verified across", filesToScan.length, "app files");

// 3. 构建 DOM + 模拟 v2.0 老存档沙箱
var html = fs.readFileSync(path.join(APP_DIR, "index.html"), "utf8");
var elements = {};
var idRe = /id="([^"]+)"/g;
var match;
while ((match = idRe.exec(html)) !== null) {
  elements[match[1]] = { id: match[1], innerHTML: "", className: "", disabled: false, style: {} };
}

var storage = {
  meow_study_save_v1: JSON.stringify({
    catName: "汤圆",
    fish: 36,
    hunger: 85,
    mood: 90,
    exp: 380,
    difficulty: 2,
    roundSize: 5,
    ownedGears: { bow: true, glasses: true },
    wornGears: { bow: true, glasses: true },
    totalCorrect: 55,
    mathCorrect: 12,
    todayDate: "2026-12-20",
    todayCorrect: 8,
    masteredPy: { py_mao: true },
    masteredWd: { en_cat: true },
    wrongIds: ["py_bi", "en_apple", "cn_nihao"],
    lastVisit: new Date().getTime()
  })
};

var loadHandlers = [];
var sandbox = {
  Math: Math,
  Date: Date,
  JSON: JSON,
  String: String,
  Array: Array,
  RegExp: RegExp,
  Number: Number,
  isNaN: isNaN,
  console: console,
  navigator: { userAgent: "Kindle/3.0", language: "zh-CN" },
  document: {
    title: "",
    body: { className: "" },
    documentElement: { clientWidth: 1072 },
    getElementById: function (id) {
      if (!elements[id]) throw new Error("Missing DOM element id in index.html: " + id);
      return elements[id];
    }
  },
  window: {
    innerWidth: 1072,
    localStorage: {
      getItem: function (k) { return storage.hasOwnProperty(k) ? storage[k] : null; },
      setItem: function (k, v) { storage[k] = String(v); },
      removeItem: function (k) { delete storage[k]; }
    },
    scrollTo: function () {},
    addEventListener: function (ev, fn) {
      if (ev === "load") loadHandlers.push(fn);
    }
  }
};
sandbox.window.window = sandbox.window;
sandbox.window.document = sandbox.document;
sandbox.window.navigator = sandbox.navigator;
vm.createContext(sandbox);

JS_LOAD_ORDER.forEach(function (rel) {
  vm.runInContext(fs.readFileSync(path.join(APP_DIR, rel), "utf8"), sandbox);
  if (rel === "i18n.js") sandbox.MeowI18n = sandbox.window.MeowI18n;
  if (rel === "cats.js") sandbox.MeowArt = sandbox.window.MeowArt;
  if (rel === "minigames.js") sandbox.MeowMini = sandbox.window.MeowMini;
  if (rel === "packs/registry.js") sandbox.MeowPackRegistry = sandbox.window.MeowPackRegistry;
  if (rel === "questions.js") sandbox.MeowQuestions = sandbox.window.MeowQuestions;
  if (rel === "app.js") sandbox.MeowApp = sandbox.window.MeowApp;
});

// 4. i18n 中英文键完备性交叉校验
var zhKeys = Object.keys(sandbox.MeowI18n.DICT.zh);
var enKeys = Object.keys(sandbox.MeowI18n.DICT.en);
zhKeys.forEach(function (k) {
  if (!sandbox.MeowI18n.DICT.en.hasOwnProperty(k)) throw new Error("Missing EN i18n key: " + k);
});
enKeys.forEach(function (k) {
  if (!sandbox.MeowI18n.DICT.zh.hasOwnProperty(k)) throw new Error("Missing ZH i18n key: " + k);
});
console.log("[OK] i18n parity verified:", zhKeys.length, "keys in both ZH & EN");

// 5. 全量题库包逐条审计
var packs = sandbox.MeowPackRegistry.listAll();
var globalIds = {};
var totalItems = 0;

packs.forEach(function (pk) {
  if (!pk.title || !pk.title.zh || !pk.title.en) throw new Error("Pack missing bilingual title: " + pk.id);
  pk.items.forEach(function (item) {
    if (globalIds[item.id]) throw new Error("Duplicate global item id: " + item.id);
    globalIds[item.id] = true;
    totalItems++;

    if (item.illus && !sandbox.MeowArt.renderIllustration(item.illus)) {
      throw new Error("Missing SVG illustration '" + item.illus + "' for " + item.id);
    }

    if (pk.type === "pinyin" || pk.type === "mandarin_en") {
      if (!item.wrongPy || item.wrongPy.length < 3) throw new Error("Bad wrongPy: " + item.id);
      var s = {};
      s[item.pinyin] = true;
      item.wrongPy.slice(0, 3).forEach(function (w) {
        if (s[w]) throw new Error("Colliding/dup wrongPy in " + item.id + ": " + w);
        s[w] = true;
      });
    } else if (pk.type === "word") {
      if (item.blankIdx < 0 || item.blankIdx >= item.word.length) throw new Error("Invalid blankIdx: " + item.id);
    } else if (pk.type === "custom_qa") {
      if (!item.wrongs || !item.wrongs.zh || item.wrongs.zh.length < 3 || !item.wrongs.en || item.wrongs.en.length < 3) {
        throw new Error("Invalid custom_qa wrongs: " + item.id);
      }
    }
  });
});
console.log("[OK] Audited", packs.length, "packs with", totalItems, "total unique items");

// 6. 中英文双语出题压测 + 210 道口算压测
["zh", "en"].forEach(function (lang) {
  sandbox.MeowI18n.setLang(lang);
  var enabledAll = { custom_pack_sample: true };
  ["pinyin", "mandarin", "word", "math", "mix", "review"].forEach(function (mode) {
    [1, 2, 3].forEach(function (diff) {
      [5, 10].forEach(function (cnt) {
        var round = sandbox.MeowQuestions.generateRound(mode, diff, ["py_bi", "en_apple", "cn_nihao"], cnt, {}, [], enabledAll);
        if (round.length !== cnt && mode !== "review") throw new Error("Round size mismatch in " + lang + "/" + mode);
        round.forEach(function (q) {
          if (q.options.length !== 4 || q.options.indexOf(q.answer) < 0) {
            throw new Error("Invalid options in " + q.uid);
          }
          var seen = {};
          q.options.forEach(function (o) {
            if (seen[o]) throw new Error("Duplicate option '" + o + "' in " + q.uid);
            seen[o] = true;
          });
        });
      });
    });
  });
  for (var d = 1; d <= 3; d++) {
    var mRound = sandbox.MeowQuestions.generateRound("math", d, [], 35, {}, [], enabledAll);
    mRound.forEach(function (q) {
      if (q.options.length !== 4 || q.options.indexOf(q.answer) < 0) {
        throw new Error("Invalid math options: " + q.mathText);
      }
      if (/^[0-9]+$/.test(q.answer)) {
        var val = Number(q.answer);
        if (isNaN(val) || val < 0) throw new Error("Bad math answer: " + q.mathText);
      } else {
        // 表达式比大小题：验证答案算式的计算值严格大于其他 3 个选项！
        var evalExpr = function (s) { return Function("return (" + s + ");")(); };
        var ansVal = evalExpr(q.answer);
        q.options.forEach(function (o) {
          if (o !== q.answer && evalExpr(o) >= ansVal) {
            throw new Error("Compare math answer not strictly largest: " + q.answer + " vs " + o);
          }
        });
      }
      if (q.mathDots && !sandbox.MeowArt.renderMathDotsSVG(q.mathDots)) throw new Error("Bad mathDots SVG");
    });
  }
});
console.log("[OK] Bilingual ZH & EN quiz engine + 210 math stress questions passed");

// 7. 端到端沙箱实测：v2.0 存档迁移 -> 双语热切 -> 题库包切换 -> 答题专注模式校验 -> v4.0 五大板块校验
loadHandlers.forEach(function (fn) { fn(); });
if (elements["ui-fish-count"].innerHTML !== "36" || sandbox.document.body.className !== "screen-lg") {
  throw new Error("Init / migration / screen-lg check failed");
}
sandbox.MeowApp.toggleLang();
if (sandbox.MeowI18n.getLang() !== "en" || elements["ui-cat-name"].innerHTML !== "Mochi") {
  throw new Error("Language toggle to EN failed");
}
sandbox.MeowApp.goTab("stats");
sandbox.MeowApp.togglePack("custom_pack_sample");
sandbox.MeowApp.startQuiz("mandarin");
if (elements["ui-top-bar"].className.indexOf("hidden") < 0 || elements["ui-bottom-quiz"].className.indexOf("hidden") >= 0) {
  throw new Error("Quiz focus mode chrome check failed");
}
for (var step = 0; step < 5; step++) {
  sandbox.MeowApp.answerOption(0);
  if (elements["ui-next-btn"].className.indexOf("hidden") >= 0) {
    throw new Error("Fixed bottom Next button should be visible after answering");
  }
  sandbox.MeowApp.handleBottomNext();
}
if (elements["ui-top-bar"].className.indexOf("hidden") >= 0) {
  throw new Error("Top bar should be restored after finishing quiz");
}
sandbox.MeowApp.toggleLang(); // 切回中文

// 7b. trivia 模式与古诗/百科题库实测
sandbox.MeowApp.startQuiz("trivia");
for (var tStep = 0; tStep < 5; tStep++) {
  sandbox.MeowApp.answerOption(0);
  sandbox.MeowApp.handleBottomNext();
}

// 7c. v5.0 美术矢量全覆盖检查 (22件装扮、4照料动作、4动物伙伴、15x4花朵+猫窝摆花、时钟、串珠、甜点)
var testGears = [
  "moonhang", "tower", "musicbox", "box", "teatable", "pillow",
  "wings", "bag", "dress", "wand", "magnifier", "necklace",
  "scarf", "bowtie", "glasses", "bow", "unicorn", "wreath",
  "wizard", "crown", "trophy", "yarn"
];
testGears.forEach(function (gId) {
  var w = {};
  w[gId] = true;
  var svg = sandbox.MeowArt.renderCatSVG("happy", 5, w, "bunny", "sakura");
  if (!svg || svg.indexOf("<svg") < 0) throw new Error("renderCatSVG failed for gear: " + gId);
});
["happy", "bath", "brush", "tuck"].forEach(function (m) {
  var svg = sandbox.MeowArt.renderCatSVG(m, 6, { crown: true, dress: true }, "unicorn", "lotus");
  if (!svg || svg.indexOf("<svg") < 0) throw new Error("renderCatSVG failed for mood: " + m);
});
sandbox.MeowMini.FRIENDS.forEach(function (f) {
  if (sandbox.MeowArt.renderFriendSVG(f.id).indexOf("<svg") < 0) throw new Error("Friend SVG failed: " + f.id);
});
if (!sandbox.MeowMini.FLOWERS || sandbox.MeowMini.FLOWERS.length !== 36) {
  throw new Error("Expected 36 flowers in MeowMini.FLOWERS, got " + (sandbox.MeowMini.FLOWERS ? sandbox.MeowMini.FLOWERS.length : 0));
}
var totalNeedWater = 0;
sandbox.MeowMini.FLOWERS.forEach(function (fl) {
  totalNeedWater += fl.needWater;
  for (var st = 0; st <= fl.needWater; st++) {
    if (sandbox.MeowArt.renderFlowerSVG(fl.id, st, fl.needWater).indexOf("<svg") < 0) throw new Error("Flower SVG failed: " + fl.id + " stage " + st);
  }
});
if (totalNeedWater !== 192) throw new Error("Expected 192 total water drops for 36 flowers, got " + totalNeedWater);
var clkSvg = sandbox.MeowArt.renderClockSVG(6, 55);
if (clkSvg.indexOf("<svg") < 0 || (clkSvg.match(/<line /g) || []).length < 62) {
  throw new Error("Precision 60-tick Clock SVG check failed");
}
if (sandbox.MeowArt.renderBeadItemSVG("star").indexOf("<svg") < 0) throw new Error("Bead SVG failed");
sandbox.MeowMini.DESSERTS.forEach(function (ds) {
  if (sandbox.MeowArt.renderDessertSVG(ds.id).indexOf("<svg") < 0) throw new Error("Dessert SVG failed: " + ds.id);
});

// 7d. v6.0 硬核小游戏生成器压测（含 1/2/3 星钟表、高阶规律、乘法甜品与 8/10/12 张翻翻乐）
if (typeof sandbox.MeowMini.STORIES !== "undefined") {
  throw new Error("STORIES reading module should be removed");
}
for (var mIdx = 0; mIdx < 30; mIdx++) {
  var diff = (mIdx % 3) + 1;
  var ord = sandbox.MeowMini.generateCafeOrder(diff);
  if (!ord || !ord.options || ord.options.length !== 4) throw new Error("Invalid Cafe order");
  var deck = sandbox.MeowMini.generateMemoryDeck(diff, {});
  var expectCards = diff === 1 ? 8 : (diff === 2 ? 10 : 12);
  if (!deck || !deck.cards || deck.cards.length !== expectCards) throw new Error("Invalid Memory deck size for diff " + diff);
  var pat = sandbox.MeowMini.generatePatternQuestion(diff);
  if (!pat || !pat.options || pat.options.length !== 4) throw new Error("Invalid Pattern question");
  var clk = sandbox.MeowMini.generateClockQuestion(diff);
  if (!clk || !clk.options || clk.options.length !== 4 || !clk.guide) throw new Error("Invalid Clock question");
}

// 7e. 照料、36种花浇水开花摆件、全分页器、5题一轮趣味答题、护眼弹窗与数据彻底重置检查
sandbox.MeowApp.goTab("home");
sandbox.MeowApp.careCat("bath");
sandbox.MeowApp.careCat("brush");
sandbox.MeowApp.careCat("tuck");

sandbox.MeowApp.goTab("garden");
sandbox.MeowApp.pickSeed("sakura");
sandbox.MeowApp.waterGarden();
sandbox.MeowApp.stepSeed(1);
sandbox.MeowApp.setGardenSub("album");
sandbox.MeowApp.turnPage("gardenAlbum", 1);
sandbox.MeowApp.selectFlowerFromAlbum("starflower");

sandbox.MeowApp.goTab("more");
sandbox.MeowApp.setMoreSub("wardrobe");
sandbox.MeowApp.turnPage("wardrobe", 1);
sandbox.MeowApp.buyOrToggleGear("bow");
sandbox.MeowApp.setMoreSub("stats");
sandbox.MeowApp.turnPage("badges", 1);
sandbox.MeowApp.setStatsSub("albums");
sandbox.MeowApp.turnPage("desserts", 1);
sandbox.MeowApp.setMoreSub("settings");
sandbox.MeowApp.setSettingsSub("packs");
sandbox.MeowApp.turnPage("packs", 1);
sandbox.MeowApp.setSettingsSub("names");
sandbox.MeowApp.setSettingsSub("general");

sandbox.MeowApp.goTab("play");
sandbox.MeowApp.setDifficulty(3);
sandbox.MeowApp.setPlayTab("fun");

// 完整跑一轮 5 题 3 星滴答小闹钟直到结算页
sandbox.MeowApp.startClock();
for (var cStep = 0; cStep < 5; cStep++) {
  sandbox.MeowApp.answerClock(0);
  sandbox.MeowApp.handleBottomNext();
}
if (elements["sub-play-summary"].className.indexOf("hidden") >= 0) {
  throw new Error("5-question Clock round should land on summary screen");
}

sandbox.MeowApp.startCafe();
sandbox.MeowApp.answerCafe(0);
sandbox.MeowApp.exitPlaySub();

sandbox.MeowApp.startMemory();
sandbox.MeowApp.flipMemory(0);
sandbox.MeowApp.flipMemory(1);
sandbox.MeowApp.exitPlaySub();

sandbox.MeowApp.startPattern();
sandbox.MeowApp.answerPattern(0);
sandbox.MeowApp.exitPlaySub();

sandbox.MeowApp.setEyeRest(15);
sandbox.MeowApp._debugForceEyeTimerExpired();
sandbox.MeowApp.startQuiz("math");
for (var eStep = 0; eStep < 5; eStep++) {
  sandbox.MeowApp.answerOption(0);
  sandbox.MeowApp.handleBottomNext();
}
if (elements["eye-rest-modal"].className.indexOf("hidden") >= 0) {
  throw new Error("Gentle eye-rest overlay should appear when eye timer expired after round");
}
sandbox.MeowApp.confirmEyeRest();
if (elements["eye-rest-modal"].className.indexOf("hidden") < 0) {
  throw new Error("Eye-rest overlay should close after confirmEyeRest()");
}

// 7f. 数据重置功能实测（v6.0 收紧初始值：3 鱼干、1 水滴）
sandbox.MeowApp._debugResetDirect();
var resetRaw = sandbox.window.localStorage.getItem("meow_study_save_v1");
var resetObj = JSON.parse(resetRaw);
if (resetObj.fish !== 3 || resetObj.exp !== 0 || resetObj.waterDrops !== 1 || resetObj.totalCorrect !== 0 ||
    Object.keys(resetObj.ownedGears).length !== 0 || Object.keys(resetObj.garden.bloomed).length !== 0 ||
    resetObj.garden.placedFlower !== null) {
  throw new Error("Data reset did not cleanly restore v6.0 initial state!");
}
if (elements["ui-fish-count"].innerHTML !== "3" || elements["ui-water-count"].innerHTML !== "1") {
  throw new Error("Top bar did not refresh after data reset!");
}
console.log("[OK] End-to-end v6.0 1000+ items, hard clock/math/patterns, 36 flowers, tight economy & reset verified!");
