/* ==========================================================================
   Alaa El Din Kebabji & Grills — Owner Admin Panel & Table QR Generator
   Features: PIN Auth, Menu CRUD + Inline Price + Photo Upload, Sold Out Toggle,
             Currency & Genie Promo Settings, Printable Trilingual QR Table Tent,
             JSON Export/Import & Owner Pitch Kit
   ========================================================================== */

(function () {
  let activeAdminTab = 'dishes';
  let adminSearch = '';
  let qrLangMode = 'default';

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function initAdmin() {
    const openBtn = document.getElementById('openAdminBtn');
    const pinForm = document.getElementById('pinForm');
    const pinInput = document.getElementById('adminPinInput');
    const pinError = document.getElementById('pinError');

    openBtn.addEventListener('click', () => {
      pinInput.value = '';
      pinError.hidden = true;
      window.AlaaApp.openModal('pinModal');
      setTimeout(() => pinInput.focus(), 60);
    });

    pinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const expected = window.AlaaApp.state.config.adminPin || '1234';
      if (pinInput.value.trim() === expected) {
        window.AlaaApp.closeModal('pinModal');
        openAdminDashboard();
      } else {
        pinError.textContent = 'رمز الدخول غير صحيح • Incorrect PIN (Default: 1234)';
        pinError.hidden = false;
      }
    });

    document.querySelectorAll('#adminTabs .admin-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        activeAdminTab = tab.dataset.tab;
        document.querySelectorAll('#adminTabs .admin-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderAdminTab();
      });
    });

    // Support direct ?admin=1 URL shortcut
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === '1') {
      setTimeout(() => openBtn.click(), 300);
    }
  }

  function openAdminDashboard() {
    window.AlaaApp.openModal('adminModal');
    renderAdminTab();
  }

  function renderAdminTab() {
    const body = document.getElementById('adminBody');
    if (activeAdminTab === 'dishes') renderDishesTab(body);
    else if (activeAdminTab === 'settings') renderSettingsTab(body);
    else if (activeAdminTab === 'qr') renderQrTab(body);
    else renderPitchTab(body);
  }

  /* -------------------- TAB 1: MENU & PRICES CRUD -------------------- */
  function renderDishesTab(body) {
    const menu = window.AlaaApp.state.menu;
    const availCount = menu.filter(d => d.available).length;
    const filtered = menu.filter(d => {
      if (!adminSearch.trim()) return true;
      const q = adminSearch.toLowerCase();
      return (d.name.ar + ' ' + d.name.en + ' ' + d.name.zh).toLowerCase().includes(q);
    });

    body.innerHTML = `
      <div class="admin-stats">
        <div class="stat-box"><div class="stat-num">${menu.length}</div><div class="stat-lbl">إجمالي الأصناف • Total Dishes</div></div>
        <div class="stat-box"><div class="stat-num" style="color:var(--emerald-600);">${availCount}</div><div class="stat-lbl">متاح الآن • Available</div></div>
        <div class="stat-box"><div class="stat-num" style="color:var(--ember-600);">${menu.length - availCount}</div><div class="stat-lbl">غير متوفر • Sold Out</div></div>
        <div class="stat-box"><div class="stat-num" style="color:var(--turquoise-500);">3</div><div class="stat-lbl">لغات • AR / EN / 中文</div></div>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center; justify-content:space-between; margin-bottom:16px;">
        <input type="search" class="form-control" id="adminDishSearch" value="${esc(adminSearch)}" placeholder="ابحث عن صنف لتعديل سعره... Search dish" style="max-width:340px;" />
        <button type="button" class="btn btn-gold btn-sm" id="adminAddDishBtn">+ إضافة صنف جديد • Add Dish</button>
      </div>

      <div id="adminDishesList">
        ${filtered.map(d => `
          <div class="admin-dish-row">
            <img src="${esc(d.image)}" alt="${esc(d.name.ar)}" />
            <div class="admin-dish-meta">
              <strong style="display:block; color:var(--night-900);">${esc(d.name.ar)}</strong>
              <span style="font-size:0.8rem; color:var(--ink-500);">${esc(d.name.en)} • ${esc(d.name.zh)}</span>
            </div>
            <div class="admin-dish-controls">
              <label style="font-size:0.78rem; font-weight:700; color:var(--ink-500);">EGP</label>
              <input type="number" min="0" step="5" class="inline-price-input" value="${Number(d.price)}" data-quick-price="${d.id}" aria-label="Price for ${esc(d.name.en)}" />
              <button type="button" class="btn btn-sm ${d.available ? 'btn-outline' : 'btn-ember'}" data-toggle-avail="${d.id}">
                ${d.available ? '✓ متاح' : '✕ نفد'}
              </button>
              <button type="button" class="btn btn-dark btn-sm" data-edit-dish="${d.id}">تعديل</button>
              <button type="button" class="btn btn-outline btn-sm" data-del-dish="${d.id}" style="color:var(--ember-600);">حذف</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    document.getElementById('adminDishSearch').addEventListener('input', (e) => {
      adminSearch = e.target.value;
      renderDishesTab(body);
    });
    document.getElementById('adminAddDishBtn').addEventListener('click', () => openDishEditor(null));

    body.querySelectorAll('[data-quick-price]').forEach(inp => {
      inp.addEventListener('change', () => {
        const dish = menu.find(x => x.id === inp.dataset.quickPrice);
        if (!dish) return;
        const val = Math.max(0, Number(inp.value) || 0);
        dish.price = val;
        if (dish.variants && dish.variants[0]) dish.variants[0].price = val;
        window.AlaaApp.saveMenu();
        window.AlaaApp.renderAll();
        window.AlaaApp.showToast(`✓ تم تحديث سعر ${dish.name.ar} إلى ${val} ج.م`);
      });
    });

    body.querySelectorAll('[data-toggle-avail]').forEach(btn => {
      btn.addEventListener('click', () => {
        const dish = menu.find(x => x.id === btn.dataset.toggleAvail);
        if (!dish) return;
        dish.available = !dish.available;
        window.AlaaApp.saveMenu();
        window.AlaaApp.renderAll();
        renderDishesTab(body);
        window.AlaaApp.showToast(dish.available ? `✓ ${dish.name.ar} متاح الآن` : `✕ ${dish.name.ar} غير متوفر`);
      });
    });

    body.querySelectorAll('[data-edit-dish]').forEach(btn => {
      btn.addEventListener('click', () => openDishEditor(btn.dataset.editDish));
    });

    body.querySelectorAll('[data-del-dish]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = menu.findIndex(x => x.id === btn.dataset.delDish);
        if (idx === -1) return;
        const removed = menu.splice(idx, 1)[0];
        window.AlaaApp.saveMenu();
        window.AlaaApp.renderAll();
        renderDishesTab(body);
        window.AlaaApp.showToast(`تم حذف ${removed.name.ar}`);
      });
    });
  }

  /* -------------------- ADD / EDIT DISH MODAL -------------------- */
  function openDishEditor(dishId) {
    const existing = dishId ? window.AlaaApp.state.menu.find(d => d.id === dishId) : null;
    const d = existing || {
      id: 'dish-' + Date.now(),
      category: 'kebab',
      price: 150,
      available: true,
      featured: false,
      image: 'assets/images/dish-kebab-kofta.jpg',
      tags: ['halal'],
      portion: { ar: 'وجبة فردية', en: 'Regular Portion', zh: '标准份' },
      name: { ar: '', en: '', zh: '' },
      desc: { ar: '', en: '', zh: '' },
      story: { ar: '', en: '', zh: '' }
    };

    document.getElementById('dishEditorTitle').textContent = existing ? `تعديل: ${d.name.ar}` : 'إضافة صنف جديد • Add New Dish';
    const catOptions = window.ALAA_CATEGORIES.filter(c => c.id !== 'all').map(c =>
      `<option value="${c.id}" ${d.category === c.id ? 'selected' : ''}>${esc(c.ar)} / ${esc(c.en)}</option>`
    ).join('');

    const editorBody = document.getElementById('dishEditorBody');
    editorBody.innerHTML = `
      <form id="dishEditorForm">
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:12px;">
          <div class="form-group">
            <label class="form-label">الاسم بالعربية (Arabic Name)*</label>
            <input type="text" class="form-control" name="name_ar" value="${esc(d.name.ar)}" required />
          </div>
          <div class="form-group">
            <label class="form-label">English Name*</label>
            <input type="text" class="form-control" name="name_en" value="${esc(d.name.en)}" required />
          </div>
          <div class="form-group">
            <label class="form-label">中文名称 (Chinese Name)*</label>
            <input type="text" class="form-control" name="name_zh" value="${esc(d.name.zh)}" required />
          </div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:12px;">
          <div class="form-group">
            <label class="form-label">القسم (Category)</label>
            <select class="form-control" name="category">${catOptions}</select>
          </div>
          <div class="form-group">
            <label class="form-label">السعر بالجنيه (Price EGP)*</label>
            <input type="number" min="0" step="1" class="form-control" name="price" value="${Number(d.price)}" required />
          </div>
          <div class="form-group">
            <label class="form-label">الحجم / الوصف القصير</label>
            <input type="text" class="form-control" name="portion_ar" value="${esc(d.portion?.ar || '')}" placeholder="مثال: ربع كيلو / وجبة" />
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">الوصف بالعربية</label>
          <textarea class="form-control" rows="2" name="desc_ar">${esc(d.desc.ar)}</textarea>
        </div>
        <div class="form-group">
          <label class="form-label">English Description</label>
          <textarea class="form-control" rows="2" name="desc_en">${esc(d.desc.en)}</textarea>
        </div>
        <div class="form-group">
          <label class="form-label">中文描述 (Chinese Description)</label>
          <textarea class="form-control" rows="2" name="desc_zh">${esc(d.desc.zh)}</textarea>
        </div>

        <div class="form-group">
          <label class="form-label">صورة الطبق (رابط أو رفع من جهازك) • Image URL or Upload</label>
          <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
            <input type="text" class="form-control" name="image" id="editorImageUrl" value="${esc(d.image)}" style="flex:1;" />
            <label class="btn btn-outline btn-sm" style="margin:0;">
              📷 رفع صورة
              <input type="file" accept="image/*" id="editorImageFile" hidden />
            </label>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">الوسوم (Tags)</label>
          <div style="display:flex; flex-wrap:wrap; gap:10px; font-size:0.88rem; font-weight:700;">
            ${['bestseller','tour-fav','lamb','chicken','classic','spicy'].map(tag => `
              <label style="display:inline-flex; align-items:center; gap:5px;">
                <input type="checkbox" name="tags" value="${tag}" ${(d.tags || []).includes(tag) ? 'checked' : ''} /> ${tag}
              </label>
            `).join('')}
          </div>
        </div>

        <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:16px;">
          <button type="button" class="btn btn-outline btn-sm" id="cancelDishEditor">إلغاء</button>
          <button type="submit" class="btn btn-gold btn-sm">💾 حفظ التغييرات • Save Dish</button>
        </div>
      </form>
    `;

    document.getElementById('cancelDishEditor').addEventListener('click', () => window.AlaaApp.closeModal('dishEditorModal'));

    document.getElementById('editorImageFile').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        document.getElementById('editorImageUrl').value = reader.result;
        window.AlaaApp.showToast('✓ تم تحميل الصورة');
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('dishEditorForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const tags = fd.getAll('tags');
      const price = Math.max(0, Number(fd.get('price')) || 0);

      const updated = Object.assign({}, d, {
        category: fd.get('category'),
        price,
        image: fd.get('image') || 'assets/images/dish-kebab-kofta.jpg',
        tags,
        portion: {
          ar: fd.get('portion_ar') || d.portion?.ar || '',
          en: d.portion?.en || fd.get('portion_ar') || '',
          zh: d.portion?.zh || fd.get('portion_ar') || ''
        },
        name: { ar: fd.get('name_ar'), en: fd.get('name_en'), zh: fd.get('name_zh') },
        desc: { ar: fd.get('desc_ar'), en: fd.get('desc_en'), zh: fd.get('desc_zh') }
      });
      if (updated.variants && updated.variants[0]) updated.variants[0].price = price;

      const menu = window.AlaaApp.state.menu;
      if (existing) {
        const idx = menu.findIndex(x => x.id === existing.id);
        if (idx !== -1) menu[idx] = updated;
      } else {
        menu.unshift(updated);
      }

      window.AlaaApp.saveMenu();
      window.AlaaApp.renderAll();
      window.AlaaApp.closeModal('dishEditorModal');
      renderAdminTab();
      window.AlaaApp.showToast(`✓ تم حفظ ${updated.name.ar}`);
    });

    window.AlaaApp.openModal('dishEditorModal');
  }

  /* -------------------- TAB 2: RESTAURANT, CURRENCY & PROMO SETTINGS -------------------- */
  function renderSettingsTab(body) {
    const cfg = window.AlaaApp.state.config;
    body.innerHTML = `
      <form id="adminSettingsForm">
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px;">
          <div class="form-group">
            <label class="form-label">رقم الواتساب للطلبات (WhatsApp w/ 20)</label>
            <input type="text" class="form-control" name="whatsapp" value="${esc(cfg.whatsapp)}" />
          </div>
          <div class="form-group">
            <label class="form-label">رمز دخول الإدارة (Admin PIN)</label>
            <input type="text" class="form-control" name="adminPin" value="${esc(cfg.adminPin)}" />
          </div>
          <div class="form-group">
            <label class="form-label">سعر الصرف التقريبي (CNY per 1 EGP)</label>
            <input type="number" step="0.001" class="form-control" name="cnyPerEgp" value="${cfg.rates?.cnyPerEgp || 0.145}" />
          </div>
          <div class="form-group">
            <label class="form-label">سعر الصرف التقريبي (USD per 1 EGP)</label>
            <input type="number" step="0.001" class="form-control" name="usdPerEgp" value="${cfg.rates?.usdPerEgp || 0.020}" />
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">شعار المطعم (Logo URL أو رفع نسخة عالية الجودة)</label>
          <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
            <input type="text" class="form-control" name="logoUrl" id="settingsLogoUrl" value="${esc(cfg.logoUrl || 'assets/images/alaa-el-din-logo.jpg')}" style="flex:1;" />
            <label class="btn btn-outline btn-sm" style="margin:0;">
              📷 رفع شعار جديد
              <input type="file" accept="image/*" id="settingsLogoFile" hidden />
            </label>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">رابط تقييم خرائط جوجل (Google Review URL)</label>
          <input type="url" class="form-control" name="googleReviewUrl" value="${esc(cfg.googleReviewUrl)}" />
        </div>

        <div class="form-group">
          <label class="form-label">ساعات العمل بالعربية</label>
          <input type="text" class="form-control" name="hours_ar" value="${esc(cfg.hours?.ar)}" />
        </div>

        <div style="padding:16px; border-radius:16px; background:var(--gold-100); border:1.5px dashed var(--gold-500); margin:16px 0;">
          <label style="display:flex; align-items:center; gap:8px; font-weight:800; margin-bottom:10px;">
            <input type="checkbox" name="promo_enabled" ${cfg.geniePromo?.enabled ? 'checked' : ''} />
            تفعيل تذكرة المصباح الذهبية (هدية الشاي بالنعناع / خصم للسياح)
          </label>
          <div style="display:grid; grid-template-columns:1fr 2fr; gap:10px;">
            <div class="form-group" style="margin:0;">
              <label class="form-label">Promo Code</label>
              <input type="text" class="form-control" name="promo_code" value="${esc(cfg.geniePromo?.code)}" />
            </div>
            <div class="form-group" style="margin:0;">
              <label class="form-label">نص العرض بالعربية</label>
              <input type="text" class="form-control" name="promo_ar" value="${esc(cfg.geniePromo?.ar)}" />
            </div>
          </div>
        </div>

        <button type="submit" class="btn btn-gold">💾 حفظ الإعدادات • Save Settings</button>
      </form>
    `;

    document.getElementById('settingsLogoFile').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        document.getElementById('settingsLogoUrl').value = reader.result;
        window.AlaaApp.showToast('✓ تم تحميل الشعار الجديد');
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('adminSettingsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      cfg.logoUrl = fd.get('logoUrl') || cfg.logoUrl;
      cfg.whatsapp = fd.get('whatsapp') || cfg.whatsapp;
      cfg.adminPin = fd.get('adminPin') || '1234';
      cfg.googleReviewUrl = fd.get('googleReviewUrl') || cfg.googleReviewUrl;
      cfg.hours.ar = fd.get('hours_ar') || cfg.hours.ar;
      cfg.rates = {
        cnyPerEgp: Number(fd.get('cnyPerEgp')) || 0.145,
        usdPerEgp: Number(fd.get('usdPerEgp')) || 0.020
      };
      cfg.geniePromo = Object.assign({}, cfg.geniePromo, {
        enabled: fd.get('promo_enabled') === 'on',
        code: fd.get('promo_code') || 'GENIE-TEA',
        ar: fd.get('promo_ar') || cfg.geniePromo.ar
      });

      window.AlaaApp.saveConfig();
      window.AlaaApp.renderAll();
      window.AlaaApp.showToast('✓ تم حفظ إعدادات المطعم!');
    });
  }

  /* -------------------- TAB 3: LIVE QR CODE & PRINTABLE TABLE TENT -------------------- */
  function renderQrTab(body) {
    const LIVE_PUBLIC_URL = 'https://mazen2658.github.io/alaa-el-din-menu/';
    const currentBase = window.location.href.split('?')[0].split('#')[0];
    const isLocal = /^file:|localhost|127\.0\.0\.1/i.test(currentBase);
    const baseUrl = isLocal ? LIVE_PUBLIC_URL : currentBase;
    const targetUrl = qrLangMode === 'zh' ? `${baseUrl}?lang=zh`
                    : qrLangMode === 'en' ? `${baseUrl}?lang=en`
                    : baseUrl;

    body.innerHTML = `
      <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center; justify-content:space-between; margin-bottom:14px;">
        <div style="display:flex; flex-wrap:wrap; gap:6px;">
          <button type="button" class="filter-chip ${qrLangMode === 'default' ? 'active' : ''}" data-qr-mode="default">QR عام (3 لغات)</button>
          <button type="button" class="filter-chip ${qrLangMode === 'zh' ? 'active' : ''}" data-qr-mode="zh">QR مباشر للوفود الصينية (中文)</button>
          <button type="button" class="filter-chip ${qrLangMode === 'en' ? 'active' : ''}" data-qr-mode="en">English QR</button>
        </div>
        <button type="button" class="btn btn-gold btn-sm" id="printQrTentBtn">🖨️ طباعة كارت الطاولة • Print Table Tent</button>
      </div>

      <div class="form-group">
        <label class="form-label">الرابط داخل كود QR (يمكنك تعديله عند رفع الموقع على دومين خاص)</label>
        <input type="text" class="form-control" id="qrCustomUrlInput" value="${esc(targetUrl)}" />
      </div>

      <div class="qr-tent-preview" id="printableQrTent">
        <img src="${esc(window.AlaaApp.state.config.logoUrl || 'assets/images/alaa-el-din-logo.jpg')}" alt="شعار كبابجي ومشويات علاء الدين" class="tent-logo-seal" />
        <div style="font-size:0.8rem; letter-spacing:0.08em; color:var(--gold-300); font-weight:800;">✦ 100% HALAL • SHERATON CAIRO ✦</div>
        <h3 style="font-family:var(--font-display-ar); font-size:1.75rem; margin:6px 0 2px; color:#FFFDF7;">كبابجي ومشويات علاء الدين</h3>
        <div style="font-size:0.95rem; font-weight:700; color:#5EEAD4;">Alaa El Din Grill • 阿拉丁埃及炭烤餐厅</div>

        <div class="qr-svg-box" id="qrSvgContainer"></div>

        <div dir="rtl" style="font-weight:800; font-size:1.05rem; color:var(--gold-300); margin-bottom:6px;">
          امسح الكود للمنيو والمصباح السحري!
        </div>
        <div style="font-size:0.88rem; color:#FFFDF7; margin-bottom:4px;">
          Scan for Menu & Rub the Magic Lamp ✨
        </div>
        <div style="font-size:0.96rem; font-weight:800; color:#5EEAD4;">
          扫码查看中文图文菜单 · 擦神灯领好礼 🏮
        </div>
        <div style="margin-top:12px; padding-top:10px; border-top:1px dashed rgba(232,184,75,0.35); font-size:0.78rem; color:rgba(255,253,247,0.75);">
          العربية • English • 简体中文 | Tel: 0222687070 — 01002509250
        </div>
      </div>
    `;

    const drawQr = (urlText) => {
      const container = document.getElementById('qrSvgContainer');
      const finalUrl = urlText || baseUrl;
      try {
        if (typeof window.qrcode === 'function') {
          const qr = window.qrcode(0, 'M');
          qr.addData(finalUrl);
          qr.make();
          container.innerHTML = qr.createSvgTag({ cellSize: 6, margin: 2, scalable: true });
        } else {
          container.innerHTML = window.AlaaQR.toSVG(finalUrl);
        }
      } catch (e) {
        container.innerHTML = `<p style="color:#000; font-size:0.8rem;">URL too long for compact QR</p>`;
      }
    };
    drawQr(targetUrl);

    body.querySelectorAll('[data-qr-mode]').forEach(b => {
      b.addEventListener('click', () => {
        qrLangMode = b.dataset.qrMode;
        renderQrTab(body);
      });
    });

    document.getElementById('qrCustomUrlInput').addEventListener('input', (e) => drawQr(e.target.value.trim()));
    document.getElementById('printQrTentBtn').addEventListener('click', () => window.print());
  }

  /* -------------------- TAB 4: BACKUP & OWNER SALES PITCH KIT -------------------- */
  function renderPitchTab(body) {
    body.innerHTML = `
      <h4 style="margin-top:0; color:var(--night-900);">لماذا سيعجب هذا النظام صاحب مطعم علاء الدين؟ (Owner Value Summary)</h4>
      <div class="pitch-list">
        <div class="pitch-card">
          <strong>1. حل فوري للوفود الصينية والسياح (بجوار المطار وفندق راديسون بلو)</strong>
          <span>بلمسة واحدة يتحول المنيو للغة الصينية مع أسعار تقريبية باليوان (¥)، ثم ينشئ العميل «بطاقة طلب عربية كبيرة» يقرأها النادل فوراً بدون أي سوء فهم أو تأخير!</span>
        </div>
        <div class="pitch-card">
          <strong>2. تجربة «المصباح السحري» لزيادة متوسط الفاتورة</strong>
          <span>بدلاً من منيو تقليدي صامت، يفرك الزبون المصباح فيقترح عليه الجني وجبة متكاملة (طبق رئيسي + حواوشي + مشروب أو صينية وفود) مع كود ضيافة شاي بالنعناع.</span>
        </div>
        <div class="pitch-card">
          <strong>3. تسويق مجاني + رفع تقييم جوجل ماب من ٣.٩ إلى +٤.٥ نجوم</strong>
          <span>بطاقة الذكرى القابلة للتحميل تجعل السياح ينشرون اسم «كبابجي علاء الدين شيراتون» على WeChat و Xiaohongshu و Instagram، بجانب زر تقييم جوجل السريع.</span>
        </div>
        <div class="pitch-card">
          <strong>4. توفير تكلفة طباعة المنيوهات مع تغيّر الأسعار</strong>
          <span>عدّل أي سعر أو أخفِ أي صنف نفد من لوحة التحكم في ٣ ثوانٍ — واطبع كود QR للطاولات مجاناً!</span>
        </div>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:18px; padding-top:16px; border-top:1px solid var(--border-warm);">
        <button type="button" class="btn btn-dark btn-sm" id="exportJsonBtn">⬇️ تصدير نسخة احتياطية (Export JSON)</button>
        <label class="btn btn-outline btn-sm" style="margin:0;">
          ⬆️ استعادة نسخة (Import JSON)
          <input type="file" accept="application/json" id="importJsonInput" hidden />
        </label>
        <button type="button" class="btn btn-outline btn-sm" id="resetDefaultBtn" style="color:var(--ember-600);">↺ استعادة المنيو الافتراضي (Reset)</button>
      </div>
    `;

    document.getElementById('exportJsonBtn').addEventListener('click', () => {
      const payload = {
        config: window.AlaaApp.state.config,
        menu: window.AlaaApp.state.menu
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'alaa-el-din-menu-backup.json';
      a.click();
      window.AlaaApp.showToast('✓ تم تحميل النسخة الاحتياطية');
    });

    document.getElementById('importJsonInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (Array.isArray(parsed.menu)) window.AlaaApp.state.menu = parsed.menu;
          if (parsed.config) window.AlaaApp.state.config = parsed.config;
          window.AlaaApp.saveMenu();
          window.AlaaApp.saveConfig();
          window.AlaaApp.renderAll();
          window.AlaaApp.showToast('✓ تم استعادة البيانات بنجاح');
        } catch (err) {
          window.AlaaApp.showToast('ملف غير صالح • Invalid JSON');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('resetDefaultBtn').addEventListener('click', () => {
      window.AlaaApp.resetAllData();
      renderAdminTab();
      window.AlaaApp.showToast('✓ تمت استعادة البيانات الافتراضية');
    });
  }

  document.addEventListener('DOMContentLoaded', initAdmin);
})();
