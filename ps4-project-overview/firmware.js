/*
 * firmware.js -- single source of truth for the firmware versions this build
 * can inject.
 *
 * The list is used by index.html (landing / routing), jb.html (core injection
 * page), legacy/index.html and 14/index.html (their firmware chip rows).
 * Keep it in sync with:
 *   ps4_offsets.js  -> the "core" engine (663 / lapse / poops)
 *   14/slopkit      -> the afterglow engine (14.00 - 14.04)
 *   legacy/         -> PSFree / slopkit multi-host (4.74 - 11.02)
 *
 * Detection uses the PS4 user agent. The UA prints the firmware number
 * verbatim (5.05, 6.72, 11.50, 13.52, 14.00), so the digits are read as
 * decimal and the list key is major * 100 + minor.
 */
(function () {
  var LIST = [
    /* ---- legacy multi-host: 4.74 -------------------------------------- */
    { fw: "4.74", key: 474, engine: "legacy", group: "legacy", status: "experimental", engineName: "4.74 Legacy" },

    /* ---- legacy multi-host: 5.05 -------------------------------------- */
    { fw: "5.05", key: 505, engine: "legacy", group: "legacy", status: "legacy", engineName: "505 WebKit" },
    { fw: "5.07", key: 507, engine: "legacy", group: "legacy", status: "legacy", engineName: "505 WebKit" },

    /* ---- legacy multi-host: 6.72 -------------------------------------- */
    { fw: "6.71", key: 671, engine: "legacy672", group: "legacy", status: "legacy", engineName: "672 GoldHEN" },
    { fw: "6.72", key: 672, engine: "legacy672", group: "legacy", status: "legacy", engineName: "672 GoldHEN" },

    /* ---- legacy multi-host: PSFree 7.xx - 8.xx ------------------------ */
    { fw: "7.00", key: 700, engine: "legacy", group: "legacy", status: "legacy", engineName: "PSFree" },
    { fw: "7.01", key: 701, engine: "legacy", group: "legacy", status: "legacy", engineName: "PSFree" },
    { fw: "7.02", key: 702, engine: "legacy", group: "legacy", status: "legacy", engineName: "PSFree" },
    { fw: "7.50", key: 750, engine: "legacy", group: "legacy", status: "legacy", engineName: "PSFree" },
    { fw: "7.51", key: 751, engine: "legacy", group: "legacy", status: "legacy", engineName: "PSFree" },
    { fw: "7.55", key: 755, engine: "legacy", group: "legacy", status: "legacy", engineName: "PSFree" },
    { fw: "8.00", key: 800, engine: "legacy", group: "legacy", status: "legacy", engineName: "PSFree" },
    { fw: "8.01", key: 801, engine: "legacy", group: "legacy", status: "legacy", engineName: "PSFree" },
    { fw: "8.03", key: 803, engine: "legacy", group: "legacy", status: "legacy", engineName: "PSFree" },
    { fw: "8.50", key: 850, engine: "legacy", group: "legacy", status: "legacy", engineName: "PSFree" },
    { fw: "8.52", key: 852, engine: "legacy", group: "legacy", status: "legacy", engineName: "PSFree" },

    /* ---- legacy multi-host: PSFree 9.xx ------------------------------- */
    { fw: "9.00", key: 900, engine: "legacy", group: "legacy", status: "legacy", engineName: "PSFree" },
    { fw: "9.03", key: 903, engine: "legacy", group: "legacy", status: "legacy", engineName: "PSFree" },
    { fw: "9.04", key: 904, engine: "legacy", group: "legacy", status: "legacy", engineName: "PSFree" },
    { fw: "9.50", key: 950, engine: "legacy", group: "legacy", status: "legacy", engineName: "PSFree" },
    { fw: "9.51", key: 951, engine: "legacy", group: "legacy", status: "legacy", engineName: "PSFree" },
    { fw: "9.60", key: 960, engine: "legacy", group: "legacy", status: "legacy", engineName: "PSFree" },

    /* ---- legacy multi-host: CSS / lapse 10.xx - 11.02 ----------------- */
    { fw: "10.00", key: 1000, engine: "legacy", group: "legacy", status: "legacy", engineName: "CSS / lapse" },
    { fw: "10.01", key: 1001, engine: "legacy", group: "legacy", status: "legacy", engineName: "CSS / lapse" },
    { fw: "10.50", key: 1050, engine: "legacy", group: "legacy", status: "legacy", engineName: "CSS / lapse" },
    { fw: "10.70", key: 1070, engine: "legacy", group: "legacy", status: "legacy", engineName: "CSS / lapse" },
    { fw: "10.71", key: 1071, engine: "legacy", group: "legacy", status: "legacy", engineName: "CSS / lapse" },
    { fw: "11.00", key: 1100, engine: "legacy", group: "legacy", status: "legacy", engineName: "CSS / lapse" },
    { fw: "11.02", key: 1102, engine: "legacy", group: "legacy", status: "legacy", engineName: "CSS / lapse" },

    /* ---- core engine: 663 / lapse / poops ----------------------------- */
    { fw: "11.50", key: 1150, engine: "core", group: "core", status: "proven", engineName: "663 / lapse" },
    { fw: "11.52", key: 1152, engine: "core", group: "core", status: "alias", engineName: "663 / lapse" },
    { fw: "12.00", key: 1200, engine: "core", group: "core", status: "alias", engineName: "lapse" },
    { fw: "12.02", key: 1202, engine: "core", group: "core", status: "alias", engineName: "lapse" },
    { fw: "12.50", key: 1250, engine: "core", group: "core", status: "alias", engineName: "poops" },
    { fw: "12.52", key: 1252, engine: "core", group: "core", status: "alias", engineName: "poops" },
    { fw: "13.00", key: 1300, engine: "core", group: "core", status: "proven", engineName: "663" },
    { fw: "13.02", key: 1302, engine: "core", group: "core", status: "proven", engineName: "663" },
    { fw: "13.04", key: 1304, engine: "core", group: "core", status: "proven", engineName: "663" },
    { fw: "13.50", key: 1350, engine: "core", group: "core", status: "measured", engineName: "663" },
    { fw: "13.52", key: 1352, engine: "core", group: "core", status: "live", engineName: "663" },

    /* ---- afterglow engine: 14.00 - 14.04 ------------------------------ */
    { fw: "14.00", key: 1400, engine: "afterglow", group: "afterglow", status: "experimental", engineName: "afterglow" },
    { fw: "14.02", key: 1402, engine: "afterglow", group: "afterglow", status: "experimental", engineName: "afterglow" },
    { fw: "14.04", key: 1404, engine: "afterglow", group: "afterglow", status: "experimental", engineName: "afterglow" }
  ];

  var BY_KEY = {};
  for (var i = 0; i < LIST.length; i++) BY_KEY[LIST[i].key] = LIST[i];

  function detect(ua) {
    var m = /PlayStation\s+4[\/ ](\d+)\.(\d+)/.exec(ua || "");
    if (!m) return { key: null, num: null, info: null };
    var major = parseInt(m[1], 10);
    var minor = parseInt(m[2], 10);
    var digits = m[2].length < 2 ? "0" + m[2] : m[2];
    var key = m[1] + "." + digits;
    var num = major * 100 + minor;
    return { key: key, num: num, info: BY_KEY[num] || null };
  }

  function target(info) {
    if (!info) return null;
    if (info.engine === "afterglow") return "14/";
    if (info.engine === "legacy672") return "legacy/";
    if (info.engine === "legacy") return "legacy/";
    return "jb.html";
  }

  window.PS4_FW = {
    list: LIST,
    byKey: BY_KEY,
    detect: detect,
    target: target,
    groups: {
      core: "نواة هذا البناء (663 / lapse / poops)",
      afterglow: "afterglow — 14.00 – 14.04",
      legacy: "المحركات القديمة (PSFree / CSS)"
    }
  };
})();
