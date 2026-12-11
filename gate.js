(() => {
  "use strict";

  // Pure-JS synchronous SHA-256 (works identically on https://, http://, and file://)
  function sha256Hex(str) {
    const bytes = [];
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c < 0x80) {
        bytes.push(c);
      } else if (c < 0x800) {
        bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      } else if (c >= 0xd800 && c <= 0xdbff && i + 1 < str.length) {
        const c2 = str.charCodeAt(++i);
        const cp = 0x10000 + (((c & 0x3ff) << 10) | (c2 & 0x3ff));
        bytes.push(
          0xf0 | (cp >> 18),
          0x80 | ((cp >> 12) & 0x3f),
          0x80 | ((cp >> 6) & 0x3f),
          0x80 | (cp & 0x3f)
        );
      } else {
        bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
    }

    const bitLen = bytes.length * 8;
    bytes.push(0x80);
    while ((bytes.length % 64) !== 56) {
      bytes.push(0);
    }
    const hiLen = Math.floor(bitLen / 0x100000000);
    const loLen = bitLen >>> 0;
    for (let s = 24; s >= 0; s -= 8) bytes.push((hiLen >>> s) & 0xff);
    for (let s = 24; s >= 0; s -= 8) bytes.push((loLen >>> s) & 0xff);

    const K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];

    let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
    let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;

    const W = new Uint32Array(64);
    for (let offset = 0; offset < bytes.length; offset += 64) {
      for (let i = 0; i < 16; i++) {
        const j = offset + i * 4;
        W[i] = ((bytes[j] << 24) | (bytes[j + 1] << 16) | (bytes[j + 2] << 8) | bytes[j + 3]) >>> 0;
      }
      for (let i = 16; i < 64; i++) {
        const w15 = W[i - 15];
        const w2 = W[i - 2];
        const s0 = ((w15 >>> 7) | (w15 << 25)) ^ ((w15 >>> 18) | (w15 << 14)) ^ (w15 >>> 3);
        const s1 = ((w2 >>> 17) | (w2 << 15)) ^ ((w2 >>> 19) | (w2 << 13)) ^ (w2 >>> 10);
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
      }

      let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (let i = 0; i < 64; i++) {
        const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        const ch = (e & f) ^ ((~e) & g);
        const temp1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
        const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + temp1) >>> 0;
        d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
      }

      h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
      h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
    }

    return [h0, h1, h2, h3, h4, h5, h6, h7]
      .map((x) => x.toString(16).padStart(8, "0"))
      .join("");
  }

  const cfg = window.ARCADE_CONFIG || {};
  const passHash = String(cfg.passHash || "").trim().toLowerCase();
  const storageKey = cfg.storageKey || "jase_arcade_unlocked_v1";
  const sessionKey = cfg.sessionKey || "jase_arcade_session_key_v1";
  const arcadeTitle = cfg.title || "JASE'S ARCADE";
  const unlockListeners = [];

  function readLocal(key) {
    try { return window.localStorage.getItem(key); } catch { return null; }
  }
  function writeLocal(key, val) {
    try { window.localStorage.setItem(key, val); } catch {}
  }
  function removeLocal(key) {
    try { window.localStorage.removeItem(key); } catch {}
  }
  function readSession(key) {
    try { return window.sessionStorage.getItem(key); } catch { return null; }
  }
  function writeSession(key, val) {
    try { window.sessionStorage.setItem(key, val); } catch {}
  }
  function removeSession(key) {
    try { window.sessionStorage.removeItem(key); } catch {}
  }

  function normalizePassphrase(raw) {
    return String(raw || "").trim().toLowerCase();
  }

  function isUnlocked() {
    if (!passHash) return true;
    return readLocal(storageKey) === passHash;
  }

  function notifyUnlock() {
    for (let i = 0; i < unlockListeners.length; i++) {
      try { unlockListeners[i](); } catch {}
    }
  }

  function tryUnlock(rawPassphrase) {
    const normalized = normalizePassphrase(rawPassphrase);
    if (!passHash) return true;
    if (!normalized) return false;
    if (sha256Hex(normalized) === passHash) {
      writeLocal(storageKey, passHash);
      writeSession(sessionKey, normalized);
      removeOverlay();
      notifyUnlock();
      return true;
    }
    return false;
  }

  function extractMagicKeyAndStrip() {
    if (!passHash || typeof window === "undefined" || !window.location) return;
    let rawKey = null;
    let newHash = window.location.hash || "";
    let newSearch = window.location.search || "";
    let changed = false;

    // 1. Check URL fragment (#key=...)
    if (newHash && newHash.length > 1) {
      const frag = newHash.slice(1);
      const parts = frag.split("&");
      const kept = [];
      for (let i = 0; i < parts.length; i++) {
        const eq = parts[i].indexOf("=");
        const k = eq >= 0 ? parts[i].slice(0, eq) : parts[i];
        const v = eq >= 0 ? parts[i].slice(eq + 1) : "";
        if (k === "key") {
          try { rawKey = decodeURIComponent(v.replace(/\+/g, " ")); } catch { rawKey = v; }
          changed = true;
        } else if (parts[i]) {
          kept.push(parts[i]);
        }
      }
      newHash = kept.length ? "#" + kept.join("&") : "";
    }

    // 2. Check query string (?key=...)
    if (!rawKey && newSearch && newSearch.length > 1) {
      const qs = newSearch.slice(1).split("&");
      const kept = [];
      for (let i = 0; i < qs.length; i++) {
        const eq = qs[i].indexOf("=");
        const k = eq >= 0 ? qs[i].slice(0, eq) : qs[i];
        const v = eq >= 0 ? qs[i].slice(eq + 1) : "";
        if (k === "key") {
          try { rawKey = decodeURIComponent(v.replace(/\+/g, " ")); } catch { rawKey = v; }
          changed = true;
        } else if (qs[i]) {
          kept.push(qs[i]);
        }
      }
      newSearch = kept.length ? "?" + kept.join("&") : "";
    }

    if (rawKey !== null) {
      tryUnlock(rawKey);
    }

    if (changed && window.history && typeof window.history.replaceState === "function") {
      try {
        const clean = (window.location.pathname || "/") + newSearch + newHash;
        window.history.replaceState(null, "", clean);
      } catch {}
    }
  }

  function injectGateStyles() {
    if (document.getElementById("arcade-gate-style")) return;
    const style = document.createElement("style");
    style.id = "arcade-gate-style";
    style.textContent = [
      "#arcade-gate-overlay{position:fixed;inset:0;z-index:20000;background:radial-gradient(circle at 50% 35%,#141820 0%,#07090c 72%);color:#eef3f0;display:flex;align-items:center;justify-content:center;padding:20px;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,'Liberation Mono','Courier New',monospace;}",
      "#arcade-gate-card{width:100%;max-width:400px;background:#12161c;border:1px solid #2b323e;border-radius:14px;padding:26px 22px 22px;box-shadow:0 24px 64px rgba(0,0,0,0.85),inset 0 1px 0 rgba(255,255,255,0.05);text-align:center;}",
      "#arcade-gate-icon{width:44px;height:44px;margin:0 auto 12px;display:block;}",
      "#arcade-gate-title{margin:0 0 6px;font-size:17px;font-weight:800;letter-spacing:0.16em;color:#f3f6f4;text-transform:uppercase;}",
      "#arcade-gate-desc{margin:0 0 18px;font-size:12px;line-height:1.5;color:#939eab;}",
      "#arcade-gate-form{display:flex;flex-direction:column;gap:10px;text-align:left;}",
      ".gate-input-wrap{display:flex;gap:6px;align-items:stretch;}",
      "#gate-input{flex:1;min-width:0;background:#0a0c10;color:#f2f6f4;border:1px solid #353d4b;border-radius:8px;padding:10px 12px;font-family:inherit;font-size:14px;outline:none;}",
      "#gate-input:focus{border-color:#38ff5b;box-shadow:0 0 0 2px rgba(56,255,91,0.18);}",
      "#gate-toggle-vis{appearance:none;background:#1c212a;color:#cfd6de;border:1px solid #353d4b;border-radius:8px;padding:0 11px;font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap;}",
      "#gate-toggle-vis:hover{background:#252c38;}",
      "#gate-submit{appearance:none;background:#163320;color:#7effa6;border:1px solid #2e7346;border-radius:8px;padding:11px 14px;font-family:inherit;font-size:13px;font-weight:800;letter-spacing:0.12em;cursor:pointer;text-transform:uppercase;}",
      "#gate-submit:hover{background:#1d442b;}",
      "#gate-error{min-height:18px;margin:2px 0 0;font-size:12px;color:#ff6b78;text-align:center;}",
      "#arcade-gate-foot{margin-top:12px;padding-top:10px;border-top:1px solid #222731;font-size:12px;color:#7a8594;text-align:center;}"
    ].join("");
    const head = document.head || document.documentElement;
    if (head && typeof head.appendChild === "function") {
      head.appendChild(style);
    }
  }

  function removeOverlay() {
    const existing = document.getElementById("arcade-gate-overlay");
    if (existing && typeof existing.remove === "function") {
      existing.remove();
    } else if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
    }
    if (document.body && document.body.classList) {
      document.body.classList.remove("arcade-locked");
    }
  }

  function renderOverlay() {
    if (isUnlocked()) {
      removeOverlay();
      return;
    }
    if (document.getElementById("arcade-gate-overlay")) return;
    if (!document.body || typeof document.createElement !== "function") return;

    injectGateStyles();
    if (document.body.classList) {
      document.body.classList.add("arcade-locked");
    }

    const overlay = document.createElement("div");
    overlay.id = "arcade-gate-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "arcade-gate-title");

    overlay.innerHTML = [
      '<div id="arcade-gate-card">',
      '  <svg id="arcade-gate-icon" viewBox="0 0 8 8" aria-hidden="true">',
      '    <path fill="#38ff5b" d="M3 0h2v1H3zM2 1h4v1H2zM1 2h6v1H1zM0 3h2v1H0zM3 3h2v1H3zM6 3h2v1H6zM0 4h8v1H0zM2 5h1v1H2zM5 5h1v1H5zM1 6h1v1H1zM3 6h2v1H3zM6 6h1v1H6zM0 7h1v1H0zM2 7h1v1H2zM5 7h1v1H5zM7 7h1v1H7z"/>',
      '  </svg>',
      '  <h2 id="arcade-gate-title"></h2>',
      '  <p id="arcade-gate-desc">Friends-only arcade room. Enter the passphrase to insert coin and play.</p>',
      '  <form id="arcade-gate-form" novalidate>',
      '    <div class="gate-input-wrap">',
      '      <input id="gate-input" type="password" autocomplete="current-password" placeholder="Enter passphrase" aria-label="Arcade passphrase" />',
      '      <button id="gate-toggle-vis" type="button" aria-label="Show passphrase">SHOW</button>',
      '    </div>',
      '    <button id="gate-submit" type="submit">UNLOCK ARCADE</button>',
      '    <p id="gate-error" role="alert" aria-live="polite"></p>',
      '  </form>',
      '  <div id="arcade-gate-foot">Unlocked once per browser &middot; No account needed</div>',
      '</div>'
    ].join("");

    document.body.appendChild(overlay);

    const titleEl = document.getElementById("arcade-gate-title");
    if (titleEl) titleEl.textContent = arcadeTitle;

    const form = document.getElementById("arcade-gate-form");
    const input = document.getElementById("gate-input");
    const toggleBtn = document.getElementById("gate-toggle-vis");
    const errorEl = document.getElementById("gate-error");

    if (toggleBtn && input) {
      toggleBtn.addEventListener("click", () => {
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        toggleBtn.textContent = show ? "HIDE" : "SHOW";
        if (typeof input.focus === "function") input.focus();
      });
    }

    if (form && input) {
      form.addEventListener("submit", (e) => {
        if (e && e.preventDefault) e.preventDefault();
        if (tryUnlock(input.value)) {
          if (errorEl) errorEl.textContent = "";
        } else {
          if (errorEl) errorEl.textContent = "Incorrect passphrase — check with Jase and try again.";
          if (typeof input.select === "function") input.select();
          if (typeof input.focus === "function") input.focus();
        }
      });
    }

    if (input && typeof input.focus === "function") {
      setTimeout(() => {
        try { input.focus(); } catch {}
      }, 20);
    }
  }

  function lock() {
    removeLocal(storageKey);
    removeSession(sessionKey);
    renderOverlay();
  }

  function getInviteUrl(baseUrl) {
    const k = readSession(sessionKey);
    if (!k) return null;
    const base = baseUrl || (window.location.origin && window.location.origin !== "null"
      ? window.location.origin + window.location.pathname
      : window.location.href.split("#")[0].split("?")[0]);
    return base + "#key=" + encodeURIComponent(k);
  }

  function onUnlock(fn) {
    if (typeof fn !== "function") return;
    if (isUnlocked()) {
      fn();
    } else {
      unlockListeners.push(fn);
    }
  }

  extractMagicKeyAndStrip();

  if (document.readyState === "loading" && typeof document.addEventListener === "function") {
    document.addEventListener("DOMContentLoaded", renderOverlay);
  } else {
    renderOverlay();
  }

  window.ARCADE_GATE = {
    sha256Hex,
    isUnlocked,
    tryUnlock,
    lock,
    getInviteUrl,
    onUnlock,
    renderOverlay
  };
})();
