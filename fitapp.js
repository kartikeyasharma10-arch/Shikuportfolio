/* Body Type Relationship Matrix: a live, interactive demo of my styling app. */
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const svg = $("ftSvg"); if (!svg) return;

  // --- the app's own rules (kept as built) ---
  const P = {
    "Hourglass": ["Bust and hips are relatively balanced with a more defined waist.", [["Silhouette", "Wrap / shaped waist", 5], ["Dress", "Fit & flare", 5], ["Neckline", "V / scoop", 4], ["Bottom", "High-waist straight", 4], ["Jacket", "Belted / tailored", 5], ["Skirt", "A-line / bias", 5]]],
    "Triangle": ["Hips are proportionally fuller than the bust. The matrix explores upper-body balance while preserving waist definition.", [["Silhouette", "A-line", 5], ["Top", "Structured shoulder", 5], ["Neckline", "Boat / square", 5], ["Bottom", "Straight / fluid", 4], ["Dress", "Fit & flare", 5], ["Jacket", "Cropped structured", 4]]],
    "Inverted Triangle": ["Bust is proportionally fuller than hips. The matrix favors clean upper lines with movement through the lower half.", [["Silhouette", "A-line", 5], ["Top", "Clean V-neck", 5], ["Neckline", "V / scoop", 5], ["Bottom", "Wide / flared", 5], ["Dress", "A-line", 4], ["Jacket", "Single-breasted", 4]]],
    "Rectangle": ["Bust, waist and hips sit relatively close in proportion. The matrix explores intentional shape and definition.", [["Silhouette", "Belted / shaped", 5], ["Top", "Wrap / peplum", 4], ["Neckline", "Round / sweetheart", 4], ["Bottom", "Pleated / wide", 4], ["Dress", "Fit & flare", 5], ["Jacket", "Cropped / shaped", 4]]],
    "Oval": ["Waist is close to the bust-and-hip relationship. The matrix emphasizes clean vertical lines and fluid structure.", [["Silhouette", "Fluid straight", 5], ["Top", "Longline / open", 5], ["Neckline", "V / open", 5], ["Bottom", "Straight / soft wide", 4], ["Dress", "Column / gentle A-line", 5], ["Jacket", "Long single-breasted", 5]]]
  };
  const type = (b, w, h) => {
    const d = Math.abs(b - h) / Math.max(b, h), r = (Math.min(b, h) - w) / Math.min(b, h);
    if (w >= Math.min(b, h) * .92) return "Oval";
    if (d <= .05 && r >= .18) return "Hourglass";
    if (h > b * 1.05) return "Triangle";
    if (b > h * 1.05) return "Inverted Triangle";
    return "Rectangle";
  };

  const S = { b: 34, w: 28, h: 38, e: 4 }, cur = { b: 34, w: 28, h: 38, e: 0 };
  let tab = "matrix", lastType = "", raf = 0;
  const NS = "http://www.w3.org/2000/svg", CX = 170;

  // smooth curve through points (Catmull-Rom -> Bezier)
  const curve = pts => {
    let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)},${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)},${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
    }
    return d;
  };
  const shape = (b, w, h, pad = 0) => {
    const k = 1.5, hb = b * k + pad, hw = w * k + pad, hh = h * k + pad, sh = 70 + pad;
    const R = [[14, 68], [sh, 118], [hb, 190], [hw, 262], [hh, 346], [hh * .9, 425], [hh * .8, 500]];
    const right = R.map(([x, y]) => [CX + x, y]);
    const left = R.map(([x, y]) => [CX - x, y]).reverse();
    return curve(right) + `L${left[0][0].toFixed(1)},${left[0][1].toFixed(1)}` + curve(left).replace(/^M[^C]+/, "") + "Z";
  };

  const guides = $("ftGuides");
  const mk = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
  const G = {};
  [["b", 190, "BUST"], ["w", 262, "WAIST"], ["h", 346, "HIPS"]].forEach(([k, y, name]) => {
    const g = mk("g", { class: "ft-guide", "data-k": k });
    G[k] = { line: mk("line", { y1: y, y2: y }), dot: mk("circle", { cy: y, r: 3.5 }), t: mk("text", { y: y - 8 }), y };
    g.append(G[k].line, G[k].dot, G[k].t); guides.append(g); G[k].t.dataset.n = name; G[k].g = g;
  });

  const paint = () => {
    $("ftBody").setAttribute("d", shape(cur.b, cur.w, cur.h));
    const gar = $("ftGarment");
    if (cur.e > .05) gar.setAttribute("d", shape(cur.b + cur.e, cur.w + cur.e, cur.h + cur.e, cur.e * .6)); else gar.setAttribute("d", "");
    gar.style.opacity = tab === "ease" ? 1 : 0;
    ["b", "w", "h"].forEach(k => {
      const half = cur[k] * 1.5, g = G[k], x1 = CX - half, x2 = CX + half;
      g.line.setAttribute("x1", x1 - 8); g.line.setAttribute("x2", 322);
      g.dot.setAttribute("cx", x2);
      g.t.setAttribute("x", 322); g.t.setAttribute("text-anchor", "end");
      g.t.textContent = `${g.t.dataset.n} ${Math.round(cur[k])}″`;
    });
  };
  const tick = () => {
    let moving = false;
    for (const k of ["b", "w", "h"]) { const d = S[k] - cur[k]; if (Math.abs(d) > .02) { cur[k] += d * .22; moving = true; } else cur[k] = S[k]; }
    const te = tab === "ease" ? S.e : 0, de = te - cur.e;
    if (Math.abs(de) > .02) { cur.e += de * .2; moving = true; } else cur.e = te;
    paint();
    raf = moving ? requestAnimationFrame(tick) : 0;
  };
  const go = () => { if (!raf) raf = requestAnimationFrame(tick); };

  const render = () => {
    const t = type(S.b, S.w, S.h), p = P[t];
    if (t !== lastType) {
      lastType = t;
      $("ftShape").textContent = t;
      $("ftShape").classList.remove("swap"); void $("ftShape").offsetWidth; $("ftShape").classList.add("swap");
      $("ftDesc").textContent = p[0];
      $("ftRecs").innerHTML = p[1].map((x, i) => `<div class="ft-rec" style="--i:${i}"><div><small>${x[0]}</small><b>${x[1]}</b></div><div class="ft-dots" aria-label="${x[2]} out of 5">${[1, 2, 3, 4, 5].map(n => `<i class="${n <= x[2] ? "on" : ""}"></i>`).join("")}</div></div>`).join("");
    }
    $("ftStats").innerHTML = `<div><span>Waist / Hip</span><b>${(S.w / S.h).toFixed(2)}</b></div><div><span>Waist / Bust</span><b>${(S.w / S.b).toFixed(2)}</b></div>`;
    $("vB").textContent = S.b; $("vW").textContent = S.w; $("vH").textContent = S.h;
    $("ftEase").innerHTML = `<div class="ft-eq"><div><span>Your bust</span><b>${S.b}″</b></div><i>+</i><div><span>Ease</span><b>${S.e}″</b></div><i>=</i><div class="hl"><span>Garment bust</span><b>${S.b + S.e}″</b></div></div>`;
    go();
  };

  [["iB", "b"], ["iW", "w"], ["iH", "h"]].forEach(([id, k]) => {
    const el = $(id);
    el.addEventListener("input", () => { S[k] = +el.value; el.style.setProperty("--p", ((el.value - el.min) / (el.max - el.min) * 100) + "%"); G[k].g.classList.add("hot"); clearTimeout(G[k].to); G[k].to = setTimeout(() => G[k].g.classList.remove("hot"), 600); render(); });
    el.style.setProperty("--p", ((el.value - el.min) / (el.max - el.min) * 100) + "%");
  });
  document.querySelectorAll(".ft-tabs button").forEach(b => b.addEventListener("click", () => {
    tab = b.dataset.tab;
    document.querySelectorAll(".ft-tabs button").forEach(x => x.setAttribute("aria-selected", String(x === b)));
    document.querySelectorAll(".ft-view").forEach(v => { v.hidden = v.dataset.view !== tab; });
    render();
  }));
  document.querySelectorAll("#ftSeg button").forEach(b => b.addEventListener("click", () => {
    S.e = +b.dataset.e;
    document.querySelectorAll("#ftSeg button").forEach(x => x.setAttribute("aria-checked", String(x === b)));
    render();
  }));
  cur.b = S.b; cur.w = S.w; cur.h = S.h; render(); paint();
})();
