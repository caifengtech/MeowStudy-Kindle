/* =========================================================
 * MeowStudy v4.0 - 自然百科、生活常识与安全礼仪题库包 (32 题)
 * 严格 ES5，中英双语
 * ========================================================= */

(function () {
  var RAW = [
    ["sci_01", 1, "过马路看见什么颜色的灯可以走斑马线？", "绿灯", ["红灯", "紫灯", "黑灯"], "Which traffic light means it is safe to cross on the crosswalk?", "Green light", ["Red light", "Purple light", "Black light"], "traffic", "红灯停，绿灯行，黄灯亮了等一等！", "Red means stop, green means go, yellow means wait!"],
    ["sci_02", 1, "每天早晚都要认真做的护牙好习惯是？", "刷牙漱口", ["吃很多糖", "不喝水", "咬铅笔"], "What should we do every morning and night to protect our teeth?", "Brush teeth", ["Eat lots of candy", "Bite pencils", "Skip water"], "tooth", "早晚认真刷牙，牙齿白白不长蛀牙！", "Brush your teeth twice a day to keep cavities away!"],
    ["sci_03", 1, "看书或用电子产品后，怎么让眼睛休息？", "看看远处绿树", ["贴着屏幕看", "在黑屋里看", "揉揉脏眼睛"], "What helps rest your eyes after reading?", "Look far away", ["Stare closer", "Read in the dark", "Rub with dirty hands"], "eye", "每看 15~20 分钟，看看远处绿树放松眼睛！", "Take a break and look far into the distance to relax your eyes!"],
    ["sci_04", 1, "一年有春夏秋冬 4 个季节，哪个季节最暖和、百花开？", "春天", ["冬天", "极夜", "台风天"], "Which season brings warm breezes and blooming flowers?", "Spring", ["Winter", "Midnight", "Frost"], "flower", "春天暖和百花开，夏天炎热，秋天落叶，冬天飘雪！", "Flowers bloom in Spring, the warmest start of the year!"],
    ["sci_05", 1, "哪一种动物是小蝌蚪长大变来的？", "青蛙", ["小猫", "小鸡", "金鱼"], "What does a little tadpole grow into?", "A frog", ["A kitten", "A duckling", "A goldfish"], "frog", "小蝌蚪长出四条腿、退掉尾巴，就变成捉害虫的小青蛙！", "Tadpoles grow legs and turn into frogs!"],
    ["sci_06", 1, "吃饭前和去过公园回来后，第一件事要做什么？", "用肥皂洗手", ["直接拿蛋糕", "擦在衣服上", "摸小嘴巴"], "What should we always do before eating or after playing outside?", "Wash hands", ["Touch eyes", "Eat immediately", "Wipe on shirt"], "hand", "用流动的水和肥皂洗手，赶跑看不见的小细菌！", "Wash hands with soap and water to chase away germs!"],
    ["sci_07", 1, "太阳每天从哪个方向升起？", "东方", ["西方", "北方", "南方"], "Which direction does the Sun rise from every morning?", "East", ["West", "North", "South"], "sun", "太阳东升西落，早上在东方，傍晚落向西方！", "The Sun rises in the East and sets in the West!"],
    ["sci_08", 1, "哪种动物是用鳃在水里呼吸的鱼类？", "小金鱼", ["小白兔", "小蝴蝶", "大熊猫"], "Which animal breathes underwater using gills?", "Goldfish", ["Rabbit", "Butterfly", "Panda"], "fish", "鱼儿用鳃在水里呼吸，用鳍游来游去！", "Fish use gills to breathe underwater and fins to swim!"],
    ["sci_09", 1, "毛毛虫睡在茧里，醒来后会变成什么？", "美丽的蝴蝶", ["大灰狼", "小汽车", "西瓜"], "What does a caterpillar turn into inside its cocoon?", "A butterfly", ["A frog", "A puppy", "An apple"], "butterfly", "毛毛虫经过蜕变，长出漂亮翅膀变成蝴蝶！", "A caterpillar transforms into a beautiful butterfly!"],
    ["sci_10", 1, "下雨过后，太阳出来时天空常出现的七彩桥叫什么？", "彩虹", ["云梯", "飞机", "月亮"], "What colorful arc appears in the sky when sunshine meets rain?", "Rainbow", ["Cloud", "Airplane", "Moon"], "rain", "阳光穿过小水滴折射出红橙黄绿青蓝紫七色彩虹！", "Sunlight shining through raindrops creates a 7-color rainbow!"],
    ["sci_11", 1, "我们居住的蓝色星球叫什么名字？", "地球", ["太阳", "月亮", "火星"], "What is the name of our blue home planet?", "Earth", ["Sun", "Moon", "Mars"], "ball", "地球表面大部分被蓝色海洋覆盖，是我们共同的家园！", "Planet Earth is covered mostly by blue oceans—our shared home!"],
    ["sci_12", 1, "大熊猫是中国的国宝，它最喜欢吃什么？", "竹子", ["辣条", "冰淇淋", "石头"], "What is the Giant Panda's favorite food?", "Bamboo", ["Ice cream", "Stones", "Cookies"], "bear", "大熊猫每天要花很多时间啃香甜的竹子！", "Giant pandas spend hours munching fresh bamboo!"],
    ["sci_13", 1, "小朋友过马路时，能自己在马路上追逐打闹吗？", "不能，很危险", ["可以跑得快", "可以踢皮球", "不用看车"], "Should kids run or chase each other across a busy street?", "No, unsafe!", ["Yes, run fast", "Play ball there", "Ignore cars"], "traffic", "过马路牵好大人手，左右看清不追跑！", "Hold a grown-up's hand and never run across streets!"],
    ["sci_14", 1, "如果和爸爸妈妈在商场走散了，向谁求助最安全？", "穿制服的工作人员或警察", ["跟陌生人走", "一个人躲进角落", "大哭乱跑"], "If you get lost in a mall, who is safest to ask for help?", "Staff or Police", ["A stranger", "Hide alone", "Run outside"], "house", "记住家长电话，找穿制服的商场阿姨或警察叔叔求助！", "Stay inside and ask uniformed staff or a police officer for help!"],
    ["sci_15", 1, "哪种食物能帮小朋友补充蛋白质、长高高？", "牛奶和鸡蛋", ["碳酸汽水", "棒棒糖", "薯片"], "Which foods help kids grow strong and healthy?", "Milk and eggs", ["Soda", "Lollipops", "Chips"], "milk", "牛奶、鸡蛋、蔬菜水果营养均衡，身体棒棒！", "Milk, eggs, fruits, and veggies help you grow strong!"],
    ["sci_16", 1, "见到长辈、老师或收到礼物时，有礼貌的小朋友会说？", "您好、谢谢", ["喂，拿来", "不理人", "快走开"], "What polite words do we say when receiving a gift?", "Thank you!", ["Give me!", "Go away!", "Nothing"], "heart", "常说“请、您好、谢谢、对不起”，人人夸赞好宝贝！", "Saying Please and Thank you makes everyone smile!"],
    ["sci_17", 2, "下面哪种物品不能玩，也不能用湿手去摸？", "电源插座", ["毛绒玩具", "绘本故事书", "积木"], "Which of these is dangerous to touch, especially with wet hands?", "Power outlet", ["Plush toy", "Picture book", "Blocks"], "hand", "电插座危险！湿手绝对不能碰电器和插座！", "Never touch electrical outlets or plugs, especially with wet hands!"],
    ["sci_18", 2, "月亮本身会发光吗？", "不会，它反射太阳光", ["会，像大灯泡", "只有冬天发光", "装了电池"], "Does the Moon make its own light?", "No, it reflects sunlight", ["Yes, like a bulb", "Only in winter", "Has batteries"], "moon", "月亮像一面大镜子，把太阳光反射到地球上！", "The Moon acts like a mirror, reflecting light from the Sun!"],
    ["sci_19", 2, "大树在夏天能给我们带来清凉，它的叶子主要吸收什么气体？", "二氧化碳", ["牛奶", "沙子", "火苗"], "Tree leaves absorb carbon dioxide and release what fresh gas?", "Oxygen", ["Sand", "Smoke", "Salt"], "tree", "植物进行光合作用，吸收二氧化碳并放出新鲜氧气！", "Trees take in carbon dioxide and give us fresh oxygen to breathe!"],
    ["sci_20", 2, "一年一共有几个月？", "12 个月", ["6 个月", "10 个月", "24 个月"], "How many months are there in one year?", "12 months", ["6 months", "10 months", "24 months"], "clock", "一年有 12 个月，一周有 7 天！", "There are 12 months in a year and 7 days in a week!"],
    ["sci_21", 2, "水在很冷的零度以下会变成什么？", "冰", ["火", "云朵", "果汁"], "When water gets freezing cold (0°C or below), what does it become?", "Ice", ["Fire", "Steam", "Juice"], "water", "水遇冷结冰，遇热会变成水蒸气飘到天上！", "Cold water freezes into solid ice; hot water turns into steam!"],
    ["sci_22", 2, "哪种动物是“沙漠之舟”，能在沙漠里走很久？", "骆驼", ["企鹅", "鲸鱼", "青蛙"], "Which animal is called the \"Ship of the Desert\"?", "Camel", ["Penguin", "Whale", "Frog"], null, "骆驼的驼峰储存脂肪，大脚掌不怕陷进沙子里！", "Camels have wide feet and humps suited for desert life!"],
    ["sci_23", 2, "为什么晚上关灯睡觉有助于长高？", "睡觉时生长激素分泌多", ["因为床很软", "因为天黑了", "因为听音乐"], "Why does getting enough sleep help kids grow taller?", "Body grows in sleep", ["Beds stretch us", "Moon pulls us", "Blankets are warm"], "moon", "晚上 9 点前早早睡觉，大脑和身体才能长得更快更好！", "Deep sleep triggers growth hormones that help kids grow!"],
    ["sci_24", 2, "蜜蜂采花蜜时，顺便帮花朵做了什么大好事？", "传播花粉", ["摘掉叶子", "吃光花瓣", "挡住阳光"], "When bees visit flowers for nectar, how do they help plants?", "Pollinate flowers", ["Cut leaves", "Block sun", "Hide seeds"], "flower", "小蜜蜂沾上花粉带到下一朵花，才能结出苹果和草莓！", "Bees carry pollen from flower to flower so fruits can grow!"],
    ["sci_25", 3, "蜘蛛有几条腿？（昆虫是 6 条腿哦）", "8 条腿", ["4 条腿", "6 条腿", "10 条腿"], "How many legs does a spider have? (Insects have 6!)", "8 legs", ["4 legs", "6 legs", "10 legs"], null, "蜘蛛不是昆虫，它是蛛形纲，一共有 8 条腿！", "Spiders are arachnids—they have 8 legs, while insects have 6!"],
    ["sci_26", 3, "地球绕着谁转一圈就是一年？", "太阳", ["月亮", "星星", "小猫"], "What does Earth orbit around once every year?", "The Sun", ["The Moon", "Mars", "A Cloud"], "sun", "地球公转一圈是一年（约365天），自转一圈是一天！", "Earth orbits the Sun once a year and spins once every day!"],
    ["sci_27", 3, "垃圾分类中，用过的塑料瓶和旧纸箱属于？", "可回收物", ["厨余垃圾", "有害垃圾", "其他垃圾"], "Which bin should clean paper boxes and plastic bottles go into?", "Recycling", ["Food waste", "Trash", "Garden soil"], "book", "塑料瓶、废纸箱放进可回收桶，变废为宝保护地球！", "Paper boxes and plastic bottles can be recycled into new things!"],
    ["sci_28", 3, "哪种鸟类晚上睁大眼睛捉田鼠，白天睡觉？", "猫头鹰", ["大公鸡", "小燕子", "鸭子"], "Which bird sleeps during the day and hunts quietly at night?", "Owl", ["Rooster", "Duck", "Chicken"], "bird", "猫头鹰眼睛又大又亮，是夜里保护庄稼的森林卫士！", "Owls are nocturnal birds with sharp night vision!"],
    ["sci_29", 3, "发生地震时如果在室内，应该躲在哪里护住头部？", "坚固书桌下或内墙角", ["乘电梯下楼", "站到阳台上", "躲进衣柜顶"], "During an earthquake indoors, what is the safest action?", "Drop under a desk", ["Take the elevator", "Stand on balcony", "Run by windows"], "house", "伏地、遮挡、手抓牢，千万不要乘坐电梯！", "Drop, cover under a sturdy table, and hold on—never use elevators!"],
    ["sci_30", 3, "太阳光其实是由几种主要彩虹颜色混合而成的？", "7 种", ["2 种", "3 种", "100 种"], "Sunlight splits into how many main rainbow colors?", "7 colors", ["2 colors", "3 colors", "100 colors"], "sun", "牛顿用三棱镜发现白光包含红橙黄绿青蓝紫 7 种颜色！", "White sunlight is made of 7 rainbow colors mixed together!"],
    ["sci_31", 3, "为什么冬天呼气时嘴边会出现“白雾”？", "热气遇冷变成小水滴", ["嘴里着火了", "空气变成了雪", "云朵飞进来了"], "Why do we see \"white breath\" on a freezing winter morning?", "Warm air condenses", ["Snow inside mouth", "Smoke from fire", "Magic dust"], "cloud", "嘴里温暖的水蒸气遇到冷空气，凝结成微小的水滴！", "Warm moisture in your breath cools down into tiny water droplets!"],
    ["sci_32", 3, "鲸鱼生活在大海里，它属于鱼类还是哺乳动物？", "哺乳动物", ["鱼类", "昆虫", "植物"], "Whales live in the ocean, but are they fish or mammals?", "Mammals", ["Fish", "Insects", "Plants"], "water", "鲸鱼要用肺呼吸，必须游出水面换气，而且喝奶长大，所以是哺乳动物！", "Whales breathe air with lungs and nurse babies, so they are mammals!"]
  ];

  var ITEMS = [];
  for (var i = 0; i < RAW.length; i++) {
    var r = RAW[i];
    ITEMS.push({
      id: r[0],
      level: r[1],
      prompt: { zh: r[2], en: r[5] },
      mainText: { zh: r[2].length > 14 ? r[2].slice(0, 14) + "..." : r[2], en: r[6] },
      answer: { zh: r[3], en: r[6] },
      wrongs: { zh: r[4], en: r[7] },
      illus: r[8],
      tip: { zh: r[9], en: r[10] }
    });
  }
  // 把科普/安全题的 mainText 改为简短清晰的提示标题，避免与 prompt 重复太长
  var LABELS_ZH = [
    "交通安全", "护牙好习惯", "爱护眼睛", "认识四季", "青蛙变变变",
    "勤洗手", "太阳方向", "水里呼吸", "蝴蝶蜕变", "七色彩虹",
    "蓝色家园", "国宝熊猫", "马路安全", "走失求助", "营养美食",
    "文明礼貌", "用电安全", "月亮发光吗", "大树的作用", "一年几个月",
    "水变成冰", "沙漠之舟", "早睡长高", "蜜蜂采蜜", "蜘蛛几条腿",
    "地球公转", "垃圾分类", "森林卫士", "防震小常识", "太阳的颜色",
    "冬日白雾", "海洋巨兽"
  ];
  var LABELS_EN = [
    "Traffic Safety", "Healthy Teeth", "Eye Care", "Four Seasons", "Life Cycle",
    "Wash Hands", "Sunrise", "Gills", "Metamorphosis", "Rainbow",
    "Planet Earth", "Giant Panda", "Street Safety", "Stay Safe", "Healthy Food",
    "Good Manners", "Electric Safety", "Moonlight", "Forest Oxygen", "Calendar",
    "Freezing Point", "Desert Life", "Good Sleep", "Pollination", "Arachnids",
    "Earth Orbit", "Recycling", "Night Bird", "Earthquake", "Light Prism",
    "Condensation", "Ocean Mammal"
  ];
  for (var j = 0; j < ITEMS.length; j++) {
    ITEMS[j].mainText = { zh: LABELS_ZH[j] || "生活百科", en: LABELS_EN[j] || "Science" };
  }

  if (window.MeowPackRegistry) {
    window.MeowPackRegistry.register({
      id: "kids_life_science",
      version: "1.0.0",
      type: "custom_qa",
      title: { zh: "自然百科与安全礼仪（32题）", en: "Kids Nature Science & Safety (32)" },
      desc: { zh: "四季彩虹、动物奥秘、护眼护牙与交通安全", en: "Nature mysteries, animal facts, health & safety habits" },
      defaultEnabled: true,
      items: ITEMS
    });
  }
})();
