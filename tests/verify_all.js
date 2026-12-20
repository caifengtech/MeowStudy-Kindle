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
  "packs/registry.js",
  "packs/zh_pinyin_starter.js",
  "packs/en_vocab_starter.js",
  "packs/mandarin_for_en.js",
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
    var stripped = content.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*/g, "");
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
      setItem: function (k, v) { storage[k] = String(v); }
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
      var val = Number(q.answer);
      if (isNaN(val) || val < 0) throw new Error("Bad math answer: " + q.mathText);
      if (q.mathDots && !sandbox.MeowArt.renderMathDotsSVG(q.mathDots)) throw new Error("Bad mathDots SVG");
    });
  }
});
console.log("[OK] Bilingual ZH & EN quiz engine + 210 math stress questions passed");

// 7. 端到端沙箱实测：v2.0 存档迁移 -> 双语热切 -> 题库包切换 -> 答题专注模式校验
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
  sandbox.MeowApp.nextQuestion();
}
if (elements["ui-top-bar"].className.indexOf("hidden") >= 0) {
  throw new Error("Top bar should be restored after finishing quiz");
}
sandbox.MeowApp.toggleLang(); // 切回中文
console.log("[OK] End-to-end bilingual migration, pack toggle, focus quiz & fixed Next button passed!");
