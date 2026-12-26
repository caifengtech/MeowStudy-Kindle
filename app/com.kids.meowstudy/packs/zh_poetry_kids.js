/* =========================================================
 * MeowStudy v6.0 - 儿童必背古诗、诗人赏析与童谣题库包 (70 题)
 * 严格 ES5，零现代 Emoji，中英双语友好
 * ========================================================= */

(function () {
  var RAW = [
    // ---- 原有 30 题 ----
    ["poe_e1", 1, "鹅，鹅，鹅，下一句是？", "曲项向天歌", ["白毛浮绿水", "红掌拨清波", "处处闻啼鸟"], "What animal is in \"Ode to the Goose\"?", "Goose", ["Duck", "Swan", "Bird"], "goose", "骆宾王《咏鹅》：鹅，鹅，鹅，曲项向天歌！", "Luo Binwang wrote this at age 7!"],
    ["poe_e2", 1, "白毛浮绿水，下一句是？", "红掌拨清波", ["曲项向天歌", "疑是地上霜", "汗滴禾下土"], "Feather color in \"Ode to the Goose\"?", "White", ["Black", "Yellow", "Pink"], "goose", "白毛浮绿水，红掌拨清波！", "White feathers on green water!"],
    ["poe_jys1", 1, "床前明月光，下一句是？", "疑是地上霜", ["举头望明月", "低头思故乡", "春眠不觉晓"], "What shines by the bed in Li Bai's poem?", "Moonlight", ["Sunlight", "Starlight", "Candle"], "moon", "李白《静夜思》：床前明月光，疑是地上霜。", "Moonlight looks like frost!"],
    ["poe_jys2", 1, "举头望明月，下一句是？", "低头思故乡", ["疑是地上霜", "红掌拨清波", "谁知盘中餐"], "What does the poet miss?", "Hometown", ["Candy", "Toys", "School"], "moon", "举头望明月，低头思故乡。", "Looking at the moon and missing home."],
    ["poe_cx1", 1, "春眠不觉晓，下一句是？", "处处闻啼鸟", ["夜来风雨声", "花落知多少", "粒粒皆辛苦"], "What wakes the poet in Spring Morning?", "Singing birds", ["Thunder", "Alarm", "Dogs"], "bird", "孟浩然《春晓》：春眠不觉晓，处处闻啼鸟。", "Birds sing everywhere in spring!"],
    ["poe_cx2", 1, "夜来风雨声，下一句是？", "花落知多少", ["处处闻啼鸟", "春眠不觉晓", "小荷才露尖尖角"], "What fell after wind and rain?", "Flowers", ["Apples", "Snow", "Stars"], "flower", "夜来风雨声，花落知多少。", "Many flowers fell after the night rain."],
    ["poe_mn1", 1, "锄禾日当午，下一句是？", "汗滴禾下土", ["谁知盘中餐", "粒粒皆辛苦", "更上一层楼"], "Lesson of \"Sympathy for Farmers\"?", "Save food", ["Waste water", "Sleep late", "Play"], "sun", "李绅《悯农》：锄禾日当午，汗滴禾下土。", "Farmers work hard—never waste food!"],
    ["poe_mn2", 1, "谁知盘中餐，下一句是？", "粒粒皆辛苦", ["汗滴禾下土", "黄河入海流", "春风吹又生"], "Every grain comes from hard labor?", "True", ["False", "Only cakes", "Magic"], null, "谁知盘中餐，粒粒皆辛苦！", "Every grain is hard-earned!"],
    ["poe_hua1", 1, "远看山有色，下一句是？", "近听水无声", ["春去花还在", "人来鸟不惊", "白毛浮绿水"], "Why is the water silent in \"Painting\"?", "It is a painting", ["Frozen", "Asleep", "Empty"], "mountain", "《画》：远看山有色，近听水无声。", "It is a painted waterfall!"],
    ["poe_hua2", 1, "春去花还在，下一句是？", "人来鸟不惊", ["近听水无声", "远看山有色", "曲项向天歌"], "Why isn't the bird scared?", "It is painted", ["Sleeping", "Blind", "A cat"], "bird", "春去花还在，人来鸟不惊。谜底：画！", "A painted bird never flies away!"],
    ["poe_gql1", 2, "白日依山尽，下一句是？", "黄河入海流", ["欲穷千里目", "更上一层楼", "疑是地上霜"], "Where does the Yellow River flow?", "The Sea", ["The Sky", "A Cup", "A Park"], "water", "王之涣《登鹳雀楼》：白日依山尽，黄河入海流。", "Yellow River flows into the sea."],
    ["poe_gql2", 2, "欲穷千里目，下一句是？", "更上一层楼", ["黄河入海流", "白日依山尽", "低头思故乡"], "How to see a thousand miles farther?", "Climb higher", ["Close eyes", "Sit down", "Nap"], "house", "欲穷千里目，更上一层楼！", "Climb one floor higher to see farther!"],
    ["poe_jn1", 2, "江南可采莲，下一句是？", "莲叶何田田", ["鱼戏莲叶间", "鱼戏莲叶东", "荷叶罗裙一色裁"], "What swims among lotus leaves?", "Little fish", ["Elephants", "Lions", "Cars"], "fish", "汉乐府《江南》：江南可采莲，莲叶何田田。", "Fish play among lotus leaves!"],
    ["poe_jn2", 2, "鱼戏莲叶东，下一句是？", "鱼戏莲叶西", ["鱼戏莲叶南", "鱼戏莲叶北", "莲叶何田田"], "Opposite of East (东)?", "West (西)", ["Up", "Down", "Middle"], "fish", "鱼戏莲叶东，鱼戏莲叶西！", "East and West are opposites!"],
    ["poe_xc1", 2, "小荷才露尖尖角，下一句是？", "早有蜻蜓立上头", ["泉眼无声惜细流", "树阴照水爱晴柔", "忙趁东风放纸鸢"], "Who lands on the baby lotus bud?", "Dragonfly", ["Whale", "Cow", "Bear"], "flower", "杨万里《小池》：小荷才露尖尖角，早有蜻蜓立上头。", "A dragonfly rests on the tiny bud!"],
    ["poe_cj1", 2, "草长莺飞二月天，下一句是？", "拂堤杨柳醉春烟", ["儿童散学归来早", "忙趁东风放纸鸢", "花落知多少"], "What do children fly in spring?", "Kites", ["Rockets", "Boats", "Trains"], "cloud", "高鼎《村居》：草长莺飞二月天，拂堤杨柳醉春烟。", "Willows sway in spring mist!"],
    ["poe_cj2", 2, "儿童散学归来早，下一句是？", "忙趁东风放纸鸢", ["草长莺飞二月天", "拂堤杨柳醉春烟", "夜来风雨声"], "Season for flying kites in the poem?", "Spring", ["Winter", "Midnight", "Storm"], "bird", "“纸鸢”就是风筝！", "Paper kite = kite in spring!"],
    ["poe_fc1", 2, "离离原上草，下一句是？", "一岁一枯荣", ["野火烧不尽", "春风吹又生", "处处闻啼鸟"], "How often does grass regrow?", "Once a year", ["Weekly", "Hourly", "Never"], "leaf", "白居易《草》：离离原上草，一岁一枯荣。", "Grass revives every spring!"],
    ["poe_fc2", 2, "野火烧不尽，下一句是？", "春风吹又生", ["一岁一枯荣", "离离原上草", "更上一层楼"], "Which wind revives the grass?", "Spring breeze", ["Ice", "Night", "Storm"], "flower", "野火烧不尽，春风吹又生！", "Spring breeze brings life back!"],
    ["poe_ly1", 2, "小时不识月，下一句是？", "呼作白玉盘", ["又疑瑶台镜", "飞在青云端", "疑是地上霜"], "Young Li Bai called the moon a?", "White jade plate", ["Red apple", "Ball", "Pen"], "moon", "李白《古朗月行》：小时不识月，呼作白玉盘！", "Like a shining white jade plate!"],
    ["poe_feng1", 3, "解落三秋叶，下一句是？", "能开二月花", ["过江千尺浪", "入竹万竿斜", "春风吹又生"], "Who drops leaves and opens flowers?", "The Wind", ["A Cup", "A Chair", "A Shoe"], "leaf", "李峤《风》：解落三秋叶，能开二月花。", "The answer to the riddle is Wind!"],
    ["poe_feng2", 3, "过江千尺浪，下一句是？", "入竹万竿斜", ["解落三秋叶", "能开二月花", "黄河入海流"], "What happens to bamboo in strong wind?", "They bend", ["They melt", "They sing", "They sleep"], "tree", "过江千尺浪，入竹万竿斜。", "Wind bends tall bamboo stalks!"],
    ["poe_xz1", 3, "松下问童子，下一句是？", "言师采药去", ["只在此山中", "云深不知处", "人来鸟不惊"], "Where did the hermit master go?", "Pick herbs", ["Buy cake", "Watch TV", "Swim"], "mountain", "贾岛《寻隐者不遇》：松下问童子，言师采药去。", "Gone to gather mountain herbs!"],
    ["poe_xz2", 3, "只在此山中，下一句是？", "云深不知处", ["言师采药去", "松下问童子", "更上一层楼"], "Why is the master hard to find?", "Thick clouds", ["Too dark", "Too loud", "Too cold"], "cloud", "只在此山中，云深不知处。", "Hidden deep in mountain clouds!"],
    ["poe_mx1", 3, "慈母手中线，下一句是？", "游子身上衣", ["临行密密缝", "意恐迟迟归", "谁言寸草心"], "What is Mom sewing?", "Traveler's coat", ["Plane", "Cake", "Car"], "heart", "孟郊《游子吟》：慈母手中线，游子身上衣。", "A mother sewing warm clothes!"],
    ["poe_mx2", 3, "谁言寸草心，下一句是？", "报得三春晖", ["游子身上衣", "临行密密缝", "粒粒皆辛苦"], "\"三春晖\" compares Mom's love to?", "Spring sun", ["Cold snow", "Rain", "Rock"], "sun", "谁言寸草心，报得三春晖！", "Warm as spring sunshine!"],
    ["poe_tr1", 3, "月落乌啼霜满天，下一句是？", "江枫渔火对愁眠", ["姑苏城外寒山寺", "夜半钟声到客船", "春风吹又生"], "What rings at midnight in the poem?", "Temple bell", ["Phone", "Horn", "Cat"], "boat", "张继《枫桥夜泊》：月落乌啼霜满天，江枫渔火对愁眠。", "Moon sets, maple trees & fishing lights."],
    ["poe_tr2", 3, "姑苏城外寒山寺，下一句是？", "夜半钟声到客船", ["江枫渔火对愁眠", "月落乌啼霜满天", "黄河入海流"], "Where does the midnight bell reach?", "Guest boat", ["High moon", "Tree", "Cave"], "boat", "姑苏城外寒山寺，夜半钟声到客船。", "Midnight bell reaches the boat!"],
    ["poe_tr3", 3, "两个黄鹂鸣翠柳，下一句是？", "一行白鹭上青天", ["窗含西岭千秋雪", "门泊东吴万里船", "早有蜻蜓立上头"], "What flies into the blue sky?", "White egrets", ["Pigs", "Fish", "Buses"], "bird", "杜甫《绝句》：两个黄鹂鸣翠柳，一行白鹭上青天。", "Orioles sing and egrets soar!"],
    ["poe_tr4", 3, "桃花潭水深千尺，下一句是？", "不及汪伦送我情", ["李白乘舟将欲行", "忽闻岸上踏歌声", "低头思故乡"], "What is deeper than 1000 feet?", "Friendship", ["Ice cream", "Melon", "Hills"], "heart", "李白《赠汪伦》：桃花潭水深千尺，不及汪伦送我情！", "Friendship runs deeper than water!"],

    // ---- 新增 40 题（覆盖 L2/L3 进阶必背古诗、诗人、诗意理解） ----
    ["poe_31", 2, "日照香炉生紫烟，下一句是？", "遥看瀑布挂前川", ["飞流直下三千尺", "疑是银河落九天", "黄河入海流"], "What looks like the Milky Way falling?", "Waterfall", ["Snowflake", "Rainbow", "Cloud"], "water", "李白《望庐山瀑布》：遥看瀑布挂前川。", "Lushan waterfall hangs like a river!"],
    ["poe_32", 2, "飞流直下三千尺，下一句是？", "疑是银河落九天", ["遥看瀑布挂前川", "日照香炉生紫烟", "一行白鹭上青天"], "Author of \"Waterfall at Mount Lu\"?", "Li Bai (李白)", ["Du Fu", "Meng Haoran", "Wang Wei"], "water", "飞流直下三千尺，疑是银河落九天！", "Written by famous poet Li Bai!"],
    ["poe_33", 2, "朝辞白帝彩云间，下一句是？", "千里江陵一日还", ["两岸猿声啼不住", "轻舟已过万重山", "江枫渔火对愁眠"], "How fast did the boat reach Jiangling?", "One day", ["One year", "One month", "Ten days"], "boat", "李白《早发白帝城》：千里江陵一日还！", "A thousand miles in just one day!"],
    ["poe_34", 2, "两岸猿声啼不住，下一句是？", "轻舟已过万重山", ["千里江陵一日还", "朝辞白帝彩云间", "孤帆远影碧空尽"], "What animal calls on both riverbanks?", "Monkeys/Apes", ["Tigers", "Pandas", "Bears"], "mountain", "两岸猿声啼不住，轻舟已过万重山。", "Swift boat passes ten thousand hills!"],
    ["poe_35", 2, "墙角数枝梅，下一句是？", "凌寒独自开", ["遥知不是雪", "为有暗香来", "能开二月花"], "When do plum blossoms bloom?", "Cold winter", ["Hot summer", "Rainy day", "Noon"], "flower", "王安石《梅花》：墙角数枝梅，凌寒独自开。", "Plum flowers bloom bravely in winter!"],
    ["poe_36", 2, "遥知不是雪，下一句是？", "为有暗香来", ["凌寒独自开", "墙角数枝梅", "疑是地上霜"], "How do we know it is plum, not snow?", "Sweet scent", ["Red color", "Loud sound", "Hot air"], "flower", "遥知不是雪，为有暗香来。", "Snow has no fragrance, plum blossoms do!"],
    ["poe_37", 2, "千山鸟飞绝，下一句是？", "万径人踪灭", ["孤舟蓑笠翁", "独钓寒江雪", "白毛浮绿水"], "What season is \"River Snow\" set in?", "Winter", ["Spring", "Summer", "Autumn"], "boat", "柳宗元《江雪》：千山鸟飞绝，万径人踪灭。", "A silent snowy winter scene!"],
    ["poe_38", 2, "孤舟蓑笠翁，下一句是？", "独钓寒江雪", ["万径人踪灭", "千山鸟飞绝", "夜半钟声到客船"], "What is the old man doing in the snow?", "Fishing", ["Swimming", "Skating", "Cooking"], "fish", "孤舟蓑笠翁，独钓寒江雪。", "An old fisherman alone on the snowy river."],
    ["poe_39", 2, "牧童骑黄牛，下一句是？", "歌声振林樾", ["意欲捕鸣蝉", "忽然闭口立", "忙趁东风放纸鸢"], "What is the shepherd boy riding?", "Yellow ox", ["White horse", "Big elephant", "Red car"], "tree", "袁枚《所见》：牧童骑黄牛，歌声振林樾。", "His singing echoes through the woods!"],
    ["poe_40", 2, "意欲捕鸣蝉，下一句是？", "忽然闭口立", ["歌声振林樾", "牧童骑黄牛", "人来鸟不惊"], "Why did the boy suddenly stop singing?", "Catch a cicada", ["Fell asleep", "Saw rain", "Felt hungry"], "tree", "意欲捕鸣蝉，忽然闭口立。", "Quietly standing to catch a cicada!"],
    ["poe_41", 2, "小娃撑小艇，下一句是？", "偷采白莲回", ["不解藏踪迹", "浮萍一道开", "莲叶何田田"], "What did the little child pick by boat?", "White lotus", ["Red apple", "Big fish", "Shells"], "boat", "白居易《池上》：小娃撑小艇，偷采白莲回。", "A cute child paddling to pick lotus!"],
    ["poe_42", 2, "不解藏踪迹，下一句是？", "浮萍一道开", ["偷采白莲回", "小娃撑小艇", "鱼戏莲叶间"], "What gave away the little boat's trail?", "Parted duckweed", ["Loud music", "Footprints", "Smoke"], "water", "不解藏踪迹，浮萍一道开。", "Parted duckweed shows the boat's path!"],
    ["poe_43", 2, "清明时节雨纷纷，下一句是？", "路上行人欲断魂", ["借问酒家何处有", "牧童遥指杏花村", "夜来风雨声"], "Typical weather during Qingming?", "Drizzling rain", ["Heavy snow", "Sandstorm", "Dry heat"], "rain", "杜牧《清明》：清明时节雨纷纷，路上行人欲断魂。", "Soft rain falls on Qingming day."],
    ["poe_44", 2, "借问酒家何处有，下一句是？", "牧童遥指杏花村", ["路上行人欲断魂", "清明时节雨纷纷", "言师采药去"], "Where does the herdboy point?", "Apricot Village", ["Flower Hill", "Moon Lake", "Cat Town"], "house", "借问酒家何处有，牧童遥指杏花村。", "The boy points toward Apricot Blossom Village!"],
    ["poe_45", 2, "停车坐爱枫林晚，下一句是？", "霜叶红于二月花", ["远上寒山石径斜", "白云生处有人家", "能开二月花"], "What is redder than spring flowers?", "Frosty maple leaves", ["Ripe apples", "Red lanterns", "Sunsets"], "leaf", "杜牧《山行》：停车坐爱枫林晚，霜叶红于二月花。", "Autumn maple leaves glow brighter than spring flowers!"],
    ["poe_46", 2, "远上寒山石径斜，下一句是？", "白云生处有人家", ["霜叶红于二月花", "停车坐爱枫林晚", "云深不知处"], "Where are the mountain houses located?", "Where clouds rise", ["Under the sea", "In a desert", "On a boat"], "mountain", "远上寒山石径斜，白云生处有人家。", "A winding stone path climbs into the clouds."],
    ["poe_47", 2, "少小离家老大回，下一句是？", "乡音无改鬓毛衰", ["儿童相见不相识", "笑问客从何处来", "低头思故乡"], "What stayed unchanged after many years?", "Hometown accent", ["Black hair", "Childhood toys", "Old coat"], "house", "贺知章《回乡偶书》：乡音无改鬓毛衰。", "His hometown accent never changed!"],
    ["poe_48", 2, "儿童相见不相识，下一句是？", "笑问客从何处来", ["乡音无改鬓毛衰", "少小离家老大回", "人来鸟不惊"], "Why didn't village kids know the poet?", "Left too long", ["Wore a mask", "It was dark", "Wrong town"], "house", "儿童相见不相识，笑问客从何处来。", "Kids smile and ask where the guest is from!"],
    ["poe_49", 2, "接天莲叶无穷碧，下一句是？", "映日荷花别样红", ["小荷才露尖尖角", "早有蜻蜓立上头", "莲叶何田田"], "Which lake is praised in this poem?", "West Lake (西湖)", ["Pacific Ocean", "Yellow River", "Moon Pond"], "flower", "杨万里《晓出净慈寺送林子方》：六月西湖荷花盛开！", "Endless green lotus leaves on West Lake!"],
    ["poe_50", 2, "爆竹声中一岁除，下一句是？", "春风送暖入屠苏", ["千门万户曈曈日", "总把新桃换旧符", "春风吹又生"], "Which Chinese festival is described?", "Spring Festival", ["Mid-Autumn", "Dragon Boat", "Qingming"], "house", "王安石《元日》描写过春节放爆竹、贴春联！", "Celebrates Chinese New Year!"],

    ["poe_51", 3, "千门万户曈曈日，下一句是？", "总把新桃换旧符", ["春风送暖入屠苏", "爆竹声中一岁除", "白日依山尽"], "What is \"桃符\" an ancient version of?", "Spring couplets", ["Paper kites", "Mooncakes", "Lanterns"], "sun", "“桃符”就是古代的春联！", "Peach wood charms became modern Spring Couplets!"],
    ["poe_52", 3, "蓬头稚子学垂纶，下一句是？", "侧坐莓苔草映身", ["路人借问遥招手", "怕得鱼惊不应人", "独钓寒江雪"], "What does \"垂纶\" mean in the poem?", "Go fishing", ["Fly a kite", "Pick flowers", "Climb a tree"], "fish", "胡令能《小儿垂钓》：“垂纶”指钓鱼。", "A messy-haired kid learning to fish!"],
    ["poe_53", 3, "路人借问遥招手，下一句是？", "怕得鱼惊不应人", ["侧坐莓苔草映身", "蓬头稚子学垂纶", "笑问客从何处来"], "Why did the boy wave instead of speak?", "Afraid to scare fish", ["Lost his voice", "Too far", "Didn't know"], "fish", "路人借问遥招手，怕得鱼惊不应人！真机灵！", "He waved silently so he wouldn't scare the fish!"],
    ["poe_54", 3, "碧玉妆成一树高，下一句是？", "万条垂下绿丝绦", ["不知细叶谁裁出", "二月春风似剪刀", "拂堤杨柳醉春烟"], "Which tree is praised in \"Ode to Willow\"?", "Willow tree", ["Pine tree", "Apple tree", "Oak tree"], "tree", "贺知章《咏柳》：万条垂下绿丝绦。", "Willow branches hang like green silk ribbons!"],
    ["poe_55", 3, "不知细叶谁裁出，下一句是？", "二月春风似剪刀", ["万条垂下绿丝绦", "碧玉妆成一树高", "能开二月花"], "What are the \"scissors\" shaping leaves?", "Spring breeze", ["Sharp birds", "Raindrops", "Sunlight"], "leaf", "二月春风似剪刀，巧妙的比喻！", "Spring breeze is compared to clever scissors!"],
    ["poe_56", 3, "竹外桃花三两枝，下一句是？", "春江水暖鸭先知", ["蒌蒿满地芦芽短", "正是河豚欲上时", "白毛浮绿水"], "Who feels the spring river warm first?", "Ducks", ["Cats", "Rabbits", "Eagles"], "duck", "苏轼《惠崇春江晚景》：春江水暖鸭先知。", "Ducks swimming feel the water warming first!"],
    ["poe_57", 3, "孤帆远影碧空尽，下一句是？", "唯见长江天际流", ["故人西辞黄鹤楼", "烟花三月下扬州", "黄河入海流"], "Which famous river is in this poem?", "Yangtze River", ["Yellow River", "Nile River", "Amazon"], "boat", "李白《黄鹤楼送孟浩然之广陵》：唯见长江天际流。", "Watching a friend's sail vanish on the Yangtze!"],
    ["poe_58", 3, "故人西辞黄鹤楼，下一句是？", "烟花三月下扬州", ["孤帆远影碧空尽", "唯见长江天际流", "千里江陵一日还"], "Which city did Meng Haoran sail to?", "Yangzhou", ["Beijing", "Chengdu", "Xi'an"], "boat", "故人西辞黄鹤楼，烟花三月下扬州。", "Sailing to blossom-filled Yangzhou in March!"],
    ["poe_59", 3, "劝君更尽一杯酒，下一句是？", "西出阳关无故人", ["渭城朝雨浥轻尘", "客舍青青柳色新", "不及汪伦送我情"], "What theme is \"Sending off Yuan Er\"?", "Farewell", ["Birthday", "Harvest", "New Year"], "cup", "王维《送元二使安西》：经典送别诗！", "A touching farewell toast to a dear friend."],
    ["poe_60", 3, "独在异乡为异客，下一句是？", "每逢佳节倍思亲", ["遥知兄弟登高处", "遍插茱萸少一人", "低头思故乡"], "Which festival is \"Double Ninth\"?", "Chongyang (重阳节)", ["Lantern", "Spring", "Children's"], "mountain", "王维《九月九日忆山东兄弟》：重阳节登高思亲！", "Missing family on the Double Ninth Festival!"],
    ["poe_61", 3, "春风又绿江南岸，下一句是？", "明月何时照我还", ["京口瓜洲一水间", "钟山只隔数重山", "举头望明月"], "Which word did Wang Anshi famously polish?", "绿 (Green)", ["风 (Wind)", "月 (Moon)", "水 (Water)"], "moon", "王安石《泊船瓜洲》反复推敲“绿”字，千古佳话！", "Famous for choosing the vivid verb \"green\"!"],
    ["poe_62", 3, "咬定青山不放松，下一句是？", "立根原在破岩中", ["千磨万击还坚劲", "任尔东西南北风", "入竹万竿斜"], "Which plant does \"Bamboo Rock\" praise?", "Bamboo", ["Rose", "Lotus", "Grass"], "tree", "郑燮《竹石》赞美竹子坚韧不拔的精神！", "Praises the unyielding strength of bamboo!"],
    ["poe_63", 3, "千锤万凿出深山，下一句是？", "烈火焚烧若等闲", ["粉骨碎身浑不怕", "要留清白在人间", "立根原在破岩中"], "Who wrote \"Song of Lime (石灰吟)\"?", "Yu Qian (于谦)", ["Li Bai", "Du Fu", "Bai Juyi"], "mountain", "于谦《石灰吟》表达清清白白做人的志向！", "Yu Qian's poem about integrity and courage!"],
    ["poe_64", 3, "窗含西岭千秋雪，下一句是？", "门泊东吴万里船", ["两个黄鹂鸣翠柳", "一行白鹭上青天", "轻舟已过万重山"], "Who wrote \"Two golden orioles...\"?", "Du Fu (杜甫)", ["Li Bai", "Wang Wei", "Su Shi"], "mountain", "杜甫被称为“诗圣”，李白被称为“诗仙”！", "Du Fu is honored as the Sage of Poetry!"],
    ["poe_65", 3, "飞流直下三千尺用了什么修辞手法？", "夸张", ["拟人", "设问", "反问"], "What literary device is \"3000 feet straight down\"?", "Hyperbole", ["Riddle", "Pun", "Dialogue"], "water", "三千尺形容瀑布极高极壮观，运用了夸张手法！", "Exaggeration (hyperbole) shows the grand height!"],
    ["poe_66", 3, "“诗仙”指的是唐代哪位大诗人？", "李白", ["杜甫", "白居易", "孟浩然"], "Who is nicknamed the \"Immortal Poet (诗仙)\"?", "Li Bai", ["Du Fu", "Wang Wei", "Su Shi"], "moon", "李白人称“诗仙”，豪放飘逸！", "Li Bai is beloved as China's Immortal Poet!"],
    ["poe_67", 3, "“诗圣”指的是唐代哪位大诗人？", "杜甫", ["李白", "骆宾王", "李绅"], "Who is honored as the \"Poet Sage (诗圣)\"?", "Du Fu", ["Li Bai", "Meng Jiao", "Zhang Ji"], "book", "杜甫心怀天下，被称为“诗圣”！", "Du Fu is revered as the Poet Sage!"],
    ["poe_68", 3, "“两岸猿声啼不住”中的“猿”指的是？", "猿猴", ["老鹰", "野鸭", "老虎"], "In \"Early Departure\", what is \"猿\"?", "Apes/Monkeys", ["Eagles", "Ducks", "Tigers"], "mountain", "三峡两岸山高林密，古时常闻猿猴啼鸣！", "Refers to apes calling across the gorges!"],
    ["poe_69", 3, "“儿童散学归来早”中的“散学”意思是？", "放学", ["上学", "考试", "春游"], "What does \"散学\" mean in old Chinese?", "School is out", ["Go to class", "Take a test", "Sleep"], "book", "“散学”就是现在说的“放学”！", "Means finishing school for the day!"],
    ["poe_70", 3, "“停车坐爱枫林晚”中的“坐”意思是？", "因为", ["坐下", "乘坐", "位置"], "What does \"坐\" mean in Du Mu's \"Mountain Trip\"?", "Because", ["Sit down", "Ride", "Stand"], "leaf", "古诗中“坐爱枫林晚”的“坐”是“因为”的意思！", "Classical usage: \"坐\" means \"because\"!"]
  ];

  var ITEMS = [];
  for (var i = 0; i < RAW.length; i++) {
    var r = RAW[i];
    ITEMS.push({
      id: r[0],
      level: r[1],
      prompt: { zh: r[2], en: r[5] },
      mainText: { zh: r[2].replace("，下一句是？", ""), en: "Poetry" },
      answer: { zh: r[3], en: r[6] },
      wrongs: { zh: r[4], en: r[7] },
      illus: r[8],
      tip: { zh: r[9], en: r[10] }
    });
  }

  if (window.MeowPackRegistry) {
    window.MeowPackRegistry.register({
      id: "zh_poetry_kids",
      version: "2.0.0",
      type: "custom_qa",
      title: { zh: "小学必背古诗与赏析（70题）", en: "Chinese Kids Poetry & Meanings (70)" },
      desc: { zh: "必背古诗接句、诗仙诗圣作者与古诗字义赏析", en: "70 classic poems, poets & meanings" },
      defaultEnabled: true,
      items: ITEMS
    });
  }
})();
