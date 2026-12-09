/* ==========================================================================
   Alaa El Din Kababgy — Main Interactive & Animation Controller (main.js)
   Features: Preloader, Custom Flame Cursor, Lenis Smooth Scroll, GSAP +
             ScrollTrigger Choreography, Split-Text Reveal, Magnetic CTAs,
             3D Tilt Menu Cards, 3D Signature Showcase, Horizontal Gallery,
             Auto-Sliding Reviews, Magic Lamp Genie, WhatsApp & Waiter Card
   ========================================================================== */

(function () {
  const STORAGE_MENU_KEY = 'alaa_eldin_menu_v2';
  const STORAGE_CFG_KEY  = 'alaa_eldin_config_v2';
  const STORAGE_LANG_KEY = 'alaa_eldin_lang_v1';
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const state = {
    lang: 'ar',
    config: loadConfig(),
    menu: loadMenu(),
    activeCategory: 'all',
    searchQuery: '',
    selectedVariants: {},
    showcaseIdx: 0,
    tray: [],
    trayMeta: { table: '', spice: 'none', notes: '' },
    lamp: { charge: 0, awakened: false, mood: 'first', comboIds: [] },
    _initialized: false
  };

  window.AlaaApp = {
    state,
    saveMenu,
    saveConfig,
    resetAllData,
    renderAll,
    showToast,
    formatPriceShort,
    formatFxApprox,
    openModal,
    closeModal,
    awakenGenie
  };

  /* -------------------- PERSISTENCE -------------------- */
  function loadMenu() {
    try {
      const raw = localStorage.getItem(STORAGE_MENU_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (e) { /* fallback */ }
    return JSON.parse(JSON.stringify(window.ALAA_DEFAULT_MENU));
  }

  function loadConfig() {
    try {
      const raw = localStorage.getItem(STORAGE_CFG_KEY);
      if (raw) return Object.assign({}, JSON.parse(JSON.stringify(window.ALAA_DEFAULT_CONFIG)), JSON.parse(raw));
    } catch (e) { /* fallback */ }
    return JSON.parse(JSON.stringify(window.ALAA_DEFAULT_CONFIG));
  }

  function saveMenu() { localStorage.setItem(STORAGE_MENU_KEY, JSON.stringify(state.menu)); }
  function saveConfig() { localStorage.setItem(STORAGE_CFG_KEY, JSON.stringify(state.config)); }
  function resetAllData() {
    localStorage.removeItem(STORAGE_MENU_KEY);
    localStorage.removeItem(STORAGE_CFG_KEY);
    state.menu = JSON.parse(JSON.stringify(window.ALAA_DEFAULT_MENU));
    state.config = JSON.parse(JSON.stringify(window.ALAA_DEFAULT_CONFIG));
    renderAll();
  }

  /* -------------------- HELPERS -------------------- */
  function t(key) { return (window.ALAA_I18N[state.lang] && window.ALAA_I18N[state.lang][key]) || key; }
  function txt(obj) { return !obj ? '' : (typeof obj === 'string' ? obj : (obj[state.lang] || obj.en || obj.ar || '')); }
  function esc(str) {
    return String(str ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function formatPriceShort(egp) { return `${(Number(egp) || 0).toLocaleString('en-US')} ${t('egp')}`; }
  function formatFxApprox(egp) {
    const n = Number(egp) || 0;
    const cny = Math.max(1, Math.round(n * (state.config.rates?.cnyPerEgp || 0.145)));
    const usd = (n * (state.config.rates?.usdPerEgp || 0.02)).toFixed(1);
    return state.lang === 'zh' ? `${t('approx')} ¥${cny} / $${usd}` : `${t('approx')} $${usd} • ¥${cny}`;
  }
  function getDishPrice(dish, vIdx = 0) {
    return (dish.variants && dish.variants[vIdx]) ? (Number(dish.variants[vIdx].price) || Number(dish.price)) : (Number(dish.price) || 0);
  }
  function getVariantLabel(dish, vIdx = 0, langOverride) {
    if (!dish.variants || !dish.variants[vIdx]) return '';
    const lbl = dish.variants[vIdx].label;
    return langOverride ? (lbl[langOverride] || lbl.en || lbl.ar || '') : txt(lbl);
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2400);
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (el) {
      el.hidden = false;
      document.body.style.overflow = 'hidden';
      document.body.classList.add('modal-open');
    }
  }
  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.hidden = true;
    if (!document.querySelector('.modal-backdrop:not([hidden])')) {
      document.body.style.overflow = '';
      document.body.classList.remove('modal-open');
    }
  }

  /* -------------------- LANGUAGE -------------------- */
  function detectInitialLang() {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (['ar', 'en', 'zh'].includes(q)) return q;
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (['ar', 'en', 'zh'].includes(saved)) return saved;
    return (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'ar';
  }

  function setLanguage(lang) {
    if (!['ar', 'en', 'zh'].includes(lang)) return;
    state.lang = lang;
    localStorage.setItem(STORAGE_LANG_KEY, lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = window.ALAA_I18N[lang].dir;

    document.querySelectorAll('.lang-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.lang === lang);
      b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false');
    });

    renderAll();
    animateSplitHeadline();
    if (window.AlaaChars && state._initialized) window.AlaaChars.onLanguageChanged(lang);
  }

  /* -------------------- SPLIT-TEXT HERO REVEAL -------------------- */
  function animateSplitHeadline() {
    const h1 = document.getElementById('heroHeadline');
    if (!h1) return;
    const raw = t('heroTitle');
    // Word-level split preserves Arabic cursive ligatures cleanly while delivering award-level reveal
    const words = raw.split(/\s+/).filter(Boolean);
    h1.innerHTML = words.map(w => `<span class="split-word-wrap"><span class="split-word">${esc(w)}</span></span>`).join(' ');

    if (typeof gsap !== 'undefined' && !prefersReduced) {
      gsap.fromTo(
        h1.querySelectorAll('.split-word'),
        { yPercent: 115, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.065, ease: 'power4.out', overwrite: true }
      );
    }
  }

  /* -------------------- CUSTOM FLAME CURSOR -------------------- */
  function initFlameCursor() {
    if (prefersReduced || window.matchMedia('(pointer: coarse)').matches) return;
    const glow = document.getElementById('flameCursor');
    const core = document.getElementById('flameCursorCore');
    if (!glow || !core) return;

    let tx = -100, ty = -100, gx = -100, gy = -100;
    window.addEventListener('pointermove', (e) => {
      tx = e.clientX; ty = e.clientY;
      document.body.classList.add('cursor-active');
      core.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
    }, { passive: true });

    document.addEventListener('pointerleave', () => document.body.classList.remove('cursor-active'));
    document.addEventListener('pointerover', (e) => {
      const interactive = e.target.closest('a, button, .dish-card, .gallery-card, input');
      document.body.classList.toggle('cursor-hover', Boolean(interactive));
    });

    function tick() {
      gx += (tx - gx) * 0.16;
      gy += (ty - gy) * 0.16;
      glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
      requestAnimationFrame(tick);
    }
    tick();
  }

  /* -------------------- MAGNETIC CTA BUTTONS -------------------- */
  function initMagneticButtons() {
    if (prefersReduced || window.matchMedia('(pointer: coarse)').matches) return;
    document.querySelectorAll('.magnetic-btn').forEach(btn => {
      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.28;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.28;
        btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  /* -------------------- LENIS SMOOTH SCROLL + GSAP SCROLLTRIGGER -------------------- */
  function initSmoothScrollAndGsap() {
    // Sticky Navbar Blur on Scroll + 3D Skewer Scroll Progress
    const navbar = document.getElementById('navbar');
    function handleScrollSync() {
      const y = window.scrollY || window.pageYOffset;
      navbar.classList.toggle('scrolled', y > 30);
      const maxHeroScroll = Math.max(window.innerHeight * 2.1, 1200);
      if (window.AlaaScene) window.AlaaScene.setScrollProgress(Math.min(1, y / maxHeroScroll));
    }
    window.addEventListener('scroll', handleScrollSync, { passive: true });
    handleScrollSync();

    // Lenis Smooth Scroll (respects reduced motion)
    if (typeof Lenis !== 'undefined' && !prefersReduced) {
      const lenis = new Lenis({ duration: 1.15, smoothWheel: true, touchMultiplier: 1.5 });
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
      if (typeof ScrollTrigger !== 'undefined') lenis.on('scroll', ScrollTrigger.update);

      // Smooth anchor links via Lenis
      document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
          const id = link.getAttribute('href');
          const target = id && id.length > 1 ? document.querySelector(id) : null;
          if (target) {
            e.preventDefault();
            lenis.scrollTo(target, { offset: -72 });
          }
        });
      });
    }

    // GSAP + ScrollTrigger Staggered Reveals & Floating Spice Parallax
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && !prefersReduced) {
      gsap.registerPlugin(ScrollTrigger);

      document.querySelectorAll('.gs-reveal').forEach(el => {
        gsap.fromTo(
          el,
          { y: 42, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.85, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true }
          }
        );
      });

      document.querySelectorAll('.floating-spice').forEach(sp => {
        const speed = Number(sp.dataset.speed) || 0.25;
        gsap.to(sp, {
          y: () => speed * 260,
          rotation: speed * 120,
          ease: 'none',
          scrollTrigger: { trigger: sp.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
        });
      });
    }
  }

  /* -------------------- RENDER CORE SECTIONS -------------------- */
  function renderI18nAndBrand() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      if (el.id === 'heroHeadline') return; // handled by split-text renderer
      el.textContent = t(el.dataset.i18n);
    });

    const search = document.getElementById('menuSearchInput');
    if (search) search.placeholder = t('searchPlaceholder');

    const rawLogo = state.config.logoUrl || 'assets/images/alaa-el-din-logo.jpg?v=2';
    const logoSrc = rawLogo === 'assets/images/alaa-el-din-logo.jpg' ? 'assets/images/alaa-el-din-logo.jpg?v=2' : rawLogo;
    ['headerLogoImg', 'heroLogoImg', 'locLogoImg', 'footerLogoImg'].forEach(id => {
      const img = document.getElementById(id);
      if (img && img.src !== logoSrc) img.src = logoSrc;
    });

    const name = txt(state.config.restaurantName);
    document.getElementById('brandName').textContent = name;
    document.getElementById('brandSub').textContent =
      state.lang === 'ar' ? 'شيراتون المطار • القاهرة' : state.lang === 'zh' ? '开罗喜来登机场区' : 'Sheraton El Matar • Cairo';

    document.getElementById('locName').textContent = name;
    document.getElementById('locAddress').textContent = txt(state.config.address);
    document.getElementById('locHours').textContent = txt(state.config.hours);
    document.getElementById('footerName').textContent = name;
    document.getElementById('footerTagline').textContent = txt(state.config.tagline);

    document.getElementById('locPhones').innerHTML = (state.config.phones || []).map(p =>
      `<a class="phone-chip" href="tel:${esc(p)}">📞 ${esc(p)}</a>`
    ).join('');

    const waPhone = (state.config.whatsapp || '201002509250').replace(/\D/g, '');
    document.getElementById('socialWhatsapp').href = `https://wa.me/${waPhone}`;
    document.getElementById('socialMaps').href = state.config.googleMapsUrl;
    document.getElementById('directionsBtn').href = state.config.googleMapsUrl;
    document.getElementById('googleReviewBtn').href = state.config.googleReviewUrl;

    const mapFrame = document.getElementById('locationMapFrame');
    if (mapFrame && !mapFrame.src) mapFrame.src = state.config.mapEmbedUrl;
  }

  /* -------------------- MENU + 3D TILT-ON-HOVER CARDS -------------------- */
  function renderCategories() {
    const tabs = document.getElementById('categoryTabs');
    tabs.innerHTML = window.ALAA_CATEGORIES.map(c =>
      `<button type="button" class="cat-tab ${state.activeCategory === c.id ? 'active' : ''}" role="tab" data-cat="${c.id}">${esc(txt(c))}</button>`
    ).join('');
    tabs.querySelectorAll('.cat-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeCategory = btn.dataset.cat;
        renderCategories();
        renderMenuGrid();
      });
    });
  }

  function renderMenuGrid() {
    const grid = document.getElementById('menuGrid');
    const q = state.searchQuery.trim().toLowerCase();
    const items = state.menu.filter(d => {
      if (state.activeCategory !== 'all' && d.category !== state.activeCategory) return false;
      if (q) {
        const hay = [d.name?.ar, d.name?.en, d.name?.zh, d.desc?.ar, d.desc?.en, d.desc?.zh].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!items.length) {
      grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:36px; color:var(--ink-muted);">No matching dishes found.</div>`;
      return;
    }

    grid.innerHTML = items.map(dish => {
      const vIdx = state.selectedVariants[dish.id] || 0;
      const price = getDishPrice(dish, vIdx);
      const key = `${dish.id}::${vIdx}`;
      const existing = state.tray.find(x => x.key === key);
      const qty = existing ? existing.qty : 0;

      const badges = [];
      if (!dish.available) badges.push(`<span class="dish-badge gold">${esc(t('soldOut'))}</span>`);
      else {
        if ((dish.tags || []).includes('bestseller')) badges.push(`<span class="dish-badge gold">★ Best Seller</span>`);
        if ((dish.tags || []).includes('tour-fav')) badges.push(`<span class="dish-badge teal">Cairo Fav</span>`);
      }

      const variantsHtml = dish.variants ? `<div class="variant-row">${dish.variants.map((v, i) =>
        `<button type="button" class="variant-btn ${i === vIdx ? 'active' : ''}" data-v-dish="${dish.id}" data-v-idx="${i}">${esc(txt(v.label))}</button>`
      ).join('')}</div>` : '';

      const actionHtml = !dish.available
        ? `<span style="color:var(--ink-dim); font-size:0.82rem;">${esc(t('soldOut'))}</span>`
        : qty > 0
          ? `<div class="qty-stepper">
               <button type="button" class="qty-btn" data-dec="${esc(key)}">−</button>
               <span class="qty-val">${qty}</span>
               <button type="button" class="qty-btn" data-inc="${esc(key)}">+</button>
             </div>`
          : `<button type="button" class="btn btn-ember btn-sm" data-add="${dish.id}">+ ${esc(t('addToOrder'))}</button>`;

      return `<article class="dish-card ${dish.available ? '' : 'sold-out'}">
        <div class="dish-card-glow" aria-hidden="true"></div>
        <div class="dish-img-wrap">
          <img src="${esc(dish.image)}" alt="${esc(txt(dish.name))}" loading="lazy" />
          <div class="dish-badges">${badges.join('')}</div>
        </div>
        <div class="dish-body">
          <h3 class="dish-name">${esc(txt(dish.name))}</h3>
          ${state.lang !== 'ar' && dish.name?.ar ? `<div class="dish-ar-sub">${esc(dish.name.ar)}</div>` : ''}
          <p class="dish-desc">${esc(txt(dish.desc))}</p>
          ${variantsHtml}
          <div class="dish-footer">
            <div>
              <span class="price-egp">${esc(formatPriceShort(price))}</span>
              <span class="price-fx">${esc(formatFxApprox(price))}</span>
            </div>
            <div>${actionHtml}</div>
          </div>
        </div>
      </article>`;
    }).join('');

    // Wire actions
    grid.querySelectorAll('[data-v-dish]').forEach(b => b.addEventListener('click', () => {
      state.selectedVariants[b.dataset.vDish] = Number(b.dataset.vIdx);
      renderMenuGrid();
    }));
    grid.querySelectorAll('[data-add]').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.add;
      addToTray(id, state.selectedVariants[id] || 0);
    }));
    grid.querySelectorAll('[data-inc]').forEach(b => b.addEventListener('click', () => updateTrayQty(b.dataset.inc, 1)));
    grid.querySelectorAll('[data-dec]').forEach(b => b.addEventListener('click', () => updateTrayQty(b.dataset.dec, -1)));

    // 3D Tilt-on-Hover Physics (Desktop)
    if (!prefersReduced && !window.matchMedia('(pointer: coarse)').matches) {
      grid.querySelectorAll('.dish-card').forEach(card => {
        card.addEventListener('pointermove', (e) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          const rotY = (px - 0.5) * 12;
          const rotX = (0.5 - py) * 10;
          card.style.setProperty('--mx', `${px * 100}%`);
          card.style.setProperty('--my', `${py * 100}%`);
          card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
        });
        card.addEventListener('pointerleave', () => {
          card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
        });
      });
    }
  }

  /* -------------------- 3D SIGNATURE DISH SHOWCASE -------------------- */
  function renderShowcase() {
    const list = window.ALAA_SHOWCASE_DISHES;
    const item = list[state.showcaseIdx] || list[0];

    document.getElementById('showcaseBadge').textContent = txt(item.badge);
    document.getElementById('showcaseName').textContent = txt(item.name);
    document.getElementById('showcaseSubtitle').textContent = txt(item.subtitle);
    document.getElementById('showcaseDesc').textContent = txt(item.desc);

    document.getElementById('showcaseSpecs').innerHTML = item.specs.map(s =>
      `<div class="showcase-spec"><small>${esc(txt(s.label))}</small><strong>${esc(s.val)}</strong></div>`
    ).join('');

    document.getElementById('showcaseAddBtn').onclick = () => addToTray(item.id, 0);

    const switcher = document.getElementById('showcaseSwitcher');
    switcher.innerHTML = list.map((d, i) =>
      `<button type="button" class="showcase-tab ${i === state.showcaseIdx ? 'active' : ''}" data-sc-idx="${i}">${esc(txt(d.name))}</button>`
    ).join('');
    switcher.querySelectorAll('.showcase-tab').forEach(b => {
      b.addEventListener('click', () => {
        state.showcaseIdx = Number(b.dataset.scIdx);
        renderShowcase();
        const next = list[state.showcaseIdx];
        if (window.AlaaScene) window.AlaaScene.setShowcaseDish(next.modelType, next.accentColor);
      });
    });
  }

  /* -------------------- HORIZONTAL GALLERY & AUTO-SLIDING REVIEWS -------------------- */
  function renderGallery() {
    document.getElementById('galleryTrack').innerHTML = window.ALAA_GALLERY.map(g => `
      <figure class="gallery-card" style="margin:0;">
        <img src="${esc(g.img)}" alt="${esc(txt(g.title))}" loading="lazy" />
        <figcaption class="gallery-caption">
          <h3>${esc(txt(g.title))}</h3>
          <p>${esc(txt(g.sub))}</p>
        </figcaption>
      </figure>
    `).join('');
  }

  function renderReviews() {
    // Duplicate reviews array for seamless infinite marquee sliding
    const doubled = window.ALAA_REVIEWS.concat(window.ALAA_REVIEWS);
    document.getElementById('reviewsTrack').innerHTML = doubled.map(r => `
      <article class="review-card">
        <div class="review-stars" aria-label="5 stars">★★★★★</div>
        <p class="review-quote">“${esc(txt(r.quote))}”</p>
        <div class="review-author">
          <strong>${esc(r.name)}</strong>
          <span>${esc(txt(r.origin))}</span>
        </div>
      </article>
    `).join('');
  }

  /* -------------------- MAGIC LAMP GENIE RECOMMENDER -------------------- */
  function setupMagicLamp() {
    const rubZone = document.getElementById('lampRubZone');
    const ringFill = document.getElementById('lampRingFill');
    let down = false, lx = 0, ly = 0;

    function chargeBy(val) {
      state.lamp.charge = Math.min(100, state.lamp.charge + val);
      ringFill.style.strokeDashoffset = String(603 - (603 * state.lamp.charge) / 100);
      if (state.lamp.charge >= 100 && !state.lamp.awakened) awakenGenie();
    }

    rubZone.addEventListener('pointerdown', (e) => { down = true; lx = e.clientX; ly = e.clientY; chargeBy(35); });
    rubZone.addEventListener('pointermove', (e) => {
      if (!down) return;
      if (Math.hypot(e.clientX - lx, e.clientY - ly) > 14) { lx = e.clientX; ly = e.clientY; chargeBy(12); }
    });
    window.addEventListener('pointerup', () => { down = false; });

    document.getElementById('summonGenieBtn').addEventListener('click', awakenGenie);
    document.querySelectorAll('#moodPills .mood-pill').forEach(b => {
      b.addEventListener('click', () => {
        state.lamp.mood = b.dataset.mood;
        document.querySelectorAll('#moodPills .mood-pill').forEach(x => x.classList.toggle('active', x === b));
        if (state.lamp.awakened) renderGenieResult();
      });
    });
    document.getElementById('addGenieComboBtn').addEventListener('click', () => {
      state.lamp.comboIds.forEach(id => addToTray(id, 0, true));
      updateTrayUI();
      showToast('✨ Genie Combo Added!');
    });
  }

  function awakenGenie() {
    state.lamp.charge = 100;
    state.lamp.awakened = true;
    document.getElementById('lampRingFill').style.strokeDashoffset = '0';
    document.getElementById('lampRubZone').classList.add('awakened');
    renderGenieResult();
    if (window.AlaaChars) window.AlaaChars.summonLampGeniePopup();
  }

  function renderGenieResult() {
    if (!state.lamp.awakened) return;
    const presets = {
      first:   ['aladdin-royal-platter', 'kofta-hawawshi', 'iced-karkadeh'],
      group:   ['tour-group-feast', 'lamb-fattah', 'fresh-mango'],
      meat:    ['lamb-kebab', 'lamb-tarb', 'mezze-trio'],
      chicken: ['half-chicken-meal', 'shish-tawook', 'fresh-mango']
    };
    const combo = (presets[state.lamp.mood] || presets.first)
      .map(id => state.menu.find(d => d.id === id && d.available)).filter(Boolean);
    state.lamp.comboIds = combo.map(d => d.id);

    const box = document.getElementById('genieResultBox');
    box.hidden = false;
    document.getElementById('genieComboList').innerHTML = combo.map(d => `
      <div class="genie-combo-row">
        <img src="${esc(d.image)}" alt="${esc(txt(d.name))}" />
        <div style="flex:1;"><strong style="color:var(--ink-light); font-size:0.9rem;">${esc(txt(d.name))}</strong></div>
        <strong style="color:var(--gold-300); font-size:0.86rem;">${esc(formatPriceShort(d.price))}</strong>
      </div>
    `).join('');

    const badge = document.getElementById('goldenTicketBadge');
    badge.textContent = state.config.geniePromo?.enabled ? `🎁 ${state.config.geniePromo.code}` : '';
  }

  /* -------------------- ORDER CART, WHATSAPP & WAITER CARD -------------------- */
  function addToTray(dishId, vIdx = 0, silent = false) {
    const dish = state.menu.find(d => d.id === dishId && d.available);
    if (!dish) return;
    const key = `${dishId}::${vIdx}`;
    const item = state.tray.find(x => x.key === key);
    if (item) item.qty += 1;
    else state.tray.push({ key, dishId, variantIdx: vIdx, qty: 1 });
    updateTrayUI();
    renderMenuGrid();
    if (!silent) {
      showToast(`+ ${txt(dish.name)}`);
      if (window.AlaaChars) window.AlaaChars.onDishAdded();
    }
  }

  function updateTrayQty(key, delta) {
    const idx = state.tray.findIndex(x => x.key === key);
    if (idx === -1) return;
    state.tray[idx].qty += delta;
    if (state.tray[idx].qty <= 0) state.tray.splice(idx, 1);
    updateTrayUI();
    renderMenuGrid();
    if (!document.getElementById('trayModal').hidden) renderTrayModal();
  }

  function getTrayTotals() {
    let count = 0, totalEgp = 0;
    state.tray.forEach(item => {
      const d = state.menu.find(x => x.id === item.dishId);
      if (d) { count += item.qty; totalEgp += getDishPrice(d, item.variantIdx) * item.qty; }
    });
    return { count, totalEgp };
  }

  function updateTrayUI() {
    const { count, totalEgp } = getTrayTotals();
    document.getElementById('topCartCount').textContent = String(count);
    const bar = document.getElementById('floatingTray');
    bar.hidden = count === 0;
    if (count > 0) {
      document.getElementById('floatingTrayCount').textContent = `${count} ${t('itemsCount')}`;
      document.getElementById('floatingTrayTotal').textContent = `${formatPriceShort(totalEgp)} • ${formatFxApprox(totalEgp)}`;
    }
  }

  function renderTrayModal() {
    const body = document.getElementById('trayModalBody');
    const { count, totalEgp } = getTrayTotals();
    if (!count) {
      body.innerHTML = `<p style="text-align:center; padding:24px; color:#6B5C50; font-weight:700;">${esc(t('trayEmpty'))}</p>`;
      return;
    }

    body.innerHTML = `
      ${state.tray.map(item => {
        const d = state.menu.find(x => x.id === item.dishId);
        if (!d) return '';
        const vLbl = getVariantLabel(d, item.variantIdx);
        return `<div class="tray-item">
          <img src="${esc(d.image)}" alt="${esc(txt(d.name))}" />
          <div style="flex:1; min-width:0;">
            <strong style="display:block; font-size:0.92rem;">${esc(txt(d.name))}</strong>
            <span style="font-size:0.8rem; color:#6B5C50;">${vLbl ? esc(vLbl) + ' • ' : ''}${esc(formatPriceShort(getDishPrice(d, item.variantIdx)))}</span>
          </div>
          <div class="qty-stepper" style="background:#111021; border-color:#111021; color:#FFF;">
            <button type="button" class="qty-btn" data-tdec="${esc(item.key)}">−</button>
            <span class="qty-val">${item.qty}</span>
            <button type="button" class="qty-btn" data-tinc="${esc(item.key)}">+</button>
          </div>
        </div>`;
      }).join('')}

      <div style="display:flex; justify-content:space-between; align-items:center; padding:12px 14px; border-radius:14px; background:#F3E7CC; margin:14px 0;">
        <strong>${esc(t('totalLabel'))}</strong>
        <div style="text-align:end;">
          <strong style="font-size:1.18rem; color:var(--ember-600); display:block;">${esc(formatPriceShort(totalEgp))}</strong>
          <small style="color:#0E7490; font-weight:700;">${esc(formatFxApprox(totalEgp))}</small>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label" for="trayTableInput">${esc(t('tableNumberLabel'))}</label>
        <input type="text" class="form-control" id="trayTableInput" value="${esc(state.trayMeta.table)}" placeholder="e.g. 7" />
      </div>

      <div class="form-group">
        <span class="form-label">${esc(t('spiceLabel'))}</span>
        <div class="spice-selector">
          <button type="button" class="spice-btn ${state.trayMeta.spice === 'none' ? 'active' : ''}" data-spice="none">${esc(t('spiceNone'))}</button>
          <button type="button" class="spice-btn ${state.trayMeta.spice === 'mild' ? 'active' : ''}" data-spice="mild">${esc(t('spiceMild'))}</button>
          <button type="button" class="spice-btn ${state.trayMeta.spice === 'hot' ? 'active' : ''}" data-spice="hot">${esc(t('spiceHot'))}</button>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label" for="trayNotesInput">${esc(t('notesLabel'))}</label>
        <input type="text" class="form-control" id="trayNotesInput" value="${esc(state.trayMeta.notes)}" />
      </div>

      <div style="display:grid; gap:10px;">
        <button type="button" class="btn btn-ember" id="sendWhatsappBtn" style="width:100%;">💬 ${esc(t('whatsappBtn'))}</button>
        <button type="button" class="btn btn-gold" id="showWaiterNowBtn" style="width:100%;">🍽️ ${esc(t('showWaiterBtn'))}</button>
        <button type="button" class="btn btn-outline btn-sm" id="clearTrayBtn" style="width:100%;">${esc(t('clearTray'))}</button>
      </div>
    `;

    body.querySelectorAll('[data-tinc]').forEach(b => b.addEventListener('click', () => updateTrayQty(b.dataset.tinc, 1)));
    body.querySelectorAll('[data-tdec]').forEach(b => b.addEventListener('click', () => updateTrayQty(b.dataset.tdec, -1)));
    body.querySelectorAll('[data-spice]').forEach(b => b.addEventListener('click', () => { state.trayMeta.spice = b.dataset.spice; renderTrayModal(); }));
    document.getElementById('trayTableInput').addEventListener('input', e => { state.trayMeta.table = e.target.value; });
    document.getElementById('trayNotesInput').addEventListener('input', e => { state.trayMeta.notes = e.target.value; });
    document.getElementById('sendWhatsappBtn').addEventListener('click', sendWhatsAppOrder);
    document.getElementById('showWaiterNowBtn').addEventListener('click', openWaiterCard);
    document.getElementById('clearTrayBtn').addEventListener('click', () => { state.tray = []; updateTrayUI(); renderMenuGrid(); closeModal('trayModal'); });
  }

  function sendWhatsAppOrder() {
    const { totalEgp } = getTrayTotals();
    const spiceAr = { none: 'بدون شطة', mild: 'شطة متوسطة', hot: 'حار' }[state.trayMeta.spice];
    const lines = [
      '🔥 *طلب جديد — كبابجي ومشويات علاء الدين (شيراتون)*',
      state.trayMeta.table ? `🪑 طاولة رقم: ${state.trayMeta.table}` : '📦 طلب من الموقع الإلكتروني',
      '——————————'
    ];
    state.tray.forEach(item => {
      const d = state.menu.find(x => x.id === item.dishId);
      if (!d) return;
      const vAr = getVariantLabel(d, item.variantIdx, 'ar');
      lines.push(`• ${item.qty}× ${d.name.ar}${vAr ? ' (' + vAr + ')' : ''} — ${getDishPrice(d, item.variantIdx) * item.qty} ج.م`);
    });
    lines.push('——————————', `🌶️ الشطة: ${spiceAr}`);
    if (state.trayMeta.notes.trim()) lines.push(`📝 ملاحظات: ${state.trayMeta.notes.trim()}`);
    if (state.lamp.awakened && state.config.geniePromo?.enabled) lines.push(`🎁 كود المصباح: ${state.config.geniePromo.code}`);
    lines.push(`💰 الإجمالي: ${totalEgp} ج.م`);

    const phone = (state.config.whatsapp || '201002509250').replace(/\D/g, '');
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
  }

  function openWaiterCard() {
    closeModal('trayModal');
    const { totalEgp } = getTrayTotals();
    const pill = document.getElementById('waiterTableDisplay');
    pill.hidden = !state.trayMeta.table.trim();
    if (!pill.hidden) pill.textContent = `طاولة رقم ${state.trayMeta.table.trim()}`;

    const spiceAr = { none: 'بدون شطة نهائياً', mild: 'شطة متوسطة', hot: 'حار / شطة زيادة' }[state.trayMeta.spice];
    document.getElementById('waiterModalBody').innerHTML = `
      <div style="text-align:center; margin-bottom:14px;">
        <span style="display:inline-block; padding:6px 14px; border-radius:999px; background:#FCECE7; color:#C23612; font-weight:900; font-family:var(--font-sans-ar);">🌶️ ${esc(spiceAr)}</span>
      </div>
      ${state.tray.map(item => {
        const d = state.menu.find(x => x.id === item.dishId);
        if (!d) return '';
        const vAr = getVariantLabel(d, item.variantIdx, 'ar');
        return `<div class="waiter-row">
          <div class="waiter-qty-box">${item.qty}×</div>
          <div style="flex:1; text-align:end;">
            <div class="waiter-ar-name">${esc(d.name.ar)}${vAr ? ' — ' + esc(vAr) : ''}</div>
            ${state.lang !== 'ar' ? `<div style="font-size:0.84rem; color:#6B5C50; direction:ltr;">${esc(txt(d.name))}</div>` : ''}
          </div>
        </div>`;
      }).join('')}
      <div style="display:flex; justify-content:space-between; padding:12px 16px; border-radius:14px; background:#111021; color:var(--gold-300); font-weight:900; margin:14px 0;">
        <span>الإجمالي • Total</span><span>${esc(formatPriceShort(totalEgp))}</span>
      </div>
      <button type="button" class="btn btn-outline" id="closeWaiterBtn" style="width:100%;">${esc(t('close'))}</button>
    `;
    document.getElementById('closeWaiterBtn').addEventListener('click', () => closeModal('waiterModal'));
    openModal('waiterModal');
  }

  /* -------------------- MASTER RENDER & BOOTSTRAP -------------------- */
  function renderAll() {
    renderI18nAndBrand();
    renderCategories();
    renderMenuGrid();
    renderShowcase();
    renderGallery();
    renderReviews();
    updateTrayUI();
    if (state.lamp.awakened) renderGenieResult();
  }

  function dismissPreloader() {
    const pre = document.getElementById('preloader');
    if (pre) pre.classList.add('is-done');
  }

  function init() {
    document.querySelectorAll('.lang-btn').forEach(b => b.addEventListener('click', () => setLanguage(b.dataset.lang)));
    document.getElementById('menuSearchInput').addEventListener('input', (e) => { state.searchQuery = e.target.value; renderMenuGrid(); });
    document.getElementById('topCartBtn').addEventListener('click', () => { renderTrayModal(); openModal('trayModal'); });
    document.getElementById('openTrayBtn').addEventListener('click', () => { renderTrayModal(); openModal('trayModal'); });

    document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => closeModal(b.dataset.close)));
    document.querySelectorAll('.modal-backdrop').forEach(m => m.addEventListener('click', (e) => { if (e.target === m) closeModal(m.id); }));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') document.querySelectorAll('.modal-backdrop:not([hidden])').forEach(m => closeModal(m.id));
    });

    setupMagicLamp();
    setLanguage(detectInitialLang());
    state._initialized = true;

    initFlameCursor();
    initMagneticButtons();
    initSmoothScrollAndGsap();

    // Snappy cinematic reveal of preloader
    setTimeout(dismissPreloader, prefersReduced ? 120 : 850);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
