/* ==========================================================================
   Alaa El Din Kebabji & Grills — Interactive Customer Experience Engine
   Handles: Trilingual UI, Live Menu, Rub-the-Lamp Genie, Phrasebook Audio,
            Cairo Souvenir Postcard Canvas, Magic Carpet Tray & Waiter Card
   ========================================================================== */

(function () {
  const STORAGE_MENU_KEY = 'alaa_eldin_menu_v1';
  const STORAGE_CFG_KEY  = 'alaa_eldin_config_v1';
  const STORAGE_LANG_KEY = 'alaa_eldin_lang_v1';

  // Global App State (shared with admin.js)
  const state = {
    lang: 'ar',
    config: loadConfig(),
    menu: loadMenu(),
    activeCategory: 'all',
    activeTag: 'all',
    searchQuery: '',
    selectedVariants: {}, // dishId -> variantIndex
    tray: [], // { key, dishId, variantIdx, qty }
    trayMeta: { table: '', spice: 'none', notes: '' },
    lamp: { charge: 0, awakened: false, mood: 'first', comboIds: [], taps: 0 }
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
    } catch (e) { /* fallback to defaults */ }
    return JSON.parse(JSON.stringify(window.ALAA_DEFAULT_MENU));
  }

  function loadConfig() {
    try {
      const raw = localStorage.getItem(STORAGE_CFG_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return Object.assign({}, JSON.parse(JSON.stringify(window.ALAA_DEFAULT_CONFIG)), parsed);
      }
    } catch (e) { /* fallback */ }
    return JSON.parse(JSON.stringify(window.ALAA_DEFAULT_CONFIG));
  }

  function saveMenu() {
    localStorage.setItem(STORAGE_MENU_KEY, JSON.stringify(state.menu));
  }

  function saveConfig() {
    localStorage.setItem(STORAGE_CFG_KEY, JSON.stringify(state.config));
  }

  function resetAllData() {
    localStorage.removeItem(STORAGE_MENU_KEY);
    localStorage.removeItem(STORAGE_CFG_KEY);
    state.menu = JSON.parse(JSON.stringify(window.ALAA_DEFAULT_MENU));
    state.config = JSON.parse(JSON.stringify(window.ALAA_DEFAULT_CONFIG));
    renderAll();
    if (window.AlaaChars && state._initialized) {
      window.AlaaChars.onLanguageChanged(lang);
    }
  }

  /* -------------------- HELPERS -------------------- */
  function t(key) {
    return (window.ALAA_I18N[state.lang] && window.ALAA_I18N[state.lang][key]) || key;
  }

  function txt(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[state.lang] || obj.en || obj.ar || '';
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function formatPriceShort(egp) {
    const n = Number(egp) || 0;
    return `${n.toLocaleString('en-US')} ${t('egp')}`;
  }

  function formatFxApprox(egp) {
    const n = Number(egp) || 0;
    const cny = Math.max(1, Math.round(n * (state.config.rates?.cnyPerEgp || 0.145)));
    const usd = (n * (state.config.rates?.usdPerEgp || 0.02)).toFixed(1);
    if (state.lang === 'zh') return `${t('approx')} ¥${cny} / $${usd}`;
    if (state.lang === 'en') return `${t('approx')} $${usd} / ¥${cny}`;
    return `${t('approx')} ¥${cny} • $${usd}`;
  }

  function getDishPrice(dish, variantIdx = 0) {
    if (dish.variants && dish.variants[variantIdx]) {
      return Number(dish.variants[variantIdx].price) || Number(dish.price) || 0;
    }
    return Number(dish.price) || 0;
  }

  function getDishVariantLabel(dish, variantIdx = 0, langOverride) {
    if (!dish.variants || !dish.variants[variantIdx]) return '';
    const lbl = dish.variants[variantIdx].label;
    if (langOverride) return lbl[langOverride] || lbl.en || lbl.ar || '';
    return txt(lbl);
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (el) {
      el.hidden = false;
      document.body.style.overflow = 'hidden';
    }
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.hidden = true;
    const anyOpen = document.querySelector('.modal-backdrop:not([hidden])');
    if (!anyOpen) document.body.style.overflow = '';
  }

  /* -------------------- LANGUAGE & INIT -------------------- */
  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get('lang');
    if (['ar', 'en', 'zh'].includes(qLang)) return qLang;

    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (['ar', 'en', 'zh'].includes(saved)) return saved;

    const navLang = (navigator.language || '').toLowerCase();
    if (navLang.startsWith('zh')) return 'zh';
    return 'ar';
  }

  function setLanguage(lang) {
    if (!['ar', 'en', 'zh'].includes(lang)) return;
    state.lang = lang;
    localStorage.setItem(STORAGE_LANG_KEY, lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = window.ALAA_I18N[lang].dir;

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
      btn.setAttribute('aria-pressed', btn.dataset.lang === lang ? 'true' : 'false');
    });

    renderAll();
    if (window.AlaaChars && state._initialized) {
      window.AlaaChars.onLanguageChanged(lang);
    }
  }

  /* -------------------- RENDER STATIC I18N & BRAND -------------------- */
  function renderI18n() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      el.textContent = t(key);
    });

    const searchInput = document.getElementById('menuSearchInput');
    if (searchInput) searchInput.placeholder = t('searchPlaceholder');

    const guestInput = document.getElementById('guestNameInput');
    if (guestInput) guestInput.placeholder = t('yourNamePlaceholder');

    // Brand & Config info (including live real restaurant logo!)
    const logoSrc = state.config.logoUrl || 'assets/images/alaa-el-din-logo.jpg';
    ['headerLogoImg', 'heroLogoImg', 'footerLogoImg'].forEach(id => {
      const img = document.getElementById(id);
      if (img && img.src !== logoSrc) img.src = logoSrc;
    });
    document.getElementById('brandName').textContent = txt(state.config.restaurantName);
    document.getElementById('brandSub').textContent =
      state.lang === 'ar' ? 'شيراتون المطار • القاهرة' :
      state.lang === 'zh' ? '开罗喜来登机场区' : 'Sheraton El Matar • Cairo';

    document.getElementById('footerName').textContent = txt(state.config.restaurantName);
    document.getElementById('footerTagline').textContent = txt(state.config.tagline);
    document.getElementById('footerAddress').textContent = txt(state.config.address);
    document.getElementById('footerHours').textContent = txt(state.config.hours);

    const phonesEl = document.getElementById('footerPhones');
    phonesEl.innerHTML = (state.config.phones || []).map(p =>
      `<a class="phone-chip" href="tel:${escapeHtml(p)}">📞 ${escapeHtml(p)}</a>`
    ).join('');

    document.getElementById('googleReviewBtn').href = state.config.googleReviewUrl || '#';
    document.getElementById('footerMapsBtn').href = state.config.googleMapsUrl || '#';

    const cny100 = (100 * (state.config.rates?.cnyPerEgp || 0.145)).toFixed(1);
    const usd100 = (100 * (state.config.rates?.usdPerEgp || 0.02)).toFixed(1);
    document.getElementById('ratePreviewLabel').textContent = `100 EGP ≈ ¥${cny100} / $${usd100}`;

    // Hero spotlight (Alaa El Din Royal Platter or first featured item)
    const spot = state.menu.find(d => d.id === 'aladdin-royal-platter' && d.available) || state.menu.find(d => d.available) || state.menu[0];
    if (spot) {
      document.getElementById('spotlightImg').src = spot.image;
      document.getElementById('spotlightTitle').textContent = txt(spot.name);
      document.getElementById('spotlightSub').textContent = txt(spot.portion) || txt(spot.desc).slice(0, 60);
      document.getElementById('spotlightPrice').textContent = `${formatPriceShort(spot.price)} • ${formatFxApprox(spot.price)}`;
      document.getElementById('spotlightAddBtn').onclick = () => addToTray(spot.id, 0);
    }

    // Review sample chips
    const samples = window.ALAA_I18N[state.lang].reviewSamples || [];
    const samplesEl = document.getElementById('reviewSamples');
    samplesEl.innerHTML = samples.map((s, idx) =>
      `<button type="button" class="review-sample-btn" data-sample-idx="${idx}">“${escapeHtml(s)}”</button>`
    ).join('');
    samplesEl.querySelectorAll('.review-sample-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const text = samples[Number(btn.dataset.sampleIdx)];
        if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
        showToast(t('copied'));
      });
    });
  }

  /* -------------------- CATEGORY TABS & MENU GRID -------------------- */
  function renderCategories() {
    const wrap = document.getElementById('categoryTabs');
    wrap.innerHTML = window.ALAA_CATEGORIES.map(cat => {
      const count = cat.id === 'all'
        ? state.menu.length
        : state.menu.filter(d => d.category === cat.id).length;
      const active = state.activeCategory === cat.id ? 'active' : '';
      return `<button type="button" class="cat-tab ${active}" role="tab" aria-selected="${active ? 'true' : 'false'}" data-cat="${cat.id}">
        <span>${escapeHtml(txt(cat))}</span>
        <span class="cat-count">${count}</span>
      </button>`;
    }).join('');

    wrap.querySelectorAll('.cat-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeCategory = btn.dataset.cat;
        renderCategories();
        renderMenuGrid();
      });
    });
  }

  function getFilteredMenu() {
    const q = state.searchQuery.trim().toLowerCase();
    return state.menu.filter(d => {
      if (state.activeCategory !== 'all' && d.category !== state.activeCategory) return false;
      if (state.activeTag !== 'all' && !(d.tags || []).includes(state.activeTag)) return false;
      if (q) {
        const haystack = [
          d.name?.ar, d.name?.en, d.name?.zh,
          d.desc?.ar, d.desc?.en, d.desc?.zh
        ].join(' ').toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }

  function renderMenuGrid() {
    const grid = document.getElementById('menuGrid');
    const items = getFilteredMenu();

    if (!items.length) {
      grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:42px 16px; color:var(--ink-500); font-weight:700;">${escapeHtml(t('noResults'))}</div>`;
      return;
    }

    grid.innerHTML = items.map(dish => {
      const vIdx = state.selectedVariants[dish.id] || 0;
      const price = getDishPrice(dish, vIdx);
      const trayKey = `${dish.id}::${vIdx}`;
      const trayItem = state.tray.find(x => x.key === trayKey);
      const qty = trayItem ? trayItem.qty : 0;

      const badges = [];
      if (!dish.available) badges.push(`<span class="dish-badge soldout">${escapeHtml(t('soldOut'))}</span>`);
      else {
        if ((dish.tags || []).includes('bestseller')) badges.push(`<span class="dish-badge bestseller">★ ${escapeHtml(t('filterBestseller'))}</span>`);
        if ((dish.tags || []).includes('tour-fav')) badges.push(`<span class="dish-badge tour-fav">${escapeHtml(t('filterTour'))}</span>`);
        if ((dish.tags || []).includes('spicy')) badges.push(`<span class="dish-badge spicy">${escapeHtml(t('spiceHot'))}</span>`);
      }

      const arSubtitle = state.lang !== 'ar' && dish.name?.ar
        ? `<div class="dish-ar-sub">${escapeHtml(dish.name.ar)}</div>` : '';

      const variantsHtml = dish.variants && dish.variants.length
        ? `<div class="variant-row">${dish.variants.map((v, i) =>
            `<button type="button" class="variant-btn ${i === vIdx ? 'active' : ''}" data-variant-dish="${dish.id}" data-variant-idx="${i}">${escapeHtml(txt(v.label))}</button>`
          ).join('')}</div>`
        : '';

      const actionHtml = !dish.available
        ? `<span style="font-size:0.82rem; font-weight:800; color:var(--ink-500);">${escapeHtml(t('soldOut'))}</span>`
        : qty > 0
          ? `<div class="qty-stepper">
               <button type="button" class="qty-btn" data-dec="${escapeHtml(trayKey)}" aria-label="Decrease quantity">−</button>
               <span class="qty-val">${qty}</span>
               <button type="button" class="qty-btn" data-inc="${escapeHtml(trayKey)}" aria-label="Increase quantity">+</button>
             </div>`
          : `<button type="button" class="btn btn-ember btn-sm" data-add-dish="${dish.id}">+ ${escapeHtml(t('addToTray'))}</button>`;

      return `<article class="dish-card ${dish.available ? '' : 'sold-out'}">
        <div class="dish-media" data-open-dish="${dish.id}">
          <img src="${escapeHtml(dish.image)}" alt="${escapeHtml(txt(dish.name))}" loading="lazy" />
          <div class="dish-badges">${badges.join('')}</div>
        </div>
        <div class="dish-body">
          <div class="dish-title-row">
            <h3 class="dish-name" data-open-dish="${dish.id}">${escapeHtml(txt(dish.name))}</h3>
          </div>
          ${arSubtitle}
          ${dish.portion ? `<span class="dish-portion">${escapeHtml(txt(dish.portion))}</span>` : ''}
          <p class="dish-desc">${escapeHtml(txt(dish.desc))}</p>
          ${variantsHtml}
          <div class="dish-footer">
            <div class="price-block">
              <span class="price-egp">${escapeHtml(formatPriceShort(price))}</span>
              <span class="price-fx">${escapeHtml(formatFxApprox(price))}</span>
            </div>
            <div class="dish-actions">${actionHtml}</div>
          </div>
        </div>
      </article>`;
    }).join('');

    // Bind card interactions
    grid.querySelectorAll('[data-open-dish]').forEach(el => {
      el.addEventListener('click', () => openDishDetail(el.dataset.openDish));
    });
    grid.querySelectorAll('[data-variant-dish]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedVariants[btn.dataset.variantDish] = Number(btn.dataset.variantIdx);
        renderMenuGrid();
      });
    });
    grid.querySelectorAll('[data-add-dish]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.addDish;
        addToTray(id, state.selectedVariants[id] || 0);
      });
    });
    grid.querySelectorAll('[data-inc]').forEach(btn => {
      btn.addEventListener('click', () => updateTrayQty(btn.dataset.inc, 1));
    });
    grid.querySelectorAll('[data-dec]').forEach(btn => {
      btn.addEventListener('click', () => updateTrayQty(btn.dataset.dec, -1));
    });
  }

  /* -------------------- DISH DETAIL MODAL -------------------- */
  function openDishDetail(dishId) {
    const dish = state.menu.find(d => d.id === dishId);
    if (!dish) return;
    const vIdx = state.selectedVariants[dish.id] || 0;
    const price = getDishPrice(dish, vIdx);

    document.getElementById('dishModalTitle').textContent = txt(dish.name);
    const body = document.getElementById('dishModalBody');
    body.innerHTML = `
      <div style="border-radius:16px; overflow:hidden; aspect-ratio:16/10; margin-bottom:16px; background:var(--night-900);">
        <img src="${escapeHtml(dish.image)}" alt="${escapeHtml(txt(dish.name))}" style="width:100%; height:100%; object-fit:cover;" />
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
        <div>
          <div style="font-size:1.3rem; font-weight:900; color:var(--ember-600);">${escapeHtml(formatPriceShort(price))}</div>
          <div style="font-size:0.86rem; font-weight:700; color:var(--turquoise-500);">${escapeHtml(formatFxApprox(price))}</div>
        </div>
        ${dish.name?.ar ? `<div style="font-family:var(--font-display-ar); font-size:1.25rem; font-weight:700; color:var(--night-900); direction:rtl;">${escapeHtml(dish.name.ar)}</div>` : ''}
      </div>
      <p style="margin:0 0 14px; color:var(--ink-700);">${escapeHtml(txt(dish.desc))}</p>
      ${dish.story ? `<div style="padding:14px; border-radius:14px; background:var(--gold-100); border:1px solid rgba(212,155,42,0.4); margin-bottom:16px;">
        <strong style="display:block; color:#8A5D08; margin-bottom:4px;">✨ ${escapeHtml(t('chefStory'))}</strong>
        <span style="font-size:0.9rem; color:var(--ink-900);">${escapeHtml(txt(dish.story))}</span>
      </div>` : ''}
      ${dish.variants && dish.variants.length ? `
        <div class="form-group">
          <span class="form-label">${escapeHtml(t('chooseSize'))}</span>
          <div class="variant-row">
            ${dish.variants.map((v, i) => `<button type="button" class="variant-btn ${i === vIdx ? 'active' : ''}" data-modal-v="${i}">${escapeHtml(txt(v.label))} — ${v.price} ${escapeHtml(t('egp'))}</button>`).join('')}
          </div>
        </div>
      ` : ''}
      ${dish.available
        ? `<button type="button" class="btn btn-ember" id="modalAddDishBtn" style="width:100%;">+ ${escapeHtml(t('addToTray'))} (${escapeHtml(formatPriceShort(price))})</button>`
        : `<button type="button" class="btn btn-outline" disabled style="width:100%;">${escapeHtml(t('soldOut'))}</button>`
      }
    `;

    body.querySelectorAll('[data-modal-v]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedVariants[dish.id] = Number(btn.dataset.modalV);
        openDishDetail(dish.id);
        renderMenuGrid();
      });
    });

    const addBtn = document.getElementById('modalAddDishBtn');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        addToTray(dish.id, state.selectedVariants[dish.id] || 0);
        closeModal('dishModal');
      });
    }
    openModal('dishModal');
  }

  /* -------------------- RUB THE MAGIC LAMP ENGINE -------------------- */
  function setupMagicLamp() {
    const rubZone = document.getElementById('lampRubZone');
    const sparkleLayer = document.getElementById('sparkleLayer');
    const ringFill = document.getElementById('lampRingFill');
    const statusText = document.getElementById('lampStatusText');

    let isDown = false;
    let lastX = 0, lastY = 0;

    function spawnSparkle(clientX, clientY) {
      const rect = sparkleLayer.getBoundingClientRect();
      const x = clientX ? clientX - rect.left : rect.width / 2 + (Math.random() - 0.5) * 110;
      const y = clientY ? clientY - rect.top : rect.height / 2 + (Math.random() - 0.5) * 110;
      const dot = document.createElement('span');
      dot.className = 'sparkle-dot';
      dot.style.left = `${x}px`;
      dot.style.top = `${y}px`;
      dot.style.setProperty('--dx', `${(Math.random() - 0.5) * 110}px`);
      dot.style.setProperty('--dy', `${-30 - Math.random() * 80}px`);
      sparkleLayer.appendChild(dot);
      setTimeout(() => dot.remove(), 800);
    }

    function updateCharge(amount, x, y) {
      state.lamp.charge = Math.min(100, state.lamp.charge + amount);
      const offset = 603 - (603 * state.lamp.charge) / 100;
      ringFill.style.strokeDashoffset = String(offset);
      spawnSparkle(x, y);

      if (state.lamp.charge < 100) {
        statusText.textContent = `✨ ${Math.round(state.lamp.charge)}%`;
      } else if (!state.lamp.awakened) {
        awakenGenie();
      }
    }

    rubZone.addEventListener('pointerdown', (e) => {
      isDown = true;
      lastX = e.clientX; lastY = e.clientY;
      rubZone.classList.add('rubbing');
      state.lamp.taps += 1;
      updateCharge(34, e.clientX, e.clientY);
    });

    rubZone.addEventListener('pointermove', (e) => {
      if (!isDown) return;
      const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);
      if (dist > 14) {
        lastX = e.clientX; lastY = e.clientY;
        updateCharge(11, e.clientX, e.clientY);
      }
    });

    const endRub = () => { isDown = false; rubZone.classList.remove('rubbing'); };
    rubZone.addEventListener('pointerup', endRub);
    rubZone.addEventListener('pointercancel', endRub);
    rubZone.addEventListener('pointerleave', endRub);
    rubZone.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        awakenGenie();
      }
    });

    document.getElementById('summonGenieBtn').addEventListener('click', awakenGenie);
    document.getElementById('anotherWishBtn').addEventListener('click', () => {
      const moods = ['first', 'group', 'meat', 'chicken', 'surprise'];
      const next = moods[(moods.indexOf(state.lamp.mood) + 1) % moods.length];
      state.lamp.mood = next;
      syncMoodButtons();
      awakenGenie();
    });

    document.querySelectorAll('#moodPills .mood-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        state.lamp.mood = btn.dataset.mood;
        syncMoodButtons();
        if (state.lamp.awakened) renderGenieResult();
      });
    });

    document.getElementById('addGenieComboBtn').addEventListener('click', () => {
      state.lamp.comboIds.forEach(id => addToTray(id, 0, true));
      updateTrayUI();
      showToast(`✨ ${t('added')}!`);
    });
  }

  function syncMoodButtons() {
    document.querySelectorAll('#moodPills .mood-pill').forEach(b => {
      b.classList.toggle('active', b.dataset.mood === state.lamp.mood);
    });
  }

  function awakenGenie() {
    state.lamp.charge = 100;
    state.lamp.awakened = true;
    const rubZone = document.getElementById('lampRubZone');
    const ringFill = document.getElementById('lampRingFill');
    const sparkleLayer = document.getElementById('sparkleLayer');
    ringFill.style.strokeDashoffset = '0';
    rubZone.classList.add('awakened');

    for (let i = 0; i < 16; i++) {
      setTimeout(() => {
        const dot = document.createElement('span');
        dot.className = 'sparkle-dot';
        dot.style.left = `${50 + (Math.random() - 0.5) * 40}%`;
        dot.style.top = `${50 + (Math.random() - 0.5) * 40}%`;
        dot.style.setProperty('--dx', `${(Math.random() - 0.5) * 160}px`);
        dot.style.setProperty('--dy', `${(Math.random() - 0.5) * 160}px`);
        sparkleLayer.appendChild(dot);
        setTimeout(() => dot.remove(), 800);
      }, i * 30);
    }
    renderGenieResult();
    if (window.AlaaChars) window.AlaaChars.summonLampGeniePopup();
  }

  function pickComboForMood(mood) {
    const avail = (id) => state.menu.find(d => d.id === id && d.available);
    const presets = {
      first:   ['aladdin-royal-platter', 'charcoal-hawawshi', 'iced-karkadeh'],
      group:   ['tour-group-feast', 'lamb-fattah', 'fresh-mango'],
      meat:    ['lamb-kebab', 'lamb-tarb', 'mezze-trio'],
      chicken: ['half-chicken-meal', 'shish-tawook', 'orzo-beef-soup']
    };
    let chosen = [];
    if (mood === 'surprise') {
      const pool = state.menu.filter(d => d.available);
      const mains = pool.filter(d => ['feasts', 'grills', 'tagines'].includes(d.category));
      const sides = pool.filter(d => ['hawawshi', 'mezze'].includes(d.category));
      const drinks = pool.filter(d => d.category === 'drinks');
      if (mains.length) chosen.push(mains[Math.floor(Math.random() * mains.length)]);
      if (sides.length) chosen.push(sides[Math.floor(Math.random() * sides.length)]);
      if (drinks.length) chosen.push(drinks[Math.floor(Math.random() * drinks.length)]);
    } else {
      chosen = (presets[mood] || presets.first).map(avail).filter(Boolean);
    }
    if (!chosen.length) chosen = state.menu.filter(d => d.available).slice(0, 3);
    return chosen;
  }

  function renderGenieResult() {
    if (!state.lamp.awakened) return;
    const combo = pickComboForMood(state.lamp.mood);
    state.lamp.comboIds = combo.map(d => d.id);

    const box = document.getElementById('genieResultBox');
    box.hidden = false;
    document.getElementById('lampStatusText').textContent =
      state.lang === 'ar' ? '✨ استيقظ الجني! تفضل اختياراته السحرية' :
      state.lang === 'zh' ? '✨ 神灯精灵已现身！为您定制专属组合' :
      '✨ The Genie Has Awakened!';

    document.getElementById('genieSpeech').textContent = t('genieSays');

    const totalEgp = combo.reduce((s, d) => s + getDishPrice(d, 0), 0);
    document.getElementById('genieComboList').innerHTML = combo.map(d => `
      <div class="genie-combo-item">
        <img src="${escapeHtml(d.image)}" alt="${escapeHtml(txt(d.name))}" />
        <div class="genie-combo-info">
          <div class="genie-combo-name">${escapeHtml(txt(d.name))}</div>
          <div class="genie-combo-reason">${escapeHtml(txt(d.story) || txt(d.desc))}</div>
        </div>
        <div class="genie-combo-price">
          ${escapeHtml(formatPriceShort(getDishPrice(d, 0)))}<br/>
          <small style="color:#5EEAD4; font-weight:600;">${escapeHtml(formatFxApprox(getDishPrice(d, 0)))}</small>
        </div>
      </div>
    `).join('') + `
      <div style="display:flex; justify-content:space-between; font-weight:800; padding:6px 4px; color:var(--gold-300);">
        <span>${escapeHtml(t('totalLabel'))}</span>
        <span>${escapeHtml(formatPriceShort(totalEgp))} (${escapeHtml(formatFxApprox(totalEgp))})</span>
      </div>
    `;

    const ticketBox = document.getElementById('goldenTicketBox');
    if (state.config.geniePromo && state.config.geniePromo.enabled) {
      ticketBox.hidden = false;
      document.getElementById('goldenTicketText').textContent = txt(state.config.geniePromo);
      document.getElementById('goldenTicketCode').textContent = state.config.geniePromo.code || 'GENIE-TEA';
    } else {
      ticketBox.hidden = true;
    }
  }

  /* -------------------- CAIRO PHRASEBOOK WITH SPEECH -------------------- */
  function renderPhrases() {
    const grid = document.getElementById('phraseGrid');
    grid.innerHTML = window.ALAA_PHRASES.map((p, idx) => `
      <button type="button" class="phrase-card" data-phrase-idx="${idx}">
        <div class="phrase-top">
          <span class="phrase-ar">${escapeHtml(p.ar)}</span>
          <span class="speak-icon" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
          </span>
        </div>
        <div class="phrase-en">${escapeHtml(p.en)}</div>
        <div class="phrase-zh">中文谐音：${escapeHtml(p.zhPhonetic)}</div>
        <div class="phrase-meaning">${escapeHtml(txt(p.meaning))}</div>
      </button>
    `).join('');

    grid.querySelectorAll('.phrase-card').forEach(card => {
      card.addEventListener('click', () => {
        const p = window.ALAA_PHRASES[Number(card.dataset.phraseIdx)];
        card.classList.add('speaking');
        setTimeout(() => card.classList.remove('speaking'), 1100);
        if ('speechSynthesis' in window) {
          try {
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(p.speakText);
            u.lang = 'ar-EG';
            u.rate = 0.88;
            window.speechSynthesis.speak(u);
          } catch (e) { /* ignore if blocked */ }
        }
        showToast(`🔊 ${p.ar} — ${p.en}`);
        if (window.AlaaChars) window.AlaaChars.onPhraseSpoken();
      });
    });
  }

  /* -------------------- CAIRO SOUVENIR POSTCARD STUDIO (CANVAS) -------------------- */
  function drawPostcard() {
    const canvas = document.getElementById('postcardCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;

    const guestName = (document.getElementById('guestNameInput').value || '').trim() ||
      (state.lang === 'zh' ? '尊贵的开罗旅人' : state.lang === 'ar' ? 'ضيف علاء الدين' : 'Cairo Traveler');
    const stampKey = 'stamp' + (document.getElementById('stampSelect').value || '1');
    const quote = t(stampKey);
    const theme = document.getElementById('themeSelect').value || 'midnight';

    // Background Gradient
    const grad = ctx.createLinearGradient(0, 0, W, H);
    if (theme === 'ember') {
      grad.addColorStop(0, '#3C1208');
      grad.addColorStop(0.55, '#7A2510');
      grad.addColorStop(1, '#1A0B08');
    } else {
      grad.addColorStop(0, '#090F29');
      grad.addColorStop(0.55, '#172556');
      grad.addColorStop(1, '#060A18');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Subtle Starlight Dots
    ctx.fillStyle = 'rgba(247, 215, 131, 0.55)';
    const stars = [[80,90,3],[150,60,2],[610,110,3.5],[650,210,2],[90,260,2.5],[580,780,3],[130,810,2.5],[360,72,3]];
    stars.forEach(([x, y, r]) => {
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    });

    // Ornate Gold Double Frame
    ctx.strokeStyle = '#E8B84B';
    ctx.lineWidth = 4;
    ctx.strokeRect(28, 28, W - 56, H - 56);
    ctx.strokeStyle = 'rgba(247, 215, 131, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(42, 42, W - 84, H - 84);

    // Top Arabian Arch Crest with Real Restaurant Logo!
    ctx.save();
    ctx.beginPath();
    ctx.arc(W / 2, 165, 72, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.clip();
    const logoEl = document.getElementById('heroLogoImg');
    if (logoEl && logoEl.complete && logoEl.naturalWidth > 0) {
      ctx.drawImage(logoEl, W / 2 - 72, 165 - 72, 144, 144);
    }
    ctx.restore();
    ctx.strokeStyle = '#F7D783';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(W / 2, 165, 72, 0, Math.PI * 2);
    ctx.stroke();

    // Header Title
    ctx.fillStyle = '#F7D783';
    ctx.font = '700 32px "Amiri", "Cairo", sans-serif';
    ctx.fillText('كبابجي ومشويات علاء الدين', W / 2, 286);

    ctx.fillStyle = '#5EEAD4';
    ctx.font = '700 22px "Plus Jakarta Sans", "Noto Sans SC", sans-serif';
    ctx.fillText('ALAA EL DIN GRILL • 阿拉丁开罗炭烤', W / 2, 326);

    // Divider Line
    ctx.strokeStyle = 'rgba(232, 184, 75, 0.5)';
    ctx.beginPath(); ctx.moveTo(150, 360); ctx.lineTo(W - 150, 360); ctx.stroke();

    // Guest Name Spotlight
    ctx.fillStyle = 'rgba(255, 253, 247, 0.72)';
    ctx.font = '600 20px "Plus Jakarta Sans", "Noto Sans SC", "Cairo", sans-serif';
    ctx.fillText('CAIRO MEMORY SOUVENIR • 开罗美食纪念', W / 2, 420);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 48px "Playfair Display", "Cairo", "Noto Serif SC", serif';
    ctx.fillText(guestName, W / 2, 492);

    // Quote Box
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    roundRect(ctx, 76, 540, W - 152, 148, 22);
    ctx.fill();
    ctx.strokeStyle = 'rgba(247, 215, 131, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#FDF3D7';
    ctx.font = '700 26px "Cairo", "Plus Jakarta Sans", "Noto Sans SC", sans-serif';
    wrapCanvasText(ctx, `“${quote}”`, W / 2, 598, W - 200, 38);

    // Verified Stamp & Date Footer
    const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    ctx.fillStyle = '#E8B84B';
    ctx.font = '800 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`★ SHERATON EL MATAR, CAIRO • ${today} ★`, W / 2, 764);

    ctx.fillStyle = 'rgba(255, 253, 247, 0.75)';
    ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('57 Saqr Quraish, El Nasr St • 100% Halal Egyptian Charcoal Grill', W / 2, 804);
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const chars = Array.from(text);
    let line = '';
    const lines = [];
    for (let i = 0; i < chars.length; i++) {
      const test = line + chars[i];
      if (ctx.measureText(test).width > maxWidth && line.length > 0) {
        lines.push(line);
        line = chars[i];
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    const startY = lines.length === 1 ? y + 18 : y;
    lines.slice(0, 3).forEach((l, idx) => ctx.fillText(l, x, startY + idx * lineHeight));
  }

  function setupPostcardStudio() {
    ['guestNameInput', 'stampSelect', 'themeSelect'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', drawPostcard);
      if (el) el.addEventListener('change', drawPostcard);
    });
    document.getElementById('downloadPostcardBtn').addEventListener('click', () => {
      drawPostcard();
      const canvas = document.getElementById('postcardCanvas');
      const link = document.createElement('a');
      link.download = 'alaa-el-din-cairo-souvenir.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
      showToast('✨ PNG Souvenir Ready!');
      if (window.AlaaChars) window.AlaaChars.onPostcardDownloaded();
    });
  }

  /* -------------------- MAGIC CARPET TRAY & WAITER CARD -------------------- */
  function addToTray(dishId, variantIdx = 0, silent = false) {
    const dish = state.menu.find(d => d.id === dishId && d.available);
    if (!dish) return;
    const key = `${dishId}::${variantIdx}`;
    const existing = state.tray.find(x => x.key === key);
    if (existing) existing.qty += 1;
    else state.tray.push({ key, dishId, variantIdx, qty: 1 });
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
      const dish = state.menu.find(d => d.id === item.dishId);
      if (!dish) return;
      count += item.qty;
      totalEgp += getDishPrice(dish, item.variantIdx) * item.qty;
    });
    return { count, totalEgp };
  }

  function updateTrayUI() {
    const { count, totalEgp } = getTrayTotals();
    document.getElementById('topCartCount').textContent = String(count);
    const bar = document.getElementById('floatingTray');
    if (count > 0) {
      bar.hidden = false;
      document.getElementById('floatingTrayCount').textContent = `${count} ${t('itemsCount')}`;
      document.getElementById('floatingTrayTotal').textContent = `${formatPriceShort(totalEgp)} • ${formatFxApprox(totalEgp)}`;
    } else {
      bar.hidden = true;
    }
  }

  function renderTrayModal() {
    const body = document.getElementById('trayModalBody');
    const { count, totalEgp } = getTrayTotals();

    if (!count) {
      body.innerHTML = `<p style="text-align:center; padding:26px 10px; color:var(--ink-500); font-weight:700;">${escapeHtml(t('trayEmpty'))}</p>`;
      return;
    }

    const itemsHtml = state.tray.map(item => {
      const dish = state.menu.find(d => d.id === item.dishId);
      if (!dish) return '';
      const price = getDishPrice(dish, item.variantIdx);
      const vLabel = getDishVariantLabel(dish, item.variantIdx);
      return `<div class="tray-item">
        <img src="${escapeHtml(dish.image)}" alt="${escapeHtml(txt(dish.name))}" />
        <div class="tray-item-info">
          <div class="tray-item-name">${escapeHtml(txt(dish.name))}</div>
          <div class="tray-item-sub">${vLabel ? escapeHtml(vLabel) + ' • ' : ''}${escapeHtml(formatPriceShort(price))}</div>
        </div>
        <div class="qty-stepper">
          <button type="button" class="qty-btn" data-tdec="${escapeHtml(item.key)}">−</button>
          <span class="qty-val">${item.qty}</span>
          <button type="button" class="qty-btn" data-tinc="${escapeHtml(item.key)}">+</button>
        </div>
      </div>`;
    }).join('');

    body.innerHTML = `
      <div>${itemsHtml}</div>
      <div style="display:flex; justify-content:space-between; align-items:center; padding:12px 14px; border-radius:14px; background:var(--gold-100); margin:14px 0 18px;">
        <strong>${escapeHtml(t('totalLabel'))}</strong>
        <div style="text-align:end;">
          <div style="font-size:1.2rem; font-weight:900; color:var(--ember-600);">${escapeHtml(formatPriceShort(totalEgp))}</div>
          <div style="font-size:0.8rem; font-weight:700; color:var(--turquoise-500);">${escapeHtml(formatFxApprox(totalEgp))}</div>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label" for="trayTableInput">${escapeHtml(t('tableNumberLabel'))}</label>
        <input type="text" class="form-control" id="trayTableInput" value="${escapeHtml(state.trayMeta.table)}" placeholder="e.g. 12" />
      </div>

      <div class="form-group">
        <span class="form-label">${escapeHtml(t('spiceLabel'))}</span>
        <div class="spice-selector">
          <button type="button" class="spice-btn ${state.trayMeta.spice === 'none' ? 'active' : ''}" data-spice="none">${escapeHtml(t('spiceNone'))}</button>
          <button type="button" class="spice-btn ${state.trayMeta.spice === 'mild' ? 'active' : ''}" data-spice="mild">${escapeHtml(t('spiceMild'))}</button>
          <button type="button" class="spice-btn ${state.trayMeta.spice === 'hot' ? 'active' : ''}" data-spice="hot">${escapeHtml(t('spiceHot'))}</button>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label" for="trayNotesInput">${escapeHtml(t('notesLabel'))}</label>
        <input type="text" class="form-control" id="trayNotesInput" value="${escapeHtml(state.trayMeta.notes)}" />
      </div>

      <div style="display:grid; gap:10px; margin-top:16px;">
        <button type="button" class="btn btn-gold" id="showWaiterNowBtn" style="width:100%;">
          🍽️ ${escapeHtml(t('showWaiterBtn'))}
        </button>
        <button type="button" class="btn btn-dark" id="sendWhatsappBtn" style="width:100%;">
          💬 ${escapeHtml(t('whatsappBtn'))}
        </button>
        <button type="button" class="btn btn-outline btn-sm" id="clearTrayBtn" style="width:100%;">
          ${escapeHtml(t('clearTray'))}
        </button>
      </div>
    `;

    body.querySelectorAll('[data-tinc]').forEach(b => b.addEventListener('click', () => updateTrayQty(b.dataset.tinc, 1)));
    body.querySelectorAll('[data-tdec]').forEach(b => b.addEventListener('click', () => updateTrayQty(b.dataset.tdec, -1)));
    body.querySelectorAll('[data-spice]').forEach(b => b.addEventListener('click', () => {
      state.trayMeta.spice = b.dataset.spice;
      renderTrayModal();
    }));
    document.getElementById('trayTableInput').addEventListener('input', e => { state.trayMeta.table = e.target.value; });
    document.getElementById('trayNotesInput').addEventListener('input', e => { state.trayMeta.notes = e.target.value; });

    document.getElementById('showWaiterNowBtn').addEventListener('click', openWaiterCard);
    document.getElementById('sendWhatsappBtn').addEventListener('click', sendWhatsAppOrder);
    document.getElementById('clearTrayBtn').addEventListener('click', () => {
      state.tray = [];
      updateTrayUI();
      renderMenuGrid();
      closeModal('trayModal');
    });
  }

  function openWaiterCard() {
    closeModal('trayModal');
    const { totalEgp } = getTrayTotals();
    const tablePill = document.getElementById('waiterTableDisplay');
    if (state.trayMeta.table.trim()) {
      tablePill.hidden = false;
      tablePill.textContent = `طاولة رقم ${state.trayMeta.table.trim()} • ${t('tableBadge')} ${state.trayMeta.table.trim()}`;
    } else {
      tablePill.hidden = true;
    }

    const spiceAr = { none: 'بدون شطة نهائياً', mild: 'شطة متوسطة', hot: 'حار / شطة زيادة' }[state.trayMeta.spice] || 'بدون شطة';

    const rowsHtml = state.tray.map(item => {
      const dish = state.menu.find(d => d.id === item.dishId);
      if (!dish) return '';
      const vAr = getDishVariantLabel(dish, item.variantIdx, 'ar');
      const vGuest = getDishVariantLabel(dish, item.variantIdx);
      return `<div class="waiter-row">
        <div class="waiter-qty-box">${item.qty}×</div>
        <div style="flex:1; text-align:end;">
          <div class="waiter-ar-name">${escapeHtml(dish.name.ar)}${vAr ? ' — ' + escapeHtml(vAr) : ''}</div>
          ${state.lang !== 'ar' ? `<div class="waiter-guest-name" style="direction:ltr;">${escapeHtml(txt(dish.name))}${vGuest ? ' (' + escapeHtml(vGuest) + ')' : ''}</div>` : ''}
        </div>
      </div>`;
    }).join('');

    const promoHtml = (state.lamp.awakened && state.config.geniePromo?.enabled)
      ? `<div style="padding:12px; border-radius:14px; background:var(--gold-100); border:2px dashed var(--gold-500); text-align:center; font-family:var(--font-sans-ar); font-weight:800; margin-bottom:14px;">
           ✨ تذكرة المصباح الذهبية (${escapeHtml(state.config.geniePromo.code)}) — ضيافة شاي بالنعناع
         </div>` : '';

    document.getElementById('waiterModalBody').innerHTML = `
      <div class="waiter-alerts">
        <span class="waiter-alert-pill">🌶️ ${escapeHtml(spiceAr)}</span>
        ${state.trayMeta.notes.trim() ? `<span class="waiter-alert-pill">📝 ${escapeHtml(state.trayMeta.notes.trim())}</span>` : ''}
      </div>
      ${promoHtml}
      <div class="waiter-items-list">${rowsHtml}</div>
      <div style="display:flex; justify-content:space-between; align-items:center; padding:14px; border-radius:14px; background:var(--night-900); color:var(--gold-300); font-weight:900; font-size:1.15rem; margin-bottom:14px;">
        <span>الإجمالي • Total</span>
        <span>${escapeHtml(formatPriceShort(totalEgp))}</span>
      </div>
      <button type="button" class="btn btn-outline" data-close-waiter style="width:100%;">${escapeHtml(t('close'))}</button>
    `;
    document.querySelector('[data-close-waiter]').addEventListener('click', () => closeModal('waiterModal'));
    openModal('waiterModal');
  }

  function sendWhatsAppOrder() {
    const { totalEgp } = getTrayTotals();
    const spiceAr = { none: 'بدون شطة', mild: 'شطة متوسطة', hot: 'حار' }[state.trayMeta.spice];
    const lines = [
      '✨ *طلب جديد — كبابجي ومشويات علاء الدين (شيراتون)*',
      state.trayMeta.table ? `🪑 طاولة رقم: ${state.trayMeta.table}` : '📦 طلب من المنيو الإلكتروني',
      '——————————'
    ];
    state.tray.forEach(item => {
      const dish = state.menu.find(d => d.id === item.dishId);
      if (!dish) return;
      const vAr = getDishVariantLabel(dish, item.variantIdx, 'ar');
      const price = getDishPrice(dish, item.variantIdx) * item.qty;
      lines.push(`• ${item.qty}× ${dish.name.ar}${vAr ? ' (' + vAr + ')' : ''} — ${price} ج.م`);
    });
    lines.push('——————————');
    lines.push(`🌶️ الشطة: ${spiceAr}`);
    if (state.trayMeta.notes.trim()) lines.push(`📝 ملاحظات: ${state.trayMeta.notes.trim()}`);
    if (state.lamp.awakened && state.config.geniePromo?.enabled) {
      lines.push(`🎁 كود المصباح الذهبي: ${state.config.geniePromo.code}`);
    }
    lines.push(`💰 الإجمالي التقديري: ${totalEgp} ج.م`);

    const phone = (state.config.whatsapp || '201002509250').replace(/\D/g, '');
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  /* -------------------- MASTER RENDER & EVENT WIRING -------------------- */
  function renderAll() {
    renderI18n();
    renderCategories();
    renderMenuGrid();
    renderPhrases();
    drawPostcard();
    updateTrayUI();
    if (state.lamp.awakened) renderGenieResult();
  }

  function init() {
    // Language Switcher
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
    });

    // Search & Tag Filters
    document.getElementById('menuSearchInput').addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderMenuGrid();
    });

    document.querySelectorAll('#tagFilters .filter-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeTag = btn.dataset.tag;
        document.querySelectorAll('#tagFilters .filter-chip').forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        renderMenuGrid();
      });
    });

    // Tray & Modals
    document.getElementById('topCartBtn').addEventListener('click', () => { renderTrayModal(); openModal('trayModal'); });
    document.getElementById('openTrayBtn').addEventListener('click', () => { renderTrayModal(); openModal('trayModal'); });

    document.querySelectorAll('[data-close]').forEach(btn => {
      btn.addEventListener('click', () => closeModal(btn.dataset.close));
    });
    document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop:not([hidden])').forEach(m => closeModal(m.id));
      }
    });

    const logoImg = document.getElementById('heroLogoImg');
    if (logoImg) logoImg.addEventListener('load', drawPostcard);
    setupMagicLamp();
    setupPostcardStudio();
    setLanguage(detectInitialLang());
    state._initialized = true;
  }

  document.addEventListener('DOMContentLoaded', init);
})();
