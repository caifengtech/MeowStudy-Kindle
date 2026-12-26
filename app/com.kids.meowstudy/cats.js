/* =========================================================
 * 小猫学堂 v4.0 - 梦幻公主衣橱、照顾互动、动物闺蜜、花园花朵、
 *                 圆盘钟表、甜品食谱与 41 张简笔画高清矢量 SVG 库
 * 严格 ES5，纯黑白高对比度粗线条，适配 300 PPI 墨水屏无残影
 * ========================================================= */

window.MeowArt = (function () {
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
      if (exp >= STAGES[i].minExp) stage = STAGES[i];
    }
    return stage;
  }

  function getNextStage(level) {
    for (var i = 0; i < STAGES.length; i++) {
      if (STAGES[i].level === level + 1) return STAGES[i];
    }
    return null;
  }

  // 在猫窝角落绘制小巧的动物闺蜜（bunny / butterfly / unicorn / squirrel）
  function getGuestSnippet(guestId) {
    if (!guestId) return "";
    if (guestId === "bunny") {
      return '<g transform="translate(8, 126) scale(0.76)">' +
        '<ellipse cx="24" cy="26" rx="7" ry="18" fill="#FFF" stroke="#000" stroke-width="3"/>' +
        '<ellipse cx="44" cy="26" rx="7" ry="18" fill="#FFF" stroke="#000" stroke-width="3"/>' +
        '<ellipse cx="34" cy="76" rx="20" ry="22" fill="#FFF" stroke="#000" stroke-width="3"/>' +
        '<circle cx="34" cy="50" r="19" fill="#FFF" stroke="#000" stroke-width="3"/>' +
        '<circle cx="27" cy="48" r="2.8" fill="#000"/><circle cx="41" cy="48" r="2.8" fill="#000"/>' +
        '<polygon points="31,54 37,54 34,57" fill="#000"/>' +
        '</g>';
    }
    if (guestId === "butterfly") {
      return '<g transform="translate(10, 48) scale(0.65)">' +
        '<ellipse cx="22" cy="28" rx="16" ry="12" fill="#FFF" stroke="#000" stroke-width="3"/>' +
        '<ellipse cx="52" cy="28" rx="16" ry="12" fill="#FFF" stroke="#000" stroke-width="3"/>' +
        '<ellipse cx="24" cy="46" rx="11" ry="9" fill="#EAEAEA" stroke="#000" stroke-width="2.5"/>' +
        '<ellipse cx="50" cy="46" rx="11" ry="9" fill="#EAEAEA" stroke="#000" stroke-width="2.5"/>' +
        '<rect x="34" y="16" width="6" height="36" rx="3" fill="#000"/>' +
        '</g>';
    }
    if (guestId === "unicorn") {
      return '<g transform="translate(4, 128) scale(0.75)">' +
        '<polygon points="34,8 28,28 40,28" fill="#FFF" stroke="#000" stroke-width="2.8"/>' +
        '<ellipse cx="34" cy="76" rx="20" ry="22" fill="#FFF" stroke="#000" stroke-width="3"/>' +
        '<circle cx="34" cy="48" r="19" fill="#FFF" stroke="#000" stroke-width="3"/>' +
        '<path d="M22,33 Q34,26 46,35" fill="none" stroke="#000" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="27" cy="47" r="2.8" fill="#000"/><circle cx="41" cy="47" r="2.8" fill="#000"/>' +
        '<path d="M28,55 Q34,60 40,55" fill="none" stroke="#000" stroke-width="2.5"/>' +
        '</g>';
    }
    if (guestId === "squirrel") {
      return '<g transform="translate(8, 128) scale(0.75)">' +
        '<path d="M16,86 Q-6,58 14,42 Q26,48 22,74 Z" fill="#EAEAEA" stroke="#000" stroke-width="3"/>' +
        '<ellipse cx="36" cy="76" rx="18" ry="21" fill="#FFF" stroke="#000" stroke-width="3"/>' +
        '<circle cx="36" cy="50" r="18" fill="#FFF" stroke="#000" stroke-width="3"/>' +
        '<polygon points="22,36 20,20 32,32" fill="#FFF" stroke="#000" stroke-width="2.8"/>' +
        '<polygon points="50,36 52,20 40,32" fill="#FFF" stroke="#000" stroke-width="2.8"/>' +
        '<circle cx="30" cy="48" r="2.8" fill="#000"/><circle cx="42" cy="48" r="2.8" fill="#000"/>' +
        '</g>';
    }
    return "";
  }

  // 生成电子宠物小猫 SVG
  // mood: 'happy' | 'eat' | 'hungry' | 'sleepy' | 'cheer' | 'encourage' | 'pet' | 'bath' | 'brush' | 'tuck'
  function renderCatSVG(mood, level, worn, guestId, placedFlower) {
    worn = worn || {};
    level = level || 1;
    mood = mood || "happy";

    var parts = [];
    parts.push('<svg viewBox="0 0 280 240" xmlns="http://www.w3.org/2000/svg">');

    // 1. 顶部挂饰
    if (worn.moonhang) {
      parts.push('<g stroke="#000" stroke-width="2" fill="#FFF">');
      parts.push('<line x1="44" y1="0" x2="44" y2="26"/>');
      parts.push('<path d="M50,24 C38,25 32,36 35,46 C38,54 48,58 56,52 C48,51 44,44 45,36 C46,30 48,26 50,24 Z"/>');
      parts.push('<line x1="236" y1="0" x2="236" y2="22"/>');
      parts.push('<polygon points="236,20 239,28 247,28 241,33 243,41 236,36 229,41 231,33 225,28 233,28" fill="#000"/>');
      parts.push('</g>');
    }

    // 地面垫子
    parts.push('<ellipse cx="140" cy="212" rx="108" ry="15" fill="#EFEFEF" stroke="#000" stroke-width="2.5"/>');

    // 2. 房间家具（猫爬架 / 八音盒 / 纸箱屋 / 下午茶桌）
    if (worn.tower) {
      parts.push('<g stroke="#000" stroke-width="2.8" fill="#FFF">');
      parts.push('<rect x="220" y="138" width="44" height="10" rx="3" fill="#EAEAEA"/>');
      parts.push('<rect x="236" y="148" width="12" height="58" fill="#FFF"/>');
      parts.push('<line x1="236" y1="160" x2="248" y2="164" stroke-width="2"/>');
      parts.push('<line x1="236" y1="172" x2="248" y2="176" stroke-width="2"/>');
      parts.push('<rect x="214" y="202" width="54" height="10" rx="3" fill="#000"/>');
      parts.push('</g>');
    }
    if (worn.musicbox) {
      parts.push('<g transform="translate(212, 162)" stroke="#000" stroke-width="2.5" fill="#FFF">');
      parts.push('<rect x="2" y="20" width="38" height="24" rx="4"/>');
      parts.push('<line x1="21" y1="8" x2="21" y2="20"/>');
      parts.push('<polygon points="21,4 28,12 14,12" fill="#000"/>');
      parts.push('<text x="14" y="37" font-size="14" font-weight="bold" fill="#000" stroke="none">♪</text>');
      parts.push('</g>');
    }
    if (worn.box) {
      parts.push('<g stroke="#000" stroke-width="3" fill="#FFF">');
      parts.push('<polygon points="12,146 70,146 78,208 6,208"/>');
      parts.push('<polygon points="12,146 40,126 84,126 70,146" fill="#EAEAEA"/>');
      parts.push('<path d="M30,208 L30,175 Q41,164 52,175 L52,208 Z" fill="#000"/>');
      parts.push('<text x="18" y="160" font-size="11" font-weight="bold" fill="#000" stroke="none">CAT</text>');
      parts.push('</g>');
    }
    if (worn.teatable) {
      parts.push('<g transform="translate(14, 166)" stroke="#000" stroke-width="2.5" fill="#FFF">');
      parts.push('<ellipse cx="28" cy="14" rx="24" ry="7"/>');
      parts.push('<line x1="28" y1="21" x2="28" y2="42"/>');
      parts.push('<line x1="16" y1="42" x2="40" y2="42" stroke-width="3"/>');
      parts.push('<rect x="20" y="3" width="14" height="10" rx="2"/>');
      parts.push('<path d="M34,5 Q40,5 40,8 Q40,11 34,11" fill="none"/>');
      parts.push('</g>');
    }
    if (worn.pillow) {
      parts.push('<g transform="translate(22, 182)">');
      parts.push('<ellipse cx="22" cy="15" rx="20" ry="12" fill="#FFF" stroke="#000" stroke-width="3"/>');
      parts.push('<polygon points="40,15 54,6 54,24" fill="#FFF" stroke="#000" stroke-width="3"/>');
      parts.push('<circle cx="13" cy="13" r="2.5" fill="#000"/>');
      parts.push('</g>');
    }

    // 3. 来做客的动物闺蜜（没有纸箱/茶桌挡住时优先左下方，有则站右上方点缀）
    if (guestId && !worn.box && !worn.teatable) {
      parts.push(getGuestSnippet(guestId));
    }

    // 4. 高等级星辉与大侠披风
    if (level >= 8) {
      parts.push('<g fill="#000">');
      parts.push('<polygon points="34,58 37,65 45,65 39,70 41,77 34,73 27,77 29,70 23,65 31,65"/>');
      parts.push('<polygon points="246,62 249,69 257,69 251,74 253,81 246,77 239,81 241,74 235,69 243,69"/>');
      parts.push('</g>');
    }
    if (level >= 11) {
      parts.push('<path d="M94,140 Q60,174 68,206 L212,206 Q220,174 186,140 Z" fill="#222" stroke="#000" stroke-width="3.5"/>');
    }

    // 5. 花仙子翅膀（在身体后面）
    if (worn.wings) {
      parts.push('<g fill="#FFF" stroke="#000" stroke-width="3">');
      parts.push('<path d="M104,146 C64,114 48,142 74,166 C56,178 72,198 102,182 Z"/>');
      parts.push('<path d="M176,146 C216,114 232,142 206,166 C224,178 208,198 178,182 Z"/>');
      parts.push('<circle cx="74" cy="146" r="4" fill="#000"/><circle cx="206" cy="146" r="4" fill="#000"/>');
      parts.push('</g>');
    }

    // 尾巴
    if (mood === "sleepy" || mood === "hungry" || mood === "tuck") {
      parts.push('<path d="M188,186 Q224,198 226,176 Q228,162 214,165" fill="none" stroke="#000" stroke-width="9" stroke-linecap="round"/>');
      parts.push('<path d="M188,186 Q224,198 226,176 Q228,162 214,165" fill="none" stroke="#FFF" stroke-width="3.5" stroke-linecap="round"/>');
    } else {
      parts.push('<path d="M188,180 Q230,162 222,126 Q218,112 232,112" fill="none" stroke="#000" stroke-width="10" stroke-linecap="round"/>');
      parts.push('<path d="M188,180 Q230,162 222,126 Q218,112 232,112" fill="none" stroke="#FFF" stroke-width="4" stroke-linecap="round"/>');
    }

    // 小书包肩带
    if (worn.bag) {
      parts.push('<rect x="82" y="148" width="22" height="42" rx="7" fill="#EAEAEA" stroke="#000" stroke-width="3.2"/>');
      parts.push('<rect x="176" y="148" width="22" height="42" rx="7" fill="#EAEAEA" stroke="#000" stroke-width="3.2"/>');
    }

    // 身体
    var bodyRx = level <= 2 ? 46 : 52;
    var bodyRy = level <= 2 ? 42 : 48;
    parts.push('<ellipse cx="140" cy="170" rx="' + bodyRx + '" ry="' + bodyRy + '" fill="#FFFFFF" stroke="#000000" stroke-width="4"/>');
    parts.push('<ellipse cx="140" cy="178" rx="28" ry="26" fill="#F2F2F2" stroke="#000000" stroke-width="2" stroke-dasharray="4,3"/>');

    // 蕾丝公主裙（覆盖下半身）
    if (worn.dress) {
      parts.push('<path d="M104,150 L176,150 L198,202 Q184,210 170,202 Q155,210 140,202 Q125,210 110,202 Q96,210 82,202 Z" fill="#FFF" stroke="#000" stroke-width="3.5" stroke-linejoin="round"/>');
      parts.push('<line x1="100" y1="162" x2="180" y2="162" stroke="#000" stroke-width="2.5"/>');
      parts.push('<polygon points="140,152 143,159 150,159 144,163 146,170 140,166 134,170 136,163 130,159 137,159" fill="#000"/>');
      parts.push('<path d="M96,192 Q140,200 184,192" fill="none" stroke="#000" stroke-width="2" stroke-dasharray="4,3"/>');
    }

    if (worn.bag) {
      parts.push('<path d="M108,142 Q104,170 112,194" fill="none" stroke="#000" stroke-width="4.5" stroke-linecap="round"/>');
      parts.push('<path d="M172,142 Q176,170 168,194" fill="none" stroke="#000" stroke-width="4.5" stroke-linecap="round"/>');
    }

    if (level >= 6 && !worn.scarf && !worn.dress) {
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

    // 盖小被子哄睡状态（覆盖肚子）
    if (mood === "tuck") {
      parts.push('<path d="M84,158 Q140,148 196,158 L202,212 Q140,220 78,212 Z" fill="#FFF" stroke="#000" stroke-width="3.5"/>');
      parts.push('<path d="M88,174 Q140,166 192,174 M85,192 Q140,184 195,192" fill="none" stroke="#000" stroke-width="2.5" stroke-dasharray="6,4"/>');
      parts.push('<polygon points="140,174 143,182 151,182 145,187 147,195 140,190 133,195 135,187 129,182 137,182" fill="#000"/>');
    }

    // 手持：魔法仙女棒 / 侦探放大镜
    if (worn.wand) {
      parts.push('<g transform="translate(178, 118)">');
      parts.push('<line x1="6" y1="54" x2="26" y2="18" stroke="#000" stroke-width="4.5" stroke-linecap="round"/>');
      parts.push('<polygon points="28,2 32,12 43,12 34,18 37,29 28,22 19,29 22,18 13,12 24,12" fill="#FFF" stroke="#000" stroke-width="2.8"/>');
      parts.push('</g>');
    } else if (worn.magnifier) {
      parts.push('<g transform="translate(178, 136)">');
      parts.push('<line x1="8" y1="36" x2="20" y2="20" stroke="#000" stroke-width="5" stroke-linecap="round"/>');
      parts.push('<circle cx="28" cy="10" r="13" fill="#FFF" stroke="#000" stroke-width="3.5"/>');
      parts.push('</g>');
    }

    // 颈饰：珍珠项链 / 格子围巾 / 领结
    if (worn.necklace) {
      for (var n = 0; n < 7; n++) {
        var nx = 113 + n * 9;
        var ny = 141 + Math.round(Math.sin((n / 6) * Math.PI) * 7);
        parts.push('<circle cx="' + nx + '" cy="' + ny + '" r="4.5" fill="#FFF" stroke="#000" stroke-width="2.2"/>');
      }
    }
    if (worn.scarf) {
      parts.push('<path d="M98,136 Q140,154 182,136 L178,152 Q140,168 102,152 Z" fill="#000" stroke="#000" stroke-width="2"/>');
      parts.push('<rect x="152" y="148" width="16" height="30" rx="4" fill="#000" stroke="#000" stroke-width="2"/>');
    }
    if (worn.bowtie) {
      parts.push('<g stroke="#000" stroke-width="2.5" fill="#000">');
      parts.push('<polygon points="140,145 120,136 120,154"/><polygon points="140,145 160,136 160,154"/>');
      parts.push('<circle cx="140" cy="145" r="5" fill="#FFF"/></g>');
    }

    // 耳朵
    parts.push('<polygon points="88,76 82,28 122,52" fill="#FFFFFF" stroke="#000000" stroke-width="4" stroke-linejoin="round"/>');
    parts.push('<polygon points="93,66 90,42 111,55" fill="#DCDCDC" stroke="#000000" stroke-width="2"/>');
    parts.push('<polygon points="192,76 198,28 158,52" fill="#FFFFFF" stroke="#000000" stroke-width="4" stroke-linejoin="round"/>');
    parts.push('<polygon points="187,66 190,42 169,55" fill="#DCDCDC" stroke="#000000" stroke-width="2"/>');

    // 大圆脑袋
    parts.push('<ellipse cx="140" cy="96" rx="58" ry="48" fill="#FFFFFF" stroke="#000000" stroke-width="4"/>');

    // Lv.3+ 额头可爱虎斑纹
    if (level >= 3) {
      parts.push('<path d="M140,49 L140,66 M127,52 L131,65 M153,52 L149,65" stroke="#000" stroke-width="4" stroke-linecap="round"/>');
      parts.push('<path d="M84,90 L98,92 M83,100 L96,100 M196,90 L182,92 M197,100 L184,100" stroke="#000" stroke-width="3" stroke-linecap="round"/>');
    }

    // 眼睛
    if (mood === "happy" || mood === "pet" || mood === "cheer" || mood === "bath" || mood === "brush") {
      parts.push('<path d="M108,94 Q118,80 128,94" fill="none" stroke="#000" stroke-width="4.5" stroke-linecap="round"/>');
      parts.push('<path d="M152,94 Q162,80 172,94" fill="none" stroke="#000" stroke-width="4.5" stroke-linecap="round"/>');
    } else if (mood === "sleepy" || mood === "tuck") {
      parts.push('<path d="M108,94 Q118,103 128,94" fill="none" stroke="#000" stroke-width="4" stroke-linecap="round"/>');
      parts.push('<path d="M152,94 Q162,103 172,94" fill="none" stroke="#000" stroke-width="4" stroke-linecap="round"/>');
      parts.push('<text x="206" y="54" font-size="22" font-weight="bold" fill="#000">Z</text>');
      parts.push('<text x="222" y="38" font-size="16" font-weight="bold" fill="#000">z</text>');
    } else if (mood === "eat") {
      parts.push('<polyline points="109,86 125,93 109,100" fill="none" stroke="#000" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>');
      parts.push('<polyline points="171,86 155,93 171,100" fill="none" stroke="#000" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>');
    } else if (mood === "hungry") {
      parts.push('<circle cx="118" cy="92" r="10" fill="#000"/><circle cx="115" cy="88" r="3.5" fill="#FFF"/>');
      parts.push('<circle cx="162" cy="92" r="10" fill="#000"/><circle cx="159" cy="88" r="3.5" fill="#FFF"/>');
      parts.push('<path d="M106,105 Q102,115 108,116 Q114,115 106,105 Z" fill="#FFF" stroke="#000" stroke-width="2"/>');
    } else if (mood === "encourage") {
      parts.push('<circle cx="118" cy="92" r="9.5" fill="#000"/><circle cx="115" cy="88" r="3.5" fill="#FFF"/>');
      parts.push('<path d="M152,93 Q162,82 172,93" fill="none" stroke="#000" stroke-width="4" stroke-linecap="round"/>');
    } else {
      parts.push('<circle cx="118" cy="92" r="9.5" fill="#000"/><circle cx="115" cy="88" r="3.5" fill="#FFF"/>');
      parts.push('<circle cx="162" cy="92" r="9.5" fill="#000"/><circle cx="159" cy="88" r="3.5" fill="#FFF"/>');
    }

    // 腮红与鼻子嘴巴胡须
    parts.push('<line x1="96" y1="106" x2="103" y2="102" stroke="#000" stroke-width="2"/>');
    parts.push('<line x1="101" y1="108" x2="108" y2="104" stroke="#000" stroke-width="2"/>');
    parts.push('<line x1="176" y1="106" x2="183" y2="102" stroke="#000" stroke-width="2"/>');
    parts.push('<line x1="171" y1="108" x2="178" y2="104" stroke="#000" stroke-width="2"/>');
    parts.push('<polygon points="135,103 145,103 140,109" fill="#000"/>');

    if (mood === "eat") {
      parts.push('<ellipse cx="140" cy="119" rx="10" ry="8" fill="#000"/><ellipse cx="140" cy="122" rx="6" ry="3.5" fill="#FFF"/>');
    } else if (mood === "hungry") {
      parts.push('<path d="M130,120 Q140,112 150,120" fill="none" stroke="#000" stroke-width="3.2" stroke-linecap="round"/>');
    } else {
      parts.push('<path d="M126,114 Q133,122 140,113 Q147,122 154,114" fill="none" stroke="#000" stroke-width="3.2" stroke-linecap="round"/>');
    }

    parts.push('<line x1="70" y1="98" x2="96" y2="102" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>');
    parts.push('<line x1="68" y1="110" x2="96" y2="110" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>');
    parts.push('<line x1="210" y1="98" x2="184" y2="102" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>');
    parts.push('<line x1="212" y1="110" x2="184" y2="110" stroke="#000" stroke-width="2.5" stroke-linecap="round"/>');

    // 博士眼镜
    if (worn.glasses || level === 9) {
      parts.push('<circle cx="118" cy="92" r="16" fill="none" stroke="#000" stroke-width="3.5"/>');
      parts.push('<circle cx="162" cy="92" r="16" fill="none" stroke="#000" stroke-width="3.5"/>');
      parts.push('<line x1="134" y1="92" x2="146" y2="92" stroke="#000" stroke-width="3.5"/>');
    }

    // 头饰层：独角兽发箍 / 樱花花环 / 蝴蝶结 / 魔法帽 / 皇冠
    if (worn.bow) {
      parts.push('<g stroke="#000" stroke-width="2.5" fill="#FFF">');
      parts.push('<polygon points="104,48 84,36 86,58"/><polygon points="104,48 124,38 120,60"/>');
      parts.push('<circle cx="104" cy="48" r="6" fill="#000"/></g>');
    }
    if (worn.unicorn) {
      parts.push('<polygon points="140,8 131,46 149,46" fill="#FFF" stroke="#000" stroke-width="3.2" stroke-linejoin="round"/>');
      parts.push('<line x1="135" y1="26" x2="145" y2="23" stroke="#000" stroke-width="2"/>');
      parts.push('<line x1="133" y1="36" x2="147" y2="33" stroke="#000" stroke-width="2"/>');
      parts.push('<circle cx="123" cy="46" r="7" fill="#FFF" stroke="#000" stroke-width="2.5"/>');
      parts.push('<circle cx="157" cy="46" r="7" fill="#FFF" stroke="#000" stroke-width="2.5"/>');
    } else if (worn.wreath) {
      parts.push('<path d="M104,52 Q140,38 176,52" fill="none" stroke="#000" stroke-width="3"/>');
      var wx = [110, 128, 152, 170];
      for (var fi = 0; fi < wx.length; fi++) {
        parts.push('<circle cx="' + wx[fi] + '" cy="' + (fi === 1 || fi === 2 ? 43 : 48) + '" r="7.5" fill="#FFF" stroke="#000" stroke-width="2.2"/>');
        parts.push('<circle cx="' + wx[fi] + '" cy="' + (fi === 1 || fi === 2 ? 43 : 48) + '" r="2.5" fill="#000"/>');
      }
    } else if (worn.wizard) {
      parts.push('<ellipse cx="140" cy="48" rx="44" ry="9" fill="#000"/>');
      parts.push('<polygon points="112,48 140,4 168,48" fill="#000" stroke="#000" stroke-width="2.5"/>');
      parts.push('<polygon points="140,22 142,29 149,29 143,33 145,40 140,36 135,40 137,33 131,29 138,29" fill="#FFF"/>');
    } else if (worn.crown || level >= 12) {
      parts.push('<polygon points="118,50 122,22 134,37 140,18 146,37 158,22 162,50" fill="#FFFFFF" stroke="#000000" stroke-width="3.5" stroke-linejoin="round"/>');
      parts.push('<circle cx="140" cy="39" r="4" fill="#000"/>');
    }

    // 互动道具叠加（吃鱼 / 饿 / 摸头 / 庆祝 / 洗澡泡泡 / 梳毛星光）
    if (mood === "eat") {
      parts.push('<g transform="translate(115, 144)"><ellipse cx="24" cy="14" rx="18" ry="9" fill="#000"/><polygon points="40,14 52,5 52,23" fill="#000"/><circle cx="14" cy="12" r="2.5" fill="#FFF"/></g>');
    } else if (mood === "hungry") {
      parts.push('<g transform="translate(192, 180)"><path d="M0,12 L48,12 L42,30 L6,30 Z" fill="#FFF" stroke="#000" stroke-width="3"/><ellipse cx="24" cy="12" rx="24" ry="5" fill="#EAEAEA" stroke="#000" stroke-width="2.5"/><text x="14" y="26" font-size="11" font-weight="bold" fill="#000">空</text></g>');
    } else if (mood === "pet") {
      parts.push('<path d="M214,62 C214,52 228,50 228,61 C228,70 214,78 214,78 C214,78 200,70 200,61 C200,50 214,52 214,62 Z" fill="#000"/>');
      parts.push('<path d="M62,74 C62,67 72,66 72,73 C72,79 62,85 62,85 C62,85 52,79 52,73 C52,66 62,67 62,74 Z" fill="#FFF" stroke="#000" stroke-width="2.5"/>');
    } else if (mood === "cheer") {
      parts.push('<polygon points="56,96 60,106 70,106 62,112 65,122 56,116 47,122 50,112 42,106 52,106" fill="#000"/>');
      parts.push('<polygon points="224,96 228,106 238,106 230,112 233,122 224,116 215,122 218,112 210,106 220,106" fill="#000"/>');
    } else if (mood === "bath") {
      // 泡泡浴漂浮大泡泡
      parts.push('<circle cx="64" cy="64" r="14" fill="#FFF" stroke="#000" stroke-width="2.5"/><path d="M58,58 Q64,54 69,59" fill="none" stroke="#000" stroke-width="2"/>');
      parts.push('<circle cx="88" cy="40" r="9" fill="#FFF" stroke="#000" stroke-width="2.2"/>');
      parts.push('<circle cx="218" cy="68" r="15" fill="#FFF" stroke="#000" stroke-width="2.5"/><path d="M212,62 Q218,58 223,63" fill="none" stroke="#000" stroke-width="2"/>');
      parts.push('<circle cx="204" cy="40" r="8" fill="#FFF" stroke="#000" stroke-width="2.2"/>');
    } else if (mood === "brush") {
      // 小梳子与闪亮星光
      parts.push('<g transform="translate(200, 48)"><rect x="0" y="6" width="38" height="10" rx="4" fill="#000"/><line x1="6" y1="16" x2="6" y2="28" stroke="#000" stroke-width="3"/><line x1="14" y1="16" x2="14" y2="28" stroke="#000" stroke-width="3"/><line x1="22" y1="16" x2="22" y2="28" stroke="#000" stroke-width="3"/><line x1="30" y1="16" x2="30" y2="28" stroke="#000" stroke-width="3"/></g>');
      parts.push('<polygon points="64,66 67,74 75,74 69,79 71,87 64,82 57,87 59,79 53,74 61,74" fill="#000"/>');
    }

    if (worn.trophy) {
      parts.push('<g transform="translate(226, 174)"><path d="M8,6 L32,6 L28,24 Q20,30 12,24 Z" fill="#FFF" stroke="#000" stroke-width="2.8"/><rect x="17" y="26" width="6" height="8" fill="#000"/><rect x="10" y="34" width="20" height="6" rx="2" fill="#000"/></g>');
    } else if (worn.yarn) {
      parts.push('<g transform="translate(216, 184)"><circle cx="20" cy="20" r="17" fill="#FFF" stroke="#000" stroke-width="3"/><path d="M7,14 Q20,8 33,16 M6,24 Q20,18 34,26" fill="none" stroke="#000" stroke-width="2"/></g>');
    }

    // 窗台/角落展示小朋友种出的盛开花朵
    if (placedFlower) {
      var fx = (worn.trophy || worn.yarn) ? 206 : 204;
      var fy = (worn.trophy || worn.yarn) ? 102 : 158;
      parts.push('<g transform="translate(' + fx + ', ' + fy + ') scale(0.46)">');
      if (worn.trophy || worn.yarn) {
        parts.push('<line x1="20" y1="145" x2="140" y2="145" stroke="#000" stroke-width="6" stroke-linecap="round"/>');
      }
      parts.push(getFlowerPotAndStem(3));
      parts.push(getFlowerBloomPaths(placedFlower));
      parts.push('</g>');
    }

    parts.push('</svg>');
    return parts.join('');
  }

  // 独立动物闺蜜立绘（用于甜品屋客人 & 好朋友纪念册）
  function renderFriendSVG(id) {
    if (id === "bunny") {
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' +
        '<ellipse cx="34" cy="24" rx="9" ry="20" fill="#FFF" stroke="#000" stroke-width="3.2"/>' +
        '<ellipse cx="66" cy="24" rx="9" ry="20" fill="#FFF" stroke="#000" stroke-width="3.2"/>' +
        '<circle cx="50" cy="60" r="25" fill="#FFF" stroke="#000" stroke-width="3.5"/>' +
        '<circle cx="40" cy="56" r="3.5" fill="#000"/><circle cx="60" cy="56" r="3.5" fill="#000"/>' +
        '<polygon points="47,63 53,63 50,67" fill="#000"/><path d="M44,70 Q50,75 56,70" fill="none" stroke="#000" stroke-width="2.5"/>' +
        '</svg>';
    }
    if (id === "unicorn") {
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="50,8 42,34 58,34" fill="#FFF" stroke="#000" stroke-width="3.2"/>' +
        '<circle cx="50" cy="60" r="26" fill="#FFF" stroke="#000" stroke-width="3.5"/>' +
        '<path d="M30,40 Q50,30 70,40" fill="none" stroke="#000" stroke-width="5" stroke-linecap="round"/>' +
        '<circle cx="40" cy="56" r="3.5" fill="#000"/><circle cx="60" cy="56" r="3.5" fill="#000"/>' +
        '<path d="M42,69 Q50,75 58,69" fill="none" stroke="#000" stroke-width="2.5"/>' +
        '</svg>';
    }
    if (id === "squirrel") {
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M22,82 Q4,52 24,36 Q38,44 30,72 Z" fill="#EAEAEA" stroke="#000" stroke-width="3"/>' +
        '<circle cx="54" cy="58" r="24" fill="#FFF" stroke="#000" stroke-width="3.5"/>' +
        '<polygon points="36,38 34,20 48,32" fill="#FFF" stroke="#000" stroke-width="3"/>' +
        '<polygon points="72,38 74,20 60,32" fill="#FFF" stroke="#000" stroke-width="3"/>' +
        '<circle cx="45" cy="55" r="3.5" fill="#000"/><circle cx="63" cy="55" r="3.5" fill="#000"/>' +
        '<path d="M48,66 Q54,71 60,66" fill="none" stroke="#000" stroke-width="2.5"/>' +
        '</svg>';
    }
    return renderIllustration("butterfly");
  }

  // 花盆与茎叶（供 15 种花朵和猫窝摆件共用）
  function getFlowerPotAndStem(stage) {
    var parts = [];
    parts.push('<polygon points="44,104 116,104 106,142 54,142" fill="#FFF" stroke="#000" stroke-width="4" stroke-linejoin="round"/>');
    parts.push('<rect x="38" y="94" width="84" height="14" rx="5" fill="#EAEAEA" stroke="#000" stroke-width="4"/>');
    if (stage === 0) {
      parts.push('<ellipse cx="80" cy="84" rx="10" ry="7" fill="#000"/>');
      parts.push('<path d="M76,78 Q80,68 86,74" fill="none" stroke="#000" stroke-width="2.5"/>');
    } else if (stage === 1) {
      parts.push('<line x1="80" y1="94" x2="80" y2="62" stroke="#000" stroke-width="4.5" stroke-linecap="round"/>');
      parts.push('<ellipse cx="66" cy="64" rx="14" ry="8" transform="rotate(-25 66 64)" fill="#FFF" stroke="#000" stroke-width="3.5"/>');
      parts.push('<ellipse cx="94" cy="64" rx="14" ry="8" transform="rotate(25 94 64)" fill="#FFF" stroke="#000" stroke-width="3.5"/>');
    } else if (stage === 2) {
      parts.push('<line x1="80" y1="94" x2="80" y2="48" stroke="#000" stroke-width="4.5"/>');
      parts.push('<ellipse cx="64" cy="72" rx="14" ry="7" transform="rotate(-25 64 72)" fill="#FFF" stroke="#000" stroke-width="3"/>');
      parts.push('<ellipse cx="96" cy="72" rx="14" ry="7" transform="rotate(25 96 72)" fill="#FFF" stroke="#000" stroke-width="3"/>');
      parts.push('<ellipse cx="80" cy="40" rx="14" ry="18" fill="#EAEAEA" stroke="#000" stroke-width="3.5"/>');
    } else {
      parts.push('<line x1="80" y1="94" x2="80" y2="54" stroke="#000" stroke-width="4.5"/>');
      parts.push('<ellipse cx="63" cy="76" rx="14" ry="7" transform="rotate(-25 63 76)" fill="#FFF" stroke="#000" stroke-width="3"/>');
      parts.push('<ellipse cx="97" cy="76" rx="14" ry="7" transform="rotate(25 97 76)" fill="#FFF" stroke="#000" stroke-width="3"/>');
    }
    return parts.join('');
  }

  // 15 种盛开花头高清黑白线稿
  function getFlowerBloomPaths(flowerId) {
    var p = [];
    var a, rad, px, py;
    if (flowerId === "sunflower") {
      for (a = 0; a < 8; a++) {
        rad = (a * 45) * Math.PI / 180;
        px = Math.round(80 + Math.cos(rad) * 20);
        py = Math.round(38 + Math.sin(rad) * 20);
        p.push('<circle cx="' + px + '" cy="' + py + '" r="8" fill="#FFF" stroke="#000" stroke-width="2.5"/>');
      }
      p.push('<circle cx="80" cy="38" r="14" fill="#000"/>');
    } else if (flowerId === "tulip") {
      p.push('<path d="M58,24 Q64,56 80,56 Q96,56 102,24 L90,36 L80,18 L70,36 Z" fill="#FFF" stroke="#000" stroke-width="3.5" stroke-linejoin="round"/>');
    } else if (flowerId === "lily") {
      p.push('<path d="M80,24 Q60,26 54,50" fill="none" stroke="#000" stroke-width="3"/>');
      p.push('<path d="M46,48 L64,48 L55,64 Z" fill="#FFF" stroke="#000" stroke-width="3"/>');
      p.push('<path d="M80,30 Q100,32 106,54" fill="none" stroke="#000" stroke-width="3"/>');
      p.push('<path d="M96,52 L114,52 L105,68 Z" fill="#FFF" stroke="#000" stroke-width="3"/>');
    } else if (flowerId === "strawberry") {
      p.push('<path d="M64,32 C64,20 96,20 96,32 C96,50 86,62 80,62 C74,62 64,50 64,32 Z" fill="#FFF" stroke="#000" stroke-width="3.5"/>');
      p.push('<polygon points="68,26 80,18 92,26 80,30" fill="#000"/>');
      p.push('<circle cx="74" cy="38" r="2.2" fill="#000"/><circle cx="86" cy="38" r="2.2" fill="#000"/><circle cx="80" cy="49" r="2.2" fill="#000"/>');
    } else if (flowerId === "sakura") {
      // 樱花：5 瓣带缺口花瓣
      for (a = 0; a < 5; a++) {
        var deg = a * 72 - 90;
        p.push('<g transform="rotate(' + deg + ' 80 38)"><path d="M80,38 C72,26 70,14 77,12 L80,17 L83,12 C90,14 88,26 80,38 Z" fill="#FFF" stroke="#000" stroke-width="2.6"/></g>');
      }
      p.push('<circle cx="80" cy="38" r="6" fill="#000"/>');
    } else if (flowerId === "lotus") {
      // 荷花：多层尖瓣
      p.push('<ellipse cx="56" cy="44" rx="14" ry="8" transform="rotate(-30 56 44)" fill="#EAEAEA" stroke="#000" stroke-width="2.8"/>');
      p.push('<ellipse cx="104" cy="44" rx="14" ry="8" transform="rotate(30 104 44)" fill="#EAEAEA" stroke="#000" stroke-width="2.8"/>');
      p.push('<path d="M66,48 Q64,22 80,14 Q96,22 94,48 Z" fill="#FFF" stroke="#000" stroke-width="3.2"/>');
      p.push('<path d="M56,48 Q66,30 80,32 Q94,30 104,48 Q80,58 56,48 Z" fill="#FFF" stroke="#000" stroke-width="3.2"/>');
      p.push('<circle cx="80" cy="38" r="5" fill="#000"/>');
    } else if (flowerId === "carnation") {
      // 康乃馨：波浪锯齿层瓣
      p.push('<polygon points="54,44 58,28 66,34 72,20 80,28 88,20 94,34 102,28 106,44 96,54 64,54" fill="#FFF" stroke="#000" stroke-width="3.2" stroke-linejoin="round"/>');
      p.push('<path d="M64,42 Q72,34 80,42 Q88,34 96,42" fill="none" stroke="#000" stroke-width="2.5"/>');
      p.push('<path d="M70,54 Q80,62 90,54" fill="#000"/>');
    } else if (flowerId === "morningglory") {
      // 牵牛花：大喇叭圆盘+星形花心
      p.push('<circle cx="80" cy="36" r="24" fill="#FFF" stroke="#000" stroke-width="3.5"/>');
      p.push('<polygon points="80,18 85,31 98,32 88,40 91,52 80,45 69,52 72,40 62,32 75,31" fill="#EAEAEA" stroke="#000" stroke-width="2.4"/>');
      p.push('<circle cx="80" cy="36" r="5" fill="#000"/>');
    } else if (flowerId === "lavender") {
      // 薰衣草：穗状花串
      p.push('<line x1="80" y1="58" x2="80" y2="16" stroke="#000" stroke-width="3.5"/>');
      var ly = [22, 30, 38, 46];
      for (a = 0; a < ly.length; a++) {
        p.push('<ellipse cx="71" cy="' + ly[a] + '" rx="7" ry="4.5" transform="rotate(-25 71 ' + ly[a] + ')" fill="#000"/>');
        p.push('<ellipse cx="89" cy="' + ly[a] + '" rx="7" ry="4.5" transform="rotate(25 89 ' + ly[a] + ')" fill="#000"/>');
      }
      p.push('<ellipse cx="80" cy="14" rx="5" ry="7" fill="#000"/>');
    } else if (flowerId === "daisy") {
      // 小雏菊：10 枚放射细花瓣 + 空心白芯
      for (a = 0; a < 10; a++) {
        p.push('<ellipse cx="80" cy="20" rx="4.5" ry="12" transform="rotate(' + (a * 36) + ' 80 38)" fill="#FFF" stroke="#000" stroke-width="2.4"/>');
      }
      p.push('<circle cx="80" cy="38" r="9" fill="#EAEAEA" stroke="#000" stroke-width="3"/>');
    } else if (flowerId === "hyacinth") {
      // 风信子：宝塔圆花簇
      var hPts = [[80,16],[70,26],[90,26],[64,37],[80,35],[96,37],[68,48],[80,48],[92,48]];
      for (a = 0; a < hPts.length; a++) {
        p.push('<circle cx="' + hPts[a][0] + '" cy="' + hPts[a][1] + '" r="8" fill="#FFF" stroke="#000" stroke-width="2.6"/>');
        p.push('<circle cx="' + hPts[a][0] + '" cy="' + hPts[a][1] + '" r="2.2" fill="#000"/>');
      }
    } else if (flowerId === "hydrangea") {
      // 绣球花：7 朵紧簇大花团
      var dPts = [[80,38],[80,20],[96,29],[96,47],[80,55],[64,47],[64,29]];
      for (a = 0; a < dPts.length; a++) {
        p.push('<rect x="' + (dPts[a][0] - 8) + '" y="' + (dPts[a][1] - 8) + '" width="16" height="16" rx="5" transform="rotate(45 ' + dPts[a][0] + ' ' + dPts[a][1] + ')" fill="#FFF" stroke="#000" stroke-width="2.5"/>');
        p.push('<circle cx="' + dPts[a][0] + '" cy="' + dPts[a][1] + '" r="2" fill="#000"/>');
      }
    } else if (flowerId === "osmanthus") {
      // 桂花：枝头多朵精致四瓣十字小花
      p.push('<path d="M80,56 Q68,40 60,26 M80,52 Q94,38 102,24" fill="none" stroke="#000" stroke-width="3"/>');
      var oPts = [[62,28],[80,22],[98,26],[70,40],[92,40]];
      for (a = 0; a < oPts.length; a++) {
        var ox = oPts[a][0], oy = oPts[a][1];
        p.push('<circle cx="' + ox + '" cy="' + (oy - 5) + '" r="4.5" fill="#FFF" stroke="#000" stroke-width="2"/>');
        p.push('<circle cx="' + ox + '" cy="' + (oy + 5) + '" r="4.5" fill="#FFF" stroke="#000" stroke-width="2"/>');
        p.push('<circle cx="' + (ox - 5) + '" cy="' + oy + '" r="4.5" fill="#FFF" stroke="#000" stroke-width="2"/>');
        p.push('<circle cx="' + (ox + 5) + '" cy="' + oy + '" r="4.5" fill="#FFF" stroke="#000" stroke-width="2"/>');
        p.push('<circle cx="' + ox + '" cy="' + oy + '" r="2.2" fill="#000"/>');
      }
    } else if (flowerId === "orchid") {
      // 蝴蝶兰：优雅大展翅对称兰花
      p.push('<ellipse cx="62" cy="34" rx="16" ry="12" transform="rotate(-18 62 34)" fill="#FFF" stroke="#000" stroke-width="3.2"/>');
      p.push('<ellipse cx="98" cy="34" rx="16" ry="12" transform="rotate(18 98 34)" fill="#FFF" stroke="#000" stroke-width="3.2"/>');
      p.push('<ellipse cx="80" cy="22" rx="9" ry="12" fill="#EAEAEA" stroke="#000" stroke-width="2.8"/>');
      p.push('<ellipse cx="68" cy="48" rx="10" ry="8" transform="rotate(20 68 48)" fill="#EAEAEA" stroke="#000" stroke-width="2.6"/>');
      p.push('<ellipse cx="92" cy="48" rx="10" ry="8" transform="rotate(-20 92 48)" fill="#EAEAEA" stroke="#000" stroke-width="2.6"/>');
      p.push('<circle cx="80" cy="38" r="7" fill="#000"/>');
    } else if (flowerId === "peony") {
      // 牡丹：层层饱满富贵花冠
      for (a = 0; a < 8; a++) {
        rad = (a * 45) * Math.PI / 180;
        p.push('<circle cx="' + Math.round(80 + Math.cos(rad) * 16) + '" cy="' + Math.round(36 + Math.sin(rad) * 14) + '" r="10" fill="#FFF" stroke="#000" stroke-width="2.5"/>');
      }
      p.push('<circle cx="80" cy="36" r="14" fill="#EAEAEA" stroke="#000" stroke-width="2.8"/>');
      p.push('<path d="M72,36 Q80,26 88,36 Q80,46 72,36 Z" fill="#FFF" stroke="#000" stroke-width="2.4"/>');
    } else if (flowerId === "plum") {
      // 梅花：五圆瓣+花蕊点
      for (a = 0; a < 5; a++) {
        rad = (a * 72 - 90) * Math.PI / 180;
        p.push('<circle cx="' + Math.round(80 + Math.cos(rad) * 14) + '" cy="' + Math.round(36 + Math.sin(rad) * 14) + '" r="10" fill="#FFF" stroke="#000" stroke-width="3"/>');
      }
      p.push('<circle cx="80" cy="36" r="6" fill="#000"/>');
    } else if (flowerId === "daffodil") {
      // 水仙：六尖瓣+中间喇叭杯
      for (a = 0; a < 6; a++) {
        p.push('<ellipse cx="80" cy="18" rx="6" ry="13" transform="rotate(' + (a * 60) + ' 80 36)" fill="#FFF" stroke="#000" stroke-width="2.6"/>');
      }
      p.push('<circle cx="80" cy="36" r="11" fill="#EAEAEA" stroke="#000" stroke-width="3.2"/>');
      p.push('<circle cx="80" cy="36" r="4" fill="#000"/>');
    } else if (flowerId === "dandelion") {
      // 蒲公英：放射毛绒圆球
      p.push('<circle cx="80" cy="36" r="22" fill="#FFF" stroke="#000" stroke-width="2.5" stroke-dasharray="4,3"/>');
      for (a = 0; a < 12; a++) {
        rad = (a * 30) * Math.PI / 180;
        p.push('<line x1="80" y1="36" x2="' + Math.round(80 + Math.cos(rad) * 20) + '" y2="' + Math.round(36 + Math.sin(rad) * 20) + '" stroke="#000" stroke-width="1.8"/>');
      }
      p.push('<circle cx="80" cy="36" r="6" fill="#000"/>');
    } else if (flowerId === "clover") {
      // 幸运四叶草：4 颗爱心叶
      for (a = 0; a < 4; a++) {
        p.push('<g transform="rotate(' + (a * 90 + 45) + ' 80 38)"><path d="M80,38 C70,28 68,14 76,12 C79,11 80,15 80,17 C80,15 81,11 84,12 C92,14 90,28 80,38 Z" fill="#FFF" stroke="#000" stroke-width="2.8"/></g>');
      }
      p.push('<circle cx="80" cy="38" r="4" fill="#000"/>');
    } else if (flowerId === "cactus") {
      // 仙人掌开花：圆刺球+头顶小花
      p.push('<ellipse cx="80" cy="60" rx="22" ry="30" fill="#EAEAEA" stroke="#000" stroke-width="3.5"/>');
      p.push('<line x1="80" y1="30" x2="80" y2="90" stroke="#000" stroke-width="2"/>');
      p.push('<path d="M68,36 Q66,60 68,84 M92,36 Q94,60 92,84" fill="none" stroke="#000" stroke-width="2"/>');
      p.push('<polygon points="80,14 86,24 96,24 88,32 72,32 64,24 74,24" fill="#FFF" stroke="#000" stroke-width="2.8"/>');
    } else if (flowerId === "gardenia") {
      // 栀子花：旋涡宽瓣
      for (a = 0; a < 6; a++) {
        p.push('<path d="M80,36 Q92,14 102,26 Q98,42 80,36 Z" transform="rotate(' + (a * 60) + ' 80 36)" fill="#FFF" stroke="#000" stroke-width="2.6"/>');
      }
      p.push('<circle cx="80" cy="36" r="5" fill="#000"/>');
    } else if (flowerId === "jasmine") {
      // 茉莉花：双层素雅小星花
      p.push('<polygon points="80,12 86,30 104,36 86,42 80,60 74,42 56,36 74,30" fill="#FFF" stroke="#000" stroke-width="3"/>');
      p.push('<polygon points="62,18 76,30 98,18 86,36 98,54 76,42 62,54 74,36" fill="none" stroke="#000" stroke-width="2.2"/>');
      p.push('<circle cx="80" cy="36" r="5" fill="#000"/>');
    } else if (flowerId === "bluebell") {
      // 蓝风铃：弯枝三朵钟形风铃
      p.push('<path d="M80,56 Q78,24 100,20" fill="none" stroke="#000" stroke-width="3.5"/>');
      var bPts = [[64,34],[82,28],[98,32]];
      for (a = 0; a < bPts.length; a++) {
        p.push('<path d="M' + (bPts[a][0] - 8) + ',' + bPts[a][1] + ' Q' + bPts[a][0] + ',' + (bPts[a][1] - 12) + ' ' + (bPts[a][0] + 8) + ',' + bPts[a][1] + ' L' + (bPts[a][0] + 10) + ',' + (bPts[a][1] + 14) + ' L' + (bPts[a][0] - 10) + ',' + (bPts[a][1] + 14) + ' Z" fill="#EAEAEA" stroke="#000" stroke-width="2.6"/>');
      }
    } else if (flowerId === "forgetmenot") {
      // 勿忘我：三朵小巧五瓣花簇
      var fPts = [[64,36],[96,36],[80,22]];
      for (a = 0; a < fPts.length; a++) {
        p.push('<circle cx="' + fPts[a][0] + '" cy="' + fPts[a][1] + '" r="11" fill="#FFF" stroke="#000" stroke-width="2.8"/>');
        p.push('<circle cx="' + fPts[a][0] + '" cy="' + fPts[a][1] + '" r="4" fill="#000"/>');
      }
    } else if (flowerId === "poppy") {
      // 虞美人：四大宽圆皱瓣+深黑花心
      p.push('<circle cx="68" cy="28" r="14" fill="#FFF" stroke="#000" stroke-width="3"/>');
      p.push('<circle cx="92" cy="28" r="14" fill="#FFF" stroke="#000" stroke-width="3"/>');
      p.push('<circle cx="68" cy="44" r="14" fill="#FFF" stroke="#000" stroke-width="3"/>');
      p.push('<circle cx="92" cy="44" r="14" fill="#FFF" stroke="#000" stroke-width="3"/>');
      p.push('<circle cx="80" cy="36" r="10" fill="#000"/>');
      p.push('<circle cx="80" cy="36" r="3" fill="#FFF"/>');
    } else if (flowerId === "waterlily") {
      // 睡莲：圆浮叶+多层尖瓣
      p.push('<ellipse cx="80" cy="54" rx="28" ry="8" fill="#EAEAEA" stroke="#000" stroke-width="3"/>');
      p.push('<polygon points="80,14 90,48 70,48" fill="#FFF" stroke="#000" stroke-width="2.8"/>');
      p.push('<polygon points="58,26 78,48 64,52" fill="#FFF" stroke="#000" stroke-width="2.8"/>');
      p.push('<polygon points="102,26 96,52 82,48" fill="#FFF" stroke="#000" stroke-width="2.8"/>');
    } else if (flowerId === "callalily") {
      // 马蹄莲：优雅卷筒高脚漏斗+长蕊
      p.push('<path d="M80,58 C60,52 56,24 80,14 C104,24 100,52 80,58 Z" fill="#FFF" stroke="#000" stroke-width="3.5"/>');
      p.push('<path d="M68,36 Q80,48 92,36" fill="none" stroke="#000" stroke-width="2.8"/>');
      p.push('<line x1="80" y1="42" x2="80" y2="20" stroke="#000" stroke-width="5" stroke-linecap="round"/>');
    } else if (flowerId === "wisteria") {
      // 紫藤花：垂瀑花串
      p.push('<path d="M60,18 Q80,10 100,18" fill="none" stroke="#000" stroke-width="4"/>');
      var wCols = [66, 80, 94];
      for (a = 0; a < wCols.length; a++) {
        var wx = wCols[a];
        p.push('<circle cx="' + wx + '" cy="26" r="6" fill="#FFF" stroke="#000" stroke-width="2.4"/>');
        p.push('<circle cx="' + wx + '" cy="36" r="5" fill="#EAEAEA" stroke="#000" stroke-width="2.4"/>');
        p.push('<circle cx="' + wx + '" cy="45" r="4" fill="#FFF" stroke="#000" stroke-width="2.2"/>');
      }
    } else if (flowerId === "violet") {
      // 紫罗兰：上二下三不对称灵动瓣
      p.push('<ellipse cx="70" cy="24" rx="11" ry="10" fill="#EAEAEA" stroke="#000" stroke-width="2.8"/>');
      p.push('<ellipse cx="90" cy="24" rx="11" ry="10" fill="#EAEAEA" stroke="#000" stroke-width="2.8"/>');
      p.push('<ellipse cx="64" cy="40" rx="10" ry="8" fill="#FFF" stroke="#000" stroke-width="2.8"/>');
      p.push('<ellipse cx="96" cy="40" rx="10" ry="8" fill="#FFF" stroke="#000" stroke-width="2.8"/>');
      p.push('<ellipse cx="80" cy="48" rx="12" ry="10" fill="#FFF" stroke="#000" stroke-width="3"/>');
      p.push('<circle cx="80" cy="36" r="4" fill="#000"/>');
    } else if (flowerId === "cornflower") {
      // 矢车菊：锯齿放射花头
      for (a = 0; a < 8; a++) {
        p.push('<polygon points="80,36 74,14 80,18 86,14" transform="rotate(' + (a * 45) + ' 80 36)" fill="#FFF" stroke="#000" stroke-width="2.2"/>');
      }
      p.push('<circle cx="80" cy="36" r="8" fill="#000"/>');
    } else if (flowerId === "chrysanthemum") {
      // 菊花：16 条细长多层花瓣
      for (a = 0; a < 16; a++) {
        p.push('<ellipse cx="80" cy="18" rx="3.2" ry="12" transform="rotate(' + (a * 22.5) + ' 80 36)" fill="#FFF" stroke="#000" stroke-width="1.8"/>');
      }
      p.push('<circle cx="80" cy="36" r="7" fill="#000"/>');
    } else if (flowerId === "peachblossom") {
      // 桃花：5 枚尖桃瓣+双点蕊
      for (a = 0; a < 5; a++) {
        p.push('<path d="M80,36 C71,26 73,14 80,11 C87,14 89,26 80,36 Z" transform="rotate(' + (a * 72) + ' 80 36)" fill="#FFF" stroke="#000" stroke-width="2.8"/>');
      }
      p.push('<circle cx="80" cy="36" r="6" fill="#EAEAEA" stroke="#000" stroke-width="2.5"/>');
    } else if (flowerId === "pearblossom") {
      // 梨花：5 枚圆润白瓣+放射黑须
      for (a = 0; a < 5; a++) {
        rad = (a * 72 - 90) * Math.PI / 180;
        p.push('<circle cx="' + Math.round(80 + Math.cos(rad) * 15) + '" cy="' + Math.round(36 + Math.sin(rad) * 15) + '" r="9" fill="#FFF" stroke="#000" stroke-width="2.8"/>');
      }
      for (a = 0; a < 6; a++) {
        rad = (a * 60) * Math.PI / 180;
        p.push('<circle cx="' + Math.round(80 + Math.cos(rad) * 6) + '" cy="' + Math.round(36 + Math.sin(rad) * 6) + '" r="1.8" fill="#000"/>');
      }
    } else if (flowerId === "portulaca") {
      // 太阳花：重瓣波浪圆盘
      p.push('<circle cx="80" cy="36" r="22" fill="#FFF" stroke="#000" stroke-width="3.2"/>');
      p.push('<circle cx="80" cy="36" r="14" fill="#EAEAEA" stroke="#000" stroke-width="2.6" stroke-dasharray="5,3"/>');
      p.push('<circle cx="80" cy="36" r="7" fill="#000"/>');
    } else if (flowerId === "starflower") {
      // 传说星辰皇冠花：八芒星辉 + 冠顶珍珠
      p.push('<polygon points="80,8 86,28 106,36 86,44 80,64 74,44 54,36 74,28" fill="#FFF" stroke="#000" stroke-width="3.2"/>');
      p.push('<polygon points="62,18 80,26 98,18 90,36 98,54 80,46 62,54 70,36" fill="#EAEAEA" stroke="#000" stroke-width="2.5"/>');
      p.push('<circle cx="80" cy="36" r="7" fill="#000"/>');
      p.push('<circle cx="80" cy="8" r="3.5" fill="#000"/>');
    } else {
      // rose 玫瑰
      p.push('<circle cx="80" cy="38" r="22" fill="#FFF" stroke="#000" stroke-width="3.5"/>');
      p.push('<path d="M70,36 Q80,24 90,36 Q88,48 74,46 Q68,38 78,34" fill="none" stroke="#000" stroke-width="3"/>');
    }
    return p.join('');
  }

  // 魔法花园植物 SVG（兼容 4/6/8 需水量，映射到 4 阶段视觉形态）
  function renderFlowerSVG(flowerId, water, needWater) {
    var maxW = needWater || 3;
    var visStage = 0;
    if (water >= maxW) visStage = 3;
    else if (water <= 0) visStage = 0;
    else if (water / maxW < 0.5) visStage = 1;
    else visStage = 2;

    var parts = ['<svg viewBox="0 0 160 150" xmlns="http://www.w3.org/2000/svg">'];
    parts.push(getFlowerPotAndStem(visStage));
    if (visStage >= 3) {
      parts.push(getFlowerBloomPaths(flowerId));
    }
    parts.push('</svg>');
    return parts.join('');
  }

  // 60 格高精度刻度圆盘钟表 SVG（支持整点、5分、1分精读与时针真实联动）
  function renderClockSVG(hour, minute) {
    var parts = ['<svg viewBox="0 0 220 220" style="width:256px;height:256px;" xmlns="http://www.w3.org/2000/svg">'];
    parts.push('<circle cx="110" cy="110" r="98" fill="#FFF" stroke="#000" stroke-width="5.5"/>');

    // 60 条精确分钟刻度线（每 5 分钟加粗加长）
    for (var m = 0; m < 60; m++) {
      var mAng = (m * 6 - 90) * Math.PI / 180;
      var isFive = (m % 5 === 0);
      var rOut = 92;
      var rIn = isFive ? 80 : 85;
      var x1 = (110 + Math.cos(mAng) * rIn).toFixed(1);
      var y1 = (110 + Math.sin(mAng) * rIn).toFixed(1);
      var x2 = (110 + Math.cos(mAng) * rOut).toFixed(1);
      var y2 = (110 + Math.sin(mAng) * rOut).toFixed(1);
      parts.push('<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#000" stroke-width="' + (isFive ? '3.5' : '1.5') + '"/>');
    }

    // 1..12 大字小时数字
    for (var n = 1; n <= 12; n++) {
      var ang = (n * 30 - 90) * Math.PI / 180;
      var tx = Math.round(110 + Math.cos(ang) * 65);
      var ty = Math.round(117 + Math.sin(ang) * 65);
      parts.push('<text x="' + tx + '" y="' + ty + '" text-anchor="middle" font-size="20" font-weight="bold" fill="#000">' + n + '</text>');
    }

    // 分针（细长，直指 60 格精确刻度）
    var minAng = (minute * 6 - 90) * Math.PI / 180;
    var mx = (110 + Math.cos(minAng) * 76).toFixed(1);
    var my = (110 + Math.sin(minAng) * 76).toFixed(1);
    parts.push('<line x1="110" y1="110" x2="' + mx + '" y2="' + my + '" stroke="#000" stroke-width="4" stroke-linecap="round"/>');

    // 时针（短粗，随分钟严格连续偏转）
    var hrVal = (hour % 12) + (minute / 60);
    var hrAng = (hrVal * 30 - 90) * Math.PI / 180;
    var hx = (110 + Math.cos(hrAng) * 44).toFixed(1);
    var hy = (110 + Math.sin(hrAng) * 44).toFixed(1);
    parts.push('<line x1="110" y1="110" x2="' + hx + '" y2="' + hy + '" stroke="#000" stroke-width="8" stroke-linecap="round"/>');

    parts.push('<circle cx="110" cy="110" r="6.5" fill="#000"/>');
    parts.push('<circle cx="110" cy="110" r="2.2" fill="#FFF"/>');
    parts.push('</svg>');
    return parts.join('');
  }

  // 串珠手链珠子图形 SVG（用于穿珠子找规律）
  function renderBeadItemSVG(shape) {
    if (shape === "star") {
      return '<svg viewBox="0 0 60 60" width="48" height="48"><polygon points="30,6 37,22 54,23 41,34 45,51 30,42 15,51 19,34 6,23 23,22" fill="#FFF" stroke="#000" stroke-width="3.5"/></svg>';
    }
    if (shape === "heart") {
      return '<svg viewBox="0 0 60 60" width="48" height="48"><path d="M30,50 C30,50 8,35 8,21 C8,12 16,8 22,11 C27,13 29,17 30,19 C31,17 33,13 38,11 C44,8 52,12 52,21 C52,35 30,50 30,50 Z" fill="#000"/></svg>';
    }
    if (shape === "diamond") {
      return '<svg viewBox="0 0 60 60" width="48" height="48"><polygon points="30,8 52,30 30,52 8,30" fill="#FFF" stroke="#000" stroke-width="3.8"/></svg>';
    }
    if (shape === "circle") {
      return '<svg viewBox="0 0 60 60" width="48" height="48"><circle cx="30" cy="30" r="19" fill="#000"/></svg>';
    }
    if (shape === "moon") {
      return '<svg viewBox="0 0 60 60" width="48" height="48"><path d="M38,10 C22,12 12,24 14,38 C16,49 28,54 41,49 C30,47 25,38 26,28 C28,19 32,13 38,10 Z" fill="#FFF" stroke="#000" stroke-width="3.5"/></svg>';
    }
    if (shape === "flower") {
      return '<svg viewBox="0 0 60 60" width="48" height="48"><circle cx="30" cy="14" r="8" fill="#FFF" stroke="#000" stroke-width="2.5"/><circle cx="45" cy="26" r="8" fill="#FFF" stroke="#000" stroke-width="2.5"/><circle cx="39" cy="43" r="8" fill="#FFF" stroke="#000" stroke-width="2.5"/><circle cx="21" cy="43" r="8" fill="#FFF" stroke="#000" stroke-width="2.5"/><circle cx="15" cy="26" r="8" fill="#FFF" stroke="#000" stroke-width="2.5"/><circle cx="30" cy="30" r="7" fill="#000"/></svg>';
    }
    return String(shape);
  }

  // 甜品图标 SVG（甜品食谱用）
  function renderDessertSVG(id) {
    if (id === "strawberry_cake" || id === "cupcake") return renderIllustration("cake");
    if (id === "milkshake") return renderIllustration("milk");
    if (id === "macaron" || id === "donut" || id === "cookie") {
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="30" fill="#FFF" stroke="#000" stroke-width="3.8"/><circle cx="50" cy="50" r="10" fill="#EAEAEA" stroke="#000" stroke-width="3"/></svg>';
    }
    if (id === "icecream") {
      return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="34" r="18" fill="#FFF" stroke="#000" stroke-width="3.5"/><polygon points="34,46 66,46 50,86" fill="#EAEAEA" stroke="#000" stroke-width="3.5"/></svg>';
    }
    return renderIllustration("cup");
  }

  function renderMathDotsSVG(dots) {
    if (!dots) return "";
    var parts = [];
    var total = dots.op === "+" ? (dots.a + dots.b) : dots.a;
    var perRow = 5;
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
      for (i = 0; i < total; i++) {
        row = Math.floor(i / perRow);
        col = i % perRow;
        drawMiniFish(46 + col * 82, 30 + row * 54, i < dots.a, false);
      }
    } else {
      for (i = 0; i < dots.a; i++) {
        row = Math.floor(i / perRow);
        col = i % perRow;
        var eaten = i >= (dots.a - dots.b);
        drawMiniFish(46 + col * 82, 30 + row * 54, !eaten, eaten);
      }
    }

    parts.push('</svg>');
    return parts.join('');
  }

  // 41 张黑白矢量简笔画题图库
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
    plane: '<path d="M14,54 L44,44 L50,18 L60,18 L58,44 L86,44 L86,56 L58,56 L60,80 L50,80 L44,56 L14,54 Z" fill="#FFF" stroke="#000" stroke-width="3.5" stroke-linejoin="round"/>',
    goose: '<ellipse cx="54" cy="64" rx="24" ry="15" fill="#FFF" stroke="#000" stroke-width="3.5"/><path d="M36,60 Q28,38 36,24" fill="none" stroke="#000" stroke-width="7" stroke-linecap="round"/><path d="M36,60 Q28,38 36,24" fill="none" stroke="#FFF" stroke-width="2.5" stroke-linecap="round"/><circle cx="38" cy="24" r="9" fill="#FFF" stroke="#000" stroke-width="3"/><polygon points="29,24 19,27 29,30" fill="#000"/><path d="M18,82 Q50,76 84,82" fill="none" stroke="#000" stroke-width="2.5"/>',
    frog: '<ellipse cx="50" cy="62" rx="28" ry="20" fill="#FFF" stroke="#000" stroke-width="3.5"/><circle cx="34" cy="38" r="10" fill="#FFF" stroke="#000" stroke-width="3.2"/><circle cx="66" cy="38" r="10" fill="#FFF" stroke="#000" stroke-width="3.2"/><circle cx="34" cy="38" r="4" fill="#000"/><circle cx="66" cy="38" r="4" fill="#000"/><path d="M34,64 Q50,74 66,64" fill="none" stroke="#000" stroke-width="3"/>',
    tooth: '<path d="M28,28 C28,16 44,16 50,24 C56,16 72,16 72,28 C74,48 68,82 58,82 C52,82 52,64 50,64 C48,64 48,82 42,82 C32,82 26,48 28,28 Z" fill="#FFF" stroke="#000" stroke-width="3.5"/>',
    traffic: '<rect x="34" y="12" width="32" height="74" rx="10" fill="#FFF" stroke="#000" stroke-width="3.5"/><circle cx="50" cy="28" r="8" fill="#000"/><circle cx="50" cy="49" r="8" fill="#EAEAEA" stroke="#000" stroke-width="2.5"/><circle cx="50" cy="70" r="8" fill="#FFF" stroke="#000" stroke-width="2.5"/>'
  };

  function renderIllustration(key) {
    if (!key || !ILLUSTRATIONS[key]) return "";
    return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' + ILLUSTRATIONS[key] + '</svg>';
  }

  return {
    STAGES: STAGES,
    getStageByExp: getStageByExp,
    getNextStage: getNextStage,
    renderCatSVG: renderCatSVG,
    renderFriendSVG: renderFriendSVG,
    renderFlowerSVG: renderFlowerSVG,
    renderClockSVG: renderClockSVG,
    renderBeadItemSVG: renderBeadItemSVG,
    renderDessertSVG: renderDessertSVG,
    renderMathDotsSVG: renderMathDotsSVG,
    renderIllustration: renderIllustration
  };
})();
