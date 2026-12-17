
(() => {
  "use strict";

  const qs = (sel, root=document) => root.querySelector(sel);
  const qsa = (sel, root=document) => [...root.querySelectorAll(sel)];

  // ---------- Hero slideshow ----------
  const slides = qsa(".hero-slide");
  const heroCurrent = qs("#heroCurrent");
  let heroIndex = 0;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (slides.length > 1 && !reduceMotion) {
    window.setInterval(() => {
      slides[heroIndex]?.classList.remove("is-active");
      heroIndex = (heroIndex + 1) % slides.length;
      slides[heroIndex]?.classList.add("is-active");
      if (heroCurrent) heroCurrent.textContent = String(heroIndex + 1).padStart(2, "0");
    }, 4800);
  }

  // ---------- Mobile navigation ----------
  const menu = qs(".menu-panel");
  const menuToggle = qs(".menu-toggle");
  const menuClose = qs(".menu-close");

  const openMenu = () => {
    if (!menu) return;
    menu.classList.add("open");
    menu.setAttribute("aria-hidden", "false");
    menu.removeAttribute("inert");
    menuToggle?.setAttribute("aria-expanded", "true");
    menuClose?.focus();
  };
  const closeMenu = () => {
    if (!menu || !menu.classList.contains("open")) return;
    menu.classList.remove("open");
    menu.setAttribute("aria-hidden", "true");
    menu.setAttribute("inert", "");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.focus({ preventScroll: true });
  };

  menuToggle?.addEventListener("click", openMenu);
  menuClose?.addEventListener("click", closeMenu);
  qsa(".menu-panel a").forEach(a => a.addEventListener("click", closeMenu));
  // tapping the page outside the side bar closes it
  document.addEventListener("click", e => {
    if (!menu?.classList.contains("open")) return;
    if (menu.contains(e.target) || menuToggle?.contains(e.target) || e.target.closest("#mTabMore")) return;
    closeMenu();
  });

  // ---------- Custom cursor ----------
  const cursor = qs(".cursor");
  if (cursor && window.matchMedia("(pointer:fine)").matches) {
    window.addEventListener("mousemove", e => {
      cursor.classList.add("on");
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
    });
    qsa("a, button, .video-card, .logo-grid figure, .expo-grid figure").forEach(el => {
      el.addEventListener("mouseenter", () => cursor.classList.add("big"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("big"));
    });
  }

  // ---------- Collection modal data ----------
  const collections = {
    saawaniya: {
      season: "Festive 2026",
      title: "Saawaniya",
      lead: "A festive collection built around Saawan, bringing Bandhani into dialogue with Banarasi silk brocade and hand zardozi.",
      meta: ["~14 styles", "Bandhani silk", "Banarasi brocade", "Zardozi", "Co-ords + kurta sets"],
      role: "Concept and collection planning, complete sketching, sourcing, embroidery khakaas and swatches, sampling, production, QC, Zoho setup, SKUs, Shopify, campaign and website content, store allocation, replenishment, influencer placements and post-launch merchandising.",
      lookbookDir: "assets/lookbooks/saawaniya",
      pageCount: 16
    },
    bagh: {
      season: "Festive 2025",
      title: "Bagh",
      lead: "A richer festive language in jewel tones — ruby, emerald, purple and burgundy — with brocade-led, corset-based silhouettes and the brand's first experiments with sleeveless cuts.",
      meta: ["16–20 styles", "Jewel tones", "Brocade", "Hand + machine embroidery", "Sleeveless experimentation"],
      role: "Product and colour strategy, collection development, sourcing and production coordination, styling, campaign planning, digital launch, retail allocation, performance tracking, stock rotation and influencer-led visibility.",
      lookbookDir: "assets/lookbooks/bagh",
      pageCount: 15
    },
    pastel: {
      season: "Spring / Summer 2025",
      title: "Pastel Mist",
      lead: "A summer collection in soft colour, lightweight silk and hand appliqué — developed as a complete product-to-market story.",
      meta: ["14 styles", "Summer silk", "Hand appliqué", "Pearls + crystals", "Co-ords + kurta sets", "Approved by the founders"],
      role: "Concept, design, material and embroidery development, sampling, production, styling and shoot direction, marketing, website launch, store merchandising and influencer placements.",
      lookbookDir: "assets/lookbooks/pastel",
      pageCount: 14
    },
    shringaar: {
      season: "Festive / Wedding 2024",
      title: "Shringaar",
      lead: "A festive wardrobe shaped by the idea of adornment, with luminous tissue, Chiniya silk, Chanderi, brocade and handwork.",
      meta: ["~20 styles", "Tissue", "Chiniya silk", "Chanderi", "Brocade"],
      role: "Collection planning, design, embroidery swatches, multiple sample iterations, production, QC, product setup, campaign and social rollout, store dispatch and replenishment.",
      lookbookDir: "assets/lookbooks/shringaar",
      pageCount: 15
    },
    aangan: {
      season: "Spring / Summer 2024",
      title: "Aangan",
      lead: "My first collection with NEITRI — a deliberately small-batch launch in handwoven Chiniya silk, designed with Indian body diversity and size inclusivity from XXS to 8XL.",
      meta: ["~12 styles", "XXS–8XL", "Handwoven Chiniya", "Hand embroidery", "Small-batch launch"],
      role: "End-to-end product ownership from concept and silhouettes to production, launch, retail and continued replenishment. The collection continued to generate sales across multiple seasons after launch.",
      lookbookDir: "assets/lookbooks/aangan",
      pageCount: 12
    }
  };

  collections.noorani = {
    season: "Summer collection",
    title: "Noorani",
    lead: "Inspired by the scenic beauty of nature and wild flowers. Noorani goes beyond trends to focus on intricate workmanship and delicate detail: sweet pastel colours, the beautiful drape of silk and hand embroidery that gives life to woven motifs. A special collection made with love.",
    meta: ["Summer silk", "Pastel palette", "Hand embroidery", "Woven motifs", "Co-ords, jumpsuits + sarees"],
    role: "End-to-end product ownership: concept and collection planning, design and sketching, sourcing, embroidery and weave-motif development, sampling, production and QC, product setup, styling and shoot coordination, campaign and website content, store allocation and replenishment.",
    lookbookDir: "assets/lookbooks/noorani",
    pageCount: 12
  };

  const finalCollectionData = {
    saawaniya: {
      season: "Festive 2026",
      title: "Saawaniya",
      copy: "Bandhani × Banarasi brocade × zardozi. A Saawan-led festive collection developed end to end.",
      img: "assets/images/collection-saawaniya.webp"
    },
    bagh: {
      season: "Festive 2025",
      title: "Bagh",
      copy: "Jewel tones, brocade and corset-led silhouettes, and the brand's first experiments with sleeveless cuts.",
      img: "assets/images/collection-bagh.webp"
    },
    pastel: {
      season: "Spring / Summer 2025",
      title: "Pastel Mist",
      copy: "Summer silk, hand appliqué and a softer contemporary language built from concept to market.",
      img: "assets/images/collection-pastel.webp"
    },
    shringaar: {
      season: "Festive / Wedding 2024",
      title: "Shringaar",
      copy: "Tissue, Chiniya silk, Chanderi and brocade shaped into a festive wardrobe rooted in adornment.",
      img: "assets/images/collection-shringaar.webp"
    },
    noorani: {
      season: "Summer collection",
      title: "Noorani",
      copy: "Wild flowers and nature's scenic calm in sweet pastels, silk drapes and delicate hand embroidery. Workmanship over trends.",
      img: "assets/images/collection-noorani.webp"
    },
    aangan: {
      season: "Spring / Summer 2024",
      title: "Aangan",
      copy: "A considered small-batch launch designed with XXS–8XL inclusivity in handwoven Chiniya silk.",
      img: "assets/images/collection-aangan.webp"
    }
  };

  const modal = qs("#collectionModal");

  let lastFocus = null;
  const openCollection = key => {
    const c = collections[key];
    if (!c || !modal) return;

    const season = qs(".modal-season", modal);
    const title = qs(".modal-title", modal);
    const lead = qs(".modal-lead", modal);
    const meta = qs(".modal-meta", modal);
    const role = qs(".modal-role p", modal);
    const gallery = qs(".modal-gallery", modal);

    if (season) season.textContent = c.season;
    if (title) title.textContent = c.title;
    if (lead) lead.textContent = c.lead;
    if (meta) meta.innerHTML = c.meta.map(x => `<span>${x}</span>`).join("");
    if (role) role.textContent = c.role;
    if (gallery) {
      const pages = Array.from({length:c.pageCount}, (_,i) => String(i+1).padStart(2,"0"));
      gallery.innerHTML = pages.map((p,i) => `<figure class="lookbook-page"><img loading="lazy" decoding="async" src="${c.lookbookDir}/${p}.webp?v=20261218f" alt="${c.title} lookbook, page ${i+1} of ${c.pageCount}"><figcaption>${String(i+1).padStart(2,"0")} / ${String(c.pageCount).padStart(2,"0")}</figcaption></figure>`).join("");
    }

    lastFocus = document.activeElement;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    modal.removeAttribute("inert");
    modal.scrollTop = 0;
    document.body.style.overflow = "hidden";
    qs(".modal-close", modal)?.focus({ preventScroll: true });
  };

  const closeCollection = () => {
    if (!modal) return;
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    modal.setAttribute("inert", "");
    document.body.style.overflow = "";
    lastFocus?.focus?.({ preventScroll: true });
  };

  qs(".modal-close")?.addEventListener("click", closeCollection);

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeCollection();
      closeMenu();
    }
  });

  // ---------- Main collection switcher ----------
  const collectionHero = qs("#collectionHeroImage");
  const collectionFill = qs(".collection-fill");
  const collectionArt = qs("#collectionArt");

  let shownKey = "saawaniya";
  const showImage = key => {
    const data = finalCollectionData[key];
    if (!data || key === shownKey) return;
    shownKey = key;
    qsa(".coll-item").forEach(it => it.classList.toggle("hl", it.dataset.collection === key));
    qsa(".art-dots i").forEach(d => d.classList.toggle("on", d.dataset.k === key));
    if (collectionArt) collectionArt.setAttribute("aria-label", `Open ${data.title} collection`);
    if (collectionHero) {
      collectionHero.style.opacity = "0.15";
      window.setTimeout(() => {
        if (shownKey !== key) return;   // a newer hover took over
        collectionHero.src = data.img;
        collectionHero.alt = data.title + " campaign";
        collectionHero.style.opacity = "1";
      }, 150);
    }
    if (collectionFill) collectionFill.style.backgroundImage = `url("${data.img}")`;
  };

  const activateCollection = key => {
    const data = finalCollectionData[key];
    if (!data) return;

    qsa(".coll-item").forEach(item => {
      const on = item.dataset.collection === key;
      item.classList.toggle("active", on);
      const t = qs(".collection-tab-final", item);
      t.classList.toggle("active", on);
      t.setAttribute("aria-expanded", on ? "true" : "false");
    });

    showImage(key);
  };

  const activeKey = () => qs(".coll-item.active")?.dataset.collection;
  // The list shifts when a dropdown opens; that must not make the name now under a resting cursor open too.
  // So a hover only counts if the mouse has really moved since the last dropdown opened.
  let pointerMoved = true, anchorX = 0, anchorY = 0;
  document.addEventListener("mousemove", e => {
    if (Math.abs(e.clientX - anchorX) + Math.abs(e.clientY - anchorY) > 6) pointerMoved = true;
  }, { passive: true });
  const markOpened = (x, y) => { pointerMoved = false; anchorX = x; anchorY = y; };
  let lastX = 0, lastY = 0;
  document.addEventListener("mousemove", e => { lastX = e.clientX; lastY = e.clientY; }, { passive: true });
  qsa(".collection-tab-final").forEach(tab => {
    const key = tab.dataset.collection;
    // hovering (or keyboard focus) previews the picture; clicking opens the dropdown
    // with a mouse, hovering opens the dropdown by itself (a short delay avoids flicker when passing over names)
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    let hoverTimer = null;
    tab.addEventListener("mouseenter", () => {
      if (!canHover.matches) return showImage(key);
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(() => { if (pointerMoved) { activateCollection(key); markOpened(lastX, lastY); } }, 110);
    });
    tab.addEventListener("mouseleave", () => clearTimeout(hoverTimer));
    tab.addEventListener("focus", () => showImage(key));
    tab.addEventListener("click", () => {
      const item = tab.closest(".coll-item");
      if (canHover.matches) { clearTimeout(hoverTimer); activateCollection(key); return; }   // mouse: clicking never folds it shut
      if (item.classList.contains("active")) {
        // second click folds the panel; the picture stays
        item.classList.remove("active");
        tab.classList.remove("active");
        tab.setAttribute("aria-expanded", "false");
      } else {
        activateCollection(key);
      }
    });
  });

  // ----- phone: the picture is a slideshow (auto-advance + swipe), the list highlights in step -----
  const mqPhone = window.matchMedia("(max-width: 600px)");
  const order = qsa(".collection-tab-final").map(t => t.dataset.collection);
  qs(".coll-item.active")?.classList.add("hl");
  if (mqPhone.matches) {   // phones start collapsed so the highlight is visible travelling down the list
    const it = qs(".coll-item.active");
    it?.classList.remove("active");
    const t = it && qs(".collection-tab-final", it);
    t?.classList.remove("active"); t?.setAttribute("aria-expanded", "false");
  }
  let pausedUntil = 0, timer = null, swiped = false, inView = false;
  const pause = ms => { pausedUntil = Date.now() + ms; };
  const step = d => showImage(order[(order.indexOf(shownKey) + d + order.length) % order.length]);

  if (collectionArt) {
    const dots = document.createElement("div");
    dots.className = "art-dots"; dots.setAttribute("aria-hidden", "true");
    order.forEach(k => { const d = document.createElement("i"); d.dataset.k = k; if (k === shownKey) d.classList.add("on"); dots.append(d); });
    collectionArt.append(dots);
    // warm the cache so slides do not flash
    order.forEach(k => { const im = new Image(); im.src = finalCollectionData[k].img; });

    let sx = 0, sy = 0;
    collectionArt.addEventListener("touchstart", e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; swiped = false; pause(12000); }, { passive: true });
    collectionArt.addEventListener("touchend", e => {
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        swiped = true; step(dx < 0 ? 1 : -1); pause(12000);
        window.setTimeout(() => { swiped = false; }, 400);
      }
    }, { passive: true });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([en]) => { inView = en.isIntersecting; }, { threshold: 0.4 }).observe(collectionArt);
    }
  }
  window.setInterval(() => {
    if (!mqPhone.matches || reduceMotion || !inView || document.hidden) return;
    if (Date.now() < pausedUntil || modal?.classList.contains("open")) return;
    step(1);
  }, 4200);
  qsa(".collection-tab-final").forEach(t => t.addEventListener("click", () => pause(15000)));

  qs("#collectionAccordion")?.addEventListener("mouseleave", () => {
    const k = activeKey();
    if (k) showImage(k);   // back to the open collection's picture
  });

  // the big picture opens whichever collection it is showing
  if (collectionArt) {
    collectionArt.addEventListener("click", () => { if (!swiped) openCollection(shownKey); });
    collectionArt.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openCollection(shownKey); }
    });
  }

  qsa(".collections-final .feature-open").forEach(btn => {
    btn.addEventListener("click", () => openCollection(btn.dataset.collection));
  });

  // ---------- Videos ----------
  const videos = qsa("video");
  if ("IntersectionObserver" in window) {
    const videoObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const v = entry.target;
        if (entry.isIntersecting) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      });
    }, { threshold: 0.15 });

    videos.forEach(v => videoObserver.observe(v));
  } else {
    videos.forEach(v => v.play().catch(() => {}));
  }
})();
