// ============ AI INNOVATORS — Printable Worksheets (Pro) ============
// Turns a lesson's steps into a school-style worksheet + answer key.
// Used by lesson-engine.js and by the 2 older custom lessons.
(function () {
    // ================= PRINTABLE WORKSHEET (Pro) =================
  // Turns this lesson's steps into a school-style worksheet + answer key.
  function wsHash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function wsShuffle(arr, seedStr) {
    // Same order every time for the same question, so the answer key always matches
    const a = arr.slice(); let seed = wsHash(seedStr) || 1;
    for (let i = a.length - 1; i > 0; i--) { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; const j = seed % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function wsStyles() {
    if (document.getElementById("wsStyles")) return;
    const st = document.createElement("style");
    st.id = "wsStyles";
    st.textContent = `
      #aiiWorksheet { position: fixed; inset: 0; z-index: 9999; background: #e2e8f0; overflow: auto; padding: 16px 10px 40px; font-family: "Nunito", "Fredoka", Arial, sans-serif; }
      #aiiWorksheet .ws-bar { max-width: 816px; margin: 0 auto 12px; display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }
      #aiiWorksheet .ws-bar button { border: none; border-radius: 14px; padding: 12px 18px; font-family: inherit; font-size: 16px; font-weight: 800; cursor: pointer; }
      #aiiWorksheet .ws-print { background: #f59e0b; color: white; box-shadow: 0 4px 0 #d97706; }
      #aiiWorksheet .ws-close { background: white; color: #475569; box-shadow: 0 4px 0 #cbd5e1; }
      #aiiWorksheet .ws-page { max-width: 816px; margin: 0 auto 16px; background: white; color: #111827; padding: 44px 52px; box-shadow: 0 4px 16px rgba(0,0,0,.12); }
      #aiiWorksheet .ws-top { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 3px solid #111827; padding-bottom: 8px; margin-bottom: 14px; gap: 12px; }
      #aiiWorksheet .ws-brand { font-weight: 900; font-size: 13px; letter-spacing: 1px; color: #0c4a6e; text-transform: uppercase; }
      #aiiWorksheet .ws-title { font-size: 26px; font-weight: 900; margin: 4px 0 2px; color: #111827; }
      #aiiWorksheet .ws-sub { font-size: 13px; color: #4b5563; font-weight: 700; }
      #aiiWorksheet .ws-namebox { font-size: 14px; font-weight: 700; line-height: 2.2; white-space: nowrap; }
      #aiiWorksheet .ws-namebox span { display: inline-block; border-bottom: 1.5px solid #111827; width: 190px; }
      #aiiWorksheet .ws-namebox span.short { width: 120px; }
      #aiiWorksheet .ws-section { margin: 20px 0 8px; font-size: 16px; font-weight: 900; text-transform: uppercase; letter-spacing: .5px; border-left: 6px solid #f59e0b; padding-left: 10px; }
      #aiiWorksheet .ws-dir { font-size: 13.5px; font-style: italic; color: #374151; margin-bottom: 10px; }
      #aiiWorksheet .ws-box { border: 2px solid #111827; border-radius: 8px; padding: 10px 14px; margin-bottom: 10px; font-size: 14px; line-height: 1.5; break-inside: avoid; }
      #aiiWorksheet .ws-box b { font-weight: 900; }
      #aiiWorksheet .ws-box ul { margin: 6px 0 0 20px; }
      #aiiWorksheet .ws-q { margin: 0 0 14px; font-size: 14.5px; line-height: 1.5; break-inside: avoid; }
      #aiiWorksheet .ws-q .num { font-weight: 900; margin-right: 4px; }
      #aiiWorksheet .ws-opts { margin: 6px 0 0 22px; }
      #aiiWorksheet .ws-opt { margin: 4px 0; display: flex; gap: 8px; align-items: flex-start; }
      #aiiWorksheet .ws-bubble { flex: 0 0 auto; width: 20px; height: 20px; border: 1.5px solid #111827; border-radius: 50%; font-size: 11px; font-weight: 900; display: flex; align-items: center; justify-content: center; margin-top: 1px; }
      #aiiWorksheet .ws-emo svg { width: 26px !important; height: 26px !important; }
      #aiiWorksheet .ws-match { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 28px; margin: 6px 0 0 22px; font-size: 14px; }
      #aiiWorksheet .ws-blank { display: inline-block; width: 44px; border-bottom: 1.5px solid #111827; margin-right: 6px; }
      #aiiWorksheet .ws-lines { margin-top: 6px; }
      #aiiWorksheet .ws-lines div { border-bottom: 1px solid #9ca3af; height: 28px; }
      #aiiWorksheet .ws-work { border: 1.5px dashed #9ca3af; border-radius: 8px; height: 70px; margin: 6px 0; position: relative; }
      #aiiWorksheet .ws-work::after { content: "Show your work"; position: absolute; top: 4px; left: 8px; font-size: 11px; color: #9ca3af; font-style: italic; }
      #aiiWorksheet .ws-ans { font-weight: 800; }
      #aiiWorksheet .ws-ans span { display: inline-block; border: 2px solid #111827; border-radius: 6px; width: 120px; height: 28px; vertical-align: middle; margin-left: 6px; }
      #aiiWorksheet .ws-foot { margin-top: 22px; border-top: 1px solid #d1d5db; padding-top: 6px; font-size: 11px; color: #6b7280; display: flex; justify-content: space-between; }
      #aiiWorksheet .ws-key .ws-q { margin-bottom: 6px; }
      #aiiWorksheet .ws-key .ok { color: #15803d; font-weight: 900; }
      /* Phone screens: stack the header, smaller margins, one-column matching */
      @media screen and (max-width: 640px) {
        #aiiWorksheet { padding: max(10px, env(safe-area-inset-top)) 6px 30px; }
        #aiiWorksheet .ws-bar { position: sticky; top: env(safe-area-inset-top, 0px); z-index: 2; background: #e2e8f0; padding: 6px 0; margin-bottom: 8px; }
        #aiiWorksheet .ws-bar button { padding: 10px 14px; font-size: 15px; }
        #aiiWorksheet .ws-page { padding: 20px 16px; margin-bottom: 10px; }
        #aiiWorksheet .ws-top { flex-direction: column; align-items: flex-start; gap: 6px; }
        #aiiWorksheet .ws-title { font-size: 21px; line-height: 1.2; }
        #aiiWorksheet .ws-namebox { white-space: normal; width: 100%; line-height: 2; }
        #aiiWorksheet .ws-namebox span { width: calc(100% - 60px); }
        #aiiWorksheet .ws-namebox span.short { width: 140px; }
        #aiiWorksheet .ws-match { grid-template-columns: 1fr; margin-left: 10px; }
        #aiiWorksheet .ws-section { font-size: 15px; }
        #aiiWorksheet .ws-box, #aiiWorksheet .ws-q { font-size: 14px; }
        #aiiWorksheet .ws-foot { flex-direction: column; gap: 2px; }
      }
      @media print {
        @page { size: letter portrait; margin: 0.5in; }
        html, body { height: auto !important; min-height: 0 !important; overflow: visible !important; background: white !important; display: block !important; }
        body > *:not(#aiiWorksheet) { display: none !important; }
        #aiiWorksheet { position: static; background: white; padding: 0; overflow: visible; }
        #aiiWorksheet .ws-bar { display: none; }
        #aiiWorksheet .ws-page { box-shadow: none; max-width: none; padding: 0; margin: 0; }
        #aiiWorksheet .ws-page + .ws-page { break-before: page; }
      }`;
    document.head.appendChild(st);
  }
  function openWorksheet(cfg) {
    const h = (window.AIIHearts && window.AIIHearts.enabled()) ? window.AIIHearts : null;
    if (!h) return;
    const STEPS = cfg.steps || [], config = cfg, lessonId = cfg.lessonId;
    if (!h.isPro()) { window.location.href = "pro.html?from=" + encodeURIComponent(window.location.pathname); return; }
    wsStyles();
    const courseId = window.AII_courseIdFromLessonId ? window.AII_courseIdFromLessonId(lessonId) : "";
    const courseTitle = (window.AII_COURSE_TITLES && window.AII_COURSE_TITLES[courseId]) || "";
    const L = i => String.fromCharCode(65 + i);
    let n = 0; const key = [];
    const teach = STEPS.filter(s => s.type === "teach");
    const vocab = STEPS.filter(s => s.type === "vocab");
    const quiz = STEPS.filter(s => s.type === "mc" || s.type === "mc-emoji" || s.type === "match" || s.type === "math" || s.type === "chat" || s.type === "sort")
      .map(s => s.type === "chat" ? Object.assign({}, s, { type: "mc", question: `<i>${s.customer || "A customer"} writes:</i> "${(s.messages || []).filter(m => !m.me).map(m => m.text || m).join(" ")}"<br>${s.question || "What's the best reply?"}` }) : s);
    const builds = STEPS.filter(s => s.type === "build" || s.type === "calc" || s.type === "post" || s.type === "calendar" || s.type === "grow" || s.type === "goal");
    let html = "";
    if (vocab.length) {
      html += `<div class="ws-section">Part 1 · Vocabulary</div><div class="ws-dir">Read each word and what it means. Then use it in your own sentence.</div>`;
      vocab.forEach(v => {
        html += `<div class="ws-box"><b>${v.word}</b>${v.pronounce ? ` <i style="color:#6b7280">(${v.pronounce.replace(/^say it:\s*/i, "")})</i>` : ""}<br>${v.definition}
          <div style="margin-top:6px;font-weight:700;">My sentence:</div><div class="ws-lines"><div></div></div></div>`;
      });
    }
    if (teach.length) {
      html += `<div class="ws-section">Part ${vocab.length ? 2 : 1} · Key Ideas</div><div class="ws-dir">Read these key ideas from the lesson.</div>`;
      teach.forEach(t => {
        html += `<div class="ws-box"><b>${t.title}</b><br>${t.body}${t.examples ? `<ul>${t.examples.map(e => `<li>${e}</li>`).join("")}</ul>` : ""}</div>`;
      });
    }
    const qPart = (vocab.length ? 1 : 0) + (teach.length ? 1 : 0) + 1;
    if (quiz.length) {
      html += `<div class="ws-section">Part ${qPart} · Show What You Know</div><div class="ws-dir">Answer each question. Fill in the bubble for multiple choice.</div>`;
      quiz.forEach(q => {
        n++;
        if (q.type === "mc" || q.type === "mc-emoji") {
          const opts = wsShuffle(q.options, q.question);
          const right = opts.findIndex(o => o.correct);
          key.push(`<div class="ws-q"><span class="num">${n}.</span> <span class="ok">${L(right)}</span> · ${opts[right].text || opts[right].label || ""}</div>`);
          html += `<div class="ws-q"><span class="num">${n}.</span> ${q.question}<div class="ws-opts">${opts.map((o, i) => `<div class="ws-opt"><div class="ws-bubble">${L(i)}</div>${o.emoji ? `<div class="ws-emo">${o.emoji}</div>` : ""}<div>${o.text || o.label || ""}</div></div>`).join("")}</div></div>`;
        } else if (q.type === "match") {
          const answers = wsShuffle(q.pairs.map(p => p.answer), q.question);
          html += `<div class="ws-q"><span class="num">${n}.</span> ${q.question} <i>Write the letter on the line.</i><div class="ws-match">
            <div>${q.pairs.map((p, i) => `<div style="margin:4px 0;"><span class="ws-blank"></span>${p.prompt || p.promptName}</div>`).join("")}</div>
            <div>${answers.map((a, i) => `<div style="margin:4px 0;"><b>${L(i)}.</b> ${a}</div>`).join("")}</div></div></div>`;
          key.push(`<div class="ws-q"><span class="num">${n}.</span> ${q.pairs.map(p => `${p.prompt || p.promptName} → <span class="ok">${L(answers.indexOf(p.answer))}</span> (${p.answer})`).join(" · ")}</div>`);
        } else if (q.type === "sort") {
          html += `<div class="ws-q"><span class="num">${n}.</span> ${q.question || "Is it OK to post this?"} <i>Write <b>${q.yesLabel ? "YES" : "OK"}</b> or <b>NO</b> on each line.</i>${q.items.map(it => `<div style="margin:5px 0 5px 18px;"><span class="ws-blank"></span>${it.text}</div>`).join("")}</div>`;
          key.push(`<div class="ws-q"><span class="num">${n}.</span> ${q.items.map(it => `${it.text} → <span class="ok">${it.ok ? (q.yesLabel ? "YES" : "OK") : "NO"}</span>`).join(" · ")}</div>`);
        } else if (q.type === "math") {
          html += `<div class="ws-q"><span class="num">${n}.</span> <b>${q.question}</b>${q.story ? `<br>${q.story}` : ""}<br><span style="font-size:16px;font-weight:800;">${q.equation}</span>
            <div class="ws-work"></div><div class="ws-ans">Answer: ${q.prefix != null ? q.prefix : "$"}<span></span>${q.suffix || ""}</div></div>`;
          key.push(`<div class="ws-q"><span class="num">${n}.</span> <span class="ok">${q.prefix != null ? q.prefix : "$"}${q.answer}${q.suffix || ""}</span> · ${q.equation}</div>`);
        }
      });
    }
    if (builds.length) {
      html += `<div class="ws-section">Part ${qPart + (quiz.length ? 1 : 0)} · Plan Your Store</div><div class="ws-dir">Write down YOUR plan. There are no wrong answers here.</div>`;
      builds.forEach(q => {
        n++;
        if (q.type === "grow") html += `<div class="ws-q"><span class="num">${n}.</span> <b>${q.title}</b><br>Start with $<span class="ws-blank"></span> &nbsp; Add each month $<span class="ws-blank"></span> &nbsp; Growth rate <span class="ws-blank"></span>% &nbsp; Years <span class="ws-blank"></span><br>My guess for the total: $<span class="ws-blank" style="width:80px"></span><div class="ws-work"></div></div>`;
        else if (q.type === "goal") html += `<div class="ws-q"><span class="num">${n}.</span> <b>${q.title || "Plan a savings goal"}</b><br>I'm saving for: <span class="ws-blank" style="width:180px"></span><br>It costs $<span class="ws-blank"></span> ÷ I save $<span class="ws-blank"></span> each week = <span class="ws-blank"></span> weeks<div class="ws-work" style="height:60px"></div></div>`;
        else if (q.type === "post") html += `<div class="ws-q"><span class="num">${n}.</span> <b>${q.title || "Design your post"}</b><br>Draw your post in the box, then write the caption and 1 to 5 hashtags.<div class="ws-work" style="height:150px"></div>Caption:<div class="ws-lines"><div></div><div></div></div>Hashtags:<div class="ws-lines"><div></div></div></div>`;
        else if (q.type === "calendar") html += `<div class="ws-q"><span class="num">${n}.</span> <b>${q.title || "Plan your posting week"}</b>${(q.days || ["Mon", "Wed", "Fri"]).map(d => `<div style="margin:6px 0;"><b>${d}:</b> <span class="ws-blank" style="width:70%"></span></div>`).join("")}</div>`;
        else if (q.type === "calc") html += `<div class="ws-q"><span class="num">${n}.</span> <b>${q.title}</b><br>Cost to make 1: $<span class="ws-blank"></span> + Shipping: $<span class="ws-blank"></span> + Site fee (${q.feePct == null ? 10 : q.feePct}% of price): $<span class="ws-blank"></span><br>My price: $<span class="ws-blank"></span> &nbsp; My profit: $<span class="ws-blank"></span><div class="ws-work"></div></div>`;
        else html += `<div class="ws-q"><span class="num">${n}.</span> ${q.question}<div class="ws-lines"><div></div>${q.multiline ? "<div></div><div></div>" : ""}</div></div>`;
      });
    }
    html += `<div class="ws-section">Part ${qPart + (quiz.length ? 1 : 0) + (builds.length ? 1 : 0)} · Think About It</div>
      <div class="ws-q"><span class="num">${n + 1}.</span> In your own words, what is the most important thing you learned in "${config.title}"?<div class="ws-lines"><div></div><div></div><div></div></div></div>
      <div class="ws-q"><span class="num">${n + 2}.</span> How could you use this idea in a business of your own, or in real life?<div class="ws-lines"><div></div><div></div><div></div></div></div>`;
    const top = (title, nameLines) => `<div class="ws-top"><div><div class="ws-brand">AI Innovators${courseTitle ? " · " + courseTitle : ""}</div>
        <div class="ws-title">${title}</div><div class="ws-sub">${config.tag || ""}</div></div>
        ${nameLines ? `<div class="ws-namebox">Name: <span></span><br>Date: <span class="short"></span></div>` : ""}</div>`;
    const foot = `<div class="ws-foot"><span>AI Innovators · Printable Worksheet</span><span>${config.title}</span></div>`;
    const box = document.createElement("div");
    box.id = "aiiWorksheet";
    box.innerHTML = `<div class="ws-bar"><button class="ws-print" onclick="window.aiiPrint()">&#128424; Print or Save as PDF</button><button class="ws-close" id="wsClose">Close</button></div>
      <div class="ws-page">${top(config.title + " · Worksheet", true)}${html}${foot}</div>
      ${key.length ? `<div class="ws-page ws-key">${top("Answer Key", false)}<div class="ws-dir">For grown-ups and teachers. The "Think About It" answers will be different for every student.</div>${key.join("")}${foot}</div>` : ""}`;
    document.body.appendChild(box);
    document.getElementById("wsClose").onclick = () => box.remove();
  }
  function addWorksheetButton(afterEl, id, cfg) {
    const h = (window.AIIHearts && window.AIIHearts.enabled()) ? window.AIIHearts : null;
    if (!h || !afterEl || document.getElementById(id)) return;
    const b = document.createElement("button");
    b.id = id; b.type = "button"; b.className = "btn ghost";
    b.style.cssText = "margin-top:12px;";
    b.innerHTML = "&#128221; Printable Worksheet" + (h.isPro() ? "" : " &#128274;");
    b.onclick = () => openWorksheet(cfg);
    afterEl.parentNode.insertBefore(b, afterEl.nextSibling);
  }

  window.aiiPrint = window.aiiPrint || function () {
    // Inside the iPhone/iPad app: ask the app to open the iOS print screen (AirPrint / Save as PDF)
    try {
      if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.print) {
        window.webkit.messageHandlers.print.postMessage("print");
        return;
      }
    } catch (e) {}
    window.print(); // normal browsers
  };
  window.AIIWorksheet = { open: openWorksheet, addButton: addWorksheetButton };
})();
