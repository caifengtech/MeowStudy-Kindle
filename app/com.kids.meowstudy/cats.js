/* =========================================================
 * 小猫学堂 v2.0 - 12 级猫猫进化、14 种装扮、37 张简笔画 & 数感小鱼库
 * 严格 ES5，纯黑白高对比度粗线条，专为 300 PPI 墨水屏优化
 * ========================================================= */

window.MeowArt = (function () {
  // 12 级慢节奏长期养成体系（8000 经验满级）
  var STAGES = [
    { level: 1,  title: "奶猫团子",   minExp: 0,    desc: "刚学会喵喵叫的小奶猫" },
    { level: 2,  title: "好奇小奶猫", minExp: 120,  desc: "开始认识拼音和字母啦" },
    { level: 3,  title: "识字小花猫", minExp: 300,  desc: "长出可爱虎斑纹的小花猫" },
    { level: 4,  title: "拼音小侦探", minExp: 550,  desc: "火眼金睛辨声调的小侦探" },
    { level: 5,  title: "单词小达人", minExp: 900,  desc: "能说出好多英文单词啦" },
    { level: 6,  title: "书包小学生", minExp: 1350, desc: "戴上荣誉领章的小学生猫" },
    { level: 7,  title: "博学猫学长", minExp: 1900, desc: "拼音单词口算样样拿手" },
    { level: 8,  title: "银星猫骑士", minExp: 2600, desc: "身披星辉守护学堂的骑士" },
    { level: 9,  title: "智慧猫博士", minExp: 3500, desc: "博古通今的聪明猫博士" },
    { level: 10, title: "探险猫船长", minExp: 4600, desc: "扬帆知识大海的大船长" },
    { level: 11, title: "银河猫大侠", minExp: 6000, desc: "披风迎风飘扬的星空大侠" },
    { level: 12, title: "传说猫猫王", minExp: 8000, desc: "小猫学堂至高无上的冠军王" }
  ];

  function getStageByExp(exp) {
    var stage = STAGES[0];
    for (var i = 0; i < STAGES.length; i++) {
      if (exp >= STAGES[i].minExp) {
        stage = STAGES[i];
      }
    }
    return stage;
  }

  function getNextStage(level) {
    for (var i = 0; i < STAGES.length; i++) {
      if (STAGES[i].level === level + 1) {
        return STAGES[i];
      }
    }
    return null;
  }

  // 生成电子宠物小猫 SVG
  // mood: 'happy' | 'eat' | 'hungry' | 'sleepy' | 'cheer' | 'encourage' | 'pet'
  // level: 1..12
  // worn: { bow, scarf, yarn, glasses, box, crown, bowtie, bag, wizard, magnifier, pillow, tower, moonhang, trophy }
  function renderCatSVG(mood, level, worn) {
    worn = worn || {};
    level = level || 1;
    mood = mood || "happy";

    var parts = [];
    parts.push('<svg viewBox="0 0 280 240" xmlns="http://www.w3.org/2000/svg">');

    // 1. 顶部背景挂饰：月亮星星挂饰
    if (worn.moonhang) {
      parts.push('<g stroke="#000" stroke-width="2" fill="#FFF">');
      parts.push('<line x1="44" y1="0" x2="44" y2="26"/>');
      parts.push('<path d="M50,24 C38,25 32,36 35,46 C38,54 48,58 56,52 C48,51 44,44 45,36 C46,30 48,26 50,24 Z"/>');
      parts.push('<line x1="236" y1="0" x2="236" y2="22"/>');
      parts.push('<polygon points="236,20 239,28 247,28 241,33 243,41 236,36 229,41 231,33 225,28 233,28" fill="#000"/>');
      parts.push('</g>');
    }

    // 地面垫子
    parts.push('<ellipse cx="140" cy="212" rx="102" ry="15" fill="#EFEFEF" stroke="#000" stroke-width="2.5"/>');

    // 2. 猫窝右侧背景：猫爬架
    if (worn.tower) {
      parts.push('<g stroke="#000" stroke-width="2.8" fill="#FFF">');
      parts.push('<rect x="220" y="138" width="44" height="10" rx="3" fill="#EAEAEA"/>');
      parts.push('<rect x="236" y="148" width="12" height="58" fill="#FFF"/>');
      parts.push('<line x1="236" y1="160" x2="248" y2="164" stroke-width="2"/>');
      parts.push('<line x1="236" y1="172" x2="248" y2="176" stroke-width="2"/>');
      parts.push('<line x1="236" y1="184" x2="248" y2="188" stroke-width="2"/>');
      parts.push('<rect x="214" y="202" width="54" height="10" rx="3" fill="#000"/>');
      parts.push('</g>');
    }

    // 3. 猫窝左侧背景：纸箱城堡
    if (worn.box) {
      parts.push('<g stroke="#000" stroke-width="3" fill="#FFF">');
      parts.push('<polygon points="14,146 72,146 80,208 8,208"/>');
      parts.push('<polygon points="14,146 42,126 86,126 72,146" fill="#EAEAEA"/>');
      parts.push('<path d="M32,208 L32,175 Q43,164 54,175 L54,208 Z" fill="#000"/>');
      parts.push('<text x="20" y="160" font-size="11" font-weight="bold" fill="#000" stroke="none">CAT</text>');
      parts.push('</g>');
    }

    // 4. 小鱼抱枕（放在左前方）
    if (worn.pillow) {
      parts.push('<g transform="translate(22, 182)">');
      parts.push('<ellipse cx="22" cy="15" rx="20" ry="12" fill="#FFF" stroke="#000" stroke-width="3"/>');
      parts.push('<polygon points="40,15 54,6 54,24" fill="#FFF" stroke="#000" stroke-width="3"/>');
      parts.push('<circle cx="13" cy="13" r="2.5" fill="#000"/>');
      parts.push('<path d="M24,6 Q29,15 24,24" fill="none" stroke="#000" stroke-width="2"/>');
      parts.push('</g>');
    }

    // 5. 高等级星辉与大侠披风（Lv.8+ 星辉，Lv.11+ 披风）
    if (level >= 8) {
      parts.push('<g fill="#000">');
      parts.push('<polygon points="34,58 37,65 45,65 39,70 41,77 34,73 27,77 29,70 23,65 31,65"/>');
      parts.push('<polygon points="246,62 249,69 257,69 251,74 253,81 246,77 239,81 241,74 235,69 243,69"/>');
      parts.push('</g>');
    }
    if (level >= 11) {
      parts.push('<path d="M94,140 Q60,174 68,206 L212,206 Q220,174 186,140 Z" fill="#222" stroke="#000" stroke-width="3.5"/>');
      if (level >= 12) {
        parts.push('<polygon points="84,184 87,190 93,190 88,194 90,200 84,196 78,200 80,194 75,190 81,190" fill="#FFF"/>');
        parts.push('<polygon points="196,184 199,190 205,190 200,194 202,200 196,196 190,200 192,194 187,190 193,190" fill="#FFF"/>');
      }
    }

    // 尾巴
    if (mood === "sleepy" || mood === "hungry") {
      parts.push('<path d="M188,186 Q224,198 226,176 Q228,162 214,165" fill="none" stroke="#000" stroke-width="9" stroke-linecap="round"/>');
      parts.push('<path d="M188,186 Q224,198 226,176 Q228,162 214,165" fill="none" stroke="#FFF" stroke-width="3.5" stroke-linecap="round"/>');
    } else {
      parts.push('<path d="M188,180 Q230,162 222,126 Q218,112 232,112" fill="none" stroke="#000" stroke-width="10" stroke-linecap="round"/>');
      parts.push('<path d="M188,180 Q230,162 222,126 Q218,112 232,112" fill="none" stroke="#FFF" stroke-width="4" stroke-linecap="round"/>');
    }

    // 小书包肩带（在身体侧面露出）
    if (worn.bag) {
      parts.push('<rect x="82" y="148" width="22" height="42" rx="7" fill="#EAEAEA" stroke="#000" stroke-width="3.2"/>');
      parts.push('<line x1="82" y1="164" x2="104" y2="164" stroke="#000" stroke-width="2.5"/>');
      parts.push('<rect x="176" y="148" width="22" height="42" rx="7" fill="#EAEAEA" stroke="#000" stroke-width="3.2"/>');
      parts.push('<line x1="176" y1="164" x2="198" y2="164" stroke="#000" stroke-width="2.5"/>');
    }

    // 身体（随等级略微长大一点点）
    var bodyRx = level <= 2 ? 46 : 52;
    var bodyRy = level <= 2 ? 42 : 48;
    parts.push('<ellipse cx="140" cy="170" rx="' + bodyRx + '" ry="' + bodyRy + '" fill="#FFFFFF" stroke="#000000" stroke-width="4"/>');
    parts.push('<ellipse cx="140" cy="178" rx="28" ry="26" fill="#F2F2F2" stroke="#000000" stroke-width="2" stroke-dasharray="4,3"/>');

    // 小书包背带
    if (worn.bag) {
      parts.push('<path d="M108,142 Q104,170 112,194" fill="none" stroke="#000" stroke-width="4.5" stroke-linecap="round"/>');
      parts.push('<path d="M172,142 Q176,170 168,194" fill="none" stroke="#000" stroke-width="4.5" stroke-linecap="round"/>');
    }

    // Lv.6+ 胸前荣誉星章
    if (level >= 6 && !worn.scarf) {
      parts.push('<polygon points="140,152 143,160 151,160 145,165 147,173 140,168 133,173 135,165 129,160 137,160" fill="#000"/>');
    }

    // 小脚丫
    parts.push('<ellipse cx="114" cy="206" rx="16" ry="11" fill="#FFFFFF" stroke="#000000" stroke-width="3.5"/>');
    parts.push('<ellipse cx="166" cy="206" rx="16" ry="11" fill="#FFFFFF" stroke="#000000" stroke-width="3.5"/>');
    parts.push('<line x1="110" y1="201" x2="110" y2="213" stroke="#000" stroke-width="2"/>');
    parts.push('<line x1="118" y1="201" x2="118" y2="213" stroke="#000" stroke-width="2"/>');
    parts.push('<line x1="162" y1="201" x2="162" y2="213" stroke="#000" stroke-width="2"/>');
    parts.push('<line x1="170" y1="201" x2="170" y2="213" stroke="#000" stroke-width="2"/>');

    // 小爪子
    if (mood === "cheer") {
      parts.push('<ellipse cx="88" cy="144" rx="13" ry="18" transform="rotate(-28 88 144)" fill="#FFF" stroke="#000" stroke-width="3.5"/>');
      parts.push('<ellipse cx="192" cy="144" rx="13" ry="18" transform="rotate(28 192 144)" fill="#FFF" stroke="#000" stroke-width="3.5"/>');
    } else if (mood === "eat") {
      parts.push('<ellipse cx="114" cy="162" rx="12" ry="15" transform="rotate(20 114 162)" fill="#FFF" stroke="#000" stroke-width="3.5"/>');
      parts.push('<ellipse cx="166" cy="162" rx="12" ry="15" transform="rotate(-20 166 162)" fill="#FFF" stroke="#000" stroke-width="3.5"/>');
    } else {
      parts.push('<ellipse cx="102" cy="170" rx="12" ry="16" transform="rotate(12 102 170)" fill="#FFF" stroke="#000" stroke-width="3.5"/>');
      parts.push('<ellipse cx="178" cy="170" rx="12" ry="16" transform="rotate(-12 178 170)" fill="#FFF" stroke="#000" stroke-width="3.5"/>');
    }

    // 侦探放大镜（抓在右手边）
    if (worn.magnifier) {
      parts.push('<g transform="translate(178, 136)">');
      parts.push('<line x1="8" y1="36" x2="20" y2="20" stroke="#000" stroke-width="5" stroke-linecap="round"/>');
      parts.push('<circle cx="28" cy="10" r="13" fill="#FFF" stroke="#000" stroke-width="3.5"/>');
      parts.push('<path d="M23,6 Q28,3 33,7" fill="none" stroke="#000" stroke-width="2"/>');
      parts.push('</g>');
    }

    // 格子围巾装扮
    if (worn.scarf) {
      parts.push('<path d="M98,136 Q140,154 182,136 L178,152 Q140,168 102,152 Z" fill="#000" stroke="#000" stroke-width="2"/>');
      parts.push('<line x1="115" y1="143" x2="115" y2="155" stroke="#FFF" stroke-width="2.5"/>');
      parts.push('<line x1="135" y1="148" x2="135" y2="160" stroke="#FFF" stroke-width="2.5"/>');
      parts.push('<line x1="155" y1="146" x2="155" y2="158" stroke="#FFF" stroke-width="2.5"/>');
      parts.push('<rect x="152" y="148" width="16" height="30" rx="4" fill="#000" stroke="#000" stroke-width="2"/>');
      parts.push('<line x1="152" y1="160" x2="168" y2="160" stroke="#FFF" stroke-width="2.5"/>');
      parts.push('<line x1="152" y1="170" x2="168" y2="170" stroke="#FFF" stroke-width="2.5"/>');
    }

    // 绅士领结装扮
    if (worn.bowtie) {
      parts.push('<g stroke="#000" stroke-width="2.5" fill="#000">');
      parts.push('<polygon points="140,145 120,136 120,154"/>');
      parts.push('<polygon points="140,145 160,136 160,154"/>');
      parts.push('<circle cx="140" cy="145" r="5" fill="#FFF"/>');
      parts.push('</g>');
    }

    // 耳朵
    parts.push('<polygon points="88,76 82,28 122,52" fill="#FFFFFF" stroke="#000000" stroke-width="4" stroke-linejoin="round"/>');
    parts.push('<polygon points="93,66 90,42 111,55" fill="#DCDCDC" stroke="#000000" stroke-width="2"/>');
    parts.push('<polygon points="192,76 198,28 158,52" fill="#FFFFFF" stroke="#000000" stroke-width="4" stroke-linejoin="round"/>');
    parts.push('<polygon points="187,66 190,42 169,55" fill="#DCDCDC" stroke="#000000" stroke-width="2"/>');

    // 大圆脑袋
    parts.push('<ellipse cx="140" cy="96" rx="58" ry="48" fill="#FFFFFF" stroke="#000000" stroke-width="4"/>');

    // Lv.3+ 识字小花猫额头可爱虎斑纹
    if (level >= 3) {
      parts.push('<path d="M140,49 L140,66 M127,52 L131,65 M153,52 L149,65" stroke="#000" stroke-width="4" stroke-linecap="round"/>');
      parts.push('<path d="M84,90 L98,92 M83,100 L96,100 M196,90 L182,92 M197,100 L184,100" stroke="#000" stroke-width="3" stroke-linecap="round"/>');
    }

    // 眼睛
    if (mood === "happy" || mood === "pet" || mood === "cheer") {
      parts.push('<path d="M108,94 Q118,80 128,94" fill="none" stroke="#000" stroke-width="4.5" stroke-linecap="round"/>');
      parts.push('<path d="M152,94 Q162,80 172,94" fill="none" stroke="#000" stroke-width="4.5" stroke-linecap="round"/>');
    } else if (mood === "sleepy") {
      parts.push('<path d="M108,94 Q118,103 128,94" fill="none" stroke="#000" stroke-width="4" stroke-linecap="round"/>');
      parts.push('<path d="M152,94 Q162,103 172,94" fill="none" stroke="#000" stroke-width="4" stroke-linecap="round"/>');
      parts.push('<text x="206" y="54" font-size="22" font-weight="bold" fill="#000">Z</text>');
      parts.push('<text x="222" y="38" font-size="16" font-weight="bold" fill="#000">z</text>');
    } else if (mood === "eat") {
      parts.push('<polyline points="109,86 125,93 109,100" fill="none" stroke="#000" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>');
      parts.push('<polyline points="171,86 155,93 171,100" fill="none" stroke="#000" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>');
    } else if (mood === "hungry") {
      parts.push('<circle cx="118" cy="92" r="10" fill="#000"/>');
      parts.push('<circle cx="115" cy="88" r="3.5" fill="#FFF"/>');
      parts.push('<circle cx="162" cy="92" r="10" fill="#000"/>');
      parts.push('<circle cx="159" cy="88" r="3.5" fill="#FFF"/>');
      parts.push('<path d="M106,105 Q102,115 108,116 Q114,115 106,105 Z" fill="#FFF" stroke="#000" stroke-width="2"/>');
    } else if (mood === "encourage") {
      parts.push('<circle cx="118" cy="92" r="9.5" fill="#000"/>');
      parts.push('<circle cx="115" cy="88" r="3.5" fill="#FFF"/>');
      parts.push('<path d="M152,93 Q162,82 172,93" fill="none" stroke="#000" stroke-width="4" stroke-linecap="round"/>');
    } else {
      parts.push('<circle cx="118" cy="92" r="9.5" fill="#000"/>');
      parts.push('<circle cx="115" cy="88" r="3.5" fill="#FFF"/>');
      parts.push('<circle cx="162" cy="92" r="9.5" fill="#000"/>');
      parts.push('<circle cx="159" cy="88" r="3.5" fill="#FFF"/>');
    }

    // 腮红线条
    parts.push('<line x1="96" y1="106" x2="103" y2="102" stroke="#000" stroke-width="2"/>');
    parts.push('<line x1="101" y1="108" x2="108" y2="104" stroke="#000" stroke-width="2"/>');
    parts.push('<line x1="176" y1="106" x2="183" y2="102" stroke="#000" stroke-width="2"/>');
    parts.push('<line x1="171" y1="108" x2="178" y2="104" stroke="#000" stroke-width="2"/>');

    // 小鼻子与嘴巴
    parts.push('<polygon points="135,103 145,103 140,109" fill="#000"/>');
    if (mood === "eat") {
      parts.push('<ellipse cx="140" cy="119" rx="10" ry="8" fill="#000"/>');
      parts.push('<ellipse cx="140" cy="122" rx="6" ry="3.5" fill="#FFF"/>');
    } else if (mood === "hungry") {
      parts.push('<path d="M130,120 Q140,112 150,120" fill="none" stroke="#000" stroke-width="3.2" stroke-linecap="round"/>');
    } else {
      parts.push('<path d="M126,114 Q133,122 140,113 Q147,122 154,114" fill="none" stroke="#000" stroke-width="3.2" stroke-linecap="round"/>');
    }

    // 小胡须
    parts.push('<line x1="70" y1="98" x2="96" y2="102" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>');
    parts.push('<line x1="68" y1="110" x2="96" y2="110" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>');
    parts.push('<line x1="210" y1="98" x2="184" y2="102" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>');
    parts.push('<line x1="212" y1="110" x2="184" y2="110" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>');

    // 博士眼镜（商店佩戴 或 Lv.9 智慧猫博士自带）
    if (worn.glasses || level === 9) {
      parts.push('<circle cx="118" cy="92" r="16" fill="none" stroke="#000" stroke-width="3.5"/>');
      parts.push('<circle cx="162" cy="92" r="16" fill="none" stroke="#000" stroke-width="3.5"/>');
      parts.push('<line x1="134" y1="92" x2="146" y2="92" stroke="#000" stroke-width="3.5"/>');
      parts.push('<line x1="84" y1="88" x2="102" y2="91" stroke="#000" stroke-width="3"/>');
      parts.push('<line x1="178" y1="91" x2="196" y2="88" stroke="#000" stroke-width="3"/>');
    }

    // 蝴蝶结装扮
    if (worn.bow) {
      parts.push('<g stroke="#000" stroke-width="2.5" fill="#FFF">');
      parts.push('<polygon points="104,48 84,36 86,58"/>');
      parts.push('<polygon points="104,48 124,38 120,60"/>');
      parts.push('<circle cx="104" cy="48" r="6" fill="#000"/>');
      parts.push('</g>');
    }

    // 魔法星星帽装扮
    if (worn.wizard) {
      parts.push('<ellipse cx="140" cy="48" rx="44" ry="9" fill="#000"/>');
      parts.push('<polygon points="112,48 140,4 168,48" fill="#000" stroke="#000" stroke-width="2.5" stroke-linejoin="round"/>');
      parts.push('<polygon points="140,22 142,29 149,29 143,33 145,40 140,36 135,40 137,33 131,29 138,29" fill="#FFF"/>');
    } else if (worn.crown || level >= 12) {
      // 小皇冠（或 Lv.12 传说猫猫王自带）
      parts.push('<polygon points="118,50 122,22 134,37 140,18 146,37 158,22 162,50" fill="#FFFFFF" stroke="#000000" stroke-width="3.5" stroke-linejoin="round"/>');
      parts.push('<circle cx="140" cy="39" r="4" fill="#000"/>');
      parts.push('<circle cx="127" cy="42" r="2.5" fill="#000"/>');
      parts.push('<circle cx="153" cy="42" r="2.5" fill="#000"/>');
    }

    // 互动道具叠加
    if (mood === "eat") {
      parts.push('<g transform="translate(115, 144)">');
      parts.push('<ellipse cx="24" cy="14" rx="18" ry="9" fill="#000"/>');
      parts.push('<polygon points="40,14 52,5 52,23" fill="#000"/>');
      parts.push('<circle cx="14" cy="12" r="2.5" fill="#FFF"/>');
      parts.push('</g>');
    } else if (mood === "hungry") {
      parts.push('<g transform="translate(192, 180)">');
      parts.push('<path d="M0,12 L48,12 L42,30 L6,30 Z" fill="#FFF" stroke="#000" stroke-width="3"/>');
      parts.push('<ellipse cx="24" cy="12" rx="24" ry="5" fill="#EAEAEA" stroke="#000" stroke-width="2.5"/>');
      parts.push('<text x="14" y="26" font-size="11" font-weight="bold" fill="#000">空</text>');
      parts.push('</g>');
    } else if (mood === "pet") {
      parts.push('<path d="M214,62 C214,52 228,50 228,61 C228,70 214,78 214,78 C214,78 200,70 200,61 C200,50 214,52 214,62 Z" fill="#000"/>');
      parts.push('<path d="M62,74 C62,67 72,66 72,73 C72,79 62,85 62,85 C62,85 52,79 52,73 C52,66 62,67 62,74 Z" fill="#FFF" stroke="#000" stroke-width="2.5"/>');
    } else if (mood === "cheer") {
      parts.push('<polygon points="56,96 60,106 70,106 62,112 65,122 56,116 47,122 50,112 42,106 52,106" fill="#000"/>');
      parts.push('<polygon points="224,96 228,106 238,106 230,112 233,122 224,116 215,122 218,112 210,106 220,106" fill="#000"/>');
    }

    // 冠军小奖杯（右下角）
    if (worn.trophy) {
      parts.push('<g transform="translate(226, 174)">');
      parts.push('<path d="M8,6 L32,6 L28,24 Q20,30 12,24 Z" fill="#FFF" stroke="#000" stroke-width="2.8"/>');
      parts.push('<path d="M8,10 Q0,10 2,18 Q4,22 10,20" fill="none" stroke="#000" stroke-width="2.2"/>');
      parts.push('<path d="M32,10 Q40,10 38,18 Q36,22 30,20" fill="none" stroke="#000" stroke-width="2.2"/>');
      parts.push('<rect x="17" y="26" width="6" height="8" fill="#000"/>');
      parts.push('<rect x="10" y="34" width="20" height="6" rx="2" fill="#000"/>');
      parts.push('</g>');
    } else if (worn.yarn) {
      // 毛线球玩具
      parts.push('<g transform="translate(216, 184)">');
      parts.push('<circle cx="20" cy="20" r="17" fill="#FFF" stroke="#000" stroke-width="3"/>');
      parts.push('<path d="M7,14 Q20,8 33,16 M6,24 Q20,18 34,26 M14,5 Q24,20 14,35" fill="none" stroke="#000" stroke-width="2"/>');
      parts.push('<path d="M35,28 Q48,34 44,40" fill="none" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>');
      parts.push('</g>');
    }

    parts.push('</svg>');
    return parts.join('');
  }

  // 10 以内口算小鱼直观数感图
  function renderMathDotsSVG(dots) {
    if (!dots) return "";
    var parts = [];
    var total = dots.op === "+" ? (dots.a + dots.b) : dots.a;
    var perRow = 5;
    var cols = Math.min(perRow, Math.max(dots.a, total));
    var w = 440;
    var h = total > 5 ? 116 : 62;
    parts.push('<svg viewBox="0 0 ' + w + ' ' + h + '" style="width: 440px; height: ' + h + 'px;" xmlns="http://www.w3.org/2000/svg">');

    function drawMiniFish(cx, cy, filled, crossed) {
      var fill = filled ? "#000" : "#FFF";
      parts.push('<ellipse cx="' + cx + '" cy="' + cy + '" rx="16" ry="10" fill="' + fill + '" stroke="#000" stroke-width="2.8"/>');
      parts.push('<polygon points="' + (cx + 15) + ',' + cy + ' ' + (cx + 26) + ',' + (cy - 9) + ' ' + (cx + 26) + ',' + (cy + 9) + '" fill="' + fill + '" stroke="#000" stroke-width="2.5"/>');
      parts.push('<circle cx="' + (cx - 7) + '" cy="' + (cy - 1) + '" r="2.2" fill="' + (filled ? "#FFF" : "#000") + '"/>');
      if (crossed) {
        parts.push('<line x1="' + (cx - 18) + '" y1="' + (cy - 14) + '" x2="' + (cx + 26) + '" y2="' + (cy + 14) + '" stroke="#000" stroke-width="4"/>');
      }
    }

    var i, row, col, x, y;
    if (dots.op === "+") {
      // 前 a 条黑鱼 + 后 b 条白鱼
      for (i = 0; i < total; i++) {
        row = Math.floor(i / perRow);
        col = i % perRow;
        x = 46 + col * 82;
        y = 30 + row * 54;
        drawMiniFish(x, y, i < dots.a, false);
      }
    } else {
      // 共 a 条鱼，最后 b 条划掉表示吃掉
      for (i = 0; i < dots.a; i++) {
        row = Math.floor(i / perRow);
        col = i % perRow;
        x = 46 + col * 82;
        y = 30 + row * 54;
        var eaten = i >= (dots.a - dots.b);
        drawMiniFish(x, y, !eaten, eaten);
      }
    }

    parts.push('</svg>');
    return parts.join('');
  }

  // 37 张黑白矢量简笔画题图库
  var ILLUSTRATIONS = {
    cat: '<circle cx="50" cy="56" r="28" fill="#FFF" stroke="#000" stroke-width="3.5"/><polygon points="26,38 24,14 44,28" fill="#FFF" stroke="#000" stroke-width="3.5"/><polygon points="74,38 76,14 56,28" fill="#FFF" stroke="#000" stroke-width="3.5"/><circle cx="40" cy="52" r="4" fill="#000"/><circle cx="60" cy="52" r="4" fill="#000"/><polygon points="47,60 53,60 50,64" fill="#000"/><path d="M42,67 Q46,72 50,66 Q54,72 58,67" fill="none" stroke="#000" stroke-width="2.5"/><line x1="14" y1="56" x2="28" y2="58" stroke="#000" stroke-width="2.5"/><line x1="72" y1="58" x2="86" y2="56" stroke="#000" stroke-width="2.5"/>',
    dog: '<ellipse cx="50" cy="56" rx="26" ry="24" fill="#FFF" stroke="#000" stroke-width="3.5"/><ellipse cx="22" cy="52" rx="9" ry="18" transform="rotate(14 22 52)" fill="#000"/><ellipse cx="78" cy="52" rx="9" ry="18" transform="rotate(-14 78 52)" fill="#000"/><circle cx="41" cy="50" r="4" fill="#000"/><circle cx="59" cy="50" r="4" fill="#000"/><ellipse cx="50" cy="60" rx="6" ry="4" fill="#000"/><path d="M44,68 Q50,74 56,68" fill="none" stroke="#000" stroke-width="2.5"/>',
    fish: '<ellipse cx="44" cy="52" rx="28" ry="18" fill="#FFF" stroke="#000" stroke-width="3.5"/><polygon points="70,52 90,34 90,70" fill="#000"/><circle cx="30" cy="48" r="4" fill="#000"/><path d="M44,36 Q50,52 44,68" fill="none" stroke="#000" stroke-width="2.5"/><path d="M56,39 Q61,52 56,65" fill="none" stroke="#000" stroke-width="2.5"/>',
    apple: '<path d="M50,32 C34,26 20,40 22,58 C24,78 38,86 50,82 C62,86 76,78 78,58 C80,40 66,26 50,32 Z" fill="#FFF" stroke="#000" stroke-width="3.5"/><path d="M50,32 Q52,18 60,14" fill="none" stroke="#000" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="64" cy="22" rx="10" ry="5" transform="rotate(-20 64 22)" fill="#000"/>',
    sun: '<circle cx="50" cy="50" r="20" fill="#FFF" stroke="#000" stroke-width="3.5"/><g stroke="#000" stroke-width="3.5" stroke-linecap="round"><line x1="50" y1="12" x2="50" y2="23"/><line x1="50" y1="77" x2="50" y2="88"/><line x1="12" y1="50" x2="23" y2="50"/><line x1="77" y1="50" x2="88" y2="50"/><line x1="23" y1="23" x2="31" y2="31"/><line x1="69" y1="69" x2="77" y2="77"/><line x1="77" y1="23" x2="69" y2="31"/><line x1="31" y1="69" x2="23" y2="77"/></g>',
    moon: '<path d="M62,20 C40,22 24,40 26,60 C28,78 46,88 66,80 C50,78 42,64 44,48 C46,34 52,24 62,20 Z" fill="#FFF" stroke="#000" stroke-width="3.5" stroke-linejoin="round"/>',
    star: '<polygon points="50,12 61,38 89,40 67,58 74,86 50,70 26,86 33,58 11,40 39,38" fill="#FFF" stroke="#000" stroke-width="3.5" stroke-linejoin="round"/>',
    flower: '<circle cx="50" cy="30" r="12" fill="#FFF" stroke="#000" stroke-width="3"/><circle cx="70" cy="46" r="12" fill="#FFF" stroke="#000" stroke-width="3"/><circle cx="62" cy="68" r="12" fill="#FFF" stroke="#000" stroke-width="3"/><circle cx="38" cy="68" r="12" fill="#FFF" stroke="#000" stroke-width="3"/><circle cx="30" cy="46" r="12" fill="#FFF" stroke="#000" stroke-width="3"/><circle cx="50" cy="50" r="11" fill="#000"/><line x1="50" y1="78" x2="50" y2="94" stroke="#000" stroke-width="3.5"/>',
    tree: '<rect x="43" y="64" width="14" height="24" fill="#FFF" stroke="#000" stroke-width="3.5"/><circle cx="50" cy="38" r="22" fill="#FFF" stroke="#000" stroke-width="3.5"/><circle cx="33" cy="52" r="15" fill="#FFF" stroke="#000" stroke-width="3.5"/><circle cx="67" cy="52" r="15" fill="#FFF" stroke="#000" stroke-width="3.5"/>',
    bird: '<ellipse cx="48" cy="56" rx="22" ry="15" fill="#FFF" stroke="#000" stroke-width="3.5"/><circle cx="30" cy="44" r="12" fill="#FFF" stroke="#000" stroke-width="3.5"/><polygon points="18,44 10,48 19,51" fill="#000"/><circle cx="27" cy="42" r="3" fill="#000"/><polygon points="68,54 86,44 82,62" fill="#000"/><path d="M44,50 Q56,42 62,54" fill="none" stroke="#000" stroke-width="2.5"/>',
    milk: '<rect x="30" y="34" width="40" height="52" fill="#FFF" stroke="#000" stroke-width="3.5"/><polygon points="30,34 40,18 60,18 70,34" fill="#EAEAEA" stroke="#000" stroke-width="3.5"/><rect x="40" y="12" width="20" height="6" fill="#000"/><text x="35" y="66" font-size="14" font-weight="bold" fill="#000">MILK</text>',
    book: '<path d="M16,28 Q34,22 50,32 Q66,22 84,28 L84,78 Q66,72 50,82 Q34,72 16,78 Z" fill="#FFF" stroke="#000" stroke-width="3.5"/><line x1="50" y1="32" x2="50" y2="82" stroke="#000" stroke-width="3"/><line x1="24" y1="44" x2="42" y2="46" stroke="#000" stroke-width="2.5"/><line x1="24" y1="56" x2="42" y2="58" stroke="#000" stroke-width="2.5"/><line x1="58" y1="46" x2="76" y2="44" stroke="#000" stroke-width="2.5"/><line x1="58" y1="58" x2="76" y2="56" stroke="#000" stroke-width="2.5"/>',
    car: '<rect x="14" y="48" width="72" height="24" rx="6" fill="#FFF" stroke="#000" stroke-width="3.5"/><path d="M26,48 L36,28 L64,28 L74,48 Z" fill="#EAEAEA" stroke="#000" stroke-width="3.5"/><circle cx="30" cy="74" r="10" fill="#000"/><circle cx="30" cy="74" r="4" fill="#FFF"/><circle cx="70" cy="74" r="10" fill="#000"/><circle cx="70" cy="74" r="4" fill="#FFF"/>',
    ball: '<circle cx="50" cy="50" r="32" fill="#FFF" stroke="#000" stroke-width="3.5"/><polygon points="50,34 62,43 57,57 43,57 38,43" fill="#000"/><line x1="50" y1="18" x2="50" y2="34" stroke="#000" stroke-width="2.5"/><line x1="62" y1="43" x2="79" y2="38" stroke="#000" stroke-width="2.5"/><line x1="38" y1="43" x2="21" y2="38" stroke="#000" stroke-width="2.5"/><line x1="57" y1="57" x2="68" y2="74" stroke="#000" stroke-width="2.5"/><line x1="43" y1="57" x2="32" y2="74" stroke="#000" stroke-width="2.5"/>',
    cake: '<rect x="22" y="54" width="56" height="28" rx="4" fill="#FFF" stroke="#000" stroke-width="3.5"/><path d="M22,64 Q32,72 42,64 Q50,72 58,64 Q68,72 78,64" fill="none" stroke="#000" stroke-width="2.5"/><rect x="46" y="34" width="8" height="20" fill="#FFF" stroke="#000" stroke-width="3"/><path d="M50,18 Q56,26 50,32 Q44,26 50,18 Z" fill="#000"/>',
    hat: '<ellipse cx="50" cy="70" rx="38" ry="10" fill="#FFF" stroke="#000" stroke-width="3.5"/><path d="M28,68 L34,32 Q50,24 66,32 L72,68 Z" fill="#FFF" stroke="#000" stroke-width="3.5"/><rect x="30" y="56" width="40" height="8" fill="#000"/>',
    cup: '<path d="M24,34 L66,34 L60,78 L30,78 Z" fill="#FFF" stroke="#000" stroke-width="3.5"/><path d="M64,42 Q82,42 82,56 Q82,68 62,68" fill="none" stroke="#000" stroke-width="3.5"/>',
    mountain: '<polygon points="10,82 40,26 70,82" fill="#FFF" stroke="#000" stroke-width="3.5" stroke-linejoin="round"/><polygon points="44,82 68,40 92,82" fill="#EAEAEA" stroke="#000" stroke-width="3.5" stroke-linejoin="round"/>',
    water: '<path d="M14,38 Q26,26 38,38 Q50,50 62,38 Q74,26 86,38" fill="none" stroke="#000" stroke-width="4" stroke-linecap="round"/><path d="M14,58 Q26,46 38,58 Q50,70 62,58 Q74,46 86,58" fill="none" stroke="#000" stroke-width="4" stroke-linecap="round"/><path d="M14,76 Q26,64 38,76 Q50,88 62,76 Q74,64 86,76" fill="none" stroke="#000" stroke-width="4" stroke-linecap="round"/>',
    cloud: '<path d="M26,70 L74,70 C84,70 88,56 78,48 C80,34 66,24 54,32 C46,20 26,26 26,44 C14,46 14,70 26,70 Z" fill="#FFF" stroke="#000" stroke-width="3.5"/>',
    house: '<polygon points="16,48 50,18 84,48" fill="#EAEAEA" stroke="#000" stroke-width="3.5" stroke-linejoin="round"/><rect x="24" y="48" width="52" height="36" fill="#FFF" stroke="#000" stroke-width="3.5"/><rect x="42" y="60" width="16" height="24" fill="#000"/>',
    eye: '<path d="M14,50 Q50,20 86,50 Q50,80 14,50 Z" fill="#FFF" stroke="#000" stroke-width="3.5"/><circle cx="50" cy="50" r="14" fill="#000"/><circle cx="46" cy="46" r="4.5" fill="#FFF"/>',
    hand: '<path d="M32,84 L32,46 Q32,40 37,40 Q42,40 42,46 L42,56 L44,32 Q44,26 49,26 Q54,26 54,32 L54,54 L56,34 Q56,28 61,28 Q66,28 66,34 L66,56 L68,42 Q68,36 73,36 Q78,36 78,42 L78,72 Q78,84 64,84 Z" fill="#FFF" stroke="#000" stroke-width="3.2" stroke-linejoin="round"/>',
    rain: '<path d="M24,50 L76,50 C84,50 86,38 78,32 C80,20 66,14 56,20 C48,10 28,16 28,32 C16,34 16,50 24,50 Z" fill="#FFF" stroke="#000" stroke-width="3.5"/><line x1="34" y1="60" x2="28" y2="78" stroke="#000" stroke-width="3.5" stroke-linecap="round"/><line x1="52" y1="60" x2="46" y2="82" stroke="#000" stroke-width="3.5" stroke-linecap="round"/><line x1="70" y1="60" x2="64" y2="78" stroke="#000" stroke-width="3.5" stroke-linecap="round"/>',
    leaf: '<path d="M22,78 C22,36 52,18 82,18 C82,50 64,80 22,78 Z" fill="#FFF" stroke="#000" stroke-width="3.5"/><line x1="16" y1="84" x2="72" y2="28" stroke="#000" stroke-width="3.2"/><line x1="42" y1="58" x2="38" y2="40" stroke="#000" stroke-width="2.5"/><line x1="54" y1="46" x2="68" y2="48" stroke="#000" stroke-width="2.5"/>',
    duck: '<ellipse cx="52" cy="64" rx="26" ry="17" fill="#FFF" stroke="#000" stroke-width="3.5"/><circle cx="34" cy="40" r="14" fill="#FFF" stroke="#000" stroke-width="3.5"/><ellipse cx="18" cy="42" rx="9" ry="5" fill="#000"/><circle cx="31" cy="36" r="3" fill="#000"/><path d="M46,60 Q58,54 64,64" fill="none" stroke="#000" stroke-width="2.5"/>',
    pig: '<circle cx="50" cy="54" r="28" fill="#FFF" stroke="#000" stroke-width="3.5"/><polygon points="26,38 22,20 40,28" fill="#EAEAEA" stroke="#000" stroke-width="3"/><polygon points="74,38 78,20 60,28" fill="#EAEAEA" stroke="#000" stroke-width="3"/><circle cx="39" cy="46" r="3.5" fill="#000"/><circle cx="61" cy="46" r="3.5" fill="#000"/><ellipse cx="50" cy="60" rx="12" ry="8" fill="#EAEAEA" stroke="#000" stroke-width="3"/><circle cx="46" cy="60" r="2" fill="#000"/><circle cx="54" cy="60" r="2" fill="#000"/>',
    rabbit: '<ellipse cx="38" cy="28" rx="8" ry="22" fill="#FFF" stroke="#000" stroke-width="3.5"/><ellipse cx="62" cy="28" rx="8" ry="22" fill="#FFF" stroke="#000" stroke-width="3.5"/><circle cx="50" cy="62" r="24" fill="#FFF" stroke="#000" stroke-width="3.5"/><circle cx="41" cy="58" r="3.5" fill="#000"/><circle cx="59" cy="58" r="3.5" fill="#000"/><polygon points="47,65 53,65 50,69" fill="#000"/>',
    pencil: '<g transform="rotate(35 50 50)"><rect x="42" y="16" width="16" height="54" fill="#FFF" stroke="#000" stroke-width="3.5"/><polygon points="42,70 58,70 50,88" fill="#EAEAEA" stroke="#000" stroke-width="3.5"/><polygon points="47,80 53,80 50,88" fill="#000"/><rect x="42" y="12" width="16" height="8" fill="#000"/></g>',
    umbrella: '<path d="M14,52 C16,24 84,24 86,52 Z" fill="#FFF" stroke="#000" stroke-width="3.5"/><path d="M50,26 L50,78 Q50,88 40,86 Q34,84 36,78" fill="none" stroke="#000" stroke-width="3.5" stroke-linecap="round"/><line x1="50" y1="26" x2="34" y2="52" stroke="#000" stroke-width="2.5"/><line x1="50" y1="26" x2="66" y2="52" stroke="#000" stroke-width="2.5"/>',
    bear: '<circle cx="28" cy="30" r="11" fill="#000"/><circle cx="72" cy="30" r="11" fill="#000"/><circle cx="50" cy="54" r="28" fill="#FFF" stroke="#000" stroke-width="3.5"/><circle cx="40" cy="48" r="4" fill="#000"/><circle cx="60" cy="48" r="4" fill="#000"/><ellipse cx="50" cy="62" rx="12" ry="9" fill="#EAEAEA" stroke="#000" stroke-width="2.5"/><circle cx="50" cy="59" r="3.5" fill="#000"/>',
    boat: '<polygon points="14,62 86,62 74,80 26,80" fill="#FFF" stroke="#000" stroke-width="3.5" stroke-linejoin="round"/><line x1="50" y1="62" x2="50" y2="18" stroke="#000" stroke-width="3.5"/><polygon points="50,20 78,54 50,54" fill="#EAEAEA" stroke="#000" stroke-width="3"/>',
    clock: '<circle cx="50" cy="54" r="30" fill="#FFF" stroke="#000" stroke-width="3.5"/><circle cx="26" cy="24" r="8" fill="#000"/><circle cx="74" cy="24" r="8" fill="#000"/><line x1="50" y1="54" x2="50" y2="34" stroke="#000" stroke-width="3.5" stroke-linecap="round"/><line x1="50" y1="54" x2="66" y2="54" stroke="#000" stroke-width="3.5" stroke-linecap="round"/><circle cx="50" cy="54" r="3.5" fill="#000"/>',
    heart: '<path d="M50,82 C50,82 14,58 14,36 C14,22 26,16 37,20 C44,22 48,28 50,32 C52,28 56,22 63,20 C74,16 86,22 86,36 C86,58 50,82 50,82 Z" fill="#FFF" stroke="#000" stroke-width="4"/>',
    butterfly: '<ellipse cx="32" cy="42" rx="18" ry="15" fill="#FFF" stroke="#000" stroke-width="3.5"/><ellipse cx="68" cy="42" rx="18" ry="15" fill="#FFF" stroke="#000" stroke-width="3.5"/><ellipse cx="35" cy="64" rx="13" ry="11" fill="#EAEAEA" stroke="#000" stroke-width="3"/><ellipse cx="65" cy="64" rx="13" ry="11" fill="#EAEAEA" stroke="#000" stroke-width="3"/><rect x="46" y="28" width="8" height="44" rx="4" fill="#000"/><path d="M48,28 Q40,14 34,16 M52,28 Q60,14 66,16" fill="none" stroke="#000" stroke-width="2.5"/>',
    balloon: '<ellipse cx="50" cy="40" rx="22" ry="26" fill="#FFF" stroke="#000" stroke-width="3.5"/><polygon points="45,66 55,66 50,72" fill="#000"/><path d="M50,72 Q42,80 54,88" fill="none" stroke="#000" stroke-width="2.8"/>',
    plane: '<path d="M14,54 L44,44 L50,18 L60,18 L58,44 L86,44 L86,56 L58,56 L60,80 L50,80 L44,56 L14,54 Z" fill="#FFF" stroke="#000" stroke-width="3.5" stroke-linejoin="round"/>'
  };

  function renderIllustration(key) {
    if (!key || !ILLUSTRATIONS[key]) {
      return "";
    }
    return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' + ILLUSTRATIONS[key] + '</svg>';
  }

  return {
    STAGES: STAGES,
    getStageByExp: getStageByExp,
    getNextStage: getNextStage,
    renderCatSVG: renderCatSVG,
    renderMathDotsSVG: renderMathDotsSVG,
    renderIllustration: renderIllustration
  };
})();
