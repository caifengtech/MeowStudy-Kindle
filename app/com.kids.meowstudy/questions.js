/* =========================================================
 * MeowStudy v3.0 - 通用双语出题引擎
 * 动态从 MeowPackRegistry 聚合题库，支持：
 *   - pinyin (汉语拼音与识字)
 *   - mandarin_en (面向全球儿童的双语汉语启蒙)
 *   - word (儿童英语、拼写与自然拼读)
 *   - custom_qa (任意自定义学科/语言四选一)
 *   - math (双语无限随机口算鱼塘)
 *   - mix / review (全科混合与智能错题复习)
 * 严格 ES5 语法
 * ========================================================= */

window.MeowQuestions = (function () {
  function T(key, params) {
    return window.MeowI18n ? window.MeowI18n.t(key, params) : key;
  }

  function P(obj) {
    return window.MeowI18n ? window.MeowI18n.pick(obj) : (typeof obj === "string" ? obj : "");
  }

  function isEn() {
    return window.MeowI18n && window.MeowI18n.getLang() === "en";
  }

  function shuffle(arr) {
    var copy = arr.slice(0);
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function randInt(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
  }

  function pickRandomDistinct(pool, count, excludeFn) {
    var filtered = [];
    for (var i = 0; i < pool.length; i++) {
      if (!excludeFn(pool[i])) filtered.push(pool[i]);
    }
    return shuffle(filtered).slice(0, count);
  }

  function sortPoolSmart(pool, difficulty, masteryMap, wrongSet, recentSet) {
    masteryMap = masteryMap || {};
    wrongSet = wrongSet || {};
    recentSet = recentSet || {};
    var decorated = [];
    for (var i = 0; i < pool.length; i++) {
      var item = pool[i];
      var m = masteryMap[item.id] || 0;
      var score = m * 30 + Math.random() * 25;
      if (recentSet[item.id]) score += 500;
      if (wrongSet[item.id]) score -= 50;
      if (difficulty >= 2 && item.level === difficulty) score -= 18;
      decorated.push({ item: item, score: score });
    }
    decorated.sort(function (a, b) { return a.score - b.score; });
    var out = [];
    for (var j = 0; j < decorated.length; j++) out.push(decorated[j].item);
    return out;
  }

  function getPool(type, enabledPacks) {
    if (!window.MeowPackRegistry) return [];
    return window.MeowPackRegistry.getItemsByType(type, enabledPacks);
  }

  // ==================== 1. 拼音识字题 ====================
  function buildPinyinQuestion(item, subType, fullPool) {
    if (subType === "train" && !item.parts) subType = "py2hanzi";
    var options = [];
    var i, pool, wrongs;

    if (subType === "hanzi2py") {
      options = [item.pinyin].concat(item.wrongPy.slice(0, 3));
      return {
        uid: item.id + "_h2p",
        baseId: item.id,
        domain: "pinyin",
        tag: T("tagPyH2P"),
        guide: T("guidePyH2P"),
        hanzi: item.hanzi,
        pinyin: null,
        word: null,
        trainText: null,
        mathText: null,
        mathDots: null,
        illus: item.illus,
        hintSub: "",
        answer: item.pinyin,
        options: shuffle(options),
        optStyle: "pinyin",
        explain: item.hanzi + " (" + item.pinyin + ") — " + item.tip
      };
    }

    if (subType === "train") {
      pool = [];
      for (i = 0; i < fullPool.length; i++) {
        if (fullPool[i].hanzi.length === item.hanzi.length) pool.push(fullPool[i]);
      }
      wrongs = pickRandomDistinct(pool, 3, function (x) { return x.hanzi === item.hanzi; });
      options = [item.hanzi];
      for (i = 0; i < wrongs.length; i++) options.push(wrongs[i].hanzi);
      return {
        uid: item.id + "_trn",
        baseId: item.id,
        domain: "pinyin",
        tag: T("tagPyTrain"),
        guide: T("guidePyTrain"),
        hanzi: null,
        pinyin: null,
        word: null,
        trainText: item.parts[0] + "  +  " + item.parts[1] + "  =  ?",
        mathText: null,
        mathDots: null,
        illus: item.illus,
        hintSub: T("hintPyTrain"),
        answer: item.hanzi,
        options: shuffle(options),
        optStyle: "cn",
        explain: item.parts[0] + " + " + item.parts[1] + " = " + item.pinyin + " (" + item.hanzi + ")"
      };
    }

    pool = [];
    for (i = 0; i < fullPool.length; i++) {
      if (fullPool[i].hanzi.length === item.hanzi.length) pool.push(fullPool[i]);
    }
    wrongs = pickRandomDistinct(pool, 3, function (x) { return x.hanzi === item.hanzi; });
    options = [item.hanzi];
    for (i = 0; i < wrongs.length; i++) options.push(wrongs[i].hanzi);
    return {
      uid: item.id + "_p2h",
      baseId: item.id,
      domain: "pinyin",
      tag: T("tagPyP2H"),
      guide: T("guidePyP2H"),
      hanzi: null,
      pinyin: item.pinyin,
      word: null,
      trainText: null,
      mathText: null,
      mathDots: null,
      illus: item.illus,
      hintSub: "",
      answer: item.hanzi,
      options: shuffle(options),
      optStyle: "cn",
      explain: item.pinyin + " = " + item.hanzi + " — " + item.tip
    };
  }

  // ==================== 2. 面向全球的双语汉语学习题 (mandarin_en) ====================
  function buildMandarinQuestion(item, subType, fullPool) {
    var options = [];
    var i, wrongs, tip = isEn() ? (item.tipEn || item.tipZh) : (item.tipZh || item.tipEn);

    if (subType === "hz2py") {
      options = [item.pinyin].concat(item.wrongPy.slice(0, 3));
      return {
        uid: item.id + "_m_h2p",
        baseId: item.id,
        domain: "pinyin",
        tag: T("tagCnHz2Py"),
        guide: T("guideCnHz2Py", { en: item.en }),
        hanzi: item.hanzi,
        pinyin: null,
        word: null,
        trainText: null,
        mathText: null,
        mathDots: null,
        illus: item.illus,
        hintSub: T("hintEnLabel", { en: item.en }),
        answer: item.pinyin,
        options: shuffle(options),
        optStyle: "pinyin",
        explain: item.hanzi + " (" + item.pinyin + ") = " + item.en + " — " + tip
      };
    }

    if (subType === "hz2en") {
      wrongs = pickRandomDistinct(fullPool, 3, function (x) { return x.en === item.en; });
      options = [item.en];
      for (i = 0; i < wrongs.length; i++) options.push(wrongs[i].en);
      return {
        uid: item.id + "_m_h2e",
        baseId: item.id,
        domain: "pinyin",
        tag: T("tagCnHz2En"),
        guide: T("guideCnHz2En"),
        hanzi: item.hanzi,
        pinyin: null,
        word: null,
        trainText: null,
        mathText: null,
        mathDots: null,
        illus: null,
        hintSub: "Pinyin: " + item.pinyin,
        answer: item.en,
        options: shuffle(options),
        optStyle: "word",
        explain: item.hanzi + " (" + item.pinyin + ") = " + item.en + " — " + tip
      };
    }

    // 默认 en2hz：看英文与简笔画选田字格汉字
    var sameLen = [];
    for (i = 0; i < fullPool.length; i++) {
      if (fullPool[i].hanzi.length === item.hanzi.length) sameLen.push(fullPool[i]);
    }
    var srcPool = sameLen.length >= 4 ? sameLen : fullPool;
    wrongs = pickRandomDistinct(srcPool, 3, function (x) { return x.hanzi === item.hanzi; });
    options = [item.hanzi];
    for (i = 0; i < wrongs.length; i++) options.push(wrongs[i].hanzi);
    return {
      uid: item.id + "_m_e2h",
      baseId: item.id,
      domain: "pinyin",
      tag: T("tagCnEn2Hz"),
      guide: T("guideCnEn2Hz", { en: item.en }),
      hanzi: null,
      pinyin: null,
      word: item.en,
      trainText: null,
      mathText: null,
      mathDots: null,
      illus: item.illus,
      hintSub: "Pinyin: " + item.pinyin,
      answer: item.hanzi,
      options: shuffle(options),
      optStyle: "cn",
      explain: item.en + " = " + item.hanzi + " (" + item.pinyin + ") — " + tip
    };
  }

  // ==================== 3. 英语单词 & 自然拼读题 ====================
  function buildWordQuestion(item, subType, fullPool) {
    var options = [];
    var i, wrongs;
    var meaningHint = isEn() ? (item.cn + " / " + item.cat) : item.cn;

    if (subType === "phonics") {
      var firstCh = item.word.charAt(0).toUpperCase();
      var chosenWrongs = [];
      var usedLetters = {};
      usedLetters[firstCh] = true;
      var shuffledPool = shuffle(fullPool);
      for (i = 0; i < shuffledPool.length && chosenWrongs.length < 3; i++) {
        var c = shuffledPool[i];
        var ch = c.word.charAt(0).toUpperCase();
        if (!usedLetters[ch] && c.word !== item.word) {
          usedLetters[ch] = true;
          chosenWrongs.push(c.word);
        }
      }
      options = [item.word].concat(chosenWrongs);
      return {
        uid: item.id + "_phn",
        baseId: item.id,
        domain: "word",
        tag: T("tagWdPhonics"),
        guide: T("guideWdPhonics", { ch: firstCh, cn: meaningHint }),
        hanzi: null,
        pinyin: null,
        word: firstCh + "  →  ?",
        trainText: null,
        mathText: null,
        mathDots: null,
        illus: item.illus,
        hintSub: T("hintCnLabel", { cn: item.cn }),
        answer: item.word,
        options: shuffle(options),
        optStyle: "word",
        explain: firstCh + " is for " + item.word + " (" + item.cn + ")"
      };
    }

    if (subType === "spell") {
      var upper = item.word.toUpperCase();
      var idx = typeof item.blankIdx === "number" ? item.blankIdx : 1;
      if (idx >= upper.length) idx = 0;
      var missing = upper.charAt(idx);
      var masked = [];
      for (i = 0; i < upper.length; i++) masked.push(i === idx ? "_" : upper.charAt(i));
      var vowelSet = ["A", "E", "I", "O", "U"];
      var consSet = ["B", "C", "D", "F", "G", "H", "K", "L", "M", "N", "P", "R", "S", "T", "W"];
      var letterPool = vowelSet.indexOf(missing) >= 0 ? vowelSet.concat(["R", "S"]) : consSet;
      var wrongLetters = pickRandomDistinct(letterPool, 3, function (ch) { return ch === missing; });
      options = [missing].concat(wrongLetters);
      return {
        uid: item.id + "_spl",
        baseId: item.id,
        domain: "word",
        tag: T("tagWdSpell"),
        guide: T("guideWdSpell", { cn: meaningHint }),
        hanzi: null,
        pinyin: null,
        word: masked.join(" "),
        trainText: null,
        mathText: null,
        mathDots: null,
        illus: item.illus,
        hintSub: T("hintCnLabel", { cn: item.cn }),
        answer: missing,
        options: shuffle(options),
        optStyle: "pinyin",
        explain: upper + " (" + item.cn + ")" + (isEn() ? "" : (" — " + item.tip))
      };
    }

    if (subType === "en2cn") {
      wrongs = pickRandomDistinct(fullPool, 3, function (x) { return x.cn === item.cn; });
      options = [item.cn];
      for (i = 0; i < wrongs.length; i++) options.push(wrongs[i].cn);
      return {
        uid: item.id + "_e2c",
        baseId: item.id,
        domain: "word",
        tag: T("tagWdE2C"),
        guide: T("guideWdE2C"),
        hanzi: null,
        pinyin: null,
        word: item.word,
        trainText: null,
        mathText: null,
        mathDots: null,
        illus: null,
        hintSub: T("hintTopic", { cat: item.cat }),
        answer: item.cn,
        options: shuffle(options),
        optStyle: "cn",
        explain: item.word + " = " + item.cn + (isEn() ? "" : (" — " + item.tip))
      };
    }

    wrongs = pickRandomDistinct(fullPool, 3, function (x) { return x.word === item.word; });
    options = [item.word];
    for (i = 0; i < wrongs.length; i++) options.push(wrongs[i].word);
    return {
      uid: item.id + "_c2e",
      baseId: item.id,
      domain: "word",
      tag: T("tagWdC2E"),
      guide: T("guideWdC2E", { cn: item.cn }),
      hanzi: item.illus ? null : item.cn,
      pinyin: null,
      word: null,
      trainText: null,
      mathText: null,
      mathDots: null,
      illus: item.illus,
      hintSub: item.illus ? T("hintCnLabel", { cn: item.cn }) : T("hintTopic", { cat: item.cat }),
      answer: item.word,
      options: shuffle(options),
      optStyle: "word",
      explain: item.cn + " = " + item.word + (isEn() ? "" : (" — " + item.tip))
    };
  }

  // ==================== 4. 自定义通用题库包 (custom_qa) ====================
  function buildCustomQAQuestion(item) {
    var ans = P(item.answer);
    var rawWrongs = item.wrongs;
    var wList = Array.isArray(rawWrongs) ? rawWrongs : (isEn() ? (rawWrongs.en || rawWrongs.zh) : (rawWrongs.zh || rawWrongs.en));
    var options = [ans].concat((wList || []).slice(0, 3));
    var mainDisplay = P(item.mainText);
    return {
      uid: item.id + "_cqa",
      baseId: item.id,
      domain: "trivia",
      tag: T("tagCustomQA"),
      guide: P(item.prompt),
      hanzi: null,
      pinyin: null,
      word: mainDisplay,
      trainText: null,
      mathText: null,
      mathDots: null,
      illus: item.illus || null,
      hintSub: "",
      answer: ans,
      options: shuffle(options),
      optStyle: "word",
      explain: P(item.tip) || ans
    };
  }

  // ==================== 5. 双语无限口算鱼塘 (math) ====================
  function buildMathDistractors(ans, maxVal) {
    var opts = [ans];
    var deltas = shuffle([-1, 1, -2, 2, -3, 3, 10, -10, 4, -4, 5]);
    for (var i = 0; i < deltas.length && opts.length < 4; i++) {
      var cand = ans + deltas[i];
      if (cand >= 0 && cand <= maxVal && opts.indexOf(cand) < 0) opts.push(cand);
    }
    var fb = 0;
    while (opts.length < 4) {
      if (opts.indexOf(fb) < 0) opts.push(fb);
      fb++;
    }
    var out = [];
    for (var j = 0; j < opts.length; j++) out.push(String(opts[j]));
    return shuffle(out);
  }

  function buildMathQuestion(difficulty, usedExprSet) {
    usedExprSet = usedExprSet || {};
    var a, b, c, ans, expr, guide, explain, tag, dots;
    var tries = 0;

    do {
      tries++;
      dots = null;
      var roll = Math.random();

      if (difficulty === 1) {
        if (roll < 0.55) {
          a = randInt(1, 8);
          b = randInt(1, 10 - a);
          ans = a + b;
          expr = a + " + " + b + " = ?";
          tag = T("tagMathAdd10");
          guide = T("guideMathAdd10");
          dots = { op: "+", a: a, b: b };
          explain = T("expMathAdd10", { a: a, b: b, ans: ans });
        } else if (roll < 0.9) {
          a = randInt(3, 10);
          b = randInt(1, a - 1);
          ans = a - b;
          expr = a + " - " + b + " = ?";
          tag = T("tagMathSub10");
          guide = T("guideMathSub10");
          dots = { op: "-", a: a, b: b };
          explain = T("expMathSub10", { a: a, b: b, ans: ans });
        } else {
          a = randInt(2, 7);
          ans = randInt(1, 10 - a);
          c = a + ans;
          expr = a + " + ( ? ) = " + c;
          tag = T("tagMathFill10");
          guide = T("guideMathFill10", { c: c });
          explain = T("expMathFill10", { a: a, ans: ans, c: c });
        }
      } else if (difficulty === 2) {
        if (roll < 0.42) {
          a = randInt(6, 9);
          b = randInt(11 - a, 9);
          ans = a + b;
          var need = 10 - a;
          var rem = b - need;
          expr = a + " + " + b + " = ?";
          tag = T("tagMathMake10");
          guide = T("guideMathMake10");
          explain = T("expMathMake10", { a: a, b: b, need: need, rem: rem, ans: ans });
        } else if (roll < 0.80) {
          a = randInt(11, 18);
          var ones = a - 10;
          b = randInt(ones + 1, 9);
          ans = a - b;
          expr = a + " - " + b + " = ?";
          tag = T("tagMathBreak10");
          guide = T("guideMathBreak10");
          explain = T("expMathBreak10", { a: a, b: b, ones: ones, left: 10 - b, ans: ans });
        } else if (Math.random() < 0.5) {
          a = randInt(5, 12);
          ans = randInt(3, 20 - a);
          c = a + ans;
          expr = a + " + ( ? ) = " + c;
          tag = T("tagMathFill20");
          guide = T("guideMathFill20Add");
          explain = T("expMathFill20Add", { a: a, ans: ans, c: c });
        } else {
          a = randInt(12, 20);
          ans = randInt(3, a - 4);
          c = a - ans;
          expr = a + " - ( ? ) = " + c;
          tag = T("tagMathFill20");
          guide = T("guideMathFill20Sub", { c: c });
          explain = T("expMathFill20Sub", { a: a, ans: ans, c: c });
        }
      } else {
        if (roll < 0.35) {
          a = randInt(3, 9);
          b = randInt(3, 9);
          c = randInt(2, 9);
          ans = a + b + c;
          expr = a + " + " + b + " + " + c + " = ?";
          tag = T("tagMathChain");
          guide = T("guideMathChain");
          explain = T("expMathChain", { a: a, b: b, c: c, mid: a + b, ans: ans });
        } else if (roll < 0.68) {
          a = randInt(7, 15);
          b = randInt(4, 9);
          c = randInt(3, a + b - 2);
          ans = a + b - c;
          expr = a + " + " + b + " - " + c + " = ?";
          tag = T("tagMathMix");
          guide = T("guideMathMix");
          explain = T("expMathMix", { a: a, b: b, c: c, mid: a + b, ans: ans });
        } else if (Math.random() < 0.5) {
          var t1 = randInt(1, 3), o1 = randInt(1, 5);
          var t2 = randInt(1, 4 - t1), o2 = randInt(1, 9 - o1);
          a = t1 * 10 + o1;
          b = t2 * 10 + o2;
          ans = a + b;
          expr = a + " + " + b + " = ?";
          tag = T("tagMathTwoAdd");
          guide = T("guideMathTwoAdd");
          explain = T("expMathTwoAdd", { t1: t1 * 10, t2: t2 * 10, ts: (t1 + t2) * 10, o1: o1, o2: o2, os: o1 + o2, ans: ans });
        } else {
          var dt1 = randInt(2, 5), do1 = randInt(4, 9);
          var dt2 = randInt(1, dt1 - 1), do2 = randInt(1, do1 - 1);
          a = dt1 * 10 + do1;
          b = dt2 * 10 + do2;
          ans = a - b;
          expr = a + " - " + b + " = ?";
          tag = T("tagMathTwoSub");
          guide = T("guideMathTwoSub");
          explain = T("expMathTwoSub", { t1: dt1 * 10, t2: dt2 * 10, ts: (dt1 - dt2) * 10, o1: do1, o2: do2, os: do1 - do2, ans: ans });
        }
      }
    } while (usedExprSet[expr] && tries < 20);

    usedExprSet[expr] = true;
    var maxCap = difficulty === 1 ? 15 : (difficulty === 2 ? 25 : 65);
    return {
      uid: "math_" + expr.replace(/\s+/g, ""),
      baseId: "math_d" + difficulty,
      domain: "math",
      tag: tag,
      guide: guide,
      hanzi: null,
      pinyin: null,
      word: null,
      trainText: null,
      mathText: expr,
      mathDots: dots,
      illus: null,
      hintSub: "",
      answer: String(ans),
      options: buildMathDistractors(ans, maxCap),
      optStyle: "pinyin",
      explain: explain
    };
  }

  // ==================== 6. 智能组卷入口 ====================
  // mode: 'pinyin' | 'mandarin' | 'word' | 'math' | 'mix' | 'review'
  function generateRound(mode, difficulty, wrongIds, count, masteryMap, recentIds, enabledPacks) {
    count = count || 5;
    wrongIds = wrongIds || [];
    masteryMap = masteryMap || {};
    recentIds = recentIds || [];

    var pyAll = getPool("pinyin", enabledPacks);
    var mnAll = getPool("mandarin_en", enabledPacks);
    var wdAll = getPool("word", enabledPacks);
    var qaAll = getPool("custom_qa", enabledPacks);

    var result = [];
    var usedBase = {};
    var usedMathExpr = {};
    var wrongSet = {};
    var recentSet = {};
    var i;
    for (i = 0; i < wrongIds.length; i++) wrongSet[wrongIds[i]] = true;
    for (i = 0; i < recentIds.length; i++) recentSet[recentIds[i]] = true;

    function filterByLevel(list, maxLv) {
      var out = [];
      for (var k = 0; k < list.length; k++) {
        if ((list[k].level || 1) <= maxLv) out.push(list[k]);
      }
      return out.length > 0 ? out : list;
    }

    // 错题复习
    if (mode === "review" && wrongIds.length > 0) {
      var rev = shuffle(wrongIds);
      for (var r = 0; r < rev.length && result.length < count; r++) {
        var wid = rev[r];
        var found = null;
        var k;
        for (k = 0; k < pyAll.length && !found; k++) {
          if (pyAll[k].id === wid) found = buildPinyinQuestion(pyAll[k], Math.random() < 0.5 ? "hanzi2py" : "py2hanzi", pyAll);
        }
        for (k = 0; k < mnAll.length && !found; k++) {
          if (mnAll[k].id === wid) found = buildMandarinQuestion(mnAll[k], Math.random() < 0.5 ? "en2hz" : "hz2py", mnAll);
        }
        for (k = 0; k < wdAll.length && !found; k++) {
          if (wdAll[k].id === wid) found = buildWordQuestion(wdAll[k], isEn() ? "spell" : (Math.random() < 0.5 ? "cn2en" : "en2cn"), wdAll);
        }
        for (k = 0; k < qaAll.length && !found; k++) {
          if (qaAll[k].id === wid) found = buildCustomQAQuestion(qaAll[k]);
        }
        if (found) {
          result.push(found);
          usedBase[wid] = true;
        }
      }
      if (result.length >= count) return result;
      mode = "mix";
    }

    var pyPool = sortPoolSmart(filterByLevel(pyAll, difficulty), difficulty, masteryMap, wrongSet, recentSet);
    var mnPool = sortPoolSmart(filterByLevel(mnAll, difficulty), difficulty, masteryMap, wrongSet, recentSet);
    var wdPool = sortPoolSmart(filterByLevel(wdAll, difficulty), difficulty, masteryMap, wrongSet, recentSet);
    var qaPool = sortPoolSmart(filterByLevel(qaAll, difficulty), difficulty, masteryMap, wrongSet, recentSet);

    var pyIdx = 0, mnIdx = 0, wdIdx = 0, qaIdx = 0;
    var guard = 0;

    // 决定混合模式下的可用赛道
    var mixTracks = [];
    if (isEn()) {
      if (mnPool.length >= 4) mixTracks.push("mandarin");
      if (wdPool.length >= 4) mixTracks.push("word");
      mixTracks.push("math");
      if (qaPool.length > 0) mixTracks.push("trivia");
      if (pyPool.length >= 4 && mnPool.length < 4) mixTracks.push("pinyin");
    } else {
      if (pyPool.length >= 4) mixTracks.push("pinyin");
      if (wdPool.length >= 4) mixTracks.push("word");
      mixTracks.push("math");
      if (qaPool.length > 0) mixTracks.push("trivia");
      if (mnPool.length >= 4) mixTracks.push("mandarin");
    }
    if (mixTracks.length === 0) mixTracks = ["math"];

    while (result.length < count && guard < count * 8) {
      guard++;
      var domain = mode;
      if (mode === "mix") {
        domain = mixTracks[result.length % mixTracks.length];
      }

      if (domain === "pinyin" && pyPool.length >= 4) {
        if (pyIdx >= pyPool.length) pyIdx = 0;
        var pItem = pyPool[pyIdx++];
        if (usedBase[pItem.id] && result.length < pyPool.length) continue;
        usedBase[pItem.id] = true;
        var pr = Math.random();
        var pSub = (pItem.parts && pr < 0.34) ? "train" : (pr < 0.68 ? "py2hanzi" : "hanzi2py");
        result.push(buildPinyinQuestion(pItem, pSub, pyAll));
      } else if (domain === "mandarin" && mnPool.length >= 4) {
        if (mnIdx >= mnPool.length) mnIdx = 0;
        var mItem = mnPool[mnIdx++];
        if (usedBase[mItem.id] && result.length < mnPool.length) continue;
        usedBase[mItem.id] = true;
        var mr = Math.random();
        var mSub = mr < 0.36 ? "en2hz" : (mr < 0.72 ? "hz2py" : "hz2en");
        result.push(buildMandarinQuestion(mItem, mSub, mnAll));
      } else if (domain === "word" && wdPool.length >= 4) {
        if (wdIdx >= wdPool.length) wdIdx = 0;
        var wItem = wdPool[wdIdx++];
        if (usedBase[wItem.id] && result.length < wdPool.length) continue;
        usedBase[wItem.id] = true;
        var wr = Math.random();
        var wSub;
        if (isEn()) {
          wSub = wr < 0.45 ? "spell" : (wr < 0.80 ? "phonics" : "cn2en");
        } else {
          wSub = wr < 0.35 ? "cn2en" : (wr < 0.65 ? "en2cn" : (wr < 0.85 ? "spell" : "phonics"));
        }
        result.push(buildWordQuestion(wItem, wSub, wdAll));
      } else if ((domain === "trivia" || domain === "custom_qa") && qaPool.length > 0) {
        if (qaIdx >= qaPool.length) qaIdx = 0;
        var qItem = qaPool[qaIdx++];
        if (usedBase[qItem.id] && result.length < qaPool.length) continue;
        usedBase[qItem.id] = true;
        result.push(buildCustomQAQuestion(qItem));
      } else {
        result.push(buildMathQuestion(difficulty, usedMathExpr));
      }
    }

    return result;
  }

  return {
    getPool: getPool,
    generateRound: generateRound
  };
})();
