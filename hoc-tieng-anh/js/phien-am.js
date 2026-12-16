/* PHIÊN ÂM — tra từ điển, suy ra dạng biến đổi, đổi IPA sang cách đọc kiểu Việt.
   Không cần mạng. Từ không có trong từ điển được "đoán" theo chính tả (đánh dấu ~). */
(function () {
  "use strict";

  // ---------- 1. Nạp từ điển ----------
  var DICT = Object.create(null);
  (window.TU_DIEN_THO || "").split("\n").forEach(function (line) {
    line = line.trim();
    if (!line) return;
    var p = line.split("|");
    if (p.length < 2) return;
    DICT[p[0].toLowerCase()] = { ipa: p[1], vi: p[2] || "" };
  });

  // Từ chức năng: đọc nhẹ, không nhấn
  var WEAK = ("a an the to of and or but for from at in on is are am was were be been can could would should will shall do does have has had " +
    "i you he she it we they me him her us them my your his its our their as than that there some so if with by").split(" ");
  var WEAKSET = Object.create(null);
  WEAK.forEach(function (w) { WEAKSET[w] = true; });

  var SIBILANT = /(s|z|ʃ|ʒ|tʃ|dʒ)$/;
  var VOICELESS = /(p|t|k|f|θ)$/;

  function cleanWord(w) {
    return String(w || "").toLowerCase().replace(/[’‘`]/g, "'").replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, "");
  }

  // ---------- 2. Tra từ, kể cả dạng -s, -ed, -ing, -ly, 's ----------
  function lookup(word) {
    var w = cleanWord(word);
    if (!w) return null;
    if (DICT[w]) return { ipa: DICT[w].ipa, vi: DICT[w].vi, base: w, guess: false };
    var r;
    // sở hữu 's
    if (/'s$/.test(w) && (r = lookup(w.slice(0, -2)))) return addEnd(r, "s", w);
    // -ies -> -y
    if (/ies$/.test(w) && (r = DICT[w.slice(0, -3) + "y"])) return mk(r.ipa.replace(/i$/, "") + "iz", r.vi, w);
    // -es
    if (/es$/.test(w) && (r = DICT[w.slice(0, -2)]) && SIBILANT.test(r.ipa)) return mk(r.ipa + "ɪz", r.vi, w);
    // -s
    if (/s$/.test(w) && (r = DICT[w.slice(0, -1)])) return addEnd({ ipa: r.ipa, vi: r.vi }, "s", w);
    // -ied -> -y
    if (/ied$/.test(w) && (r = DICT[w.slice(0, -3) + "y"])) return mk(r.ipa + "d", r.vi, w);
    // -ed
    if (/ed$/.test(w)) {
      r = DICT[w.slice(0, -2)] || DICT[w.slice(0, -1)] || dbl(w.slice(0, -2));
      if (r) return addEnd(r, "ed", w);
    }
    // -ing
    if (/ing$/.test(w)) {
      var b = w.slice(0, -3);
      r = DICT[b] || DICT[b + "e"] || dbl(b);
      if (r) return mk(r.ipa.replace(/ə$/, "ər") + "ɪŋ", r.vi, w);
    }
    // -ly
    if (/ly$/.test(w)) {
      r = DICT[w.slice(0, -2)] || DICT[w.slice(0, -3) + "y"];
      if (r) return mk(r.ipa.replace(/i$/, "ə") + "li", r.vi, w);
    }
    // -er / -est (so sánh)
    if (/er$/.test(w) && (r = DICT[w.slice(0, -2)] || DICT[w.slice(0, -1)] || dbl(w.slice(0, -2)))) return mk(r.ipa + "ə", r.vi, w);
    // từ ghép bằng gạch nối
    if (w.indexOf("-") > 0) {
      var parts = w.split("-").map(lookup);
      if (parts.every(Boolean)) return mk(parts.map(function (p) { return p.ipa; }).join(" "), "", w, parts.some(function (p) { return p.guess; }));
    }
    // chữ số
    if (/^\d+$/.test(w)) return mk(numIPA(w), "số " + w, w);
    return mk(guessIPA(w), "", w, true);
  }
  function dbl(b) { return /(.)\1$/.test(b) ? DICT[b.slice(0, -1)] : null; }
  function mk(ipa, vi, base, guess) { return { ipa: ipa, vi: vi || "", base: base, guess: !!guess }; }
  function addEnd(r, kind, w) {
    var ipa = r.ipa.replace(/^=/, "");
    var plain = ipa.replace(/[ˈˌ]/g, "");
    var end;
    if (kind === "s") end = SIBILANT.test(plain) ? "ɪz" : VOICELESS.test(plain) ? "s" : "z";
    else end = /(t|d)$/.test(plain) ? "ɪd" : (VOICELESS.test(plain) || /(s|ʃ|tʃ|k)$/.test(plain)) ? "t" : "d";
    if (/^=/.test(r.ipa)) return mk(r.ipa, r.vi, w);
    return mk(ipa + end, r.vi, w, r.guess);
  }
  var NUMS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];
  function numIPA(n) {
    var i = parseInt(n, 10);
    if (i <= 20 && DICT[NUMS[i]]) return DICT[NUMS[i]].ipa;
    return n.split("").map(function (d) { var e = DICT[NUMS[+d]]; return e ? e.ipa : ""; }).join(" ");
  }

  // ---------- 3. Đoán phát âm theo chính tả (khi từ không có trong từ điển) ----------
  var RULES = [
    ["tion", "ʃən"], ["sion", "ʒən"], ["ture", "tʃə"], ["igh", "aɪ"], ["ough", "ɔː"], ["augh", "ɔː"],
    ["tch", "tʃ"], ["dge", "dʒ"], ["sh", "ʃ"], ["ch", "tʃ"], ["th", "θ"], ["ph", "f"], ["wh", "w"], ["ck", "k"],
    ["qu", "kw"], ["ng", "ŋ"], ["kn", "n"], ["wr", "r"],
    ["ee", "iː"], ["ea", "iː"], ["oo", "uː"], ["ai", "eɪ"], ["ay", "eɪ"], ["oa", "əʊ"], ["ow", "aʊ"], ["ou", "aʊ"],
    ["oi", "ɔɪ"], ["oy", "ɔɪ"], ["au", "ɔː"], ["aw", "ɔː"], ["ew", "juː"], ["ie", "iː"], ["ar", "ɑː"], ["or", "ɔː"],
    ["er", "ə"], ["ir", "ɜː"], ["ur", "ɜː"], ["x", "ks"], ["a", "æ"], ["e", "e"], ["i", "ɪ"], ["o", "ɒ"], ["u", "ʌ"],
    ["y", "i"], ["c", "k"], ["j", "dʒ"], ["q", "k"]
  ];
  function guessIPA(w) {
    w = w.replace(/[^a-z]/g, "");
    if (!w) return "";
    // e câm cuối từ: make, like, home...
    var magic = /([^aeiou])([aeiou])([^aeiouwy])e$/.exec(w);
    var out = "", i = 0;
    if (magic) {
      var longV = { a: "eɪ", i: "aɪ", o: "əʊ", u: "juː", e: "iː" }[magic[2]];
      var head = w.slice(0, magic.index + 1);
      return guessIPA(head) + longV + simpleCons(magic[3]);
    }
    while (i < w.length) {
      var done = false;
      for (var k = 0; k < RULES.length; k++) {
        var g = RULES[k][0];
        if (w.substr(i, g.length) === g) {
          var ph = RULES[k][1];
          if (g === "c" && /[eiy]/.test(w[i + 1] || "")) ph = "s";
          if (g === "y" && i === 0) ph = "j";
          if (g === "e" && i === w.length - 1 && w.length > 2) ph = "";
          out += ph; i += g.length; done = true; break;
        }
      }
      if (!done) { out += w[i]; i++; }
    }
    if (/ed$/.test(w) && w.length > 4) out = out.replace(/ed$/, "d");
    if (/ɪŋ$/.test(out) === false && /ing$/.test(w)) out = out.replace(/ɪŋɡ?$/, "ɪŋ");
    // nhấn âm đầu nếu từ dài
    return (out.match(/(iː|ɪ|e|æ|ɑː|ɒ|ɔː|ʊ|uː|ʌ|ɜː|ə|eɪ|aɪ|ɔɪ|aʊ|əʊ|i)/g) || []).length > 1 ? "ˈ" + out : out;
  }
  function simpleCons(c) { return { c: "s", g: "dʒ", s: "z", v: "v", k: "k" }[c] || c; }

  // ---------- 4. Đổi IPA sang cách đọc kiểu Việt ----------
  var V_LIST = ["aɪə", "aʊə", "eɪ", "aɪ", "ɔɪ", "aʊ", "əʊ", "oʊ", "ɪə", "eə", "ʊə", "iː", "ɑː", "ɔː", "uː", "ɜː", "ɪ", "e", "æ", "ɒ", "ʊ", "ʌ", "ə", "ɚ", "i", "u", "a", "o"];
  var V_MAP = { "aɪə": "ai-ơ", "aʊə": "ao-ơ", "eɪ": "ây", "aɪ": "ai", "ɔɪ": "oi", "aʊ": "ao", "əʊ": "âu", "oʊ": "âu", "ɪə": "ia", "eə": "e", "ʊə": "ua",
    "iː": "i", "ɑː": "a", "ɔː": "o", "uː": "u", "ɜː": "ơ", "ɪ": "i", "e": "e", "æ": "e", "ɒ": "o", "ʊ": "u", "ʌ": "â", "ə": "ơ", "ɚ": "ơ", "i": "i", "u": "u", "a": "a", "o": "o" };
  var C_LIST = ["tʃ", "dʒ", "p", "b", "t", "d", "k", "ɡ", "g", "f", "v", "θ", "ð", "s", "z", "ʃ", "ʒ", "h", "m", "n", "ŋ", "l", "r", "w", "j"];
  var ONSET = { "tʃ": "ch", "dʒ": "gi", p: "p", b: "b", t: "t", d: "đ", k: "c", "ɡ": "g", g: "g", f: "ph", v: "v", "θ": "th", "ð": "đ", s: "x", z: "d", "ʃ": "s", "ʒ": "gi", h: "h", m: "m", n: "n", "ŋ": "ng", l: "l", r: "r", w: "qu", j: "d" };
  var CODA_OK = { p: "p", b: "p", t: "t", d: "t", k: "c", "ɡ": "c", g: "c", m: "m", n: "n", "ŋ": "ng" };
  var CODA_HINT = { s: "s", z: "z", f: "f", v: "v", "θ": "th", "ð": "th", "ʃ": "sh", "ʒ": "s", "tʃ": "ch", "dʒ": "j", l: "l", r: "", k: "k", "ɡ": "g", g: "g", p: "p", b: "b", t: "t", d: "d", m: "m", n: "n", "ŋ": "ng" };
  var SAC = { a: "á", "ă": "ắ", "â": "ấ", e: "é", "ê": "ế", i: "í", o: "ó", "ô": "ố", "ơ": "ớ", u: "ú", "ư": "ứ", y: "ý" };
  var HUYEN = { "ơ": "ờ" };

  function tokenizeIPA(ipa) {
    var toks = [], i = 0, stress = 0;
    ipa = ipa.replace(/ː/g, "ː").replace(/[.]/g, "");
    while (i < ipa.length) {
      var ch = ipa[i];
      if (ch === "ˈ") { stress = 2; i++; continue; }
      if (ch === "ˌ") { stress = 1; i++; continue; }
      if (ch === " ") { toks.push({ t: "sp" }); i++; continue; }
      var m = null, k;
      for (k = 0; k < V_LIST.length; k++) if (ipa.substr(i, V_LIST[k].length) === V_LIST[k]) { m = { t: "v", s: V_LIST[k] }; break; }
      if (!m) for (k = 0; k < C_LIST.length; k++) if (ipa.substr(i, C_LIST[k].length) === C_LIST[k]) { m = { t: "c", s: C_LIST[k] }; break; }
      if (!m) { i++; continue; }
      if (stress) { m.stressMark = stress; stress = 0; }
      toks.push(m); i += m.s.length;
    }
    return toks;
  }

  // Chia âm tiết: mỗi nguyên âm là một âm tiết; phụ âm giữa: 1 -> đầu âm sau, >=2 -> phụ âm cuối + đầu âm sau
  function syllables(toks) {
    var words = [[]];
    toks.forEach(function (t) { if (t.t === "sp") words.push([]); else words[words.length - 1].push(t); });
    var out = [];
    words.forEach(function (ws) {
      if (!ws.length) return;
      var vIdx = [];
      ws.forEach(function (t, i) { if (t.t === "v") vIdx.push(i); });
      if (!vIdx.length) { out.push({ on: ws.map(function (t) { return t.s; }), v: null, co: [], st: 0 }); return; }
      var syl = vIdx.map(function () { return { on: [], v: null, co: [], st: 0 }; });
      vIdx.forEach(function (vi, n) {
        syl[n].v = ws[vi].s;
        if (ws[vi].stressMark) syl[n].st = ws[vi].stressMark;
        var start = n === 0 ? 0 : vIdx[n - 1] + 1;
        var cons = ws.slice(start, vi);
        cons.forEach(function (c) { if (c.stressMark) syl[n].st = c.stressMark; });
        if (n === 0) syl[0].on = cons.map(function (c) { return c.s; });
        else {
          var markAt = -1;
          cons.forEach(function (c, ci) { if (c.stressMark) markAt = ci; });
          var split = markAt >= 0 ? markAt : (cons.length <= 1 ? 0 : (cons.length === 2 && /^(s)$/.test(cons[0].s) ? 0 : 1));
          if (cons.length >= 2 && markAt < 0 && /^(r|l|w|j)$/.test(cons[cons.length - 1].s) && /^(p|b|t|d|k|ɡ|g|f|θ)$/.test(cons[cons.length - 2].s)) split = cons.length - 2;
          syl[n - 1].co = syl[n - 1].co.concat(cons.slice(0, split).map(function (c) { return c.s; }));
          syl[n].on = cons.slice(split).map(function (c) { return c.s; });
        }
      });
      syl[syl.length - 1].co = syl[syl.length - 1].co.concat(ws.slice(vIdx[vIdx.length - 1] + 1).map(function (c) { return c.s; }));
      out = out.concat(syl);
    });
    return out;
  }

  function addTone(s, map) {
    // đặt dấu lên nguyên âm chính: ưu tiên â, ơ, ê, ô; nếu không, nguyên âm đầu tiên
    if (s.indexOf("-") > 0) { var cut = s.indexOf("-"); return addTone(s.slice(0, cut), map) + s.slice(cut); }
    var order = ["â", "ơ", "ê", "ô", "ư", "ă"];
    for (var i = 0; i < order.length; i++) {
      var p = s.indexOf(order[i]);
      if (p >= 0 && map[order[i]]) return s.slice(0, p) + map[order[i]] + s.slice(p + 1);
    }
    var re = /[aeiouy]/g, m;
    while ((m = re.exec(s))) {
      var prev = s.charAt(m.index - 1), next = s.charAt(m.index + 1);
      if (m[0] === "u" && prev === "q") continue;
      if (m[0] === "i" && prev === "g" && /[aeiouâơêôư]/.test(next)) continue;
      break;
    }
    if (!m) return s;
    // "ia", "ua", "oi", "ai", "ao", "âu": dấu ở nguyên âm đầu
    return map[m[0]] ? s.slice(0, m.index) + map[m[0]] + s.slice(m.index + 1) : s;
  }

  function sylToViet(sy, stressed) {
    var onset = sy.on.map(function (c, i) {
      var o = ONSET[c] || c;
      if (c === "k" && sy.v && /^(iː|ɪ|e|æ|eɪ|ɪə|eə|i)$/.test(sy.v) && i === sy.on.length - 1) o = "k";
      if ((c === "ɡ" || c === "g") && sy.v && /^(iː|ɪ|e|æ|eɪ|ɪə|i)$/.test(sy.v) && i === sy.on.length - 1) o = "gh";
      if (c === "w" && (sy.on.length > 1 || i > 0)) o = "w";
      if (c === "w" && sy.on.length === 1) o = /^(ɒ|ɔː|uː|ʊ|əʊ)$/.test(sy.v || "") ? "w" : "qu";
      if (c === "j" && sy.v && /^(uː|ʊ|ʊə|u)$/.test(sy.v) && i > 0) o = "i";
      return o;
    }).join("").replace(/cw$/, "qu").replace(/^cqu$/, "qu").replace(/cqu$/, "qu");
    if (!sy.v) return onset ? onset + "ơ" : "";
    var v = V_MAP[sy.v] || "ơ";
    if (onset === "qu" && v === "u") onset = "w";
    if (/i$/.test(onset) && v.charAt(0) === "u" && onset !== "gi") { onset = onset.slice(0, -1); v = "iu"; }
    var coda = "", tail = "";
    var mono = !/^(eɪ|aɪ|ɔɪ|aʊ|əʊ|oʊ|ɪə|eə|ʊə|aɪə|aʊə)$/.test(sy.v);
    // nguyên âm đôi + phụ âm cuối: rút gọn cho dễ đọc (eɪ -> ê, əʊ -> ô)
    if (sy.co.length && /^(eɪ)$/.test(sy.v) && CODA_OK[sy.co[0]]) { v = "ê"; mono = true; }
    if (sy.co.length && /^(əʊ|oʊ)$/.test(sy.v) && CODA_OK[sy.co[0]]) { v = "ô"; mono = true; }
    sy.co.forEach(function (c, i) {
      if (i === 0 && CODA_OK[c] && mono) coda = CODA_OK[c];
      else tail += CODA_HINT[c] !== undefined ? CODA_HINT[c] : "";
    });
    if (tail) tail = "(" + tail + ")";
    // chỉnh vần cho tự nhiên: "ic" -> "ích"; "ec" -> "éc"; "ing" -> "inh"
    var rhyme = v + coda;
    rhyme = rhyme.replace(/^ic$/, "ích").replace(/^ing$/, "inh").replace(/^ec$/, "éc").replace(/^en$/, "en").replace(/^âu(c|t|p)$/, "ô$1");
    var syl = onset + rhyme;
    if (stressed === 2) syl = addTone(syl, SAC);
    else if (sy.v === "ə" && !coda) syl = addTone(syl, HUYEN);
    return syl + tail;
  }

  function ipaToViet(ipa, opts) {
    if (!ipa) return "";
    if (ipa.charAt(0) === "=") return ipa.slice(1);
    opts = opts || {};
    var syls = syllables(tokenizeIPA(ipa));
    var hasMark = syls.some(function (s) { return s.st === 2; });
    return syls.map(function (s, i) {
      var st = s.st;
      if (!hasMark && syls.length === 1 && !opts.weak) st = 2;
      return sylToViet(s, st);
    }).join(" ").replace(/\s+/g, " ").trim();
  }

  // ---------- 5. API cho cả câu ----------
  function tokens(text) {
    return String(text || "").match(/[A-Za-z0-9][A-Za-z0-9'’\-]*/g) || [];
  }
  function wordInfo(word) {
    var r = lookup(word);
    if (!r) return null;
    var w = cleanWord(word);
    var weak = !!WEAKSET[w];
    var ipa = r.ipa.charAt(0) === "=" ? "" : r.ipa;
    return { word: w, ipa: ipa, viet: ipaToViet(r.ipa, { weak: weak }), vi: r.vi, guess: r.guess, inDict: !r.guess };
  }
  function sentence(text) {
    var ws = tokens(text), ipaParts = [], vietParts = [], guessed = [];
    ws.forEach(function (w) {
      var info = wordInfo(w);
      if (!info) return;
      if (info.ipa) ipaParts.push(info.ipa.replace(/^ˈ/, ws.length > 1 ? "ˈ" : ""));
      else ipaParts.push(info.viet);
      vietParts.push(info.viet + (info.guess ? "~" : ""));
      if (info.guess) guessed.push(info.word);
    });
    var viet = vietParts.join(" ");
    viet = viet.charAt(0).toUpperCase() + viet.slice(1);
    return { ipa: "/" + ipaParts.join(" ") + "/", viet: viet, guessed: guessed };
  }
  function isHard(word) {
    var w = cleanWord(word);
    if (!w || WEAKSET[w]) return false;
    var r = lookup(w);
    var sylCount = r ? (r.ipa.match(/(aɪə|aʊə|eɪ|aɪ|ɔɪ|aʊ|əʊ|ɪə|eə|ʊə|iː|ɑː|ɔː|uː|ɜː|ɪ|e|æ|ɒ|ʊ|ʌ|ə|i|u)/g) || []).length : 0;
    return w.replace(/[^a-z]/g, "").length >= 9 || sylCount >= 3 || (r && r.guess && w.length >= 6);
  }

  window.PhienAm = { lookup: lookup, wordInfo: wordInfo, sentence: sentence, ipaToViet: ipaToViet, tokens: tokens, isHard: isHard, clean: cleanWord, hasWord: function (w) { var r = lookup(w); return !!(r && !r.guess); } };
})();
