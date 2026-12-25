// Pro course extras: "My Store" builder, live profit calculator, customer chat.
// Used by lesson-engine.js through window.AIIProSteps.
(function () {
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  function getUser() { try { return JSON.parse(localStorage.getItem("aii_user") || "null") || {}; } catch (e) { return {}; } }

  // ---- The kid's store plan, saved on their account (syncs to the cloud with the rest of their progress) ----
  // plan = which saved plan to use: "myStore" (Online Store course) or "mySocial" (Social Media course)
  window.AIIStore = {
    get: function (plan) { return getUser()[plan || "myStore"] || {}; },
    set: function (key, value, plan) {
      plan = plan || "myStore";
      const u = getUser();
      if (!u || !Object.keys(u).length) return;
      u[plan] = u[plan] || {};
      u[plan][key] = value;
      u[plan].updatedAt = new Date().toISOString();
      localStorage.setItem("aii_user", JSON.stringify(u));
    }
  };

  const css = `
  body.pro-lesson { background: linear-gradient(180deg, #faf5ff 0%, #fffbeb 100%); }
  body.pro-lesson .lesson-tag { background: linear-gradient(135deg, #7c3aed, #f59e0b) !important; color: white !important; }
  body.pro-lesson .lesson-tag::before { content: "\\1F451  "; }
  body.pro-lesson .progress-fill { background: linear-gradient(90deg, #a855f7, #f59e0b) !important; }
  .ps-card { width: 100%; max-width: 600px; background: white; border-radius: 22px; padding: 22px 18px; box-shadow: 0 6px 24px rgba(124,58,237,.12); border: 3px solid #e9d5ff; text-align: center; }
  .ps-badge { display: inline-block; background: linear-gradient(135deg, #7c3aed, #f59e0b); color: white; font-weight: 900; font-size: 12px; letter-spacing: 1px; padding: 5px 12px; border-radius: 99px; margin-bottom: 10px; }
  .ps-q { font-size: 21px; font-weight: 900; color: #1e1b4b; margin-bottom: 6px; line-height: 1.3; }
  .ps-hint { color: #64748b; font-size: 15px; font-weight: 700; margin-bottom: 14px; line-height: 1.45; }
  .ps-chips { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin: 8px 0 12px; }
  .ps-chip { border: 2px solid #e9d5ff; background: #faf5ff; color: #6d28d9; font: inherit; font-weight: 800; font-size: 15px; padding: 9px 14px; border-radius: 99px; cursor: pointer; }
  .ps-chip.on { background: #7c3aed; color: white; border-color: #7c3aed; }
  .ps-input { width: 100%; font: inherit; font-size: 18px; font-weight: 700; padding: 13px 14px; border: 3px solid #e9d5ff; border-radius: 14px; outline: none; color: #1e1b4b; }
  .ps-input:focus { border-color: #a855f7; }
  textarea.ps-input { min-height: 96px; resize: vertical; font-size: 16px; }
  .ps-count { text-align: right; font-size: 12px; color: #94a3b8; font-weight: 800; margin-top: 4px; }
  .ps-saved { margin-top: 10px; color: #15803d; font-weight: 900; min-height: 22px; }
  .ps-tip { background: #fffbeb; border: 2px dashed #fcd34d; border-radius: 14px; padding: 10px 12px; font-size: 14px; color: #92400e; font-weight: 700; margin-top: 12px; text-align: left; }
  /* profit calculator */
  .pc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 12px 0; text-align: left; }
  .pc-grid label { font-size: 13px; font-weight: 900; color: #6d28d9; display: block; margin-bottom: 4px; }
  .pc-in { display: flex; align-items: center; border: 3px solid #e9d5ff; border-radius: 12px; padding: 0 10px; background: white; }
  .pc-in span { font-weight: 900; color: #64748b; }
  .pc-in input { border: none; outline: none; font: inherit; font-size: 20px; font-weight: 900; width: 100%; padding: 9px 4px; color: #1e1b4b; background: transparent; }
  .pc-fixed { font-size: 20px; font-weight: 900; padding: 9px 10px; border: 3px solid #f1f5f9; border-radius: 12px; color: #64748b; background: #f8fafc; }
  .pc-bar { display: flex; height: 26px; border-radius: 10px; overflow: hidden; margin: 10px 0 6px; background: #f1f5f9; }
  .pc-bar div { transition: width .25s; }
  .pc-legend { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; font-size: 12.5px; font-weight: 800; color: #475569; }
  .pc-legend i { display: inline-block; width: 11px; height: 11px; border-radius: 3px; margin-right: 4px; vertical-align: -1px; }
  .pc-result { font-size: 26px; font-weight: 900; margin-top: 10px; }
  .pc-goal { font-size: 14px; font-weight: 800; margin-top: 4px; }
  /* customer chat */
  .cc-phone { width: 100%; max-width: 420px; margin: 0 auto 14px; background: #f8fafc; border: 3px solid #e2e8f0; border-radius: 26px; overflow: hidden; }
  .cc-head { background: white; padding: 10px 14px; display: flex; align-items: center; gap: 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }
  .cc-av { width: 38px; height: 38px; border-radius: 50%; background: #ede9fe; display: flex; align-items: center; justify-content: center; font-size: 22px; }
  .cc-name { font-weight: 900; color: #1e1b4b; font-size: 15px; }
  .cc-sub { font-size: 12px; color: #22c55e; font-weight: 800; }
  .cc-body { padding: 14px 12px; display: flex; flex-direction: column; gap: 8px; }
  .cc-msg { align-self: flex-start; max-width: 85%; background: white; border: 1px solid #e2e8f0; border-radius: 18px 18px 18px 4px; padding: 10px 13px; text-align: left; font-size: 15.5px; font-weight: 700; color: #1e293b; opacity: 0; transform: translateY(6px); animation: ccIn .35s forwards; }
  .cc-me { align-self: flex-end; background: #7c3aed; color: white; border: none; border-radius: 18px 18px 4px 18px; }
  .cc-typing { align-self: flex-start; background: white; border: 1px solid #e2e8f0; border-radius: 18px; padding: 10px 14px; font-weight: 900; color: #94a3b8; letter-spacing: 3px; }
  @keyframes ccIn { to { opacity: 1; transform: none; } }
  .cc-ask { font-size: 18px; font-weight: 900; color: #1e1b4b; margin: 4px 0 10px; }
  .cc-opts .option { font-size: 15.5px; }
  .cc-opts .option.selected { border-color: #7c3aed; background: #f5f3ff; color: #5b21b6; }

  /* post designer */
  .pd-wrap { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; text-align: left; }
  .pd-post { background: white; border: 2px solid #e2e8f0; border-radius: 18px; overflow: hidden; box-shadow: 0 6px 18px rgba(15,23,42,.08); }
  .pd-top { display: flex; align-items: center; gap: 8px; padding: 9px 11px; }
  .pd-av { width: 30px; height: 30px; border-radius: 50%; background: linear-gradient(135deg,#7c3aed,#f59e0b); color: white; font-weight: 900; font-size: 14px; display: flex; align-items: center; justify-content: center; }
  .pd-handle { font-weight: 900; font-size: 13.5px; color: #0f172a; }
  .pd-img { aspect-ratio: 1 / 1; display: flex; align-items: center; justify-content: center; flex-direction: column; gap: 6px; padding: 12px; text-align: center; }
  .pd-pic { font-size: 70px; line-height: 1; }
  .pd-head { font-family: "Fredoka", sans-serif; font-weight: 700; font-size: 22px; line-height: 1.15; word-break: break-word; }
  .pd-acts { display: flex; gap: 14px; padding: 8px 12px 2px; font-size: 20px; }
  .pd-likes { padding: 0 12px; font-size: 13px; font-weight: 900; color: #0f172a; }
  .pd-cap { padding: 4px 12px 12px; font-size: 13.5px; font-weight: 700; color: #1e293b; line-height: 1.4; word-break: break-word; white-space: pre-wrap; }
  .pd-cap .tag { color: #2563eb; }
  .pd-label { font-size: 13px; font-weight: 900; color: #6d28d9; margin: 10px 0 5px; }
  .pd-label:first-child { margin-top: 0; }
  .pd-row { display: flex; flex-wrap: wrap; gap: 6px; }
  .pd-sw { width: 34px; height: 34px; border-radius: 10px; border: 3px solid white; box-shadow: 0 0 0 2px #e2e8f0; cursor: pointer; }
  .pd-sw.on { box-shadow: 0 0 0 3px #7c3aed; }
  .pd-pk { font-size: 24px; width: 42px; height: 42px; border-radius: 12px; border: 2px solid #e9d5ff; background: #faf5ff; cursor: pointer; }
  .pd-pk.on { border-color: #7c3aed; background: #ede9fe; }
  .pd-tag { border: 2px solid #dbeafe; background: #eff6ff; color: #1d4ed8; font: inherit; font-weight: 800; font-size: 13px; padding: 6px 10px; border-radius: 99px; cursor: pointer; }
  .pd-tag.on { background: #2563eb; color: white; border-color: #2563eb; }
  .pd-check { margin-top: 10px; font-size: 13.5px; font-weight: 800; line-height: 1.7; }
  @media (max-width: 560px) { .pd-wrap { grid-template-columns: 1fr; } .pd-post { max-width: 320px; margin: 0 auto; } }
  /* post or not */
  .pn-card { background: white; border: 3px solid #e2e8f0; border-radius: 20px; padding: 22px 16px; min-height: 140px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; font-size: 18px; font-weight: 800; color: #1e293b; box-shadow: 0 6px 18px rgba(15,23,42,.08); transition: transform .25s, opacity .25s; }
  .pn-card .pn-ic { font-size: 44px; }
  .pn-card.out-ok { transform: translateX(60px) rotate(6deg); opacity: 0; }
  .pn-card.out-no { transform: translateX(-60px) rotate(-6deg); opacity: 0; }
  .pn-btns { display: flex; gap: 10px; margin-top: 14px; }
  .pn-btns button { flex: 1; border: none; border-radius: 16px; padding: 15px 8px; font: inherit; font-size: 16px; font-weight: 900; color: white; cursor: pointer; }
  .pn-no { background: #ef4444; box-shadow: 0 4px 0 #b91c1c; } .pn-yes { background: #22c55e; box-shadow: 0 4px 0 #15803d; }
  .pn-count { font-size: 13px; font-weight: 900; color: #94a3b8; margin-bottom: 8px; }
  .pn-res { text-align: left; margin-top: 12px; font-size: 14px; font-weight: 700; line-height: 1.5; }
  .pn-res div { padding: 6px 10px; border-radius: 10px; margin-bottom: 5px; }
  /* calendar */
  .cal-days { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 10px 0 12px; }
  .cal-day { border: 3px solid #e9d5ff; border-radius: 14px; padding: 8px 6px; min-height: 92px; background: #fdfcff; cursor: pointer; text-align: center; }
  .cal-day.on { border-color: #7c3aed; background: #f5f3ff; }
  .cal-day b { display: block; font-size: 13px; color: #6d28d9; letter-spacing: .5px; }
  .cal-day span { display: block; font-size: 13px; font-weight: 800; color: #1e293b; margin-top: 4px; line-height: 1.3; }
  .cal-day span.empty { color: #cbd5e1; }
  @media (max-width: 420px) { .cal-day { min-height: 104px; } .cal-day span { font-size: 12px; } }
  
  /* money growth simulator */
  .gr-in { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; text-align: left; margin: 10px 0 6px; }
  .gr-in label { font-size: 13px; font-weight: 900; color: #6d28d9; display: block; margin-bottom: 4px; }
  .gr-rates { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; margin: 6px 0; }
  .gr-years { display: flex; align-items: center; gap: 10px; font-weight: 900; color: #1e1b4b; margin: 8px 0; }
  .gr-years input { flex: 1; accent-color: #7c3aed; }
  .gr-chart { display: flex; align-items: flex-end; gap: 2px; height: 150px; padding: 8px 4px 0; border-bottom: 2px solid #e2e8f0; margin-top: 6px; }
  .gr-bar { flex: 1; display: flex; flex-direction: column-reverse; min-width: 2px; border-radius: 4px 4px 0 0; overflow: hidden; }
  .gr-bar i { display: block; transition: height .25s; }
  .gr-axis { display: flex; justify-content: space-between; font-size: 11px; font-weight: 800; color: #94a3b8; margin-top: 3px; }
  .gr-sum { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 10px; }
  .gr-sum div { background: #f8fafc; border-radius: 12px; padding: 8px 4px; }
  .gr-sum b { display: block; font-size: 18px; color: #1e1b4b; }
  .gr-sum span { font-size: 11px; font-weight: 900; color: #64748b; text-transform: uppercase; }
  /* savings goal */
  .gl-jar { height: 22px; background: #f1f5f9; border-radius: 99px; overflow: hidden; margin: 10px 0 6px; }
  .gl-jar div { height: 100%; background: linear-gradient(90deg, #a855f7, #22c55e); border-radius: 99px; transition: width .3s; }
  .gl-res { font-size: 20px; font-weight: 900; color: #1e1b4b; margin-top: 6px; }
  .gl-sub { font-size: 14px; font-weight: 800; color: #64748b; }
  @media (max-width: 420px) { .gr-sum b { font-size: 15px; } }
    @media (max-width: 480px) { .pc-grid { grid-template-columns: 1fr 1fr; } .ps-q { font-size: 19px; } }
  `;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function bar(c, label, disabled) {
    return `<div class="action-bar"><button class="btn go" id="psNext" ${disabled ? "disabled" : ""}>${label}</button></div>`;
  }

  // ---- 1. Store builder: kid makes a real decision for THEIR store ----
  function build(s, c, api) {
    const saved = window.AIIStore.get(s.plan)[s.key] || "";
    const max = s.max || (s.multiline ? 220 : 60);
    const chipHtml = (s.choices || []).map(ch => `<button type="button" class="ps-chip${saved === ch ? " on" : ""}" data-v="${esc(ch)}">${esc(ch)}</button>`).join("");
    const field = s.multiline
      ? `<textarea class="ps-input" id="psIn" maxlength="${max}" placeholder="${esc(s.placeholder || "")}">${esc(saved)}</textarea>`
      : `<input class="ps-input" id="psIn" maxlength="${max}" placeholder="${esc(s.placeholder || "")}" value="${esc(saved)}" autocomplete="off">`;
    c.innerHTML = `<div class="ps-card"><div style="margin-bottom:4px"><img src="icons/${s.plan === "mySocial" ? "social-media" : s.plan === "myMoney" ? "investing" : "online-store"}.svg" alt="" width="54" height="54"></div><div class="ps-badge">${s.plan === "mySocial" ? "MY SOCIAL PLAN" : s.plan === "myMoney" ? "MY MONEY PLAN" : "MY STORE BUILDER"}</div>
      <div class="ps-q">${s.question}</div>${s.hint ? `<div class="ps-hint">${s.hint}</div>` : ""}
      ${chipHtml ? `<div class="ps-chips">${chipHtml}</div>${s.choicesOnly ? "" : `<div class="ps-hint" style="margin:0 0 6px;">...or type your own:</div>`}` : ""}
      ${s.choicesOnly ? `<input type="hidden" id="psIn" value="${esc(saved)}">` : field}
      ${s.choicesOnly ? "" : `<div class="ps-count" id="psCount"></div>`}
      ${s.tip ? `<div class="ps-tip">&#128161; ${s.tip}</div>` : ""}
      <div class="ps-saved" id="psSaved"></div></div>` + bar(c, "Save to My Store", !saved);
    const inp = c.querySelector("#psIn"), btn = c.querySelector("#psNext"), cnt = c.querySelector("#psCount");
    let isSaved = false;
    const upd = () => { if (isSaved) return; const v = inp.value.trim(); btn.disabled = v.length < (s.min || 2); if (cnt) cnt.textContent = inp.value.length + " / " + max; };
    c.querySelectorAll(".ps-chip").forEach(b => b.onclick = () => {
      if (isSaved) return;
      c.querySelectorAll(".ps-chip").forEach(x => x.classList.remove("on")); b.classList.add("on");
      inp.value = b.dataset.v; upd();
    });
    if (inp.tagName !== "INPUT" || inp.type !== "hidden") inp.oninput = upd;
    inp.onkeydown = e => { if (e.key === "Enter" && !s.multiline && !btn.disabled) { e.preventDefault(); btn.click(); } };
    upd();
    btn.onclick = () => {
      if (isSaved) return;
      isSaved = true;
      window.AIIStore.set(s.key, inp.value.trim().slice(0, max), s.plan);
      if (window.AIISound && window.AIISound.correct) window.AIISound.correct();
      c.querySelector("#psSaved").textContent = "\u2705 Saved to your store plan!";
      btn.disabled = true;
      setTimeout(api.next, 700);
    };
  }

  // ---- 2. Live profit calculator ----
  function calc(s, c, api) {
    const store = window.AIIStore.get();
    const useSaved = s.useSaved && store.price;
    const v0 = { cost: useSaved ? store.cost : s.cost, ship: useSaved ? store.shipping : s.shipping, price: useSaved ? store.price : s.price };
    const fee = s.feePct == null ? 10 : s.feePct;
    c.innerHTML = `<div class="ps-card"><div class="ps-badge">&#129518; PROFIT CALCULATOR</div>
      <div class="ps-q">${s.title}</div>${s.body ? `<div class="ps-hint">${s.body}</div>` : ""}
      <div class="pc-grid">
        <div><label>Cost to make 1</label><div class="pc-in"><span>$</span><input id="pcCost" type="number" min="0" step="0.5" inputmode="decimal" value="${v0.cost}"></div></div>
        <div><label>Shipping (you pay)</label><div class="pc-in"><span>$</span><input id="pcShip" type="number" min="0" step="0.5" inputmode="decimal" value="${v0.ship}"></div></div>
        <div><label>Selling site fee</label><div class="pc-fixed">${fee}%</div></div>
        <div><label>Your price</label><div class="pc-in" style="border-color:#a855f7;"><span>$</span><input id="pcPrice" type="number" min="0" step="0.5" inputmode="decimal" value="${v0.price}"></div></div>
      </div>
      <div class="pc-bar" id="pcBar"></div>
      <div class="pc-legend"><span><i style="background:#f97316"></i>Cost</span><span><i style="background:#38bdf8"></i>Shipping</span><span><i style="background:#94a3b8"></i>Fee</span><span><i style="background:#22c55e"></i>Profit</span></div>
      <div class="pc-result" id="pcRes"></div><div class="pc-goal" id="pcGoal"></div>
      ${s.tip ? `<div class="ps-tip">&#128161; ${s.tip}</div>` : ""}</div>` + bar(c, s.saveToStore ? "Save My Price" : "Continue", !!s.goal);
    const $ = id => c.querySelector(id), btn = $("#psNext");
    const num = el => Math.max(0, parseFloat(el.value) || 0);
    const money = n => (n < 0 ? "-$" : "$") + Math.abs(n).toFixed(2).replace(/\.00$/, "");
    function upd() {
      const cost = num($("#pcCost")), ship = num($("#pcShip")), price = num($("#pcPrice"));
      const f = Math.round(price * fee) / 100, profit = Math.round((price - cost - ship - f) * 100) / 100;
      const base = Math.max(price, cost + ship + f, 0.01);
      const pct = n => Math.max(0, n) / base * 100 + "%";
      $("#pcBar").innerHTML = `<div style="width:${pct(cost)};background:#f97316"></div><div style="width:${pct(ship)};background:#38bdf8"></div><div style="width:${pct(f)};background:#94a3b8"></div><div style="width:${pct(profit)};background:#22c55e"></div>`;
      $("#pcRes").innerHTML = profit >= 0 ? `Profit: <span style="color:#16a34a">${money(profit)}</span> each` : `Loss: <span style="color:#dc2626">${money(profit)}</span> each &#128556;`;
      let ok = true;
      if (s.goal) {
        ok = profit >= s.goal.minProfit && (!s.goal.maxPrice || price <= s.goal.maxPrice);
        $("#pcGoal").innerHTML = ok ? `<span style="color:#16a34a">\u2705 Goal reached!</span>` :
          `<span style="color:#7c3aed">\u{1F3AF} Goal: make at least ${money(s.goal.minProfit)} profit${s.goal.maxPrice ? ` with a price of ${money(s.goal.maxPrice)} or less` : ""}</span>`;
      }
      btn.disabled = !ok || price <= 0;
      return { cost, ship, price };
    }
    c.querySelectorAll("input").forEach(i => i.oninput = upd);
    upd();
    btn.onclick = () => {
      const v = upd();
      if (s.saveToStore) { window.AIIStore.set("cost", v.cost); window.AIIStore.set("shipping", v.ship); window.AIIStore.set("price", v.price); }
      if (s.goal && window.AIISound && window.AIISound.correct) window.AIISound.correct();
      api.next();
    };
  }

  // ---- 3. Customer chat: pick the best reply (scored like a quiz question) ----
  function chat(s, c, api) {
    api.countQuestion();
    s.options = api.shuffle(s.options);
    const msgs = (s.messages || []).map((m, i) => `<div class="cc-msg${m.me ? " cc-me" : ""}" style="animation-delay:${0.35 + i * 0.6}s">${m.text || m}</div>`).join("");
    c.innerHTML = `<div class="question-block" style="width:100%;max-width:600px;">
      <div class="ps-badge">&#128172; CUSTOMER CHAT</div>
      <div class="cc-phone"><div class="cc-head"><div class="cc-av">${s.avatar || "\u{1F642}"}</div><div><div class="cc-name">${esc(s.customer || "Customer")}</div><div class="cc-sub">${esc(s.sub || "online now")}</div></div></div>
      <div class="cc-body">${msgs}</div></div>
      <div class="cc-ask">${s.question || "What's the best reply?"}</div>
      <div class="options cc-opts">${s.options.map((o, i) => `<button class="option" onclick="window._lessonSelectMC(${i})" data-idx="${i}"><div class="option-letter">${String.fromCharCode(65 + i)}</div><div>${o.text}</div></button>`).join("")}</div>
      </div><div class="action-bar"><button class="btn go" id="checkBtn" disabled onclick="window._lessonCheckMC()">Send Reply</button></div>`;
  }


  // ---- 4. Post Designer: design a social media post with a live phone preview ----
  function post(s, c, api) {
    const plan = s.plan || "mySocial";
    const P = window.AIIStore.get(plan), old = P.post || {};
    const handle = "@" + String(P.brandName || "mybusiness").toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 18) || "@mybusiness";
    const colors = s.colors || ["#fde68a", "#c4b5fd", "#a7f3d0", "#fbcfe8", "#bfdbfe", "#1e1b4b"];
    const pics = s.pictures || ["\u{1F4E6}", "\u{1F381}", "\u2728", "\u{1F3A8}", "\u{1F36A}", "\u{1F4F8}", "\u{1F680}", "\u{1F496}"];
    const tags = s.hashtags || ["#smallbusiness", "#handmade", "#kidbiz", "#shopsmall", "#newproduct", "#behindthescenes", "#giveaway", "#art"];
    const st = { color: old.color || colors[0], pic: old.pic || pics[0], head: old.headline || "", cap: old.caption || "", tags: (old.tags || []).slice() };
    const maxTags = s.maxTags || 5;
    c.innerHTML = `<div class="ps-card" style="max-width:720px"><div class="ps-badge">&#128241; POST DESIGNER</div>
      <div class="ps-q">${s.title || "Design your post!"}</div>${s.body ? `<div class="ps-hint">${s.body}</div>` : ""}
      <div class="pd-wrap"><div>
        <div class="pd-label">1. Background</div><div class="pd-row" id="pdColors">${colors.map(col => `<button type="button" class="pd-sw" data-v="${col}" style="background:${col}" aria-label="color"></button>`).join("")}</div>
        <div class="pd-label">2. Picture</div><div class="pd-row" id="pdPics">${pics.map(pc => `<button type="button" class="pd-pk" data-v="${pc}">${pc}</button>`).join("")}</div>
        <div class="pd-label">3. Big words on the picture</div><input class="ps-input" id="pdHead" maxlength="40" placeholder="${esc(s.headPlaceholder || "e.g. NEW colors are here!")}" value="${esc(st.head)}" style="font-size:16px;padding:10px 12px;">
        <div class="pd-label">4. Caption</div><textarea class="ps-input" id="pdCap" maxlength="220" placeholder="${esc(s.capPlaceholder || "Hook + info + what to do next. e.g. Our glow stickers just dropped! 20 per pack. Tap the link to shop!")}" style="font-size:15px;min-height:84px;">${esc(st.cap)}</textarea>
        <div class="pd-label">5. Hashtags (pick up to ${maxTags})</div><div class="pd-row" id="pdTags">${tags.map(t => `<button type="button" class="pd-tag" data-v="${t}">${t}</button>`).join("")}</div>
        <div class="pd-check" id="pdCheck"></div>
      </div><div>
        <div class="pd-post"><div class="pd-top"><div class="pd-av">${esc((P.brandName || "M")[0].toUpperCase())}</div><div class="pd-handle">${esc(handle)}</div></div>
          <div class="pd-img" id="pdImg"><div class="pd-pic" id="pvPic"></div><div class="pd-head" id="pvHead"></div></div>
          <div class="pd-acts">&#129293; &#128172; &#10148;</div><div class="pd-likes" id="pvLikes">0 likes</div>
          <div class="pd-cap" id="pvCap"></div></div>
      </div></div>
      ${s.tip ? `<div class="ps-tip">&#128161; ${s.tip}</div>` : ""}<div class="ps-saved" id="psSaved"></div></div>
      <div class="action-bar"><button class="btn go" id="psNext" disabled>Save My Post</button></div>`;
    const $ = q => c.querySelector(q), btn = $("#psNext");
    let isSaved = false;
    const dark = col => { const n = parseInt(col.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 < 140; };
    function upd() {
      if (isSaved) return;
      st.head = $("#pdHead").value; st.cap = $("#pdCap").value;
      c.querySelectorAll("#pdColors .pd-sw").forEach(b => b.classList.toggle("on", b.dataset.v === st.color));
      c.querySelectorAll("#pdPics .pd-pk").forEach(b => b.classList.toggle("on", b.dataset.v === st.pic));
      c.querySelectorAll("#pdTags .pd-tag").forEach(b => b.classList.toggle("on", st.tags.includes(b.dataset.v)));
      $("#pdImg").style.background = st.color; $("#pvHead").style.color = dark(st.color) ? "#fff" : "#1e1b4b";
      $("#pvPic").textContent = st.pic; $("#pvHead").textContent = st.head || "Your big words";
      $("#pvCap").innerHTML = '<b>' + esc(handle.slice(1)) + '</b> ' + (st.cap ? esc(st.cap) : '<span style="color:#94a3b8">Your caption shows here...</span>') + (st.tags.length ? ' <span class="tag">' + st.tags.map(esc).join(" ") + '</span>' : "");
      const hasCTA = /\b(tap|click|shop|order|buy|visit|comment|link|dm|ask|get yours|check)\b/i.test(st.cap);
      const checks = [
        [st.head.trim().length >= 3, "Big words on the picture"],
        [st.cap.trim().length >= 15, "A caption (at least a sentence)"],
        [hasCTA, 'A "call to action" (like "tap the link to shop" or "comment below")'],
        [st.tags.length >= 1, "1 to " + maxTags + " hashtags that match"]
      ];
      const score = checks.filter(x => x[0]).length;
      $("#pvLikes").textContent = [3, 12, 48, 130, 286][score] + " likes";
      $("#pdCheck").innerHTML = checks.map(x => (x[0] ? "\u2705 " : "\u2B1C ") + x[1]).join("<br>");
      btn.disabled = score < 4;
    }
    c.querySelectorAll("#pdColors .pd-sw").forEach(b => b.onclick = () => { st.color = b.dataset.v; upd(); });
    c.querySelectorAll("#pdPics .pd-pk").forEach(b => b.onclick = () => { st.pic = b.dataset.v; upd(); });
    c.querySelectorAll("#pdTags .pd-tag").forEach(b => b.onclick = () => {
      const t = b.dataset.v, i = st.tags.indexOf(t);
      if (i >= 0) st.tags.splice(i, 1); else if (st.tags.length < maxTags) st.tags.push(t);
      else { $("#psSaved").innerHTML = '<span style="color:#7c3aed">Too many hashtags look spammy! Max ' + maxTags + '.</span>'; setTimeout(() => { if (!isSaved) $("#psSaved").textContent = ""; }, 1800); }
      upd();
    });
    $("#pdHead").oninput = upd; $("#pdCap").oninput = upd;
    upd();
    btn.onclick = () => {
      if (isSaved) return; isSaved = true;
      window.AIIStore.set("post", { color: st.color, pic: st.pic, headline: st.head.trim().slice(0, 40), caption: st.cap.trim().slice(0, 220), tags: st.tags.slice(0, maxTags) }, plan);
      if (window.AIISound && window.AIISound.correct) window.AIISound.correct();
      $("#psSaved").textContent = "\u2705 Saved to your social media plan!";
      btn.disabled = true;
      setTimeout(api.next, 800);
    };
  }

  // ---- 5. "Post or Not?": sort cards into OK to post / don't post (scored) ----
  function sort(s, c, api) {
    api.countQuestion();
    const items = api.shuffle(s.items.slice());
    const answers = [];
    let i = 0;
    c.innerHTML = `<div class="ps-card"><div class="ps-badge">&#128721; ${esc(s.badge || "POST OR NOT?")}</div>
      <div class="ps-q">${s.question || "Is it OK to post this?"}</div>${s.hint ? `<div class="ps-hint">${s.hint}</div>` : ""}
      <div class="pn-count" id="pnCount"></div><div id="pnStage"></div>
      <div class="pn-btns" id="pnBtns"><button type="button" class="pn-no" id="pnNo">&#128721; ${esc(s.noLabel || "Don't post")}</button><button type="button" class="pn-yes" id="pnYes">&#9989; ${esc(s.yesLabel || "OK to post")}</button></div>
      <div class="pn-res" id="pnRes"></div></div>`;
    const stage = c.querySelector("#pnStage");
    function show() {
      c.querySelector("#pnCount").textContent = "Card " + (i + 1) + " of " + items.length;
      const it = items[i];
      stage.innerHTML = `<div class="pn-card" id="pnCard">${it.icon ? `<div class="pn-ic">${it.icon}</div>` : ""}<div>${it.text}</div></div>`;
    }
    let busy = false;
    function pick(ok) {
      if (busy || i >= items.length) return; busy = true;
      answers.push(ok);
      const card = c.querySelector("#pnCard"); card.classList.add(ok ? "out-ok" : "out-no");
      setTimeout(() => {
        i++; busy = false;
        if (i < items.length) { show(); return; }
        c.querySelector("#pnBtns").style.display = "none"; stage.innerHTML = ""; c.querySelector("#pnCount").textContent = "";
        const wrong = items.filter((it, k) => answers[k] !== it.ok);
        c.querySelector("#pnRes").innerHTML = items.map((it, k) => `<div style="background:${answers[k] === it.ok ? "#dcfce7" : "#fee2e2"}">${answers[k] === it.ok ? "\u2705" : "\u274C"} ${it.text} <b>(${esc(it.ok ? (s.yesLabel || "OK to post") : (s.noLabel || "Don't post"))})</b>${answers[k] !== it.ok && it.why ? `<br><span style="font-weight:600">${it.why}</span>` : ""}</div>`).join("");
        api.feedback(wrong.length === 0, wrong.length === 0 ? (s.correctMsg || "You sorted every card right!") : (s.wrongMsg || ("You missed " + wrong.length + ". Look at the red cards to see why.")));
      }, 260);
    }
    c.querySelector("#pnYes").onclick = () => pick(true);
    c.querySelector("#pnNo").onclick = () => pick(false);
    show();
  }

  // ---- 6. Content Calendar: choose a post idea for each day ----
  function calendar(s, c, api) {
    const plan = s.plan || "mySocial";
    const days = s.days || ["Mon", "Wed", "Fri"];
    const cal = Object.assign({}, window.AIIStore.get(plan).calendar || {});
    let cur = days.find(d => !cal[d]) || days[0];
    c.innerHTML = `<div class="ps-card"><div class="ps-badge">&#128197; CONTENT CALENDAR</div>
      <div class="ps-q">${s.title || "Plan your posting week!"}</div>${s.body ? `<div class="ps-hint">${s.body}</div>` : ""}
      <div class="cal-days" id="calDays"></div><div class="ps-hint" id="calAsk" style="margin-bottom:6px"></div>
      <div class="ps-chips" id="calIdeas">${s.ideas.map(x => `<button type="button" class="ps-chip" data-v="${esc(x)}">${esc(x)}</button>`).join("")}</div>
      ${s.tip ? `<div class="ps-tip">&#128161; ${s.tip}</div>` : ""}<div class="ps-saved" id="psSaved"></div></div>
      <div class="action-bar"><button class="btn go" id="psNext" disabled>Save My Calendar</button></div>`;
    const btn = c.querySelector("#psNext");
    let isSaved = false;
    function upd() {
      c.querySelector("#calDays").innerHTML = days.map(d => `<div class="cal-day${d === cur ? " on" : ""}" data-d="${d}"><b>${d.toUpperCase()}</b>${cal[d] ? `<span>${esc(cal[d])}</span>` : `<span class="empty">tap to plan</span>`}</div>`).join("");
      c.querySelectorAll(".cal-day").forEach(el => el.onclick = () => { if (isSaved) return; cur = el.dataset.d; upd(); });
      c.querySelectorAll("#calIdeas .ps-chip").forEach(b => b.classList.toggle("on", cal[cur] === b.dataset.v));
      c.querySelector("#calAsk").innerHTML = "Pick an idea for <b>" + cur + "</b>:";
      const filled = days.filter(d => cal[d]).length, unique = new Set(days.map(d => cal[d]).filter(Boolean)).size;
      btn.disabled = filled < days.length || unique < days.length;
      c.querySelector("#psSaved").innerHTML = filled === days.length && unique < days.length ? '<span style="color:#7c3aed">Mix it up! Pick a different idea for each day.</span>' : "";
    }
    c.querySelectorAll("#calIdeas .ps-chip").forEach(b => b.onclick = () => {
      if (isSaved) return;
      cal[cur] = b.dataset.v;
      const next = days.find(d => !cal[d]); if (next) cur = next;
      upd();
    });
    upd();
    btn.onclick = () => {
      if (isSaved) return; isSaved = true;
      window.AIIStore.set("calendar", cal, plan);
      if (window.AIISound && window.AIISound.correct) window.AIISound.correct();
      c.querySelector("#psSaved").textContent = "\u2705 Calendar saved!";
      btn.disabled = true;
      setTimeout(api.next, 800);
    };
  }


  // ---- 7. Money Growth Simulator (compound interest, added to monthly) ----
  function money(n) { return "$" + Math.round(n).toLocaleString("en-US"); }
  function grow(s, c, api) {
    const plan = s.plan || "myMoney";
    const saved = s.useSaved ? (window.AIIStore.get(plan).growth || {}) : {};
    const rates = s.rates || [{ label: "Piggy bank 0%", rate: 0 }, { label: "Savings 4%", rate: 4 }, { label: "Stock market avg. 7%", rate: 7 }];
    const st = { start: saved.start != null ? saved.start : s.start, monthly: saved.monthly != null ? saved.monthly : s.monthly, rate: saved.rate != null ? saved.rate : s.rate, years: saved.years || s.years || 10 };
    const maxY = s.maxYears || 50;
    c.innerHTML = `<div class="ps-card"><div class="ps-badge">&#128200; MONEY GROWTH SIMULATOR</div>
      <div class="ps-q">${s.title}</div>${s.body ? `<div class="ps-hint">${s.body}</div>` : ""}
      <div class="gr-in"><div><label>Start with</label><div class="pc-in"><span>$</span><input id="grStart" type="number" min="0" step="10" inputmode="decimal" value="${st.start}"></div></div>
        <div><label>Add every month</label><div class="pc-in"><span>$</span><input id="grMonthly" type="number" min="0" step="5" inputmode="decimal" value="${st.monthly}"></div></div></div>
      <div class="gr-rates" id="grRates">${rates.map(r => `<button type="button" class="ps-chip" data-r="${r.rate}">${esc(r.label)}</button>`).join("")}</div>
      <div class="gr-years"><span>Years:</span><input id="grYears" type="range" min="1" max="${maxY}" value="${st.years}"><span id="grYv" style="min-width:28px">${st.years}</span></div>
      <div class="gr-chart" id="grChart"></div><div class="gr-axis"><span>Year 1</span><span id="grEnd"></span></div>
      <div class="pc-legend" style="margin-top:6px"><span><i style="background:#38bdf8"></i>Money you put in</span><span><i style="background:#22c55e"></i>Growth (interest)</span></div>
      <div class="gr-sum"><div><b id="grTot"></b><span>Total</span></div><div><b id="grIn"></b><span>You put in</span></div><div><b id="grGrow" style="color:#16a34a"></b><span>Growth</span></div></div>
      <div class="pc-goal" id="grGoal"></div>
      <div class="ps-tip">&#128161; ${s.tip || "Rates here are examples, not promises. Real investments can go up AND down."}</div></div>
      <div class="action-bar"><button class="btn go" id="psNext" ${s.goal ? "disabled" : ""}>${s.saveToPlan ? "Save My Plan" : "Continue"}</button></div>`;
    const $ = q => c.querySelector(q), btn = $("#psNext");
    let isSaved = false;
    function sim() {
      const r = st.rate / 100 / 12, out = [];
      let bal = st.start, put = st.start;
      for (let y = 1; y <= st.years; y++) {
        for (let m = 0; m < 12; m++) { bal = bal * (1 + r) + st.monthly; put += st.monthly; }
        out.push({ bal: bal, put: put });
      }
      return out;
    }
    function upd() {
      if (isSaved) return;
      st.start = Math.max(0, parseFloat($("#grStart").value) || 0);
      st.monthly = Math.max(0, parseFloat($("#grMonthly").value) || 0);
      st.years = +$("#grYears").value; $("#grYv").textContent = st.years;
      c.querySelectorAll("#grRates .ps-chip").forEach(b => b.classList.toggle("on", +b.dataset.r === st.rate));
      const d = sim(), last = d[d.length - 1], top = Math.max(1, last.bal);
      $("#grChart").innerHTML = d.map(p => `<div class="gr-bar" style="height:${p.bal / top * 100}%"><i style="height:${p.put / p.bal * 100}%;background:#38bdf8"></i><i style="height:${(1 - p.put / p.bal) * 100}%;background:#22c55e"></i></div>`).join("");
      $("#grEnd").textContent = "Year " + st.years;
      $("#grTot").textContent = money(last.bal); $("#grIn").textContent = money(last.put); $("#grGrow").textContent = money(last.bal - last.put);
      let ok = true;
      if (s.goal) {
        ok = last.bal >= s.goal.target && (!s.goal.maxMonthly || st.monthly <= s.goal.maxMonthly) && (!s.goal.maxYears || st.years <= s.goal.maxYears);
        $("#grGoal").innerHTML = ok ? '<span style="color:#16a34a">\u2705 Goal reached!</span>' : '<span style="color:#7c3aed">\u{1F3AF} Goal: grow to ' + money(s.goal.target) + (s.goal.maxMonthly ? ", adding " + money(s.goal.maxMonthly) + " a month or less" : "") + (s.goal.maxYears ? ", in " + s.goal.maxYears + " years or less" : "") + '</span>';
      }
      btn.disabled = !ok;
      return last;
    }
    c.querySelectorAll("#grRates .ps-chip").forEach(b => b.onclick = () => { st.rate = +b.dataset.r; upd(); });
    $("#grStart").oninput = upd; $("#grMonthly").oninput = upd; $("#grYears").oninput = upd;
    upd();
    btn.onclick = () => {
      if (isSaved) return;
      const last = upd();
      if (s.saveToPlan) window.AIIStore.set("growth", { start: st.start, monthly: st.monthly, rate: st.rate, years: st.years, total: Math.round(last.bal), put: Math.round(last.put) }, plan);
      isSaved = true;
      if ((s.goal || s.saveToPlan) && window.AIISound && window.AIISound.correct) window.AIISound.correct();
      api.next();
    };
  }

  // ---- 8. Savings Goal Planner ----
  function goal(s, c, api) {
    const plan = s.plan || "myMoney";
    const g = window.AIIStore.get(plan).goal || {};
    c.innerHTML = `<div class="ps-card"><div class="ps-badge">&#127919; SAVINGS GOAL PLANNER</div>
      <div class="ps-q">${s.title || "Plan a savings goal!"}</div>${s.body ? `<div class="ps-hint">${s.body}</div>` : ""}
      <div class="pd-label" style="text-align:left">What are you saving for?</div>
      <div class="ps-chips" id="glIdeas">${(s.ideas || []).map(x => `<button type="button" class="ps-chip" data-v="${esc(x)}">${esc(x)}</button>`).join("")}</div>
      <input class="ps-input" id="glItem" maxlength="40" placeholder="e.g. New headphones" value="${esc(g.item || "")}">
      <div class="gr-in"><div><label>It costs</label><div class="pc-in"><span>$</span><input id="glCost" type="number" min="1" step="1" inputmode="decimal" value="${g.cost || s.cost || 60}"></div></div>
        <div><label>I'll save each week</label><div class="pc-in"><span>$</span><input id="glWeek" type="number" min="1" step="1" inputmode="decimal" value="${g.weekly || s.weekly || 5}"></div></div></div>
      <div class="gl-jar"><div id="glBar"></div></div>
      <div class="gl-res" id="glRes"></div><div class="gl-sub" id="glSub"></div>
      ${s.tip ? `<div class="ps-tip">&#128161; ${s.tip}</div>` : ""}<div class="ps-saved" id="psSaved"></div></div>
      <div class="action-bar"><button class="btn go" id="psNext" disabled>Save My Goal</button></div>`;
    const $ = q => c.querySelector(q), btn = $("#psNext");
    let isSaved = false, t = 0;
    function upd() {
      if (isSaved) return;
      const item = $("#glItem").value.trim(), cost = Math.max(0, parseFloat($("#glCost").value) || 0), wk = Math.max(0, parseFloat($("#glWeek").value) || 0);
      c.querySelectorAll("#glIdeas .ps-chip").forEach(b => b.classList.toggle("on", b.dataset.v === item));
      const weeks = wk > 0 ? Math.ceil(cost / wk) : 0;
      $("#glRes").innerHTML = wk > 0 && cost > 0 ? `<span style="color:#7c3aed">${weeks}</span> week${weeks === 1 ? "" : "s"} to reach your goal!` : "Type a cost and a weekly amount.";
      const when = new Date(Date.now() + weeks * 7 * 864e5);
      $("#glSub").textContent = wk > 0 && cost > 0 ? "That's about " + (weeks >= 9 ? Math.round(weeks / 4.3) + " months" : weeks + " weeks") + ", around " + when.toLocaleDateString("en-US", { month: "long", day: "numeric" }) + "." : "";
      clearInterval(t); let w = 0; $("#glBar").style.width = "0%";
      if (weeks > 0) t = setInterval(() => { w = Math.min(100, w + 100 / Math.min(weeks, 25)); $("#glBar").style.width = w + "%"; if (w >= 100) clearInterval(t); }, 60);
      btn.disabled = !(item.length >= 2 && cost > 0 && wk > 0);
      return { item, cost, wk, weeks };
    }
    c.querySelectorAll("#glIdeas .ps-chip").forEach(b => b.onclick = () => { $("#glItem").value = b.dataset.v; upd(); });
    $("#glItem").oninput = upd; $("#glCost").oninput = upd; $("#glWeek").oninput = upd;
    upd();
    btn.onclick = () => {
      if (isSaved) return;
      const v = upd(); isSaved = true; clearInterval(t);
      window.AIIStore.set("goal", { item: v.item.slice(0, 40), cost: v.cost, weekly: v.wk, weeks: v.weeks }, plan);
      if (window.AIISound && window.AIISound.correct) window.AIISound.correct();
      $("#psSaved").textContent = "\u2705 Goal saved!"; btn.disabled = true;
      setTimeout(api.next, 800);
    };
  }

  window.AIIProSteps = { build: build, calc: calc, chat: chat, post: post, sort: sort, calendar: calendar, grow: grow, goal: goal };
})();
