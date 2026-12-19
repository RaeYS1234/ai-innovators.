// ============ AI INNOVATORS — Cross-Device Sync ============
// If a kid is signed in with Google, this automatically saves their
// progress (XP, streak, badges, everything) to the cloud and pulls it
// back down when they sign in on a different device. No codes to
// copy/paste — it just works in the background.
//
// Only works for kids who signed in with Google (they have a stable
// firebaseUid). The quick name/email signup is local-only and can't
// sync across devices since it isn't tied to a real account.

(function () {
  let firestoreApi = null;
  let initPromise = null;
  let pushTimer = null;

  const firebaseConfig = {
    apiKey: "AIzaSyDj-0TOvaENVWvUgP-MIJpy0xxYGzzxymg",
    authDomain: "ai-innovators-6fc07.firebaseapp.com",
    projectId: "ai-innovators-6fc07",
    storageBucket: "ai-innovators-6fc07.firebasestorage.app",
    messagingSenderId: "316596960929",
    appId: "1:316596960929:web:152759a44e57e25462fae0"
  };

  function init() {
    if (initPromise) return initPromise;
    initPromise = (async () => {
      const [{ initializeApp, getApps, getApp }, firestoreMod, authMod] = await Promise.all([
        import("https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js"),
        import("https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js"),
        import("https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js")
      ]);
      const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
      const db = firestoreMod.getFirestore(app);
      // Sign-in status, so the database knows WHO is saving (needed for
      // the safety rules that stop kids from reading/changing other accounts)
      const auth = authMod.getAuth(app);
      try { await auth.authStateReady(); } catch (e) {}
      firestoreApi = { db, auth, ...firestoreMod };
      return firestoreApi;
    })();
    return initPromise;
  }

  function getLocalUser() {
    try { return JSON.parse(localStorage.getItem("aii_user") || "null"); } catch (e) { return null; }
  }

  // Push the current user object to the cloud (debounced — waits for a
  // quiet moment so rapid saves don't spam Firestore with writes).
  function setStatus(info) {
    try { localStorage.setItem("aii_sync_status", JSON.stringify({ ...info, at: Date.now() })); } catch (e) {}
  }
  window.aiiSyncPush = function () {
    const user = getLocalUser();
    if (!user || !user.firebaseUid) { setStatus({ ok: false, msg: "This account isn't a cloud account (no Firebase ID)" }); return; }
    clearTimeout(pushTimer);
    pushTimer = setTimeout(async () => {
      try {
        const { db, auth, doc, setDoc, serverTimestamp } = await init();
        if (!auth.currentUser) { setStatus({ ok: false, msg: "Not signed in to Firebase on this page. Log out and log in again." }); return; }
        if (auth.currentUser.uid !== user.firebaseUid) { setStatus({ ok: false, msg: "Signed-in account doesn't match saved progress. Log out and log in again." }); return; }
        const clean = { ...user };
        delete clean.pro; delete clean.isPro; // Pro lives in "entitlements", never here
        await setDoc(doc(db, "users", user.firebaseUid), {
          ...clean,
          updatedAt: serverTimestamp()
        });
        setStatus({ ok: true, msg: "Saved to the cloud" });
      } catch (e) {
        setStatus({ ok: false, msg: (e && (e.code || e.message)) || String(e) });
        console.warn("[sync] push failed:", e);
      }
    }, 800);
  };

  // Pull this account's cloud progress. Returns the saved user object,
  // or null if nothing's been synced yet for this account.
  window.aiiSyncPull = async function (uid) {
    if (!uid) return null;
    try {
      const { db, doc, getDoc } = await init();
      const snap = await getDoc(doc(db, "users", uid));
      return snap.exists() ? snap.data() : null;
    } catch (e) {
      console.warn("[sync] pull failed:", e);
      return null;
    }
  };

  // ---- CERTIFICATES ----
  // Saved in certificates/{id} so anyone (like a school) can check one is real.
  // Rules: anyone can READ, only the signed-in kid can CREATE their own, nobody can change one.
  window.aiiCreateCertificate = async function (cert) {
    const { db, auth, doc, setDoc, serverTimestamp } = await init();
    if (!auth.currentUser) throw new Error("Please log in again to make your certificate.");
    await setDoc(doc(db, "certificates", cert.id), { ...cert, uid: auth.currentUser.uid, issuedAt: serverTimestamp() });
    return true;
  };
  window.aiiGetCertificate = async function (id) {
    const { db, doc, getDoc } = await init();
    const snap = await getDoc(doc(db, "certificates", id));
    return snap.exists() ? snap.data() : null;
  };

  // ---- PRO STATUS ----
  // Pro lives in a separate database spot: entitlements/{uid}.
  // Kids can READ their own, but only the server (after a parent pays)
  // can WRITE it. We keep a copy in localStorage "aii_pro" so pages
  // load fast and it still works offline.
  window.aiiRefreshPro = async function () {
    const user = getLocalUser();
    if (!user || !user.firebaseUid) { try { localStorage.removeItem("aii_pro"); } catch (e) {} return null; }
    try {
      const { db, doc, getDoc } = await init();
      const snap = await getDoc(doc(db, "entitlements", user.firebaseUid));
      const d = snap.exists() ? snap.data() : {};
      const exp = d.expiresAt && d.expiresAt.toMillis ? d.expiresAt.toMillis() : (d.expiresAt || null);
      const info = { pro: d.pro === true, plan: d.plan || null, source: d.source || null, expiresAt: exp, uid: user.firebaseUid, checkedAt: Date.now() };
      localStorage.setItem("aii_pro", JSON.stringify(info));
      window.dispatchEvent(new CustomEvent("aii-pro-changed", { detail: info }));
      return info;
    } catch (e) {
      console.warn("[sync] pro check failed:", e);
      return null;
    }
  };
  // Check once on every page load (quietly, in the background)
  setTimeout(function () { window.aiiRefreshPro(); }, 300);

  // Keep the local multi-account directory (used by quick email/password
  // login on enroll.html) up to date with live progress, not just a
  // snapshot from signup — otherwise logging back in would roll a kid's
  // progress back to whatever it was the moment they first signed up.
  function mirrorToLocalAccounts(user) {
    if (!user || !user.email) return;
    try {
      const accounts = JSON.parse(localStorage.getItem("aii_accounts") || "{}");
      accounts[user.email.toLowerCase()] = user;
      localStorage.setItem("aii_accounts", JSON.stringify(accounts));
    } catch (e) {}
  }

  // Auto-push whenever aii_user changes, from ANY page, without needing
  // every file that saves progress to remember to call sync itself.
  // NOTE: the "already patched" flag must live on THIS page (window), not in
  // localStorage. It used to be saved in localStorage, which stuck forever
  // after the first page, so later pages never auto-saved to the cloud.
  if (!window.__aiiSyncPatched) {
    const realSetItem = localStorage.setItem.bind(localStorage);
    localStorage.setItem = function (key, value) {
      realSetItem(key, value);
      if (key === "aii_user") {
        window.aiiSyncPush();
        try { mirrorToLocalAccounts(JSON.parse(value)); } catch (e) {}
      }
    };
    window.__aiiSyncPatched = true;
    try { localStorage.removeItem("__aiiSyncPatched"); } catch (e) {}
  }
})();
