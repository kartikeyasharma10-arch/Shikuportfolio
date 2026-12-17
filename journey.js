/* Interactive experience: the garment journey (scroll story), the retail network explorer. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Garment journey ---------- */
  const jn = $(".journey");
  if (jn) {
    const steps = $$(".jn-step", jn), imgs = $$(".jn-img", jn), dots = $$(".jn-dot", jn);
    const bar = $(".jn-bar i", jn), big = $(".jn-bignum", jn), tagT = $(".jn-tag-t", jn), tagC = $(".jn-tag-c", jn);
    const names = dots.map(d => $("span", d).textContent);
    const counted = new Set();

    const count = el => {
      const to = parseFloat(el.dataset.to), suf = el.dataset.suf || "";
      if (reduce) { el.textContent = to + suf; return; }
      const t0 = performance.now(), dur = 1100;
      const tick = t => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(to * e) + suf; if (p < 1) requestAnimationFrame(tick); };
      el.textContent = "0" + suf; requestAnimationFrame(tick);
    };

    let cur = -1;
    const set = i => {
      if (i === cur) return; cur = i;
      steps.forEach((s, k) => s.classList.toggle("on", k === i));
      imgs.forEach((m, k) => m.classList.toggle("on", k === i));
      dots.forEach((d, k) => { d.classList.toggle("on", k === i); d.classList.toggle("done", k < i); });
      if (bar) bar.style.transform = `scaleY(${(i + 1) / steps.length})`;
      if (big) { big.classList.remove("pop"); void big.offsetWidth; big.textContent = String(i + 1).padStart(2, "0"); big.classList.add("pop"); }
      if (tagT) tagT.textContent = names[i];
      if (tagC) tagC.textContent = `${String(i + 1).padStart(2, "0")} / ${String(steps.length).padStart(2, "0")}`;
      if (!counted.has(i)) { counted.add(i); $$(".cnt", steps[i]).forEach(count); }
    };
    set(0);

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(es => {
        es.forEach(e => { if (e.isIntersecting) set(+e.target.dataset.i); });
      }, { rootMargin: "-42% 0px -42% 0px", threshold: 0 });
      steps.forEach(s => io.observe(s));
    }
    dots.forEach(d => d.addEventListener("click", () => {
      const s = steps[+d.dataset.i];
      s.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    }));

    // gentle parallax on the picture frame
    const frame = $(".jn-frame", jn);
    if (frame && !reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      frame.addEventListener("mousemove", e => {
        const r = frame.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        imgs.forEach(m => { m.style.translate = `${x * -14}px ${y * -14}px`; });
      });
      frame.addEventListener("mouseleave", () => imgs.forEach(m => { m.style.translate = "0 0"; }));
    }
    // phones: count each card up when it comes into view
    if (window.matchMedia("(max-width: 900px)").matches && "IntersectionObserver" in window) {
      const io2 = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { const i = +e.target.dataset.i; if (!counted.has(i)) { counted.add(i); $$(".cnt", e.target).forEach(count); } io2.unobserve(e.target); }
      }), { threshold: .4 });
      steps.forEach(s => io2.observe(s));
    }
  }

  /* ---------- 2. Retail network explorer ---------- */
  const grid = $(".re-grid"), list = $("#reCities"), cnt = $("#reCount");
  if (grid && list) {
    const figs = $$("figure", grid);
    const cityMap = new Map();
    figs.forEach(f => {
      const cap = ($("figcaption span", f)?.textContent || "").trim();
      const cities = /retail partner/i.test(cap) ? [] : cap.split("·").map(x => x.trim()).filter(Boolean);
      f.dataset.cities = cities.join("|");
      cities.forEach(c => cityMap.set(c, (cityMap.get(c) || 0) + 1));
    });
    const cities = [...cityMap.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    const make = (label, n, key) => {
      const li = document.createElement("li"), b = document.createElement("button");
      b.type = "button"; b.dataset.k = key; b.innerHTML = `<span class="re-name">${label}</span><span class="re-n">${n}</span>`;
      li.append(b); list.append(li); return b;
    };
    const all = make("All stores", figs.length, "");
    const btns = [all, ...cities.map(([c, n]) => make(c, n, c))];
    const apply = key => {
      btns.forEach(b => b.classList.toggle("on", b.dataset.k === key));
      let n = 0;
      figs.forEach(f => {
        const hit = !key || f.dataset.cities.split("|").includes(key);
        f.classList.toggle("dim", !hit); if (hit) n++;
      });
      grid.classList.toggle("filtered", !!key);
      if (cnt) cnt.innerHTML = key ? `<b>${key}</b><span>${n} ${n === 1 ? "store" : "stores"}</span>` : `<b>Everywhere</b><span>${figs.length} stores shown</span>`;
    };
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    btns.forEach(b => {
      b.addEventListener("click", () => apply(b.dataset.k));
      if (canHover) b.addEventListener("mouseenter", () => apply(b.dataset.k));
    });
    apply("");
  }
})();

