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
      copyAgentPromptBtn.title = `复制设计语言与双模式配色提示词（不含布局 · 浅：${pair.light.name} + 深：${pair.dark.name}）`;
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

  // Pure Visual Design Language Specs for All 32 Styles (Design Language Only — No Layout Constraints)
  const STYLE_SPECS = {
    linear: {
      visual: '极低噪声的静谧灰阶层次、1px 极细发丝分割线、几乎无厚重阴影，以克制对比度突出内容',
      shape: '6-8px 精细小圆角、紧凑利落的间距与高效率信息密度',
      typography: '无衬线紧凑微字号层级、清晰标题与次级灰阶反差、等宽编号与数字对齐（tabular-nums）',
      controls: '轻量悬停底色、精致状态圆点与信号柱图标、低调键帽提示与克制聚焦高亮'
    },
    arc: {
      visual: '大圆角画框质感、柔和渐变氛围底色、半透明磨砂控件与细腻轻投影',
      shape: '12-16px 舒展大圆角、轻盈呼吸留白与包裹感强烈的层次边界',
      typography: '现代圆润无衬线字体、温和层级对比、清晰但不尖锐的文字反差',
      controls: '磨砂半透明按钮与胶囊控件、柔和选中高亮、流畅轻快的微动效反馈'
    },
    raycast: {
      visual: '高通透毛玻璃表面（backdrop-filter blur）、1px 细腻内描边、深邃轻悬浮阴影',
      shape: '10-12px 精致圆角、紧凑有序的列表节奏、圆角方形彩色图标容器',
      typography: '利落系统无衬线字体、高辨识高亮文本、等宽快捷键标识',
      controls: '醒目行选中高亮条、精细键帽（kbd）视觉反馈、干脆迅速的交互响应'
    },
    stripe: {
      visual: '冷静克制的金融级视觉秩序、清晰 1px 网格线条、极净白/深蓝灰底与低饱和可信赖蓝紫强调',
      shape: '6-8px 规整圆角、严谨对齐的留白比例、轻薄层次投影',
      typography: '精密现代无衬线字体、强数字可读性、等宽金额与百分比对齐（tabular-nums）',
      controls: '精准描边按钮、清晰语义状态胶囊、克制的高亮曲线与数据指示点'
    },
    things: {
      visual: 'Apple 设计奖级大留白纯净纸感、极轻柔和投影、零多余装饰的克制质感',
      shape: '8-10px 温和圆角、4px 圆角方形勾选框、舒展宽松的呼吸间距',
      typography: '清爽无衬线系统字体、轻重分明的标题与淡灰辅助文字',
      controls: '细腻原位高亮卡片、圆环进度图标、清爽克制的蓝/金/红语义点缀'
    },
    cron: {
      visual: '精密低噪声网格质感、半透明浅色色块配 3px 左竖强调线、高辨识朱红点缀',
      shape: '6-8px 利落圆角、严谨对齐的紧凑节奏与清晰边界',
      typography: '极简无衬线字阶、紧凑时间标签与等宽数字对齐（tabular-nums）',
      controls: '精致圆形高亮徽标、半透明强调块、清爽复选与轻量悬停态'
    },
    figma: {
      visual: '专业中性灰工具质感、低干扰低饱和背景衬托高辨识强调色与紫色组件标识',
      shape: '4-6px 精准小圆角、极高信息密度与紧凑对齐的控件尺寸',
      typography: '极小精细无衬线字号（11-12px 级）、清晰等宽数值与单位排版',
      controls: '锐利蓝色选中描边、紧凑微调数值输入框、高对比激活态图标按钮'
    },
    notion: {
      visual: '无边界纸感文档美学、暖炭墨色文字、极浅灰底块与低饱和粉彩标签',
      shape: '4-6px 极简微圆角、自然松弛的文档留白与轻量分隔线',
      typography: '易读无衬线正文搭配清晰标题层级、柔和次级灰阶与小巧类型图标',
      controls: '无边框悬停浅灰底按钮、柔和色块标签（Tag）、轻巧的折叠与勾选交互'
    },
    spotify: {
      visual: '深邃底色衬托圆角内容卡片、柔和环境光渐变点缀、低眩光哑光松绿强调色',
      shape: '8-12px 圆角卡片、全胶囊主按钮与圆形播放控件、舒展间距',
      typography: '饱满有力的大字重标题搭配柔和浅灰副标题、清晰等宽时长数字',
      controls: '醒目圆形主操作按钮、细腻细进度条与悬停圆点、克制高亮选中态'
    },
    discord: {
      visual: '三阶递进灰底自然区分层次、零多余重边框、高辨识 Blurple 紫蓝与清晰角色语义色',
      shape: '8px 控件圆角与圆形头像、紧凑饱满的社区交互密度',
      typography: '高可读现代无衬线字体、明确用户名与时间戳层级、清晰全大写微分类抬头',
      controls: '饱满主色填充按钮、圆润消息输入与胶囊徽章、清晰的在线状态圆点'
    },
    apple: {
      visual: 'Apple HIG 极净通透材质、半透明磨砂层、柔和封面投影与招牌苹果红强调',
      shape: '10-14px 优雅圆角、充裕留白与大画幅视觉比例',
      typography: '大号加粗无衬线标题、清爽细腻的二级灰文字与精准字距',
      controls: '通透磨砂控件、细线进度指示、柔和缩放与高亮悬停反馈'
    },
    craft: {
      visual: 'Apple 设计奖级温润触感白卡、细腻顶部色条装饰、柔和轻投影与温润纸面质感',
      shape: '12-14px 柔和圆角、宽松优雅的卡片呼吸间距',
      typography: '支持 Sans / Serif / Mono 清晰切换的阅读级排版、舒适行高与温润墨色',
      controls: '实体感浮卡选中态、柔和底色切换控件、安静克制的微交互反馈'
    },
    slack: {
      visual: '高辨识品牌色表面与极净内容区明暗分区、深色下柔和暗茄灰阶、清晰视觉焦点',
      shape: '6-8px 规整圆角、紧凑高效的沟通密度与清晰细描边',
      typography: '扎实加粗无衬线字重、清晰发信人与正文反差、紧凑时间与标签',
      controls: '柔和圆角工具图标、清爽未读加粗提示与轻量表情回应胶囊'
    },
    telegram: {
      visual: '轻快通透的蓝白/午夜蓝气质、微妙柔和底纹层次、零冗余装饰的清爽感',
      shape: '12-16px 圆润非对称气泡圆角、圆形头像与流畅间距',
      typography: '轻盈清晰无衬线字体、紧凑内置时间戳与高辨识双钩状态标记',
      controls: '整行品牌色高亮选中态、圆润未读计数角标、利落轻快的输入与发送反馈'
    },
    obsidian: {
      visual: '紧凑沉稳的知识库面板质感、1px 清晰边界、醒目晶紫强调与双链高亮',
      shape: '6-8px 克制圆角、高信息密度与清晰分区线条',
      typography: '清晰正文与等宽 Markdown 语法混排、带下划线的链接视觉辨识',
      controls: '轻量图标按钮、高亮节点连线视觉、克制的悬停与聚焦描边'
    },
    vercel: {
      visual: '极简高对比纯粹黑白单色瑞士风格、1px 精准细描边、零冗余色彩干扰',
      shape: '6-8px 利落圆角、严谨网格间距与留白秩序',
      typography: '锐利无衬线大标题配合全等宽技术参数与状态标识',
      controls: '高对比黑白反色主按钮、精致底线指示标签、克制语义状态小圆点'
    },
    github: {
      visual: 'Primer 经典工程美学、清晰 1px 边界框、柔和低饱和红绿差异高亮底色',
      shape: '6px 规整圆角、严谨清晰的组件边框与信息密度',
      typography: '标准无衬线界面文本与高可读等宽代码块严格区分',
      controls: '经典灰底描边按钮、带计数徽标的复合按钮、醒目底线标签与清晰状态徽章'
    },
    cursor: {
      visual: '低噪声暗/浅现代灰阶、细腻 1px 分割线、清晰聚焦蓝高亮与柔和差异着色',
      shape: '6-8px 利落圆角、高密度技术信息与舒适代码呼吸感',
      typography: '全等宽代码字体搭配清爽无衬线对话文本、清晰语法与上下文标签',
      controls: '紧凑内联操作胶囊、上下文 @标签徽标、低干扰高效率悬停反馈'
    },
    bear: {
      visual: '优雅纯净的纸感写作美学、柔和渐进灰阶层次、招牌绯红克制点缀',
      shape: '6-8px 温和圆角、左竖强调色条、宽裕舒展的阅读留白',
      typography: '温润易读的写作级字体排版、醒目强调色标题符号与精致标签胶囊',
      controls: '无多余重边框的轻盈列表、柔和选中底色与精致标签筛选质感'
    },
    finder: {
      visual: '原生 macOS 通透浅/深灰材质、清爽细分隔线、经典系统蓝选中高亮',
      shape: '6-10px 原生柔和圆角、均衡舒适的间距与层级秩序',
      typography: '标准系统无衬线清晰字阶、温和次级元信息灰阶',
      controls: '经典系统蓝填充选中态、彩色圆点标签、紧凑清爽的分段视图切换器'
    },
    minimal: {
      visual: '现代克制极简美学、干净 1px 细描边、柔和选中浅底色与清爽留白',
      shape: '8-10px 适中通用圆角、均衡舒适的现代桌面与移动间距',
      typography: '清晰无衬线字号层级、明确主次文字灰阶与等宽数字对齐',
      controls: '简洁填充主按钮、柔和描边次级按钮、清晰悬停与焦点环状态'
    },
    editorial: {
      visual: '温暖纸感编辑美学、无重边框呼吸感、斜体左竖线引用与细腻底部分隔线',
      shape: '8-10px 柔和圆角、宽裕优雅的段落与块间距',
      typography: '衬线大标题与清爽正文混排、舒适长文行高与克制墨色对比',
      controls: '低干扰文字链接与幽灵按钮、柔和底色徽章与轻量勾选质感'
    },
    glass: {
      visual: '半透明毛玻璃卡片（backdrop-filter blur）、柔和环境光晕底色与通透内描边',
      shape: '18-22px 饱满大圆角、全胶囊按钮与轻盈漂浮层次感',
      typography: '现代饱满无衬线字体、高对比亮文字搭配柔和半透明副文字',
      controls: '全胶囊磨砂按钮、光晕聚焦态与顺滑细腻的进度条视觉'
    },
    swiss: {
      visual: '瑞士国际主义网格美学、1px 精准直角线条切割、极简零冗余装饰',
      shape: '0-2px 锐利直角、高密度严谨网格对齐与强秩序感',
      typography: '全大写微字号字距抬头、高密度等宽数据与醒目数字层级',
      controls: '利落直角按钮与分段器、清晰单色或语义色状态标点'
    },
    bubble: {
      visual: '亲和轻快的社交气泡美学、柔和圆润表面层次、低压力高亲和力色调',
      shape: '16-20px 柔和圆角、非对称圆润气泡、圆形头像与全胶囊输入控件',
      typography: '友好清晰无衬线字体、轻松明快的正文与淡灰辅助时间',
      controls: '全胶囊主按钮、圆润气泡交互反馈与轻巧计数徽标'
    },
    bento: {
      visual: '现代轻奢 Bento 质感、微光影层次卡片、细腻柔和阴影与清晰语义正负色',
      shape: '16-20px 饱满圆角卡片、均衡呼吸感间距与模块化质感',
      typography: '醒目加粗数字主标题、等宽金额对齐（tabular-nums）与清晰副标',
      controls: '饱满圆润操作按钮、加粗质感进度条与高辨识收支语义标签'
    },
    terminal: {
      visual: '硬朗极客终端美学、零冗余圆角、高对比等宽文本与清晰语义状态高亮',
      shape: '0-2px 锐利硬朗直角、高密度紧凑边界与精确 1px 分隔线',
      typography: '全等宽编程字体为主、清晰行号灰阶与高亮状态词',
      controls: '硬朗高亮指示线标签、简洁方正按钮与干脆利落的聚焦态'
    },
    brutal: {
      visual: '新粗野主义（Neo-Brutalism）高对比美学、2px 实心粗描边与 3px 硬偏移阴影',
      shape: '3-4px 利落硬朗圆角、块面感强、高辨识醒目标签',
      typography: '高字重醒目标题、强烈对比价格/数字排版与紧凑全大写标签',
      controls: '粗描边硬投影按钮（按压位移动效）、高对比选中态与醒目步进器'
    },
    studio: {
      visual: '专业创作工具视觉语言、点阵质感底面、半透明悬浮 HUD 工具表面与清晰轻阴影',
      shape: '8-12px 精致圆角、紧凑参数控件与清晰视觉焦点分层',
      typography: '精细小号无衬线标签配合等宽参数数值与单位',
      controls: '悬浮药丸工具条、精密滑块与即时视觉反馈开关'
    },
    organic: {
      visual: '柔和无压力的自然有机美学、无重边框柔光卡片、温和低刺激色调',
      shape: '20-22px 温暖大圆角、全胶囊按钮与舒展放松的留白节奏',
      typography: '圆润温和的无衬线字阶、宽松行高与低疲劳阅读对比',
      controls: '全胶囊柔和交互按钮、圆润状态标与友好无压迫感的禁用态'
    },
    enterprise: {
      visual: '严谨规范的企业级设计系统、清晰结构边界、柔和斑马纹与完备语义色体系',
      shape: '4px 结构化规整圆角、稳重清晰的信息层级与表单对齐',
      typography: '高可读标准无衬线字体、全大写微表头与清晰校验辅助文字',
      controls: '规范的默认/悬停/激活/成功/警告/错误/禁用全状态控件视觉'
    },
    tactile: {
      visual: '实体触控拟物质感、内高光微立体阴影、发光强调指示与温暖材质层次',
      shape: '20-22px 饱满圆角大瓷砖、粗厚触控滑块与高辨识环形仪表',
      typography: '清晰大号可读状态字、等宽数值读数与简洁辅助描述',
      controls: '高触控反馈大开关卡片、发光高亮激活态与粗厚直觉滑块'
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
      `# UI 设计语言与双模式配色规范（仅约束视觉语言，不含页面布局）`,
      ``,
      `请遵循以下**视觉设计语言与浅/深双模式色彩令牌**进行前端界面开发（页面信息架构、导航形态与布局结构请完全依据下方业务需求自主设计，无需照搬参考软件的布局）：`,
      ``,
      `## 1. 设计语言定位`,
      `- **设计语言风格**：${app.styleName}（视觉气质参考：${app.name} / ${app.engName}）`,
      `- **默认展示模式**：${defaultModeLabel}（需同时支持浅色 / 深色模式一键切换）`,
      `- **☀️ 已选浅色配色**：${pair.light.fullName}${lightMods.length ? `（已微调 ${lightMods.length} 项：${lightMods.join(', ')}）` : ''}`,
      `- **🌙 已选深色配色**：${pair.dark.fullName}${darkMods.length ? `（已微调 ${darkMods.length} 项：${darkMods.join(', ')}）` : ''}`,
      ``,
      `## 2. 视觉设计语言要素`,
      `- **表面材质与层次**：${spec.visual}`,
      `- **圆角、比例与密度**：${spec.shape}`,
      `- **字体与排版语言**：${spec.typography}`,
      `- **控件质感与状态反馈**：${spec.controls}`,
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
      `- **仅复用设计语言**：页面结构、导航组织与交互流程完全服从目标业务，不套用参考软件的固定布局。`,
      `- **严格使用语义令牌**：通过 \`data-theme="light"\` / \`data-theme="dark"\` 切换上述两套 CSS 变量，默认启用 **${defaultModeLabel}**，禁止硬编码杂色。`,
      `- **细节完成度**：保持统一的圆角尺度、清晰的字重与字号层级、等宽数字对齐（tabular-nums）以及完整的 hover / active / focus / disabled 状态。`,
      `- **克制审美**：避免高饱和刺眼荧光绿与杂乱重阴影，保持克制、统一的产品级质感。`,
      ``,
      `---`,
      `> **我的具体业务需求与页面功能**：[在此补充你要开发的页面、布局与功能]`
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
      appToast(`已复制设计语言提示词（☀️ ${pair.light.name} + 🌙 ${pair.dark.name}）`);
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
