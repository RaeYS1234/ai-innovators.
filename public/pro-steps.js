// Pro course extras: "My Store" builder, live profit calculator, customer chat.
// Used by lesson-engine.js through window.AIIProSteps.
(function () {
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  function getUser() { try { return JSON.parse(localStorage.getItem("aii_user") || "null") || {}; } catch (e) { return {}; } }

  // ---- The kid's store plan, saved on their account (syncs to the cloud with the rest of their progress) ----
  window.AIIStore = {
    get: function () { return getUser().myStore || {}; },
    set: function (key, value) {
      const u = getUser();
      if (!u || !Object.keys(u).length) return;
      u.myStore = u.myStore || {};
      u.myStore[key] = value;
      u.myStore.updatedAt = new Date().toISOString();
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
  @media (max-width: 480px) { .pc-grid { grid-template-columns: 1fr 1fr; } .ps-q { font-size: 19px; } }
  `;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function bar(c, label, disabled) {
    return `<div class="action-bar"><button class="btn go" id="psNext" ${disabled ? "disabled" : ""}>${label}</button></div>`;
  }

  // ---- 1. Store builder: kid makes a real decision for THEIR store ----
  function build(s, c, api) {
    const saved = window.AIIStore.get()[s.key] || "";
    const max = s.max || (s.multiline ? 220 : 60);
    const chipHtml = (s.choices || []).map(ch => `<button type="button" class="ps-chip${saved === ch ? " on" : ""}" data-v="${esc(ch)}">${esc(ch)}</button>`).join("");
    const field = s.multiline
      ? `<textarea class="ps-input" id="psIn" maxlength="${max}" placeholder="${esc(s.placeholder || "")}">${esc(saved)}</textarea>`
      : `<input class="ps-input" id="psIn" maxlength="${max}" placeholder="${esc(s.placeholder || "")}" value="${esc(saved)}" autocomplete="off">`;
    c.innerHTML = `<div class="ps-card"><div style="margin-bottom:4px"><img src="icons/online-store.svg" alt="" width="54" height="54"></div><div class="ps-badge">MY STORE BUILDER</div>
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
      window.AIIStore.set(s.key, inp.value.trim().slice(0, max));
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

  window.AIIProSteps = { build: build, calc: calc, chat: chat };
})();
