/* =========================================================
 * MeowStudy v6.0 - 自然百科、天文地理与生活安全题库包 (72 题)
 * 严格 ES5，零现代 Emoji，中英双语
 * ========================================================= */

(function () {
  var RAW = [
    ["sci_01", 1, "过马路看见什么颜色的灯可以走斑马线？", "绿灯", ["红灯", "紫灯", "黑灯"], "Safe traffic light to cross?", "Green light", ["Red light", "Purple light", "Black light"], "traffic", "红灯停，绿灯行！", "Red stops, green goes!", "交通安全", "Traffic"],
    ["sci_02", 1, "每天早晚都要认真做的护牙好习惯是？", "刷牙漱口", ["吃很多糖", "不喝水", "咬铅笔"], "Daily habit for healthy teeth?", "Brush teeth", ["Eat candy", "Bite pens", "No water"], "tooth", "早晚刷牙不长蛀牙！", "Brush twice daily!", "护牙习惯", "Teeth"],
    ["sci_03", 1, "看书或学习后，怎么让眼睛休息？", "看看远处绿树", ["贴着屏幕看", "在黑屋里看", "揉揉脏眼睛"], "Best way to rest eyes?", "Look far away", ["Stare closer", "Dark room", "Rub eyes"], "eye", "远眺放松睫状肌！", "Look into the distance!", "爱护眼睛", "Eye Care"],
    ["sci_04", 1, "一年四季中哪个季节最暖和、百花盛开？", "春天", ["冬天", "极夜", "台风天"], "Season when flowers bloom?", "Spring", ["Winter", "Midnight", "Frost"], "flower", "春天暖和百花开！", "Spring brings blossoms!", "认识四季", "Seasons"],
    ["sci_05", 1, "小蝌蚪长大后会变成哪种动物？", "青蛙", ["小猫", "小鸡", "金鱼"], "What does a tadpole become?", "A frog", ["A kitten", "A duck", "A fish"], "frog", "小蝌蚪长出腿变青蛙！", "Tadpoles grow into frogs!", "青蛙蜕变", "Life Cycle"],
    ["sci_06", 1, "吃饭前和户外回家后，第一件事做什么？", "用肥皂洗手", ["直接拿蛋糕", "擦在衣服上", "摸小嘴巴"], "First thing before eating?", "Wash hands", ["Touch eyes", "Eat right away", "Wipe shirt"], "hand", "流水肥皂洗手赶走细菌！", "Wash with soap & water!", "勤洗手", "Hygiene"],
    ["sci_07", 1, "太阳每天早晨从哪个方向升起？", "东方", ["西方", "北方", "南方"], "Direction the Sun rises?", "East", ["West", "North", "South"], "sun", "太阳东升西落！", "Rises East, sets West!", "太阳方向", "Sunrise"],
    ["sci_08", 1, "哪种动物是用鳃在水里呼吸的鱼类？", "小金鱼", ["小白兔", "小蝴蝶", "大熊猫"], "Which breathes with gills?", "Goldfish", ["Rabbit", "Butterfly", "Panda"], "fish", "鱼儿用鳃在水里呼吸！", "Fish breathe via gills!", "水里呼吸", "Gills"],
    ["sci_09", 1, "毛毛虫吐丝结茧，破茧后会变成什么？", "蝴蝶", ["青蛙", "小狗", "西瓜"], "What emerges from a cocoon?", "Butterfly", ["Frog", "Puppy", "Apple"], "butterfly", "毛毛虫蜕变成蝴蝶！", "Metamorphosis into butterfly!", "蝴蝶蜕变", "Butterfly"],
    ["sci_10", 1, "雨过天晴时天空出现的七彩桥叫什么？", "彩虹", ["云梯", "飞机", "月亮"], "Colorful arc after rain?", "Rainbow", ["Cloud", "Plane", "Moon"], "rain", "阳光折射出七色彩虹！", "Sunlight + rain = rainbow!", "七色彩虹", "Rainbow"],
    ["sci_11", 1, "我们居住的蓝色星球叫什么名字？", "地球", ["太阳", "月亮", "火星"], "Our blue home planet?", "Earth", ["Sun", "Moon", "Mars"], "ball", "地球是我们共同的家园！", "Earth is our blue home!", "蓝色星球", "Earth"],
    ["sci_12", 1, "国宝大熊猫最喜欢吃的食物是？", "竹子", ["辣条", "冰淇淋", "石头"], "Giant Panda's favorite food?", "Bamboo", ["Ice cream", "Stones", "Cookies"], "bear", "大熊猫爱吃新鲜竹子！", "Pandas love bamboo!", "国宝熊猫", "Panda"],
    ["sci_13", 1, "小朋友在马路上能追逐打闹吗？", "不能，很危险", ["可以跑得快", "可以踢球", "不用看车"], "Safe to run across streets?", "No, unsafe", ["Yes, run", "Play ball", "Ignore cars"], "traffic", "过马路左右看、不追跑！", "Never run across roads!", "马路安全", "Street Safety"],
    ["sci_14", 1, "在商场和爸妈走散了，向谁求助最安全？", "工作人员或警察", ["跟陌生人走", "躲进暗角", "乱跑出街"], "Lost in a mall—ask who?", "Staff or Police", ["Stranger", "Hide", "Run outside"], "house", "原地找穿制服人员求助！", "Ask uniformed staff!", "走失求助", "Stay Safe"],
    ["sci_15", 1, "哪种食物富含蛋白质、帮助长高？", "牛奶和鸡蛋", ["碳酸汽水", "棒棒糖", "薯片"], "Healthy foods to grow tall?", "Milk and eggs", ["Soda", "Candy", "Chips"], "milk", "牛奶鸡蛋营养均衡！", "Protein helps you grow!", "营养美食", "Nutrition"],
    ["sci_16", 1, "收到礼物或帮助时，有礼貌应该说？", "谢谢您", ["快拿来", "不理人", "快走开"], "Polite words for a gift?", "Thank you", ["Give me", "Go away", "Nothing"], "heart", "常说请和谢谢真有礼貌！", "Good manners matter!", "文明礼貌", "Manners"],
    ["sci_17", 2, "下面哪种物品绝对不能用湿手碰？", "电源插座", ["毛绒玩具", "故事书", "积木"], "Dangerous with wet hands?", "Power outlet", ["Plush toy", "Book", "Blocks"], "hand", "水能导电，湿手禁碰插座！", "Water conducts electricity!", "用电安全", "Electricity"],
    ["sci_18", 2, "月亮本身会发光吗？", "不会，反射太阳光", ["会，像灯泡", "冬天发光", "装了电池"], "Does the Moon make light?", "Reflects sunlight", ["Like a bulb", "In winter", "Batteries"], "moon", "月亮像镜子反射太阳光！", "Moon reflects Sun's light!", "月亮发光吗", "Moonlight"],
    ["sci_19", 2, "绿叶光合作用会吸收二氧化碳并放出？", "氧气", ["沙子", "黑烟", "盐巴"], "Leaves release what gas?", "Oxygen", ["Sand", "Smoke", "Salt"], "tree", "植物放出新鲜氧气！", "Trees give us oxygen!", "光合作用", "Oxygen"],
    ["sci_20", 2, "一年一共有几个月？", "12 个月", ["6 个月", "10 个月", "24 个月"], "Months in one year?", "12 months", ["6 months", "10 months", "24 months"], "clock", "一年 12 个月，一周 7 天！", "12 months in a year!", "一年几月", "Calendar"],
    ["sci_21", 2, "水在 0 摄氏度以下会变成什么？", "冰", ["火", "果汁", "沙子"], "Water below 0°C becomes?", "Ice", ["Fire", "Steam", "Juice"], "water", "水在 0℃ 结冰！", "Freezing point is 0°C!", "水的三态", "Freezing"],
    ["sci_22", 2, "被称为“沙漠之舟”的动物是？", "骆驼", ["企鹅", "鲸鱼", "青蛙"], "Ship of the Desert?", "Camel", ["Penguin", "Whale", "Frog"], null, "骆驼驼峰储存脂肪耐旱！", "Camels thrive in deserts!", "沙漠之舟", "Desert"],
    ["sci_23", 2, "为什么早睡有助于小朋友长高？", "深睡分泌生长激素", ["床能拉长人", "月亮吸力", "被子很重"], "Why sleep helps growth?", "Growth hormone", ["Bed stretches", "Moon pulls", "Heavy quilt"], "moon", "深睡眠时生长激素分泌最旺！", "Deep sleep triggers growth!", "早睡长高", "Sleep"],
    ["sci_24", 2, "蜜蜂采蜜时帮植物做了什么好事？", "传播花粉", ["咬断树根", "吃光叶子", "挡住太阳"], "How bees help flowers?", "Pollinate", ["Cut leaves", "Block sun", "Eat roots"], "flower", "传粉后花朵才能结果实！", "Pollination makes fruit!", "蜜蜂传粉", "Pollination"],
    ["sci_25", 3, "蜘蛛有几条腿？（昆虫是 6 条腿）", "8 条腿", ["4 条腿", "6 条腿", "10 条腿"], "How many legs on a spider?", "8 legs", ["4 legs", "6 legs", "10 legs"], null, "蜘蛛是蛛形纲，有 8 条腿！", "Spiders have 8 legs!", "蜘蛛几条腿", "Arachnids"],
    ["sci_26", 3, "地球绕着谁转一圈是一年？", "太阳", ["月亮", "火星", "云朵"], "Earth orbits what yearly?", "The Sun", ["The Moon", "Mars", "Cloud"], "sun", "地球公转太阳一圈约 365 天！", "Earth orbits the Sun!", "地球公转", "Orbit"],
    ["sci_27", 3, "旧纸箱和干净塑料瓶属于哪类垃圾？", "可回收物", ["厨余垃圾", "有害垃圾", "其他垃圾"], "Clean boxes & bottles bin?", "Recycling", ["Food waste", "Toxic", "Soil"], "book", "废纸塑料属于可回收物！", "Recycle paper & plastic!", "垃圾分类", "Recycling"],
    ["sci_28", 3, "哪种鸟白天睡觉、晚上捉田鼠？", "猫头鹰", ["大公鸡", "小燕子", "鸭子"], "Nocturnal mouse-hunting bird?", "Owl", ["Rooster", "Duck", "Chicken"], "bird", "猫头鹰夜视力超强！", "Owls hunt at night!", "森林卫士", "Owl"],
    ["sci_29", 3, "室内遇地震时，哪里躲避更安全？", "坚固桌下或内墙角", ["乘电梯下楼", "站到阳台上", "靠着玻璃窗"], "Safest spot in earthquake?", "Under sturdy desk", ["Elevator", "Balcony", "By window"], "house", "伏地遮挡抓牢，切忌乘电梯！", "Drop, cover, hold on!", "防震常识", "Earthquake"],
    ["sci_30", 3, "白光经三棱镜可分解成几种彩虹色？", "7 种", ["2 种", "3 种", "100 种"], "Main colors in a rainbow?", "7 colors", ["2 colors", "3 colors", "100 colors"], "sun", "红橙黄绿青蓝紫 7 色！", "7 colors in white light!", "光的色散", "Prism"],
    ["sci_31", 3, "冬天呼气出现“白雾”是因为？", "水蒸气遇冷凝结", ["嘴里着火了", "吐出了雪花", "吸入了云朵"], "Why see breath in winter?", "Water condenses", ["Fire inside", "Snow", "Magic"], "cloud", "暖水蒸气遇冷液化成小水滴！", "Warm vapor condenses!", "液化现象", "Condense"],
    ["sci_32", 3, "大海里的鲸鱼属于鱼类还是哺乳动物？", "哺乳动物", ["鱼类", "昆虫", "植物"], "Are whales fish or mammals?", "Mammals", ["Fish", "Insects", "Plants"], "water", "鲸鱼用肺呼吸、胎生哺乳！", "Whales breathe air & nurse!", "海洋巨兽", "Whale"],

    // ---- 新增 40 道进阶自然、天文、人体、物理与地理常识（L2 / L3） ----
    ["sci_33", 2, "太阳系中离太阳最近的行星是？", "水星", ["地球", "木星", "海王星"], "Planet closest to the Sun?", "Mercury", ["Earth", "Jupiter", "Neptune"], "sun", "八大行星由近到远：水金地火木土天海！", "Mercury is closest to the Sun!", "太阳系", "Solar System"],
    ["sci_34", 2, "太阳系中体积最大的行星是？", "木星", ["水星", "火星", "地球"], "Largest planet in Solar System?", "Jupiter", ["Mercury", "Mars", "Earth"], "ball", "木星是巨大的气态行星！", "Jupiter is the gas giant king!", "最大行星", "Jupiter"],
    ["sci_35", 2, "哪颗行星因为表面氧化铁呈红色，叫“红色星球”？", "火星", ["金星", "土星", "海王星"], "Which is the Red Planet?", "Mars", ["Venus", "Saturn", "Neptune"], "ball", "火星土壤富含铁锈呈红色！", "Iron oxide makes Mars red!", "红色星球", "Mars"],
    ["sci_36", 2, "哪颗行星戴着最显眼的美丽大光环？", "土星", ["水星", "火星", "地球"], "Famous planet with bright rings?", "Saturn", ["Mercury", "Mars", "Earth"], "star", "土星光环由无数冰块和岩石组成！", "Saturn's rings are ice & rock!", "光环行星", "Saturn"],
    ["sci_37", 2, "人体中不停跳动、把血液送到全身的器官是？", "心脏", ["牙齿", "眉毛", "指甲"], "Organ pumping blood in body?", "Heart", ["Teeth", "Hair", "Nails"], "heart", "心脏像水泵一样日夜跳动！", "Your heart pumps blood 24/7!", "人体引擎", "Heart"],
    ["sci_38", 2, "我们吸气时，空气进入胸腔的哪个器官？", "肺", ["胃", "耳朵", "骨头"], "Organ used for breathing air?", "Lungs", ["Stomach", "Ears", "Bones"], "cloud", "肺帮我们吸入氧气、呼出二氧化碳！", "Lungs absorb oxygen!", "呼吸器官", "Lungs"],
    ["sci_39", 2, "下面哪种动物会“冬眠”，冬天不吃不喝睡觉？", "青蛙和熊", ["大象", "长颈鹿", "企鹅"], "Which animals hibernate?", "Frogs & Bears", ["Elephants", "Giraffes", "Penguins"], "bear", "刺猬、青蛙、熊和蛇会冬眠过冬！", "Bears and frogs hibernate!", "动物冬眠", "Hibernate"],
    ["sci_40", 2, "端午节吃粽子、赛龙舟是为了纪念谁？", "屈原", ["李白", "孙悟空", "鲁班"], "Dragon Boat Festival honors?", "Qu Yuan", ["Li Bai", "Sun Wukong", "Lu Ban"], "boat", "农历五月初五端午节纪念诗人屈原！", "Honors ancient poet Qu Yuan!", "传统节日", "Festival"],
    ["sci_41", 2, "中秋节在农历几月十五，赏月吃月饼？", "八月十五", ["正月十五", "五月初五", "九月初九"], "Mid-Autumn Festival lunar date?", "8th month 15th", ["1st month 15th", "5th month 5th", "9th month 9th"], "moon", "农历八月十五月最圆！", "15th day of 8th lunar month!", "中秋节", "Mid-Autumn"],
    ["sci_42", 2, "元宵节（猜灯谜、吃汤圆）是在农历哪天？", "正月十五", ["八月十五", "七月初七", "腊月初八"], "Lantern Festival lunar date?", "1st month 15th", ["8th month 15th", "7th month 7th", "12th month 8th"], "moon", "正月十五闹元宵！", "Marks the end of New Year!", "元宵节", "Lantern"],
    ["sci_43", 2, "哪种鸟不能飞，却特别擅长在冰海里游泳？", "企鹅", ["老鹰", "麻雀", "喜鹊"], "Flightless bird great at swimming?", "Penguin", ["Eagle", "Sparrow", "Swallow"], "bird", "企鹅翅膀进化成了“船桨”！", "Penguins swim with flippers!", "南极企鹅", "Penguin"],
    ["sci_44", 2, "陆地上跑得最快的动物是？", "猎豹", ["乌龟", "考拉", "树懒"], "Fastest land animal?", "Cheetah", ["Turtle", "Koala", "Sloth"], "cat", "猎豹冲刺时速可超过 100 公里！", "Cheetahs sprint over 100 km/h!", "陆地冠军", "Cheetah"],
    ["sci_45", 2, "世界上脖子最长、站在陆地上最高的动物是？", "长颈鹿", ["河马", "袋鼠", "小羊"], "Tallest land animal?", "Giraffe", ["Hippo", "Kangaroo", "Sheep"], "tree", "长颈鹿可以吃到高高的树梢嫩叶！", "Giraffes reach treetop leaves!", "高个冠军", "Giraffe"],
    ["sci_46", 2, "指南针的红色指针（N极）永远指向哪个方向？", "北方", ["东方", "西方", "南方"], "Compass N needle points to?", "North", ["East", "West", "South"], "sun", "地球本身像一块大磁铁，指南针指北！", "Points to Earth's Magnetic North!", "指南针", "Compass"],
    ["sci_47", 2, "雨滴是从天上的什么里落下来的？", "积满水滴的云", ["太阳表面", "月亮背面", "星星碎片"], "Where do raindrops fall from?", "Heavy clouds", ["The Sun", "The Moon", "Stars"], "rain", "云中小水滴越聚越重就变成雨落下！", "Clouds get heavy and rain falls!", "雨的形成", "Rain"],
    ["sci_48", 2, "植物主要靠哪个部位从泥土里吸收水分？", "根", ["花瓣", "果皮", "树皮"], "Plant part absorbing soil water?", "Roots", ["Petals", "Peel", "Bark"], "flower", "植物的根扎在土里吸收水和养分！", "Roots drink water from soil!", "植物结构", "Roots"],
    ["sci_49", 2, "下面哪种蔬菜吃的是植物的“根”？", "胡萝卜", ["白菜叶", "西红柿", "花椰菜"], "Which veggie is a root?", "Carrot", ["Lettuce", "Tomato", "Broccoli"], "leaf", "胡萝卜、白萝卜和红薯都是根！", "Carrots are edible taproots!", "植物餐桌", "Roots"],
    ["sci_50", 2, "水沸腾烧开时（标准气压）温度是多少？", "100 摄氏度", ["0 摄氏度", "37 摄氏度", "50 摄氏度"], "Boiling point of water?", "100°C", ["0°C", "37°C", "50°C"], "water", "0℃ 结冰，100℃ 沸腾，人体约 37℃！", "Water boils at 100°C!", "沸点常识", "Boiling"],
    ["sci_51", 2, "健康小朋友的正常体温大约是多少摄氏度？", "36.5~37℃", ["20℃", "45℃", "0℃"], "Normal human body temperature?", "Around 37°C", ["20°C", "45°C", "0°C"], "heart", "超过 37.3℃~37.5℃ 就可能发烧啦！", "Healthy body temp is ~37°C!", "体温常识", "Body Temp"],
    ["sci_52", 2, "雷雨天我们总是先看到闪电，还是先听到雷声？", "先看到闪电", ["先听到雷声", "完全一样", "看运气"], "See lightning or hear thunder first?", "Lightning first", ["Thunder first", "Always same", "Random"], "rain", "光速比声速快得多，所以先见闪电！", "Light travels much faster than sound!", "光速声速", "Lightning"],

    ["sci_53", 3, "发生昼夜交替（白天和黑夜）的原因是？", "地球自转", ["地球公转", "太阳熄灭", "月亮挡住"], "What causes day and night?", "Earth's rotation", ["Earth's orbit", "Sun turns off", "Moon blocks"], "sun", "地球每 24 小时自转一圈，朝向太阳是白天！", "Earth spins once every 24 hours!", "昼夜交替", "Rotation"],
    ["sci_54", 3, "四季更替主要是地球倾斜着围绕什么公转？", "太阳", ["月亮", "北极星", "火星"], "What causes the four seasons?", "Tilted orbit of Sun", ["Moon's orbit", "Cloud cover", "Wind speed"], "sun", "地轴倾斜 + 绕太阳公转造就春夏秋冬！", "Earth's tilt while orbiting the Sun!", "四季成因", "Seasons"],
    ["sci_55", 3, "闰年比平年多一天，多出的那一天是几月几日？", "2月29日", ["1月32日", "6月31日", "12月32日"], "Extra day in a Leap Year?", "Feb 29", ["Jan 32", "Jun 31", "Dec 32"], "clock", "平年 365 天（2月28天），闰年 366 天（2月29天）！", "Leap years have February 29!", "闰年奥秘", "Leap Year"],
    ["sci_56", 3, "磁铁的两个磁极，同极（N与N）靠近会怎样？", "互相排斥推开", ["紧紧吸在一起", "变成塑料", "消失不见"], "Two North poles of magnets?", "Repel each other", ["Attract tightly", "Melt", "Vanish"], null, "磁铁“同极相斥，异极相吸”！", "Like poles repel, opposites attract!", "磁铁规律", "Magnets"],
    ["sci_57", 3, "声音能传到耳朵里，但声音能在真空的太空传播吗？", "不能", ["能，声音更大", "只在白天能", "看温度"], "Can sound travel in outer space?", "No (vacuum)", ["Yes, louder", "Only daytime", "Only cold"], "star", "声音需要空气/水/固体等介质，太空真空无法传声！", "Sound needs matter; space is vacuum!", "声音传播", "Sound"],
    ["sci_58", 3, "蝙蝠夜间飞行躲避障碍物主要靠什么？", "超声波回声定位", ["明亮的眼睛", "长长胡须", "亮灯照路"], "How do bats navigate in the dark?", "Echolocation", ["Flashlight eyes", "Long whiskers", "Starlight"], "moon", "蝙蝠发出超声波听回声，科学家受启发发明雷达！", "Bats bounce sound waves (echolocation)!", "仿生科技", "Bats"],
    ["sci_59", 3, "世界上面积最大的大洋是？", "太平洋", ["大西洋", "印度洋", "北冰洋"], "Largest ocean on Earth?", "Pacific Ocean", ["Atlantic", "Indian", "Arctic"], "water", "四大洋：太平洋最大，北冰洋最小！", "The Pacific is Earth's biggest ocean!", "世界大洋", "Oceans"],
    ["sci_60", 3, "中国最长的河流是哪一条？", "长江", ["黄河", "珠江", "黑龙江"], "Longest river in China?", "Yangtze River", ["Yellow River", "Pearl River", "Liao River"], "water", "长江全长约 6300 公里，中国第一长河！", "Yangtze is ~6,300 km long!", "中国地理", "Yangtze"],
    ["sci_61", 3, "世界最高峰珠穆朗玛峰位于哪座山脉？", "喜马拉雅山脉", ["阿尔卑斯山", "泰山", "黄山"], "Mount Everest belongs to?", "Himalayas", ["Alps", "Andes", "Rockies"], "mountain", "珠穆朗玛峰海拔约 8848.86 米！", "Everest stands in the Himalayas!", "世界最高峰", "Everest"],
    ["sci_62", 3, "以下哪种动物属于“两栖动物”（幼体水生、成体水陆两栖）？", "青蛙和蝾螈", ["乌龟", "鳄鱼", "鲤鱼"], "Which is an amphibian?", "Frog", ["Turtle", "Crocodile", "Carp"], "frog", "乌龟鳄鱼是爬行动物，青蛙是两栖动物！", "Frogs live in water & on land!", "两栖动物", "Amphibian"],
    ["sci_63", 3, "以下哪种动物虽然会飞，但属于哺乳动物而非鸟类？", "蝙蝠", ["老鹰", "企鹅", "鸵鸟"], "Only mammal that truly flies?", "Bat", ["Eagle", "Penguin", "Ostrich"], "moon", "蝙蝠胎生哺乳，是唯一真正会飞的哺乳动物！", "Bats are flying mammals!", "飞行哺乳", "Bat"],
    ["sci_64", 3, "太阳落山后面向夕阳站立，你的左手边是什么方向？", "南方", ["北方", "东方", "西方"], "Face sunset (West)—left hand is?", "South", ["North", "East", "West"], "sun", "面西背东，左南右北！", "Facing West: left is South, right is North!", "方向推理", "Directions"],
    ["sci_65", 3, "早晨面向太阳升起的方向，你的右手边是什么方向？", "南方", ["北方", "西方", "东方"], "Face sunrise (East)—right hand is?", "South", ["North", "West", "East"], "sun", "面东背西，左北右南！", "Facing East: left is North, right is South!", "辨别方向", "Directions"],
    ["sci_66", 3, "一年二十四节气中，白天最长、夜晚最短的是？", "夏至", ["冬至", "春分", "秋分"], "Longest day of the year?", "Summer Solstice", ["Winter Solstice", "Spring Equinox", "Autumn Equinox"], "sun", "夏至白昼最长，冬至黑夜最长，春分秋分昼夜平分！", "Summer Solstice has the most daylight!", "二十四节气", "Solstice"],
    ["sci_67", 3, "为什么切洋葱时容易流眼泪？", "挥发刺激性气体", ["洋葱太难过", "洋葱很烫", "洋葱有灰尘"], "Why do chopped onions make tears?", "Irritating gas", ["Onions are sad", "Very hot", "Dusty"], "eye", "切开洋葱细胞会释放含硫气体刺激眼睛流泪！", "Sulfur gas irritates your eyes!", "生活化学", "Onions"],
    ["sci_68", 3, "灭火器不能直接扑灭哪种火灾（也绝对不能泼水）？", "带电电器或油锅起火", ["废纸堆起火", "木头起火", "干草起火"], "Never pour water on what fire?", "Oil or electric fire", ["Paper fire", "Wood fire", "Grass fire"], "water", "油比水轻会浮开火势，水能导电！油锅起火应盖锅盖！", "Water spreads oil fire & conducts electricity!", "消防安全", "Fire Safety"],
    ["sci_69", 3, "中国古代“四大发明”不包括哪一项？", "蒸汽机", ["造纸术", "指南针", "印刷术"], "NOT one of China's 4 Great Inventions?", "Steam engine", ["Papermaking", "Compass", "Printing"], "book", "四大发明：造纸术、印刷术、指南针、火药！", "Paper, printing, compass & gunpowder!", "历史科技", "Inventions"],
    ["sci_70", 3, "为什么热气球能飞到高空中？", "热空气比冷空气轻", ["里面装了弹簧", "扇动翅膀", "磁铁吸上去"], "Why do hot air balloons rise?", "Hot air is lighter", ["Springs inside", "Flapping wings", "Magnets"], "balloon", "空气受热膨胀变轻，产生向上浮力！", "Warm air is less dense than cool air!", "浮力原理", "Balloon"],
    ["sci_71", 3, "用过的废旧干电池应该扔进哪种垃圾桶？", "有害垃圾", ["厨余垃圾", "可回收物", "其他垃圾"], "Where do hazardous batteries go?", "Hazardous waste", ["Food waste", "Paper bin", "Garden"], null, "电池含重金属，归类有害垃圾妥善回收！", "Batteries contain heavy metals!", "环保分类", "Hazardous"],
    ["sci_72", 3, "以下哪颗星在北半球夜空中几乎不动，可以指示正北方向？", "北极星", ["流星", "月球", "金星"], "Star marking True North in night sky?", "Polaris (North Star)", ["Meteor", "Moon", "Venus"], "star", "北斗七星勺口两颗星连线延长 5 倍就能找到北极星！", "Polaris sits right above the North Pole!", "星空认路", "North Star"]
  ];

  var ITEMS = [];
  for (var i = 0; i < RAW.length; i++) {
    var r = RAW[i];
    ITEMS.push({
      id: r[0],
      level: r[1],
      prompt: { zh: r[2], en: r[5] },
      mainText: { zh: r[11] || "科学百科", en: r[12] || "Science" },
      answer: { zh: r[3], en: r[6] },
      wrongs: { zh: r[4], en: r[7] },
      illus: r[8],
      tip: { zh: r[9], en: r[10] }
    });
  }

  if (window.MeowPackRegistry) {
    window.MeowPackRegistry.register({
      id: "kids_life_science",
      version: "2.0.0",
      type: "custom_qa",
      title: { zh: "自然百科与天文地理（72题）", en: "Kids Science, Space & Safety (72)" },
      desc: { zh: "太阳系、人体奥秘、动植物、物理常识与安全礼仪", en: "72 nature, space, physics & safety facts" },
      defaultEnabled: true,
      items: ITEMS
    });
  }
})();