(function(){var n=document.querySelectorAll('.xp-node'),p=document.querySelectorAll('.xp-panel');if(!n.length)return;
function go(i){n.forEach(function(x,k){x.classList.toggle('on',k==i)});p.forEach(function(x,k){x.classList.toggle('on',k==i)})}
n.forEach(function(b){b.addEventListener('click',function(){go(+b.dataset.i)});b.addEventListener('mouseenter',function(){if(matchMedia('(hover:hover)').matches)go(+b.dataset.i)})})})();

/* scene behaviours */
(function(){
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var jn=document.querySelector('.journey');if(!jn)return;
  var seed=7;function rnd(){seed=(seed*9301+49297)%233280;return seed/233280}
  var names=['Kurta set','Co-ord','Dress','Palazzo','Jacket','Saree','Lehenga'];
  function build(el,k){
    var t=['Store A','Store B','Store C','Store D'][k]+'_review.xlsx',h='<div class="sh-t">'+t+'</div><div class="sh-c"><span>Style</span><span>Units</span><span>Sell-thru</span><span>Stock</span></div>';
    for(var i=0;i<7;i++){var u=Math.round(8+rnd()*90),s=Math.round(18+rnd()*72),st=Math.round(4+rnd()*50);
      h+='<div class="sh-r"><span>'+names[(i+k)%7]+' '+String(i+1).padStart(2,'0')+'</span><span>'+u+'</span><span><i class="bar" style="width:'+s+'%"></i><em class="'+(s<35?'lo':'')+'">'+s+'%</em></span><span>'+st+'</span></div>'}
    el.innerHTML=h}
  function init(root){
    $$('.sheet',root).forEach(function(s){build(s,+s.dataset.s)});
    $$('.ba',root).forEach(function(b){var r=b.querySelector('.ba-r');r.addEventListener('input',function(){b.style.setProperty('--p',r.value+'%')})});
  }
  init(jn);
  if(window.matchMedia('(max-width:900px)').matches){
    var scenes=$$('.jn-scene',jn);
    $$('.jn-step',jn).forEach(function(st,i){var c=scenes[i].cloneNode(true);c.classList.add('jn-scene-m','on');st.insertBefore(c,st.firstChild);init(c)});
  }
})();

/* about: photoshoot burst */
(function(){
  var box=document.querySelector('.about-final-portrait');if(!box||!box.animate)return;
  var ph=[].slice.call(box.querySelectorAll('.ap-ph')),fl=box.querySelector('.ap-flash');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var STEP=640,running=false,timers=[];
  var plan=[{x:-16,r:-5,s0:.42,s1:.62},{x:15,r:4,s0:.5,s1:.7},{x:-9,r:-3,s0:.58,s1:.8},{x:0,r:0,s0:.7,s1:1}];
  function flash(){fl.animate([{opacity:0},{opacity:1,offset:.12},{opacity:0}],{duration:360,easing:'ease-out'})}
  function play(){
    if(running)return;running=true;
    ph.forEach(function(p,i){p.getAnimations().forEach(function(a){a.cancel()});p.style.opacity=0;p.classList.toggle('pol',i<3)});
    plan.forEach(function(pl,i){
      timers.push(setTimeout(function(){
        flash();var p=ph[i],last=i===3;
        p.style.opacity=1;
        p.animate([{transform:'translateX('+pl.x*1.8+'%) rotate('+pl.r*1.5+'deg) scale('+pl.s0+')'},{transform:'translateX('+pl.x+'%) rotate('+pl.r+'deg) scale('+pl.s1+')'}],{duration:STEP+(last?300:0),easing:last?'cubic-bezier(.2,.8,.2,1)':'ease-out',fill:'forwards'}).onfinish=function(){if(last){running=false;p.style.transform='none'}};
        if(last){setTimeout(function(){p.classList.remove('pol');},STEP*.55);ph.slice(0,3).forEach(function(q){q.animate([{opacity:1},{opacity:0}],{duration:400,fill:'forwards',delay:STEP*.4})})}
      },i*STEP+(i?0:80)));
    });
  }
  if(reduce)return;
  ph.forEach(function(p,i){if(i<3)p.style.opacity=0});
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){play();io.disconnect()}})},{threshold:.5});io.observe(box)}else play();
  box.addEventListener('click',function(){if(!running)play()});
})();
