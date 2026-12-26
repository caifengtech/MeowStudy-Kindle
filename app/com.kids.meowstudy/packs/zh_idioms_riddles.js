/* =========================================================
 * MeowStudy v6.0 - 成语、反义词、量词与趣味字谜进阶题库包 (120 题)
 * 严格 ES5，零现代 Emoji，中英双语友好
 * 格式：[id, level, zhPrompt, zhMain, zhAns, [zhW1,zhW2,zhW3], enPrompt, enMain, enAns, [enW1,enW2,enW3], tipZh, tipEn]
 * ========================================================= */

(function () {
  var RAW = [
    // ================= A. 经典成语填空与寓意 (40 题) =================
    ["idm_01", 1, "补全成语：画蛇添（？）", "画蛇添___", "足", ["手", "尾", "翼"], "Idiom: Draw a snake and add ___?", "画蛇添___", "Feet (足)", ["Wings", "Ears", "Hat"], "画蛇添足：做了多余的事反而不好。", "Adding feet to a drawn snake ruins it!"],
    ["idm_02", 1, "补全成语：守株待（？）", "守株待___", "兔", ["猫", "羊", "鹿"], "Idiom: Wait by a tree stump for a ___?", "守株待___", "Rabbit (兔)", ["Tiger", "Fish", "Bird"], "守株待兔：想不劳而获是不行的。", "Waiting by a stump for a lucky rabbit!"],
    ["idm_03", 1, "补全成语：对牛弹（？）", "对牛弹___", "琴", ["鼓", "歌", "棋"], "Idiom: Play the ___ to a cow?", "对牛弹___", "Lute (琴)", ["Drum", "Flute", "Bell"], "对牛弹琴：对外行讲深奥道理听不懂。", "Playing fine music to a cow who can't understand."],
    ["idm_04", 1, "补全成语：亡羊补（？）", "亡羊补___", "牢", ["衣", "门", "网"], "Idiom: Mend the ___ after losing sheep?", "亡羊补___", "Fold/Pen (牢)", ["Hat", "Boat", "Road"], "亡羊补牢：出了错及时改正还不晚。", "Better late than never to fix a mistake!"],
    ["idm_05", 1, "补全成语：井底之（？）", "井底之___", "蛙", ["鱼", "鸟", "虫"], "Idiom: A ___ at the bottom of a well?", "井底之___", "Frog (蛙)", ["Bear", "Duck", "Lion"], "井底之蛙：比喻见识很短浅。", "A frog in a well thinks the sky is tiny!"],
    ["idm_06", 1, "补全成语：狐假虎（？）", "狐假虎___", "威", ["爪", "牙", "尾"], "Idiom: The fox borrows the tiger's ___?", "狐假虎___", "Might (威)", ["Fur", "Tail", "Food"], "狐假虎威：借别人威风吓唬人。", "A fox pretending to have a tiger's power!"],
    ["idm_07", 1, "补全成语：一举两（？）", "一举两___", "得", ["失", "回", "边"], "Idiom: Kill two birds with one stone = 一举两___?", "一举两___", "Gains (得)", ["Runs", "Days", "Ways"], "一举两得：做一件事得到两种好处。", "One action brings two good results!"],
    ["idm_08", 1, "补全成语：五颜六（？）", "五颜六___", "色", ["花", "光", "彩"], "Idiom: Colorful = 五颜六___?", "五颜六___", "Colors (色)", ["Stars", "Days", "Trees"], "五颜六色：形容色彩非常丰富。", "Full of bright varied colors!"],
    ["idm_09", 1, "补全成语：一心一（？）", "一心一___", "意", ["手", "步", "天"], "Idiom: Wholeheartedly = 一心一___?", "一心一___", "Mind (意)", ["Foot", "Ear", "Book"], "一心一意：做事专心致志不三心二意。", "Doing something with full focus!"],
    ["idm_10", 1, "补全成语：三心二（？）", "三心二___", "意", ["手", "足", "头"], "Idiom: Half-hearted = 三心二___?", "三心二___", "Minds (意)", ["Eyes", "Hats", "Cups"], "三心二意：做事不专心。", "Unfocused and easily distracted!"],

    ["idm_11", 2, "补全成语：刻舟求（？）", "刻舟求___", "剑", ["鱼", "水", "金"], "Idiom: Notch the boat to find a dropped ___?", "刻舟求___", "Sword (剑)", ["Fish", "Coin", "Shoe"], "刻舟求剑：船已动，不知变通找不到剑。", "Things move on—don't be rigid!"],
    ["idm_12", 2, "补全成语：掩耳盗（？）", "掩耳盗___", "铃", ["马", "金", "米"], "Idiom: Plug ears while stealing a ___?", "掩耳盗___", "Bell (铃)", ["Cake", "Book", "Cat"], "掩耳盗铃：自己欺骗自己。", "Covering your own ears won't hide the bell's ring!"],
    ["idm_13", 2, "补全成语：自相矛（？）", "自相矛___", "盾", ["刀", "枪", "箭"], "Idiom: Self-contradiction = Spear & ___?", "自相矛___", "Shield (盾)", ["Bow", "Axe", "Ship"], "自相矛盾：前后说话互相冲突。", "A spear that pierces all vs a shield nothing pierces!"],
    ["idm_14", 2, "补全成语：拔苗助（？）", "拔苗助___", "长", ["高", "大", "快"], "Idiom: Pull seedlings up to help them ___?", "拔苗助___", "Grow (长)", ["Run", "Fly", "Sing"], "拔苗助长：急于求成反而坏事。", "Pulling sprouts up kills them—patience matters!"],
    ["idm_15", 2, "补全成语：盲人摸（？）", "盲人摸___", "象", ["虎", "牛", "马"], "Idiom: Blind men feeling an ___?", "盲人摸___", "Elephant (象)", ["Ant", "Frog", "Duck"], "盲人摸象：只看局部不看整体。", "Seeing only one part misses the whole picture!"],
    ["idm_16", 2, "补全成语：画龙点（？）", "画龙点___", "睛", ["头", "尾", "鳞"], "Idiom: Paint a dragon and dot the ___?", "画龙点___", "Eyes (睛)", ["Tail", "Claws", "Horn"], "画龙点睛：关键一笔让作品生动传神。", "The final vital touch brings art to life!"],
    ["idm_17", 2, "补全成语：水滴石（？）", "水滴石___", "穿", ["碎", "裂", "落"], "Idiom: Dripping water ___ through stone?", "水滴石___", "Pierces (穿)", ["Jumps", "Paints", "Warms"], "水滴石穿：只要坚持就能成功。", "Steady small efforts achieve big goals!"],
    ["idm_18", 2, "补全成语：雪中送（？）", "雪中送___", "炭", ["冰", "水", "花"], "Idiom: Send ___ in snowy weather?", "雪中送___", "Charcoal (炭)", ["Ice", "Snow", "Wind"], "雪中送炭：在别人困难时及时帮助。", "Giving timely help when someone needs it most!"],
    ["idm_19", 2, "补全成语：锦上添（？）", "锦上添___", "花", ["草", "叶", "雪"], "Idiom: Add ___ onto fine brocade?", "锦上添___", "Flowers (花)", ["Mud", "Sand", "Ice"], "锦上添花：好上加好，更加完美。", "Making something already great even better!"],
    ["idm_20", 2, "补全成语：半途而（？）", "半途而___", "废", ["成", "归", "乐"], "Idiom: Give up halfway = 半途而___?", "半途而___", "Quit (废)", ["Win", "Jump", "Eat"], "半途而废：做事没坚持到底就放弃。", "Stopping halfway means never finishing!"],
    ["idm_21", 2, "补全成语：熟能生（？）", "熟能生___", "巧", ["力", "财", "快"], "Idiom: Practice makes ___?", "熟能生___", "Skill/Perfect (巧)", ["Sleep", "Noise", "Rain"], "熟能生巧：多练习就会越来越熟练。", "Practice leads to mastery!"],
    ["idm_22", 2, "补全成语：青出于（？）", "青出于___", "蓝", ["红", "绿", "白"], "Idiom: Indigo comes from ___ yet is deeper?", "青出于___", "Blue (蓝)", ["Red", "Pink", "Gray"], "青出于蓝：学生可以超越老师。", "Students can surpass their teachers!"],
    ["idm_23", 2, "补全成语：精卫填（？）", "精卫填___", "海", ["山", "河", "坑"], "Idiom: Little bird Jingwei fills the ___?", "精卫填___", "Sea (海)", ["Cup", "Box", "Bowl"], "精卫填海：比喻意志极其坚定。", "Relentless determination against huge odds!"],
    ["idm_24", 2, "补全成语：愚公移（？）", "愚公移___", "山", ["树", "屋", "海"], "Idiom: Foolish Old Man moves the ___?", "愚公移___", "Mountains (山)", ["Clouds", "Stars", "Boats"], "愚公移山：不怕困难坚持到底。", "Never give up even on huge tasks!"],
    ["idm_25", 2, "补全成语：夸父逐（？）", "夸父逐___", "日", ["月", "风", "云"], "Idiom: Kuafu chases the ___?", "夸父逐___", "Sun (日)", ["Moon", "Rain", "Snow"], "夸父逐日：象征勇敢追逐梦想。", "Boldly chasing a bright dream!"],

    ["idm_26", 3, "补全成语：塞翁失（？）", "塞翁失___", "马", ["羊", "牛", "狗"], "Idiom: Old frontiersman loses his ___?", "塞翁失___", "Horse (马)", ["Cat", "Fish", "Duck"], "塞翁失马，焉知非福：坏事也可能变好事。", "A setback may turn into a blessing!"],
    ["idm_27", 3, "补全成语：杯弓蛇（？）", "杯弓蛇___", "影", ["头", "声", "形"], "Idiom: Bow reflection in cup looks like snake ___?", "杯弓蛇___", "Shadow (影)", ["Tail", "Tooth", "Song"], "杯弓蛇影：疑神疑鬼自己吓自己。", "Frightened by an imaginary shadow!"],
    ["idm_28", 3, "补全成语：叶公好（？）", "叶公好___", "龙", ["虎", "马", "鹤"], "Idiom: Lord Ye claims to love ___?", "叶公好___", "Dragons (龙)", ["Cats", "Bees", "Frogs"], "叶公好龙：表面喜欢实际害怕。", "Loves the idea of something, not the real thing!"],
    ["idm_29", 3, "补全成语：滥竽充（？）", "滥竽充___", "数", ["量", "音", "乐"], "Idiom: Pretend to play flute to fill the ___?", "滥竽充___", "Number (数)", ["Song", "Room", "Cup"], "滥竽充数：没有真本事混在人群里。", "Faking a skill inside a group!"],
    ["idm_30", 3, "补全成语：买椟还（？）", "买椟还___", "珠", ["玉", "金", "盒"], "Idiom: Buy the box and return the ___?", "买椟还___", "Pearl (珠)", ["Lid", "Key", "Bag"], "买椟还珠：看重包装丢了珍宝，主次颠倒。", "Keeping the fancy box instead of the pearl!"],
    ["idm_31", 3, "补全成语：卧薪尝（？）", "卧薪尝___", "胆", ["苦", "茶", "盐"], "Idiom: Sleep on brushwood and taste ___?", "卧薪尝___", "Bitter gall (胆)", ["Honey", "Milk", "Cake"], "卧薪尝胆：刻苦自励发奋图强。", "Enduring hardship to achieve a comeback!"],
    ["idm_32", 3, "补全成语：破釜沉（？）", "破釜沉___", "舟", ["石", "锅", "铁"], "Idiom: Smash cooking pots and sink the ___?", "破釜沉___", "Boats (舟)", ["Hats", "Keys", "Coins"], "破釜沉舟：下定必胜决心不留退路。", "Full commitment with no turning back!"],
    ["idm_33", 3, "补全成语：胸有成（？）", "胸有成___", "竹", ["松", "梅", "画"], "Idiom: Have a full ___ in mind before painting?", "胸有成___", "Bamboo (竹)", ["Apple", "Cloud", "Star"], "胸有成竹：做事之前已有周密把握。", "Well-prepared and confident beforehand!"],
    ["idm_34", 3, "补全成语：铁杵磨（？）", "铁杵磨___", "针", ["刀", "剑", "钉"], "Idiom: Grind an iron rod into a ___?", "铁杵磨___", "Needle (针)", ["Spoon", "Fork", "Bell"], "铁杵磨针：只要功夫深，铁杵磨成针！", "Perseverance turns an iron rod into a needle!"],
    ["idm_35", 3, "补全成语：鹤立鸡（？）", "鹤立鸡___", "群", ["窝", "棚", "队"], "Idiom: A crane standing among a ___ of chickens?", "鹤立鸡___", "Flock (群)", ["Nest", "Box", "Egg"], "鹤立鸡群：才能或仪表特别出众。", "Standing out clearly above the crowd!"],
    ["idm_36", 3, "哪个成语用来形容“看到眼前一点点，误以为是全部”？", "成语辨析", "盲人摸象", ["雪中送炭", "画龙点睛", "熟能生巧"], "Which idiom means judging the whole from one tiny part?", "Idiom Choice", "盲人摸象", ["雪中送炭", "画龙点睛", "熟能生巧"], "盲人摸象比喻片面看问题。", "Blind men touching an elephant!"],
    ["idm_37", 3, "哪个成语形容“及时在别人最困难时伸出援手”？", "成语辨析", "雪中送炭", ["画蛇添足", "掩耳盗铃", "刻舟求剑"], "Which idiom means offering timely help in hardship?", "Idiom Choice", "雪中送炭", ["画蛇添足", "掩耳盗铃", "刻舟求剑"], "雪中送炭最温暖人心！", "Sending warm charcoal in snow!"],
    ["idm_38", 3, "哪个成语用来比喻“为了多做反而把事情弄糟”？", "成语辨析", "画蛇添足", ["锦上添花", "一举两得", "水滴石穿"], "Which idiom means ruining something by overdoing it?", "Idiom Choice", "画蛇添足", ["锦上添花", "一举两得", "水滴石穿"], "画蛇添足是多此一举！", "Drawing feet on a snake!"],
    ["idm_39", 3, "“只要坚持不懈，再难的事也能办成”对应的成语是？", "成语辨析", "水滴石穿", ["半途而废", "三心二意", "守株待兔"], "Which idiom means persistence breaks hard barriers?", "Idiom Choice", "水滴石穿", ["半途而废", "三心二意", "守株待兔"], "水滴石穿贵在坚持！", "Water drops pierce stone!"],
    ["idm_40", 3, "“自己骗自己，以为别人看不见听不见”对应的成语是？", "成语辨析", "掩耳盗铃", ["亡羊补牢", "胸有成竹", "卧薪尝胆"], "Which idiom means fooling only yourself?", "Idiom Choice", "掩耳盗铃", ["亡羊补牢", "胸有成竹", "卧薪尝胆"], "掩耳盗铃是自欺欺人！", "Plugging your ears while stealing a bell!"],

    // ================= B. 反义词与近义词进阶辨析 (30 题) =================
    ["ant_01", 1, "「温暖」的反义词是？", "温暖 <-> ?", "寒冷", ["炎热", "暖和", "明亮"], "Opposite of Warm (温暖)?", "Warm <-> ?", "Cold (寒冷)", ["Hot", "Bright", "Soft"], "温暖对寒冷！", "Warm vs Cold!"],
    ["ant_02", 1, "「安静」的反义词是？", "安静 <-> ?", "热闹", ["平静", "轻轻", "温柔"], "Opposite of Quiet (安静)?", "Quiet <-> ?", "Noisy/Lively (热闹)", ["Calm", "Soft", "Still"], "安静对热闹（或吵闹）！", "Quiet vs Noisy!"],
    ["ant_03", 1, "「勇敢」的反义词是？", "勇敢 <-> ?", "胆小", ["坚强", "聪明", "大方"], "Opposite of Brave (勇敢)?", "Brave <-> ?", "Timid (胆小)", ["Strong", "Smart", "Kind"], "勇敢对胆小！", "Brave vs Timid!"],
    ["ant_04", 1, "「仔细」的反义词是？", "仔细 <-> ?", "马虎", ["认真", "细心", "勤快"], "Opposite of Careful (仔细)?", "Careful <-> ?", "Careless (马虎)", ["Neat", "Quick", "Clever"], "仔细对马虎（或粗心）！", "Careful vs Careless!"],
    ["ant_05", 1, "「干净」的反义词是？", "干净 <-> ?", "肮脏", ["整齐", "雪白", "清澈"], "Opposite of Clean (干净)?", "Clean <-> ?", "Dirty (肮脏)", ["Tidy", "White", "Pure"], "干净对肮脏！", "Clean vs Dirty!"],
    ["ant_06", 1, "「笔直」的反义词是？", "笔直 <-> ?", "弯曲", ["高大", "竖立", "平整"], "Opposite of Straight (笔直)?", "Straight <-> ?", "Curved (弯曲)", ["Tall", "Flat", "Wide"], "笔直对弯曲！", "Straight vs Curved!"],
    ["ant_07", 1, "「松软」的反义词是？", "松软 <-> ?", "坚硬", ["柔软", "蓬松", "轻巧"], "Opposite of Soft (松软)?", "Soft <-> ?", "Hard (坚硬)", ["Fluffy", "Light", "Smooth"], "松软对坚硬！", "Soft vs Hard!"],
    ["ant_08", 1, "「勤劳」的反义词是？", "勤劳 <-> ?", "懒惰", ["辛苦", "努力", "善良"], "Opposite of Hardworking (勤劳)?", "Diligent <-> ?", "Lazy (懒惰)", ["Kind", "Busy", "Fast"], "勤劳对懒惰！", "Diligent vs Lazy!"],
    ["ant_09", 1, "「喜欢」的反义词是？", "喜欢 <-> ?", "讨厌", ["热爱", "开心", "欢迎"], "Opposite of Like (喜欢)?", "Like <-> ?", "Dislike (讨厌)", ["Love", "Happy", "Smile"], "喜欢对讨厌！", "Like vs Dislike!"],
    ["ant_10", 1, "「开始」的反义词是？", "开始 <-> ?", "结束", ["出发", "打开", "起跑"], "Opposite of Start (开始)?", "Start <-> ?", "End (结束)", ["Open", "Go", "Begin"], "开始对结束！", "Start vs End!"],

    ["ant_11", 2, "「谦虚」的反义词是？", "谦虚 <-> ?", "骄傲", ["礼貌", "客气", "诚实"], "Opposite of Humble (谦虚)?", "Humble <-> ?", "Proud/Arrogant (骄傲)", ["Polite", "Honest", "Shy"], "虚心使人进步，骄傲使人落后！", "Humble vs Arrogant!"],
    ["ant_12", 2, "「诚实」的反义词是？", "诚实 <-> ?", "虚伪", ["真诚", "老实", "善良"], "Opposite of Honest (诚实)?", "Honest <-> ?", "Dishonest (虚伪)", ["True", "Kind", "Fair"], "诚实守信人人夸！", "Honest vs Dishonest!"],
    ["ant_13", 2, "「节约」的反义词是？", "节约 <-> ?", "浪费", ["节省", "爱惜", "保管"], "Opposite of Save/Thrifty (节约)?", "Save <-> ?", "Waste (浪费)", ["Keep", "Share", "Guard"], "节约光荣，浪费可耻！", "Save vs Waste!"],
    ["ant_14", 2, "「清晰」的反义词是？", "清晰 <-> ?", "模糊", ["清楚", "明亮", "洁白"], "Opposite of Clear (清晰)?", "Clear <-> ?", "Blurry (模糊)", ["Bright", "Sharp", "Pure"], "清晰对模糊！", "Clear vs Blurry!"],
    ["ant_15", 2, "「安全」的反义词是？", "安全 <-> ?", "危险", ["平安", "稳当", "保护"], "Opposite of Safe (安全)?", "Safe <-> ?", "Dangerous (危险)", ["Calm", "Firm", "Warm"], "安全对危险！", "Safe vs Dangerous!"],
    ["ant_16", 2, "「简单」的反义词是？", "简单 <-> ?", "复杂", ["容易", "轻松", "简短"], "Opposite of Simple (简单)?", "Simple <-> ?", "Complex (复杂)", ["Easy", "Short", "Light"], "简单对复杂！", "Simple vs Complex!"],
    ["ant_17", 2, "「稀少」的反义词是？", "稀少 <-> ?", "稠密", ["珍贵", "少量", "孤单"], "Opposite of Sparse (稀少)?", "Sparse <-> ?", "Dense (稠密)", ["Rare", "Few", "Alone"], "稀少对稠密（或众多）！", "Sparse vs Dense!"],
    ["ant_18", 2, "「熟悉」的反义词是？", "熟悉 <-> ?", "陌生", ["了解", "认识", "亲切"], "Opposite of Familiar (熟悉)?", "Familiar <-> ?", "Unfamiliar (陌生)", ["Known", "Close", "Warm"], "熟悉对陌生！", "Familiar vs Unfamiliar!"],
    ["ant_19", 2, "「赞美」的反义词是？", "赞美 <-> ?", "批评", ["表扬", "夸奖", "鼓励"], "Opposite of Praise (赞美)?", "Praise <-> ?", "Criticize (批评)", ["Cheer", "Clap", "Smile"], "赞美对批评！", "Praise vs Criticize!"],
    ["ant_20", 2, "「光滑」的反义词是？", "光滑 <-> ?", "粗糙", ["滑溜", "平整", "闪亮"], "Opposite of Smooth (光滑)?", "Smooth <-> ?", "Rough (粗糙)", ["Flat", "Shiny", "Soft"], "光滑对粗糙！", "Smooth vs Rough!"],

    ["ant_21", 3, "「立刻」的近义词是？", "立刻 = ?", "马上", ["缓慢", "以后", "常常"], "Synonym of Immediately (立刻)?", "Immediately = ?", "Right away (马上)", ["Slowly", "Later", "Often"], "立刻、马上、立即都是近义词！", "Immediately = Right away!"],
    ["ant_22", 3, "「五彩缤纷」的近义词是？", "五彩缤纷 = ?", "绚丽多彩", ["漆黑一片", "干干净净", "鸦雀无声"], "Synonym of Colorful (五彩缤纷)?", "Colorful = ?", "Vibrant (绚丽多彩)", ["Pitch dark", "Silent", "Empty"], "五彩缤纷和绚丽多彩都形容色彩繁多！", "Both mean rich and vibrant colors!"],
    ["ant_23", 3, "「专心致志」的反义词是？", "专心致志 <-> ?", "心不在焉", ["聚精会神", "一心一意", "全神贯注"], "Opposite of Focused (专心致志)?", "Focused <-> ?", "Absent-minded (心不在焉)", ["Attentive", "Careful", "Alert"], "心不在焉形容思想不集中！", "Focused vs Absent-minded!"],
    ["ant_24", 3, "「兴高采烈」的反义词是？", "兴高采烈 <-> ?", "垂头丧气", ["眉开眼笑", "手舞足蹈", "欢天喜地"], "Opposite of Overjoyed (兴高采烈)?", "Overjoyed <-> ?", "Downcast (垂头丧气)", ["Smiling", "Dancing", "Cheering"], "垂头丧气形容情绪低落！", "Overjoyed vs Downcast!"],
    ["ant_25", 3, "「雪白」的近义词是？", "雪白 = ?", "洁白", ["乌黑", "金黄", "翠绿"], "Synonym of Snow-white (雪白)?", "Snow-white = ?", "Pure white (洁白)", ["Jet black", "Golden", "Green"], "雪白与洁白意思相近！", "Snow-white = Pure white!"],
    ["ant_26", 3, "「珍贵」的反义词是？", "珍贵 <-> ?", "普通", ["宝贵", "稀奇", "昂贵"], "Opposite of Precious (珍贵)?", "Precious <-> ?", "Ordinary (普通)", ["Rare", "Valuable", "Costly"], "珍贵对普通（或低廉）！", "Precious vs Ordinary!"],
    ["ant_27", 3, "「宽阔」的反义词是？", "宽阔 <-> ?", "狭窄", ["宽广", "辽阔", "平坦"], "Opposite of Wide (宽阔)?", "Wide <-> ?", "Narrow (狭窄)", ["Broad", "Vast", "Flat"], "宽阔对狭窄！", "Wide vs Narrow!"],
    ["ant_28", 3, "「犹豫」的反义词是？", "犹豫 <-> ?", "果断", ["迟疑", "发呆", "思考"], "Opposite of Hesitant (犹豫)?", "Hesitant <-> ?", "Decisive (果断)", ["Unsure", "Slow", "Shy"], "遇事不犹豫，学会果断判断！", "Hesitant vs Decisive!"],
    ["ant_29", 3, "「仔细」的近义词是？", "仔细 = ?", "认真", ["马虎", "粗心", "草率"], "Synonym of Careful (仔细)?", "Careful = ?", "Attentive (认真)", ["Careless", "Messy", "Hasty"], "仔细、细心、认真互为近义词！", "Careful = Attentive!"],
    ["ant_30", 3, "「热闹」的近义词是？", "热闹 = ?", "喧闹", ["冷清", "安静", "寂静"], "Synonym of Lively (热闹)?", "Lively = ?", "Bustling (喧闹)", ["Deserted", "Quiet", "Silent"], "热闹与喧闹相近，与冷清相反！", "Lively = Bustling!"],

    // ================= C. 精准汉语量词搭配 (25 题) =================
    ["mea_01", 1, "选出最准确的量词：一（？）骏马", "一___骏马", "匹", ["只", "条", "颗"], "Measure word for a horse (马)?", "一___马", "匹 (pǐ)", ["条", "本", "张"], "一匹马！", "匹 is used for horses!"],
    ["mea_02", 1, "选出最准确的量词：一（？）轮船", "一___轮船", "艘", ["辆", "匹", "朵"], "Measure word for a ship (轮船)?", "一___轮船", "艘 (sōu)", ["辆", "匹", "棵"], "一艘大轮船！", "艘 is used for ships!"],
    ["mea_03", 1, "选出最准确的量词：一（？）彩虹", "一___彩虹", "道", ["棵", "张", "匹"], "Measure word for a rainbow (彩虹)?", "一___彩虹", "道 (dào)", ["棵", "头", "本"], "一道彩虹！", "道 is used for rainbows!"],
    ["mea_04", 1, "选出最准确的量词：一（？）明月", "一___明月", "轮", ["条", "只", "把"], "Measure word for a full moon (明月)?", "一___明月", "轮 (lún)", ["条", "把", "辆"], "一轮明月（或一弯新月）！", "轮 is used for the full moon!"],
    ["mea_05", 1, "选出最准确的量词：一（？）大树", "一___大树", "棵", ["颗", "只", "辆"], "Measure word for a tree (大树)?", "一___大树", "棵 (kē)", ["颗", "匹", "艘"], "木字旁的“棵”用于植物，页字旁的“颗”用于小圆粒！", "棵 (wood radical) is for trees!"],
    ["mea_06", 2, "选出最准确的量词：一（？）珍珠", "一___珍珠", "颗", ["棵", "枝", "架"], "Measure word for a pearl (珍珠)?", "一___珍珠", "颗 (kē)", ["棵", "艘", "辆"], "一颗珍珠、一颗星星，用页字旁“颗”！", "颗 is for small round gems & stars!"],
    ["mea_07", 2, "选出最准确的量词：一（？）钢琴", "一___钢琴", "架", ["辆", "条", "匹"], "Measure word for a piano (钢琴)?", "一___钢琴", "架 (jià)", ["辆", "条", "颗"], "一架钢琴、一架飞机！", "架 is used for pianos & planes!"],
    ["mea_08", 2, "选出最准确的量词：一（？）古诗", "一___古诗", "首", ["把", "张", "辆"], "Measure word for a poem (古诗)?", "一___古诗", "首 (shǒu)", ["把", "辆", "头"], "一首古诗、一首歌！", "首 is used for poems & songs!"],
    ["mea_09", 2, "选出最准确的量词：一（？）名画", "一___名画", "幅", ["副", "本", "棵"], "Measure word for a painting (名画)?", "一___名画", "幅 (fú)", ["副", "头", "条"], "巾字旁“幅”用于画和布，立刀旁“副”用于成套手套眼镜！", "幅 is used for paintings!"],
    ["mea_10", 2, "选出最准确的量词：一（？）眼镜", "一___眼镜", "副", ["幅", "张", "辆"], "Measure word for glasses (眼镜)?", "一___眼镜", "副 (fù)", ["幅", "棵", "艘"], "一副眼镜、一副手套！", "副 is used for paired items!"],
    ["mea_11", 2, "选出最准确的量词：一（？）小桥", "一___小桥", "座", ["条", "只", "辆"], "Measure word for a bridge (小桥)?", "一___小桥", "座 (zuò)", ["只", "本", "颗"], "一座桥、一座山！", "座 is used for bridges & mountains!"],
    ["mea_12", 2, "选出最准确的量词：一（？）秋风", "一___秋风", "阵", ["个", "把", "本"], "Measure word for a gust of wind (秋风)?", "一___秋风", "阵 (zhèn)", ["把", "辆", "匹"], "一阵风、一阵掌声！", "阵 is for gusts of wind!"],
    ["mea_13", 2, "选出最准确的量词：一（？）翠竹", "一___翠竹", "丛", ["辆", "艘", "顶"], "Measure word for a cluster of bamboo?", "一___翠竹", "丛 (cóng)", ["辆", "艘", "顶"], "一丛翠竹！", "丛 is for clusters of bamboo/grass!"],
    ["mea_14", 2, "选出最准确的量词：一（？）帽子", "一___帽子", "顶", ["条", "双", "本"], "Measure word for a hat (帽子)?", "一___帽子", "顶 (dǐng)", ["条", "本", "匹"], "一顶帽子、一顶帐篷！", "顶 is used for hats & tents!"],
    ["mea_15", 2, "选出最准确的量词：一（？）筷子", "一___筷子", "双", ["条", "座", "顶"], "Measure word for a pair of chopsticks?", "一___筷子", "双 (shuāng)", ["座", "顶", "辆"], "一双筷子、一双鞋子！", "双 means a pair!"],
    ["mea_16", 2, "选出最准确的量词：一（？）铜号", "一___铜号", "把", ["棵", "片", "艘"], "Measure word for a bugle/umbrella?", "一___铜号", "把 (bǎ)", ["棵", "艘", "匹"], "一把铜号、一把雨伞！", "把 is for items with a handle!"],
    ["mea_17", 2, "选出最准确的量词：一（？）稻田", "一___稻田", "块", ["只", "支", "匹"], "Measure word for a rice field (稻田)?", "一___稻田", "块 (kuài)", ["只", "支", "匹"], "一块稻田、一块蛋糕！", "块 is for plots & pieces!"],
    ["mea_18", 2, "选出最准确的量词：一（？）鱼塘", "一___鱼塘", "方", ["支", "匹", "顶"], "Measure word for a square fish pond?", "一___鱼塘", "方 (fāng)", ["支", "匹", "顶"], "一方鱼塘（出自小学《场景歌》）！", "方 is used for ponds & seals!"],
    ["mea_19", 3, "选出最准确的量词：一（？）海鸥", "一___海鸥", "只", ["条", "辆", "座"], "Measure word for a seagull?", "一___海鸥", "只 (zhī)", ["条", "辆", "座"], "一只海鸥，一群飞鸟！", "只 is for birds & small animals!"],
    ["mea_20", 3, "选出最准确的量词：一（？）垂柳", "一___垂柳", "行", ["辆", "顶", "幅"], "Measure word for a row of willows?", "一___垂柳", "行 (háng)", ["辆", "顶", "幅"], "一行垂柳、一行白鹭！", "行 means a neat row!"],
    ["mea_21", 3, "选出最准确的量词：一（？）清泉", "一___清泉", "股", ["辆", "本", "顶"], "Measure word for a stream of spring water?", "一___清泉", "股 (gǔ)", ["辆", "本", "顶"], "一股清泉、一股清香！", "股 is for streams & scents!"],
    ["mea_22", 3, "选出最准确的量词：一（？）明灯", "一___明灯", "盏", ["把", "匹", "辆"], "Measure word for a lamp (明灯)?", "一___明灯", "盏 (zhǎn)", ["把", "匹", "辆"], "一盏明灯、一盏茶！", "盏 is used for lamps!"],
    ["mea_23", 3, "选出最准确的量词：一（？）文章", "一___文章", "篇", ["条", "颗", "辆"], "Measure word for an article (文章)?", "一___文章", "篇 (piān)", ["条", "颗", "辆"], "一篇文章、一篇日记！", "篇 is used for essays & stories!"],
    ["mea_24", 3, "选出最准确的量词：一（？）大门", "一___大门", "扇", ["支", "棵", "匹"], "Measure word for a door/window?", "一___大门", "扇 (shàn)", ["支", "棵", "匹"], "一扇门、一扇窗！", "扇 is used for doors & windows!"],
    ["mea_25", 3, "选出最准确的量词：一（？）新月", "一___新月", "弯", ["辆", "匹", "棵"], "Measure word for a crescent moon?", "一___新月", "弯 (wān)", ["辆", "匹", "棵"], "一弯新月，一轮满月！", "弯 describes crescent shapes!"],

    // ================= D. 汉字拆合与趣味字谜 (25 题) =================
    ["rid_01", 1, "猜字谜：「日」和「月」合在一起是什么字？", "日 + 月 = ?", "明", ["晶", "晴", "早"], "Hanzi Riddle: Sun (日) + Moon (月) = ?", "日 + 月 = ?", "明 (Bright)", ["林", "好", "休"], "日月合起来就是光明的“明”！", "Sun + Moon = Bright (明)!"],
    ["rid_02", 1, "猜字谜：「女」和「子」合在一起是什么字？", "女 + 子 = ?", "好", ["妈", "字", "安"], "Hanzi Riddle: Woman (女) + Child (子) = ?", "女 + 子 = ?", "好 (Good)", ["明", "林", "从"], "女子合起来就是“好”！", "Woman + Child = Good (好)!"],
    ["rid_03", 1, "猜字谜：「人」靠在「木」（大树）旁是什么字？", "亻 + 木 = ?", "休", ["体", "林", "本"], "Hanzi Riddle: Person (亻) leaning on Tree (木) = ?", "亻 + 木 = ?", "休 (Rest)", ["森", "看", "明"], "人靠在树旁乘凉就是休息的“休”！", "Person by a tree = Rest (休)!"],
    ["rid_04", 1, "猜字谜：把「手」搭在「目」（眼睛）上远望是？", "手 + 目 = ?", "看", ["见", "听", "眼"], "Hanzi Riddle: Hand (手) above Eye (目) = ?", "手 + 目 = ?", "看 (Look)", ["休", "明", "尖"], "手遮眼望远处就是“看”！", "Hand shading eye = Look (看)!"],
    ["rid_05", 1, "猜字谜：上面「小」、下面「大」是什么字？", "上小下大 = ?", "尖", ["尘", "劣", "鲜"], "Hanzi Riddle: Small (小) on top of Big (大) = ?", "小 / 大 = ?", "尖 (Sharp)", ["尘", "男", "休"], "上小下大就是尖尖的“尖”！", "Small tip on big base = Sharp (尖)!"],
    ["rid_06", 2, "猜字谜：小小的「土」飘在空中是什么字？", "小 + 土 = ?", "尘", ["尖", "坐", "地"], "Hanzi Riddle: Small (小) + Earth (土) = ?", "小 + 土 = ?", "尘 (Dust)", ["尖", "林", "鲜"], "小土就是灰尘的“尘”！", "Tiny dirt = Dust (尘)!"],
    ["rid_07", 2, "猜字谜：「鱼」和「羊」合在一起味道极美，是？", "鱼 + 羊 = ?", "鲜", ["美", "甜", "香"], "Hanzi Riddle: Fish (鱼) + Lamb (羊) = ?", "鱼 + 羊 = ?", "鲜 (Fresh)", ["甜", "香", "好"], "鱼羊合起来就是新鲜美味的“鲜”！", "Fish + Lamb = Fresh/Tasty (鲜)!"],
    ["rid_08", 2, "猜字谜：田里用力气干活（「田」+「力」）是？", "田 + 力 = ?", "男", ["思", "苗", "界"], "Hanzi Riddle: Field (田) + Strength (力) = ?", "田 + 力 = ?", "男 (Male)", ["苗", "思", "界"], "田加力是“男”！", "Field + Strength = Man (男)!"],
    ["rid_09", 2, "猜字谜：两个「人」坐在「土」堆上是什么字？", "人人 + 土 = ?", "坐", ["从", "众", "尘"], "Hanzi Riddle: Two people (人人) on earth (土) = ?", "人人 + 土 = ?", "坐 (Sit)", ["从", "众", "休"], "两人坐土上就是“坐”！", "Two people on earth = Sit (坐)!"],
    ["rid_10", 2, "猜字谜：三个「木」合在一起是什么字？", "木+木+木 = ?", "森", ["林", "本", "休"], "Hanzi Riddle: Three Trees (木木木) = ?", "木木木 = ?", "森 (Forest)", ["林", "众", "晶"], "二木成林，三木成森！", "Three trees form a deep Forest (森)!"],
    ["rid_11", 2, "猜字谜：三个「日」闪闪发亮是什么字？", "日+日+日 = ?", "晶", ["明", "晴", "品"], "Hanzi Riddle: Three Suns (日日日) = ?", "日日日 = ?", "晶 (Crystal)", ["品", "森", "众"], "三日成晶（亮晶晶）！", "Three suns = Sparkling Crystal (晶)!"],
    ["rid_12", 2, "猜字谜：三个「人」站在一起表示很多人，是？", "人+人+人 = ?", "众", ["从", "坐", "大"], "Hanzi Riddle: Three People (人人人) = ?", "人人人 = ?", "众 (Crowd)", ["从", "坐", "森"], "三人为众！", "Three people = Crowd (众)!"],
    ["rid_13", 2, "猜字谜：「门」里面藏着一个「日」是什么字？", "门 + 日 = ?", "间", ["问", "闪", "闻"], "Hanzi Riddle: Sun (日) inside Door (门) = ?", "门(日) = ?", "间 (Space/Room)", ["问", "闪", "闻"], "门里有日是“间”，门里有口是“问”！", "Sun through a door = Space/Time (间)!"],
    ["rid_14", 2, "猜字谜：「门」里面有一张「口」在打听，是？", "门 + 口 = ?", "问", ["间", "闪", "闭"], "Hanzi Riddle: Mouth (口) inside Door (门) = ?", "门(口) = ?", "问 (Ask)", ["间", "闪", "闻"], "门里有口就是提问的“问”！", "Mouth at the door = Ask (问)!"],
    ["rid_15", 2, "猜字谜：「门」里面站着一个「人」一晃而过，是？", "门 + 人 = ?", "闪", ["问", "间", "闯"], "Hanzi Riddle: Person (人) inside Door (门) = ?", "门(人) = ?", "闪 (Flash/Dodge)", ["闯", "问", "闭"], "门里有人是闪亮的“闪”，门里有马是“闯”！", "Person darting in door = Flash (闪)!"],
    ["rid_16", 3, "猜字谜：一口咬掉牛尾巴（打一字）", "一口咬掉牛尾巴", "告", ["先", "生", "午"], "Riddle: A mouth (口) bites off cow's (牛) tail?", "猜一字", "告 (Tell)", ["生", "午", "失"], "“牛”去掉下尾巴加“口”就是“告”！", "牛 minus bottom + 口 = 告!"],
    ["rid_17", 3, "猜字谜：一点一横长，一撇到南洋，南洋有个人，只有一寸长", "字谜推理", "府", ["广", "庄", "床"], "Riddle: 广 + 付 = ?", "猜一字", "府 (Mansion)", ["床", "庄", "应"], "广字头加“付”就是“府”！", "广 + 付 = 府!"],
    ["rid_18", 3, "猜字谜：千里相逢（打一字）", "千 + 里 = ?", "重", ["种", "动", "量"], "Riddle: Thousand (千) meets Mile (里) = ?", "千 + 里 = ?", "重 (Heavy)", ["动", "种", "出"], "千和里叠在一起就是“重”！", "千 stacked with 里 = 重!"],
    ["rid_19", 3, "猜字谜：七十二小时（打一字）", "72 小时 = ?", "晶", ["明", "旬", "星"], "Riddle: 72 hours equals 3 days (三日) = ?", "72 hours = ?", "晶 (Crystal)", ["明", "星", "早"], "一天24小时，72小时是3天，3个“日”是“晶”！", "72 hours = 3 days = three 日 = 晶!"],
    ["rid_20", 3, "猜字谜：山上还有山（打一字）", "山 + 山 = ?", "出", ["岳", "峰", "岁"], "Riddle: Mountain (山) on Mountain (山) = ?", "山 / 山 = ?", "出 (Exit)", ["岳", "岁", "林"], "两个“山”上下叠一起就是“出”！", "Two 山 stacked = 出!"],
    ["rid_21", 3, "猜字谜：十张口，一颗心（打一字）", "十 + 口 + 心 = ?", "思", ["想", "念", "意"], "Riddle: Ten (十) + Mouth (口) + Heart (心) = ?", "十+口+心", "思 (Think)", ["想", "念", "忘"], "“十”在“口”里成“田”，下加“心”是“思”！", "十 inside 口 makes 田, plus 心 = 思!"],
    ["rid_22", 3, "猜字谜：一只狗长着四张口（打一字）", "四口 + 犬 = ?", "器", ["哭", "吠", "默"], "Riddle: Four mouths (口) around a dog (犬)?", "猜一字", "器 (Vessel)", ["哭", "默", "狂"], "四个“口”围着“犬”就是器具的“器”！", "4 口 + 犬 = 器!"],
    ["rid_23", 3, "猜字谜：有水可养鱼，有土能种庄稼，有人不是你我，有马跑遍天下", "青/也/包 猜一字", "也", ["青", "包", "巴"], "Riddle: +水=池, +土=地, +亻=他, +马=驰!", "猜母字", "也", ["青", "包", "巴"], "池、地、他、驰的共同部件是“也”！", "池, 地, 他, 驰 all share 也!"],
    ["rid_24", 3, "猜字谜：有水河水清，有日天气晴，有目大眼睛，有言说声请", "猜共同母字", "青", ["也", "巴", "方"], "Riddle: +水=清, +日=晴, +目=睛, +讠=请!", "猜母字", "青", ["也", "巴", "方"], "清、晴、睛、请都是“青”字族形声字！", "清, 晴, 睛, 请 all share 青!"],
    ["rid_25", 3, "猜字谜：草木之中有一人（打一字）", "艹 + 人 + 木 = ?", "茶", ["菜", "花", "休"], "Riddle: A person (人) between grass (艹) & wood (木)?", "艹+人+木", "茶 (Tea)", ["花", "休", "菜"], "上“艹”中“人”下“木”正是“茶”字！", "艹 + 人 + 木 forms 茶 (Tea)!"]
  ];

  var ITEMS = [];
  for (var i = 0; i < RAW.length; i++) {
    var r = RAW[i];
    ITEMS.push({
      id: r[0],
      level: r[1],
      prompt: { zh: r[2], en: r[6] },
      mainText: { zh: r[3], en: r[7] },
      answer: { zh: r[4], en: r[8] },
      wrongs: { zh: r[5], en: r[9] },
      illus: null,
      tip: { zh: r[10], en: r[11] }
    });
  }

  if (window.MeowPackRegistry) {
    window.MeowPackRegistry.register({
      id: "zh_idioms_riddles",
      version: "1.0.0",
      type: "custom_qa",
      title: { zh: "成语、反义词与字谜（120题）", en: "Idioms, Opposites & Hanzi Riddles (120)" },
      desc: { zh: "40成语 + 30反近义词 + 25精准量词 + 25汉字拆合字谜", en: "120 idioms, antonyms, measure words & riddles" },
      defaultEnabled: true,
      items: ITEMS
    });
  }
})();
