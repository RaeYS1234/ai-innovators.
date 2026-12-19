// ============ AI INNOVATORS — Hearts (lives) + Pro ============
// Free kids get 5 hearts that carry across lessons. Each wrong answer
// costs 1 heart. 1 heart comes back every 4 hours (up to 5).
// Finishing a lesson with zero mistakes earns 1 heart back.
// Pro kids have unlimited hearts.
//
// SAFETY SWITCH: this only turns on when testing on your own computer
// (localhost) or when localStorage "aii_hearts_beta" is "1".
// The live site keeps the old 3-hearts-per-lesson system until we
// flip LIVE_ENABLED to true.
(function () {
  const LIVE_ENABLED = false;
  const MAX = 5;
  const REFILL_MS = 4 * 60 * 60 * 1000; // 4 hours per heart

  function enabled() {
    try {
      if (LIVE_ENABLED) return true;
      const h = location.hostname;
      if (h === "localhost" || h === "127.0.0.1") return true;
      if (localStorage.getItem("aii_hearts_beta") === "1") return true;
      // Accounts given Pro in Firebase (like the test account) get Pro features
      // early, so we can test on real phones before Pro launches for everyone.
      return serverPro();
    } catch (e) { return false; }
  }
  function serverPro() {
    try {
      const info = JSON.parse(localStorage.getItem("aii_pro") || "null");
      const user = JSON.parse(localStorage.getItem("aii_user") || "null");
      if (!info || !info.pro || !user || info.uid !== user.firebaseUid) return false;
      if (info.expiresAt && info.expiresAt < Date.now()) return false;
      return true;
    } catch (e) { return false; }
  }

  function getUser() {
    try { return JSON.parse(localStorage.getItem("aii_user") || "null"); } catch (e) { return null; }
  }
  function saveUser(user) {
    try {
      localStorage.setItem("aii_user", JSON.stringify(user));
      if (window.aiiSyncPush) window.aiiSyncPush();
    } catch (e) {}
  }

  // Pro comes from the server (entitlements/{uid}, read by sync.js and
  // saved as "aii_pro"). The TEST switch only works on your own computer.
  function isLocalhost() {
    try { return location.hostname === "localhost" || location.hostname === "127.0.0.1"; } catch (e) { return false; }
  }
  function isPro() {
    try {
      if (isLocalhost() && localStorage.getItem("aii_test_pro") === "1") return true;
      return serverPro();
    } catch (e) { return false; }
  }
  function setTestPro(on) {
    if (!isLocalhost()) return;
    try { on ? localStorage.setItem("aii_test_pro", "1") : localStorage.removeItem("aii_test_pro"); } catch (e) {}
  }

  // Work out current hearts, adding any that refilled while away
  function refill(user) {
    const now = Date.now();
    let lives = user.lives;
    if (!lives || typeof lives.count !== "number") lives = { count: MAX, updatedAt: now };
    if (lives.count >= MAX) {
      lives = { count: MAX, updatedAt: now };
    } else {
      const gained = Math.floor((now - lives.updatedAt) / REFILL_MS);
      if (gained > 0) {
        lives.count = Math.min(MAX, lives.count + gained);
        lives.updatedAt = lives.count >= MAX ? now : lives.updatedAt + gained * REFILL_MS;
      }
    }
    user.lives = lives;
    return lives;
  }

  function get() {
    if (isPro()) return { count: Infinity, max: MAX, msUntilNext: 0, pro: true };
    const user = getUser();
    if (!user) return { count: MAX, max: MAX, msUntilNext: 0, pro: false };
    const lives = refill(user);
    saveUser(user);
    const msUntilNext = lives.count >= MAX ? 0 : Math.max(0, lives.updatedAt + REFILL_MS - Date.now());
    return { count: lives.count, max: MAX, msUntilNext, pro: false };
  }

  function change(delta) {
    if (isPro()) return get();
    const user = getUser();
    if (!user) return get();
    const lives = refill(user);
    const wasFull = lives.count >= MAX;
    lives.count = Math.max(0, Math.min(MAX, lives.count + delta));
    if (delta < 0 && wasFull) lives.updatedAt = Date.now(); // refill timer starts now
    saveUser(user);
    return get();
  }

  function formatWait(ms) {
    const mins = Math.ceil(ms / 60000);
    const h = Math.floor(mins / 60), m = mins % 60;
    if (h && m) return h + "h " + m + "m";
    if (h) return h + "h";
    return m + "m";
  }

  // Helper for lesson pages that have their own built-in engine
  // (Business 101 lessons 1 and 1-2). Same rules as lesson-engine.js.
  function lessonHelper(lessonId, goBack) {
    const api = { practice: false };
    function completed() {
      const u = getUser() || {};
      return (u.completedLessons || []).includes(lessonId);
    }
    api.beforeStart = function () {
      if (!enabled() || isPro() || api.practice) return true;
      if (get().count > 0) return true;
      if (completed()) { api.practice = true; return true; }
      return false;
    };
    api.wrong = function () { if (enabled() && !isPro() && !api.practice) change(-1); };
    api.isOut = function (local) {
      if (!enabled()) return local <= 0;
      if (isPro()) return false;
      if (api.practice) return local <= 0;
      return get().count <= 0;
    };
    api.label = function (local) {
      if (!enabled()) return local;
      if (isPro()) return "\u221E";
      if (api.practice) return "Practice";
      return get().count;
    };
    api.finish = function (local) {
      if (!enabled()) return local;
      if (!isPro() && local === 3) change(1);
      api.practice = false;
      const st = get();
      return st.pro ? "\u221E" : st.count;
    };
    api.reset = function () {
      const scr = document.getElementById("screen-gameover");
      const box = document.getElementById("heartsOutBox");
      if (box) box.remove();
      if (scr) Array.from(scr.children).forEach(el => { el.style.display = ""; });
    };
    // Returns true if it drew the new "Out of Hearts" screen
    api.showOut = function (restart) {
      if (!enabled() || api.practice) return false;
      const scr = document.getElementById("screen-gameover");
      if (!scr) return false;
      const st = get();
      let box = document.getElementById("heartsOutBox");
      if (!box) {
        box = document.createElement("div");
        box.id = "heartsOutBox";
        box.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:12px;margin-top:8px;";
        scr.appendChild(box);
      }
      Array.from(scr.children).forEach(el => { if (el !== box && el.id !== "gameoverMascot") el.style.display = "none"; });
      const canPractice = completed();
      box.innerHTML =
        '<h1 class="complete-title" style="color:#b91c1c;">Out of Hearts!</h1>' +
        '<p class="complete-subtitle">Your next heart comes back in <b>' + formatWait(st.msUntilNext) + '</b>.<br>' +
        'Tip: finish any lesson with zero mistakes to earn a heart back!</p>' +
        '<button class="btn go" id="goProBtn" style="background:#f59e0b;box-shadow:0 4px 0 #d97706;">&#11088; Get Unlimited Hearts</button>' +
        (canPractice ? '<button class="btn" id="practiceBtn">Practice This Lesson</button>' : '') +
        '<button class="btn ghost" id="outBackBtn">Back to Course</button>';
      document.getElementById("goProBtn").onclick = function () {
        window.location.href = "pro.html?from=" + encodeURIComponent(window.location.pathname);
      };
      document.getElementById("outBackBtn").onclick = goBack;
      if (canPractice) document.getElementById("practiceBtn").onclick = function () { api.practice = true; api.reset(); restart(); };
      return true;
    };
    return api;
  }

  window.AIIHearts = {
    MAX, enabled, isPro, setTestPro, get, formatWait, lessonHelper,
    lose: function () { return change(-1); },
    gain: function (n) { return change(n || 1); },
    // Testing helper: set hearts to any number
    _setForTest: function (n) { const u = getUser(); if (!u) return; u.lives = { count: n, updatedAt: Date.now() }; saveUser(u); }
  };
})();
