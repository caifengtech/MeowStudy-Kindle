/* =========================================================
 * MeowStudy v3.0 - 自定义通用题库包范例 (Custom Question Pack Template)
 * 支持任意学科或语言（古诗、常识、西班牙语、日语、科学问答等）！
 * 家长可用 tools/pack_studio.html 或直接按此格式编辑，并在「成长录 -> 题库包管理」开启。
 * ========================================================= */

(function () {
  var ITEMS = [
    {
      id: "cus_poem_1",
      level: 1,
      prompt: { zh: "床前明月光，下一句是？", en: "Which planet is known as the Red Planet?" },
      mainText: { zh: "床前明月光", en: "Red Planet?" },
      answer: { zh: "疑是地上霜", en: "Mars" },
      wrongs: { zh: ["举头望明月", "低头思故乡", "处处闻啼鸟"], en: ["Earth", "Moon", "Sun"] },
      illus: "moon",
      tip: { zh: "李白《静夜思》：床前明月光，疑是地上霜。", en: "Mars looks reddish because of iron dust on its surface!" }
    },
    {
      id: "cus_poem_2",
      level: 1,
      prompt: { zh: "春眠不觉晓，下一句是？", en: "How many legs does a spider have?" },
      mainText: { zh: "春眠不觉晓", en: "Spider Legs" },
      answer: { zh: "处处闻啼鸟", en: "8" },
      wrongs: { zh: ["夜来风雨声", "花落知多少", "白毛浮绿水"], en: ["4", "6", "10"] },
      illus: "bird",
      tip: { zh: "孟浩然《春晓》：春眠不觉晓，处处闻啼鸟。", en: "Spiders are arachnids and have 8 legs!" }
    },
    {
      id: "cus_sci_1",
      level: 1,
      prompt: { zh: "下面哪种动物是鱼类，靠鳃呼吸？", en: "Which animal lives in water and breathes with gills?" },
      mainText: { zh: "靠鳃呼吸", en: "Water Animal" },
      answer: { zh: "小鱼", en: "Fish" },
      wrongs: { zh: ["小猫", "小鸟", "兔子"], en: ["Cat", "Bird", "Rabbit"] },
      illus: "fish",
      tip: { zh: "鱼儿用鳃在水里呼吸，用鳍游泳！", en: "Fish breathe underwater using gills!" }
    },
    {
      id: "cus_sci_2",
      level: 1,
      prompt: { zh: "一年有几个季节？", en: "How many seasons are in a year?" },
      mainText: { zh: "一年四季", en: "Seasons" },
      answer: { zh: "4 个", en: "4" },
      wrongs: { zh: ["2 个", "6 个", "12 个"], en: ["2", "6", "12"] },
      illus: "tree",
      tip: { zh: "一年有春夏秋冬 4 个季节！", en: "Spring, Summer, Autumn, and Winter make 4 seasons!" }
    },
    {
      id: "cus_sci_3",
      level: 2,
      prompt: { zh: "太阳每天从哪个方向升起？", en: "Where does the sun rise every morning?" },
      mainText: { zh: "太阳升起", en: "Sunrise" },
      answer: { zh: "东方", en: "East" },
      wrongs: { zh: ["西方", "南方", "北方"], en: ["West", "South", "North"] },
      illus: "sun",
      tip: { zh: "太阳从东方升起，从西方落下！", en: "The sun rises in the East and sets in the West!" }
    },
    {
      id: "cus_sci_4",
      level: 2,
      prompt: { zh: "大熊猫最爱吃什么植物？", en: "What do Giant Pandas love to eat most?" },
      mainText: { zh: "大熊猫爱吃", en: "Panda Food" },
      answer: { zh: "竹子", en: "Bamboo" },
      wrongs: { zh: ["小鱼干", "蛋糕", "苹果"], en: ["Fish", "Cake", "Milk"] },
      illus: "bear",
      tip: { zh: "大熊猫最爱吃嫩嫩的竹子！", en: "Giant pandas eat bamboo almost all day!" }
    }
  ];

  if (window.MeowPackRegistry) {
    window.MeowPackRegistry.register({
      id: "custom_pack_sample",
      version: "1.0.0",
      type: "custom_qa",
      title: { zh: "趣味百科/古诗自定义范例（6题）", en: "Fun Science & Trivia Sample (6)" },
      desc: { zh: "演示任意学科扩展，默认关闭，可一键开启或自行替换", en: "Template pack for any subject; toggle on or replace with your own!" },
      defaultEnabled: false,
      items: ITEMS
    });
  }
})();
