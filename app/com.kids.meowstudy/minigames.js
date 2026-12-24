/* =========================================================
 * MeowStudy v4.0 - 梦幻过家家、益智小游戏、花朵图鉴与互动童话书引擎
 * 包含：
 *   1. 猫咪甜品屋 (12 种甜品食谱 + 点单/算账过家家)
 *   2. 猫爪翻翻乐记忆配对 (6/8 张卡牌)
 *   3. 公主手链穿珠子找规律 (图形规律 + 数字规律)
 *   4. 滴答小闹钟 (整点 / 半点 / 刻钟认读)
 *   5. 6 篇大字注音互动童话绘本 (边读边解谜开宝箱)
 *   6. 5 种魔法花园植物 + 4 位动物闺蜜资料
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

  // ==================== 1. 动物闺蜜与甜品食谱 ====================
  var FRIENDS = [
    { id: "bunny",     name: { zh: "垂耳小兔", en: "Lop Bunny" },       unlockAt: 5,  desc: { zh: "答对 5 题来做客", en: "5 correct answers" } },
    { id: "butterfly", name: { zh: "花仙小蝶", en: "Fairy Butterfly" }, unlockAt: 20, desc: { zh: "答对 20 题来做客", en: "20 correct answers" } },
    { id: "unicorn",   name: { zh: "小独角兽", en: "Baby Unicorn" },    unlockAt: 45, desc: { zh: "答对 45 题来做客", en: "45 correct answers" } },
    { id: "squirrel",  name: { zh: "松鼠妹妹", en: "Miss Squirrel" },   unlockAt: 80, desc: { zh: "答对 80 题来做客", en: "80 correct answers" } }
  ];

  var DESSERTS = [
    { id: "strawberry_cake", zh: "草莓蛋糕", py: "cǎo méi dàn gāo", en: "Strawberry Cake", price: 4 },
    { id: "macaron",         zh: "魔法马卡龙", py: "mǎ kǎ lóng", en: "Magic Macaron", price: 3 },
    { id: "milkshake",       zh: "香甜奶昔", py: "xiāng tián nǎi xī", en: "Sweet Milkshake", price: 3 },
    { id: "donut",           zh: "甜甜圈", py: "tián tián quān", en: "Sugar Donut", price: 2 },
    { id: "pudding",         zh: "焦糖布丁", py: "jiāo táng bù dīng", en: "Caramel Pudding", price: 3 },
    { id: "cupcake",         zh: "纸杯蛋糕", py: "zhǐ bēi dàn gāo", en: "Berry Cupcake", price: 4 },
    { id: "cookie",          zh: "星星饼干", py: "xīng xing bǐng gān", en: "Star Cookie", price: 2 },
    { id: "icecream",        zh: "冰淇淋", py: "bīng qí lín", en: "Ice Cream", price: 5 },
    { id: "crepe",           zh: "水果可丽饼", py: "kě lì bǐng", en: "Fruit Crepe", price: 5 },
    { id: "tart",            zh: "苹果小挞", py: "píng guǒ tǎ", en: "Apple Tart", price: 4 },
    { id: "waffle",          zh: "蜂蜜华夫饼", py: "huá fū bǐng", en: "Honey Waffle", price: 5 },
    { id: "matcha_roll",     zh: "抹茶蛋糕卷", py: "dàn gāo juǎn", en: "Cream Cake Roll", price: 6 }
  ];

  var FLOWERS = [
    {
      id: "rose",
      name: { zh: "粉色小玫瑰", en: "Princess Rose" },
      tip: {
        py: "méi gui huā xiāng xiāng de, huā bàn kě yǐ zuò huā chá!",
        zh: "小玫瑰香香的，玫瑰花瓣还能做成甜甜的花茶哦！",
        en: "Roses smell sweet and their petals can even make yummy rose tea!"
      }
    },
    {
      id: "sunflower",
      name: { zh: "快乐向日葵", en: "Happy Sunflower" },
      tip: {
        py: "xiàng rì kuí měi tiān zhuǎn zhe tóu gēn zhe tài yáng pǎo!",
        zh: "向日葵每天都会转着脑袋跟着太阳公公跑，秋天还会结瓜子！",
        en: "Sunflowers turn their faces to follow the bright sun across the sky!"
      }
    },
    {
      id: "tulip",
      name: { zh: "郁金香", en: "Spring Tulip" },
      tip: {
        py: "yù jīn xiāng xiàng yì zhī piào liang de xiǎo jiǔ bēi!",
        zh: "郁金香花朵像一个小杯子，每天早晨阳光照到才打开！",
        en: "Tulips look like cute little cups that open up in the morning sun!"
      }
    },
    {
      id: "lily",
      name: { zh: "星星小铃兰", en: "Bell Lily" },
      tip: {
        py: "líng lán xiàng yí chuàn bái sè de xiǎo líng dang!",
        zh: "铃兰像一串白色的小铃铛，微风吹过好像在叮咚唱歌！",
        en: "Bell lilies look like tiny white bells ringing softly in the breeze!"
      }
    },
    {
      id: "strawberry",
      name: { zh: "草莓小花", en: "Strawberry Blossom" },
      tip: {
        py: "cǎo méi xiān kāi xiǎo bái huā, rán hòu biàn chéng hóng cǎo méi!",
        zh: "草莓要先开白色的小花，等蜜蜂传完花粉，就会结出红草莓啦！",
        en: "White strawberry blossoms turn into sweet red strawberries after bees visit!"
      }
    }
  ];

  // ==================== 2. 猫咪甜品屋出题 ====================
  function generateCafeOrder(difficulty) {
    var guest = FRIENDS[randInt(0, FRIENDS.length - 1)];
    var target = DESSERTS[randInt(0, DESSERTS.length - 1)];
    var isPayMode = Math.random() < 0.38;

    if (isPayMode) {
      var second = DESSERTS[randInt(0, DESSERTS.length - 1)];
      var total = target.price + second.price;
      var askChange = difficulty >= 2 && Math.random() < 0.5;
      var ans, promptZh, promptEn, expZh, expEn, cardText;

      if (askChange) {
        var pay = total <= 10 ? 10 : 20;
        ans = pay - total;
        cardText = pay + " - (" + target.price + "+" + second.price + ") = ?";
        promptZh = "客人买了「" + target.zh + "」(" + target.price + "鱼干) 和「" + second.zh + "」(" + second.price + "鱼干)，付了 " + pay + " 鱼干，要找回几鱼干？";
        promptEn = "Guest bought " + target.en + " (" + target.price + ") + " + second.en + " (" + second.price + "), paid " + pay + " fish. Change?";
        expZh = "先算一共 " + target.price + "+" + second.price + "=" + total + "，再算找零 " + pay + "-" + total + "=" + ans + " 鱼干！";
        expEn = "Total is " + target.price + "+" + second.price + "=" + total + ", change is " + pay + "-" + total + "=" + ans + "!";
      } else {
        ans = total;
        cardText = target.price + " + " + second.price + " = ?";
        promptZh = "客人点了「" + target.zh + "」(" + target.price + "鱼干) 和「" + second.zh + "」(" + second.price + "鱼干)，一共多少鱼干？";
        promptEn = "Guest ordered " + target.en + " (" + target.price + ") and " + second.en + " (" + second.price + "). Total fish?";
        expZh = target.price + " + " + second.price + " = " + ans + " 条小鱼干！小店长算账真棒！";
        expEn = target.price + " + " + second.price + " = " + ans + " fish! Great cashier!";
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

    // 点单匹配模式：中文模式下随机用拼音点单或英文点单；英文模式下用拼音点单或英文识汉字
    var pool = shuffle(DESSERTS);
    var wrongs = [];
    for (var wi = 0; wi < pool.length && wrongs.length < 3; wi++) {
      if (pool[wi].id !== target.id) wrongs.push(pool[wi]);
    }

    var opts = [target.zh];
    var orderText, guideText;
    if (isEn()) {
      // 英文模式：看到甜品英文或拼音，选对甜品中文名或英文名
      if (Math.random() < 0.5) {
        orderText = target.py;
        guideText = "Guest ordered [" + target.py + "]. Which treat is it?";
        opts = [target.en];
        for (wi = 0; wi < wrongs.length; wi++) opts.push(wrongs[wi].en);
      } else {
        orderText = target.en;
        guideText = "Find the Chinese menu name for \"" + target.en + "\"!";
        opts = [target.zh];
        for (wi = 0; wi < wrongs.length; wi++) opts.push(wrongs[wi].zh);
      }
    } else {
      if (Math.random() < 0.55) {
        orderText = target.py;
        guideText = "拼一拼客人要吃的甜品：";
        opts = [target.zh];
        for (wi = 0; wi < wrongs.length; wi++) opts.push(wrongs[wi].zh);
      } else {
        orderText = target.en;
        guideText = "客人用英文点单啦，快找出对应甜品：";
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
      explain: target.zh + " (" + target.py + ") = " + target.en
    };
  }

  // ==================== 3. 翻翻乐记忆配对 ====================
  function generateMemoryDeck(difficulty, enabledPacks) {
    var pairCount = difficulty === 1 ? 3 : 4; // 6 张或 8 张牌
    var pairs = [];
    var usedText = {};

    // 从当前启用的拼音/汉语/单词里抽取配对，同时附带1组口算配对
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

    // 补充 1~2 组口算配对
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
    star: { zh: "星星珠", en: "Star" },
    heart: { zh: "爱心珠", en: "Heart" },
    diamond: { zh: "菱形珠", en: "Diamond" },
    circle: { zh: "圆圆珠", en: "Circle" },
    moon: { zh: "月亮珠", en: "Moon" },
    flower: { zh: "花朵珠", en: "Flower" }
  };

  function generatePatternQuestion(difficulty) {
    // 一半概率图形串珠规律，一半概率数字递增/递减规律
    if (Math.random() < 0.6) {
      var pool = shuffle(BEAD_SHAPES);
      var A = pool[0], B = pool[1], C = pool[2], D = pool[3];
      var seq, missIdx, ansShape, ruleTipZh, ruleTipEn;

      if (difficulty === 1) {
        // ABABAB
        seq = [A, B, A, B, A, B];
        missIdx = randInt(4, 5);
        ruleTipZh = "规律是「一二一二」两个珠子轮流排队哦！";
        ruleTipEn = "Pattern repeats two beads over and over: A-B-A-B!";
      } else if (difficulty === 2) {
        // AABAAB or ABCABC
        if (Math.random() < 0.5) {
          seq = [A, A, B, A, A, B];
          missIdx = randInt(3, 5);
          ruleTipZh = "规律是「两颗相同 + 一颗不同」循环排队！";
          ruleTipEn = "Pattern goes A-A-B, A-A-B!";
        } else {
          seq = [A, B, C, A, B, C];
          missIdx = randInt(3, 5);
          ruleTipZh = "规律是「1-2-3」三颗不同的珠子轮流排队！";
          ruleTipEn = "Pattern repeats three beads: A-B-C, A-B-C!";
        }
      } else {
        // ABBABB or ABACABAC
        seq = [A, B, C, A, B, C, A];
        missIdx = randInt(4, 6);
        ruleTipZh = "三颗珠子按「A-B-C」顺序一直循环下去！";
        ruleTipEn = "Three beads repeat in order: A-B-C-A-B-C!";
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

    // 数字规律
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
        ? ("Each number " + (desc ? "decreases" : "increases") + " by " + step + "!")
        : ("规律是每次" + (desc ? "减少 " : "增加 ") + step + "，所以填 " + ansNum + "！")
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
      ? ("长针指着 12，短针指着 " + hour + "，就是 " + ans + " 整！")
      : ("短针刚走过 " + hour + "，长针指着 " + (minute / 5) + "（" + minute + "分），就是 " + ans + "！");
    var tipEn = "Short hand points to " + hour + ", long hand shows " + (minute < 10 ? "0" + minute : minute) + " minutes → " + ans + "!";

    return {
      hour: hour,
      minute: minute,
      answer: ans,
      options: shuffle(opts),
      explain: isEn() ? tipEn : tipZh
    };
  }

  // ==================== 6. 互动魔法童话书 (6 篇) ====================
  var STORIES = [
    {
      id: "story_tea",
      title: { zh: "《小猫公主的下午茶》", en: "Kitty Princess's Tea Party" },
      coverIllus: "cake",
      pages: [
        {
          illus: "cat",
          py: "yáng guāng nuǎn nuǎn de, xiǎo māo gōng zhǔ xiǎng kāi yì chǎng xià wǔ chá!",
          zh: "阳光暖暖的，小猫公主戴上皇冠，准备邀请好朋友来开一场下午茶派对！",
          en: "On a sunny afternoon, Kitty Princess puts on her crown to host a lovely tea party!"
        },
        {
          illus: "rabbit",
          py: "chuí ěr xiǎo tù bào zhe hóng píng guǒ lái la~",
          zh: "垂耳小兔第一个来到猫窝，她帮小猫带来了一篮甜点。",
          en: "Lop Bunny arrives first! She brings a basket of sweet fruit.",
          puzzle: {
            guide: { zh: "先认识一下「苹果」的拼音吧：", en: "Which Chinese character means \"Apple\"?" },
            main: { zh: "苹果", en: "Apple" },
            answer: { zh: "píng guǒ", en: "苹果" },
            wrongs: { zh: ["pín guǒ", "bíng guǒ", "píng gǒu"], en: ["香蕉", "蛋糕", "牛奶"] }
          }
        },
        {
          illus: "cake",
          py: "dà jiā yì qǐ fēn dàn gāo, suàn yí suàn!",
          zh: "小兔带了 4 块草莓蛋糕，小猫又烤了 5 块小饼干，桌上一共有几块点心？",
          en: "Bunny brought 4 cakes, and Kitty baked 5 cookies. How many treats altogether?",
          puzzle: {
            guide: { zh: "帮小猫公主算一算总数：", en: "4 + 5 = ?" },
            main: { zh: "4 + 5 = ?", en: "4 + 5 = ?" },
            answer: { zh: "9", en: "9" },
            wrongs: { zh: ["7", "8", "10"], en: ["7", "8", "10"] }
          }
        },
        {
          illus: "heart",
          py: "tián pǐn fēn gěi hǎo péng you, xīn li xiàng chī le táng yí yàng tián!",
          zh: "大家一起喝牛奶、吃蛋糕，快乐地唱起歌！好朋友分享美食最幸福啦！",
          en: "Everyone shares cakes and warm milk together. Sharing with best friends is the sweetest!"
        }
      ]
    },
    {
      id: "story_rainbow",
      title: { zh: "《寻找彩虹音符》", en: "The Lost Rainbow Notes" },
      coverIllus: "rain",
      pages: [
        {
          illus: "rain",
          py: "xià guò yǔ hòu, tiān kōng chū xiàn le yí dào cǎi hóng!",
          zh: "一场春雨停了，太阳公公露出笑脸，天空中架起了一座漂亮的七色彩虹桥！",
          en: "After a gentle spring rain, the sun smiles and a 7-color rainbow shines in the sky!"
        },
        {
          illus: "butterfly",
          py: "huā xiān xiǎo dié shuō: cǎi hóng shǎo le yí gè yīn fú!",
          zh: "花仙小蝶飞来说：呀，彩虹桥上的魔法音符掉进了花丛里，你能用英文找到彩虹吗？",
          en: "Fairy Butterfly says a magic note fell! Which English word means Rainbow?",
          puzzle: {
            guide: { zh: "选出「彩虹」的英文单词：", en: "Which Pinyin matches \"彩虹\" (Rainbow)?" },
            main: { zh: "彩虹", en: "彩虹" },
            answer: { zh: "rainbow", en: "cǎi hóng" },
            wrongs: { zh: ["cloud", "flower", "butter"], en: ["chǎi hóng", "cǎi fóng", "zǎi hóng"] }
          }
        },
        {
          illus: "flower",
          py: "cǎi hóng yí gòng yǒu 7 zhǒng yán sè ó!",
          zh: "小猫找到了发光的音符！放进彩虹里前，要说出白光分解成几种彩虹色？",
          en: "Kitty found the glowing note! How many main colors are in a rainbow?",
          puzzle: {
            guide: { zh: "彩虹有几种主要颜色？", en: "How many colors in a rainbow?" },
            main: { zh: "七色彩虹", en: "Rainbow Colors" },
            answer: { zh: "7 种", en: "7" },
            wrongs: { zh: ["3 种", "5 种", "12 种"], en: ["3", "5", "12"] }
          }
        },
        {
          illus: "star",
          py: "cǎi hóng yòu fā chū le měi miào de yīn yuè!",
          zh: "叮咚！音符回到了彩虹上，整座魔法花园响起了动听的八音盒歌声！",
          en: "Ding-dong! The note returns and fills the whole garden with music box melodies!"
        }
      ]
    },
    {
      id: "story_unicorn",
      title: { zh: "《独角兽森林找朋友》", en: "Unicorn Forest Friends" },
      coverIllus: "tree",
      pages: [
        {
          illus: "tree",
          py: "zài lǜ lǜ de sēn lín lǐ, zhù zhe yì zhī hài xiū de xiǎo dú jiǎo shòu.",
          zh: "在绿油油的魔法森林里，住着一只害羞的小独角兽，她很想交新朋友。",
          en: "Deep in a green magic forest lives a shy Baby Unicorn who wishes to make friends."
        },
        {
          illus: "bird",
          py: "shù shàng de xiǎo niǎo chàng gē huān yíng tā!",
          zh: "树枝上的小鸟叽叽喳喳打招呼。先认出「森林」的秘密吧：好多木在一起是什么字？",
          en: "Little birds sing hello! Which Chinese word means \"Forest\" (many trees together)?",
          puzzle: {
            guide: { zh: "选出「森林」的正确拼音：", en: "Pick the Chinese word for Forest:" },
            main: { zh: "森林", en: "Forest" },
            answer: { zh: "sēn lín", en: "森林" },
            wrongs: { zh: ["shēn lín", "sēn líng", "cēn lín"], en: ["大海", "太阳", "花朵"] }
          }
        },
        {
          illus: "star",
          py: "dú jiǎo shòu hé xiǎo māo bǐ sài shǔ xīng xing!",
          zh: "小猫走过来牵起她的手。他们一起数：天上本来有 12 颗星星，躲进云里 4 颗，还剩几颗？",
          en: "Kitty holds her hoof! Out of 12 stars, 4 hid behind a cloud. How many stars are left?",
          puzzle: {
            guide: { zh: "算一算还剩几颗星星：", en: "12 - 4 = ?" },
            main: { zh: "12 - 4 = ?", en: "12 - 4 = ?" },
            answer: { zh: "8", en: "8" },
            wrongs: { zh: ["6", "7", "9"], en: ["6", "7", "9"] }
          }
        },
        {
          illus: "heart",
          py: "cóng cǐ tā men chéng le zuì hǎo de guī mì!",
          zh: "从那天起，小猫和小独角兽成了最好的闺蜜，常常一起读书和看星星！",
          en: "From that day on, Kitty and Baby Unicorn became best friends forever!"
        }
      ]
    },
    {
      id: "story_moon",
      title: { zh: "《月亮上的小甜品屋》", en: "The Bakery on the Moon" },
      coverIllus: "moon",
      pages: [
        {
          illus: "moon",
          py: "wǎn shang, xiǎo māo zuò zhe fēi chuán fēi shàng le wān wān de yuè liang!",
          zh: "夜晚悄悄来临，小猫坐着棉花糖火箭飞上了弯弯的月亮，开了一家晚安甜品屋。",
          en: "At night, Kitty rides a marshmallow rocket to the crescent Moon and opens a sweet bakery!"
        },
        {
          illus: "milk",
          py: "xiǎo xīng xing diǎn le yì bēi wēn niú nǎi hé miàn bāo!",
          zh: "一颗小星星走进店里，用英文点了一杯牛奶！快帮小猫拿对英文标签：",
          en: "A little star walks in! Which word spells \"Milk\"?",
          puzzle: {
            guide: { zh: "选出「牛奶」的英文单词：", en: "Pick the right spelling for Milk:" },
            main: { zh: "牛奶", en: "M _ L K" },
            answer: { zh: "milk", en: "I" },
            wrongs: { zh: ["cake", "apple", "water"], en: ["A", "E", "O"] }
          }
        },
        {
          illus: "moon",
          py: "yuè liang bù huì zì jǐ fā guāng ó!",
          zh: "小星星问：月亮姐姐自己会像灯泡一样发光吗？聪明的小猫回答：",
          en: "Little Star asks: Does the Moon make its own light like a bulb?",
          puzzle: {
            guide: { zh: "月亮为什么会亮晶晶的？", en: "How does the Moon shine at night?" },
            main: { zh: "月亮的秘密", en: "Moon Secret" },
            answer: { zh: "反射太阳光", en: "Reflects sunlight" },
            wrongs: { zh: ["装了电池", "里面点蜡烛", "涂了颜料"], en: ["Has batteries", "Burns candles", "Painted yellow"] }
          }
        },
        {
          illus: "clock",
          py: "wǎn ān! xiǎo péng you yě yào zǎo zǎo shuì jiào ó!",
          zh: "小星星喝完牛奶打了个哈欠：晚安，好梦！早睡的小朋友才能长高高！",
          en: "Little Star yawns after warm milk: Good night! Good sleep helps kids grow tall!"
        }
      ]
    },
    {
      id: "story_garden",
      title: { zh: "《花园里的蝴蝶舞会》", en: "Butterfly Ball in the Garden" },
      coverIllus: "butterfly",
      pages: [
        {
          illus: "flower",
          py: "chūn tiān lái la, gōng zhǔ huā yuán lǐ kāi mǎn le xiān huā!",
          zh: "春天到啦！魔法小花园里的玫瑰和向日葵都盛开了，今晚要举办蝴蝶舞会！",
          en: "Spring is here! Roses and sunflowers bloom just in time for the Butterfly Ball!"
        },
        {
          illus: "butterfly",
          py: "hú dié xiǎo shí hou shì xiǎo máo chóng biàn de ó!",
          zh: "蝴蝶仙子考考大家：蝴蝶在英语里叫什么单词呢？",
          en: "The Butterfly Fairy asks: Which Chinese word means \"Butterfly\"?",
          puzzle: {
            guide: { zh: "选出「蝴蝶」的英文：", en: "Find the Chinese for Butterfly:" },
            main: { zh: "蝴蝶", en: "Butterfly" },
            answer: { zh: "butterfly", en: "蝴蝶" },
            wrongs: { zh: ["dragonfly", "elephant", "umbrella"], en: ["蜜蜂", "小鸟", "花朵"] }
          }
        },
        {
          illus: "sun",
          py: "chūn mián bù jué xiǎo, chù chù wén tí niǎo!",
          zh: "小猫背出了一首春天的古诗：春眠不觉晓，下一句是？",
          en: "Kitty recites a famous Chinese spring poem! What wakes the poet in \"Spring Morning\"?",
          puzzle: {
            guide: { zh: "春眠不觉晓，下一句：", en: "What wakes the poet up?" },
            main: { zh: "春眠不觉晓", en: "Spring Morning" },
            answer: { zh: "处处闻啼鸟", en: "Singing birds" },
            wrongs: { zh: ["红掌拨清波", "疑是地上霜", "黄河入海流"], en: ["Loud thunder", "Snowflakes", "Alarm clock"] }
          }
        },
        {
          illus: "heart",
          py: "yīn yuè xiǎng qǐ, dà jiā yì qǐ zhuàn quān tiào wǔ!",
          zh: "小猫穿上蕾丝公主裙，和小蝴蝶、小蜜蜂在花丛里转着圈跳起了圆舞曲！",
          en: "In her lacy princess dress, Kitty waltzes joyfully among the blooming flowers!"
        }
      ]
    },
    {
      id: "story_explorer",
      title: { zh: "《勇敢的小小探险家》", en: "Brave Little Explorer" },
      coverIllus: "plane",
      pages: [
        {
          illus: "plane",
          py: "jīn tiān xiǎo māo dài shàng fàng dà jìng, yào qù xún zhǎo bǎo zàng!",
          zh: "今天，猫猫小探险家背上小书包、拿起放大镜，准备去知识岛寻找神秘宝箱！",
          en: "Today Explorer Kitty packs her backpack and magnifying glass to seek a treasure chest!"
        },
        {
          illus: "traffic",
          py: "chū mén guò mǎ lù, yào kàn qīng hóng lǜ dēng!",
          zh: "出门经过第一道关卡是一条大马路，看见什么颜色的灯才可以安全走斑马线？",
          en: "First gate is a crosswalk! Which traffic light means SAFE to walk?",
          puzzle: {
            guide: { zh: "安全小卫士请回答：", en: "Pick the safe traffic light:" },
            main: { zh: "斑马线", en: "Crosswalk" },
            answer: { zh: "绿灯", en: "Green light" },
            wrongs: { zh: ["红灯", "黑灯", "紫灯"], en: ["Red light", "Black light", "Purple light"] }
          }
        },
        {
          illus: "book",
          py: "bǎo xiāng mì mǎ shì yí dào pīn yīn tí!",
          zh: "终于来到宝箱前！密码锁上刻着声母 j 和韵母 ǘ，它们拼在一起要去掉 ü 的两点哦：",
          en: "At the treasure lock! Read the Pinyin for \"勇 (Brave)\" or solve 7 + 8 = ?",
          puzzle: {
            guide: { zh: "j + ǘ 拼起来怎么写？（小ü见jqx去掉两点）", en: "Solve the lock code: 7 + 8 = ?" },
            main: { zh: "j + ǘ = ?", en: "7 + 8 = ?" },
            answer: { zh: "jú", en: "15" },
            wrongs: { zh: ["jǘ", "qú", "xú"], en: ["13", "14", "16"] }
          }
        },
        {
          illus: "star",
          py: "kāi bǎo xiāng la! nǐ zhēn shì zuì yǒng gǎn de xiǎo mào xiǎn jiā!",
          zh: "咔嗒！宝箱打开啦！里面装满了闪闪发光的小鱼干和智慧星星！",
          en: "Click! The treasure chest pops open—filled with shiny dried fish and wisdom stars!"
        }
      ]
    }
  ];

  return {
    FRIENDS: FRIENDS,
    DESSERTS: DESSERTS,
    FLOWERS: FLOWERS,
    STORIES: STORIES,
    generateCafeOrder: generateCafeOrder,
    generateMemoryDeck: generateMemoryDeck,
    generatePatternQuestion: generatePatternQuestion,
    generateClockQuestion: generateClockQuestion
  };
})();
