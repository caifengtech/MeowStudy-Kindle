/* =========================================================
 * MeowStudy v4.0 - 儿童必背古诗与童谣题库包 (30 题)
 * 严格 ES5，中英双语友好
 * ========================================================= */

(function () {
  var RAW = [
    ["poe_e1", 1, "鹅，鹅，鹅，下一句是？", "曲项向天歌", ["白毛浮绿水", "红掌拨清波", "处处闻啼鸟"], "What animal is in the poem \"Ode to the Goose\"?", "Goose", ["Duck", "Swan", "Bird"], "goose", "骆宾王《咏鹅》：鹅，鹅，鹅，曲项向天歌！", "Luo Binwang wrote \"Ode to the Goose\" at age 7!"],
    ["poe_e2", 1, "白毛浮绿水，下一句是？", "红掌拨清波", ["曲项向天歌", "疑是地上霜", "汗滴禾下土"], "What color are the goose's feathers in \"Ode to the Goose\"?", "White", ["Black", "Yellow", "Pink"], "goose", "白毛浮绿水，红掌拨清波！", "White feathers float on green water, red feet paddle clear waves!"],
    ["poe_jys1", 1, "床前明月光，下一句是？", "疑是地上霜", ["举头望明月", "低头思故乡", "春眠不觉晓"], "In Li Bai's \"Quiet Night Thought\", what shines by the bed?", "Moonlight", ["Sunlight", "Starlight", "Candle"], "moon", "李白《静夜思》：床前明月光，疑是地上霜。", "Bright moonlight before the bed looks like frost on the ground!"],
    ["poe_jys2", 1, "举头望明月，下一句是？", "低头思故乡", ["疑是地上霜", "红掌拨清波", "谁知盘中餐"], "What does the poet miss when looking at the moon?", "Hometown", ["Candy", "Toys", "School"], "moon", "举头望明月，低头思故乡。", "Looking up at the bright moon, bowing my head I miss home."],
    ["poe_cx1", 1, "春眠不觉晓，下一句是？", "处处闻啼鸟", ["夜来风雨声", "花落知多少", "粒粒皆辛苦"], "What wakes the poet up in \"Spring Morning\"?", "Singing birds", ["Loud thunder", "Alarm clock", "Barking dogs"], "bird", "孟浩然《春晓》：春眠不觉晓，处处闻啼鸟。", "In spring morning, birds are singing everywhere!"],
    ["poe_cx2", 1, "夜来风雨声，下一句是？", "花落知多少", ["处处闻啼鸟", "春眠不觉晓", "小荷才露尖尖角"], "After wind and rain at night, what fell on the ground?", "Flowers", ["Apples", "Snow", "Stars"], "flower", "夜来风雨声，花落知多少。", "After the wind and rain last night, how many flowers have fallen?"],
    ["poe_mn1", 1, "锄禾日当午，下一句是？", "汗滴禾下土", ["谁知盘中餐", "粒粒皆辛苦", "更上一层楼"], "What does the poem \"Sympathy for Farmers\" teach us?", "Save food", ["Waste water", "Sleep late", "Play all day"], "sun", "李绅《悯农》：锄禾日当午，汗滴禾下土。", "Farmers work hard in the hot sun, so let's never waste food!"],
    ["poe_mn2", 1, "谁知盘中餐，下一句是？", "粒粒皆辛苦", ["汗滴禾下土", "黄河入海流", "春风吹又生"], "Every single grain of rice comes from hard work. True or false?", "True", ["False", "Only cakes", "Magic"], null, "谁知盘中餐，粒粒皆辛苦！光盘行动好宝宝！", "Every grain in the bowl is a fruit of hard labor!"],
    ["poe_hua1", 1, "远看山有色，下一句是？", "近听水无声", ["春去花还在", "人来鸟不惊", "白毛浮绿水"], "In the riddle poem \"Painting\", why is the water silent?", "It is a painting", ["It is frozen", "It is asleep", "No water"], "mountain", "《画》：远看山有色，近听水无声。", "It's a painting! Mountains have color, yet water makes no sound."],
    ["poe_hua2", 1, "春去花还在，下一句是？", "人来鸟不惊", ["近听水无声", "远看山有色", "曲项向天歌"], "Why isn't the bird scared when people come near?", "It is painted", ["It is sleeping", "It is wearing glasses", "It is a cat"], "bird", "春去花还在，人来鸟不惊。猜到了吗？是一幅画！", "Spring goes yet flowers stay; people come yet the bird isn't startled!"],
    ["poe_gql1", 2, "白日依山尽，下一句是？", "黄河入海流", ["欲穷千里目", "更上一层楼", "疑是地上霜"], "Where does the Yellow River flow into in the poem?", "The Sea", ["The Sky", "A Cup", "A Park"], "water", "王之涣《登鹳雀楼》：白日依山尽，黄河入海流。", "The setting sun rests by the mountains, the Yellow River flows to the sea."],
    ["poe_gql2", 2, "欲穷千里目，下一句是？", "更上一层楼", ["黄河入海流", "白日依山尽", "低头思故乡"], "To see a thousand miles farther, what should you do?", "Climb higher", ["Close eyes", "Sit down", "Take a nap"], "house", "欲穷千里目，更上一层楼！鼓励我们不断进步！", "Climb one more floor to see a thousand miles further!"],
    ["poe_jn1", 2, "江南可采莲，下一句是？", "莲叶何田田", ["鱼戏莲叶间", "鱼戏莲叶东", "荷叶罗裙一色裁"], "In \"Jiangnan\", what swims playfully among lotus leaves?", "Little fish", ["Elephants", "Lions", "Cars"], "fish", "汉乐府《江南》：江南可采莲，莲叶何田田，鱼戏莲叶间！", "Fish play among the round green lotus leaves!"],
    ["poe_jn2", 2, "鱼戏莲叶东，下一句是？", "鱼戏莲叶西", ["鱼戏莲叶南", "鱼戏莲叶北", "莲叶何田田"], "What is the opposite direction of East (东)?", "West (西)", ["Up", "Down", "Middle"], "fish", "鱼戏莲叶东，鱼戏莲叶西，鱼戏莲叶南，鱼戏莲叶北！", "Fish swim east, west, south, and north among lotus leaves!"],
    ["poe_xc1", 2, "小荷才露尖尖角，下一句是？", "早有蜻蜓立上头", ["泉眼无声惜细流", "树阴照水爱晴柔", "忙趁东风放纸鸢"], "Who lands on the tiny baby lotus bud?", "A dragonfly", ["A whale", "A cow", "A bear"], "flower", "杨万里《小池》：小荷才露尖尖角，早有蜻蜓立上头。", "A dragonfly perches on top of the tiny lotus bud!"],
    ["poe_cj1", 2, "草长莺飞二月天，下一句是？", "拂堤杨柳醉春烟", ["儿童散学归来早", "忙趁东风放纸鸢", "花落知多少"], "In \"Village Life\", what do children fly in the spring breeze?", "Kites", ["Spaceships", "Submarines", "Trains"], "cloud", "高鼎《村居》：儿童散学归来早，忙趁东风放纸鸢。", "After school in spring, children fly kites in the east wind!"],
    ["poe_cj2", 2, "儿童散学归来早，下一句是？", "忙趁东风放纸鸢", ["草长莺飞二月天", "拂堤杨柳醉春烟", "夜来风雨声"], "When is \"paper kite (纸鸢)\" season in the poem?", "Spring", ["Winter", "Midnight", "Storm"], "bird", "“纸鸢”就是风筝！春天放风筝真开心！", "Paper kite (纸鸢) is the ancient name for a kite!"],
    ["poe_fc1", 2, "离离原上草，下一句是？", "一岁一枯荣", ["野火烧不尽", "春风吹又生", "到处闻啼鸟"], "How often does grass wither and grow green again?", "Once a year", ["Once a week", "Once a century", "Never"], "leaf", "白居易《草》：离离原上草，一岁一枯荣。", "Grass withers in winter and blooms again every spring!"],
    ["poe_fc2", 2, "野火烧不尽，下一句是？", "春风吹又生", ["一岁一枯荣", "离离原上草", "更上一层楼"], "Which wind brings little green grass back to life?", "Spring breeze", ["Freezing ice", "Dark night", "Rainstorm"], "flower", "野火烧不尽，春风吹又生！小草生命力真顽强！", "Spring breezes blow and bring the grass back to life!"],
    ["poe_ly1", 2, "小时不识月，下一句是？", "呼作白玉盘", ["又疑瑶台镜", "飞在青云端", "疑是地上霜"], "What did young Li Bai think the round moon looked like?", "White jade plate", ["Red apple", "Football", "Pencil"], "moon", "李白《古朗月行》：小时不识月，呼作白玉盘！", "Little Li Bai thought the moon was a shining white jade plate!"],
    ["poe_feng1", 3, "解落三秋叶，下一句是？", "能开二月花", ["过江千尺浪", "入竹万竿斜", "春风吹又生"], "Who can drop autumn leaves and open spring flowers?", "The Wind", ["A Cup", "A Chair", "A Shoe"], "leaf", "李峤《风》：解落三秋叶，能开二月花。猜出是风了吗？", "The wind drops autumn leaves and opens February flowers!"],
    ["poe_feng2", 3, "过江千尺浪，下一句是？", "入竹万竿斜", ["解落三秋叶", "能开二月花", "黄河入海流"], "When strong wind blows into bamboo trees, what happens?", "They bend", ["They melt", "They sing", "They sleep"], "tree", "过江千尺浪，入竹万竿斜。", "Strong wind makes huge waves and bends tall bamboo!"],
    ["poe_xz1", 3, "松下问童子，下一句是？", "言师采药去", ["只在此山中", "云深不知处", "人来鸟不惊"], "Where did the master go in \"Seeking the Hermit\"?", "Pick herbs", ["Buy cake", "Watch TV", "Swim"], "mountain", "贾岛《寻隐者不遇》：松下问童子，言师采药去。", "The boy under the pine tree said his master went to gather herbs!"],
    ["poe_xz2", 3, "只在此山中，下一句是？", "云深不知处", ["言师采药去", "松下问童子", "更上一层楼"], "Why couldn't the boy point to the exact spot on the mountain?", "Thick clouds", ["Too dark", "Too loud", "Too cold"], "cloud", "只在此山中，云深不知处。", "He is right in this mountain, hidden deep in thick clouds!"],
    ["poe_mx1", 3, "慈母手中线，下一句是？", "游子身上衣", ["临行密密缝", "意恐迟迟归", "谁言寸草心"], "In \"Song of the Parting Son\", what is Mom sewing?", "Traveler's coat", ["Paper plane", "Birthday cake", "Toy car"], "heart", "孟郊《游子吟》：慈母手中线，游子身上衣。", "A loving mother sews warm clothes stitch by stitch!"],
    ["poe_mx2", 3, "谁言寸草心，下一句是？", "报得三春晖", ["游子身上衣", "临行密密缝", "粒粒皆辛苦"], "What does \"三春晖\" compare a mother's love to?", "Warm spring sun", ["Cold snow", "Heavy rain", "Sharp rock"], "sun", "谁言寸草心，报得三春晖！感恩爸爸妈妈的爱！", "Mother's love is as warm and boundless as spring sunshine!"],
    ["poe_tr1", 3, "月落乌啼霜满天，下一句是？", "江枫渔火对愁眠", ["姑苏城外寒山寺", "夜半钟声到客船", "春风吹又生"], "What rings at midnight in \"Maple Bridge Night Mooring\"?", "Temple bell", ["Phone ring", "Car horn", "Cat meow"], "boat", "张继《枫桥夜泊》：月落乌啼霜满天，江枫渔火对愁眠。", "Moon sets, crows cry, and fishing boat lights glow on the river."],
    ["poe_tr2", 3, "姑苏城外寒山寺，下一句是？", "夜半钟声到客船", ["江枫渔火对愁眠", "月落乌啼霜满天", "黄河入海流"], "Where does the midnight bell sound reach?", "Guest boat", ["High moon", "Tall tree", "Deep cave"], "boat", "姑苏城外寒山寺，夜半钟声到客船。", "The midnight bell from Cold Mountain Temple reaches the boat!"],
    ["poe_tr3", 3, "两个黄鹂鸣翠柳，下一句是？", "一行白鹭上青天", ["窗含西岭千秋雪", "门泊东吴万里船", "早有蜻蜓立上头"], "What flies into the blue sky in Du Fu's \"Quatrains\"?", "White egrets", ["Pink pigs", "Little fish", "Buses"], "bird", "杜甫《绝句》：两个黄鹂鸣翠柳，一行白鹭上青天。", "Two golden orioles sing in green willows; white egrets soar to the blue sky!"],
    ["poe_tr4", 3, "桃花潭水深千尺，下一句是？", "不及汪伦送我情", ["李白乘舟将欲行", "忽闻岸上踏歌声", "低头思故乡"], "What is deeper than Peach Blossom Pool (1000 feet deep)?", "Friendship", ["Ice cream", "Watermelon", "Mountains"], "heart", "李白《赠汪伦》：桃花潭水深千尺，不及汪伦送我情！", "A true friend's affection is deeper than a thousand-foot pool!"]
  ];

  var ITEMS = [];
  for (var i = 0; i < RAW.length; i++) {
    var r = RAW[i];
    ITEMS.push({
      id: r[0],
      level: r[1],
      prompt: { zh: r[2], en: r[5] },
      mainText: { zh: r[2].replace("，下一句是？", ""), en: "Poetry & Rhymes" },
      answer: { zh: r[3], en: r[6] },
      wrongs: { zh: r[4], en: r[7] },
      illus: r[8],
      tip: { zh: r[9], en: r[10] }
    });
  }

  if (window.MeowPackRegistry) {
    window.MeowPackRegistry.register({
      id: "zh_poetry_kids",
      version: "1.0.0",
      type: "custom_qa",
      title: { zh: "儿童必背古诗与童谣（30题）", en: "Chinese Kids Poetry & Rhymes (30)" },
      desc: { zh: "咏鹅/静夜思/春晓/江南等启蒙古诗接句与双语赏析", en: "Classic kids poems & meanings with bilingual explanations" },
      defaultEnabled: true,
      items: ITEMS
    });
  }
})();
