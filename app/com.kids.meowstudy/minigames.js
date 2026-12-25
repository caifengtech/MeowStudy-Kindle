/* =========================================================
 * MeowStudy v5.0 - 趣味答题小游戏与 15 种魔法花园图鉴引擎
 * 包含：
 *   1. 猫咪甜品屋 (12 种甜品食谱 + 点单/算账答题)
 *   2. 猫爪翻翻乐记忆配对 (6/8 张卡牌)
 *   3. 公主手链穿珠子找规律 (图形规律 + 数字规律)
 *   4. 滴答小闹钟 (整点 / 半点 / 刻钟认读)
 *   5. 15 种魔法花园花朵 + 4 位动物闺蜜资料（无长篇阅读）
 * 严格 ES5 语法，零现代 Emoji
 * ========================================================= */

window.MeowMini = (function () {
  function isEn() {
    return window.MeowI18n && window.MeowI18n.getLang() === "en";
  }

  function P(obj) {
    return window.MeowI18n ? window.MeowI18n.pick(obj) : (typeof obj === "string" ? obj : "");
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

  // ==================== 1. 动物闺蜜、甜品食谱与 15 种花 ====================
  var FRIENDS = [
    { id: "bunny",     name: { zh: "垂耳小兔", en: "Lop Bunny" },       unlockAt: 5,  desc: { zh: "答对 5 题解锁", en: "5 correct" } },
    { id: "butterfly", name: { zh: "花仙小蝶", en: "Fairy Butterfly" }, unlockAt: 20, desc: { zh: "答对 20 题解锁", en: "20 correct" } },
    { id: "unicorn",   name: { zh: "小独角兽", en: "Baby Unicorn" },    unlockAt: 45, desc: { zh: "答对 45 题解锁", en: "45 correct" } },
    { id: "squirrel",  name: { zh: "松鼠妹妹", en: "Miss Squirrel" },   unlockAt: 80, desc: { zh: "答对 80 题解锁", en: "80 correct" } }
  ];

  var DESSERTS = [
    { id: "strawberry_cake", zh: "草莓蛋糕",   py: "cǎo méi dàn gāo",   en: "Strawberry Cake", price: 4 },
    { id: "macaron",         zh: "马卡龙",     py: "mǎ kǎ lóng",        en: "Magic Macaron",   price: 3 },
    { id: "milkshake",       zh: "香甜奶昔",   py: "xiāng tián nǎi xī", en: "Sweet Milkshake", price: 3 },
    { id: "donut",           zh: "甜甜圈",     py: "tián tián quān",    en: "Sugar Donut",     price: 2 },
    { id: "pudding",         zh: "焦糖布丁",   py: "jiāo táng bù dīng", en: "Caramel Pudding", price: 3 },
    { id: "cupcake",         zh: "纸杯蛋糕",   py: "zhǐ bēi dàn gāo",   en: "Berry Cupcake",   price: 4 },
    { id: "cookie",          zh: "星星饼干",   py: "xīng xing bǐng gān",en: "Star Cookie",     price: 2 },
    { id: "icecream",        zh: "冰淇淋",     py: "bīng qí lín",       en: "Ice Cream",       price: 5 },
    { id: "crepe",           zh: "可丽饼",     py: "kě lì bǐng",        en: "Fruit Crepe",     price: 5 },
    { id: "tart",            zh: "苹果小挞",   py: "píng guǒ tǎ",       en: "Apple Tart",      price: 4 },
    { id: "waffle",          zh: "华夫饼",     py: "huá fū bǐng",       en: "Honey Waffle",    price: 5 },
    { id: "matcha_roll",     zh: "蛋糕卷",     py: "dàn gāo juǎn",      en: "Cream Roll",      price: 6 }
  ];

  // 15 种精致魔法花园花朵（简洁短句，无长篇阅读）
  var FLOWERS = [
    { id: "rose",         name: { zh: "粉色玫瑰", en: "Rose" },           shortTip: { zh: "香香的公主花！", en: "Sweet princess bloom!" } },
    { id: "sunflower",    name: { zh: "向日葵",   en: "Sunflower" },      shortTip: { zh: "跟着太阳笑哈哈！", en: "Follows the bright sun!" } },
    { id: "tulip",        name: { zh: "郁金香",   en: "Tulip" },          shortTip: { zh: "像优雅的小酒杯！", en: "Looks like a tiny cup!" } },
    { id: "lily",         name: { zh: "小铃兰",   en: "Bell Lily" },      shortTip: { zh: "风吹铃铛叮咚响！", en: "Tiny ringing bells!" } },
    { id: "strawberry",   name: { zh: "草莓花",   en: "Strawberry" },     shortTip: { zh: "开白花结红草莓！", en: "Blooms into sweet berries!" } },
    { id: "sakura",       name: { zh: "粉樱花",   en: "Sakura" },         shortTip: { zh: "春天飘落樱花雨！", en: "Spring cherry petals!" } },
    { id: "lotus",        name: { zh: "小荷花",   en: "Lotus" },          shortTip: { zh: "盛开在清清池塘里！", en: "Blooms on quiet ponds!" } },
    { id: "carnation",    name: { zh: "康乃馨",   en: "Carnation" },      shortTip: { zh: "送给妈妈的爱心花！", en: "A sweet gift for Mom!" } },
    { id: "morningglory", name: { zh: "牵牛花",   en: "Morning Glory" },  shortTip: { zh: "早上吹起小喇叭！", en: "Morning trumpet bloom!" } },
    { id: "lavender",     name: { zh: "薰衣草",   en: "Lavender" },       shortTip: { zh: "闻一闻睡得好香！", en: "Calming sweet scent!" } },
    { id: "daisy",        name: { zh: "小雏菊",   en: "Daisy" },          shortTip: { zh: "阳光下的快乐花！", en: "Sunny cheerful daisy!" } },
    { id: "hyacinth",     name: { zh: "风信子",   en: "Hyacinth" },       shortTip: { zh: "圆鼓鼓的花铃塔！", en: "Fluffy flower tower!" } },
    { id: "hydrangea",    name: { zh: "绣球花",   en: "Hydrangea" },      shortTip: { zh: "好多小花抱成团！", en: "Big fluffy flower ball!" } },
    { id: "osmanthus",    name: { zh: "金桂花",   en: "Osmanthus" },      shortTip: { zh: "秋天十里飘花香！", en: "Sweet autumn perfume!" } },
    { id: "orchid",       name: { zh: "蝴蝶兰",   en: "Orchid" },         shortTip: { zh: "像飞舞的小蝴蝶！", en: "Looks like a butterfly!" } }
  ];

  // ==================== 2. 猫咪甜品屋出题 ====================
  function generateCafeOrder(difficulty) {
    var guest = FRIENDS[randInt(0, FRIENDS.length - 1)];
    var target = DESSERTS[randInt(0, DESSERTS.length - 1)];
    var isPayMode = Math.random() < 0.4;

    if (isPayMode) {
      var second = DESSERTS[randInt(0, DESSERTS.length - 1)];
      var total = target.price + second.price;
      var askChange = difficulty >= 2 && Math.random() < 0.5;
      var ans, promptZh, promptEn, expZh, expEn, cardText;

      if (askChange) {
        var pay = total <= 10 ? 10 : 20;
        ans = pay - total;
        cardText = pay + " - (" + target.price + "+" + second.price + ") = ?";
        promptZh = "共 " + total + " 鱼干，付 " + pay + " 鱼干，找回几？";
        promptEn = "Total " + total + ", paid " + pay + ". Change?";
        expZh = pay + " - " + total + " = " + ans;
        expEn = pay + " - " + total + " = " + ans;
      } else {
        ans = total;
        cardText = target.price + " + " + second.price + " = ?";
        promptZh = target.zh + "(" + target.price + ") + " + second.zh + "(" + second.price + ") = ?";
        promptEn = target.en + "(" + target.price + ") + " + second.en + "(" + second.price + ")?";
        expZh = target.price + " + " + second.price + " = " + ans;
        expEn = target.price + " + " + second.price + " = " + ans;
      }

      var mOpts = [ans];
      var deltas = shuffle([-2, -1, 1, 2, 3, -3, 4]);
      for (var i = 0; i < deltas.length && mOpts.length < 4; i++) {
        var cand = ans + deltas[i];
        if (cand >= 0 && mOpts.indexOf(cand) < 0) mOpts.push(cand);
      }
      var strOpts = [];
      for (var k = 0; k < mOpts.length; k++) strOpts.push(String(mOpts[k]));
      return {
        kind: "pay",
        guestId: guest.id,
        guestName: P(guest.name),
        dessert: target,
        orderDisplay: cardText,
        guide: isEn() ? promptEn : promptZh,
        answer: String(ans),
        options: shuffle(strOpts),
        optStyle: "pinyin",
        explain: isEn() ? expEn : expZh
      };
    }

    var pool = shuffle(DESSERTS);
    var wrongs = [];
    for (var wi = 0; wi < pool.length && wrongs.length < 3; wi++) {
      if (pool[wi].id !== target.id) wrongs.push(pool[wi]);
    }

    var opts = [target.zh];
    var orderText, guideText;
    if (isEn()) {
      if (Math.random() < 0.5) {
        orderText = target.py;
        guideText = "Pick the dessert:";
        opts = [target.en];
        for (wi = 0; wi < wrongs.length; wi++) opts.push(wrongs[wi].en);
      } else {
        orderText = target.en;
        guideText = "Chinese name:";
        opts = [target.zh];
        for (wi = 0; wi < wrongs.length; wi++) opts.push(wrongs[wi].zh);
      }
    } else {
      if (Math.random() < 0.6) {
        orderText = target.py;
        guideText = "拼一拼，客人要吃什么？";
        opts = [target.zh];
        for (wi = 0; wi < wrongs.length; wi++) opts.push(wrongs[wi].zh);
      } else {
        orderText = target.en;
        guideText = "英文点单，选出甜品：";
        opts = [target.zh];
        for (wi = 0; wi < wrongs.length; wi++) opts.push(wrongs[wi].zh);
      }
    }

    return {
      kind: "order",
      guestId: guest.id,
      guestName: P(guest.name),
      dessert: target,
      orderDisplay: orderText,
      guide: guideText,
      answer: opts[0],
      options: shuffle(opts),
      optStyle: isEn() ? "word" : "cn",
      explain: target.zh + " · " + target.py
    };
  }

  // ==================== 3. 翻翻乐记忆配对 ====================
  function generateMemoryDeck(difficulty, enabledPacks) {
    var pairCount = difficulty === 1 ? 3 : 4; // 6 张或 8 张牌
    var pairs = [];
    var usedText = {};

    var pyItems = window.MeowPackRegistry ? window.MeowPackRegistry.getItemsByType("pinyin", enabledPacks) : [];
    var mnItems = window.MeowPackRegistry ? window.MeowPackRegistry.getItemsByType("mandarin_en", enabledPacks) : [];
    var wdItems = window.MeowPackRegistry ? window.MeowPackRegistry.getItemsByType("word", enabledPacks) : [];

    var shPy = shuffle(pyItems);
    var shMn = shuffle(mnItems);
    var shWd = shuffle(wdItems);

    if (isEn() && shMn.length > 0) {
      for (var m = 0; m < shMn.length && pairs.length < pairCount - 1; m++) {
        var mi = shMn[m];
        if (!usedText[mi.hanzi] && !usedText[mi.en]) {
          usedText[mi.hanzi] = true;
          usedText[mi.en] = true;
          pairs.push({ id: "p_" + mi.id, a: mi.hanzi, b: mi.en });
        }
      }
    } else if (shPy.length > 0) {
      for (var p = 0; p < shPy.length && pairs.length < Math.min(2, pairCount - 1); p++) {
        var pi = shPy[p];
        if (pi.hanzi.length === 1 && !usedText[pi.hanzi] && !usedText[pi.pinyin]) {
          usedText[pi.hanzi] = true;
          usedText[pi.pinyin] = true;
          pairs.push({ id: "p_" + pi.id, a: pi.hanzi, b: pi.pinyin });
        }
      }
    }

    for (var w = 0; w < shWd.length && pairs.length < pairCount - 1; w++) {
      var wi = shWd[w];
      if (!usedText[wi.word] && !usedText[wi.cn]) {
        usedText[wi.word] = true;
        usedText[wi.cn] = true;
        pairs.push({ id: "p_" + wi.id, a: wi.word, b: wi.cn });
      }
    }

    var guard = 0;
    while (pairs.length < pairCount && guard < 20) {
      guard++;
      var a = randInt(2, difficulty === 1 ? 5 : 9);
      var b = randInt(1, difficulty === 1 ? 5 : 9);
      var sum = a + b;
      var expr = a + "+" + b;
      var res = String(sum);
      if (!usedText[expr] && !usedText[res]) {
        usedText[expr] = true;
        usedText[res] = true;
        pairs.push({ id: "p_math_" + guard, a: expr, b: res });
      }
    }

    var cards = [];
    for (var i = 0; i < pairs.length; i++) {
      cards.push({ uid: i * 2, pairId: pairs[i].id, text: pairs[i].a, flipped: false, matched: false });
      cards.push({ uid: i * 2 + 1, pairId: pairs[i].id, text: pairs[i].b, flipped: false, matched: false });
    }
    return {
      pairCount: pairs.length,
      cards: shuffle(cards)
    };
  }

  // ==================== 4. 穿珠子找规律 ====================
  var BEAD_SHAPES = ["star", "heart", "diamond", "circle", "moon", "flower"];
  var BEAD_NAMES = {
    star: { zh: "星星", en: "Star" },
    heart: { zh: "爱心", en: "Heart" },
    diamond: { zh: "菱形", en: "Diamond" },
    circle: { zh: "圆珠", en: "Circle" },
    moon: { zh: "月亮", en: "Moon" },
    flower: { zh: "花朵", en: "Flower" }
  };

  function generatePatternQuestion(difficulty) {
    if (Math.random() < 0.6) {
      var pool = shuffle(BEAD_SHAPES);
      var A = pool[0], B = pool[1], C = pool[2], D = pool[3];
      var seq, missIdx, ansShape, ruleTipZh, ruleTipEn;

      if (difficulty === 1) {
        seq = [A, B, A, B, A, B];
        missIdx = randInt(4, 5);
        ruleTipZh = "规律：A-B-A-B 两个轮流排";
        ruleTipEn = "Rule: A-B-A-B repeats!";
      } else if (difficulty === 2) {
        if (Math.random() < 0.5) {
          seq = [A, A, B, A, A, B];
          missIdx = randInt(3, 5);
          ruleTipZh = "规律：A-A-B 重复循环";
          ruleTipEn = "Rule: A-A-B repeats!";
        } else {
          seq = [A, B, C, A, B, C];
          missIdx = randInt(3, 5);
          ruleTipZh = "规律：A-B-C 三个轮流排";
          ruleTipEn = "Rule: A-B-C repeats!";
        }
      } else {
        seq = [A, B, C, A, B, C, A];
        missIdx = randInt(4, 6);
        ruleTipZh = "规律：A-B-C 依次循环";
        ruleTipEn = "Rule: A-B-C in order!";
      }

      ansShape = seq[missIdx];
      seq[missIdx] = "?";

      var shapeOpts = shuffle([A, B, C, D]);
      if (shapeOpts.indexOf(ansShape) < 0) shapeOpts[0] = ansShape;

      return {
        kind: "shape",
        seq: seq,
        answer: ansShape,
        answerLabel: P(BEAD_NAMES[ansShape]),
        options: shuffle(shapeOpts),
        explain: isEn() ? ruleTipEn : ruleTipZh
      };
    }

    var start = randInt(1, 5);
    var step = difficulty === 1 ? 1 : (difficulty === 2 ? 2 : randInt(2, 5));
    var desc = difficulty >= 2 && Math.random() < 0.35;
    var numSeq = [];
    var i;
    if (desc) {
      start = step * 6 + randInt(0, 4);
      for (i = 0; i < 5; i++) numSeq.push(start - i * step);
    } else {
      for (i = 0; i < 5; i++) numSeq.push(start + i * step);
    }
    var mIdx = randInt(2, 4);
    var ansNum = numSeq[mIdx];
    numSeq[mIdx] = "?";

    var nOpts = [ansNum];
    var ds = shuffle([-step, step, -1, 1, -2, 2, 3]);
    for (i = 0; i < ds.length && nOpts.length < 4; i++) {
      var c = ansNum + ds[i];
      if (c >= 0 && nOpts.indexOf(c) < 0) nOpts.push(c);
    }
    var strN = [];
    for (i = 0; i < nOpts.length; i++) strN.push(String(nOpts[i]));

    return {
      kind: "number",
      seq: numSeq,
      answer: String(ansNum),
      answerLabel: String(ansNum),
      options: shuffle(strN),
      explain: isEn()
        ? ((desc ? "-" : "+") + step + " each step -> " + ansNum)
        : ("每次" + (desc ? "减 " : "加 ") + step + "，填 " + ansNum)
    };
  }

  // ==================== 5. 滴答小闹钟 ====================
  function formatTime(h, m) {
    return h + ":" + (m < 10 ? "0" + m : String(m));
  }

  function generateClockQuestion(difficulty) {
    var hour = randInt(1, 12);
    var minute = 0;
    if (difficulty === 2) {
      minute = Math.random() < 0.6 ? 30 : 0;
    } else if (difficulty >= 3) {
      var mins = [0, 15, 30, 45];
      minute = mins[randInt(0, mins.length - 1)];
    }

    var ans = formatTime(hour, minute);
    var opts = [ans];
    var guard = 0;
    while (opts.length < 4 && guard < 30) {
      guard++;
      var wh = randInt(1, 12);
      var wm = difficulty === 1 ? 0 : (difficulty === 2 ? (Math.random() < 0.5 ? 0 : 30) : [0, 15, 30, 45][randInt(0, 3)]);
      var cand = formatTime(wh, wm);
      if (opts.indexOf(cand) < 0) opts.push(cand);
    }

    var tipZh = minute === 0
      ? ("短针指 " + hour + "，长针指 12 -> " + ans)
      : ("短针过 " + hour + "，分针 " + minute + " 分 -> " + ans);
    var tipEn = "Hour " + hour + ", min " + (minute < 10 ? "0" + minute : minute) + " -> " + ans;

    return {
      hour: hour,
      minute: minute,
      answer: ans,
      options: shuffle(opts),
      explain: isEn() ? tipEn : tipZh
    };
  }

  return {
    FRIENDS: FRIENDS,
    DESSERTS: DESSERTS,
    FLOWERS: FLOWERS,
    generateCafeOrder: generateCafeOrder,
    generateMemoryDeck: generateMemoryDeck,
    generatePatternQuestion: generatePatternQuestion,
    generateClockQuestion: generateClockQuestion
  };
})();
