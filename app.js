(function () {
  const THEMES = [
    { id: 'light-indigo', group: 'light', name: '极简靛蓝', fullName: '极简白灰 · 靛蓝', swatch: '#4F46E5', preview: ['#F1F5F9', '#FFFFFF', '#4F46E5', '#3E8265', '#0F172A'] },
    { id: 'light-lavender', group: 'light', name: '静谧薰紫', fullName: '净白冷灰 · 柔紫', swatch: '#6D5BD0', preview: ['#F4F3FA', '#FFFFFF', '#6D5BD0', '#4F7CAC', '#181629'] },
    { id: 'light-sage', group: 'light', name: '清新森绿', fullName: '清新森系 · 植绿', swatch: '#2F6F4E', preview: ['#EFF4F1', '#FFFFFF', '#2F6F4E', '#2D7D9A', '#1B2C24'] },
    { id: 'light-ocean', group: 'light', name: '晴空海蓝', fullName: '清透雪蓝 · 蔚海', swatch: '#0284C7', preview: ['#F0F6FA', '#FFFFFF', '#0284C7', '#0D9488', '#0C1E2E'] },
    { id: 'light-sakura', group: 'light', name: '柔粉莓红', fullName: '柔雾浅粉 · 莓红', swatch: '#DB2777', preview: ['#FAF3F6', '#FFFFFF', '#DB2777', '#7C3AED', '#261420'] },
    { id: 'dark-emerald', group: 'dark', name: '曜石松绿', fullName: '曜石暗黑 · 哑光松绿', swatch: '#4A9370', preview: ['#090B0E', '#11151B', '#4A9370', '#38BDF8', '#F1F5F9'] },
    { id: 'dark-crimson', group: 'dark', name: '影院绯红', fullName: '影院炭黑 · 绯红', swatch: '#E11D48', preview: ['#0A0A0E', '#14141B', '#E11D48', '#60A5FA', '#F4F4F5'] },
    { id: 'dark-cyan', group: 'dark', name: '午夜电青', fullName: '午夜蓝灰 · 电青', swatch: '#38BDF8', preview: ['#0B0E14', '#121722', '#38BDF8', '#818CF8', '#E2E8F0'] },
    { id: 'dark-violet', group: 'dark', name: '深空紫韵', fullName: '星云暗紫 · 霓紫', swatch: '#A855F7', preview: ['#0B0914', '#131022', '#A855F7', '#5C9D82', '#F3F0FF'] },
    { id: 'dark-graphite', group: 'dark', name: '静谧冷银', fullName: '冷灰曜石 · 柔银白', swatch: '#CBD5E1', preview: ['#0B0C10', '#13151B', '#CBD5E1', '#7DA6DE', '#F1F5F9'] }
  ];

  const APPS = window.SOFTWARE_APPS || [];
  const APP_GROUPS = [
    { id: 'all', label: '全部软件' },
    { id: 'showcase', label: '★ 口碑样板' },
    { id: 'office', label: '办公与研发' },
    { id: 'data', label: '表单与数据' },
    { id: 'creative', label: '创意与影音' },
    { id: 'life', label: '生活与硬件' }
  ];
  const TUNER_TOKENS = [
    { group: '核心配色', key: '--primary', label: '主品牌色', derive: 'primary' },
    { group: '核心配色', key: '--bg', label: '画布底色' },
    { group: '核心配色', key: '--surface', label: '卡片表面' },
    { group: '核心配色', key: '--surface-2', label: '次级表面' },
    { group: '核心配色', key: '--text', label: '主文字色' },
    { group: '核心配色', key: '--text-2', label: '次级文字' },
    { group: '核心配色', key: '--border-strong', label: '边框线条', derive: 'border' },
    { group: '语义状态', key: '--success', label: '成功色', derive: 'soft', softKey: '--success-soft' },
    { group: '语义状态', key: '--warning', label: '警告色', derive: 'soft', softKey: '--warning-soft' },
    { group: '语义状态', key: '--danger', label: '危险色', derive: 'soft', softKey: '--danger-soft' },
    { group: '语义状态', key: '--info', label: '信息色', derive: 'soft', softKey: '--info-soft' }
  ];

  const MANAGED_CSS_KEYS = [
    '--primary', '--primary-hover', '--primary-fg', '--primary-soft',
    '--bg', '--surface', '--surface-2', '--text', '--text-2',
    '--border', '--border-strong',
    '--success', '--success-soft', '--warning', '--warning-soft',
    '--danger', '--danger-soft', '--info', '--info-soft'
  ];

  let customOverrides = {};
  try {
    customOverrides = JSON.parse(localStorage.getItem('ui-theme-overrides') || '{}') || {};
  } catch (_) {
    customOverrides = {};
  }

  let lastGlobalTheme = localStorage.getItem('ui-theme-id') || 'light-indigo';
  if (!THEMES.some((t) => t.id === lastGlobalTheme)) lastGlobalTheme = 'light-indigo';
  let selectedLightTheme = localStorage.getItem('ui-pair-light') || 'light-indigo';
  if (!THEMES.some((t) => t.id === selectedLightTheme && t.group === 'light')) selectedLightTheme = 'light-indigo';
  let selectedDarkTheme = localStorage.getItem('ui-pair-dark') || 'dark-cyan';
  if (!THEMES.some((t) => t.id === selectedDarkTheme && t.group === 'dark')) selectedDarkTheme = 'dark-cyan';
  let activeTheme = lastGlobalTheme;
  let activeGroup = 'all';
  let activeAppId = null;
  let fabHandler = null;
  let themePopoverOpen = false;
  let themePopoverFocus = null; // 'light' | 'dark' | null
  let savedHomeScrollTop = 0;

  // DOM References
  const homeBarLeft = document.getElementById('homeBarLeft');
  const detailBarLeft = document.getElementById('detailBarLeft');
  const detailBarRight = document.getElementById('detailBarRight');
  const themePickerWrap = document.getElementById('themePickerWrap');
  const themePopover = document.getElementById('themePopover');
  const homeView = document.getElementById('homeView');
  const detailView = document.getElementById('detailView');
  const homeFilters = document.getElementById('homeFilters');
  const appGrid = document.getElementById('appGrid');
  const colorTuner = document.getElementById('colorTuner');
  const tunerList = document.getElementById('tunerList');
  const resetColorsBtn = document.getElementById('resetColorsBtn');
  const tunerModCount = document.getElementById('tunerModCount');
  const copyAgentPromptBtn = document.getElementById('copyAgentPromptBtn');
  const desktopEl = document.getElementById('desktopApp');
  const phoneScreenEl = document.querySelector('.phone-screen');
  const mobileBodyEl = document.getElementById('mobileBody');
  const mobileTabEl = document.getElementById('mobileTabBar');
  const mobileFab = document.getElementById('mobileFab');
  const mHeaderTitle = document.getElementById('mHeaderTitle');
  const mHeaderSub = document.getElementById('mHeaderSub');
  const mThemeTag = document.getElementById('mThemeTag');
  const mSheetBg = document.getElementById('mSheetBg');
  const mSheet = document.getElementById('mSheet');
  const mSheetContent = document.getElementById('mSheetContent');
  const modalBg = document.getElementById('modalBg');
  const modalBox = document.getElementById('modalBox');

  // Toast
  function appToast(text) {
    const stack = document.getElementById('toastStack');
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span style="color:var(--primary);">●</span><span>${text}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.2s';
      setTimeout(() => el.remove(), 200);
    }, 2000);
  }

  // Theme Bar (Dynamically includes "★ 原生配色" for Acclaimed Software Benchmarks)
  const lights = THEMES.filter((t) => t.group === 'light');
  const darks = THEMES.filter((t) => t.group === 'dark');
  const pillTpl = (t, labelOverride) => `
    <button class="theme-btn" data-theme-id="${t.id}" type="button" title="${t.fullName}">
      <span class="t-swatch" style="background:${t.swatch}"></span>
      <span>${labelOverride || t.name}</span>
    </button>`;

  function getActiveApp() {
    return APPS.find((a) => a.id === activeAppId) || null;
  }

  function getAppNativePair(app) {
    if (!app || !app.nativeThemes) return null;
    return [app.nativeThemes.light, app.nativeThemes.dark];
  }

  function hasThemeOverrides(themeId) {
    return Boolean(customOverrides[themeId] && Object.keys(customOverrides[themeId]).length > 0);
  }

  function closeThemePopover() {
    if (!themePopoverOpen) return;
    themePopoverOpen = false;
    themePopoverFocus = null;
    if (themePopover) themePopover.classList.add('is-hidden');
    updateThemeBarStates();
  }

  function openThemePopover(focusGroup) {
    const app = getActiveApp();
    if (!app || app.nativeThemes) return;
    if (themePopoverOpen && themePopoverFocus === focusGroup) {
      closeThemePopover();
      return;
    }
    themePopoverOpen = true;
    themePopoverFocus = focusGroup || getThemeObj().group;
    renderThemePopover();
    if (themePopover) themePopover.classList.remove('is-hidden');
    updateThemeBarStates();
  }

  function renderThemePopover() {
    if (!themePopover) return;
    const app = getActiveApp();
    if (!app || app.nativeThemes) {
      themePopover.innerHTML = '';
      themePopover.classList.add('is-hidden');
      return;
    }
    const pair = getActiveThemePair(app);
    const renderCol = (group, title, list, pairedId) => `
      <div class="tp-col ${themePopoverFocus === group ? 'is-focused' : ''}">
        <div class="tp-col-head">
          <span>${title}</span>
          <span>${list.length} 套</span>
        </div>
        ${list.map((t) => {
          const isAct = t.id === activeTheme;
          const isPaired = t.id === pairedId;
          const tuned = hasThemeOverrides(t.id);
          return `
            <button class="tp-option ${isPaired ? 'is-paired' : ''} ${isAct ? 'is-active' : ''}" data-tp-theme="${t.id}" type="button">
              <span class="tp-dots">
                <span class="tp-dot" style="background:${t.preview[0]};"></span>
                <span class="tp-dot" style="background:${t.preview[1]};"></span>
                <span class="tp-dot" style="background:${t.swatch};"></span>
              </span>
              <span class="tp-info">
                <div class="tp-name">${t.name}${tuned ? '<span class="pair-slot-tuned" title="已微调局部配色"></span>' : ''}</div>
                <div class="tp-desc">${t.fullName}</div>
              </span>
              <span class="tp-badges">
                ${isAct ? '<span class="tp-check">✓ 预览中</span>' : (isPaired ? '<span class="tp-check">✓ 配对</span>' : '')}
              </span>
            </button>
          `;
        }).join('')}
      </div>
    `;

    themePopover.innerHTML = `
      <div class="tp-head">
        <div>
          <div class="tp-title">双模式配色组合（1 浅 + 1 深）</div>
          <div class="tp-sub">点选即刻预览并记忆配对，复制 Agent 提示词时将同时导出两套色板</div>
        </div>
        <button class="btn btn-outline btn-xs" id="tpCloseBtn" type="button">完成</button>
      </div>
      <div class="tp-cols">
        ${renderCol('light', '☀️ 浅色主题', lights, selectedLightTheme)}
        ${renderCol('dark', '🌙 深色主题', darks, selectedDarkTheme)}
      </div>
      <div class="tp-foot">
        <span class="tp-pair-summary">当前配对：<strong>☀️ ${pair.light.name}</strong> + <strong>🌙 ${pair.dark.name}</strong></span>
        <span class="mono" style="color:var(--muted);">⌘K 快捷切换</span>
      </div>
    `;

    themePopover.querySelectorAll('[data-tp-theme]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const tid = btn.dataset.tpTheme;
        const target = getThemeObj(tid);
        themePopoverFocus = target.group;
        applyTheme(tid);
      });
    });
    document.getElementById('tpCloseBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      closeThemePopover();
    });
  }

  function updateThemeBarStates() {
    const app = getActiveApp();
    const isShowcase = Boolean(app && app.nativeThemes);
    const bar = document.getElementById('themeBar');
    if (!bar) return;

    if (isShowcase) {
      bar.querySelectorAll('.theme-btn').forEach((b) => {
        const id = b.dataset.themeId;
        b.classList.toggle('is-active', id === activeTheme);
        b.title = getThemeObj(id).fullName;
      });
    } else {
      const pair = getActiveThemePair(app);
      const activeGroupNow = getThemeObj().group;
      const syncSlot = (group, themeObj) => {
        const slot = bar.querySelector(`.pair-slot[data-slot-group="${group}"]`);
        if (!slot) return;
        const isAct = activeGroupNow === group;
        const isOpen = themePopoverOpen && themePopoverFocus === group;
        const tuned = hasThemeOverrides(themeObj.id);
        slot.classList.toggle('is-active', isAct);
        slot.classList.toggle('is-open', isOpen);
        const sw = slot.querySelector('.t-swatch');
        const nm = slot.querySelector('.pair-slot-name');
        const td = slot.querySelector('.pair-slot-tuned');
        const mainBtn = slot.querySelector('.pair-slot-main');
        if (sw) sw.style.background = themeObj.swatch;
        if (nm) nm.textContent = themeObj.name;
        if (td) td.classList.toggle('is-hidden', !tuned);
        if (mainBtn) {
          mainBtn.title = isAct
            ? `当前预览「${themeObj.fullName}」，点击展开更换配色`
            : `点击一键切换预览已配对的「${themeObj.fullName}」`;
        }
      };
      syncSlot('light', pair.light);
      syncSlot('dark', pair.dark);
      if (themePopoverOpen) renderThemePopover();
    }

    if (copyAgentPromptBtn && app) {
      const pair = getActiveThemePair(app);
      copyAgentPromptBtn.title = `复制双模式 Agent 提示词（浅：${pair.light.name} + 深：${pair.dark.name}）`;
    }
  }

  function getActiveThemePair(app = getActiveApp()) {
    if (app && app.nativeThemes) {
      return { light: app.nativeThemes.light, dark: app.nativeThemes.dark };
    }
    return {
      light: getThemeObj(selectedLightTheme),
      dark: getThemeObj(selectedDarkTheme)
    };
  }

  function renderThemeBar() {
    const app = getActiveApp();
    const bar = document.getElementById('themeBar');
    closeThemePopover();

    if (app && app.nativeThemes) {
      bar.innerHTML =
        pillTpl(app.nativeThemes.light, '☀️ 原生浅色') +
        pillTpl(app.nativeThemes.dark, '🌙 原生深色');
      bar.querySelectorAll('.theme-btn').forEach((b) => {
        b.addEventListener('click', () => applyTheme(b.dataset.themeId));
      });
    } else {
      const pair = getActiveThemePair(app);
      const slotTpl = (group, icon, themeObj) => `
        <div class="pair-slot" data-slot-group="${group}">
          <button class="pair-slot-main" data-slot-preview="${group}" type="button">
            <span class="pair-slot-mode">${icon}</span>
            <span class="t-swatch" style="background:${themeObj.swatch}"></span>
            <span class="pair-slot-name">${themeObj.name}</span>
            <span class="pair-slot-tuned ${hasThemeOverrides(themeObj.id) ? '' : 'is-hidden'}" title="已微调局部配色"></span>
          </button>
          <button class="pair-slot-drop" data-slot-drop="${group}" type="button" aria-label="更换${group === 'light' ? '浅色' : '深色'}主题" title="更换${group === 'light' ? '浅色' : '深色'}主题">▾</button>
        </div>
      `;
      bar.innerHTML =
        slotTpl('light', '☀️', pair.light) +
        '<span class="pair-plus" title="已配对双模式，复制提示词时同时导出">+</span>' +
        slotTpl('dark', '🌙', pair.dark);

      bar.querySelectorAll('[data-slot-preview]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const grp = btn.dataset.slotPreview;
          const targetId = grp === 'light' ? selectedLightTheme : selectedDarkTheme;
          if (getThemeObj().group === grp) {
            openThemePopover(grp);
          } else {
            applyTheme(targetId);
          }
        });
      });
      bar.querySelectorAll('[data-slot-drop]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          openThemePopover(btn.dataset.slotDrop);
        });
      });
    }
    updateThemeBarStates();
  }

  function getThemeObj(id = activeTheme) {
    for (const a of APPS) {
      if (a.nativeThemes) {
        if (a.nativeThemes.light.id === id) return a.nativeThemes.light;
        if (a.nativeThemes.dark.id === id) return a.nativeThemes.dark;
      }
    }
    return THEMES.find((x) => x.id === id) || THEMES[0];
  }

  // Color Helpers for Partial Tuning
  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
    const n = parseInt(full, 16);
    if (Number.isNaN(n)) return [79, 70, 229];
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function rgbToHex(r, g, b) {
    return '#' + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('').toUpperCase();
  }

  function cssColorToHex(val, fallbackBgHex = '#11151B') {
    const s = (val || '').trim();
    if (/^#[0-9a-f]{6}$/i.test(s)) return s.toUpperCase();
    if (/^#[0-9a-f]{3}$/i.test(s)) return ('#' + s.slice(1).split('').map((c) => c + c).join('')).toUpperCase();
    const m = s.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/i);
    if (m) {
      const r = Number(m[1]), g = Number(m[2]), b = Number(m[3]);
      const a = m[4] === undefined ? 1 : Number(m[4]);
      if (a >= 0.99) return rgbToHex(r, g, b);
      const [br, bg, bb] = hexToRgb(fallbackBgHex);
      return rgbToHex(r * a + br * (1 - a), g * a + bg * (1 - a), b * a + bb * (1 - a));
    }
    return '#64748B';
  }

  function shadeHex(hex, amount) {
    const [r, g, b] = hexToRgb(hex);
    return rgbToHex(r + amount, g + amount, b + amount);
  }

  function contrastFg(hex) {
    const [r, g, b] = hexToRgb(hex);
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return lum > 0.62 ? '#090B0E' : '#FFFFFF';
  }

  function clearInlineColorVars() {
    const rootStyle = document.documentElement.style;
    MANAGED_CSS_KEYS.forEach((k) => rootStyle.removeProperty(k));
  }

  function applyTokenOverrideToStyle(targetStyle, tokenDef, hex, isDark) {
    const [r, g, b] = hexToRgb(hex);
    targetStyle.setProperty(tokenDef.key, hex);
    if (tokenDef.derive === 'primary') {
      targetStyle.setProperty('--primary-hover', shadeHex(hex, isDark ? -18 : -20));
      targetStyle.setProperty('--primary-soft', `rgba(${r}, ${g}, ${b}, ${isDark ? 0.16 : 0.11})`);
      targetStyle.setProperty('--primary-fg', contrastFg(hex));
    } else if (tokenDef.derive === 'border') {
      targetStyle.setProperty('--border', `rgba(${r}, ${g}, ${b}, 0.55)`);
    } else if (tokenDef.derive === 'soft' && tokenDef.softKey) {
      targetStyle.setProperty(tokenDef.softKey, `rgba(${r}, ${g}, ${b}, ${isDark ? 0.16 : 0.13})`);
    }
  }

  function applyTokenOverrideToDom(tokenDef, hex) {
    applyTokenOverrideToStyle(document.documentElement.style, tokenDef, hex, getThemeObj().group === 'dark');
  }

  function saveOverrides() {
    try {
      localStorage.setItem('ui-theme-overrides', JSON.stringify(customOverrides));
    } catch (_) {}
  }

  function applyStoredOverridesForActiveTheme() {
    clearInlineColorVars();
    if (activeTheme.startsWith('native-')) return;
    const map = customOverrides[activeTheme];
    if (!map) return;
    TUNER_TOKENS.forEach((tok) => {
      if (map[tok.key]) applyTokenOverrideToDom(tok, map[tok.key]);
    });
  }

  function renderColorTuner() {
    if (!tunerList) return;
    const cs = getComputedStyle(document.documentElement);
    const surfaceHex = cssColorToHex(cs.getPropertyValue('--surface'), '#11151B');
    const overrides = customOverrides[activeTheme] || {};
    const modKeys = Object.keys(overrides);

    if (resetColorsBtn) {
      resetColorsBtn.classList.toggle('has-changes', modKeys.length > 0);
    }
    if (tunerModCount) {
      tunerModCount.textContent = modKeys.length > 0 ? `已调 ${modKeys.length}` : '默认';
      tunerModCount.classList.toggle('is-modified', modKeys.length > 0);
    }

    let html = '';
    let lastGroup = '';
    TUNER_TOKENS.forEach((tok) => {
      if (tok.group !== lastGroup) {
        html += `<div class="tuner-group-lbl">${tok.group}</div>`;
        lastGroup = tok.group;
      }
      const hex = overrides[tok.key] || cssColorToHex(cs.getPropertyValue(tok.key), surfaceHex);
      const isEdited = Boolean(overrides[tok.key]);
      html += `
        <label class="tuner-item ${isEdited ? 'is-edited' : ''}" data-tkey="${tok.key}" title="点击调整 ${tok.label}">
          <span class="tuner-swatch-wrap" style="background:${hex};">
            <input type="color" value="${hex}" data-tinput="${tok.key}" aria-label="调整${tok.label}" />
          </span>
          <span class="tuner-meta">
            <div class="tuner-name">${tok.label}</div>
            <div class="tuner-hex mono" data-thex="${tok.key}">${hex}</div>
          </span>
          ${isEdited ? '<span class="tuner-dot" title="已微调"></span>' : ''}
        </label>
      `;
    });
    tunerList.innerHTML = html;

    tunerList.querySelectorAll('[data-tinput]').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const key = inp.dataset.tinput;
        const hex = e.target.value.toUpperCase();
        const tok = TUNER_TOKENS.find((t) => t.key === key);
        if (!tok) return;
        if (!customOverrides[activeTheme]) customOverrides[activeTheme] = {};
        customOverrides[activeTheme][key] = hex;
        applyTokenOverrideToDom(tok, hex);
        saveOverrides();

        const itemEl = inp.closest('.tuner-item');
        if (itemEl) {
          itemEl.classList.add('is-edited');
          const sw = itemEl.querySelector('.tuner-swatch-wrap');
          if (sw) sw.style.background = hex;
          const hx = itemEl.querySelector('[data-thex]');
          if (hx) hx.textContent = hex;
          if (!itemEl.querySelector('.tuner-dot')) {
            const dot = document.createElement('span');
            dot.className = 'tuner-dot';
            itemEl.appendChild(dot);
          }
        }
        const cnt = Object.keys(customOverrides[activeTheme]).length;
        if (resetColorsBtn) resetColorsBtn.classList.toggle('has-changes', cnt > 0);
        if (tunerModCount) {
          tunerModCount.textContent = `已调 ${cnt}`;
          tunerModCount.classList.add('is-modified');
        }
        updateThemeBarStates();
      });
    });
  }

  resetColorsBtn?.addEventListener('click', () => {
    const hadChanges = Boolean(customOverrides[activeTheme] && Object.keys(customOverrides[activeTheme]).length);
    delete customOverrides[activeTheme];
    saveOverrides();
    clearInlineColorVars();
    renderColorTuner();
    updateThemeBarStates();
    appToast(hadChanges ? `已重置为「${getThemeObj().name}」默认配色` : '当前已是默认配色');
  });

  function applyTheme(id, silent = false) {
    const t = getThemeObj(id);
    activeTheme = t.id;
    if (THEMES.some((x) => x.id === t.id)) {
      lastGlobalTheme = t.id;
      localStorage.setItem('ui-theme-id', t.id);
      if (t.group === 'light') {
        selectedLightTheme = t.id;
        localStorage.setItem('ui-pair-light', t.id);
      } else {
        selectedDarkTheme = t.id;
        localStorage.setItem('ui-pair-dark', t.id);
      }
    }
    document.documentElement.setAttribute('data-theme', t.id);
    applyStoredOverridesForActiveTheme();
    updateThemeBarStates();
    mThemeTag.textContent = t.name;
    renderColorTuner();
    if (activeAppId) renderActiveApp();
    if (!silent) appToast(`已切换配色：${t.fullName}`);
  }

  // Structured Design Specs for All 32 Styles (Used for Copy-to-Agent Prompt)
  const STYLE_SPECS = {
    linear: {
      layout: '左侧深/浅静谧侧栏（顶角内嵌窗口控制点、工作区切换、周期进度条）+ 圆角凹陷主内容框（顶面包屑 + Filter/Display 极细二级栏 + 分组议题流）+ 右侧属性详情栏',
      visual: '1px 极细发丝分割线、克制低噪声对比度、紧凑微字号层级、等宽工单编号、信号柱优先级图标与键帽提示',
      mobile: '移动端采用分组紧凑列表 + 状态圆点一键流转 + 底部三栏导航',
      interactions: '点击状态圆点（○ / ◐ / ●）实时流转状态、点击议题联动右侧详情、键盘优先快捷操作'
    },
    arc: {
      layout: '无顶部标题栏，8-9px 柔和渐变彩框包裹圆角内嵌网页视口；左侧垂直侧栏含顶角窗口控制、地址胶囊、3×1 磨砂常用瓷砖、今日标签与底部 Space 空间切换；支持左右双页分屏',
      visual: '大圆角内嵌画框美学、半透明磨砂控件与轻阴影、空间色系包裹感强',
      mobile: 'Arc Search 风格摘要卡片 + 空间标签列表 + 底部三栏导航',
      interactions: '常用瓷砖/标签切换、一键切换单页/左右双页分屏、多 Space 空间切换'
    },
    raycast: {
      layout: 'macOS 顶部系统菜单栏 + 渐变桌面背景之上居中无框磨砂悬浮命令窗口（顶部 52px 搜索框 + 左右分栏命令列表与元数据预览 + 底部品牌标志与键帽动作条）',
      visual: '高通透毛玻璃（backdrop-filter blur）、细腻内描边、彩色圆角方形应用图标、清晰键帽提示',
      mobile: '移动端快捷指令清单与剪贴板/AI 助手三栏切换',
      interactions: '实时输入过滤命令、选中条目联动右侧元数据详情、回车执行动作'
    },
    stripe: {
      layout: '纯 Web 金融后台布局：左侧商户导航栏 + 顶部搜索栏/Test mode 开关/蓝色快捷圆钮 + 主区双折线营收对比图（本期实线 vs 上期虚线）+ 右侧 Balance/Payouts 指标栏 + 收款流水表',
      visual: '冷静克制的金融秩序感、等宽数字对齐、清晰 1px 网格线、低饱和可信赖蓝紫强调',
      mobile: '移动端营收概览折线卡 + 实时收款流水与测试模式提示横幅',
      interactions: '多周期（24h/7d/30d）图表切换、Test Mode 沙盒横幅双端联动'
    },
    things: {
      layout: '安静浅/暗灰侧栏（蓝收件箱/金星 Today/红日程/绿 Anytime 与环形项目进度）+ 大留白纯净画布 + 底部居中极简工具条（New To-Do / When / Move / Quick Find）',
      visual: 'Apple 设计奖级克制留白、4px 圆角方形勾选框、圆环进度图标、细腻轻投影',
      mobile: '移动端纯净今日清单 + 右下角招牌浮动蓝色「+」按钮',
      interactions: '点击任意任务原地平滑弹开为悬浮白卡编辑备注与子清单'
    },
    cron: {
      layout: '三栏时间轴结构：左栏 7 列迷你月历（圆形红点今日标）与彩色日历账户勾选 + 中栏周时间轴网格（GMT+8 列、圆形今日抬头、左竖条日程色块、带时间标牌的实时红线指针）+ 右栏会议详情与入会/文档卡',
      visual: '精密网格对齐、半透明浅色日程块搭配 3px 左竖强调线、高辨识朱红当前时间指示线',
      mobile: '移动端左色条议程卡片流 + 会议详情与日历图层开关',
      interactions: '勾选日历图层过滤日程、点击日程块联动右侧详情与移动端高亮'
    },
    figma: {
      layout: '40px 顶部编辑器工具栏（Move/Frame/Rect/Pen/Text + 居中文件名 + 协作头像/Share/Play）+ 左侧 Layers/Assets 树 + 中央带 0-400 双轴像素标尺的无限画布（蓝框四向白色句柄与尺寸标牌）+ 右侧 Design/Prototype 属性检查器',
      visual: '专业暗灰/浅灰工具区、#0D99FF 斐格蓝选中框与 #A259FF 紫色组件标识、紧凑 X/Y/W/H 数值格',
      mobile: 'Figma Mirror 真机实时镜像 + Dev Mode CSS 代码查看',
      interactions: '切换工具、调整 Auto Layout Gap/Padding 与变体并实时镜像到移动端'
    },
    notion: {
      layout: '浅暖灰/炭黑侧栏页面树 + 顶部极简面包屑与 Share/操作栏 + 全宽浅彩封面条与大图标 + 页面属性行（Status/Owner/Updated）+ Callout 块 + Toggle 折叠块 + 文档内嵌 Table/Board 双视图数据库',
      visual: '无边界纸感文档画布、暖炭墨色正文、低饱和色块标签、列类型小图标',
      mobile: '移动端极简块级文档阅读 + 勾选联动桌面数据库',
      interactions: '折叠块展开收起、数据库 Table/Board 视图切换、行内勾选与新建行'
    },
    spotify: {
      layout: '纯黑外框 8px 间隙分隔圆角卡片：顶部黑色搜索栏 + 左侧圆角 Your Library 卡片 + 主区顶部环境渐变/2×2 快捷歌单瓷砖/曲目列表 + 全宽底部三栏播放控制条',
      visual: '纯黑底衬托深灰圆角内容卡、低眩光哑光松绿主色、圆形大播放按钮与简洁进度条',
      mobile: '移动端 2×2 快捷瓷砖 + 底部悬浮磨砂 Mini-Player',
      interactions: '点击歌单或曲目切歌、播放/暂停与进度条桌移双端接力同步'
    },
    discord: {
      layout: '经典四栏社区架构：58px 最左服务器图标轨（选中项带左白竖条）+ 196px 频道栏（文字/语音频道与底部带绿点/静音/耳麦的用户语音条）+ 主聊天区（大圆头像、角色徽标、圆角输入框）+ 168px 右侧在线成员栏',
      visual: '三阶递进灰底（服务器轨 → 频道栏 → 聊天区）自然分区、Blurple 紫蓝主色、清晰身份色',
      mobile: '移动端频道消息流 + 语音静音状态同步开关',
      interactions: '服务器与频道切换、表情回应点赞、麦克风/耳麦静音与实时发消息'
    },
    apple: {
      layout: '通高半透明浅灰/深灰侧栏（顶角窗口控制 + 搜索框 + 资料库导航）+ 顶部统一工具栏（左播放键 + 居中真实 LCD 播放胶囊含底部细进度线 + 右音量/歌词）+ 大画幅圆角专辑封面墙',
      visual: 'Apple HIG 极净通透排版、大号加粗页面标题、招牌苹果红强调、柔和封面投影',
      mobile: '移动端大画幅封面卡片 + 底部悬浮磨砂 Mini-Player',
      interactions: '点击专辑封面切歌、顶栏 LCD 与手机端播放状态实时同步'
    },
    craft: {
      layout: '极简导航顶栏 + 左侧空间目录 + 中央温润纸感画布（带顶部色条的嵌套实体子页白卡）+ 右侧 Page Style 样式面板（Sans/Serif/Mono 字体切换与 Paper/Tinted 卡片底色切换）',
      visual: 'Apple 设计奖级触感白卡、14px 柔和圆角与极轻投影、温润不冰冷的阅读层次',
      mobile: '移动端嵌套子页卡片流，同步字体与卡片底色风格',
      interactions: '点击子页卡片聚焦、右侧实时切换文档字体族与卡片风格'
    },
    slack: {
      layout: '顶栏深色搜索条 + 四栏架构：52px 工作区轨道 + 192px 招牌深茄紫/暗茄频道侧栏 + 主消息区（底部带 B/I/S/</> 富文本格式工具栏的输入框）+ 232px 右侧 Thread 讨论抽屉',
      visual: '浅色下深茄紫侧栏配纯白聊天区的强烈分区辨识度、深色下柔和暗茄灰阶、清晰消息回复链',
      mobile: '移动端频道消息卡片流与底部三栏导航',
      interactions: '频道切换、富文本输入框发送消息、右侧 Thread 讨论联动'
    },
    telegram: {
      layout: '双栏主从结构：244px 左栏圆形头像会话列表（选中项整行品牌蓝高亮与未读角标）+ 右栏微妙点阵底纹壁纸聊天区（非对称圆角消息气泡、右下角内置时间戳与 ✓✓ 双钩已读）',
      visual: '轻快通透的蓝白/午夜蓝气质、圆润气泡层次、极简无冗余装饰',
      mobile: '移动端同款非对称气泡聊天流',
      interactions: '会话切换、实时发送带双钩已读状态的新消息'
    },
    obsidian: {
      layout: '四区知识工作台：38px 最左图标工具带 Ribbon + 186px 文件库目录树 + Markdown 双链编辑区 + 右侧交互式 SVG 知识图谱画布',
      visual: '紧凑清晰的 PKM 面板分割、醒目晶紫主色与 [[WikiLink]] 链接下划线、直观节点连线图谱',
      mobile: '移动端笔记阅读与文件库快速切换',
      interactions: '点击文件树或右侧 SVG 图谱节点直接跳转对应笔记'
    },
    vercel: {
      layout: '极简黑白 Web 控制台：▲ 面包屑顶栏（带 Redeploy/Visit 操作）+ 底线指示导航标签栏 + 生产部署双栏预览卡（缩略图 + Domains/Status/Commit）+ 部署历史表格',
      visual: '高对比纯粹黑白单色瑞士网格风格、1px 精细描边、克制状态圆点与等宽 Commit 信息',
      mobile: '移动端生产状态卡片 + 一键触发 Redeploy',
      interactions: '导航标签切换、点击 Redeploy 触发构建加载态并追加新部署记录'
    },
    github: {
      layout: 'Primer 仓库头部（仓库路径 + Public 标签 + Star/Fork 计数按钮）+ 珊瑚橙底线仓库标签栏 + PR 详情与统一红绿 +/- 代码 Diff 块 + Checks 合并操作卡',
      visual: '经典 GitHub Primer 视觉语言、清晰边界框、红绿低饱和 Diff 背景行与等宽代码排版',
      mobile: '移动端 PR 状态卡与 Star 计数双向同步',
      interactions: 'Star 计数切换、标签切换、一键 Merge Pull Request 状态变更'
    },
    cursor: {
      layout: 'AI 原生三栏 IDE：左侧资源管理器 + 中央语法高亮代码编辑区（内嵌 ⌘K Inline Diff 接受条）+ 右侧 AI Composer 面板（含 @文件上下文标签与一键 Apply 按钮）',
      visual: '全等宽代码区搭配无衬线 AI 对话侧栏、低噪声暗/浅灰阶与聚焦蓝高亮',
      mobile: '移动端 Agent 任务状态与 Diff 一键采纳',
      interactions: '点击 Accept/Apply 切换代码差异应用与撤销状态'
    },
    bear: {
      layout: '经典三栏写作结构：164px 左侧 #tag 标签树 + 212px 中栏带左绯红竖条的笔记摘要卡 + 右侧纯净写作纸面（行首绯红 H1/H2 Markdown 标记与标签胶囊）',
      visual: 'Apple 设计奖级优雅留白、招牌绯红强调色、清晰三栏渐进视觉层次',
      mobile: '移动端纯净笔记阅读卡片',
      interactions: '点击标签筛选笔记列表、切换文章同步阅读区'
    },
    finder: {
      layout: 'macOS 三栏文件管理：186px 通透浅/深灰边栏（Favorites 与彩色 Tags）+ 中央带图标/列表视图切换器的文件浏览区 + 224px 右侧 Quick Look 缩略预览与元信息栏',
      visual: '原生 macOS 系统蓝选中态、清爽间距与清晰图标/表格双视图',
      mobile: 'iOS Files 风格分组文件列表同步选中状态',
      interactions: '切换目录、实时切换 Icons 网格与 List 列表视图、点击文件联动右侧 Quick Look'
    },
    minimal: {
      layout: '经典现代三栏工作台（左导航侧栏 + 中任务/列表主区 + 右属性检查器）+ 顶搜索栏与底状态栏',
      visual: '10px 适中圆角、1px 细描边、柔和选中底色与克制留白',
      mobile: '移动端筛选胶囊 + 勾选列表 + 浮动新建按钮 + Bottom Sheet 详情抽屉',
      interactions: '任务增删改查、状态勾选、分段筛选与检查器备注实时联动'
    },
    editorial: {
      layout: '去右侧栏的双栏纸感阅读编辑布局（左精简目录与反向引用 + 右居中宽幅无框文档纸面）',
      visual: '衬线大标题、斜体左竖线引用块、无重边框纸面呼吸感与细腻底部分隔线',
      mobile: '移动端文档列表与纯净阅读器双视图',
      interactions: '实时编辑标题正文、星标收藏、文档内待办清单双端同步'
    },
    glass: {
      layout: '顶部标签导航 + 径向环境光晕背景 + 渐变封面横幅 + 左右分栏曲目表与毛玻璃歌词浮窗 + 底部悬浮胶囊播放条',
      visual: '半透明毛玻璃卡片（backdrop-filter blur）、20-22px 大圆角、全胶囊按钮',
      mobile: '移动端氛围光晕封面播放器与歌单切换',
      interactions: '切歌、播放/暂停、进度滑块与红心收藏双端同步'
    },
    swiss: {
      layout: '去侧栏顶部时间周期控制条 + 1px 无缝拼接瑞士精密 Bento 矩阵（顶部 4 列 KPI + 下方柱状图/服务表与实时告警流）',
      visual: '2px 锐利直角、全大写微字号字距抬头、高密度等宽数据与精准线条分割',
      mobile: '移动端周期筛选胶囊 + 紧凑指标卡、迷你柱图与一键确认告警',
      interactions: '多周期数据切换、告警一键确认处理桌移同步'
    },
    bubble: {
      layout: '双栏主从社交聊天布局（左圆头像会话列表 + 右全高气泡聊天室与底部胶囊输入条）',
      visual: '18-20px 柔和圆角、非对称对话气泡、圆形头像与全胶囊输入按钮',
      mobile: '移动端气泡聊天室、会话列表与成员页',
      interactions: '频道切换、表情点赞计数、桌移双向实时发消息'
    },
    bento: {
      layout: '顶部导航与快捷记账栏 + 不对称 Bento 卡片网格（左几何光影余额主卡与流水表 + 右堆叠预算进度卡与快捷按钮）',
      visual: '18-20px 轻奢圆角卡片、柔和层级阴影、加粗进度条与等宽金额正负语义色',
      mobile: '移动端资产横幅卡、流水列表与预算进度条',
      interactions: '收支筛选、录入账单与快捷消费按钮实时同步'
    },
    terminal: {
      layout: '44px 左侧图标活动栏 + 176px 折叠文件树 + 顶部高亮指示线代码标签 + 语法高亮代码区 + 齐平底部终端/问题分屏',
      visual: '0-2px 硬朗直角、全等宽字体、代码行号高亮与高辨识终端日志区',
      mobile: '移动端 CI 构建状态、代码审阅与日志流',
      interactions: '目录折叠、文件切换、分支下拉选择与构建加载态按钮'
    },
    brutal: {
      layout: '顶部商城导航（搜索 + 排序）+ 左品类复选/价格滑块/规格单选侧栏 + 双列商品网格 + 底部吸底结算条',
      visual: '2px 粗描边 + 3px 硬偏移阴影（Neo-Brutalism）、4px 利落圆角与高对比价签',
      mobile: '移动端精选商品卡片流 + 购物袋数量步进器',
      interactions: '多选过滤、价格滑块、排序下拉、数量步进器与购物车总额实时联动'
    },
    studio: {
      layout: '满屏无限点阵画布 + 顶部缩放药丸 HUD + 左侧悬浮图层卡片 + 右侧悬浮参数检查器',
      visual: '半透明悬浮工具浮层（HUD）、点阵工作区背景与实时响应的中心组件画板',
      mobile: '移动端真机原型镜像、参数令牌表与图层开关',
      interactions: '图层显隐/锁定、圆角/不透明度滑块、填充风格与投影开关实时同步'
    },
    organic: {
      layout: '去侧栏、顶部健康体征条 + 居中引导式三步向导流程（选科室单选卡 → 日历网格与时段单选 → 电子凭证）',
      visual: '22px 温暖大圆角无框柔卡、全胶囊按钮/日历格/步骤条、温和低压力视觉节奏',
      mobile: '移动端电子就诊凭条卡、体征概览与用药开关',
      interactions: '步骤向导切换、日历日期选择、含约满禁用态的时段单选与确认同步'
    },
    enterprise: {
      layout: '经典企业后台双栏（左导航 + 右面包屑页头 + 全宽斑马纹数据表格/全状态校验表单 + 底部四态告警条矩阵）',
      visual: '4px 结构化圆角、清晰表头层级、规范的默认/成功/警告/错误/禁用全态样式',
      mobile: '移动端待审批卡片（同意/驳回）、四态横幅与校验表单',
      interactions: '表格正常/骨架屏/空态/异常重试四态切换、批量勾选审批与表单状态展示'
    },
    tactile: {
      layout: '去传统侧栏触控面板：顶部场景药丸条 + 左巨型发光温控表盘与 26px 粗触控亮度滑块 + 右 2×2 大设备开关卡片 + 底部房间 Dock',
      visual: '22px 大圆角实体触控瓷砖、内高光质感阴影、高辨识环形温控表盘',
      mobile: '移动端场景胶囊、2×2 设备开关网格与温控表盘遥控',
      interactions: '设备开关切换、场景联动、温度步进调节与粗滑块亮度调节'
    }
  };

  function copyTextReliable(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    return new Promise((resolve) => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      ta.remove();
      resolve();
    });
  }

  function readThemeCssLines(themeObj, allowOverrides) {
    const tokenKeys = [
      '--bg', '--stage-bg', '--surface', '--surface-2', '--surface-3',
      '--text', '--text-2', '--muted', '--border', '--border-strong',
      '--primary', '--primary-hover', '--primary-fg', '--primary-soft',
      '--success', '--success-soft', '--warning', '--warning-soft',
      '--danger', '--danger-soft', '--info', '--info-soft'
    ];
    const extraBrandKeys = ['--slack-sb', '--slack-rail', '--slack-sb-active', '--tg-out', '--tg-out-text', '--gh-tab-accent'];
    const probe = document.createElement('div');
    probe.style.display = 'none';
    probe.setAttribute('data-theme', themeObj.id);
    if (allowOverrides && customOverrides[themeObj.id]) {
      const map = customOverrides[themeObj.id];
      TUNER_TOKENS.forEach((tok) => {
        if (map[tok.key]) applyTokenOverrideToStyle(probe.style, tok, map[tok.key], themeObj.group === 'dark');
      });
    }
    document.body.appendChild(probe);
    const cs = getComputedStyle(probe);
    const lines = [];
    tokenKeys.forEach((k) => {
      const v = cs.getPropertyValue(k).trim();
      if (v) lines.push(`  ${k}: ${v};`);
    });
    extraBrandKeys.forEach((k) => {
      const v = cs.getPropertyValue(k).trim();
      if (v) lines.push(`  ${k}: ${v};`);
    });
    probe.remove();
    return lines;
  }

  function buildAgentPrompt() {
    const app = getActiveApp();
    if (!app) return '';
    const currentTheme = getThemeObj();
    const spec = STYLE_SPECS[app.styleId] || STYLE_SPECS.minimal;
    const isShowcase = Boolean(app.nativeThemes);
    const pair = getActiveThemePair(app);
    const defaultModeLabel = currentTheme.group === 'dark' ? '深色模式 (Dark)' : '浅色模式 (Light)';

    const lightLines = readThemeCssLines(pair.light, !isShowcase);
    const darkLines = readThemeCssLines(pair.dark, !isShowcase);

    const lightMods = (!isShowcase && customOverrides[pair.light.id]) ? Object.keys(customOverrides[pair.light.id]) : [];
    const darkMods = (!isShowcase && customOverrides[pair.dark.id]) ? Object.keys(customOverrides[pair.dark.id]) : [];

    return [
      `# UI 设计与前端开发参考规范（浅色 + 深色双模式）`,
      ``,
      `请严格参考以下已选定的界面风格、布局结构与双模式色彩令牌进行开发：`,
      ``,
      `## 1. 目标设计原型`,
      `- **设计风格**：${app.styleName}（参考样板：${app.name} / ${app.engName}）`,
      `- **软件类型**：${app.category}${isShowcase ? '（口碑软件高还原样板，UI 风格、色彩与布局结构需与真实参考软件保持 90% 以上相似度）' : ''}`,
      `- **默认展示模式**：${defaultModeLabel}（需同时支持浅色 / 深色模式一键切换）`,
      `- **☀️ 已选浅色配色**：${pair.light.fullName}${lightMods.length ? `（已微调 ${lightMods.length} 项：${lightMods.join(', ')}）` : ''}`,
      `- **🌙 已选深色配色**：${pair.dark.fullName}${darkMods.length ? `（已微调 ${darkMods.length} 项：${darkMods.join(', ')}）` : ''}`,
      ``,
      `## 2. 布局结构与视觉风格要求`,
      `- **桌面端布局结构**：${spec.layout}`,
      `- **视觉语言与细节**：${spec.visual}`,
      `- **移动端适配形态**：${spec.mobile}`,
      `- **核心交互特征**：${spec.interactions}`,
      ``,
      `## 3. 双模式色彩语义令牌（直接使用以下 CSS 变量）`,
      '```css',
      `/* ☀️ 浅色模式：${pair.light.fullName} */`,
      ':root, [data-theme="light"] {',
      ...lightLines,
      '}',
      '',
      `/* 🌙 深色模式：${pair.dark.fullName} */`,
      '[data-theme="dark"] {',
      ...darkLines,
      '}',
      '```',
      ``,
      `## 4. 实现约束`,
      `- 使用 \`data-theme="light"\` / \`data-theme="dark"\` 切换上述两套 CSS 变量，默认启用 **${defaultModeLabel}**，禁止硬编码杂色。`,
      `- 保持清晰的排版字号层级、等宽数字对齐（tabular-nums）以及完整的交互状态（hover / active / focus / disabled）。`,
      `- 避免高饱和刺眼荧光绿与杂乱重阴影，保持整体克制、高完成度的产品级质感。`,
      ``,
      `---`,
      `> **我的具体业务需求**：[在此补充你要开发的功能、页面与数据内容]`
    ].join('\n');
  }

  let copyResetTimer = null;
  copyAgentPromptBtn?.addEventListener('click', () => {
    const promptText = buildAgentPrompt();
    if (!promptText) return;
    copyTextReliable(promptText).then(() => {
      const app = getActiveApp();
      const pair = getActiveThemePair(app);
      copyAgentPromptBtn.classList.add('is-copied');
      copyAgentPromptBtn.innerHTML = '<span>✓</span><span>已复制双模式</span>';
      clearTimeout(copyResetTimer);
      copyResetTimer = setTimeout(() => {
        copyAgentPromptBtn.classList.remove('is-copied');
        copyAgentPromptBtn.innerHTML = '<span>📋</span><span>复制 Agent 提示词</span>';
      }, 1800);
      appToast(`已复制双模式提示词（☀️ ${pair.light.name} + 🌙 ${pair.dark.name}）`);
    });
  });

  // In-Phone Sheet
  function openSheet(html, onBind) {
    mSheetContent.innerHTML = html;
    if (typeof onBind === 'function') onBind(mSheetContent);
    mSheetBg.classList.add('is-open');
    mSheet.classList.add('is-open');
  }
  function closeSheet() {
    mSheetBg.classList.remove('is-open');
    mSheet.classList.remove('is-open');
  }
  mSheetBg.addEventListener('click', closeSheet);

  // Command Modal (⌘K Quick Theme Switcher)
  function closeModal() {
    modalBg.classList.remove('is-open');
  }
  function openCmdModal() {
    closeThemePopover();
    const app = getActiveApp();
    const pair = getAppNativePair(app);
    if (pair) {
      modalBox.classList.remove('is-wide');
      modalBox.innerHTML = `
        <div style="padding:12px 14px;border-bottom:1px solid var(--border);font-size:12.5px;font-weight:700;">⌘K 切换原生浅色 / 深色模式</div>
        <div style="padding:8px;display:flex;flex-direction:column;gap:4px;">
          ${pair.map((t) => `
            <button class="btn btn-ghost" style="justify-content:space-between;" data-cmd-t="${t.id}" type="button">
              <span style="display:inline-flex;align-items:center;gap:8px;"><span class="t-swatch" style="background:${t.swatch}"></span><span>${t.fullName}</span></span>
              ${t.id === activeTheme ? '<span class="tp-check">✓ 当前</span>' : ''}
            </button>
          `).join('')}
        </div>
      `;
    } else {
      modalBox.classList.add('is-wide');
      const renderCmdCol = (title, list, pairedId) => `
        <div class="tp-col">
          <div class="tp-col-head"><span>${title}</span><span>${list.length} 套</span></div>
          ${list.map((t) => `
            <button class="tp-option ${t.id === pairedId ? 'is-paired' : ''} ${t.id === activeTheme ? 'is-active' : ''}" data-cmd-t="${t.id}" type="button">
              <span class="t-swatch" style="background:${t.swatch}"></span>
              <span class="tp-info"><div class="tp-name">${t.name}</div><div class="tp-desc">${t.fullName}</div></span>
              ${t.id === activeTheme ? '<span class="tp-check">✓ 当前</span>' : (t.id === pairedId ? '<span class="tp-check">✓ 配对</span>' : '')}
            </button>
          `).join('')}
        </div>
      `;
      modalBox.innerHTML = `
        <div style="padding:12px 14px;border-bottom:1px solid var(--border);font-size:12.5px;font-weight:700;">⌘K 快速切换与配对主题（1 浅 + 1 深）</div>
        <div style="padding:10px;" class="tp-cols">
          ${renderCmdCol('☀️ 浅色主题', lights, selectedLightTheme)}
          ${renderCmdCol('🌙 深色主题', darks, selectedDarkTheme)}
        </div>
      `;
    }
    modalBox.querySelectorAll('[data-cmd-t]').forEach((b) => {
      b.addEventListener('click', () => {
        applyTheme(b.dataset.cmdT);
        closeModal();
      });
    });
    modalBg.classList.add('is-open');
  }
  modalBg.addEventListener('click', (e) => { if (e.target === modalBg) closeModal(); });
  themePopover?.addEventListener('click', (e) => e.stopPropagation());
  document.addEventListener('click', (e) => {
    if (themePopoverOpen && themePickerWrap && !themePickerWrap.contains(e.target)) {
      closeThemePopover();
    }
  });

  // Render Homepage Category Filters & Software Cards
  function renderHomeFilters() {
    homeFilters.innerHTML = APP_GROUPS.map((g) => {
      const count = g.id === 'all' ? APPS.length : APPS.filter((a) => a.group === g.id).length;
      return `
        <button class="filter-chip ${activeGroup === g.id ? 'is-active' : ''}" data-group="${g.id}" type="button">
          <span>${g.label}</span>
          <span class="filter-count">${count}</span>
        </button>
      `;
    }).join('');
    homeFilters.querySelectorAll('[data-group]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeGroup = btn.dataset.group;
        renderHomeFilters();
        renderHomeCards();
      });
    });
  }

  function renderHomeCards() {
    const list = activeGroup === 'all' ? APPS : APPS.filter((a) => a.group === activeGroup);
    appGrid.innerHTML = list.map((app) => `
      <button class="app-card" data-open-app="${app.id}" data-app-style="${app.styleId || 'minimal'}" type="button" style="--card-accent:${app.accent};">
        <div class="app-card-preview">
          <span class="card-style-badge">${app.styleName || '极简风'}</span>
          ${app.previewHtml}
        </div>
        <div class="app-card-body">
          <div class="app-card-top">
            <div class="app-card-title-wrap">
              <span class="app-card-icon">${app.icon}</span>
              <div>
                <div class="app-card-name">${app.name}</div>
                <div class="app-card-en">${app.engName}</div>
              </div>
            </div>
            <span class="badge b-primary">${app.category}</span>
          </div>
          <p class="app-card-desc">${app.desc}</p>
          <div class="app-card-footer">
            <div class="app-card-tags">
              ${app.nativeThemes ? `<span class="native-dots" title="含软件原生浅色 & 深色模式"><span class="native-dot" style="background:${app.nativeThemes.light.preview[0]};"></span><span class="native-dot" style="background:${app.nativeThemes.dark.preview[0]};"></span><span class="native-dot" style="background:${app.nativeThemes[app.defaultNative || 'dark'].swatch};"></span></span>` : ''}
              ${app.tags.map((tg) => `<span class="app-tag">${tg}</span>`).join('')}
            </div>
            <span class="app-card-cta">选择配色 →</span>
          </div>
        </div>
      </button>
    `).join('');

    appGrid.querySelectorAll('[data-open-app]').forEach((card) => {
      card.addEventListener('click', () => enterApp(card.dataset.openApp));
    });
  }

  // Render Active Software in Dual-Screen Detail View
  function renderActiveApp() {
    const app = APPS.find((a) => a.id === activeAppId);
    if (!app) return;

    const styleId = app.styleId || 'minimal';
    desktopEl.setAttribute('data-app-style', styleId);
    if (phoneScreenEl) phoneScreenEl.setAttribute('data-app-style', styleId);

    document.getElementById('detailAppIcon').textContent = app.icon;
    document.getElementById('detailAppName').textContent = app.name;
    document.getElementById('detailAppSub').textContent = `${app.category} · ${app.styleName || '极简风'} · 桌移同屏`;
    mThemeTag.textContent = getThemeObj().name;

    app.render({
      desktopEl,
      mobileBodyEl,
      mobileTabEl,
      theme: getThemeObj(),
      toast: appToast,
      openSheet,
      closeSheet,
      rerender: renderActiveApp,
      setMobileHeader: (title, sub) => {
        mHeaderTitle.textContent = title;
        mHeaderSub.textContent = sub;
      },
      setFab: (visible, onClick) => {
        mobileFab.classList.toggle('is-hidden', !visible);
        fabHandler = visible ? onClick : null;
      }
    });

    desktopEl.querySelectorAll('[data-open-cmd]').forEach((btn) => {
      btn.addEventListener('click', openCmdModal);
    });
  }

  mobileFab.addEventListener('click', () => {
    if (typeof fabHandler === 'function') fabHandler();
  });

  // Navigation: Home <-> Software Detail View
  function showHome(pushHash = true) {
    activeAppId = null;
    closeThemePopover();
    closeSheet();
    closeModal();
    if (!THEMES.some((t) => t.id === activeTheme)) {
      applyTheme(lastGlobalTheme, true);
    }
    homeBarLeft.classList.remove('is-hidden');
    detailBarLeft.classList.add('is-hidden');
    detailBarRight.classList.add('is-hidden');
    homeView.classList.remove('is-hidden');
    detailView.classList.add('is-hidden');
    requestAnimationFrame(() => { homeView.scrollTop = savedHomeScrollTop; });
    if (pushHash && location.hash) history.pushState(null, '', '#');
  }

  function enterApp(id, pushHash = true) {
    const app = APPS.find((a) => a.id === id);
    if (!app) return showHome(false);
    if (!activeAppId) savedHomeScrollTop = homeView.scrollTop;
    activeAppId = app.id;
    closeThemePopover();
    closeSheet();
    homeBarLeft.classList.add('is-hidden');
    detailBarLeft.classList.remove('is-hidden');
    detailBarRight.classList.remove('is-hidden');
    homeView.classList.add('is-hidden');
    detailView.classList.remove('is-hidden');
    if (colorTuner) colorTuner.classList.toggle('is-hidden', Boolean(app.nativeThemes));
    const targetTheme = app.nativeThemes
      ? app.nativeThemes[app.defaultNative || 'dark'].id
      : lastGlobalTheme;
    renderThemeBar();
    applyTheme(targetTheme, true);
    if (pushHash && location.hash !== `#app/${app.id}`) {
      history.pushState(null, '', `#app/${app.id}`);
    }
  }

  document.getElementById('backHomeBtn').addEventListener('click', () => showHome(true));

  function syncFromHash() {
    const m = location.hash.match(/^#app\/([a-z0-9-]+)$/i);
    if (m && APPS.some((a) => a.id === m[1])) {
      enterApp(m[1], false);
    } else {
      showHome(false);
    }
  }
  window.addEventListener('hashchange', syncFromHash);

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && activeAppId) {
      e.preventDefault();
      openCmdModal();
    }
    if (e.key === 'Escape') {
      if (themePopoverOpen) return closeThemePopover();
      if (modalBg.classList.contains('is-open')) return closeModal();
      if (mSheet.classList.contains('is-open')) return closeSheet();
      const tag = (document.activeElement?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') {
        document.activeElement.blur();
        return;
      }
      if (activeAppId) showHome(true);
    }
  });

  // Init
  renderThemeBar();
  renderHomeFilters();
  renderHomeCards();
  applyTheme(activeTheme, true);
  syncFromHash();
})();
