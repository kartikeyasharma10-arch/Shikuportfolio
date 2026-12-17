/* Header controls (VJ + menu bars) turn white on dark backgrounds and black on light ones.
   Each control looks at what is directly behind it, so a split background gives each its own colour. */
(() => {
  "use strict";
  const controls = [document.querySelector(".wordmark"), document.querySelector(".menu-toggle")].filter(Boolean);
  if (!controls.length) return;
  const grids = new Map();           // image src -> 24x24 luminance grid
  const state = new Map(controls.map(c => [c, false]));   // false = dark background (white ink)
  const cv = document.createElement("canvas"); cv.width = cv.height = 24;
  const cx = cv.getContext("2d", { willReadFrequently: true });

  const lumOf = (r, g, b) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  const parseRGBA = str => { const m = str.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(",").map(parseFloat); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };

  function gridFor(el, live) {
    const key = el.currentSrc || el.src;
    if (!live && grids.has(key)) return grids.get(key);
    try {
      cx.clearRect(0, 0, 24, 24); cx.drawImage(el, 0, 0, 24, 24);
      const d = cx.getImageData(0, 0, 24, 24).data, g = new Float32Array(576);
      for (let i = 0; i < 576; i++) g[i] = lumOf(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]);
      if (!live) grids.set(key, g);
      return g;
    } catch (e) { return null; }
  }

  function mediaLum(el, x, y) {
    const isVid = el.tagName === "VIDEO";
    const nw = isVid ? el.videoWidth : el.naturalWidth, nh = isVid ? el.videoHeight : el.naturalHeight;
    if (!nw || !nh || (!isVid && !el.complete)) return null;
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    const pos = (cs.objectPosition || "50% 50%").split(" ").map(v => parseFloat(v) / 100);
    const px = isFinite(pos[0]) ? pos[0] : .5, py = isFinite(pos[1]) ? pos[1] : .5;
    let dw = r.width, dh = r.height;
    if (cs.objectFit === "cover" || cs.objectFit === "contain") {
      const sc = cs.objectFit === "cover" ? Math.max(r.width / nw, r.height / nh) : Math.min(r.width / nw, r.height / nh);
      dw = nw * sc; dh = nh * sc;
    }
    const u = (x - (r.left + (r.width - dw) * px)) / dw, v = (y - (r.top + (r.height - dh) * py)) / dh;
    if (u < 0 || u > 1 || v < 0 || v > 1) return null;
    const g = gridFor(el, isVid); if (!g) return null;
    const gx = Math.min(23, Math.max(0, Math.floor(u * 24))), gy = Math.min(23, Math.max(0, Math.floor(v * 24)));
    let s = 0, n = 0;                       // average a 3x3 neighbourhood
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const xx = gx + i, yy = gy + j; if (xx < 0 || yy < 0 || xx > 23 || yy > 23) continue; s += g[yy * 24 + xx]; n++;
    }
    return s / n;
  }

  const visible = el => { for (let e = el, k = 0; e && k < 6; e = e.parentElement, k++) { if (parseFloat(getComputedStyle(e).opacity) < 0.5) return false; } return true; };

  function lumAtPoint(x, y) {
    const stack = document.elementsFromPoint(x, y);
    for (const el of stack) {
      if (el.closest(".site-header, .m-tabbar, .cursor, .menu-panel")) continue;
      if (!visible(el)) continue;
      const forced = el.closest("[data-ink]");               // sections whose look comes from a background photo
      if (forced) return forced.dataset.ink === "white" ? 0.1 : 0.9;
      if (el.tagName === "IMG" || el.tagName === "VIDEO") { const l = mediaLum(el, x, y); if (l != null) return l; continue; }
      const c = parseRGBA(getComputedStyle(el).backgroundColor);
      if (c && c.a > 0.6) return lumOf(c.r, c.g, c.b);
    }
    return 0.1;                              // unknown: treat as dark
  }

  function update() {
    controls.forEach(c => {
      const r = c.getBoundingClientRect(); if (!r.width) return;
      const pts = [[r.left + r.width / 2, r.top + r.height / 2], [r.left + 4, r.top + r.height / 2], [r.right - 4, r.top + r.height / 2]];
      const l = pts.reduce((s, p) => s + lumAtPoint(p[0], p[1]), 0) / pts.length;
      let light = state.get(c);
      if (l > 0.62) light = true; else if (l < 0.5) light = false;     // hysteresis: no flicker in between
      state.set(c, light);
      c.classList.toggle("ink-dark", light);                          // dark ink on a light background
    });
  }

  let ticking = false;
  const req = () => { if (ticking) return; ticking = true; requestAnimationFrame(() => { ticking = false; update(); }); };
  window.addEventListener("scroll", req, { passive: true });
  window.addEventListener("resize", req);
  window.addEventListener("load", req);
  setInterval(update, 1200);                 // hero / collection slideshows change without scrolling
  update();
})();
