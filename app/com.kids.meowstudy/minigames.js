/* =========================================================
 * MeowStudy v6.0 - 高难进阶趣味答题引擎 & 36 种花魔法花园数据
 * 严格 ES5 语法，零现代 Emoji：
 *   1. 36 种花朵（普通4滴 / 珍稀6滴 / 传说8滴，总需192滴水）
 *   2. 滴答小闹钟（1星刻钟 / 2星5分+陷阱小时 / 3星1分精读+时间推算）
 *   3. 珍珠找规律（等差 / 递增差 / 翻倍 / 斐波那契 / 双轨交替 / 平方）
 *   4. 猫咪甜品屋（多件连加 / 乘法算账 / 20与50元找零 / 双语点单）
 *   5. 猫爪翻翻乐（8 / 10 / 12 张牌，含乘法口诀与反义词配对）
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

  // ==================== 1. 动物闺蜜、甜品食谱与 36 种花 ====================
  var FRIENDS = [
    { id: "bunny",     name: { zh: "垂耳小兔", en: "Lop Bunny" },       unlockAt: 10,  desc: { zh: "答对 10 题", en: "10 OK" } },
    { id: "butterfly", name: { zh: "花仙小蝶", en: "Fairy Butterfly" }, unlockAt: 35,  desc: { zh: "答对 35 题", en: "35 OK" } },
    { id: "unicorn",   name: { zh: "小独角兽", en: "Baby Unicorn" },    unlockAt: 80,  desc: { zh: "答对 80 题", en: "80 OK" } },
    { id: "squirrel",  name: { zh: "松鼠妹妹", en: "Miss Squirrel" },   unlockAt: 150, desc: { zh: "答对 150 题", en: "150 OK" } }
  ];

  var DESSERTS = [
    { id: "strawberry_cake", zh: "草莓蛋糕", py: "cǎo méi dàn gāo",    en: "Strawberry Cake", price: 6 },
    { id: "macaron",         zh: "马卡龙",   py: "mǎ kǎ lóng",         en: "Magic Macaron",   price: 4 },
    { id: "milkshake",       zh: "香甜奶昔", py: "xiāng tián nǎi xī",  en: "Sweet Milkshake", price: 5 },
    { id: "donut",           zh: "甜甜圈",   py: "tián tián quān",     en: "Sugar Donut",     price: 3 },
    { id: "pudding",         zh: "焦糖布丁", py: "jiāo táng bù dīng",  en: "Caramel Pudding", price: 5 },
    { id: "cupcake",         zh: "纸杯蛋糕", py: "zhǐ bēi dàn gāo",    en: "Berry Cupcake",   price: 6 },
    { id: "cookie",          zh: "星星饼干", py: "xīng xing bǐng gān", en: "Star Cookie",     price: 4 },
    { id: "icecream",        zh: "冰淇淋",   py: "bīng qí lín",        en: "Ice Cream",       price: 7 },
    { id: "crepe",           zh: "可丽饼",   py: "kě lì bǐng",         en: "Fruit Crepe",     price: 8 },
    { id: "tart",            zh: "苹果小挞", py: "píng guǒ tǎ",        en: "Apple Tart",      price: 6 },
    { id: "waffle",          zh: "华夫饼",   py: "huá fū bǐng",        en: "Honey Waffle",    price: 7 },
    { id: "matcha_roll",     zh: "蛋糕卷",   py: "dàn gāo juǎn",       en: "Cream Roll",      price: 9 }
  ];

  // 36 种花朵：18 种普通(4滴/+2鱼) + 12 种珍稀(6滴/+4鱼) + 6 种传说(8滴/+6鱼) = 共 192 滴水
  var RAW_FLOWERS = [
    // ★ 普通花房 (18种 · 需 4 滴水)
    ["rose",          1, "粉色玫瑰", "Rose",           "香香的公主花！",   "Sweet princess bloom!"],
    ["sunflower",     1, "向日葵",   "Sunflower",      "跟着太阳笑哈哈！", "Follows the bright sun!"],
    ["tulip",         1, "郁金香",   "Tulip",          "优雅的小酒杯！",   "Graceful cup flower!"],
    ["lily",          1, "小铃兰",   "Bell Lily",      "风吹叮咚响！",     "Tiny ringing bells!"],
    ["strawberry",    1, "草莓花",   "Strawberry",     "开白花结草莓！",   "Grows sweet berries!"],
    ["sakura",        1, "粉樱花",   "Sakura",         "春天飘樱花雨！",   "Spring cherry petals!"],
    ["daisy",         1, "小雏菊",   "Daisy",          "阳光小笑脸！",     "Sunny little smile!"],
    ["morningglory",  1, "牵牛花",   "Morning Glory",  "早上吹小喇叭！",   "Morning trumpet!"],
    ["dandelion",     1, "蒲公英",   "Dandelion",      "乘风去旅行！",     "Flies with the wind!"],
    ["clover",        1, "四叶草",   "Clover",         "带来好运气！",     "Brings good luck!"],
    ["carnation",     1, "康乃馨",   "Carnation",      "送妈妈爱心花！",   "Sweet gift for Mom!"],
    ["lavender",      1, "薰衣草",   "Lavender",       "闻着睡得香！",     "Calming sweet scent!"],
    ["jasmine",       1, "茉莉花",   "Jasmine",        "洁白好清香！",     "Pure fragrant bloom!"],
    ["peachblossom",  1, "粉桃花",   "Peach Blossom",  "春暖桃花开！",     "Warm spring bloom!"],
    ["pearblossom",   1, "白梨花",   "Pear Blossom",   "像雪一样洁白！",   "Pure as spring snow!"],
    ["portulaca",     1, "太阳花",   "Sun Rose",       "见阳光就盛开！",   "Opens in bright sun!"],
    ["violet",        1, "紫罗兰",   "Violet",         "精致小蝴蝶瓣！",   "Delicate petals!"],
    ["forgetmenot",   1, "勿忘我",   "Forget-Me-Not",  "友谊长存花！",     "True friend bloom!"],

    // ★★ 珍稀花房 (12种 · 需 6 滴水)
    ["lotus",         2, "池塘荷花", "Lotus",          "出淤泥而不染！",   "Pure pond blossom!"],
    ["hyacinth",      2, "风信子",   "Hyacinth",       "饱满花铃塔！",     "Fluffy bell tower!"],
    ["hydrangea",     2, "绣球花",   "Hydrangea",      "小花抱成大球！",   "Big blossom ball!"],
    ["osmanthus",     2, "金桂花",   "Osmanthus",      "十里飘秋香！",     "Sweet autumn scent!"],
    ["plum",          2, "傲雪梅花", "Plum Blossom",   "凌寒独自开！",     "Blooms in cold snow!"],
    ["daffodil",      2, "凌波水仙", "Daffodil",       "水中花仙子！",     "Water fairy flower!"],
    ["cactus",        2, "仙人掌花", "Cactus Bloom",   "沙漠勇敢之花！",   "Brave desert flower!"],
    ["gardenia",      2, "白栀子花", "Gardenia",       "夏日清香玉瓣！",   "Fragrant summer gem!"],
    ["bluebell",      2, "蓝风铃",   "Bluebell",       "森林小风铃！",     "Forest fairy bells!"],
    ["poppy",         2, "虞美人",   "Poppy",          "随风翩翩起舞！",   "Dances in the breeze!"],
    ["cornflower",    2, "矢车菊",   "Cornflower",     "星星锯齿花冠！",   "Starry spiky petals!"],
    ["chrysanthemum", 2, "秋日菊花", "Chrysanthemum",  "霜降怒放金菊！",   "Brave autumn bloom!"],

    // ★★★ 传说花房 (6种 · 需 8 滴水)
    ["orchid",        3, "蝴蝶兰",   "Orchid",         "翩翩蝴蝶仙子！",   "Butterfly fairy!"],
    ["peony",         3, "富贵牡丹", "Royal Peony",    "百花之王盛放！",   "King of all flowers!"],
    ["waterlily",     3, "月光睡莲", "Water Lily",     "静谧湖面星光！",   "Moonlit pond jewel!"],
    ["callalily",     3, "白马蹄莲", "Calla Lily",     "高雅纯洁花冠！",   "Elegant royal cone!"],
    ["wisteria",      3, "紫藤花瀑", "Wisteria",       "梦幻紫色花帘！",   "Dreamy flower falls!"],
    ["starflower",    3, "星辰皇冠", "Star Crown",     "传说满星奇迹花！", "Legendary star bloom!"]
  ];

  var FLOWERS = [];
  for (var fi = 0; fi < RAW_FLOWERS.length; fi++) {
    var rf = RAW_FLOWERS[fi];
    var rLv = rf[1];
    FLOWERS.push({
      id: rf[0],
      rarity: rLv,
      needWater: rLv === 1 ? 4 : (rLv === 2 ? 6 : 8),
      rewardFish: rLv === 1 ? 2 : (rLv === 2 ? 4 : 6),
      name: { zh: rf[2], en: rf[3] },
      shortTip: { zh: rf[4], en: rf[5] }
    });
  }

  // ==================== 2. 猫咪甜品屋进阶出题 ====================
  function generateCafeOrder(difficulty) {
    var guest = FRIENDS[randInt(0, FRIENDS.length - 1)];
    var target = DESSERTS[randInt(0, DESSERTS.length - 1)];
    var payChance = difficulty === 1 ? 0.45 : (difficulty === 2 ? 0.65 : 0.78);
    var isPayMode = Math.random() < payChance;

    if (isPayMode) {
      var second = DESSERTS[randInt(0, DESSERTS.length - 1)];
      var ans, promptZh, promptEn, expZh, expEn, cardText;

      if (difficulty === 3) {
        var r3 = Math.random();
        if (r3 < 0.5) {
          // 乘法 + 加法组合算账（买 N 份同款 + 1 份配餐）
          var qty = randInt(2, 5);
          ans = qty * target.price + second.price;
          cardText = qty + "×" + target.price + " + " + second.price + " = ?";
          promptZh = qty + "份" + target.zh + "(" + target.price + ") + 1份" + second.zh + "(" + second.price + ")共几鱼？";
          promptEn = qty + "×" + target.en + "(" + target.price + ") + " + second.en + "(" + second.price + ")?";
          expZh = qty + "×" + target.price + "=" + (qty * target.price) + ", +" + second.price + "=" + ans;
          expEn = qty + "×" + target.price + "+" + second.price + " = " + ans;
        } else {
          // 付 50 鱼干买多份找零
          var qty2 = randInt(2, 4);
          var cost = qty2 * target.price + second.price;
          var pay50 = cost <= 20 ? 20 : 50;
          ans = pay50 - cost;
          cardText = pay50 + " - (" + qty2 + "×" + target.price + "+" + second.price + ")";
          promptZh = "共买 " + cost + " 鱼干，付 " + pay50 + " 鱼干，找回几？";
          promptEn = "Cost " + cost + ", paid " + pay50 + ". Change?";
          expZh = pay50 + " - " + cost + " = " + ans;
          expEn = pay50 + " - " + cost + " = " + ans;
        }
      } else if (difficulty === 2) {
        var third = DESSERTS[randInt(0, DESSERTS.length - 1)];
        if (Math.random() < 0.5) {
          // 3 件连加
          ans = target.price + second.price + third.price;
          cardText = target.price + " + " + second.price + " + " + third.price + " = ?";
          promptZh = "三样甜品一共多少鱼干？";
          promptEn = "Total for 3 treats?";
          expZh = target.price + "+" + second.price + "+" + third.price + " = " + ans;
          expEn = target.price + "+" + second.price + "+" + third.price + " = " + ans;
        } else {
          // 付 20 找零
          var tot2 = target.price + second.price;
          var pay20 = 20;
          ans = pay20 - tot2;
          cardText = "20 - (" + target.price + " + " + second.price + ")";
          promptZh = target.zh + "(" + target.price + ")+" + second.zh + "(" + second.price + ")，付20找几？";
          promptEn = "Total " + tot2 + ", paid 20. Change?";
          expZh = "20 - " + tot2 + " = " + ans;
          expEn = "20 - " + tot2 + " = " + ans;
        }
      } else {
        ans = target.price + second.price;
        cardText = target.price + " + " + second.price + " = ?";
        promptZh = target.zh + "(" + target.price + ") + " + second.zh + "(" + second.price + ") = ?";
        promptEn = target.en + "(" + target.price + ") + " + second.en + "(" + second.price + ")?";
        expZh = target.price + " + " + second.price + " = " + ans;
        expEn = target.price + " + " + second.price + " = " + ans;
      }

      var mOpts = [ans];
      var deltas = shuffle([-2, -1, 1, 2, 3, -3, 4, -4, 5, 10, -10]);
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

    // 点单匹配模式
    var pool = shuffle(DESSERTS);
    var wrongs = [];
    for (var wi = 0; wi < pool.length && wrongs.length < 3; wi++) {
      if (pool[wi].id !== target.id) wrongs.push(pool[wi]);
    }
    var opts = [target.zh];
    var orderText, guideText;
    if (isEn()) {
      orderText = Math.random() < 0.5 ? target.py : target.en;
      guideText = orderText === target.py ? "Pick the dessert:" : "Chinese menu name:";
      opts = [orderText === target.py ? target.en : target.zh];
      for (wi = 0; wi < wrongs.length; wi++) opts.push(orderText === target.py ? wrongs[wi].en : wrongs[wi].zh);
    } else {
      if (Math.random() < 0.5) {
        orderText = target.py;
        guideText = "拼一拼，客人要吃什么？";
      } else {
        orderText = target.en;
        guideText = "英文点单，选出甜品：";
      }
      opts = [target.zh];
      for (wi = 0; wi < wrongs.length; wi++) opts.push(wrongs[wi].zh);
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

  // ==================== 3. 翻翻乐记忆配对 (8 / 10 / 12 张牌) ====================
  var ANTONYM_PAIRS = [
    ["温暖", "寒冷"], ["勇敢", "胆小"], ["仔细", "马虎"], ["谦虚", "骄傲"],
    ["节约", "浪费"], ["光滑", "粗糙"], ["宽阔", "狭窄"], ["熟悉", "陌生"],
    ["清晰", "模糊"], ["安全", "危险"], ["勤劳", "懒惰"], ["笔直", "弯曲"]
  ];

  function generateMemoryDeck(difficulty, enabledPacks) {
    var pairCount = difficulty === 1 ? 4 : (difficulty === 2 ? 5 : 6); // 8 / 10 / 12 张牌
    var pairs = [];
    var usedText = {};

    // 1. 乘除法/口算配对（2~3 组）
    var mathGoal = difficulty === 1 ? 2 : 3;
    var guard = 0;
    while (pairs.length < mathGoal && guard < 30) {
      guard++;
      var expr, res;
      if (difficulty === 1) {
        var a1 = randInt(5, 9), b1 = randInt(4, 9);
        expr = a1 + "+" + b1;
        res = String(a1 + b1);
      } else if (difficulty === 2) {
        var a2 = randInt(2, 7), b2 = randInt(3, 9);
        expr = a2 + "×" + b2;
        res = String(a2 * b2);
      } else {
        if (Math.random() < 0.6) {
          var a3 = randInt(4, 9), b3 = randInt(4, 9);
          expr = a3 + "×" + b3;
          res = String(a3 * b3);
        } else {
          var db = randInt(3, 9), dq = randInt(4, 9);
          expr = (db * dq) + "÷" + db;
          res = String(dq);
        }
      }
      if (!usedText[expr] && !usedText[res]) {
        usedText[expr] = true; usedText[res] = true;
        pairs.push({ id: "pm_" + guard, a: expr, b: res });
      }
    }

    // 2. 反义词配对（中文模式 2/3 星）
    if (!isEn() && difficulty >= 2) {
      var shAnt = shuffle(ANTONYM_PAIRS);
      for (var ai = 0; ai < shAnt.length && pairs.length < pairCount - 1; ai++) {
        if (!usedText[shAnt[ai][0]] && !usedText[shAnt[ai][1]]) {
          usedText[shAnt[ai][0]] = true; usedText[shAnt[ai][1]] = true;
          pairs.push({ id: "pa_" + ai, a: shAnt[ai][0], b: shAnt[ai][1] });
        }
      }
    }

    // 3. 补足英语 / 汉语词库配对
    var wdItems = window.MeowPackRegistry ? shuffle(window.MeowPackRegistry.getItemsByType("word", enabledPacks)) : [];
    for (var w = 0; w < wdItems.length && pairs.length < pairCount; w++) {
      var wi = wdItems[w];
      if (!usedText[wi.word] && !usedText[wi.cn]) {
        usedText[wi.word] = true; usedText[wi.cn] = true;
        pairs.push({ id: "pw_" + wi.id, a: wi.word, b: wi.cn });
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

  // ==================== 4. 穿珠子找规律（全面加难） ====================
  var BEAD_SHAPES = ["star", "heart", "diamond", "circle", "moon", "flower"];
  var BEAD_NAMES = {
    star: { zh: "星星", en: "Star" },
    heart: { zh: "爱心", en: "Heart" },
    diamond: { zh: "菱形", en: "Diamond" },
    circle: { zh: "圆珠", en: "Circle" },
    moon: { zh: "月亮", en: "Moon" },
    flower: { zh: "花朵", en: "Flower" }
  };

  function buildNumPatternOpts(ansNum, stepHint) {
    var nOpts = [ansNum];
    var ds = shuffle([-(stepHint || 2), (stepHint || 2), -1, 1, -2, 2, 3, -3, 4, -4, 5]);
    for (var i = 0; i < ds.length && nOpts.length < 4; i++) {
      var c = ansNum + ds[i];
      if (c >= 0 && nOpts.indexOf(c) < 0) nOpts.push(c);
    }
    var fb = 1;
    while (nOpts.length < 4) {
      if (nOpts.indexOf(ansNum + fb) < 0) nOpts.push(ansNum + fb);
      fb++;
    }
    var out = [];
    for (var j = 0; j < nOpts.length; j++) out.push(String(nOpts[j]));
    return shuffle(out);
  }

  function generatePatternQuestion(difficulty) {
    // 1 星：35% 进阶图形 + 65% 等差数列；2/3 星：25% 复杂图形 + 75% 高阶奥数数列
    var shapeProb = difficulty === 1 ? 0.35 : 0.22;
    if (Math.random() < shapeProb) {
      var pool = shuffle(BEAD_SHAPES);
      var A = pool[0], B = pool[1], C = pool[2], D = pool[3];
      var seq, missIdx, ansShape, tipZh, tipEn;

      if (difficulty === 1) {
        seq = Math.random() < 0.5 ? [A, B, C, A, B, C] : [A, A, B, B, A, A];
        missIdx = randInt(3, 5);
        tipZh = seq[0] === seq[1] ? "两两重复：A-A-B-B" : "三珠循环：A-B-C";
        tipEn = "Watch the repeating block!";
      } else if (difficulty === 2) {
        seq = [A, B, A, C, A, B, A, C];
        missIdx = randInt(4, 7);
        tipZh = "四珠循环：A-B-A-C";
        tipEn = "4-bead cycle: A-B-A-C!";
      } else {
        // 递增个数图形：A B A A B A A A B (取前7个)
        seq = [A, B, A, A, B, A, A];
        missIdx = randInt(3, 6);
        tipZh = "A的数量每次多1个：A, B, AA, B, AAA";
        tipEn = "Growing count: A, B, AA, B, AAA!";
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
        explain: isEn() ? tipEn : tipZh
      };
    }

    var numSeq = [], ansNum, mIdx, expZh, expEn, stepHint = 2;
    var i;

    if (difficulty === 1) {
      // 等差 ±2, ±3, ±4
      var st1 = randInt(2, 4);
      var desc1 = Math.random() < 0.4;
      var s1 = desc1 ? (st1 * 5 + randInt(3, 8)) : randInt(2, 9);
      for (i = 0; i < 6; i++) numSeq.push(desc1 ? (s1 - i * st1) : (s1 + i * st1));
      mIdx = randInt(3, 5);
      ansNum = numSeq[mIdx];
      numSeq[mIdx] = "?";
      stepHint = st1;
      expZh = "每次" + (desc1 ? "减 " : "加 ") + st1 + " -> " + ansNum;
      expEn = (desc1 ? "-" : "+") + st1 + " each step -> " + ansNum;
    } else if (difficulty === 2) {
      var r2 = Math.random();
      if (r2 < 0.5) {
        // 递增差值数列：+1, +2, +3, +4, +5
        var base = randInt(1, 5);
        var cur = base;
        numSeq.push(cur);
        for (i = 1; i <= 5; i++) {
          cur += i;
          numSeq.push(cur);
        }
        mIdx = randInt(4, 5);
        ansNum = numSeq[mIdx];
        numSeq[mIdx] = "?";
        stepHint = 3;
        expZh = "差值递增：+1, +2, +3, +4, +5 -> " + ansNum;
        expEn = "Differences grow +1,+2,+3,+4,+5 -> " + ansNum;
      } else if (r2 < 0.8) {
        // 翻倍数列：×2
        var b2 = randInt(1, 3);
        for (i = 0; i < 5; i++) numSeq.push(b2 * Math.pow(2, i));
        mIdx = randInt(3, 4);
        ansNum = numSeq[mIdx];
        numSeq[mIdx] = "?";
        stepHint = 4;
        expZh = "后一个数是前一个数的 2 倍 -> " + ansNum;
        expEn = "Multiply by 2 each time -> " + ansNum;
      } else {
        // 大步长倒序减法（-6 / -7 / -8）
        var d2 = randInt(6, 9);
        var start2 = d2 * 6 + randInt(2, 9);
        for (i = 0; i < 6; i++) numSeq.push(start2 - i * d2);
        mIdx = randInt(3, 5);
        ansNum = numSeq[mIdx];
        numSeq[mIdx] = "?";
        stepHint = d2;
        expZh = "每次减 " + d2 + " -> " + ansNum;
        expEn = "Subtract " + d2 + " each time -> " + ansNum;
      }
    } else {
      // 3 星硬核：斐波那契 / 双轨交替 / 平方数列
      var r3 = Math.random();
      if (r3 < 0.4) {
        // 斐波那契：前两项相加等于后一项
        var f1 = randInt(1, 3), f2 = randInt(1, 4);
        numSeq = [f1, f2];
        for (i = 2; i < 6; i++) numSeq.push(numSeq[i - 1] + numSeq[i - 2]);
        mIdx = 5;
        ansNum = numSeq[mIdx];
        numSeq[mIdx] = "?";
        stepHint = 3;
        expZh = "前两数之和：" + numSeq[3] + "+" + numSeq[4] + " = " + ansNum;
        expEn = "Sum of previous two: " + numSeq[3] + "+" + numSeq[4] + " = " + ansNum;
      } else if (r3 < 0.75) {
        // 双轨交替数列：奇位递增，偶位递减
        var oddS = randInt(2, 6), oddStep = randInt(2, 4);
        var evenS = randInt(18, 25), evenStep = randInt(2, 3);
        numSeq = [oddS, evenS, oddS + oddStep, evenS - evenStep, oddS + oddStep * 2, evenS - evenStep * 2];
        mIdx = randInt(4, 5);
        ansNum = numSeq[mIdx];
        numSeq[mIdx] = "?";
        stepHint = 2;
        expZh = "隔位看规律：单数位+" + oddStep + "，双数位-" + evenStep + " -> " + ansNum;
        expEn = "Two interleaved sequences -> " + ansNum;
      } else {
        // 平方数列：1, 4, 9, 16, 25, 36 或偏移平方
        var off = randInt(0, 2);
        for (i = 1; i <= 6; i++) numSeq.push(i * i + off);
        mIdx = randInt(4, 5);
        ansNum = numSeq[mIdx];
        numSeq[mIdx] = "?";
        stepHint = 5;
        expZh = off === 0 ? ("平方数 1×1, 2×2, 3×3... -> " + ansNum) : ("差值 +3,+5,+7,+9,+11 -> " + ansNum);
        expEn = "Square pattern -> " + ansNum;
      }
    }

    return {
      kind: "number",
      seq: numSeq,
      answer: String(ansNum),
      answerLabel: String(ansNum),
      options: buildNumPatternOpts(ansNum, stepHint),
      explain: isEn() ? expEn : expZh
    };
  }

  // ==================== 5. 硬核三档「滴答小闹钟」 ====================
  function formatTime(h, m) {
    var hh = ((h - 1) % 12 + 12) % 12 + 1;
    var mm = ((m % 60) + 60) % 60;
    return hh + ":" + (mm < 10 ? "0" + mm : String(mm));
  }

  function addMinutes(h, m, delta) {
    var total = ((h % 12) * 60 + m + delta) % 720;
    if (total < 0) total += 720;
    var nh = Math.floor(total / 60);
    if (nh === 0) nh = 12;
    var nm = total % 60;
    return { hour: nh, minute: nm, str: formatTime(nh, nm) };
  }

  function generateClockQuestion(difficulty) {
    var hour = randInt(1, 12);
    var minute = 0;
    var ans = "";
    var opts = [];
    var guideZh = "现在表盘上是几点？";
    var guideEn = "What time is shown?";
    var tipZh = "";
    var tipEn = "";

    function pushUnique(str) {
      if (opts.indexOf(str) < 0) opts.push(str);
    }

    if (difficulty === 1) {
      // ★ 1 星：整点 + 半点 + 15分 + 45分，强制同小时不同分干扰项！
      var qMins = [0, 15, 30, 45];
      minute = qMins[randInt(0, 3)];
      ans = formatTime(hour, minute);
      opts.push(ans);
      var sameHourOthers = shuffle(qMins);
      for (var i = 0; i < sameHourOthers.length && opts.length < 3; i++) {
        pushUnique(formatTime(hour, sameHourOthers[i]));
      }
      // 第 4 个干扰项放邻近小时同分钟（防只看分针不看时针！）
      pushUnique(formatTime(hour + (minute >= 30 ? 1 : -1), minute));
      while (opts.length < 4) pushUnique(formatTime(randInt(1, 12), qMins[randInt(0, 3)]));

      tipZh = "时针指 " + hour + "，分针指 " + (minute === 0 ? "12(00分)" : (minute / 5 + "(" + minute + "分)")) + " -> " + ans;
      tipEn = "Hour " + hour + ", min " + (minute < 10 ? "0" + minute : minute) + " -> " + ans;
    } else if (difficulty === 2) {
      // ★★ 2 星：全部 5 分钟刻度 + 经典陷阱选项（假整点小时+1 / 把刻度当分钟 / ±5分）
      var fiveMins = [5, 10, 15, 20, 25, 35, 40, 45, 50, 55];
      minute = fiveMins[randInt(0, fiveMins.length - 1)];
      ans = formatTime(hour, minute);
      opts.push(ans);

      // 经典陷阱 1：当分钟 >= 35 时，短针极靠近 hour+1，孩子最常误看成 hour+1！
      if (minute >= 35) pushUnique(formatTime(hour + 1, minute));
      else pushUnique(formatTime(hour - 1, minute));

      // 经典陷阱 2：±5 分钟邻近刻度
      pushUnique(addMinutes(hour, minute, 5).str);
      pushUnique(addMinutes(hour, minute, -5).str);

      // 经典陷阱 3：把刻度数字错当成整小时或错读分钟
      if (opts.length < 4) pushUnique(formatTime(hour, (minute + 10) % 60));
      while (opts.length < 4) pushUnique(formatTime(hour, fiveMins[randInt(0, fiveMins.length - 1)]));

      tipZh = "短针刚过 " + hour + " 未到 " + (hour === 12 ? 1 : hour + 1) + "，长针指 " + (minute / 5) + "（" + minute + "分）-> " + ans;
      tipEn = "Past " + hour + ", long hand on " + (minute / 5) + " (" + minute + "m) -> " + ans;
    } else {
      // ★★★ 3 星硬核：50% 任意 1 分钟精读，50% 时间经过/倒推跨小时应用题！
      if (Math.random() < 0.5) {
        // 1 分钟精读（避开整 5 分，必须数 60 格细刻度！）
        do { minute = randInt(1, 59); } while (minute % 5 === 0);
        ans = formatTime(hour, minute);
        guideZh = "精确数刻度，现在是几时几分？";
        guideEn = "Count every minute tick carefully!";
        opts.push(ans);

        // 高仿真邻近陷阱：±1分、±2分、±5分 或 小时+1（当分钟>45）
        if (minute >= 45) pushUnique(formatTime(hour + 1, minute));
        pushUnique(addMinutes(hour, minute, 1).str);
        pushUnique(addMinutes(hour, minute, -1).str);
        pushUnique(addMinutes(hour, minute, 2).str);
        pushUnique(addMinutes(hour, minute, -2).str);
        opts = opts.slice(0, 4);

        tipZh = "短针过 " + hour + "，细数刻度是 " + minute + " 分 -> " + ans;
        tipEn = "Exact minute tick is " + (minute < 10 ? "0" + minute : minute) + " -> " + ans;
      } else {
        // 时间推算应用题（看表盘再加/减 15~45 分钟，经常跨整点！）
        var baseMins = [10, 15, 20, 25, 35, 40, 45, 50, 55];
        minute = baseMins[randInt(0, baseMins.length - 1)];
        var deltas = [15, 20, 25, 30, 35, 45];
        var dMin = deltas[randInt(0, deltas.length - 1)];
        var isAfter = Math.random() < 0.65;
        var res = addMinutes(hour, minute, isAfter ? dMin : -dMin);
        ans = res.str;
        var curStr = formatTime(hour, minute);

        if (isAfter) {
          guideZh = "再过 " + dMin + " 分钟是几点？";
          guideEn = "What time in " + dMin + " minutes?";
          tipZh = "表盘是 " + curStr + "，再过 " + dMin + " 分 -> " + ans;
          tipEn = curStr + " + " + dMin + "m = " + ans;
        } else {
          guideZh = dMin + " 分钟前是几点？";
          guideEn = "What time was " + dMin + " min ago?";
          tipZh = "表盘是 " + curStr + "，往前退 " + dMin + " 分 -> " + ans;
          tipEn = curStr + " - " + dMin + "m = " + ans;
        }

        opts.push(ans);
        // 陷阱项：忘了跨小时、加减反了、或差 ±5/±10 分
        pushUnique(addMinutes(hour, minute, isAfter ? -dMin : dMin).str);
        pushUnique(addMinutes(res.hour, res.minute, 5).str);
        pushUnique(addMinutes(res.hour, res.minute, -5).str);
        pushUnique(addMinutes(res.hour, res.minute, 10).str);
        opts = opts.slice(0, 4);
      }
    }

    return {
      hour: hour,
      minute: minute,
      guide: isEn() ? guideEn : guideZh,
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
