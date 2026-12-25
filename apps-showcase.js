(function () {
  const { esc } = window.__APP_HELPERS__;

  const TL = '<span class="tl-row"><span class="tl-dot tl-r"></span><span class="tl-dot tl-y"></span><span class="tl-dot tl-g"></span></span>';

  /* ============================================================
     13. Linear — 90%+ Authentic Issue Tracker
     ============================================================ */
  const linearState = {
    view: 'active',
    selectedId: 'LIN-248',
    mtab: 'issues',
    issues: [
      { id: 'LIN-248', title: '统一深浅双模式 1px 发丝分割线透明度', status: 'in_progress', pri: 'hi', priLbl: 'Urgent', label: 'Design', dot: '#5E6AD2', assignee: '林', cycle: 'Cycle 14', desc: '核对 Linear 深色与浅色模式下主面板边框、悬浮态与侧栏层级对比。' },
      { id: 'LIN-251', title: '支持键盘 J/K 切换议题与 C 快捷新建弹窗', status: 'in_progress', pri: 'med', priLbl: 'High', label: 'Frontend', dot: '#26B5CE', assignee: '周', cycle: 'Cycle 14', desc: '全键盘优先操作流，补齐快捷键提示键帽与焦环状态。' },
      { id: 'LIN-254', title: '优化 iOS 端议题详情页手势返回与安全区', status: 'todo', pri: 'hi', priLbl: 'High', label: 'Mobile', dot: '#EB5757', assignee: '沈', cycle: 'Cycle 14', desc: '检查 375px 窄屏下的状态圆点热区与标签换行表现。' },
      { id: 'LIN-240', title: '左侧局部调色栏接入原生浅/深模式独立记忆', status: 'done', pri: 'low', priLbl: 'Medium', label: 'System', dot: '#559477', assignee: '陈', cycle: 'Cycle 14', desc: '已完成 11 项色彩变量实时调色与一键重置功能。' }
    ]
  };

  function linStatus(st) {
    if (st === 'done') return '<span style="color:var(--primary);font-weight:800;">●</span>';
    if (st === 'in_progress') return '<span style="color:var(--warning);font-weight:800;">◐</span>';
    return '<span style="color:var(--muted);font-weight:800;">○</span>';
  }
  function linPriBars(p) {
    const h = p === 'hi' ? [4, 7, 10] : p === 'med' ? [4, 7, 3] : [4, 3, 3];
    return `<span class="lin-pri ${p === 'hi' ? 'p-hi' : ''}"><i style="height:${h[0]}px"></i><i style="height:${h[1]}px"></i><i style="height:${h[2]}px"></i></span>`;
  }

  function renderLinearApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, toast, rerender } = ctx;
    const sel = linearState.issues.find((x) => x.id === linearState.selectedId) || linearState.issues[0];
    const groups = [
      { key: 'in_progress', title: 'In Progress', items: linearState.issues.filter((i) => i.status === 'in_progress') },
      { key: 'todo', title: 'Todo', items: linearState.issues.filter((i) => i.status === 'todo') },
      { key: 'done', title: 'Done', items: linearState.issues.filter((i) => i.status === 'done') }
    ];
    const donePct = Math.round((linearState.issues.filter((i) => i.status === 'done').length / linearState.issues.length) * 100);
    const cycleStatus = (id) => {
      const it = linearState.issues.find((x) => x.id === id);
      if (!it) return;
      it.status = it.status === 'todo' ? 'in_progress' : it.status === 'in_progress' ? 'done' : 'todo';
      toast(`${it.id} → ${it.status}`);
      rerender();
    };

    desktopEl.innerHTML = `
      <div class="lin-shell">
        <aside class="lin-sb">
          <div class="lin-sb-top">
            ${TL}
            <div style="display:flex;gap:4px;">
              <button class="btn btn-ghost btn-xs" data-open-cmd="1" type="button" style="padding:0 5px;height:22px;" title="命令面板">⌕</button>
              <button class="btn btn-ghost btn-xs" id="linAddBtn" type="button" style="padding:0 5px;height:22px;" title="新建议题">✎</button>
            </div>
          </div>
          <div class="lin-ws-btn">
            <span style="display:flex;align-items:center;gap:6px;"><span style="width:18px;height:18px;border-radius:5px;background:var(--primary);color:var(--primary-fg);display:grid;place-items:center;font-size:10px;font-weight:900;">L</span><span>Linear Studio ▾</span></span>
          </div>
          <button class="lin-nav" data-lv="inbox" type="button"><span>📥 Inbox</span><span class="mono" style="font-size:10.5px;color:var(--muted);">2</span></button>
          <button class="lin-nav ${linearState.view === 'active' ? 'is-active' : ''}" data-lv="active" type="button"><span>◎ My Issues</span><span class="mono" style="font-size:10.5px;color:var(--muted);">${linearState.issues.length}</span></button>
          <div class="sb-section" style="padding:12px 6px 4px;">Your teams</div>
          <button class="lin-nav ${linearState.view === 'cycle' ? 'is-active' : ''}" data-lv="cycle" type="button"><span>◆ Core · Active</span></button>
          <button class="lin-nav" type="button"><span>◔ Cycle 14</span><span class="mono" style="font-size:10.5px;color:var(--primary);">${donePct}%</span></button>
          <button class="lin-nav" type="button"><span>▦ Projects</span></button>
          <button class="lin-nav" type="button"><span>▤ Views</span></button>
          <div style="margin-top:auto;padding:10px 8px;border-top:1px solid var(--border);display:flex;flex-direction:column;gap:5px;">
            <div style="display:flex;justify-content:space-between;font-size:10.5px;color:var(--muted);"><span>Cycle 14 Scope</span><span class="mono">${donePct}%</span></div>
            <div class="prog-track" style="height:4px;"><div class="prog-fill" style="width:${donePct}%;"></div></div>
          </div>
        </aside>
        <div class="lin-frame">
          <section class="lin-main">
            <div class="lin-topbar">
              <div style="display:flex;align-items:center;gap:8px;font-weight:650;">
                <span style="color:var(--primary);">◆</span>
                <span>Core</span>
                <span style="color:var(--muted);">›</span>
                <span>${linearState.view === 'cycle' ? 'Cycle 14' : 'Active issues'}</span>
              </div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-outline btn-xs" id="linAddBtn2" type="button">+ New issue <span class="lin-key mono">C</span></button>
              </div>
            </div>
            <div class="lin-subbar">
              <span>≡ Filter</span>
              <span>Display ▾</span>
            </div>
            <div style="flex:1;overflow-y:auto;overflow-x:hidden;">
              ${groups.map((g) => `
                <div class="lin-group-bar">
                  <span style="display:flex;align-items:center;gap:7px;">${linStatus(g.key)}<span>${g.title}</span><span class="mono" style="color:var(--muted);font-weight:500;">${g.items.length}</span></span>
                  <span style="color:var(--muted);">+</span>
                </div>
                ${g.items.map((it) => `
                  <div class="lin-row ${it.id === sel.id ? 'is-selected' : ''}" data-lid="${it.id}">
                    ${linPriBars(it.pri)}
                    <span class="mono" style="font-size:11px;color:var(--muted);width:54px;flex-shrink:0;">${it.id}</span>
                    <button class="btn btn-ghost btn-xs" data-lstat="${it.id}" type="button" style="padding:0 3px;height:20px;" title="点击流转状态">${linStatus(it.status)}</button>
                    <span style="flex:1;min-width:0;font-weight:550;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(it.title)}</span>
                    <span class="lin-label-pill"><span style="width:6px;height:6px;border-radius:50%;background:${it.dot};"></span>${it.label}</span>
                    <span class="chat-avatar" style="width:20px;height:20px;font-size:10px;border-radius:50%;">${it.assignee}</span>
                  </div>
                `).join('')}
              `).join('')}
            </div>
          </section>
          <aside class="lin-detail">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="mono" style="font-size:11.5px;color:var(--muted);">${sel.id}</span>
              <span class="lin-key mono">S 状态</span>
            </div>
            <div style="font-size:14.5px;font-weight:700;line-height:1.45;">${esc(sel.title)}</div>
            <p style="font-size:12px;color:var(--text-2);line-height:1.65;">${esc(sel.desc)}</p>
            <div style="border-top:1px solid var(--border);padding-top:10px;display:flex;flex-direction:column;gap:8px;font-size:11.5px;">
              <div style="display:flex;justify-content:space-between;"><span style="color:var(--muted);">Status</span><span>${linStatus(sel.status)} ${sel.status}</span></div>
              <div style="display:flex;justify-content:space-between;"><span style="color:var(--muted);">Priority</span><span>${sel.priLbl}</span></div>
              <div style="display:flex;justify-content:space-between;"><span style="color:var(--muted);">Label</span><span class="lin-label-pill"><span style="width:6px;height:6px;border-radius:50%;background:${sel.dot};"></span>${sel.label}</span></div>
              <div style="display:flex;justify-content:space-between;"><span style="color:var(--muted);">Cycle</span><span class="mono">${sel.cycle}</span></div>
            </div>
            <button class="btn btn-primary btn-sm" id="linAdvanceBtn" type="button" style="margin-top:auto;">流转下一状态</button>
          </aside>
        </div>
      </div>
    `;

    const addIssue = () => {
      const nid = `LIN-${255 + linearState.issues.length}`;
      linearState.issues.unshift({ id: nid, title: '新建 Linear 研发议题（点击圆点切换状态）', status: 'todo', pri: 'med', priLbl: 'High', label: 'UI', dot: '#5E6AD2', assignee: '我', cycle: 'Cycle 14', desc: '通过 Linear 样板创建的跨端同步议题。' });
      linearState.selectedId = nid;
      toast(`已创建 ${nid}`);
      rerender();
    };
    desktopEl.querySelectorAll('[data-lv]').forEach((b) => b.addEventListener('click', () => { linearState.view = b.dataset.lv; rerender(); }));
    desktopEl.querySelectorAll('[data-lid]').forEach((el) => el.addEventListener('click', (e) => { if (e.target.closest('[data-lstat]')) return; linearState.selectedId = el.dataset.lid; rerender(); }));
    desktopEl.querySelectorAll('[data-lstat]').forEach((b) => b.addEventListener('click', () => cycleStatus(b.dataset.lstat)));
    desktopEl.querySelector('#linAdvanceBtn')?.addEventListener('click', () => cycleStatus(sel.id));
    desktopEl.querySelector('#linAddBtn')?.addEventListener('click', addIssue);
    desktopEl.querySelector('#linAddBtn2')?.addEventListener('click', addIssue);

    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'issues', icon: '◆', label: 'Issues' },
      { id: 'cycle', icon: '◔', label: 'Cycle 14' },
      { id: 'inbox', icon: '📥', label: 'Inbox' }
    ].map((t) => `<button class="m-tab ${linearState.mtab === t.id ? 'is-active' : ''}" data-lmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-lmt]').forEach((b) => b.addEventListener('click', () => { linearState.mtab = b.dataset.lmt; rerender(); }));
    setFab(false);

    setMobileHeader('Core · Issues', `Cycle 14 · ${donePct}% 完成`);
    mobileBodyEl.innerHTML = `<div class="m-group">${linearState.issues.map((it) => `
      <div class="m-cell" data-mlstat="${it.id}" style="cursor:pointer;">
        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
          <span>${linStatus(it.status)}</span>
          <div style="min-width:0;"><div style="font-weight:600;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(it.title)}</div><div class="mono" style="font-size:10.5px;color:var(--muted);">${it.id} · ${it.label}</div></div>
        </div>
        ${linPriBars(it.pri)}
      </div>
    `).join('')}</div>`;
    mobileBodyEl.querySelectorAll('[data-mlstat]').forEach((el) => el.addEventListener('click', () => cycleStatus(el.dataset.mlstat)));
  }

  /* ============================================================
     14. Arc Browser — 90%+ Authentic Frameless Tinted Bezel + Inset Viewport
     ============================================================ */
  const arcState = {
    space: 'Work',
    activeTab: 'design',
    splitView: false,
    mtab: 'browse',
    tabs: [
      { id: 'design', icon: '🎨', title: 'Design Tokens 2026', url: 'design.qingzhou.app/tokens', summary: 'Arc 将传统浏览器顶栏彻底移除，用 8px 柔和彩色画框包裹圆角网页视口，左侧垂直侧栏集成了常用瓷砖与多空间切换。', bullets: ['无顶部标题栏，红黄绿与前进后退收进侧栏顶角', '3×1 磨砂常用站点瓷砖 + 置顶书签 + 今日标签', '支持一键左右双页分屏与底部 Space 空间切换'] },
      { id: 'docs', icon: '📚', title: 'Architecture Guide', url: 'docs.internal.dev/ui', summary: '梳理多模式语义色彩令牌，确保浅色与深色模式在桌面与移动端呈现一致的阅读层级。', bullets: ['12 款口碑软件均支持原生浅/深双模式', '左侧 11 项局部调色支持实时拖拽微调', '纯静态零构建，极速热切换零闪烁'] },
      { id: 'ai', icon: '✨', title: 'Browse for Me', url: 'arc.net/search/ui-craft', summary: 'Arc Search 移动端自动归纳网页要点，生成精炼的结构化浏览卡片。', bullets: ['已聚合 6 篇界面设计标杆剖析', '自动提炼结构与交互差异点', '点选任意标签即可与桌面实时联动'] }
    ]
  };

  function renderArcApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, rerender } = ctx;
    const cur = arcState.tabs.find((t) => t.id === arcState.activeTab) || arcState.tabs[0];
    const second = arcState.tabs.find((t) => t.id !== cur.id) || arcState.tabs[1];

    const renderPage = (tab) => `
      <div class="arc-viewport">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;border-bottom:1px solid var(--border);padding-bottom:10px;">
          <div style="display:flex;align-items:center;gap:9px;min-width:0;flex:1;">
            <span style="font-size:20px;flex-shrink:0;">${tab.icon}</span>
            <div style="min-width:0;">
              <div style="font-size:15px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(tab.title)}</div>
              <div class="mono" style="font-size:10.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(tab.url)}</div>
            </div>
          </div>
          <span class="badge b-primary">${arcState.space}</span>
        </div>
        <p style="font-size:13px;color:var(--text-2);line-height:1.7;">${esc(tab.summary)}</p>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${tab.bullets.map((b) => `<div class="card" style="padding:10px 12px;font-size:12.5px;display:flex;align-items:center;gap:8px;"><span style="color:var(--primary);font-weight:800;">✦</span><span>${esc(b)}</span></div>`).join('')}
        </div>
      </div>
    `;

    desktopEl.innerHTML = `
      <div class="arc-shell">
        <aside class="arc-sidebar">
          <div class="arc-chrome-row">
            ${TL}
            <div class="arc-nav-btns"><span>←</span><span>→</span><span>↻</span></div>
          </div>
          <div class="arc-url-pill" data-open-cmd="1" style="cursor:pointer;">
            <span class="mono" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(cur.url)}</span>
            <button class="btn btn-ghost btn-xs" id="arcSplitBtn" type="button" style="padding:0 5px;height:20px;font-size:11px;color:${arcState.splitView ? 'var(--primary)' : 'var(--muted)'};" title="切换左右分屏">◫</button>
          </div>
          <div class="arc-favs">
            ${arcState.tabs.map((t) => `<button class="arc-fav-tile ${t.id === cur.id ? 'is-active' : ''}" data-atab="${t.id}" type="button" title="${esc(t.title)}">${t.icon}</button>`).join('')}
          </div>
          <div class="arc-divider"></div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:0 6px;font-size:10.5px;color:var(--muted);font-weight:700;">
            <span>${arcState.space} · Today</span>
            <button class="btn btn-ghost btn-xs" id="arcSplitBtn2" type="button" style="padding:0 5px;height:20px;font-size:10.5px;">${arcState.splitView ? '单页' : '◫ 分屏'}</button>
          </div>
          ${arcState.tabs.map((t) => `
            <button class="arc-tab ${t.id === cur.id ? 'is-active' : ''}" data-atab="${t.id}" type="button">
              <span>${t.icon}</span>
              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(t.title)}</span>
            </button>
          `).join('')}
          <div class="arc-spaces">
            ${['Work', 'Design', 'Dev'].map((sp) => `<button class="arc-space-btn ${arcState.space === sp ? 'is-active' : ''}" data-aspace="${sp}" type="button">${sp}</button>`).join('')}
          </div>
        </aside>
        <div class="arc-viewport-wrap ${arcState.splitView ? 'is-split' : ''}">
          ${renderPage(cur)}
          ${arcState.splitView ? renderPage(second) : ''}
        </div>
      </div>
    `;

    const toggleSplit = (e) => { e.stopPropagation(); arcState.splitView = !arcState.splitView; rerender(); };
    desktopEl.querySelectorAll('[data-atab]').forEach((b) => b.addEventListener('click', () => { arcState.activeTab = b.dataset.atab; rerender(); }));
    desktopEl.querySelectorAll('[data-aspace]').forEach((b) => b.addEventListener('click', () => { arcState.space = b.dataset.aspace; rerender(); }));
    desktopEl.querySelector('#arcSplitBtn')?.addEventListener('click', toggleSplit);
    desktopEl.querySelector('#arcSplitBtn2')?.addEventListener('click', toggleSplit);

    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'browse', icon: '✨', label: 'Browse' },
      { id: 'tabs', icon: '◫', label: 'Tabs' },
      { id: 'spaces', icon: '◎', label: 'Spaces' }
    ].map((t) => `<button class="m-tab ${arcState.mtab === t.id ? 'is-active' : ''}" data-amt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-amt]').forEach((b) => b.addEventListener('click', () => { arcState.mtab = b.dataset.amt; rerender(); }));
    setFab(false);

    setMobileHeader(cur.title, `Arc Search · ${arcState.space}`);
    mobileBodyEl.innerHTML = `
      <div class="card" style="border-radius:16px;display:flex;flex-direction:column;gap:9px;">
        <span class="badge b-primary" style="align-self:flex-start;">✨ Browse for Me</span>
        <p style="font-size:12.5px;color:var(--text-2);line-height:1.6;">${esc(cur.summary)}</p>
        ${cur.bullets.map((b) => `<div style="font-size:12px;display:flex;gap:6px;"><span style="color:var(--primary);">•</span><span>${esc(b)}</span></div>`).join('')}
      </div>
      <div class="m-group">${arcState.tabs.map((t) => `
        <div class="m-cell" data-matab="${t.id}" style="cursor:pointer;"><span>${t.icon} <strong>${esc(t.title)}</strong></span><span class="badge ${t.id === cur.id ? 'b-primary' : 'b-neutral'}">${t.id === cur.id ? 'Active' : 'Open'}</span></div>
      `).join('')}</div>
    `;
    mobileBodyEl.querySelectorAll('[data-matab]').forEach((el) => el.addEventListener('click', () => { arcState.activeTab = el.dataset.matab; rerender(); }));
  }

  /* ============================================================
     15. Raycast — 90%+ Authentic macOS Menu Bar + Frameless Floating Palette
     ============================================================ */
  const rayState = {
    query: '',
    selectedId: 'r1',
    mtab: 'snippets',
    commands: [
      { id: 'r1', icon: '🎨', title: 'Color Picker & Palette', kind: 'Command', shortcut: '⌘ 1', detail: '快速提取屏幕任意像素色值并转换为 HEX / RGB / CSS 变量，支持历史记录回溯。', meta: { Extension: 'Color Picker', Latency: '3ms', Frequency: '142 runs' } },
      { id: 'r2', icon: '📋', title: 'Clipboard History', kind: 'Extension', shortcut: '⌘ ⇧ V', detail: '本地加密保存最近 30 天剪贴板内容，支持文本、色值与代码片段一键粘贴。', meta: { Items: '86 cached', Storage: 'Encrypted', Sync: 'iCloud On' } },
      { id: 'r3', icon: '🪟', title: 'Window Management: Left Half', kind: 'Window', shortcut: '⌃ ⌥ ←', detail: '将当前活动应用窗口精准停靠至屏幕左半区，零鼠标拖拽成本。', meta: { Preset: '50 / 50 Split', Gap: '8px', Display: 'Studio 5K' } },
      { id: 'r4', icon: '✨', title: 'Ask AI · Polish UI Copy', kind: 'Quick AI', shortcut: '⌘ ↵', detail: '快速将界面文案润色为克制、自然的原生桌面应用微文案。', meta: { Model: 'Fast Local', Speed: '0.4s', Trigger: 'Global' } }
    ]
  };

  function renderRaycastApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, toast, rerender } = ctx;
    const filtered = rayState.commands.filter((c) => !rayState.query || c.title.toLowerCase().includes(rayState.query.toLowerCase()) || c.kind.toLowerCase().includes(rayState.query.toLowerCase()));
    const sel = filtered.find((x) => x.id === rayState.selectedId) || filtered[0] || rayState.commands[0];

    desktopEl.innerHTML = `
      <div class="mac-menubar">
        <div style="display:flex;align-items:center;gap:14px;">
          <span style="font-size:13px;"></span>
          <strong>Finder</strong>
          <span style="opacity:0.75;">File</span>
          <span style="opacity:0.75;">Edit</span>
          <span style="opacity:0.75;">View</span>
          <span style="opacity:0.75;">Window</span>
        </div>
        <div class="mono" style="display:flex;align-items:center;gap:10px;opacity:0.85;">
          <span style="color:var(--primary);">● Raycast</span>
          <span>Wi-Fi</span>
          <span>09:41</span>
        </div>
      </div>
      <div class="ray-backdrop">
        <div class="ray-modal">
          <div class="ray-search-row">
            <input id="raySearchInp" value="${esc(rayState.query)}" placeholder="Search for apps and commands…" />
            <span class="kbd mono" data-open-cmd="1" style="cursor:pointer;">⌥ Space</span>
          </div>
          <div class="ray-body">
            <div class="ray-list">
              <div style="font-size:10.5px;font-weight:700;color:var(--muted);padding:4px 8px;">Suggestions · ${filtered.length}</div>
              ${filtered.map((c) => `
                <button class="ray-item ${c.id === sel.id ? 'is-active' : ''}" data-rid="${c.id}" type="button">
                  <span class="ray-icon-sq">${c.icon}</span>
                  <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(c.title)}</span>
                  <span style="font-size:11px;color:var(--muted);">${c.kind}</span>
                </button>
              `).join('') || `<div style="padding:20px;text-align:center;font-size:12px;color:var(--muted);">No matching commands</div>`}
            </div>
            <div class="ray-preview">
              <div style="display:flex;align-items:center;gap:10px;">
                <span class="ray-icon-sq" style="width:38px;height:38px;border-radius:10px;font-size:19px;">${sel.icon}</span>
                <div>
                  <div style="font-size:14px;font-weight:800;">${esc(sel.title)}</div>
                  <div style="font-size:11px;color:var(--muted);">${esc(sel.kind)} · ${sel.shortcut}</div>
                </div>
              </div>
              <p style="font-size:12px;color:var(--text-2);line-height:1.65;">${esc(sel.detail)}</p>
              <div class="m-group" style="margin-top:auto;">
                ${Object.entries(sel.meta).map(([k, v]) => `<div class="m-cell" style="padding:8px 11px;font-size:11.5px;"><span style="color:var(--muted);">${k}</span><strong class="mono">${v}</strong></div>`).join('')}
              </div>
            </div>
          </div>
          <div class="ray-footer">
            <span style="display:flex;align-items:center;gap:7px;"><span class="ray-mark">R</span><strong style="color:var(--text);">Raycast</strong></span>
            <div style="display:flex;align-items:center;gap:12px;">
              <button class="btn btn-ghost btn-xs" id="rayExecBtn" type="button" style="color:var(--text);font-weight:650;">Open Command <span class="kbd mono">↵</span></button>
              <span style="color:var(--border-strong);">|</span>
              <span>Actions <span class="kbd mono">⌘K</span></span>
            </div>
          </div>
        </div>
      </div>
    `;

    const sInp = desktopEl.querySelector('#raySearchInp');
    sInp?.addEventListener('input', (e) => {
      rayState.query = e.target.value;
      rerender();
      const restored = desktopEl.querySelector('#raySearchInp');
      if (restored) { restored.focus(); restored.setSelectionRange(restored.value.length, restored.value.length); }
    });
    desktopEl.querySelectorAll('[data-rid]').forEach((b) => b.addEventListener('click', () => { rayState.selectedId = b.dataset.rid; rerender(); }));
    desktopEl.querySelector('#rayExecBtn')?.addEventListener('click', () => toast(`Executed: ${sel.title}`));

    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'snippets', icon: '⚡', label: 'Commands' },
      { id: 'clip', icon: '📋', label: 'Clipboard' },
      { id: 'ai', icon: '✨', label: 'Quick AI' }
    ].map((t) => `<button class="m-tab ${rayState.mtab === t.id ? 'is-active' : ''}" data-rmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-rmt]').forEach((b) => b.addEventListener('click', () => { rayState.mtab = b.dataset.rmt; rerender(); }));
    setFab(false);

    setMobileHeader('Raycast iOS', sel.title);
    mobileBodyEl.innerHTML = `<div class="m-group">${rayState.commands.map((c) => `
      <div class="m-cell" data-mrid="${c.id}" style="cursor:pointer;${c.id === sel.id ? 'background:var(--primary-soft);' : ''}">
        <div style="display:flex;align-items:center;gap:8px;"><span class="ray-icon-sq">${c.icon}</span><div><div style="font-weight:650;">${esc(c.title)}</div><div style="font-size:10.5px;color:var(--muted);">${c.kind}</div></div></div>
        <span class="kbd mono">${c.shortcut}</span>
      </div>
    `).join('')}</div>`;
    mobileBodyEl.querySelectorAll('[data-mrid]').forEach((el) => el.addEventListener('click', () => { rayState.selectedId = el.dataset.mrid; rerender(); }));
  }

  /* ============================================================
     16. Stripe Dashboard — 90%+ Authentic Web Fintech Dashboard
     ============================================================ */
  const stripeState = {
    testMode: false,
    range: '7d',
    mtab: 'overview',
    series: {
      '24h': { vol: '$48,920.00', prev: '$42,110.00', pts: '0,94 80,78 160,82 240,56 320,60 400,34 480,22', prevPts: '0,98 80,90 160,88 240,76 320,74 400,62 480,54' },
      '7d': { vol: '$312,640.00', prev: '$278,400.00', pts: '0,86 80,68 160,72 240,46 320,38 400,26 480,14', prevPts: '0,92 80,82 160,78 240,68 320,62 400,52 480,46' },
      '30d': { vol: '$1,284,900.00', prev: '$1,102,300.00', pts: '0,96 80,82 160,64 240,58 320,42 400,30 480,16', prevPts: '0,100 80,90 160,82 240,74 320,66 400,56 480,48' }
    },
    payments: [
      { id: 'pi_3Qx89A', amount: '$2,400.00', customer: 'Acme Cloud Inc.', method: 'Visa •••• 4242', status: 'Succeeded', cls: 'b-success', time: 'Today, 10:14 AM' },
      { id: 'pi_3Qx84C', amount: '$890.00', customer: 'Linear Labs', method: 'Apple Pay', status: 'Succeeded', cls: 'b-success', time: 'Today, 9:42 AM' },
      { id: 'pi_3Qx79M', amount: '$6,500.00', customer: 'Vercel Enterprise', method: 'ACH Wire', status: 'Pending', cls: 'b-warning', time: 'Yesterday' },
      { id: 'pi_3Qx62F', amount: '$320.00', customer: 'Indie Studio', method: 'Master •••• 8810', status: 'Refunded', cls: 'b-neutral', time: 'Dec 23' }
    ]
  };

  function renderStripeApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, toast, rerender } = ctx;
    const s = stripeState.series[stripeState.range];

    desktopEl.innerHTML = `
      ${stripeState.testMode ? `<div class="stripe-test-banner"><span>TEST DATA · 当前处于 Stripe 测试沙盒模式</span><button class="btn btn-outline btn-xs" id="strExitTest" type="button">Turn off test mode</button></div>` : ''}
      <div class="stripe-shell">
        <aside class="stripe-sb">
          <div style="display:flex;align-items:center;gap:8px;padding:4px 6px 14px;font-weight:800;font-size:13.5px;">
            <span style="width:22px;height:22px;border-radius:6px;background:var(--primary);color:var(--primary-fg);display:grid;place-items:center;font-size:12px;">S</span>
            <span>Stripe Studio ▾</span>
          </div>
          <button class="sb-nav is-active" type="button"><span>⌂ Home</span></button>
          <button class="sb-nav" type="button"><span>⚖ Balances</span></button>
          <button class="sb-nav" type="button"><span>⇄ Transactions</span></button>
          <button class="sb-nav" type="button"><span>👤 Customers</span></button>
          <button class="sb-nav" type="button"><span>◫ Product catalog</span></button>
          <div class="sb-section" style="margin-top:12px;">Shortcuts</div>
          <button class="sb-nav" type="button"><span>📊 Billing</span></button>
          <button class="sb-nav" type="button"><span>{ } Developers</span></button>
        </aside>
        <div style="display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden;">
          <div class="stripe-top">
            <div class="input-box" style="max-width:340px;flex:1;height:32px;background:var(--surface-2);border-color:var(--border);" data-open-cmd="1">
              <span style="color:var(--muted);">⌕</span>
              <input placeholder="Search payments, customers…" readonly style="cursor:pointer;" />
              <span class="kbd mono">/</span>
            </div>
            <div style="display:flex;align-items:center;gap:12px;font-size:12px;">
              <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;color:var(--text-2);font-weight:600;">
                <span>Test mode</span>
                <button class="ui-switch ${stripeState.testMode ? 'is-on' : ''}" id="strTestSw" type="button"></button>
              </label>
              <button class="stripe-plus" id="strExportBtn" type="button" title="Quick create">+</button>
            </div>
          </div>
          <section class="stripe-main">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <h2 style="font-size:21px;font-weight:850;letter-spacing:-0.02em;">Today</h2>
              <div class="seg">
                ${['24h', '7d', '30d'].map((r) => `<button class="seg-btn ${stripeState.range === r ? 'is-active' : ''}" data-srange="${r}" type="button">${r}</button>`).join('')}
              </div>
            </div>
            <div class="stripe-hero-grid">
              <div style="display:flex;flex-direction:column;gap:8px;">
                <div style="display:flex;gap:24px;align-items:baseline;">
                  <div>
                    <div style="font-size:11.5px;color:var(--muted);font-weight:600;">Gross volume</div>
                    <div class="mono" style="font-size:24px;font-weight:800;color:var(--primary);">${s.vol}</div>
                  </div>
                  <div>
                    <div style="font-size:11.5px;color:var(--muted);font-weight:600;">Previous period</div>
                    <div class="mono" style="font-size:17px;font-weight:650;color:var(--text-2);">${s.prev}</div>
                  </div>
                </div>
                <div style="padding:10px 0 4px;border-bottom:1px solid var(--border);">
                  <svg class="stripe-svg" viewBox="0 0 480 110" preserveAspectRatio="none">
                    <line x1="0" y1="35" x2="480" y2="35" stroke="var(--border)" stroke-dasharray="3 3" />
                    <line x1="0" y1="75" x2="480" y2="75" stroke="var(--border)" stroke-dasharray="3 3" />
                    <polyline points="${s.prevPts}" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.65" />
                    <polyline points="${s.pts}" fill="none" stroke="var(--primary)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" />
                  </svg>
                </div>
              </div>
              <div style="display:flex;flex-direction:column;gap:12px;border-left:1px solid var(--border);padding-left:18px;">
                <div>
                  <div style="font-size:11.5px;color:var(--muted);font-weight:600;">USD Balance</div>
                  <div class="mono" style="font-size:18px;font-weight:800;margin-top:2px;">$64,280.00</div>
                  <div style="font-size:11px;color:var(--muted);">Estimated future payouts</div>
                </div>
                <div style="border-top:1px solid var(--border);padding-top:10px;">
                  <div style="font-size:11.5px;color:var(--muted);font-weight:600;">Payouts</div>
                  <div class="mono" style="font-size:18px;font-weight:800;margin-top:2px;">$18,450.00</div>
                  <div style="font-size:11px;color:var(--success);font-weight:600;">Deposited · Auto T+1</div>
                </div>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              <strong style="font-size:14px;">Recent payments</strong>
              <div class="table-wrap">
                <table>
                  <thead><tr><th>Amount</th><th>Status</th><th>Customer</th><th>Method</th><th>Date</th></tr></thead>
                  <tbody>
                    ${stripeState.payments.map((p) => `
                      <tr>
                        <td class="mono" style="font-weight:750;">${p.amount}</td>
                        <td><span class="badge ${p.cls}">${p.status}</span></td>
                        <td>${esc(p.customer)}</td>
                        <td class="mono" style="color:var(--muted);">${p.method}</td>
                        <td style="color:var(--muted);">${p.time}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>
    `;

    desktopEl.querySelector('#strTestSw')?.addEventListener('click', () => { stripeState.testMode = !stripeState.testMode; rerender(); });
    desktopEl.querySelector('#strExitTest')?.addEventListener('click', () => { stripeState.testMode = false; rerender(); });
    desktopEl.querySelectorAll('[data-srange]').forEach((b) => b.addEventListener('click', () => { stripeState.range = b.dataset.srange; rerender(); }));
    desktopEl.querySelector('#strExportBtn')?.addEventListener('click', () => toast('Created new payment link'));

    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'overview', icon: '⌂', label: 'Home' },
      { id: 'payments', icon: '⇄', label: 'Payments' },
      { id: 'payouts', icon: '🏦', label: 'Balances' }
    ].map((t) => `<button class="m-tab ${stripeState.mtab === t.id ? 'is-active' : ''}" data-strmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-strmt]').forEach((b) => b.addEventListener('click', () => { stripeState.mtab = b.dataset.strmt; rerender(); }));
    setFab(false);

    setMobileHeader('Stripe Home', stripeState.testMode ? 'Test Mode Active' : `Gross volume · ${stripeState.range}`);
    mobileBodyEl.innerHTML = `
      ${stripeState.testMode ? `<div class="alert a-warning" style="padding:7px 10px;font-size:11.5px;">⚠ Test data mode</div>` : ''}
      <div class="card">
        <div style="font-size:11px;color:var(--muted);">Gross volume (${stripeState.range})</div>
        <div class="mono" style="font-size:22px;font-weight:850;color:var(--primary);margin:3px 0;">${s.vol}</div>
        <svg class="stripe-svg" style="height:64px;" viewBox="0 0 480 110" preserveAspectRatio="none">
          <polyline points="${s.prevPts}" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="4 3" opacity="0.55" />
          <polyline points="${s.pts}" fill="none" stroke="var(--primary)" stroke-width="3" stroke-linejoin="round" />
        </svg>
      </div>
      <div class="m-group">${stripeState.payments.slice(0, 3).map((p) => `
        <div class="m-cell"><div><div class="mono" style="font-weight:750;">${p.amount}</div><div style="font-size:11px;color:var(--muted);">${esc(p.customer)}</div></div><span class="badge ${p.cls}">${p.status}</span></div>
      `).join('')}</div>
    `;
  }

  /* ============================================================
     17. Things 3 — 90%+ Authentic macOS Award UI
     ============================================================ */
  const thingsState = {
    expandedId: 1,
    mtab: 'today',
    items: [
      { id: 1, title: '打磨 12 款口碑软件样板的 90%+ 还原度', done: false, tag: 'Design', due: 'Today', note: '点击任意任务原地弹开为轻投影悬浮白卡，这是 Things 3 最具标志性的克制交互细节。', subs: [{ t: '移除通用顶栏，还原各软件真实窗口结构', d: true }, { t: '核对原生浅色与原生深色双模式', d: false }] },
      { id: 2, title: '整理周末轻装露营物品清单', done: false, tag: 'Life', due: 'Sat', note: '天幕、蛋卷桌、手冲咖啡壶与保暖睡袋。', subs: [{ t: '检查滤纸与豆子余量', d: true }] },
      { id: 3, title: '阅读《设计心理学》第四章摘录', done: true, tag: 'Reading', due: 'Done', note: '记录关于“示能（Affordance）”与“反馈克制”的启发。', subs: [] },
      { id: 4, title: '预约年度洗牙与视力复查', done: false, tag: 'Health', due: 'Tue', note: '优先选择上午 10:00 时段。', subs: [] }
    ]
  };

  function renderThingsApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, toast, rerender } = ctx;
    const doneCount = thingsState.items.filter((i) => i.done).length;
    const pct = Math.round((doneCount / thingsState.items.length) * 100);
    const addTodo = () => {
      const id = Date.now();
      thingsState.items.push({ id, title: 'New To-Do Item', done: false, tag: 'Today', due: 'Today', note: 'Add notes or checklist items here…', subs: [] });
      thingsState.expandedId = id;
      toast('Added new To-Do');
      rerender();
    };

    desktopEl.innerHTML = `
      <div class="things-shell">
        <aside class="things-sb">
          <div style="padding:2px 4px 14px;">${TL}</div>
          <button class="things-nav" type="button"><span><span style="color:#2F80ED;margin-right:7px;">📥</span>Inbox</span><span style="font-size:11px;color:var(--muted);">2</span></button>
          <div style="height:8px;"></div>
          <button class="things-nav is-active" type="button"><span><span style="color:#E5A900;margin-right:7px;">★</span>Today</span><span style="font-size:11px;font-weight:700;color:var(--text-2);">${thingsState.items.length - doneCount}</span></button>
          <button class="things-nav" type="button"><span><span style="color:#E05252;margin-right:7px;">📅</span>Upcoming</span></button>
          <button class="things-nav" type="button"><span><span style="color:#3E8264;margin-right:7px;">🗂</span>Anytime</span></button>
          <button class="things-nav" type="button"><span><span style="color:var(--muted);margin-right:7px;">📦</span>Someday</span></button>
          <div style="height:8px;"></div>
          <button class="things-nav" type="button"><span><span style="color:#438262;margin-right:7px;">✓</span>Logbook</span><span style="font-size:11px;color:var(--muted);">${doneCount}</span></button>
          <div class="sb-section" style="padding:16px 8px 6px;">Projects</div>
          <button class="things-nav" type="button">
            <span style="display:flex;align-items:center;gap:8px;"><span class="things-ring" style="--pct:${pct}%;"></span><span>UI Craft Library</span></span>
          </button>
          <button class="things-nav" type="button">
            <span style="display:flex;align-items:center;gap:8px;"><span class="things-ring" style="--pct:35%;"></span><span>2026 Roadmap</span></span>
          </button>
        </aside>
        <section style="display:flex;flex-direction:column;min-height:0;overflow:hidden;">
          <div class="things-canvas">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
              <span style="font-size:24px;color:#E5A900;">★</span>
              <h2 style="font-size:25px;font-weight:850;letter-spacing:-0.02em;">Today</h2>
            </div>
            ${thingsState.items.map((it) => {
              const exp = it.id === thingsState.expandedId;
              return `
                <div class="things-item ${exp ? 'is-expanded' : ''}" data-thid="${it.id}">
                  <button class="things-cb ${it.done ? 'is-done' : ''}" data-thcb="${it.id}" type="button">${it.done ? '✓' : ''}</button>
                  <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:7px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                      <span style="font-size:13.5px;font-weight:${exp ? 700 : 500};${it.done ? 'text-decoration:line-through;opacity:0.45;' : ''}">${esc(it.title)}</span>
                      <span style="font-size:11px;color:var(--muted);">${esc(it.tag)}</span>
                    </div>
                    ${exp ? `
                      <div style="font-size:12.5px;color:var(--text-2);line-height:1.6;">${esc(it.note)}</div>
                      ${it.subs.length ? `<div style="display:flex;flex-direction:column;gap:5px;padding-top:6px;border-top:1px solid var(--border);">${it.subs.map((s, si) => `
                        <label style="display:flex;align-items:center;gap:8px;font-size:12px;cursor:pointer;${s.d ? 'text-decoration:line-through;opacity:0.5;' : ''}">
                          <input type="checkbox" class="task-cb" data-thsub="${it.id}:${si}" ${s.d ? 'checked' : ''} />
                          <span>${esc(s.t)}</span>
                        </label>
                      `).join('')}</div>` : ''}
                      <div style="display:flex;justify-content:space-between;align-items:center;padding-top:6px;">
                        <span class="badge b-warning">★ ${esc(it.due)}</span>
                        <button class="btn btn-ghost btn-xs" data-thfold="1" type="button">Done</button>
                      </div>
                    ` : ''}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          <div class="things-footer">
            <button class="btn btn-ghost btn-sm" id="thingsAddBtn" type="button">+ New To-Do</button>
            <button class="btn btn-ghost btn-sm" type="button">📅 When</button>
            <button class="btn btn-ghost btn-sm" type="button">→ Move</button>
            <button class="btn btn-ghost btn-sm" data-open-cmd="1" type="button">⌕ Quick Find</button>
          </div>
        </section>
      </div>
    `;

    desktopEl.querySelectorAll('[data-thid]').forEach((el) => el.addEventListener('click', (e) => { if (e.target.closest('[data-thcb]') || e.target.closest('[data-thsub]') || e.target.closest('[data-thfold]')) return; thingsState.expandedId = Number(el.dataset.thid); rerender(); }));
    desktopEl.querySelectorAll('[data-thfold]').forEach((b) => b.addEventListener('click', () => { thingsState.expandedId = null; rerender(); }));
    desktopEl.querySelectorAll('[data-thcb]').forEach((b) => b.addEventListener('click', () => { const it = thingsState.items.find((x) => x.id === Number(b.dataset.thcb)); if (it) { it.done = !it.done; rerender(); } }));
    desktopEl.querySelectorAll('[data-thsub]').forEach((cb) => cb.addEventListener('change', () => { const [id, si] = cb.dataset.thsub.split(':').map(Number); const it = thingsState.items.find((x) => x.id === id); if (it && it.subs[si]) { it.subs[si].d = !it.subs[si].d; rerender(); } }));
    desktopEl.querySelector('#thingsAddBtn')?.addEventListener('click', addTodo);

    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'today', icon: '★', label: 'Today' },
      { id: 'projects', icon: '◔', label: 'Projects' },
      { id: 'log', icon: '✓', label: 'Logbook' }
    ].map((t) => `<button class="m-tab ${thingsState.mtab === t.id ? 'is-active' : ''}" data-thmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-thmt]').forEach((b) => b.addEventListener('click', () => { thingsState.mtab = b.dataset.thmt; rerender(); }));

    setMobileHeader('★ Today', `${thingsState.items.length - doneCount} items left`);
    setFab(true, addTodo);
    mobileBodyEl.innerHTML = thingsState.items.map((it) => `
      <div class="card" style="padding:11px 12px;display:flex;align-items:flex-start;gap:9px;${it.id === thingsState.expandedId ? 'border-color:var(--primary);' : ''}" data-mthcb="${it.id}">
        <span class="things-cb ${it.done ? 'is-done' : ''}">${it.done ? '✓' : ''}</span>
        <div style="flex:1;min-width:0;"><div style="font-size:12.5px;font-weight:600;${it.done ? 'text-decoration:line-through;opacity:0.45;' : ''}">${esc(it.title)}</div><div style="font-size:11px;color:var(--muted);margin-top:2px;">${esc(it.tag)} · ${esc(it.due)}</div></div>
      </div>
    `).join('');
    mobileBodyEl.querySelectorAll('[data-mthcb]').forEach((el) => el.addEventListener('click', () => { const it = thingsState.items.find((x) => x.id === Number(el.dataset.mthcb)); if (it) { it.done = !it.done; rerender(); } }));
  }

  /* ============================================================
     18. Cron / Notion Calendar — 90%+ Authentic 3-Pane Timeline
     ============================================================ */
  const cronState = {
    selectedId: 'e1',
    mtab: 'agenda',
    cals: { work: true, review: true, personal: true },
    events: [
      { id: 'e1', day: 0, top: 18, h: 86, cal: 'work', cls: '', title: 'Design System Weekly', time: '09:30 – 11:00', loc: 'Google Meet', doc: '📘 Q1 Tokens Spec', members: ['林知微', '周明轩', '我'], desc: '同步 12 款口碑软件的原生浅/深色模式与布局还原度。' },
      { id: 'e2', day: 1, top: 124, h: 74, cal: 'review', cls: 'ev-warning', title: 'UI 对比度走查', time: '11:30 – 12:45', loc: 'Studio 302', doc: '📄 Contrast Audit', members: ['沈书妍', '我'], desc: '逐项检验时间轴、折线图、悬浮画布的视觉清晰度。' },
      { id: 'e3', day: 2, top: 68, h: 92, cal: 'work', cls: '', title: 'Client Architecture Sync', time: '10:30 – 12:15', loc: 'Google Meet', doc: '📘 Sync RFC', members: ['陈弈', '周明轩', '我'], desc: '确定桌面与移动端共享状态层方案。' },
      { id: 'e4', day: 3, top: 204, h: 68, cal: 'personal', cls: 'ev-success', title: 'Core Training', time: '14:30 – 15:45', loc: 'City Gym', doc: '', members: ['Personal'], desc: '45 分钟力量 + 15 分钟拉伸。' },
      { id: 'e5', day: 4, top: 86, h: 78, cal: 'review', cls: 'ev-warning', title: 'Friday Demo Day', time: '11:00 – 12:30', loc: 'Main Hall / Live', doc: '📘 Demo Deck', members: ['All Hands'], desc: '演示 24 款软件样板与局部调色平台。' }
    ]
  };

  function renderCronApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, toast, rerender } = ctx;
    const visible = cronState.events.filter((e) => cronState.cals[e.cal]);
    const sel = visible.find((e) => e.id === cronState.selectedId) || visible[0] || cronState.events[0];
    const days = [
      { w: 'MON', d: '21', today: false },
      { w: 'TUE', d: '22', today: false },
      { w: 'WED', d: '23', today: true },
      { w: 'THU', d: '24', today: false },
      { w: 'FRI', d: '25', today: false }
    ];

    desktopEl.innerHTML = `
      <div class="cron-shell">
        <aside class="cron-sb">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            ${TL}
            <span class="kbd mono" data-open-cmd="1" style="cursor:pointer;">⌘K</span>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:750;margin-bottom:8px;">
              <span>December 2026</span>
              <span style="color:var(--muted);">‹ ›</span>
            </div>
            <div class="cal-grid">
              ${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((w) => `<div class="cal-head">${w}</div>`).join('')}
              ${Array.from({ length: 14 }, (_, i) => i + 18).map((d) => `<div class="cal-cell ${d === 23 ? 'is-selected' : ''}" style="height:22px;font-size:10px;border-radius:50%;display:grid;place-items:center;">${d}</div>`).join('')}
            </div>
          </div>
          <div style="border-top:1px solid var(--border);padding-top:10px;display:flex;flex-direction:column;gap:6px;">
            <div style="font-size:10.5px;font-weight:700;color:var(--muted);">work@studio.app</div>
            <label style="display:flex;align-items:center;gap:7px;font-size:12px;cursor:pointer;"><input type="checkbox" class="task-cb" data-ccal="work" ${cronState.cals.work ? 'checked' : ''} style="accent-color:var(--info);" /> Core Work</label>
            <label style="display:flex;align-items:center;gap:7px;font-size:12px;cursor:pointer;"><input type="checkbox" class="task-cb" data-ccal="review" ${cronState.cals.review ? 'checked' : ''} style="accent-color:var(--warning);" /> Design Review</label>
            <label style="display:flex;align-items:center;gap:7px;font-size:12px;cursor:pointer;"><input type="checkbox" class="task-cb" data-ccal="personal" ${cronState.cals.personal ? 'checked' : ''} style="accent-color:var(--success);" /> Personal</label>
          </div>
        </aside>
        <section class="cron-grid-wrap">
          <div class="cron-top-bar">
            <div style="display:flex;align-items:center;gap:8px;"><strong style="font-size:13.5px;">December 2026</strong><span class="badge b-neutral">W52</span></div>
            <div style="display:flex;align-items:center;gap:6px;"><span class="btn btn-outline btn-xs">Today</span><span class="badge b-neutral mono">UTC+8</span></div>
          </div>
          <div class="cron-days-head">
            <div class="cron-day-col-h mono" style="border-left:none;color:var(--muted);justify-content:center;">GMT+8</div>
            ${days.map((d) => `<div class="cron-day-col-h"><span style="font-size:9.5px;color:${d.today ? 'var(--primary)' : 'var(--muted)'};">${d.w}</span><span class="${d.today ? 'cron-today-pill' : ''}">${d.d}</span></div>`).join('')}
          </div>
          <div class="cron-time-body">
            <div class="cron-now-line"><span class="cron-now-tag mono">11:42</span></div>
            <div class="cron-hours mono">
              <span>09:00</span><span>10:00</span><span>11:00</span><span>12:00</span><span>13:00</span><span>14:00</span><span>15:00</span><span>16:00</span>
            </div>
            ${days.map((_, di) => `
              <div class="cron-col">
                ${visible.filter((e) => e.day === di).map((e) => `
                  <div class="cron-event ${e.cls} ${e.id === sel.id ? 'is-selected' : ''}" data-cevid="${e.id}" style="top:${e.top}px;height:${e.h}px;">
                    <div style="font-weight:750;line-height:1.25;">${esc(e.title)}</div>
                    <div class="mono" style="font-size:10px;opacity:0.78;margin-top:2px;">${e.time}</div>
                  </div>
                `).join('')}
              </div>
            `).join('')}
          </div>
        </section>
        <aside class="win-inspector" style="padding:14px;">
          <div style="font-size:15px;font-weight:800;line-height:1.35;">${esc(sel.title)}</div>
          <div class="card" style="padding:9px 10px;font-size:11.5px;display:flex;flex-direction:column;gap:4px;">
            <span class="mono" style="font-weight:700;">Wed, Dec 23 · ${sel.time}</span>
            <span style="color:var(--muted);">UTC+8 Beijing</span>
          </div>
          <button class="btn btn-primary btn-sm" id="cronJoinBtn" type="button">🎥 Join ${esc(sel.loc)}</button>
          ${sel.doc ? `<div class="card" style="padding:8px 10px;font-size:11.5px;display:flex;align-items:center;justify-content:space-between;"><span>${esc(sel.doc)}</span><span style="color:var(--muted);">↗</span></div>` : ''}
          <p style="font-size:12px;color:var(--text-2);line-height:1.6;">${esc(sel.desc)}</p>
          <div style="font-size:11px;color:var(--muted);margin-top:auto;">Participants: ${sel.members.join(', ')}</div>
        </aside>
      </div>
    `;

    desktopEl.querySelectorAll('[data-ccal]').forEach((cb) => cb.addEventListener('change', () => { cronState.cals[cb.dataset.ccal] = cb.checked; rerender(); }));
    desktopEl.querySelectorAll('[data-cevid]').forEach((el) => el.addEventListener('click', () => { cronState.selectedId = el.dataset.cevid; rerender(); }));
    desktopEl.querySelector('#cronJoinBtn')?.addEventListener('click', () => toast(`Joining ${sel.title}`));

    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'agenda', icon: '📅', label: 'Schedule' },
      { id: 'detail', icon: '🕒', label: 'Event' },
      { id: 'cals', icon: '🎛', label: 'Calendars' }
    ].map((t) => `<button class="m-tab ${cronState.mtab === t.id ? 'is-active' : ''}" data-crmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-crmt]').forEach((b) => b.addEventListener('click', () => { cronState.mtab = b.dataset.crmt; rerender(); }));
    setFab(false);

    setMobileHeader('Dec 2026', `${visible.length} events · Notion Calendar`);
    mobileBodyEl.innerHTML = visible.map((e) => `
      <div class="card" data-mcevid="${e.id}" style="cursor:pointer;border-left:4px solid ${e.cls === 'ev-warning' ? 'var(--warning)' : e.cls === 'ev-success' ? 'var(--success)' : 'var(--info)'};${e.id === sel.id ? 'background:var(--primary-soft);' : ''}">
        <div style="font-size:13px;font-weight:750;">${esc(e.title)}</div>
        <div class="mono" style="font-size:11px;color:var(--muted);margin-top:3px;">${e.time} · ${esc(e.loc)}</div>
      </div>
    `).join('');
    mobileBodyEl.querySelectorAll('[data-mcevid]').forEach((el) => el.addEventListener('click', () => { cronState.selectedId = el.dataset.mcevid; rerender(); }));
  }

  window.SOFTWARE_APPS.unshift(
    {
      id: 'bench-linear',
      group: 'showcase',
      styleId: 'linear',
      styleName: 'Linear 风格',
      defaultNative: 'dark',
      nativeThemes: {
        light: { id: 'native-linear-light', group: 'light', name: 'Linear 浅色', fullName: 'Linear 原生浅色 · 极净靛紫', swatch: '#5E6AD2', preview: ['#F6F7FA', '#FFFFFF', '#5E6AD2', '#3D7E63', '#1B1D24'] },
        dark: { id: 'native-linear-dark', group: 'dark', name: 'Linear 深色', fullName: 'Linear 原生深色 · 深空靛紫', swatch: '#5E6AD2', preview: ['#0D0E12', '#14151B', '#5E6AD2', '#559477', '#F7F8F8'] }
      },
      name: '线性工单',
      engName: 'Linear Issue Tracker',
      category: '口碑样板',
      icon: '◆',
      accent: '#5E6AD2',
      desc: '高度还原 Linear：内嵌侧栏红黄绿、凹陷圆角主面板、优先级信号条、1px 发丝线与状态圆点流转。',
      tags: ['原生双模式', '1px 发丝线', '信号优先级'],
      render: renderLinearApp,
      previewHtml: `
        <div class="mini-desktop" style="background:var(--bg);padding:4px;">
          <div style="flex:1;display:flex;gap:4px;">
            <div style="width:36px;display:flex;flex-direction:column;gap:3px;padding:3px;"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div><div class="mini-sb-line"></div></div>
            <div style="flex:1;background:var(--surface);border:1px solid var(--border-strong);border-radius:6px;padding:5px;display:flex;flex-direction:column;gap:3px;">
              <div class="mini-row" style="height:12px;border-radius:2px;"><span class="mini-pill" style="border-radius:50%;"></span><span class="mini-bar"></span></div>
              <div class="mini-row" style="height:12px;border-radius:2px;"><span class="mini-pill" style="border-radius:50%;opacity:0.5;"></span><span class="mini-bar short"></span></div>
              <div class="mini-row" style="height:12px;border-radius:2px;"><span class="mini-bar"></span></div>
            </div>
          </div>
        </div>
        <div class="mini-phone"><div class="mini-phone-notch"></div><div class="mini-phone-card"><div class="mini-bar"></div><div class="mini-bar short"></div></div><div class="mini-phone-card"><div class="mini-bar"></div></div></div>`
    },
    {
      id: 'bench-arc',
      group: 'showcase',
      styleId: 'arc',
      styleName: 'Arc 风格',
      defaultNative: 'light',
      nativeThemes: {
        light: { id: 'native-arc-light', group: 'light', name: 'Arc 浅色', fullName: 'Arc 原生浅色 · 浅紫画框', swatch: '#4C5BFF', preview: ['#EEF0FF', '#FFFFFF', '#4C5BFF', '#7C5CFA', '#1B1C31'] },
        dark: { id: 'native-arc-dark', group: 'dark', name: 'Arc 深色', fullName: 'Arc 原生深色 · 暗夜紫框', swatch: '#6D7AFF', preview: ['#131526', '#1B1E34', '#6D7AFF', '#A78BFA', '#F0F2FF'] }
      },
      name: '弧光浏览器',
      engName: 'Arc Spatial Browser',
      category: '口碑样板',
      icon: '◎',
      accent: '#4C5BFF',
      desc: '高度还原 Arc 无顶栏画框：彩色边框包裹圆角内嵌网页、侧栏内嵌窗口控制、3×1 常用瓷砖与左右分屏。',
      tags: ['原生双模式', '无顶栏画框', '左右分屏'],
      render: renderArcApp,
      previewHtml: `
        <div class="mini-desktop" style="padding:4px;background:var(--surface-2);">
          <div style="flex:1;display:flex;gap:4px;">
            <div style="width:36px;display:flex;flex-direction:column;gap:3px;">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:2px;"><div class="mini-tile is-on" style="height:12px;"></div><div class="mini-tile" style="height:12px;"></div></div>
              <div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div>
            </div>
            <div style="flex:1;background:var(--surface);border-radius:7px;border:1px solid var(--border-strong);padding:6px;display:flex;flex-direction:column;gap:4px;"><div class="mini-doc-hero"></div><div class="mini-bar"></div><div class="mini-bar short"></div></div>
          </div>
        </div>
        <div class="mini-phone"><div class="mini-phone-notch"></div><div class="mini-phone-accent" style="height:34px;"></div><div class="mini-phone-card"><div class="mini-bar"></div></div></div>`
    },
    {
      id: 'bench-raycast',
      group: 'showcase',
      styleId: 'raycast',
      styleName: 'Raycast 风格',
      defaultNative: 'dark',
      nativeThemes: {
        light: { id: 'native-raycast-light', group: 'light', name: 'Raycast 浅色', fullName: 'Raycast 原生浅色 · 银雾珊瑚', swatch: '#E84C4C', preview: ['#F2F2F6', '#FFFFFF', '#E84C4C', '#3182CE', '#1B1B1F'] },
        dark: { id: 'native-raycast-dark', group: 'dark', name: 'Raycast 深色', fullName: 'Raycast 原生深色 · 炭灰珊瑚', swatch: '#FF6363', preview: ['#111113', '#1A1A1F', '#FF6363', '#64D2FF', '#F4F4F6'] }
      },
      name: '光束启动器',
      engName: 'Raycast Launcher',
      category: '口碑样板',
      icon: '⚡',
      accent: '#FF6363',
      desc: '高度还原 Raycast：macOS 顶部菜单栏 + 居中无框磨砂悬浮命令窗、应用图标行、元数据预览与底栏键帽。',
      tags: ['原生双模式', '悬浮命令窗', 'macOS 菜单栏'],
      render: renderRaycastApp,
      previewHtml: `
        <div class="mini-desktop" style="padding:10px;background:var(--bg);align-items:center;justify-content:center;">
          <div style="width:92%;height:96%;background:var(--surface);border:1px solid var(--border-strong);border-radius:8px;padding:6px;display:flex;flex-direction:column;gap:4px;">
            <div class="mini-bar" style="height:7px;background:var(--card-accent);opacity:0.75;"></div>
            <div style="flex:1;display:grid;grid-template-columns:1fr 1fr;gap:4px;"><div style="display:flex;flex-direction:column;gap:3px;"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div></div><div class="mini-tile"></div></div>
          </div>
        </div>
        <div class="mini-phone"><div class="mini-phone-notch"></div><div class="mini-phone-card"><div class="mini-bar"></div></div><div class="mini-phone-card"><div class="mini-bar short"></div></div></div>`
    },
    {
      id: 'bench-stripe',
      group: 'showcase',
      styleId: 'stripe',
      styleName: 'Stripe 风格',
      defaultNative: 'light',
      nativeThemes: {
        light: { id: 'native-stripe-light', group: 'light', name: 'Stripe 浅色', fullName: 'Stripe 原生浅色 · 雪白靛紫', swatch: '#635BFF', preview: ['#F6F9FC', '#FFFFFF', '#635BFF', '#0073E6', '#0A2540'] },
        dark: { id: 'native-stripe-dark', group: 'dark', name: 'Stripe 深色', fullName: 'Stripe 原生深色 · 深海靛紫', swatch: '#7A73FF', preview: ['#0B1221', '#121C30', '#7A73FF', '#4DA3FF', '#F1F5F9'] }
      },
      name: '条纹账务',
      engName: 'Stripe Dashboard',
      category: '口碑样板',
      icon: '◈',
      accent: '#635BFF',
      desc: '高度还原 Stripe Web 控制台：双线对比营收 SVG 折线图、右侧 Balance/Payouts 栏、Test Mode 沙盒横幅。',
      tags: ['原生双模式', '双线营收图', '金融控制台'],
      render: renderStripeApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-content">
            <div class="mini-sb"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div></div>
            <div class="mini-main"><svg viewBox="0 0 120 40" style="width:100%;height:42px;background:var(--surface);border:1px solid var(--border);border-radius:5px;"><polyline points="4,34 26,26 48,29 72,16 96,12 116,6" fill="none" stroke="var(--card-accent)" stroke-width="2.5" /></svg><div class="mini-row"><span class="mini-pill"></span><span class="mini-bar"></span></div></div>
          </div>
        </div>
        <div class="mini-phone"><div class="mini-phone-notch"></div><div class="mini-phone-card" style="height:40px;"><div class="mini-bar" style="background:var(--card-accent);"></div></div><div class="mini-phone-card"><div class="mini-bar short"></div></div></div>`
    },
    {
      id: 'bench-things',
      group: 'showcase',
      styleId: 'things',
      styleName: 'Things 3 风格',
      defaultNative: 'light',
      nativeThemes: {
        light: { id: 'native-things-light', group: 'light', name: 'Things 浅色', fullName: 'Things 3 原生浅色 · 纸白天蓝', swatch: '#2F80ED', preview: ['#F5F6F8', '#FFFFFF', '#2F80ED', '#D19B26', '#1F2329'] },
        dark: { id: 'native-things-dark', group: 'dark', name: 'Things 深色', fullName: 'Things 3 原生深色 · 暗炭天蓝', swatch: '#4D9BF7', preview: ['#191C22', '#22262E', '#4D9BF7', '#E0B24C', '#EFF2F7'] }
      },
      name: '物语清单',
      engName: 'Things 3 macOS',
      category: '口碑样板',
      icon: '★',
      accent: '#2F80ED',
      desc: '高度还原 Things 3：彩色标志侧栏（蓝收件箱/金星今天/红日程）、环形项目进度、原地弹开白卡与居中底栏。',
      tags: ['原生双模式', '原地弹卡', '环形进度'],
      render: renderThingsApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-content">
            <div class="mini-sb"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div></div>
            <div class="mini-main" style="background:var(--surface);"><div style="border-radius:6px;border:1px solid var(--border-strong);padding:6px;display:flex;flex-direction:column;gap:4px;"><div class="mini-bar" style="background:var(--card-accent);width:68%;"></div><div class="mini-bar short"></div></div><div class="mini-bar" style="margin-top:4px;"></div></div>
          </div>
        </div>
        <div class="mini-phone"><div class="mini-phone-notch"></div><div class="mini-phone-card"><div class="mini-bar"></div></div><div style="width:18px;height:18px;border-radius:50%;background:var(--card-accent);margin-left:auto;margin-top:auto;"></div></div>`
    },
    {
      id: 'bench-cron',
      group: 'showcase',
      styleId: 'cron',
      styleName: 'Cron 日历风格',
      defaultNative: 'dark',
      nativeThemes: {
        light: { id: 'native-cron-light', group: 'light', name: 'Cron 浅色', fullName: 'Cron 原生浅色 · 极简朱红', swatch: '#E04B4B', preview: ['#F7F7F7', '#FFFFFF', '#E04B4B', '#3D82B0', '#1F1F1F'] },
        dark: { id: 'native-cron-dark', group: 'dark', name: 'Cron 深色', fullName: 'Cron 原生深色 · 炭黑朱红', swatch: '#EB5757', preview: ['#171717', '#1F1F1F', '#EB5757', '#529CCA', '#F2F2F2'] }
      },
      name: '时序日历',
      engName: 'Notion Calendar',
      category: '口碑样板',
      icon: '📅',
      accent: '#EB5757',
      desc: '高度还原 Notion Calendar (Cron)：左侧迷你月历与日历色标、中栏周时间轴+朱红当前时间标签、右栏入会与文档卡。',
      tags: ['原生双模式', '实时红线', '周时间轴'],
      render: renderCronApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-content">
            <div class="mini-sb"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div></div>
            <div class="mini-main" style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;"><div style="border-left:2px solid var(--card-accent);background:var(--surface);border-radius:3px;height:44px;"></div><div style="border-left:2px solid var(--card-accent);background:var(--surface);border-radius:3px;height:36px;margin-top:18px;opacity:0.75;"></div><div style="border-left:2px solid var(--card-accent);background:var(--surface);border-radius:3px;height:50px;margin-top:6px;"></div></div>
          </div>
        </div>
        <div class="mini-phone"><div class="mini-phone-notch"></div><div class="mini-phone-card" style="border-left:3px solid var(--card-accent);"><div class="mini-bar"></div></div><div class="mini-phone-card" style="border-left:3px solid var(--card-accent);opacity:0.7;"><div class="mini-bar short"></div></div></div>`
    }
  );
})();
