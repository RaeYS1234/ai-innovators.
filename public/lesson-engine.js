// ============ AI INNOVATORS — Shared Lesson Engine ============
// Each lesson HTML file calls runLesson(config) to set everything up.

// Auto-load the hearts/Pro module (5 hearts that carry across lessons)
(function() {
  if (!window.AIIHearts && !document.querySelector('script[src*="hearts.js"]')) {
    var s = document.createElement("script");
    s.src = "hearts.js";
    document.head.appendChild(s);
  }
})();

// Auto-load printable worksheets (Pro)
(function() {
  if (!window.AIIWorksheet && !document.querySelector('script[src*="worksheet.js"]')) {
    var s = document.createElement("script");
    s.src = "worksheet.js";
    document.head.appendChild(s);
  }
})();

// Auto-load the sound module so every lesson gets cute sound effects
(function() {
  if (!window.AIISound && !document.querySelector('script[src*="sound.js"]')) {
    var s = document.createElement("script");
    s.src = "sound.js";
    document.head.appendChild(s);
  }
})();

// Auto-load the badge registry so every lesson can check/award real achievement badges
(function() {
  if (!window.AII_BADGES && !document.querySelector('script[src*="badges.js"]')) {
    var b = document.createElement("script");
    b.src = "badges.js";
    document.head.appendChild(b);
  }
})();

// Auto-load cross-device sync so progress saved here reaches the cloud too
(function() {
  if (!window.aiiSyncPush && !document.querySelector('script[src*="sync.js"]')) {
    var y = document.createElement("script");
    y.src = "sync.js";
    document.head.appendChild(y);
  }
})();

