/* ỨNG DỤNG LUYỆN TIẾNG ANH MỖI NGÀY
   Các phần trong tệp này (theo thứ tự):
   1. Tiện ích chung        2. Lưu trữ (localStorage)     3. Bài học
   4. Phát âm (đọc câu)     5. Micro (nhận giọng nói)      6. Chấm điểm
   7. Hộp thoại, thông báo  8. Tab Học & Luyện nói         9. Tab Kho bài & Nhập liệu
   10. Tab Sổ từ & Sao lưu  11. Khởi động
   Mọi dữ liệu chỉ lưu trên máy người dùng. */
{
  "use strict";

  /* ======================= 1. TIỆN ÍCH CHUNG ======================= */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const fmtDate = (s) => { if (!s) return ""; const p = String(s).slice(0, 10).split("-"); return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : s; };
  const GROUPS = ["", "Tiểu học", "THCS", "THPT", "Sinh viên", "Người đi làm"];

  const ICON = {
    book: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M8 7h7"/></svg>',
    mic: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v4"/></svg>',
    stop: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
    sound: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
    list: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/></svg>',
    note: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h11l3 3v15H5z"/><path d="M9 9h6M9 13h6M9 17h4"/></svg>',
    left: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    right: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>',
    eye: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    plus: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    save: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
    down: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/></svg>',
    up: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V9"/><path d="M7 14l5-5 5 5"/><path d="M5 4h14"/></svg>',
    trash: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
    flip: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/></svg>',
    check: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
    redo: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg>',
    edit: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
    sun: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>'
  };

  /* ======================= 2. LƯU TRỮ ======================= */
  const KEY = "luyen-tieng-anh-moi-ngay-v1";
  const DEFAULTS = () => ({
    version: 1,
    settings: { rate: "vua", voice: "", theme: "light", explain: true, group: 0, tab: "hoc", mode: "cau", soView: "list", filter: "all" },
    cur: { lesson: "g1-01", idx: 0 },
    progress: {},   // { idBài: { seen: [số thứ tự câu đã xem], done: true/false } }
    speak: {},      // { "idBài#câu": { best: điểm cao nhất, tries: số lần luyện, self: tự đánh giá } }
    words: [],      // sổ từ
    custom: []      // bài tự nhập
  });
  let S = DEFAULTS();
  let storageOK = true;

  const Store = {
    load() {
      try {
        const raw = window.localStorage.getItem(KEY);
        if (raw) S = Store.normalize(JSON.parse(raw));
      } catch (e) {
        storageOK = false;
      }
      try { window.localStorage.setItem(KEY + "-test", "1"); window.localStorage.removeItem(KEY + "-test"); }
      catch (e) { storageOK = false; }
    },
    normalize(d) {
      const base = DEFAULTS();
      if (!d || typeof d !== "object") return base;
      const out = base;
      if (d.settings && typeof d.settings === "object" && !Array.isArray(d.settings)) Object.assign(out.settings, d.settings);
      if (d.cur && typeof d.cur === "object" && !Array.isArray(d.cur)) Object.assign(out.cur, d.cur);
      const isObj = (x) => x && typeof x === "object" && !Array.isArray(x);
      if (isObj(d.progress)) Object.keys(d.progress).forEach((k) => {
        const p = d.progress[k];
        if (isObj(p) && Array.isArray(p.seen)) out.progress[k] = { seen: p.seen.filter((i) => Number.isInteger(i) && i >= 0), done: p.done === true };
      });
      if (isObj(d.speak)) Object.keys(d.speak).forEach((k) => { if (isObj(d.speak[k])) out.speak[k] = d.speak[k]; });
      if (Array.isArray(d.words)) out.words = d.words.filter((w) => w && typeof w.w === "string");
      if (Array.isArray(d.custom)) out.custom = d.custom.filter(validLesson);
      return out;
    },
    save() {
      if (!storageOK) return;
      try { window.localStorage.setItem(KEY, JSON.stringify(S)); }
      catch (e) { storageOK = false; showStorageWarning(); }
    }
  };
  function validLesson(l) {
    return l && typeof l.id === "string" && typeof l.t === "string" && Array.isArray(l.s) && l.s.length > 0 &&
      l.s.every((x) => Array.isArray(x) && typeof x[0] === "string");
  }
  function showStorageWarning() {
    const el = $("#canh-bao-luu");
    if (storageOK) { el.hidden = true; return; }
    el.hidden = false;
    el.textContent = "Trình duyệt đang chặn lưu dữ liệu (có thể do chế độ ẩn danh). Bạn vẫn học được, nhưng tiến độ sẽ mất khi tải lại trang. Hãy dùng nút \"Xuất sao lưu\" ở mục Sổ từ để giữ dữ liệu.";
  }

  /* ======================= 3. BÀI HỌC ======================= */
  const SAMPLE = (window.LESSONS || []).filter(validLesson);
  const allLessons = () => SAMPLE.concat(S.custom);
  const getLesson = (id) => allLessons().find((l) => l.id === id) || SAMPLE[0];
  const curLesson = () => getLesson(S.cur.lesson);
  const prog = (id) => (S.progress[id] = S.progress[id] || { seen: [], done: false });
  function markSeen(l, idx) {
    const p = prog(l.id);
    if (p.seen.indexOf(idx) < 0) p.seen.push(idx);
    if (!p.done && p.seen.length >= l.s.length) { p.done = true; toast("Bạn đã học hết bài \"" + l.t + "\". Giỏi lắm!"); }
  }
  const lessonsDone = () => SAMPLE.filter((l) => S.progress[l.id] && S.progress[l.id].done).length;
  const lvClass = (lv) => lv === "Dễ" ? "lv-de" : lv === "Khó" ? "lv-kho" : lv === "Trung bình" ? "lv-tb" : "";

  // nghĩa của một từ/cụm từ: ưu tiên phần từ vựng của bài, sau đó từ điển
  function meaningOf(text, lesson) {
    const t = PhienAm.clean(text);
    if (lesson && Array.isArray(lesson.v)) {
      const exact = lesson.v.find((v) => PhienAm.clean(v[0]) === t);
      if (exact) return exact[1];
    }
    const info = PhienAm.lookup(t);
    if (info && !info.guess && info.vi) return info.vi;
    if (lesson && Array.isArray(lesson.v)) {
      const near = lesson.v.find((v) => { const c = PhienAm.clean(v[0]); return c.length > 3 && (t.indexOf(c) === 0 || c.indexOf(t) === 0); });
      if (near) return near[1];
    }
    return "";
  }
  function phraseInfo(text) {
    const words = PhienAm.tokens(text);
    if (words.length <= 1) {
      const i = PhienAm.wordInfo(text);
      return i ? { ipa: i.ipa ? "/" + i.ipa + "/" : "", viet: i.viet + (i.guess ? " (ước đoán)" : "") } : { ipa: "", viet: "" };
    }
    const s = PhienAm.sentence(text);
    return { ipa: s.ipa, viet: s.viet + (s.guessed.length ? " (ước đoán)" : "") };
  }

  /* ======================= 4. PHÁT ÂM (ĐỌC CÂU BẰNG GIỌNG TRÌNH DUYỆT) ======================= */
  const RATES = { cham: 0.7, vua: 0.9, nhanh: 1.1 };
  const TTS = {
    ok: "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance === "function",
    voices: [],
    loadVoices() {
      if (!TTS.ok) return;
      try {
        TTS.voices = window.speechSynthesis.getVoices().filter((v) => /^en([-_]|$)/i.test(v.lang));
      } catch (e) { TTS.voices = []; }
      renderVoiceSelect();
    },
    pickVoice() {
      if (!TTS.voices.length) return null;
      const chosen = TTS.voices.find((v) => v.voiceURI === S.settings.voice);
      if (chosen) return chosen;
      return TTS.voices.find((v) => /en-US/i.test(v.lang) && v.localService) || TTS.voices.find((v) => /en-(US|GB)/i.test(v.lang)) || TTS.voices[0];
    },
    speak(text, rateKey) {
      if (!TTS.ok) { toast("Trình duyệt này chưa đọc được tiếng Anh. Hãy dùng Chrome hoặc Edge mới nhất."); return; }
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(String(text));
        const v = TTS.pickVoice();
        if (v) u.voice = v;
        u.lang = v ? v.lang : "en-US";
        u.rate = RATES[rateKey || S.settings.rate] || 0.9;
        u.onerror = (e) => { if (e && e.error && e.error !== "interrupted" && e.error !== "canceled") toast("Không phát được âm thanh. Hãy kiểm tra loa và âm lượng."); };
        window.speechSynthesis.speak(u);
        if (!TTS.voices.length) setTimeout(TTS.loadVoices, 300);
      } catch (e) {
        toast("Không phát được âm thanh trên trình duyệt này.");
      }
    }
  };

  /* ======================= 5. MICRO (NHẬN GIỌNG NÓI) ======================= */
  // Ưu tiên: (a) quyền "dictation" của Claude khi chạy trong Claude; (b) nhận giọng nói của Chrome/Edge khi mở bên ngoài.
  const Mic = {
    mode: "checking", // checking | claude | web | none
    reason: "",
    d: null, rec: null,
    listening: false, finalText: "", partial: "",
    init() {
      const webSR = window.SpeechRecognition || window.webkitSpeechRecognition;
      const fallback = () => { Mic.mode = webSR ? "web" : "none"; if (!webSR) Mic.reason = "unsupported"; renderMicArea(); };
      let tries = 0;
      const tryClaude = () => {
        if (window.claude && typeof window.claude.use === "function") {
          Promise.resolve(window.claude.use("dictation")).then((d) => {
            if (d) { Mic.d = d; Mic.mode = "claude"; Mic.wireClaude(); renderMicArea(); }
            else fallback();
          }).catch(fallback);
        } else if (++tries < 4) setTimeout(tryClaude, 700);
        else fallback();
      };
      tryClaude();
    },
    wireClaude() {
      const d = Mic.d;
      d.onPartial(({ text }) => { Mic.partial = text || ""; renderLive(); });
      d.onFinal(({ text }) => { Mic.finalText += text || ""; Mic.partial = ""; renderLive(); });
      d.onState(({ state, reason }) => {
        const was = Mic.listening;
        Mic.listening = state !== "idle";
        if (state === "idle") {
          if (reason === "not_granted" || reason === "unavailable") { Mic.mode = "none"; Mic.reason = reason; }
          if (was) Mic.finish();
        }
        renderMicArea();
      });
    },
    start() {
      Mic.finalText = ""; Mic.partial = "";
      clearResult();
      if (Mic.mode === "claude") {
        // gọi start() ngay trong cú bấm, không chờ gì trước đó
        Mic.d.start({ language: "en" }).catch((err) => {
          const code = err && err.code;
          if (code === "not_granted") { Mic.mode = "none"; Mic.reason = "not_granted"; }
          else if (code === "unavailable") { Mic.mode = "none"; Mic.reason = "unavailable"; }
          else if (code === "dismissed") toast("Bạn chưa cho phép dùng micro. Bấm \"Bắt đầu nói\" lần nữa để được hỏi lại.");
          else if (code === "rate_limited") toast("Micro đang bận. Hãy thử lại sau vài giây.");
          else if (code !== "stopped") toast("Micro gặp lỗi. Hãy kiểm tra micro rồi thử lại.");
          Mic.listening = false; renderMicArea();
        });
        Mic.listening = true; renderMicArea();
        return;
      }
      if (Mic.mode === "web") {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        try {
          const rec = new SR();
          Mic.rec = rec;
          rec.lang = "en-US"; rec.interimResults = true; rec.continuous = true; rec.maxAlternatives = 1;
          rec.onresult = (e) => {
            let fin = "", part = "";
            for (let i = 0; i < e.results.length; i++) {
              if (e.results[i].isFinal) fin += " " + e.results[i][0].transcript; else part += " " + e.results[i][0].transcript;
            }
            Mic.finalText = fin; Mic.partial = part; renderLive();
          };
          rec.onerror = (e) => {
            if (e.error === "not-allowed" || e.error === "service-not-allowed") { Mic.mode = "none"; Mic.reason = "not_granted"; }
            else if (e.error === "no-speech") toast("Chưa nghe thấy tiếng nói. Hãy nói to và rõ hơn.");
            else if (e.error === "audio-capture") toast("Không tìm thấy micro. Hãy cắm micro hoặc kiểm tra cài đặt âm thanh.");
            else if (e.error === "network") toast("Nhận giọng nói cần Internet. Hãy kiểm tra kết nối mạng.");
          };
          rec.onend = () => { const was = Mic.listening; Mic.listening = false; if (was) Mic.finish(); renderMicArea(); };
          rec.start();
          Mic.listening = true; renderMicArea();
        } catch (e) {
          Mic.mode = "none"; Mic.reason = "unsupported"; renderMicArea();
        }
      }
    },
    stop() {
      if (Mic.mode === "claude" && Mic.d) { Mic.d.stop().catch(() => {}); }
      else if (Mic.rec) { try { Mic.rec.stop(); } catch (e) { Mic.listening = false; Mic.finish(); } }
      renderMicArea();
    },
    finish() {
      const spoken = (Mic.finalText + " " + Mic.partial).trim();
      Mic.partial = "";
      evaluateSpeech(spoken);
    }
  };

  /* ======================= 6. CHẤM ĐIỂM ======================= */
  const NUMWORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];
  const TENS = { 30: "thirty", 40: "forty", 50: "fifty", 60: "sixty", 70: "seventy", 80: "eighty", 90: "ninety" };
  function numToWords(n) {
    n = parseInt(n, 10);
    if (isNaN(n)) return "";
    if (n <= 20) return NUMWORDS[n];
    if (n < 100) { const t = Math.floor(n / 10) * 10, u = n % 10; return (TENS[t] || NUMWORDS[2] + "ty") + (u ? " " + NUMWORDS[u] : ""); }
    if (n < 1000) { const h = Math.floor(n / 100), r = n % 100; return NUMWORDS[h] + " hundred" + (r ? " " + numToWords(r) : ""); }
    if (n >= 2000 && n <= 2009) return "two thousand" + (n % 10 ? " " + NUMWORDS[n % 10] : "");
    if (n >= 1100 && n <= 2099) { const hi = Math.floor(n / 100), lo = n % 100; return numToWords(hi) + " " + (lo === 0 ? "hundred" : lo < 10 ? "oh " + NUMWORDS[lo] : numToWords(lo)); }
    if (n < 10000 && n % 1000 === 0) return NUMWORDS[n / 1000] + " thousand";
    return String(n).split("").map((d) => NUMWORDS[+d]).join(" ");
  }
  const IS_WORDS = ["it", "that", "what", "he", "she", "there", "who", "here", "where", "how", "let"];
  function normalizeWords(text) {
    let t = String(text || "").toLowerCase().replace(/[’‘`]/g, "'");
    t = t.replace(/(\d+)(st|nd|rd|th)\b/g, "$1").replace(/(\d+)%/g, "$1 percent").replace(/\d+/g, (m) => " " + numToWords(m) + " ");
    t = t.replace(/\bcan't\b/g, "can not").replace(/\bwon't\b/g, "will not").replace(/\bcannot\b/g, "can not")
      .replace(/n't\b/g, " not").replace(/'re\b/g, " are").replace(/'ll\b/g, " will").replace(/'ve\b/g, " have").replace(/'d\b/g, " would").replace(/'m\b/g, " am")
      .replace(/\b([a-z]+)'s\b/g, (m, w) => w === "let" ? "let us" : IS_WORDS.indexOf(w) >= 0 ? w + " is" : w);
    t = t.replace(/[^a-z0-9' ]+/g, " ").replace(/'/g, "");
    return t.split(/\s+/).filter(Boolean);
  }
  function lev(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, i) => i), cur = new Array(n + 1);
    for (let i = 1; i <= m; i++) {
      cur[0] = i;
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      [prev, cur] = [cur, prev];
    }
    return prev[n];
  }
  function similar(a, b) {
    if (a === b) return 1;
    const d = lev(a, b), L = Math.max(a.length, b.length);
    const ratio = 1 - d / L;
    if (ratio >= 0.7 || (a.length >= 4 && b.length >= 4 && a.slice(0, 3) === b.slice(0, 3) && Math.abs(a.length - b.length) <= 2)) return 0.8;
    return 0;
  }
  // So khớp câu mẫu với câu nói (căn chỉnh kiểu LCS có cho điểm gần đúng)
  function scoreSpeech(target, spoken) {
    // Tách câu mẫu thành từ gốc (để tô màu) kèm danh sách từ đã chuẩn hóa
    const display = [];
    (String(target).match(/[A-Za-z0-9][A-Za-z0-9'’\-]*/g) || []).forEach((w) => {
      const norm = normalizeWords(w.replace(/-/g, " "));
      if (norm.length) display.push({ text: w, norm: norm });
    });
    const T = []; display.forEach((d, di) => d.norm.forEach((n) => T.push({ n: n, di: di })));
    const P = normalizeWords(spoken);
    const m = T.length, n = P.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
      const s = similar(T[i - 1].n, P[j - 1]);
      dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1], s ? dp[i - 1][j - 1] + s : 0);
    }
    const mark = new Array(m).fill(0);
    let i = m, j = n;
    while (i > 0 && j > 0) {
      const s = similar(T[i - 1].n, P[j - 1]);
      if (s && Math.abs(dp[i][j] - (dp[i - 1][j - 1] + s)) < 1e-9) { mark[i - 1] = s; i--; j--; }
      else if (dp[i - 1][j] >= dp[i][j - 1]) i--;
      else j--;
    }
    // gộp về từ hiển thị
    const res = display.map((d) => ({ text: d.text, sum: 0, cnt: 0 }));
    T.forEach((t, k) => { res[t.di].sum += mark[k]; res[t.di].cnt++; });
    res.forEach((r) => { const v = r.sum / r.cnt; r.state = v >= 0.99 ? "ok" : v >= 0.5 ? "near" : "miss"; });
    let total = m ? T.reduce((a, t, k) => a + mark[k], 0) / m : 0;
    // Nói thừa nhiều từ ngoài câu mẫu thì trừ bớt (chống điểm ảo). Cho phép thừa vài từ đệm (um, the...).
    const matched = mark.filter((x) => x > 0).length;
    const extra = Math.max(0, n - matched);
    const slack = Math.max(2, Math.round(m * 0.2));
    if (m && extra > slack) total = total * m / (m + extra - slack);
    // Khuyến khích: gần đúng được tính khá cao, làm tròn lên
    const pct = Math.min(100, Math.round(total * 100));
    return { pct: pct, words: res, spokenCount: n, targetCount: m, extraCount: extra };
  }
  function feedback(r) {
    const tips = [];
    const missed = r.words.filter((w) => w.state === "miss").map((w) => w.text);
    const near = r.words.filter((w) => w.state === "near").map((w) => w.text);
    if (r.spokenCount === 0) return { head: "Chưa nghe thấy bạn nói", tips: ["Hãy nói to, rõ hơn và để micro gần miệng hơn.", "Nghe câu mẫu một lần rồi thử lại nhé."] };
    let head;
    if (r.pct >= 90) head = "Tuyệt vời! Bạn đọc rất tốt.";
    else if (r.pct >= 75) head = "Tốt lắm! Chỉ còn vài chỗ nhỏ.";
    else if (r.pct >= 50) head = "Khá ổn! Luyện thêm một chút nữa là được.";
    else head = "Bạn đã cố gắng! Hãy nghe lại câu mẫu và thử chậm hơn.";
    missed.slice(0, 3).forEach((w) => tips.push("Bạn chưa đọc rõ từ ‘" + w + "’."));
    if (missed.length > 3) tips.push("Còn " + (missed.length - 3) + " từ nữa chưa khớp (tô đỏ).");
    if (near.length && tips.length < 4) tips.push("Từ ‘" + near[0] + "’ gần đúng rồi, hãy đọc rõ phần cuối từ.");
    if (r.spokenCount < r.targetCount * 0.6) tips.push("Hãy nói hết cả câu, chậm và rõ hơn.");
    else if (r.spokenCount > r.targetCount * 1.5) tips.push("Bạn nói thêm nhiều từ ngoài câu mẫu. Hãy đọc đúng câu mẫu.");
    if (r.pct < 75) tips.push("Mẹo: chọn tốc độ \"Chậm\", nghe lại rồi đọc theo từng cụm ngắn.");
    return { head: head, tips: tips };
  }

  /* ======================= 7. HỘP THOẠI & THÔNG BÁO ======================= */
  let toastTimer = null;
  function toast(msg) {
    const el = $("#thong-bao");
    el.textContent = msg; el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 3800);
  }
  let dialogResolve = null, lastFocus = null;
  function openDialog(html, onMount) {
    lastFocus = document.activeElement;
    $("#hop-thoai-noi-dung").innerHTML = html;
    $("#hop-thoai").hidden = false;
    if (onMount) onMount($("#hop-thoai-noi-dung"));
    const f = $("#hop-thoai [data-autofocus]") || $("#hop-thoai button");
    if (f) f.focus();
  }
  function closeDialog(val) {
    $("#hop-thoai").hidden = true;
    $("#hop-thoai-noi-dung").innerHTML = "";
    if (dialogResolve) { const r = dialogResolve; dialogResolve = null; r(val); }
    if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch (e) { /* bỏ qua */ }
  }
  function ask(title, text, okLabel, danger) {
    return new Promise((resolve) => {
      dialogResolve = resolve;
      openDialog(
        '<h2 id="hop-thoai-tieu-de">' + esc(title) + "</h2><p>" + esc(text) + "</p>" +
        '<div class="row"><button class="btn ' + (danger ? "danger" : "") + '" type="button" data-ok>' + esc(okLabel || "Đồng ý") + "</button>" +
        '<button class="btn soft" type="button" data-cancel data-autofocus>Hủy</button></div>',
        (root) => {
          $("[data-ok]", root).onclick = () => closeDialog(true);
          $("[data-cancel]", root).onclick = () => closeDialog(false);
        }
      );
    });
  }
  $("#hop-thoai").addEventListener("click", (e) => { if (e.target.id === "hop-thoai") closeDialog(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#hop-thoai").hidden) closeDialog(false); });

  /* ======================= 8. TAB HỌC & LUYỆN NÓI ======================= */
  function setTab(tab) {
    S.settings.tab = tab;
    ["hoc", "kho", "so"].forEach((t) => {
      $("#tab-" + t).hidden = t !== tab;
      $("#tab-btn-" + t).setAttribute("aria-selected", String(t === tab));
    });
    if (tab !== "hoc" && Mic.listening) Mic.stop();
    if (tab === "hoc") renderHoc();
    if (tab === "kho") renderKho();
    if (tab === "so") renderSo();
    Store.save();
    window.scrollTo(0, 0);
  }
  function renderHeader() {
    const known = S.words.filter((w) => w.status === "known").length;
    $("#tom-tat").textContent = "Bạn đã học " + lessonsDone() + "/" + SAMPLE.length + " bài · đã thuộc " + known + "/" + S.words.length + " từ";
    const dark = S.settings.theme === "dark";
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    $("#nut-giao-dien").innerHTML = (dark ? ICON.sun + "<span>Sáng</span>" : ICON.moon + "<span>Tối</span>");
  }

  function sentenceTokensHTML(lesson, idx) {
    const en = lesson.s[idx][0];
    const parts = [];
    const re = /[A-Za-z0-9][A-Za-z0-9'’\-]*/g;
    let last = 0, m;
    while ((m = re.exec(en))) {
      if (m.index > last) parts.push({ sep: en.slice(last, m.index) });
      parts.push({ w: m[0], c: PhienAm.clean(m[0]) });
      last = m.index + m[0].length;
    }
    if (last < en.length) parts.push({ sep: en.slice(last) });
    // nhóm cụm từ của bài (2 từ trở lên)
    const wordIdx = parts.map((p, i) => (p.w ? i : -1)).filter((i) => i >= 0);
    const phrases = (lesson.v || []).map((v) => PhienAm.tokens(v[0]).map(PhienAm.clean)).filter((a) => a.length > 1).sort((a, b) => b.length - a.length);
    const groupStart = {};
    const used = new Set();
    for (const ph of phrases) {
      for (let k = 0; k + ph.length <= wordIdx.length; k++) {
        let ok = true;
        for (let q = 0; q < ph.length; q++) if (parts[wordIdx[k + q]].c !== ph[q] || used.has(k + q)) { ok = false; break; }
        if (ok) { groupStart[wordIdx[k]] = wordIdx[k + ph.length - 1]; for (let q = 0; q < ph.length; q++) used.add(k + q); }
      }
    }
    const savedSet = new Set(S.words.map((w) => PhienAm.clean(w.w)));
    let html = "", i = 0;
    while (i < parts.length) {
      const p = parts[i];
      if (p.sep !== undefined) { html += esc(p.sep); i++; continue; }
      if (groupStart[i] !== undefined) {
        const end = groupStart[i];
        const text = parts.slice(i, end + 1).map((x) => (x.w !== undefined ? x.w : x.sep)).join("");
        html += '<button type="button" class="w phrase' + (savedSet.has(PhienAm.clean(text)) ? " saved" : "") + '" data-word="' + esc(text) + '" title="Cụm từ — bấm để xem nghĩa">' + esc(text) + "</button>";
        i = end + 1; continue;
      }
      const hard = lesson.custom && PhienAm.isHard(p.w);
      html += '<button type="button" class="w' + (hard ? " hard" : "") + (savedSet.has(p.c) ? " saved" : "") + '" data-word="' + esc(p.w) + '">' + esc(p.w) + "</button>";
      i++;
    }
    return html;
  }

  function explainHTML(lesson, idx) {
    const s = lesson.s[idx];
    const en = s[0];
    const lower = " " + en.toLowerCase().replace(/[’]/g, "'") + " ";
    const vocab = (lesson.v || []).filter((v) => {
      const c = PhienAm.tokens(v[0]).map(PhienAm.clean).join(" ");
      return c && (" " + PhienAm.tokens(en).map(PhienAm.clean).join(" ") + " ").indexOf(" " + c + " ") >= 0;
    });
    // thêm các từ khó (dài) trong câu có trong từ điển
    const extra = [];
    PhienAm.tokens(en).forEach((w) => {
      const c = PhienAm.clean(w);
      if (c.length >= 7 && !vocab.some((v) => PhienAm.clean(v[0]) === c) && !extra.some((e) => e[0] === c)) {
        const mean = meaningOf(c, lesson);
        if (mean) extra.push([c, mean]);
      }
    });
    const grams = (window.NGU_PHAP || []).filter((g) => { try { return g.re.test(en.trim()) || g.re.test(lower); } catch (e) { return false; } }).slice(0, 3);
    let html = '<div class="explain">';
    if (s[2]) html += "<div><h4>Ghi chú</h4><p style=\"margin:4px 0 0\">" + esc(s[2]) + "</p></div>";
    const vlist = vocab.concat(extra.slice(0, 3));
    if (vlist.length) {
      html += "<div><h4>Từ vựng trong câu</h4><ul>" + vlist.map((v) => {
        const pi = phraseInfo(v[0]);
        return "<li><b lang=\"en\">" + esc(v[0]) + "</b> " + (pi.viet ? '<span class="muted">(' + esc(pi.viet) + ")</span>" : "") + " — " + esc(v[1]) + "</li>";
      }).join("") + "</ul></div>";
    }
    if (grams.length) {
      html += "<div><h4>Cấu trúc câu</h4><ul>" + grams.map((g) => "<li><b>" + esc(g.t) + "</b>: " + esc(g.g) + '<br><span class="ex" lang="en">Ví dụ: ' + esc(g.ex) + "</span></li>").join("") + "</ul></div>";
    }
    if (!s[2] && !vlist.length && !grams.length) html += '<p class="muted" style="margin:0">Câu này ngắn và đơn giản. Bạn hãy bấm vào từng từ để xem nghĩa.</p>';
    html += "</div>";
    return html;
  }

  function renderHoc() {
    const root = $("#tab-hoc");
    const l = curLesson();
    if (S.cur.idx >= l.s.length || S.cur.idx < 0) S.cur.idx = 0;
    const idx = S.cur.idx;
    S.cur.lesson = l.id;
    S.settings.lastByGroup = S.settings.lastByGroup || {};
    S.settings.lastByGroup[groupOf(l)] = l.id;
    S.settings.lastIdx = S.settings.lastIdx || {};
    S.settings.lastIdx[l.id] = idx;
    markSeen(l, idx);
    const p = prog(l.id);
    const mode = S.settings.mode;
    root.innerHTML =
      '<div class="stack">' +
      '<div class="lesson-head">' +
      '<div class="row"><span class="chip">' + esc(GROUPS[l.g] || "Bài của tôi") + "</span>" + (l.lv ? '<span class="chip ' + lvClass(l.lv) + '">' + esc(l.lv) + "</span>" : "") + (p.done ? '<span class="chip done">Đã học xong</span>' : "") + "</div>" +
      "<h1>" + esc(l.t) + "</h1>" +
      (l.te ? '<div class="en-title" lang="en">' + esc(l.te) + "</div>" : "") +
      (l.d ? '<div class="muted small-text">' + esc(l.d) + "</div>" : "") +
      "</div>" +
      quickPickHTML(l) +
      '<div class="row">' +
      '<div class="seg" role="group" aria-label="Cách học">' +
      '<button type="button" data-mode="cau" aria-pressed="' + (mode === "cau") + '">Từng câu</button>' +
      '<button type="button" data-mode="bai" aria-pressed="' + (mode === "bai") + '">Cả bài & câu hỏi</button></div></div>' +
      (mode === "cau" ? sentenceViewHTML(l, idx) : lessonViewHTML(l, idx)) +
      "</div>";
    bindHoc(root, l);
    renderMicArea();
    renderHeader();
    Store.save();
  }

  // Bộ chọn nhanh: nhóm đối tượng + bài trong nhóm (đổi bài ngay tại màn hình học)
  const groupOf = (l) => (l.custom ? 6 : l.g);
  function lessonsInGroup(g) { return g === 6 ? S.custom : SAMPLE.filter((x) => x.g === g); }
  function quickPickHTML(l) {
    const g = groupOf(l);
    const groups = [1, 2, 3, 4, 5].concat(S.custom.length ? [6] : []);
    const list = lessonsInGroup(g);
    return '<div class="chon-nhanh">' +
      '<div class="field"><label for="chon-nhom">Nhóm đối tượng</label><select id="chon-nhom">' +
      groups.map((i) => '<option value="' + i + '"' + (i === g ? " selected" : "") + ">" + (i === 6 ? "Bài của tôi" : GROUPS[i]) + "</option>").join("") +
      "</select></div>" +
      '<div class="field"><label for="chon-bai">Chọn bài</label><select id="chon-bai">' +
      list.map((x, i) => {
        const pr = S.progress[x.id];
        return '<option value="' + esc(x.id) + '"' + (x.id === l.id ? " selected" : "") + ">Bài " + (i + 1) + ": " + esc(x.t) + (pr && pr.done ? " ✓" : "") + "</option>";
      }).join("") +
      "</select></div>" +
      '<button class="btn soft" type="button" data-goto="kho">' + ICON.list + "Chọn bài khác</button>" +
      "</div>";
  }
  // Câu đã luyện = đã bấm nói và được chấm, hoặc đã tự đánh giá
  const practiced = (l, i) => { const r = S.speak[l.id + "#" + i]; return !!(r && r.tries > 0); };
  function sentencePickHTML(l, idx) {
    const doneN = l.s.filter((_, i) => practiced(l, i)).length;
    return '<div class="so-cau-wrap"><div class="so-cau" role="group" aria-label="Chọn câu để luyện">' +
      l.s.map((_, i) => {
        const d = practiced(l, i);
        return '<button type="button" data-cau="' + i + '" class="' + (d ? "da-luyen" : "") + '"' + (i === idx ? ' aria-current="true"' : "") +
          ' aria-label="Câu ' + (i + 1) + (d ? ", đã luyện" : ", chưa luyện") + '">' + (i + 1) + (d ? '<span class="tick" aria-hidden="true">✓</span>' : "") + "</button>";
      }).join("") +
      '</div><div class="muted small-text" id="dem-da-luyen">Đã luyện ' + doneN + "/" + l.s.length + " câu · bấm số để nhảy tới câu bất kỳ</div></div>";
  }
  function markPracticed(l, i) {
    const b = $('[data-cau="' + i + '"]');
    if (b && !b.classList.contains("da-luyen")) {
      b.classList.add("da-luyen");
      b.setAttribute("aria-label", "Câu " + (i + 1) + ", đã luyện");
      b.insertAdjacentHTML("beforeend", '<span class="tick" aria-hidden="true">✓</span>');
    }
    const c = $("#dem-da-luyen");
    if (c) c.textContent = "Đã luyện " + l.s.filter((_, k) => practiced(l, k)).length + "/" + l.s.length + " câu · bấm số để nhảy tới câu bất kỳ";
  }

  function sentenceViewHTML(l, idx) {
    const s = l.s[idx];
    const pa = PhienAm.sentence(s[0]);
    const key = l.id + "#" + idx;
    const rec = S.speak[key];
    return (
      '<div class="counter"><span>Câu ' + (idx + 1) + " / " + l.s.length + '</span><div class="bar" aria-hidden="true"><span style="width:' + Math.round(((idx + 1) / l.s.length) * 100) + '%"></span></div></div>' +
      sentencePickHTML(l, idx) +
      '<div class="card sentence-card">' +
      '<p class="en" lang="en" id="cau-en">' + sentenceTokensHTML(l, idx) + "</p>" +
      '<p class="vi">' + (s[1] ? esc(s[1]) : '<span class="muted">(Chưa có nghĩa tiếng Việt — có thể thêm ở mục Kho bài &gt; Sửa bài)</span>') + "</p>" +
      '<p class="pa"><span class="ipa" lang="en">' + esc(pa.ipa) + '</span><span class="viet">' + esc(pa.viet) + "</span></p>" +
      '<div class="hint-line">Bấm vào một từ để xem nghĩa và lưu vào sổ từ. Phiên âm kiểu Việt chỉ để gợi ý' + (pa.guessed.length ? "; từ có dấu ~ là ước đoán" : "") + ".</div>" +
      "</div>" +
      // nghe
      '<div class="card flat stack">' +
      '<div class="row"><button class="btn big" type="button" id="nut-nghe">' + ICON.sound + "Nghe câu</button>" +
      '<span class="muted small-text">hoặc nhấn phím <kbd>Space</kbd></span></div>' +
      '<div class="row"><span class="label">Tốc độ đọc:</span><div class="seg" role="group" aria-label="Tốc độ đọc">' +
      ["cham", "vua", "nhanh"].map((r) => '<button type="button" data-rate="' + r + '" aria-pressed="' + (S.settings.rate === r) + '">' + ({ cham: "Chậm", vua: "Vừa", nhanh: "Nhanh" }[r]) + "</button>").join("") +
      "</div></div>" +
      '<div class="field" id="o-giong"><label for="chon-giong">Giọng đọc tiếng Anh</label><select id="chon-giong"></select></div>' +
      "</div>" +
      // giải thích
      '<div><button class="btn soft" type="button" id="nut-giai-thich" aria-expanded="' + S.settings.explain + '">' + ICON.eye + (S.settings.explain ? "Ẩn giải thích" : "Hiện giải thích") + "</button></div>" +
      (S.settings.explain ? '<div class="card flat">' + explainHTML(l, idx) + "</div>" : "") +
      // luyện nói
      '<div class="card speak-box" id="khu-noi">' +
      '<div class="row space"><h2>Luyện nói</h2><span class="muted small-text" id="ky-luc">' + (rec ? "Lần luyện: " + rec.tries + " · Tốt nhất: " + (rec.best != null ? rec.best + "%" : "—") : "Chưa luyện câu này") + "</span></div>" +
      '<div id="vung-micro"></div>' +
      '<div class="live" id="dang-nghe" aria-live="polite"></div>' +
      '<div class="result" id="ket-qua"></div>' +
      "</div>" +
      '<div class="nav-row">' +
      '<button class="btn soft big" type="button" id="cau-truoc"' + (idx === 0 ? " disabled" : "") + ">" + ICON.left + "Câu trước</button>" +
      (idx < l.s.length - 1
        ? '<button class="btn big" type="button" id="cau-sau">Câu sau' + ICON.right + "</button>"
        : '<button class="btn good big" type="button" id="xong-bai">' + ICON.check + "Xem cả bài & câu hỏi</button>") +
      "</div>"
    );
  }

  function lessonViewHTML(l, idx) {
    return (
      '<div class="card stack"><h2>Đọc cả bài</h2><p class="muted small-text" style="margin:0">Bấm vào một câu để luyện câu đó.</p><div class="passage">' +
      l.s.map((s, i) => '<button type="button" class="line' + (i === idx ? " current" : "") + '" data-line="' + i + '"><span class="l-en" lang="en">' + esc(s[0]) + '</span><span class="l-vi">' + esc(s[1] || "") + "</span></button>").join("") +
      '</div><div><button class="btn" type="button" id="nghe-ca-bai">' + ICON.sound + "Nghe cả bài</button></div></div>" +
      '<div class="card stack"><h2>Từ vựng quan trọng</h2>' +
      ((l.v && l.v.length) ? '<div class="vocab-list">' + l.v.map((v, i) => {
        const pi = phraseInfo(v[0]);
        return '<div class="vocab-item"><span class="vw" lang="en">' + esc(v[0]) + '</span><span class="vm">' + esc(v[1]) + (pi.viet ? ' <span class="muted small-text">(' + esc(pi.viet) + ")</span>" : "") + "</span>" +
          '<button class="btn soft small" type="button" data-say="' + esc(v[0]) + '" aria-label="Nghe ' + esc(v[0]) + '">' + ICON.sound + "Nghe</button>" +
          '<button class="btn ghost small" type="button" data-savevocab="' + i + '">' + ICON.save + "Lưu</button></div>";
      }).join("") + "</div>" : '<p class="muted">Bài này chưa có danh sách từ vựng.</p>') +
      "</div>" +
      '<div class="card stack"><h2>Câu hỏi đọc hiểu</h2>' +
      ((l.q && l.q.length) ? l.q.map((q, i) => '<div class="qa"><div class="q" lang="en">' + (i + 1) + ". " + esc(q[0]) + '</div><div><button class="btn soft small" type="button" data-answer="' + i + '">' + ICON.eye + 'Xem đáp án</button></div><div class="a" lang="en" id="dap-an-' + i + '" hidden>' + esc(q[1]) + "</div></div>").join("")
        : '<p class="muted">Bài tự nhập chưa có câu hỏi đọc hiểu. Bạn hãy tự tóm tắt bài bằng 2–3 câu tiếng Anh nhé.</p>') +
      "</div>" +
      '<div class="row"><button class="btn good big" type="button" id="danh-dau-xong">' + ICON.check + (prog(l.id).done ? "Đã học xong bài này" : "Đánh dấu đã học xong") + "</button>" +
      '<button class="btn soft big" type="button" id="bai-tiep">' + "Bài tiếp theo" + ICON.right + "</button></div>"
    );
  }

  function bindHoc(root, l) {
    $$("[data-mode]", root).forEach((b) => b.onclick = () => { S.settings.mode = b.dataset.mode; renderHoc(); });
    $$("[data-goto]", root).forEach((b) => b.onclick = () => setTab(b.dataset.goto));
    const selG = $("#chon-nhom", root), selL = $("#chon-bai", root);
    if (selG) selG.onchange = () => {
      const g = +selG.value;
      const list = lessonsInGroup(g);
      if (!list.length) return;
      const last = (S.settings.lastByGroup || {})[g];
      const target = list.find((x) => x.id === last) || list[0];
      S.settings.group = g;
      openLesson(target.id, target.id === last && S.settings.lastIdx ? (S.settings.lastIdx[target.id] || 0) : 0);
    };
    if (selL) selL.onchange = () => openLesson(selL.value, (S.settings.lastIdx || {})[selL.value] || 0);
    $$("[data-cau]", root).forEach((b) => b.onclick = () => {
      const n = +b.dataset.cau;
      if (n === S.cur.idx) return;
      if (Mic.listening) Mic.stop();
      S.cur.idx = n; renderHoc();
      const so = $(".so-cau-wrap"); if (so && so.getBoundingClientRect().top < 0) so.scrollIntoView({ block: "start" });
    });
    $$(".w", root).forEach((b) => b.onclick = () => showWord(b.dataset.word, l, S.cur.idx));
    const nghe = $("#nut-nghe", root);
    if (nghe) nghe.onclick = () => TTS.speak(l.s[S.cur.idx][0]);
    $$("[data-rate]", root).forEach((b) => b.onclick = () => {
      S.settings.rate = b.dataset.rate; Store.save();
      $$("[data-rate]", root).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      TTS.speak(l.s[S.cur.idx][0]);
    });
    const gt = $("#nut-giai-thich", root);
    if (gt) gt.onclick = () => { S.settings.explain = !S.settings.explain; renderHoc(); };
    const prev = $("#cau-truoc", root), next = $("#cau-sau", root), done = $("#xong-bai", root);
    if (prev) prev.onclick = () => goSentence(-1);
    if (next) next.onclick = () => goSentence(1);
    if (done) done.onclick = () => { S.settings.mode = "bai"; renderHoc(); };
    $$("[data-line]", root).forEach((b) => b.onclick = () => { S.cur.idx = +b.dataset.line; S.settings.mode = "cau"; renderHoc(); });
    const all = $("#nghe-ca-bai", root);
    if (all) all.onclick = () => TTS.speak(l.s.map((s) => s[0]).join(" "));
    $$("[data-say]", root).forEach((b) => b.onclick = () => TTS.speak(b.dataset.say));
    $$("[data-savevocab]", root).forEach((b) => b.onclick = () => {
      const v = l.v[+b.dataset.savevocab];
      const ex = (l.s.find((s) => s[0].toLowerCase().indexOf(PhienAm.clean(v[0]).split(" ")[0]) >= 0) || l.s[0])[0];
      saveWord(v[0], v[1], ex, l);
    });
    $$("[data-answer]", root).forEach((b) => b.onclick = () => { const a = $("#dap-an-" + b.dataset.answer); a.hidden = !a.hidden; b.lastChild.textContent = a.hidden ? "Xem đáp án" : "Ẩn đáp án"; });
    const mark = $("#danh-dau-xong", root);
    if (mark) mark.onclick = () => { const p = prog(l.id); p.done = true; Store.save(); toast("Đã đánh dấu học xong bài này."); renderHoc(); };
    const nextL = $("#bai-tiep", root);
    if (nextL) nextL.onclick = () => {
      const list = allLessons(); const i = list.findIndex((x) => x.id === l.id);
      const nl = list[(i + 1) % list.length];
      openLesson(nl.id);
    };
    renderVoiceSelect();
  }

  function goSentence(d) {
    const l = curLesson();
    const n = S.cur.idx + d;
    if (n < 0 || n >= l.s.length) return;
    if (Mic.listening) Mic.stop();
    S.cur.idx = n;
    renderHoc();
  }
  function openLesson(id, idx) {
    if (Mic.listening) Mic.stop();
    S.cur.lesson = id; S.cur.idx = idx || 0; S.settings.mode = "cau";
    setTab("hoc");
  }

  function renderVoiceSelect() {
    const sel = $("#chon-giong");
    const box = $("#o-giong");
    if (!sel || !box) return;
    if (!TTS.ok) {
      box.innerHTML = '<div class="notice warn">Trình duyệt này chưa hỗ trợ đọc câu. Hãy mở bằng Chrome hoặc Edge bản mới. Bạn vẫn đọc được câu, nghĩa và phiên âm.</div>';
      return;
    }
    if (!TTS.voices.length) {
      sel.innerHTML = '<option value="">Giọng mặc định của máy</option>';
      sel.disabled = true;
      return;
    }
    sel.disabled = false;
    const cur = TTS.pickVoice();
    sel.innerHTML = TTS.voices.map((v) => '<option value="' + esc(v.voiceURI) + '"' + (cur && cur.voiceURI === v.voiceURI ? " selected" : "") + ">" + esc(v.name) + " (" + esc(v.lang) + ")</option>").join("");
    box.hidden = TTS.voices.length < 2;
    sel.onchange = () => { S.settings.voice = sel.value; Store.save(); TTS.speak(curLesson().s[S.cur.idx][0]); };
  }

  function renderMicArea() {
    const box = $("#vung-micro");
    if (!box) return;
    const l = curLesson();
    if (Mic.mode === "checking") { box.innerHTML = '<div class="mic-state"><span class="dot"></span>Đang kiểm tra micro...</div>'; return; }
    if (Mic.mode === "none") {
      let why = "Trình duyệt này chưa hỗ trợ luyện nói bằng micro. Bạn vẫn có thể nghe, đọc theo và tự đánh giá.";
      if (Mic.reason === "not_granted") why = "Micro chưa được cho phép. Bạn vẫn có thể nghe, đọc theo và tự đánh giá. (Muốn bật lại: mở menu Quyền của trang hoặc biểu tượng ổ khóa trên thanh địa chỉ, cho phép micro rồi tải lại trang.)";
      if (Mic.reason === "unavailable") why = "Tính năng nhận giọng nói tiếng Anh chưa dùng được trên máy/tài khoản này. Bạn vẫn có thể nghe, đọc theo và tự đánh giá.";
      box.innerHTML = '<div class="notice warn">' + esc(why) + "</div>" +
        '<div class="stack"><span class="label">Sau khi đọc theo câu mẫu, bạn tự thấy mình đọc thế nào?</span>' +
        '<div class="row"><button class="btn soft" type="button" data-self="40">Chưa tốt</button><button class="btn soft" type="button" data-self="70">Tạm được</button><button class="btn good" type="button" data-self="90">Tốt rồi</button></div></div>';
      $$("[data-self]", box).forEach((b) => b.onclick = () => {
        const key = l.id + "#" + S.cur.idx;
        const r = S.speak[key] = S.speak[key] || { best: null, tries: 0 };
        r.tries++; r.self = +b.dataset.self; Store.save();
        $("#ky-luc").textContent = "Lần luyện: " + r.tries + " · Tốt nhất: " + (r.best != null ? r.best + "%" : "—") + " · Tự đánh giá: " + b.textContent;
        markPracticed(l, S.cur.idx);
        toast("Đã ghi lại. Hãy nghe và đọc thêm vài lần nữa nhé!");
      });
      return;
    }
    const on = Mic.listening;
    box.innerHTML =
      '<div class="mic-state"><span class="dot' + (on ? " on" : "") + '"></span>' + (on ? "Đang nghe... hãy đọc to câu tiếng Anh ở trên, đọc xong bấm \"Dừng nói\"." : "Bấm \"Bắt đầu nói\" rồi đọc câu tiếng Anh ở trên.") + "</div>" +
      '<div class="row"><button class="btn big" type="button" id="bat-dau-noi"' + (on ? " disabled" : "") + ">" + ICON.mic + "Bắt đầu nói</button>" +
      '<button class="btn danger big" type="button" id="dung-noi"' + (on ? "" : " disabled") + ">" + ICON.stop + "Dừng nói</button></div>" +
      (Mic.mode === "claude" ? '<div class="hint-line">Giọng nói được Claude chuyển thành chữ để so với câu mẫu; ứng dụng chỉ nhận chữ, không lưu âm thanh.</div>' : '<div class="hint-line">Trình duyệt chuyển giọng nói thành chữ (Chrome/Edge có thể cần Internet).</div>');
    $("#bat-dau-noi").onclick = () => { if (TTS.ok) try { window.speechSynthesis.cancel(); } catch (e) { /* bỏ qua */ } Mic.start(); };
    $("#dung-noi").onclick = () => Mic.stop();
  }
  function renderLive() {
    const el = $("#dang-nghe");
    if (el) el.textContent = (Mic.finalText + " " + Mic.partial).trim();
  }
  function clearResult() { const r = $("#ket-qua"); if (r) r.innerHTML = ""; const lv = $("#dang-nghe"); if (lv) lv.textContent = ""; }

  function evaluateSpeech(spoken) {
    const l = curLesson();
    const idx = S.cur.idx;
    const target = l.s[idx][0];
    const r = scoreSpeech(target, spoken);
    const fb = feedback(r);
    const key = l.id + "#" + idx;
    const rec = S.speak[key] = S.speak[key] || { best: null, tries: 0 };
    rec.tries++;
    if (r.spokenCount > 0) rec.best = Math.max(rec.best == null ? 0 : rec.best, r.pct);
    Store.save();
    const box = $("#ket-qua");
    if (!box) return;
    const cls = r.pct >= 80 ? "good" : r.pct >= 50 ? "mid" : "low";
    box.innerHTML =
      '<div class="score ' + cls + '"><b>Khớp ' + r.pct + '%</b><span>' + esc(fb.head) + "</span></div>" +
      '<div class="colored" lang="en">' + r.words.map((w) => '<span class="' + w.state + '">' + esc(w.text) + "</span>").join(" ") + "</div>" +
      '<div class="legend"><span><i style="background:var(--good)"></i>Đúng</span><span><i style="background:var(--near)"></i>Gần đúng</span><span><i style="background:var(--bad)"></i>Thiếu hoặc chưa rõ</span></div>' +
      (spoken ? '<div class="small-text muted">Máy nghe được: <span lang="en">“' + esc(spoken) + "”</span></div>" : "") +
      (fb.tips.length ? "<ul style=\"margin:0;padding-left:20px\">" + fb.tips.map((t) => "<li>" + esc(t) + "</li>").join("") + "</ul>" : "") +
      '<div class="row"><button class="btn soft" type="button" id="nghe-lai">' + ICON.sound + "Nghe lại câu mẫu</button>" +
      '<button class="btn" type="button" id="thu-lai">' + ICON.redo + "Thử lại</button></div>";
    $("#ky-luc").textContent = "Lần luyện: " + rec.tries + " · Tốt nhất: " + (rec.best != null ? rec.best + "%" : "—");
    markPracticed(l, idx);
    $("#nghe-lai").onclick = () => TTS.speak(target);
    $("#thu-lai").onclick = () => { if (Mic.mode === "none") return; Mic.start(); };
  }

  // Bảng xem từ (bấm vào từ trong câu)
  function showWord(text, lesson, idx) {
    const pi = phraseInfo(text);
    const mean = meaningOf(text, lesson);
    const example = lesson.s[idx] ? lesson.s[idx][0] : "";
    const exists = S.words.some((w) => PhienAm.clean(w.w) === PhienAm.clean(text));
    openDialog(
      '<div class="s-word" id="hop-thoai-tieu-de" lang="en">' + esc(text) + "</div>" +
      (pi.ipa ? '<div class="muted" lang="en">' + esc(pi.ipa) + "</div>" : "") +
      '<div><b>Cách đọc gợi ý:</b> ' + esc(pi.viet || "—") + "</div>" +
      '<div class="field"><label for="nghia-tu">Nghĩa tiếng Việt</label><input type="text" id="nghia-tu" value="' + esc(mean) + '" placeholder="Nhập nghĩa nếu chưa có"></div>' +
      '<div class="small-text muted">Ví dụ: <span lang="en">' + esc(example) + "</span></div>" +
      '<div class="row"><button class="btn soft" type="button" id="hw-nghe">' + ICON.sound + "Nghe từ</button>" +
      '<button class="btn" type="button" id="hw-luu" data-autofocus>' + ICON.save + (exists ? "Cập nhật trong sổ từ" : "Lưu vào sổ từ") + "</button>" +
      '<button class="btn ghost" type="button" id="hw-dong">Đóng</button></div>',
      (root) => {
        $("#hw-nghe", root).onclick = () => TTS.speak(text, "cham");
        $("#hw-dong", root).onclick = () => closeDialog();
        $("#hw-luu", root).onclick = () => { saveWord(text, $("#nghia-tu", root).value.trim(), example, lesson); closeDialog(); if (S.settings.tab === "hoc" && S.settings.mode === "cau") renderHoc(); };
      }
    );
  }
  function saveWord(text, meaning, example, lesson) {
    const c = PhienAm.clean(text).replace(/\s+/g, " ");
    if (!c) return;
    const pi = phraseInfo(text);
    let w = S.words.find((x) => PhienAm.clean(x.w) === c);
    if (w) {
      if (meaning) w.vi = meaning;
      toast("Đã cập nhật \"" + text + "\" trong sổ từ.");
    } else {
      w = { id: "w" + Date.now() + Math.floor(Math.random() * 1000), w: text.trim(), vi: meaning || "", ipa: pi.ipa, viet: pi.viet, ex: example || "", src: lesson ? lesson.t : "", srcId: lesson ? lesson.id : "", date: today(), status: "review" };
      S.words.unshift(w);
      toast("Đã lưu \"" + text + "\" vào sổ từ.");
    }
    Store.save();
    renderHeader();
  }

  /* ======================= 9. TAB KHO BÀI & NHẬP LIỆU ======================= */
  let khoView = "list"; // list | import
  let draft = null;     // bài đang nhập

  function renderKho() {
    const root = $("#tab-kho");
    if (khoView === "import") { renderImport(root); return; }
    const g = +S.settings.group || 0;
    const list = g === 6 ? S.custom : allLessons().filter((l) => !g || (l.g === g && !l.custom));
    const doneN = lessonsDone();
    root.innerHTML =
      '<div class="stack">' +
      '<div class="row space"><h1>Kho bài học</h1><button class="btn" type="button" id="mo-nhap">' + ICON.plus + "Nhập bài của tôi</button></div>" +
      '<div class="card flat"><div class="counter"><span>Bạn đã học ' + doneN + "/" + SAMPLE.length + ' bài mẫu</span><div class="bar"><span style="width:' + Math.round((doneN / SAMPLE.length) * 100) + '%"></span></div></div>' +
      '<div class="muted small-text">Bài của tôi: ' + S.custom.length + " bài</div></div>" +
      '<div class="chips" role="group" aria-label="Lọc theo nhóm">' +
      ["Tất cả", "Tiểu học", "THCS", "THPT", "Sinh viên", "Người đi làm", "Bài của tôi"].map((name, i) =>
        '<button type="button" data-group="' + i + '" aria-pressed="' + (g === i) + '">' + name + "</button>").join("") +
      "</div>" +
      (list.length ? '<div class="lesson-list">' + list.map(lessonItemHTML).join("") + "</div>"
        : '<div class="empty">Chưa có bài nào ở đây.<br>Bấm "Nhập bài của tôi" để dán một đoạn văn tiếng Anh.</div>') +
      "</div>";
    $("#mo-nhap").onclick = () => { draft = null; khoView = "import"; renderKho(); };
    $$("[data-group]", root).forEach((b) => b.onclick = () => { S.settings.group = +b.dataset.group; Store.save(); renderKho(); });
    $$("[data-open]", root).forEach((b) => b.onclick = () => openLesson(b.dataset.open));
    $$("[data-edit]", root).forEach((b) => b.onclick = () => {
      const l = S.custom.find((x) => x.id === b.dataset.edit);
      if (!l) return;
      draft = { id: l.id, name: l.t, group: l.g, text: l.s.map((s) => s[0]).join(" "), sents: l.s.map((s) => ({ en: s[0], vi: s[1] || "", note: s[2] || "" })) };
      khoView = "import"; renderKho();
    });
    $$("[data-del]", root).forEach((b) => b.onclick = async () => {
      const l = S.custom.find((x) => x.id === b.dataset.del);
      if (!l) return;
      const ok = await ask("Xóa bài này?", "Bài \"" + l.t + "\" sẽ bị xóa khỏi máy này. Việc này không hoàn tác được.", "Xóa bài", true);
      if (!ok) return;
      S.custom = S.custom.filter((x) => x.id !== l.id);
      delete S.progress[l.id];
      Object.keys(S.speak).forEach((k) => { if (k.indexOf(l.id + "#") === 0) delete S.speak[k]; });
      if (S.cur.lesson === l.id) { S.cur.lesson = SAMPLE[0].id; S.cur.idx = 0; }
      Store.save(); toast("Đã xóa bài."); renderKho(); renderHeader();
    });
  }
  function lessonItemHTML(l) {
    const p = S.progress[l.id];
    const seen = p ? p.seen.length : 0;
    const status = p && p.done ? '<span class="chip done">Đã học</span>' : seen ? '<span class="chip">Đang học ' + seen + "/" + l.s.length + "</span>" : "";
    return '<div class="lesson-item' + (S.cur.lesson === l.id ? " current" : "") + '">' +
      "<div><div class=\"li-title\">" + esc(l.t) + "</div>" + (l.te ? '<div class="li-en" lang="en">' + esc(l.te) + "</div>" : "") +
      '<div class="li-meta">' + (GROUPS[l.g] ? '<span class="chip">' + esc(GROUPS[l.g]) + "</span>" : "") + (l.lv ? '<span class="chip ' + lvClass(l.lv) + '">' + esc(l.lv) + "</span>" : "") + '<span class="chip">' + l.s.length + " câu</span>" + (l.custom ? '<span class="chip">Bài của tôi</span>' : "") + status + "</div>" +
      (l.d ? '<div class="muted small-text" style="margin-top:4px">' + esc(l.d) + "</div>" : "") + "</div>" +
      '<div class="li-actions"><button class="btn" type="button" data-open="' + esc(l.id) + '">' + ICON.book + (S.cur.lesson === l.id ? "Học tiếp" : "Học bài này") + "</button>" +
      (l.custom ? '<button class="btn soft small" type="button" data-edit="' + esc(l.id) + '">' + ICON.edit + 'Sửa</button><button class="btn danger small" type="button" data-del="' + esc(l.id) + '">' + ICON.trash + "Xóa</button>" : "") +
      "</div></div>";
  }

  // Tách câu: xử lý viết tắt thường gặp, dấu câu, xuống dòng
  function splitSentences(text) {
    let t = String(text || "").replace(/\r\n?/g, "\n").replace(/[ \t]+/g, " ").replace(/[“”]/g, "\"").replace(/[‘’]/g, "'");
    const ABBR = /\b(Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|vs|etc|e\.g|i\.e|No|Inc|Ltd|Co)\./gi;
    t = t.replace(ABBR, (m) => m.slice(0, -1) + "․");
    t = t.replace(/(\d)\.(\d)/g, "$1․$2");
    // viết tắt kiểu a.m., p.m., U.S.: chỉ coi là hết câu khi phía sau là chữ in hoa
    t = t.replace(/\b((?:[A-Za-z]\.){2,})(\s+[A-Z])?/g, (m, ab, nxt) => {
      let p = ab.replace(/\./g, "․");
      if (nxt) p = p.slice(0, -1) + ".";
      return p + (nxt || "");
    });
    const out = [];
    t.split(/\n+/).forEach((para) => {
      para = para.trim();
      if (!para) return;
      const pieces = para.match(/[^.!?]+(?:[.!?]+["')\]]*|$)/g) || [para];
      pieces.forEach((s) => {
        s = s.replace(/․/g, ".").replace(/\s+/g, " ").trim();
        if (!s || !/[A-Za-z]/.test(s)) return;
        // câu quá dài (>35 từ): chia tiếp ở dấu ; hoặc ,
        const words = s.split(" ");
        if (words.length > 35) {
          const sub = s.split(/(?<=[;,])\s+/);
          let buf = "";
          sub.forEach((x) => { if ((buf + " " + x).split(" ").length > 25 && buf) { out.push(buf.trim()); buf = x; } else buf = (buf + " " + x).trim(); });
          if (buf) out.push(buf.trim());
        } else out.push(s);
      });
    });
    return out;
  }

  function renderImport(root) {
    const d = draft || { name: "", group: 6, text: "", sents: null };
    draft = d;
    root.innerHTML =
      '<div class="stack">' +
      '<div class="row space"><h1>' + (d.id ? "Sửa bài của tôi" : "Nhập bài của tôi") + '</h1><button class="btn soft" type="button" id="ve-kho">' + ICON.left + "Về kho bài</button></div>" +
      '<div class="card stack">' +
      '<div class="field"><label for="ten-bai">Tên bài</label><input type="text" id="ten-bai" maxlength="120" placeholder="Ví dụ: Thư gửi khách hàng tháng 12" value="' + esc(d.name) + '"></div>' +
      '<div class="field"><label for="nhom-bai">Nhóm đối tượng</label><select id="nhom-bai">' +
      [6, 1, 2, 3, 4, 5].map((i) => '<option value="' + i + '"' + (+d.group === i ? " selected" : "") + ">" + (i === 6 ? "Chung (bài của tôi)" : GROUPS[i]) + "</option>").join("") + "</select></div>" +
      '<div class="field"><label for="van-ban">Đoạn văn tiếng Anh</label><textarea id="van-ban" maxlength="40000" placeholder="Dán đoạn văn tiếng Anh vào đây...">' + esc(d.text) + "</textarea>" +
      '<div class="muted small-text" id="dem-ky-tu"></div></div>' +
      '<div class="row"><button class="btn big" type="button" id="tach-cau">' + ICON.list + "Tách câu</button></div>" +
      '<div class="progress-wrap" id="tien-trinh" hidden><div class="counter"><span id="tien-trinh-chu">Đang xử lý...</span><div class="bar"><span id="tien-trinh-thanh" style="width:0%"></span></div></div></div>' +
      '<div id="loi-nhap" class="notice warn" hidden></div>' +
      "</div>" +
      '<div id="ket-qua-tach"></div>' +
      "</div>";
    const ta = $("#van-ban", root);
    const count = () => { $("#dem-ky-tu", root).textContent = ta.value.length.toLocaleString("vi-VN") + " ký tự. App tự tách câu, tạo phiên âm và tô vàng từ dài/khó. Bạn có thể nhập nghĩa cho từng câu sau khi tách."; };
    count();
    ta.oninput = () => { d.text = ta.value; count(); };
    $("#ten-bai", root).oninput = (e) => { d.name = e.target.value; };
    $("#nhom-bai", root).onchange = (e) => { d.group = +e.target.value; };
    $("#ve-kho", root).onclick = () => { khoView = "list"; renderKho(); };
    $("#tach-cau", root).onclick = () => processText(root);
    if (d.sents) renderDraftSentences(root);
  }

  function processText(root) {
    const d = draft;
    const err = $("#loi-nhap", root);
    err.hidden = true;
    const text = $("#van-ban", root).value;
    if (!text.trim()) { err.hidden = false; err.textContent = "Bạn chưa dán đoạn văn nào. Hãy dán một đoạn tiếng Anh vào ô phía trên."; return; }
    if (!/[A-Za-z]{2,}/.test(text)) { err.hidden = false; err.textContent = "Không tìm thấy chữ tiếng Anh trong đoạn văn. Hãy kiểm tra lại nội dung đã dán."; return; }
    const sents = splitSentences(text);
    if (!sents.length) { err.hidden = false; err.textContent = "Không tách được câu nào. Hãy thử thêm dấu chấm cuối mỗi câu."; return; }
    const old = {};
    (d.sents || []).forEach((s) => { old[s.en] = s; });
    d.sents = [];
    const tp = $("#tien-trinh", root), tpText = $("#tien-trinh-chu", root), tpBar = $("#tien-trinh-thanh", root);
    tp.hidden = false;
    $("#tach-cau", root).disabled = true;
    let i = 0;
    const CHUNK = 15;
    const step = () => {
      const end = Math.min(i + CHUNK, sents.length);
      for (; i < end; i++) {
        const en = sents[i];
        const keep = old[en];
        d.sents.push({ en: en, vi: keep ? keep.vi : "", note: keep ? keep.note : "" });
        PhienAm.sentence(en); // tạo phiên âm trước (kiểm tra không lỗi)
      }
      tpText.textContent = "Đã xử lý " + i + "/" + sents.length + " câu";
      tpBar.style.width = Math.round((i / sents.length) * 100) + "%";
      if (i < sents.length) setTimeout(step, 16);
      else {
        $("#tach-cau", root).disabled = false;
        tpText.textContent = "Xong: " + sents.length + " câu" + (sents.length > 25 ? " — bài dài sẽ được chia thành nhiều phần, mỗi phần tối đa 20 câu." : "");
        renderDraftSentences(root);
      }
    };
    step();
  }

  function renderDraftSentences(root) {
    const d = draft;
    const box = $("#ket-qua-tach", root);
    const parts = Math.ceil(d.sents.length / 20);
    box.innerHTML =
      '<div class="card stack"><h2>Các câu đã tách (' + d.sents.length + ")</h2>" +
      '<p class="muted small-text" style="margin:0">Nghĩa tiếng Việt và ghi chú là tùy chọn — bạn có thể bỏ trống và bổ sung sau. Từ tô vàng là từ dài hoặc khó đọc.</p>' +
      d.sents.map((s, i) => {
        const pa = PhienAm.sentence(s.en);
        const hl = esc(s.en).replace(/[A-Za-z][A-Za-z'\-]*/g, (w) => PhienAm.isHard(w) ? '<mark class="w hard" style="cursor:default">' + w + "</mark>" : w);
        return '<div class="edit-sent"><div class="row space"><span class="num">Câu ' + (i + 1) + '</span><button class="btn soft small" type="button" data-sayd="' + i + '">' + ICON.sound + "Nghe</button></div>" +
          '<div class="es-en" lang="en">' + hl + "</div>" +
          '<div class="es-pa">' + esc(pa.viet) + "</div>" +
          '<input type="text" data-vi="' + i + '" aria-label="Nghĩa tiếng Việt câu ' + (i + 1) + '" placeholder="Nghĩa tiếng Việt (không bắt buộc)" value="' + esc(s.vi) + '">' +
          '<input type="text" data-note="' + i + '" aria-label="Ghi chú câu ' + (i + 1) + '" placeholder="Ghi chú (không bắt buộc)" value="' + esc(s.note) + '"></div>';
      }).join("") +
      '<div class="row"><button class="btn good big" type="button" id="luu-bai">' + ICON.save + (d.id ? "Lưu thay đổi" : "Lưu bài" + (parts > 1 && d.sents.length > 25 ? " (" + parts + " phần)" : "")) + "</button></div></div>";
    $$("[data-vi]", box).forEach((inp) => inp.oninput = () => { d.sents[+inp.dataset.vi].vi = inp.value; });
    $$("[data-note]", box).forEach((inp) => inp.oninput = () => { d.sents[+inp.dataset.note].note = inp.value; });
    $$("[data-sayd]", box).forEach((b) => b.onclick = () => TTS.speak(d.sents[+b.dataset.sayd].en));
    $("#luu-bai", box).onclick = () => saveDraft(root);
  }

  function autoVocab(sents) {
    const seen = new Set(), v = [];
    sents.forEach((s) => PhienAm.tokens(s.en).forEach((w) => {
      const c = PhienAm.clean(w);
      if (c.length < 6 || seen.has(c)) return;
      seen.add(c);
      const info = PhienAm.lookup(c);
      if (info && !info.guess && info.vi) v.push([c, info.vi]);
    }));
    return v.slice(0, 10);
  }

  function saveDraft(root) {
    const d = draft;
    const err = $("#loi-nhap", root);
    let name = (d.name || "").trim();
    if (!name) name = "Bài của tôi " + fmtDate(today());
    if (!d.sents || !d.sents.length) { err.hidden = false; err.textContent = "Chưa có câu nào để lưu. Hãy bấm \"Tách câu\" trước."; return; }
    const g = +d.group || 6;
    const mkLesson = (id, title, sents) => ({
      id: id, g: g, lv: "Tự nhập", t: title, te: "", custom: true, created: today(),
      d: "Bài tự nhập, " + sents.length + " câu.",
      s: sents.map((s) => [s.en, (s.vi || "").trim()].concat(s.note && s.note.trim() ? [s.note.trim()] : [])),
      v: autoVocab(sents), q: []
    });
    let firstId;
    if (d.id) {
      const i = S.custom.findIndex((x) => x.id === d.id);
      const l = mkLesson(d.id, name, d.sents);
      if (i >= 0) S.custom[i] = l; else S.custom.push(l);
      const p = S.progress[d.id];
      if (p) { p.seen = p.seen.filter((x) => x < l.s.length); p.done = p.seen.length >= l.s.length; }
      firstId = d.id;
    } else {
      const base = "my-" + Date.now();
      if (d.sents.length > 25) {
        for (let k = 0, part = 1; k < d.sents.length; k += 20, part++) {
          const id = base + "-" + part;
          S.custom.push(mkLesson(id, name + " (phần " + part + ")", d.sents.slice(k, k + 20)));
          if (part === 1) firstId = id;
        }
      } else { S.custom.push(mkLesson(base, name, d.sents)); firstId = base; }
    }
    Store.save();
    draft = null; khoView = "list";
    toast("Đã lưu bài vào kho cá nhân.");
    S.settings.group = 6;
    openLesson(firstId);
  }

  /* ======================= 10. TAB SỔ TỪ & SAO LƯU ======================= */
  let flashIdx = 0, flashBack = false, flashQueue = [];
  function renderSo() {
    const root = $("#tab-so");
    const total = S.words.length;
    const known = S.words.filter((w) => w.status === "known").length;
    const view = S.settings.soView;
    root.innerHTML =
      '<div class="stack"><h1>Sổ từ của tôi</h1>' +
      '<div class="stats"><div class="stat"><b>' + total + '</b><span>từ đã lưu</span></div><div class="stat"><b>' + known + '</b><span>đã thuộc</span></div><div class="stat"><b>' + (total - known) + "</b><span>cần ôn lại</span></div></div>" +
      '<div class="muted">Bạn đã thuộc ' + known + "/" + total + " từ.</div>" +
      '<div class="seg" role="group" aria-label="Chọn việc">' +
      '<button type="button" data-so="list" aria-pressed="' + (view === "list") + '">Danh sách từ</button>' +
      '<button type="button" data-so="flash" aria-pressed="' + (view === "flash") + '">Ôn bằng thẻ</button>' +
      '<button type="button" data-so="backup" aria-pressed="' + (view === "backup") + '">Sao lưu & dữ liệu</button></div>' +
      '<div id="so-noi-dung"></div></div>';
    $$("[data-so]", root).forEach((b) => b.onclick = () => { S.settings.soView = b.dataset.so; if (b.dataset.so === "flash") buildFlashQueue(); Store.save(); renderSo(); });
    const box = $("#so-noi-dung", root);
    if (view === "flash") { if (!flashQueue.length) buildFlashQueue(); renderFlash(box); }
    else if (view === "backup") renderBackup(box);
    else renderWordList(box);
    renderHeader();
  }

  let searchText = "";
  function renderWordList(box) {
    const f = S.settings.filter;
    box.innerHTML =
      '<div class="stack"><div class="field"><label for="tim-tu">Tìm từ</label><input type="search" id="tim-tu" placeholder="Gõ từ tiếng Anh hoặc nghĩa tiếng Việt" value="' + esc(searchText) + '"></div>' +
      '<div class="chips" role="group" aria-label="Lọc từ">' +
      [["all", "Tất cả"], ["review", "Cần ôn lại"], ["known", "Đã thuộc"]].map((x) => '<button type="button" data-f="' + x[0] + '" aria-pressed="' + (f === x[0]) + '">' + x[1] + "</button>").join("") +
      '</div><div class="word-list" id="ds-tu"></div></div>';
    const search = $("#tim-tu", box);
    search.oninput = () => { searchText = search.value; fillWords(); };
    $$("[data-f]", box).forEach((b) => b.onclick = () => { S.settings.filter = b.dataset.f; Store.save(); renderWordList(box); });
    fillWords();
  }
  function fillWords() {
    const list = $("#ds-tu");
    if (!list) return;
    const q = searchText.trim().toLowerCase();
    const f = S.settings.filter;
    const items = S.words.filter((w) => (f === "all" || w.status === f) && (!q || (w.w + " " + (w.vi || "")).toLowerCase().indexOf(q) >= 0));
    if (!S.words.length) { list.innerHTML = '<div class="empty">Sổ từ đang trống.<br>Khi học, bấm vào một từ trong câu rồi chọn "Lưu vào sổ từ".</div>'; return; }
    if (!items.length) { list.innerHTML = '<div class="empty">Không tìm thấy từ phù hợp.</div>'; return; }
    list.innerHTML = items.map((w) =>
      '<div class="word-item" data-id="' + esc(w.id) + '">' +
      '<div class="wi-head"><span class="wi-word" lang="en">' + esc(w.w) + '</span><span class="chip ' + (w.status === "known" ? "lv-de" : "lv-tb") + '">' + (w.status === "known" ? "Đã thuộc" : "Cần ôn lại") + "</span></div>" +
      '<div class="wi-pa">' + esc([w.ipa, w.viet].filter(Boolean).join(" · ")) + "</div>" +
      '<div class="wi-mean">' + (w.vi ? esc(w.vi) : '<span class="muted">(chưa có nghĩa — bấm Sửa để thêm)</span>') + "</div>" +
      (w.ex ? '<div class="wi-ex" lang="en">' + esc(w.ex) + "</div>" : "") +
      '<div class="wi-src">' + (w.src ? "Bài: " + esc(w.src) + " · " : "") + "Ngày lưu: " + esc(fmtDate(w.date)) + "</div>" +
      '<div class="row"><button class="btn soft small" type="button" data-act="say">' + ICON.sound + "Nghe từ</button>" +
      (w.ex ? '<button class="btn soft small" type="button" data-act="sayex">' + ICON.sound + "Nghe ví dụ</button>" : "") +
      '<button class="btn ghost small" type="button" data-act="toggle">' + (w.status === "known" ? ICON.redo + "Cần ôn lại" : ICON.check + "Đã thuộc") + "</button>" +
      '<button class="btn ghost small" type="button" data-act="edit">' + ICON.edit + "Sửa</button>" +
      '<button class="btn danger small" type="button" data-act="del">' + ICON.trash + "Xóa</button></div></div>"
    ).join("");
    $$(".word-item", list).forEach((el) => {
      const w = S.words.find((x) => x.id === el.dataset.id);
      $$("[data-act]", el).forEach((b) => b.onclick = async () => {
        const a = b.dataset.act;
        if (a === "say") TTS.speak(w.w, "cham");
        if (a === "sayex") TTS.speak(w.ex);
        if (a === "toggle") { w.status = w.status === "known" ? "review" : "known"; Store.save(); renderSo(); }
        if (a === "edit") editWord(w);
        if (a === "del") {
          const ok = await ask("Xóa từ này?", "Từ \"" + w.w + "\" sẽ bị xóa khỏi sổ từ.", "Xóa từ", true);
          if (ok) { S.words = S.words.filter((x) => x.id !== w.id); Store.save(); renderSo(); }
        }
      });
    });
  }
  function editWord(w) {
    openDialog(
      '<h2 id="hop-thoai-tieu-de">Sửa từ</h2>' +
      '<div class="field"><label for="sua-tu">Từ / cụm từ tiếng Anh</label><input type="text" id="sua-tu" value="' + esc(w.w) + '"></div>' +
      '<div class="field"><label for="sua-nghia">Nghĩa tiếng Việt</label><input type="text" id="sua-nghia" value="' + esc(w.vi) + '" data-autofocus></div>' +
      '<div class="field"><label for="sua-vd">Câu ví dụ</label><input type="text" id="sua-vd" value="' + esc(w.ex) + '"></div>' +
      '<div class="row"><button class="btn" type="button" id="sua-luu">' + ICON.save + 'Lưu</button><button class="btn soft" type="button" id="sua-huy">Hủy</button></div>',
      (root) => {
        $("#sua-huy", root).onclick = () => closeDialog();
        $("#sua-luu", root).onclick = () => {
          const nw = $("#sua-tu", root).value.trim();
          if (nw && nw !== w.w) { w.w = nw; const pi = phraseInfo(nw); w.ipa = pi.ipa; w.viet = pi.viet; }
          w.vi = $("#sua-nghia", root).value.trim();
          w.ex = $("#sua-vd", root).value.trim();
          Store.save(); closeDialog(); renderSo(); toast("Đã lưu thay đổi.");
        };
      }
    );
  }

  function buildFlashQueue() {
    const review = S.words.filter((w) => w.status !== "known");
    const known = S.words.filter((w) => w.status === "known");
    flashQueue = review.concat(known).map((w) => w.id);
    flashIdx = 0; flashBack = false;
  }
  function renderFlash(box) {
    flashQueue = flashQueue.filter((id) => S.words.some((w) => w.id === id));
    if (!S.words.length) { box.innerHTML = '<div class="empty">Chưa có từ nào để ôn.<br>Hãy lưu vài từ khi học bài nhé.</div>'; return; }
    if (flashIdx >= flashQueue.length) {
      const known = S.words.filter((w) => w.status === "known").length;
      box.innerHTML = '<div class="card stack" style="text-align:center"><h2>Bạn đã ôn hết lượt!</h2><p class="muted" style="margin:0">Đã thuộc ' + known + "/" + S.words.length + ' từ.</p><div><button class="btn big" type="button" id="on-lai">' + ICON.redo + "Ôn lại từ đầu</button></div></div>";
      $("#on-lai", box).onclick = () => { buildFlashQueue(); renderFlash(box); };
      return;
    }
    const w = S.words.find((x) => x.id === flashQueue[flashIdx]);
    box.innerHTML =
      '<div class="stack"><div class="counter"><span>Thẻ ' + (flashIdx + 1) + " / " + flashQueue.length + '</span><div class="bar"><span style="width:' + Math.round(((flashIdx + 1) / flashQueue.length) * 100) + '%"></span></div>' +
      '<span class="chip ' + (w.status === "known" ? "lv-de" : "lv-tb") + '">' + (w.status === "known" ? "Đã thuộc" : "Cần ôn lại") + "</span></div>" +
      '<div class="flash" aria-live="polite">' +
      (flashBack
        ? '<div class="f-back"><div class="f-word" lang="en">' + esc(w.w) + '</div><div class="f-mean">' + (w.vi ? esc(w.vi) : '<span class="muted">(chưa có nghĩa)</span>') + '</div><div class="f-pa">' + esc([w.ipa, w.viet].filter(Boolean).join(" · ")) + "</div>" + (w.ex ? '<div class="f-ex" lang="en">' + esc(w.ex) + "</div>" : "") + "</div>"
        : '<div><div class="f-word" lang="en">' + esc(w.w) + '</div><p class="muted">Nhớ nghĩa của từ này không? Bấm "Lật thẻ" để xem.</p></div>') +
      "</div>" +
      '<div class="row"><button class="btn soft" type="button" id="fc-nghe">' + ICON.sound + "Nghe từ</button>" +
      (w.ex ? '<button class="btn soft" type="button" id="fc-nghe-vd">' + ICON.sound + "Nghe ví dụ</button>" : "") +
      '<button class="btn" type="button" id="fc-lat">' + ICON.flip + (flashBack ? "Xem mặt trước" : "Lật thẻ") + "</button></div>" +
      '<div class="big-actions"><button class="btn danger big" type="button" id="fc-on">' + ICON.redo + 'Cần ôn lại</button><button class="btn good big" type="button" id="fc-thuoc">' + ICON.check + "Đã thuộc</button></div></div>";
    $("#fc-nghe", box).onclick = () => TTS.speak(w.w, "cham");
    const vd = $("#fc-nghe-vd", box); if (vd) vd.onclick = () => TTS.speak(w.ex);
    $("#fc-lat", box).onclick = () => { flashBack = !flashBack; renderFlash(box); };
    const next = (status) => { w.status = status; Store.save(); flashIdx++; flashBack = false; renderSo(); };
    $("#fc-on", box).onclick = () => next("review");
    $("#fc-thuoc", box).onclick = () => next("known");
  }

  // ----- Sao lưu -----
  let downloadsCap = null;
  function backupData() {
    return { app: "luyen-tieng-anh-moi-ngay", version: 1, exported: new Date().toISOString(), data: S };
  }
  function renderBackup(box) {
    const counts = "Bài tự nhập: " + S.custom.length + " · Từ trong sổ: " + S.words.length + " · Câu đã luyện nói: " + Object.keys(S.speak).length + " · Bài đã học xong: " + Object.values(S.progress).filter((p) => p && p.done).length;
    box.innerHTML =
      '<div class="stack">' +
      '<div class="card stack"><h2>Xuất sao lưu</h2><p class="muted" style="margin:0">Tải về một tệp JSON chứa: bài tự nhập, sổ từ, tiến độ, kết quả luyện nói và cài đặt. Nên làm mỗi tuần một lần.</p>' +
      '<div class="small-text">' + esc(counts) + "</div>" +
      '<div class="row"><button class="btn big" type="button" id="xuat">' + ICON.down + 'Xuất sao lưu</button></div>' +
      '<div id="xuat-du-phong" hidden class="stack"><p class="notice info" style="margin:0">Nếu trình duyệt không cho tải tệp, hãy bấm "Sao chép" rồi dán vào Notepad và lưu với tên <b>sao-luu-tieng-anh.json</b>.</p>' +
      '<textarea id="xuat-van-ban" readonly aria-label="Nội dung sao lưu"></textarea><div><button class="btn soft" type="button" id="sao-chep">Sao chép</button></div></div></div>' +
      '<div class="card stack"><h2>Nhập sao lưu</h2><p class="muted" style="margin:0">Chọn tệp JSON đã xuất trước đây để khôi phục. Dữ liệu hiện tại trên máy này sẽ được thay bằng dữ liệu trong tệp.</p>' +
      '<div class="field"><label for="chon-tep">Chọn tệp sao lưu (.json)</label><input type="file" id="chon-tep" accept=".json,application/json"></div>' +
      '<details class="box"><summary>Hoặc dán nội dung sao lưu</summary><div class="stack" style="margin-top:10px"><textarea id="dan-sao-luu" aria-label="Dán nội dung sao lưu" placeholder="Dán nội dung tệp JSON vào đây"></textarea><div><button class="btn soft" type="button" id="nhap-tu-chu">' + ICON.up + "Nhập từ nội dung đã dán</button></div></div></details>" +
      '<div id="loi-sao-luu" class="notice warn" hidden></div></div>' +
      '<div class="card stack"><h2>Xóa dữ liệu cá nhân trên máy này</h2><p class="muted" style="margin:0">Xóa sổ từ, bài tự nhập, tiến độ và lịch sử luyện nói. ' + SAMPLE.length + ' bài mẫu gốc vẫn giữ nguyên. Nên xuất sao lưu trước khi xóa.</p>' +
      '<div><button class="btn danger" type="button" id="xoa-du-lieu">' + ICON.trash + "Xóa dữ liệu cá nhân trên máy này</button></div></div>" +
      '<div class="card flat small-text"><b>Về quyền riêng tư:</b> mọi dữ liệu chỉ lưu trong trình duyệt trên máy này (localStorage), không gửi đi đâu. Riêng khi luyện nói, giọng nói được dịch vụ nhận giọng nói (của Claude hoặc của trình duyệt) chuyển thành chữ; ứng dụng chỉ nhận chữ và không lưu âm thanh.</div>' +
      "</div>";
    $("#xuat", box).onclick = () => exportBackup(box);
    $("#chon-tep", box).onchange = (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      if (f.size > 20 * 1024 * 1024) { showBackupError(box, "Tệp quá lớn (trên 20 MB). Đây có lẽ không phải tệp sao lưu của ứng dụng."); return; }
      const rd = new FileReader();
      rd.onload = () => importBackup(String(rd.result || ""), box);
      rd.onerror = () => showBackupError(box, "Không đọc được tệp. Hãy chọn lại tệp khác.");
      rd.readAsText(f);
      e.target.value = "";
    };
    $("#nhap-tu-chu", box).onclick = () => importBackup($("#dan-sao-luu", box).value, box);
    $("#xoa-du-lieu", box).onclick = async () => {
      const ok = await ask("Xóa dữ liệu cá nhân?", "Sổ từ (" + S.words.length + " từ), bài tự nhập (" + S.custom.length + " bài), tiến độ và lịch sử luyện nói sẽ bị xóa khỏi máy này. " + SAMPLE.length + " bài mẫu vẫn còn. Việc này không hoàn tác được.", "Xóa dữ liệu", true);
      if (!ok) return;
      const keep = S.settings;
      S = DEFAULTS();
      S.settings.theme = keep.theme; S.settings.rate = keep.rate; S.settings.voice = keep.voice; S.settings.tab = "so"; S.settings.soView = "backup";
      flashQueue = [];
      Store.save(); toast("Đã xóa dữ liệu cá nhân."); renderSo();
    };
  }
  function showBackupError(box, msg) { const e = $("#loi-sao-luu", box); e.hidden = false; e.textContent = msg; }
  function exportBackup(box) {
    const json = JSON.stringify(backupData(), null, 2);
    const name = "sao-luu-tieng-anh-" + today() + ".json";
    const showFallback = () => {
      $("#xuat-du-phong", box).hidden = false;
      $("#xuat-van-ban", box).value = json;
      $("#sao-chep", box).onclick = () => {
        const ta = $("#xuat-van-ban", box);
        const done = () => toast("Đã sao chép. Hãy dán vào Notepad và lưu lại.");
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(json).then(done).catch(() => { ta.select(); toast("Hãy nhấn Ctrl+C để sao chép phần đã chọn."); });
        else { ta.select(); toast("Hãy nhấn Ctrl+C để sao chép phần đã chọn."); }
      };
    };
    if (downloadsCap) {
      downloadsCap.save({ filename: name, data: json }).then(() => toast("Đã gửi tệp sao lưu để tải về.")).catch(() => { toast("Chưa tải được tệp. Bạn có thể sao chép nội dung bên dưới."); showFallback(); });
      return;
    }
    try {
      const blob = new Blob([json], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    } catch (e) { /* bỏ qua, dùng cách dự phòng */ }
    showFallback();
    toast("Nếu không thấy tệp tải về, hãy dùng nút Sao chép bên dưới.");
  }
  async function importBackup(text, box) {
    $("#loi-sao-luu", box).hidden = true;
    if (!String(text).trim()) { showBackupError(box, "Nội dung trống. Hãy chọn tệp hoặc dán nội dung sao lưu."); return; }
    let obj;
    try { obj = JSON.parse(text); } catch (e) { showBackupError(box, "Tệp không đúng định dạng JSON. Hãy chọn đúng tệp sao lưu do ứng dụng này xuất ra."); return; }
    const data = obj && obj.data ? obj.data : obj;
    if (!data || typeof data !== "object" || (!Array.isArray(data.words) && !Array.isArray(data.custom) && !data.progress)) {
      showBackupError(box, "Tệp không phải sao lưu của ứng dụng này (thiếu sổ từ, bài học hoặc tiến độ).");
      return;
    }
    const nd = Store.normalize(data);
    const ok = await ask("Khôi phục dữ liệu?",
      "Tệp có " + nd.words.length + " từ, " + nd.custom.length + " bài tự nhập, " + Object.keys(nd.speak).length + " câu đã luyện. Dữ liệu hiện tại trên máy này (" + S.words.length + " từ, " + S.custom.length + " bài tự nhập) sẽ bị ghi đè.",
      "Khôi phục", true);
    if (!ok) return;
    S = nd;
    if (!getLesson(S.cur.lesson)) S.cur = { lesson: SAMPLE[0].id, idx: 0 };
    S.settings.tab = "so"; S.settings.soView = "backup";
    flashQueue = [];
    Store.save(); renderHeader(); renderSo();
    toast("Đã khôi phục dữ liệu từ sao lưu.");
  }

  /* ======================= 11. KHỞI ĐỘNG ======================= */
  function init() {
    Store.load();
    showStorageWarning();
    if (!getLesson(S.cur.lesson)) S.cur = { lesson: SAMPLE[0].id, idx: 0 };
    $("#tab-btn-hoc").innerHTML = ICON.book + "<span class=\"t-long\">Học & Luyện nói</span><span class=\"t-short\">Học & Nói</span>";
    $("#tab-btn-kho").innerHTML = ICON.list + "<span class=\"t-long\">Kho bài & Nhập liệu</span><span class=\"t-short\">Kho bài</span>";
    $("#tab-btn-so").innerHTML = ICON.note + "<span class=\"t-long\">Sổ từ & Sao lưu</span><span class=\"t-short\">Sổ từ</span>";
    $$(".tab").forEach((b) => b.onclick = () => setTab(b.dataset.tab));
    $("#nut-giao-dien").onclick = () => { S.settings.theme = S.settings.theme === "dark" ? "light" : "dark"; Store.save(); renderHeader(); };
    if (TTS.ok) {
      TTS.loadVoices();
      try { window.speechSynthesis.onvoiceschanged = TTS.loadVoices; } catch (e) { /* bỏ qua */ }
      setTimeout(TTS.loadVoices, 800);
    }
    document.addEventListener("keydown", (e) => {
      if (!$("#hop-thoai").hidden) return;
      const tag = (e.target && e.target.tagName) || "";
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag) || (e.target && e.target.isContentEditable)) return;
      if (S.settings.tab !== "hoc") return;
      if (e.code === "Space" || e.key === " ") { e.preventDefault(); TTS.speak(curLesson().s[S.cur.idx][0]); }
      else if (e.key === "ArrowRight" && S.settings.mode === "cau") goSentence(1);
      else if (e.key === "ArrowLeft" && S.settings.mode === "cau") goSentence(-1);
    });
    renderHeader();
    setTab(["hoc", "kho", "so"].indexOf(S.settings.tab) >= 0 ? S.settings.tab : "hoc");
    Mic.init();
    if (window.claude && typeof window.claude.use === "function") {
      Promise.resolve(window.claude.use("downloads")).then((d) => { downloadsCap = d || null; }).catch(() => { downloadsCap = null; });
    }
    // Lưu lần cuối khi đóng trang
    window.addEventListener("pagehide", () => Store.save());
  }

  // Cho phép kiểm thử tự động gọi các hàm thuần (không ảnh hưởng người dùng)
  window.__kiemThu = { scoreSpeech: scoreSpeech, normalizeWords: normalizeWords, splitSentences: splitSentences };

  try { init(); }
  catch (e) {
    document.getElementById("noi-dung").innerHTML = '<div class="notice warn">Ứng dụng gặp lỗi khi mở: ' + esc(e && e.message) + '. Hãy tải lại trang. Nếu vẫn lỗi, hãy dùng trình duyệt Chrome hoặc Edge mới nhất.</div>';
  }
}
