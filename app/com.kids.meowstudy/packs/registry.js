/* =========================================================
 * MeowStudy v3.0 - 开放式可插拔题库包注册中心 (Question Pack Registry)
 * 严格 ES5：零网络依赖，支持任意社区/家长题库包自由注册、开关与更换
 * ========================================================= */

window.MeowPackRegistry = (function () {
  var packs = [];
  var packMap = {};

  // 注册一个题库包
  // pack: { id, version, type('pinyin'|'word'|'mandarin_en'|'custom_qa'), title:{zh,en}, desc:{zh,en}, defaultEnabled, items:[] }
  function register(pack) {
    if (!pack || !pack.id || !pack.items) {
      return;
    }
    if (packMap[pack.id]) {
      // 同 ID 覆盖更新，方便家长用自定义包直接替换内置包
      for (var i = 0; i < packs.length; i++) {
        if (packs[i].id === pack.id) {
          packs[i] = pack;
          break;
        }
      }
    } else {
      packs.push(pack);
    }
    packMap[pack.id] = pack;
  }

  function listAll() {
    return packs.slice(0);
  }

  function getById(id) {
    return packMap[id] || null;
  }

  function isEnabled(pack, enabledMap) {
    if (enabledMap && enabledMap.hasOwnProperty(pack.id)) {
      return !!enabledMap[pack.id];
    }
    return pack.defaultEnabled !== false;
  }

  // 按类型聚合所有已启用题库包中的词条
  function getItemsByType(type, enabledMap) {
    var out = [];
    for (var i = 0; i < packs.length; i++) {
      var p = packs[i];
      if (p.type === type && isEnabled(p, enabledMap)) {
        for (var j = 0; j < p.items.length; j++) {
          out.push(p.items[j]);
        }
      }
    }
    return out;
  }

  function countEnabledTotal(enabledMap) {
    var total = 0;
    for (var i = 0; i < packs.length; i++) {
      if (isEnabled(packs[i], enabledMap)) {
        total += packs[i].items.length;
      }
    }
    return total;
  }

  return {
    register: register,
    listAll: listAll,
    getById: getById,
    isEnabled: isEnabled,
    getItemsByType: getItemsByType,
    countEnabledTotal: countEnabledTotal
  };
})();