(function() {
  // ---- Nova Mascot SVG ----
  function novaSVG(mood) {
    const eyes = mood === "sad"
      ? `<path d="M 100 130 Q 110 122 120 130" stroke="#1a1a2e" stroke-width="5" fill="none" stroke-linecap="round"/>
         <path d="M 180 130 Q 190 122 200 130" stroke="#1a1a2e" stroke-width="5" fill="none" stroke-linecap="round"/>`
      : mood === "cheer"
      ? `<path d="M 95 125 Q 110 110 125 125" stroke="#1a1a2e" stroke-width="6" fill="none" stroke-linecap="round"/>
         <path d="M 175 125 Q 190 110 205 125" stroke="#1a1a2e" stroke-width="6" fill="none" stroke-linecap="round"/>`
      : `<ellipse cx="110" cy="128" rx="16" ry="22" fill="#1a1a2e"/>
         <ellipse cx="190" cy="128" rx="16" ry="22" fill="#1a1a2e"/>
         <circle cx="116" cy="120" r="6" fill="white"/>
         <circle cx="105" cy="135" r="3" fill="white"/>
         <circle cx="196" cy="120" r="6" fill="white"/>
         <circle cx="185" cy="135" r="3" fill="white"/>`;
    const mouth = mood === "sad"
      ? `<path d="M 138 175 Q 150 165 162 175" stroke="#1a1a2e" stroke-width="4" fill="none" stroke-linecap="round"/>`
      : mood === "cheer"
      ? `<path d="M 125 165 Q 150 195 175 165 Q 165 185 150 188 Q 135 185 125 165 Z" fill="#1a1a2e"/>
         <path d="M 130 168 Q 150 188 170 168 Q 162 184 150 186 Q 138 184 130 168 Z" fill="#fda4af"/>`
      : `<path d="M 138 168 Q 150 178 162 168" stroke="#1a1a2e" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    return `<svg viewBox="0 0 300 320" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;">
      <defs><radialGradient id="nGlare-${mood}" cx="30%" cy="25%"><stop offset="0%" stop-color="white" stop-opacity="0.7"/><stop offset="100%" stop-color="white" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="125" cy="295" rx="22" ry="13" fill="#0ea5e9" stroke="#0284c7" stroke-width="3"/>
      <ellipse cx="175" cy="295" rx="22" ry="13" fill="#0ea5e9" stroke="#0284c7" stroke-width="3"/>
      <ellipse cx="150" cy="245" rx="78" ry="55" fill="white"/>
      <ellipse cx="150" cy="245" rx="78" ry="55" fill="none" stroke="#bae6fd" stroke-width="4"/>
      <ellipse cx="78" cy="240" rx="18" ry="22" fill="white" stroke="#bae6fd" stroke-width="4"/>
      <ellipse cx="222" cy="240" rx="18" ry="22" fill="white" stroke="#bae6fd" stroke-width="4"/>
      <circle cx="72" cy="262" r="20" fill="#0ea5e9" stroke="#0284c7" stroke-width="3"/>
      <circle cx="228" cy="262" r="20" fill="#0ea5e9" stroke="#0284c7" stroke-width="3"/>
      <circle cx="150" cy="248" r="20" fill="#fbbf24" stroke="#d97706" stroke-width="3"/>
      <text x="150" y="256" font-size="18" fill="white" text-anchor="middle" font-weight="900" font-family="sans-serif">AI</text>
      <ellipse cx="150" cy="195" rx="85" ry="14" fill="#0ea5e9"/>
      <ellipse cx="150" cy="192" rx="85" ry="10" fill="#38bdf8"/>
      <circle cx="150" cy="125" r="85" fill="white"/>
      <circle cx="150" cy="125" r="85" fill="none" stroke="#bae6fd" stroke-width="4"/>
      <ellipse cx="92" cy="155" rx="14" ry="9" fill="#fda4af" opacity="0.75"/>
      <ellipse cx="208" cy="155" rx="14" ry="9" fill="#fda4af" opacity="0.75"/>
      ${eyes}${mouth}
      <circle cx="150" cy="125" r="95" fill="#bae6fd" opacity="0.18"/>
      <circle cx="150" cy="125" r="95" fill="url(#nGlare-${mood})"/>
      <circle cx="150" cy="125" r="95" fill="none" stroke="#0ea5e9" stroke-width="5"/>
      <ellipse cx="105" cy="80" rx="18" ry="28" fill="white" opacity="0.7"/>
      <line x1="150" y1="30" x2="150" y2="12" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
      <polygon points="150,0 157,14 173,14 160,24 166,40 150,30 134,40 140,24 127,14 143,14" fill="#fbbf24" stroke="#d97706" stroke-width="2"/>
    </svg>`;
  }
  function setMascot(id, mood) { const el = document.getElementById(id); if (el) el.innerHTML = novaSVG(mood); }

  // ---- Default Badge Icons ----
  const DEFAULT_BADGES = {
    starter: `<svg viewBox="0 0 64 64"><path d="M32 6 C 22 14 16 24 16 36 L 16 46 L 22 42 L 22 50 L 32 46 L 42 50 L 42 42 L 48 46 L 48 36 C 48 24 42 14 32 6 Z" fill="#fbbf24" stroke="#d97706" stroke-width="2.5" stroke-linejoin="round"/><circle cx="32" cy="28" r="6" fill="white" stroke="#d97706" stroke-width="2"/><circle cx="32" cy="28" r="3" fill="#0ea5e9"/></svg>`,
    money: `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/><text x="32" y="42" font-size="32" fill="white" text-anchor="middle" font-weight="900" font-family="sans-serif">$</text></svg>`,
    star: `<svg viewBox="0 0 64 64"><polygon points="32,4 38,24 58,28 42,40 48,60 32,48 16,60 22,40 6,28 26,24" fill="#fbbf24" stroke="#d97706" stroke-width="2"/></svg>`,
    perfect: `<svg viewBox="0 0 64 64"><path d="M20 8 L 44 8 L 44 28 C 44 36 38 42 32 42 C 26 42 20 36 20 28 Z" fill="#fbbf24" stroke="#d97706" stroke-width="2.5"/><rect x="26" y="42" width="12" height="8" fill="#d97706"/><rect x="18" y="50" width="28" height="6" rx="2" fill="#92400e"/><text x="32" y="28" font-size="14" fill="white" text-anchor="middle" font-weight="900">★</text></svg>`,
    heart: `<svg viewBox="0 0 64 64"><path d="M32 56 C 12 40 4 28 4 20 C 4 12 10 6 18 6 C 24 6 28 10 32 16 C 36 10 40 6 46 6 C 54 6 60 12 60 20 C 60 28 52 40 32 56 Z" fill="#ec4899" stroke="#be185d" stroke-width="2.5"/></svg>`,
    crown: `<svg viewBox="0 0 64 64"><path d="M 8 36 L 14 18 L 22 28 L 32 14 L 42 28 L 50 18 L 56 36 Z" fill="#fbbf24" stroke="#d97706" stroke-width="2.5"/><rect x="8" y="36" width="48" height="12" fill="#fbbf24" stroke="#d97706" stroke-width="2.5"/><circle cx="14" cy="20" r="3" fill="#ef4444"/><circle cx="32" cy="14" r="3" fill="#0ea5e9"/><circle cx="50" cy="20" r="3" fill="#22c55e"/></svg>`,
    brain: `<svg viewBox="0 0 64 64"><path d="M32 8 C 22 8 14 16 14 26 C 12 28 10 30 10 34 C 10 38 12 40 14 41 C 14 49 22 56 32 56 C 42 56 50 49 50 41 C 52 40 54 38 54 34 C 54 30 52 28 50 26 C 50 16 42 8 32 8 Z" fill="#f472b6" stroke="#be185d" stroke-width="2"/></svg>`,
    target: `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="white" stroke="#ef4444" stroke-width="3"/><circle cx="32" cy="32" r="18" fill="#ef4444"/><circle cx="32" cy="32" r="10" fill="white"/><circle cx="32" cy="32" r="4" fill="#ef4444"/></svg>`,
    trophy: `<svg viewBox="0 0 64 64"><path d="M16 6 L 48 6 L 48 26 C 48 36 41 44 32 44 C 23 44 16 36 16 26 Z" fill="#fbbf24" stroke="#d97706" stroke-width="2.5"/><rect x="26" y="44" width="12" height="8" fill="#d97706"/><rect x="18" y="52" width="28" height="6" rx="2" fill="#92400e"/></svg>`,
    bulb: `<svg viewBox="0 0 64 64"><path d="M32 6 C 22 6 14 14 14 24 C 14 30 18 34 20 38 L 20 44 L 44 44 L 44 38 C 46 34 50 30 50 24 C 50 14 42 6 32 6 Z" fill="#fbbf24" stroke="#d97706" stroke-width="2.5"/><rect x="22" y="46" width="20" height="4" rx="2" fill="#475569"/><rect x="24" y="52" width="16" height="4" rx="2" fill="#475569"/></svg>`
  };

  // ---- Auth ----
  function isLoggedIn() { try { return !!localStorage.getItem("aii_user"); } catch(e) { return false; } }

  // ---- Confetti ----
  function confettiBurst() {
    const colors = ["#0ea5e9", "#38bdf8", "#fbbf24", "#22c55e", "#f0abfc"];
    for (let i = 0; i < 30; i++) {
      const c = document.createElement("div");
      c.className = "confetti";
      c.style.background = colors[Math.floor(Math.random() * colors.length)];
      c.style.left = (Math.random() * 100) + "%";
      c.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
      document.body.appendChild(c);
      const dur = 1500 + Math.random() * 1500;
      c.animate([
        { transform: `rotate(${Math.random() * 360}deg) translateY(0)`, opacity: 1 },
        { transform: `rotate(${Math.random() * 720}deg) translateY(${window.innerHeight}px)`, opacity: 0 }
      ], { duration: dur, easing: "cubic-bezier(0.4,0,0.6,1)" });
      setTimeout(() => c.remove(), dur);
    }
  }
  function bigConfetti() { for (let i = 0; i < 4; i++) setTimeout(confettiBurst, i * 300); }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ---- Nova encouragement popup (drops in to cheer the learner on) ----
  const NOVA_ENCOURAGEMENTS = [
    "You're doing AMAZING!",
    "Great job! Keep going!",
    "Wow, you're learning fast!",
    "You're going to be a great entrepreneur!",
    "I'm so proud of you!",
    "Keep crushing it!",
    "You got this!",
    "Nice thinking, superstar!",
    "High five! You're on fire!",
    "Smart move! Keep it up!"
  ];
  function ensureNovaPopup() {
    if (document.getElementById("novaPopup")) return;
    const p = document.createElement("div");
    p.className = "nova-popup";
    p.id = "novaPopup";
    p.innerHTML =
      '<div class="nova-popup-mascot" id="novaPopupMascot"></div>' +
      '<div class="nova-popup-msg" id="novaPopupMsg"></div>' +
      '<button class="nova-popup-close" aria-label="Close" onclick="window._novaHide()">×</button>';
    document.body.appendChild(p);
  }
  function showNovaPopup(customMsg) {
    ensureNovaPopup();
    const popup = document.getElementById("novaPopup");
    if (!popup) return;
    document.getElementById("novaPopupMascot").innerHTML = novaSVG("cheer");
    document.getElementById("novaPopupMsg").textContent =
      customMsg || NOVA_ENCOURAGEMENTS[Math.floor(Math.random() * NOVA_ENCOURAGEMENTS.length)];
    popup.classList.add("show");
    if (window.AIISound && window.AIISound.nova) window.AIISound.nova();
    clearTimeout(window._novaPopupTimer);
    window._novaPopupTimer = setTimeout(window._novaHide, 4000);
  }
  window._novaHide = function() {
    const popup = document.getElementById("novaPopup");
    if (popup) popup.classList.remove("show");
  };

  // ---- Mute button (lets kids turn sound effects on/off) ----
  function muteIconSVG(muted) {
    return muted
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5 a 5 5 0 0 1 0 7"/><path d="M18.5 5.5 a 9 9 0 0 1 0 13"/></svg>';
  }
  function renderMuteIcon() {
    const btn = document.getElementById("muteBtn");
    if (!btn) return;
    const muted = (window.AIISound && window.AIISound.isMuted) ? window.AIISound.isMuted() : false;
    btn.classList.toggle("muted", muted);
    btn.innerHTML = muteIconSVG(muted);
  }
  function ensureMuteButton() {
    const topbar = document.getElementById("topbar");
    if (!topbar || document.getElementById("muteBtn")) return;
    const btn = document.createElement("button");
    btn.className = "mute-btn";
    btn.id = "muteBtn";
    btn.title = "Sound on/off";
    btn.setAttribute("aria-label", "Toggle sound");
    btn.onclick = window._toggleMute;
    const hearts = topbar.querySelector(".hearts");
    if (hearts) topbar.insertBefore(btn, hearts);
    else topbar.appendChild(btn);
    renderMuteIcon();
  }
  window._toggleMute = function() {
    if (window.AIISound && window.AIISound.toggleMute) window.AIISound.toggleMute();
    renderMuteIcon();
    if (window.AIISound && window.AIISound.click && window.AIISound.isMuted && !window.AIISound.isMuted()) window.AIISound.click();
  };

  // ---- Main Engine ----
  window.runLesson = function(config) {
    let currentStep = 0;
    let hearts = 3;
    let xp = 0;
    let correct = 0;
    let total = 0;
    let selectedAnswer = null;
    let answered = false;
    let matchAnswers = {}; // dropIdx -> chipIdx
    let pickedUp = null;   // { chipIdx, fromDrop } — the answer currently "in hand" (tap OR drag)
    let dragInfo = null;   // active pointer-drag tracking
    let mathAnswer = null;

    const STEPS = config.steps || [];

    // ---- Hearts that carry across lessons (only when hearts.js is on) ----
    // practiceMode = replaying a lesson you already finished while out of hearts:
    // mistakes don't cost hearts, and a perfect run earns one back.
    let practiceMode = false;
    function H() { return (window.AIIHearts && window.AIIHearts.enabled()) ? window.AIIHearts : null; }
    function alreadyCompleted() {
      try { const u = JSON.parse(localStorage.getItem("aii_user")) || {}; return (u.completedLessons || []).includes(config.lessonId); } catch (e) { return false; }
    }
    function outOfHearts() {
      const h = H();
      if (!h) return hearts <= 0;
      if (h.isPro()) return false;
      if (practiceMode) return hearts <= 0;
      return h.get().count <= 0;
    }
    function showOutOfHearts() {
      const h = H();
      setMascot("gameoverMascot", "sad");
      showScreen("gameover");
      document.getElementById("topbar").style.display = "none";
      if (!h || practiceMode) return; // old-style screen with "Try Again"
      const st = h.get();
      const scr = document.getElementById("screen-gameover");
      let box = document.getElementById("heartsOutBox");
      if (!box) {
        box = document.createElement("div");
        box.id = "heartsOutBox";
        box.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:12px;margin-top:8px;";
        scr.appendChild(box);
      }
      Array.from(scr.children).forEach(el => { if (el !== box && el.id !== "gameoverMascot") el.style.display = "none"; });
      const canPractice = alreadyCompleted();
      box.innerHTML = `
        <h1 class="complete-title" style="color:#b91c1c;">Out of Hearts!</h1>
        <p class="complete-subtitle">Your next heart comes back in <b>${h.formatWait(st.msUntilNext)}</b>.<br>
        Tip: finish any lesson with zero mistakes to earn a heart back!</p>
        <button class="btn go" id="goProBtn" style="background:#f59e0b;box-shadow:0 4px 0 #d97706;">&#11088; Get Unlimited Hearts</button>
        ${canPractice ? '<button class="btn" id="practiceBtn">Practice This Lesson</button>' : ''}
        <button class="btn ghost" id="outBackBtn">Back to Course</button>`;
      document.getElementById("goProBtn").onclick = function () {
        window.location.href = "pro.html?from=" + encodeURIComponent(window.location.pathname);
      };
      document.getElementById("outBackBtn").onclick = goToCourse;
      if (canPractice) document.getElementById("practiceBtn").onclick = function () { practiceMode = true; resetGameoverScreen(); startLesson(); };
    }
    function resetGameoverScreen() {
      const scr = document.getElementById("screen-gameover");
      const box = document.getElementById("heartsOutBox");
      if (box) box.remove();
      Array.from(scr.children).forEach(el => { el.style.display = ""; });
    }
    const lessonId = config.lessonId;
    if (config.pro) {
      document.body.classList.add("pro-lesson");
      (function proStartBtn(n) {
        // Free kids see "Unlock with Pro" instead of "Start"
        if (window.AIIHearts) { if (!window.AIIHearts.isPro()) { const b = document.getElementById("startBtn"); if (b) b.innerHTML = "&#128081; Unlock with Pro"; } }
        else if (n < 25) setTimeout(() => proStartBtn(n + 1), 200);
      })(0);
    }
    const courseUrl = config.courseUrl || "course-business-101.html";

    // Set welcome content
    document.getElementById("lesson-tag").textContent = config.tag || "LESSON";
    document.getElementById("welcome-title").textContent = config.title || "Lesson";
    document.getElementById("welcome-subtitle").textContent = config.subtitle || "Let's learn something new!";
    setMascot("welcomeMascot", "happy");

    // Set up Nova encouragement popup + mute button
    ensureNovaPopup();
    ensureMuteButton();

    // Wire up buttons
    document.getElementById("startBtn").onclick = startLesson;
    if (document.getElementById("playAgainBtn")) document.getElementById("playAgainBtn").onclick = startLesson;
    if (document.getElementById("backToCourseBtn")) document.getElementById("backToCourseBtn").onclick = goToCourse;
    if (document.getElementById("retryBtn")) document.getElementById("retryBtn").onclick = startLesson;
    document.getElementById("closeBtn").onclick = function() {
      if (confirm("Leave the lesson? Your progress will be lost.")) goToCourse();
    };


    // Printable worksheet (Pro) lives in worksheet.js
    const wsCfg = { steps: STEPS, title: config.title, tag: config.tag, lessonId: lessonId };
    function addWorksheetButton(afterEl, id) { if (window.AIIWorksheet) window.AIIWorksheet.addButton(afterEl, id, wsCfg); }
    (function tryAddWs(n) {
      // hearts.js loads in the background, so wait for it (up to ~5 seconds)
      if (window.AIIHearts && window.AIIWorksheet) addWorksheetButton(document.getElementById("startBtn"), "wsBtnStart");
      else if (n < 25) setTimeout(() => tryAddWs(n + 1), 200);
    })(0);

    function startLesson() {
      if (!isLoggedIn()) {
        try { localStorage.setItem("aii_redirect_after_signup", window.location.pathname); } catch(e) {}
        window.location.href = "enroll.html";
        return;
      }
      // Pro-only courses: send free kids to the Pro page
      if (config.pro && !(window.AIIHearts && window.AIIHearts.isPro())) {
        window.location.href = "pro.html?from=" + encodeURIComponent(window.location.pathname);
        return;
      }
      const h = H();
      if (h && !h.isPro() && !practiceMode && h.get().count <= 0) {
        if (alreadyCompleted()) practiceMode = true; // let them practice to earn hearts back
        else { showOutOfHearts(); return; }
      }
      resetGameoverScreen();
      document.getElementById("topbar").style.display = "flex";
      ensureMuteButton();
      showScreen("lesson");
      currentStep = 0; hearts = 3; xp = 0; correct = 0; total = 0; advancing = false;
      updateHearts();
      renderStep();
    }

    function goToCourse() { window.location.href = courseUrl; }

    function showScreen(name) {
      document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
      document.getElementById("screen-" + name).classList.add("active");
    }
    function updateHearts() {
      const h = H();
      let text = hearts;
      if (h) text = h.isPro() ? "\u221E" : (practiceMode ? "Practice" : h.get().count);
      document.getElementById("heartsCount").textContent = text;
    }
    function updateProgress() { document.getElementById("progressFill").style.width = (currentStep / STEPS.length) * 100 + "%"; }

    function renderStep() {
      advancing = false;
      if (currentStep >= STEPS.length) { finishLesson(); return; }
      updateProgress();
      answered = false; selectedAnswer = null; matchAnswers = {}; pickedUp = null; dragInfo = null; mathAnswer = null;
      const step = STEPS[currentStep];
      const c = document.getElementById("screen-lesson");
      c.innerHTML = "";
      if (step.type === "vocab") renderVocab(step, c);
      else if (step.type === "teach") renderTeach(step, c);
      else if (step.type === "mc") renderMC(step, c);
      else if (step.type === "match") renderMatch(step, c);
      else if (step.type === "math") renderMath(step, c);
      else if (window.AIIProSteps && window.AIIProSteps[step.type]) {
        // Pro course step types (store builder, profit calculator, customer chat) live in pro-steps.js
        window.AIIProSteps[step.type](step, c, { next: window._lessonNext, countQuestion: function () { total++; }, shuffle: shuffle, feedback: function (ok, msg) { if (answered) return; answered = true; showFeedback(ok, msg); } });
      }
    }

    function renderVocab(s, c) {
      c.innerHTML = `
        <div class="vocab-card">
          <div class="vocab-badge">${config.pro ? "KEY TERM" : "NEW WORD!"}</div>
          ${s.icon ? `<div class="teach-icon">${s.icon}</div>` : ""}
          <div class="vocab-word">${s.word}</div>
          ${s.pronounce ? `<div class="vocab-pronounce">${s.pronounce}</div>` : ""}
          <div class="vocab-definition">${s.definition}</div>
          ${s.example ? `<div class="vocab-example"><b>Example:</b> ${s.example}</div>` : ""}
        </div>
        <div class="action-bar"><button class="btn go" onclick="window._lessonNext()">${config.pro ? "Continue" : "Got it!"}</button></div>`;
      // Magical "new word!" chime
      if (window.AIISound) window.AIISound.vocab();
    }

    function renderTeach(s, c) {
      const examples = s.examples ? `<div style="margin-top: 16px; display:flex; flex-wrap:wrap; gap:8px; justify-content:center;">${s.examples.map(e => `<div style="background:#e0f2fe;color:#0369a1;padding:8px 14px;border-radius:999px;font-weight:700;font-size:14px;">${e}</div>`).join("")}</div>` : "";
      c.innerHTML = `
        <div class="teach-card">
          ${s.icon ? `<div class="teach-icon">${s.icon}</div>` : ""}
          <div class="teach-title">${s.title}</div>
          <div class="teach-body">${s.body}</div>
          ${examples}
        </div>
        <div class="action-bar"><button class="btn go" onclick="window._lessonNext()">${config.pro ? "Continue" : "Got it!"}</button></div>`;
    }

    function renderMC(s, c) {
      total++;
      // Shuffle answers every time so the right one isn't always in the same spot
      s.options = shuffle(s.options);
      c.innerHTML = `
        <div class="question-block">
          <div class="question-text">${s.question}</div>
          ${s.hint ? `<div class="question-hint">${s.hint}</div>` : ""}
          <div class="options">
            ${s.options.map((o, i) => `
              <button class="option" onclick="window._lessonSelectMC(${i})" data-idx="${i}">
                <div class="option-letter">${String.fromCharCode(65 + i)}</div>
                <div>${o.text}</div>
              </button>
            `).join("")}
          </div>
        </div>
        <div class="action-bar"><button class="btn go" id="checkBtn" disabled onclick="window._lessonCheckMC()">Check</button></div>`;
    }

    function renderMatch(s, c) {
      total++;
      c.innerHTML = `
        <div class="question-block">
          <div class="question-text">${s.question}</div>
          <div class="question-hint">${s.hint || "Drag an answer onto a box, or tap to place it."} Drag or tap a filled box to move it.</div>
          <div class="match-area">
            ${s.pairs.map((p, i) => `
              <div class="match-row">
                <div class="match-prompt">${p.prompt}</div>
                <div class="match-drop" id="drop-${i}" data-idx="${i}">Tap or drag an answer →</div>
              </div>
            `).join("")}
          </div>
          <div class="match-bank">
            ${shuffle(s.pairs.map(p => p.answer)).map((a, ci) => `
              <button type="button" class="match-chip" id="chip-${ci}" data-chip="${ci}" data-answer="${a}">${a}</button>
            `).join("")}
          </div>
        </div>
        <div class="action-bar"><button class="btn go" id="checkBtn" disabled onclick="window._lessonCheckMatch()">Check</button></div>`;
      wireMatchDragDrop(s, c);
    }

    function renderMath(s, c) {
      total++;
      c.innerHTML = `
        <div class="question-block">
          <div class="question-text">${s.question}</div>
          ${s.hint ? `<div class="question-hint">${s.hint}</div>` : ""}
          <div class="math-problem">
            <div style="font-size:15px; color:#475569; font-weight:600;">${s.story || ""}</div>
            <div class="math-equation">${s.equation}</div>
            <div>${s.prefix != null ? s.prefix : "$"}<input class="math-input" id="mathInput" type="number" placeholder="?" autofocus>${s.suffix || ""}</div>
          </div>
        </div>
        <div class="action-bar"><button class="btn go" id="checkBtn" onclick="window._lessonCheckMath()">Check</button></div>`;
      const input = document.getElementById("mathInput");
      input.oninput = () => { document.getElementById("checkBtn").disabled = !input.value; };
      input.onkeydown = (e) => { if (e.key === "Enter" && input.value) { e.preventDefault(); window._lessonCheckMath(); } };
    }

    // Public actions on window
    let advancing = false; // stops a fast double-tap from skipping a step
    window._lessonNext = function() {
      if (advancing) return;
      advancing = true;
      document.getElementById("feedback").classList.remove("show");
      window._novaHide();
      if (outOfHearts()) { advancing = false; showOutOfHearts(); return; }
      currentStep++;
      setTimeout(renderStep, 200);
    };
    window._lessonSelectMC = function(idx) {
      if (answered) return;
      selectedAnswer = idx;
      document.querySelectorAll("[data-idx]").forEach(el => el.classList.remove("selected"));
      document.querySelector(`[data-idx="${idx}"]`).classList.add("selected");
      document.getElementById("checkBtn").disabled = false;
    };
    window._lessonCheckMC = function() {
      if (answered) return;
      if (!STEPS[currentStep]) return;
      answered = true;
      const s = STEPS[currentStep];
      const isCorrect = s.options[selectedAnswer].correct;
      document.querySelectorAll("[data-idx]").forEach((el, i) => {
        el.style.cursor = "default"; el.onclick = null;
        if (s.options[i].correct) el.classList.add("correct");
        else if (i === selectedAnswer) el.classList.add("wrong");
      });
      showFeedback(isCorrect, isCorrect ? s.correctMsg : s.wrongMsg);
    };
    // ---- Match drag & drop (also supports plain tap-to-place, and reordering once full) ----
    function refreshMatchVisuals(s) {
      s.pairs.forEach((p, i) => {
        const drop = document.getElementById(`drop-${i}`);
        if (!drop) return;
        const chipIdx = matchAnswers[i];
        if (chipIdx != null) {
          const chip = document.getElementById(`chip-${chipIdx}`);
          drop.textContent = chip ? chip.getAttribute("data-answer") : "";
          drop.classList.add("has-item");
        } else {
          drop.textContent = "Tap or drag an answer →";
          drop.classList.remove("has-item");
        }
        drop.classList.remove("drag-over");
      });
      const placedChipIdxs = new Set(Object.values(matchAnswers));
      document.querySelectorAll(".match-chip").forEach(chip => {
        const idx = parseInt(chip.getAttribute("data-chip"), 10);
        const isHeld = pickedUp && pickedUp.chipIdx === idx;
        chip.classList.toggle("used", placedChipIdxs.has(idx) && !isHeld);
        chip.classList.toggle("selected", !!isHeld);
      });
      const checkBtn = document.getElementById("checkBtn");
      if (checkBtn) checkBtn.disabled = Object.keys(matchAnswers).length !== s.pairs.length;
    }

    function beginPickup(source) {
      if (source.kind === "bank") {
        pickedUp = { chipIdx: source.chipIdx, fromDrop: null };
      } else {
        const chipIdx = matchAnswers[source.dropIdx];
        if (chipIdx == null) return false;
        pickedUp = { chipIdx, fromDrop: source.dropIdx };
        delete matchAnswers[source.dropIdx];
      }
      refreshMatchVisuals(STEPS[currentStep]);
      return true;
    }
    function cancelPickup() {
      if (!pickedUp) return;
      if (pickedUp.fromDrop != null) matchAnswers[pickedUp.fromDrop] = pickedUp.chipIdx;
      pickedUp = null;
      refreshMatchVisuals(STEPS[currentStep]);
    }
    function placePickup(targetDropIdx) {
      if (!pickedUp) return;
      const existing = matchAnswers[targetDropIdx];
      // Swap: whatever was already in the target box goes back to where the picked-up chip came from.
      if (existing != null && pickedUp.fromDrop != null) matchAnswers[pickedUp.fromDrop] = existing;
      matchAnswers[targetDropIdx] = pickedUp.chipIdx;
      pickedUp = null;
      refreshMatchVisuals(STEPS[currentStep]);
    }
    function handleMatchTap(source) {
      if (answered) return;
      if (source.kind === "bank") {
        if (pickedUp && pickedUp.chipIdx === source.chipIdx && pickedUp.fromDrop === null) {
          pickedUp = null; refreshMatchVisuals(STEPS[currentStep]); return;
        }
        if (pickedUp) cancelPickup();
        pickedUp = { chipIdx: source.chipIdx, fromDrop: null };
        refreshMatchVisuals(STEPS[currentStep]);
      } else {
        if (pickedUp) { placePickup(source.dropIdx); return; }
        if (matchAnswers[source.dropIdx] != null) beginPickup(source);
      }
    }

    function wireMatchDragDrop(s, c) {
      const DRAG_THRESHOLD = 6;
      c.addEventListener("pointerdown", onPointerDown);

      function canDrag(source) {
        if (source.kind === "bank") return true;
        return matchAnswers[source.dropIdx] != null;
      }
      function onPointerDown(e) {
        if (answered) return;
        const chipEl = e.target.closest(".match-chip");
        const dropEl = !chipEl ? e.target.closest(".match-drop") : null;
        if (!chipEl && !dropEl) return;
        let source;
        if (chipEl) {
          if (chipEl.classList.contains("used")) return;
          source = { kind: "bank", chipIdx: parseInt(chipEl.getAttribute("data-chip"), 10) };
        } else {
          source = { kind: "drop", dropIdx: parseInt(dropEl.getAttribute("data-idx"), 10) };
        }
        dragInfo = { source, pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, moved: false, ghost: null };
        document.addEventListener("pointermove", onPointerMove);
        document.addEventListener("pointerup", onPointerUp);
        document.addEventListener("pointercancel", onPointerCancel);
      }
      function onPointerMove(e) {
        if (!dragInfo || e.pointerId !== dragInfo.pointerId) return;
        const dx = e.clientX - dragInfo.startX, dy = e.clientY - dragInfo.startY;
        if (!dragInfo.moved) {
          if (Math.abs(dx) < DRAG_THRESHOLD && Math.abs(dy) < DRAG_THRESHOLD) return;
          if (!canDrag(dragInfo.source)) return; // nothing there to drag; resolves as a tap on release
          dragInfo.moved = true;
          beginPickup(dragInfo.source);
          if (!pickedUp) { dragInfo.moved = false; return; }
          const ghost = document.createElement("div");
          ghost.className = "match-chip match-ghost";
          const chip = document.getElementById(`chip-${pickedUp.chipIdx}`);
          ghost.textContent = chip ? chip.getAttribute("data-answer") : "";
          document.body.appendChild(ghost);
          dragInfo.ghost = ghost;
        }
        e.preventDefault();
        dragInfo.ghost.style.left = e.clientX + "px";
        dragInfo.ghost.style.top = e.clientY + "px";
        dragInfo.ghost.style.display = "none";
        const under = document.elementFromPoint(e.clientX, e.clientY);
        dragInfo.ghost.style.display = "";
        document.querySelectorAll(".match-drop.drag-over").forEach(el => el.classList.remove("drag-over"));
        const dropEl = under && under.closest(".match-drop");
        if (dropEl) dropEl.classList.add("drag-over");
      }
      function endDrag(landedEl) {
        if (!dragInfo) return;
        document.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("pointerup", onPointerUp);
        document.removeEventListener("pointercancel", onPointerCancel);
        if (dragInfo.ghost) dragInfo.ghost.remove();
        document.querySelectorAll(".match-drop.drag-over").forEach(el => el.classList.remove("drag-over"));
        if (dragInfo.moved) {
          const dropEl = landedEl && landedEl.closest(".match-drop");
          if (dropEl) placePickup(parseInt(dropEl.getAttribute("data-idx"), 10));
          else cancelPickup();
        } else {
          handleMatchTap(dragInfo.source);
        }
        dragInfo = null;
      }
      function onPointerUp(e) {
        if (!dragInfo || e.pointerId !== dragInfo.pointerId) return;
        const under = dragInfo.moved ? document.elementFromPoint(e.clientX, e.clientY) : null;
        endDrag(under);
      }
      function onPointerCancel(e) {
        if (!dragInfo || e.pointerId !== dragInfo.pointerId) return;
        endDrag(null);
      }
    }
    window._lessonCheckMatch = function() {
      if (answered) return;
      answered = true;
      const s = STEPS[currentStep];
      let allCorrect = true;
      s.pairs.forEach((p, i) => {
        const drop = document.getElementById(`drop-${i}`);
        const chipIdx = matchAnswers[i];
        const chosen = chipIdx != null ? document.getElementById(`chip-${chipIdx}`).getAttribute("data-answer") : null;
        if (chosen === p.answer) drop.classList.add("correct");
        else { drop.classList.add("wrong"); allCorrect = false; }
      });
      showFeedback(allCorrect, allCorrect ? s.correctMsg : s.wrongMsg);
    };
    window._lessonCheckMath = function() {
      if (answered) return;
      if (!STEPS[currentStep]) return;
      const input = document.getElementById("mathInput");
      const userAns = parseFloat(input.value);
      if (isNaN(userAns)) return;
      answered = true;
      const s = STEPS[currentStep];
      const isCorrect = userAns === s.answer;
      input.style.borderColor = isCorrect ? "#22c55e" : "#ef4444";
      input.style.background = isCorrect ? "#dcfce7" : "#fee2e2";
      input.disabled = true;
      showFeedback(isCorrect, isCorrect ? s.correctMsg : (s.wrongMsg + " The answer is " + s.answer + "."));
    };

    function showFeedback(isCorrect, msg) {
      const fb = document.getElementById("feedback");
      fb.classList.add("show");
      fb.classList.toggle("correct", isCorrect);
      fb.classList.toggle("wrong", !isCorrect);
      document.getElementById("feedbackText").textContent = isCorrect ? "Nice work!" : "Not quite.";
      document.getElementById("feedbackExplain").textContent = msg;
      if (isCorrect) {
        correct++; xp += 10; confettiBurst();
        if (window.AIISound) window.AIISound.correct();
        // Nova drops in to cheer every 2 correct answers
        if (!config.pro && correct % 2 === 0) setTimeout(showNovaPopup, 1400);
      } else {
        hearts--;
        const h = H();
        if (h && !h.isPro() && !practiceMode) h.lose();
        updateHearts(); document.querySelector(".mascot")?.classList.add("shake");
        if (window.AIISound) { window.AIISound.wrong(); window.AIISound.heartLost(); }
      }
    }

    function finishLesson() {
      document.getElementById("topbar").style.display = "none";
      setMascot("completeMascot", "cheer");
      showScreen("complete");
      const score = total > 0 ? Math.round((correct / total) * 100) : 100;
      const isPerfect = score === 100 && hearts === 3;

      // Animated XP counter — counts up from 0 to earned XP
      animateCount(document.getElementById("finalXP"), 0, xp, 1200);
      document.getElementById("finalScore").textContent = score + "%";
      document.getElementById("finalHearts").textContent = hearts;
      {
        const h = H();
        if (h) {
          // Zero mistakes = earn a heart back (free kids only)
          if (!h.isPro() && hearts === 3) h.gain(1);
          const st = h.get();
          document.getElementById("finalHearts").textContent = st.pro ? "\u221E" : st.count;
          practiceMode = false;
        }
      }

      // Triumphant sound — perfect gets a fancier one
      if (window.AIISound) {
        setTimeout(() => isPerfect ? window.AIISound.perfect() : window.AIISound.complete(), 200);
      }

      // PERFECT banner overlay
      if (isPerfect) showPerfectBanner();

      // Save progress — updates XP, streak, hearts, and checks real achievement badges
      let newlyEarnedBadges = [];
      try {
        if (isLoggedIn() && lessonId) {
          const user = JSON.parse(localStorage.getItem("aii_user")) || {};
          user.completedLessons = user.completedLessons || [];
          const isFirstCompletion = !user.completedLessons.includes(lessonId);
          const isPerfect = score === 100 && hearts === 3;

          // Best score for each lesson (shown on the grown-up page)
          user.lessonScores = user.lessonScores || {};
          user.lessonScores[lessonId] = Math.max(user.lessonScores[lessonId] || 0, score);
          user.lastLessonAt = new Date().toISOString();

          // XP — always award (so retakes still feel rewarding)
          user.xp = (user.xp || 0) + xp;

          // Hearts — +1 for finishing a lesson with all 3 hearts (first time only)
          if (isFirstCompletion && hearts === 3) {
            user.hearts = (user.hearts || 0) + 1;
          }

          // Day Streak — increment if it's a new day, reset if a day was skipped
          const today = new Date().toDateString();
          if (user.lastActivityDate !== today) {
            if (user.lastActivityDate) {
              const lastDate = new Date(user.lastActivityDate);
              const todayDate = new Date(today);
              const dayDiff = Math.round((todayDate - lastDate) / 86400000);
              user.streak = (dayDiff === 1) ? (user.streak || 0) + 1 : 1;
            } else {
              user.streak = 1;
            }
            user.lastActivityDate = today;
          }
          user.bestStreak = Math.max(user.bestStreak || 0, user.streak || 0);

          if (isFirstCompletion) {
            user.completedLessons.push(lessonId);

            // Track which course(s) this kid has touched, for the All-Rounder badge
            const courseId = window.AII_courseIdFromLessonId ? window.AII_courseIdFromLessonId(lessonId) : null;
            if (courseId) {
              user.coursesStarted = user.coursesStarted || [];
              if (!user.coursesStarted.includes(courseId)) user.coursesStarted.push(courseId);

              // Finishing a course's final challenge = that course is complete
              if (/-challenge$/.test(lessonId)) {
                user.completedCourses = user.completedCourses || [];
                if (!user.completedCourses.includes(courseId)) user.completedCourses.push(courseId);

                // Check if that completes an entire level (every course in it now done)
                if (window.AII_LEVELS) {
                  user.completedLevels = user.completedLevels || [];
                  Object.keys(window.AII_LEVELS).forEach(levelNum => {
                    const courses = window.AII_LEVELS[levelNum];
                    const allDone = courses.every(c => user.completedCourses.includes(c));
                    if (allDone && !user.completedLevels.includes(levelNum)) {
                      user.completedLevels.push(levelNum);
                    }
                  });
                }
              }
            }

            // Night Owl / Early Bird — based on the hour this lesson was finished
            const hour = new Date().getHours();
            if (hour >= 22) user.nightLessons = (user.nightLessons || 0) + 1;
            if (hour < 8) user.earlyLessons = (user.earlyLessons || 0) + 1;

            // Perfect scores + heart streak (resets if a lesson finishes with a lost heart)
            if (isPerfect) user.perfectScores = (user.perfectScores || 0) + 1;
            user.heartStreak = hearts === 3 ? (user.heartStreak || 0) + 1 : 0;

            // 20% chance to earn a Streak Extender (a shield that saves your streak if you miss a day)
            if (Math.random() < 0.2) {
              user.streakExtenders = (user.streakExtenders || 0) + 1;
              user.recentExtenderEarned = true; // homepage will show a nice toast
            }
          }

          // Course finished (final challenge passed) → remember the date and best score for certificates
          if (/-challenge$/.test(lessonId) && window.AII_courseIdFromLessonId) {
            const cid = window.AII_courseIdFromLessonId(lessonId);
            user.courseCompletions = user.courseCompletions || {};
            const prev = user.courseCompletions[cid];
            if (!prev) user.courseCompletions[cid] = { date: new Date().toISOString(), score: score };
            else if (score > (prev.score || 0)) prev.score = score;
            user.completedCourses = user.completedCourses || [];
            if (!user.completedCourses.includes(cid)) user.completedCourses.push(cid);
          }

          // Check the real badge registry for anything newly unlocked
          if (window.AII_checkNewlyEarned) {
            newlyEarnedBadges = window.AII_checkNewlyEarned(user);
            if (newlyEarnedBadges.length) {
              user.earnedBadgeIds = (user.earnedBadgeIds || []).concat(newlyEarnedBadges);
            }
          }
          user.badges = (user.earnedBadgeIds || []).length;

          localStorage.setItem("aii_user", JSON.stringify(user));
        }
      } catch(e) {}

      addWorksheetButton(document.getElementById("playAgainBtn"), "wsBtnEnd");
      if (config.finishLink && !document.getElementById("finishLinkBtn")) {
        const back = document.getElementById("backToCourseBtn");
        const fl = document.createElement("a");
        fl.id = "finishLinkBtn"; fl.className = "btn"; fl.href = config.finishLink.href;
        fl.innerHTML = config.finishLink.text;
        fl.style.cssText = "display:inline-block;text-decoration:none;margin-bottom:12px;background:linear-gradient(135deg,#7c3aed,#a855f7);box-shadow:0 4px 0 #5b21b6;";
        if (back) back.parentNode.insertBefore(fl, back);
      }

      // Finished a whole course? Offer the certificate.
      if (lessonId && /-challenge$/.test(lessonId) && window.AII_courseIdFromLessonId && window.AII_courseMastery && !document.getElementById("certBtn")) {
        const back = document.getElementById("backToCourseBtn");
        let u = {}; try { u = JSON.parse(localStorage.getItem("aii_user")) || {}; } catch (e) {}
        const cid = window.AII_courseIdFromLessonId(lessonId);
        const m = window.AII_courseMastery(u, cid);
        if (back) {
          const box = document.createElement(m.mastered ? "a" : "div");
          box.id = "certBtn";
          if (m.mastered) {
            box.className = "btn go";
            box.href = "certificate.html?course=" + encodeURIComponent(cid);
            box.style.cssText = "display:inline-block;text-decoration:none;margin-bottom:12px;background:#f59e0b;box-shadow:0 4px 0 #d97706;";
            box.innerHTML = "&#127891; You Mastered This Course! Get Your Certificate";
          } else {
            box.style.cssText = "margin:0 auto 14px;max-width:420px;background:#fffbeb;border:2px dashed #f59e0b;border-radius:14px;padding:10px 14px;color:#92400e;font-weight:700;font-size:15px;";
            const tips = [];
            if (m.bestScore === null || m.bestScore < m.needed) tips.push("score " + m.needed + "% or higher on this Final Challenge");
            if (m.missing.filter(l => l !== lessonId).length) tips.push("finish the " + m.missing.filter(l => l !== lessonId).length + " lesson(s) you haven't done yet");
            box.innerHTML = "&#127891; To earn your Certificate of Mastery: " + tips.join(" and ") + "!";
          }
          back.parentNode.insertBefore(box, back);
        }
      }

      // Show newly unlocked badges (most lessons won't have any — that's the point!)
      const trophyHeading = document.getElementById("badgeGrid") ? document.getElementById("badgeGrid").previousElementSibling : null;
      if (newlyEarnedBadges.length && window.AII_BADGES && window.AII_BADGE_ICONS) {
        if (trophyHeading) { trophyHeading.textContent = "New Badge Unlocked!"; trophyHeading.style.display = ""; }
        document.getElementById("badgeGrid").style.display = "";
        document.getElementById("badgeGrid").innerHTML = newlyEarnedBadges.map(id => {
          const b = window.AII_BADGES.find(x => x.id === id);
          if (!b) return "";
          return `<div class="badge earned">
            <div class="badge-icon-svg">${window.AII_BADGE_ICONS[b.icon] || ""}</div>
            <div class="badge-name">${b.name}</div>
          </div>`;
        }).join("");
        if (window.AIISound) setTimeout(() => window.AIISound.perfect && window.AIISound.perfect(), 400);
      } else {
        if (trophyHeading) trophyHeading.style.display = "none";
        const grid = document.getElementById("badgeGrid");
        if (grid) grid.style.display = "none";
      }

      if (score >= 80) bigConfetti();
    }

    // ---- Helper: animated number counter ----
    function animateCount(el, from, to, duration) {
      if (!el) return;
      if (from === to) { el.textContent = to; return; }
      const start = performance.now();
      function tick(now) {
        const t = Math.min(1, (now - start) / duration);
        // Ease-out curve so it slows down at the end
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(from + (to - from) * eased);
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

    // ---- Helper: PERFECT banner overlay (for 100% with all hearts) ----
    function showPerfectBanner() {
      const banner = document.createElement("div");
      banner.className = "perfect-banner";
      banner.innerHTML = `
        <div class="perfect-banner-inner">
          <div class="perfect-banner-star">★</div>
          <div class="perfect-banner-text">PERFECT!</div>
          <div class="perfect-banner-subtext">100% + All hearts</div>
        </div>`;
      document.body.appendChild(banner);
      // Auto-remove after 2.5 seconds
      setTimeout(() => banner.classList.add("fade-out"), 2000);
      setTimeout(() => banner.remove(), 2700);
      // Extra confetti burst
      if (typeof bigConfetti === "function") {
        bigConfetti();
        setTimeout(bigConfetti, 400);
      }
    }
  };
})();
