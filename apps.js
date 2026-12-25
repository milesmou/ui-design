(function () {
  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function winChrome(title, statusRight, statusLeft, version, bodyHtml, extraBottomHtml = '') {
    return `
      <div class="win-titlebar">
        <div class="win-lights">
          <span class="w-dot" style="background:#FF5F56"></span>
          <span class="w-dot" style="background:#FFBD2E"></span>
          <span class="w-dot" style="background:#27C93F"></span>
          <span class="win-title">${esc(title)}</span>
        </div>
        <button class="win-search" data-open-cmd="1" type="button">
          <span>⌕ 快速切换主题配色…</span>
          <span class="kbd">⌘K</span>
        </button>
        ${statusRight}
      </div>
      ${bodyHtml}
      ${extraBottomHtml}
      <div class="win-statusbar mono">
        <span>${statusLeft}</span>
        <span>${esc(version)}</span>
      </div>
    `;
  }

  function themeCardHtml(theme) {
    return `
      <div class="sb-section">当前主题色板</div>
      <div class="card" style="padding:10px;display:flex;flex-direction:column;gap:7px;margin-top:4px;">
        <div style="font-size:12px;font-weight:700;">${esc(theme.fullName)}</div>
        <div style="display:flex;gap:5px;">
          ${theme.preview.map((hex) => `<span style="width:16px;height:16px;border-radius:50%;background:${hex};border:1px solid var(--border-strong);"></span>`).join('')}
        </div>
        <div style="font-size:10.5px;color:var(--muted);">桌移双端共用语义变量</div>
      </div>
    `;
  }

  window.__APP_HELPERS__ = { esc, winChrome, themeCardHtml };

  /* ============================================================
     1. 轻舟任务 — 效率与项目管理
     ============================================================ */
  const taskState = {
    dtab: 'tasks',
    mtab: 'tasks',
    filter: 'all',
    selectedId: 1,
    items: [
      { id: 1, title: '完成 10 套主题配色对比度验收', tag: '设计系统', pri: '高优', priCls: 'b-danger', due: '今天 16:00', done: false, note: '覆盖 5 套浅色与 5 套深色方案，确认按钮、输入框校验与卡片边框层级清晰。' },
      { id: 2, title: '评审移动端底部操作表手势交互', tag: '移动 App', pri: '中优', priCls: 'b-primary', due: '明天 10:30', done: false, note: '检查 375px 小屏下 Bottom Sheet 弹出过渡与安全区留白。' },
      { id: 3, title: '桌面端快捷键 ⌘K 命令面板联调', tag: '桌面软件', pri: '中优', priCls: 'b-info', due: '本周五', done: false, note: '支持快速切换主题配色与跨端状态同步。' },
      { id: 4, title: '完成多场景软件卡片规范评审', tag: '产品设计', pri: '常规', priCls: 'b-success', due: '已完成', done: true, note: '6 种典型功能软件均已覆盖桌面与移动端同屏预览。' }
    ]
  };

  function renderTasksApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, theme, toast, openSheet, closeSheet, rerender } = ctx;
    const todoCount = taskState.items.filter((t) => !t.done).length;
    const filtered = taskState.items.filter((t) => (taskState.filter === 'all' ? true : taskState.filter === 'todo' ? !t.done : t.done));
    const sel = taskState.items.find((x) => x.id === taskState.selectedId) || taskState.items[0];

    let mainHtml = '';
    if (taskState.dtab === 'tasks') {
      mainHtml = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <div>
            <h2 style="font-size:17px;font-weight:800;">今日重点事项</h2>
            <div style="font-size:12px;color:var(--muted);">点击任意条目在右侧检查器编辑，勾选状态与手机 App 实时同步</div>
          </div>
          <div class="seg">
            <button class="seg-btn ${taskState.filter === 'all' ? 'is-active' : ''}" data-tf="all" type="button">全部</button>
            <button class="seg-btn ${taskState.filter === 'todo' ? 'is-active' : ''}" data-tf="todo" type="button">进行中</button>
            <button class="seg-btn ${taskState.filter === 'done' ? 'is-active' : ''}" data-tf="done" type="button">已完成</button>
          </div>
        </div>
        <div style="display:flex;gap:8px;">
          <div class="input-box" style="flex:1;">
            <input id="tNewInp" type="text" placeholder="输入新任务按回车添加（同步到手机端）…" />
          </div>
          <button class="btn btn-primary" id="tAddBtn" type="button">+ 新建</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${filtered.map((t) => `
            <div class="task-item ${t.done ? 'is-done' : ''} ${sel && t.id === sel.id ? 'is-selected' : ''}" data-tid="${t.id}">
              <input class="task-cb" type="checkbox" ${t.done ? 'checked' : ''} data-ttoggle="${t.id}" />
              <div style="flex:1;min-width:0;">
                <div class="task-title">${esc(t.title)}</div>
                <div class="task-meta">${esc(t.tag)} · ${esc(t.due)}</div>
              </div>
              <span class="badge ${t.priCls}">${esc(t.pri)}</span>
            </div>
          `).join('') || `<div class="card" style="text-align:center;color:var(--muted);padding:26px;">当前筛选条件下暂无任务</div>`}
        </div>
      `;
    } else if (taskState.dtab === 'board') {
      mainHtml = `
        <h2 style="font-size:17px;font-weight:800;">迭代进度概览</h2>
        <div class="kpi-row">
          <div class="card"><div style="font-size:11.5px;color:var(--muted);">本周完成率</div><div class="kpi-val mono">86.4%</div><span class="badge b-success">+6.2%</span></div>
          <div class="card"><div style="font-size:11.5px;color:var(--muted);">活跃协作成员</div><div class="kpi-val mono">24</div><span class="badge b-primary">在线 18</span></div>
          <div class="card"><div style="font-size:11.5px;color:var(--muted);">临期提醒</div><div class="kpi-val mono">2</div><span class="badge b-warning">需优先</span></div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>里程碑模块</th><th>负责人</th><th>进度</th><th>状态</th></tr></thead>
            <tbody>
              <tr><td style="font-weight:600;">跨端主题令牌</td><td>林知微</td><td class="mono">100%</td><td><span class="badge b-success">已完成</span></td></tr>
              <tr><td style="font-weight:600;">移动端底栏与抽屉</td><td>周明轩</td><td class="mono">82%</td><td><span class="badge b-primary">进行中</span></td></tr>
              <tr><td style="font-weight:600;">快捷键命令面板</td><td>沈书妍</td><td class="mono">45%</td><td><span class="badge b-warning">评审中</span></td></tr>
            </tbody>
          </table>
        </div>
      `;
    } else {
      mainHtml = `
        <h2 style="font-size:17px;font-weight:800;">客户端偏好设置</h2>
        <div class="card" style="display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div><div style="font-size:13px;font-weight:650;">开机自动启动客户端</div><div style="font-size:11.5px;color:var(--muted);">登录后在系统托盘静默运行</div></div>
            <button class="ui-switch is-on" data-sw="1" type="button"></button>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div><div style="font-size:13px;font-weight:650;">临期任务桌面弹窗提醒</div><div style="font-size:11.5px;color:var(--muted);">任务截止前 30 分钟推送提醒</div></div>
            <button class="ui-switch is-on" data-sw="1" type="button"></button>
          </div>
          <div class="grid-2">
            <div>
              <div style="font-size:12px;font-weight:600;margin-bottom:5px;">同步节点（正常）</div>
              <div class="input-box is-success"><input value="sync-cn-east.qingzhou.app" /><span style="color:var(--success);font-weight:800;">✓</span></div>
            </div>
            <div>
              <div style="font-size:12px;font-weight:600;margin-bottom:5px;">告警邮箱（异常校验）</div>
              <div class="input-box is-danger"><input value="admin@" /><span style="color:var(--danger);font-weight:800;">✕</span></div>
            </div>
          </div>
        </div>
      `;
    }

    const inspectorHtml = sel ? `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:11.5px;font-weight:700;color:var(--muted);">属性检查器</span>
        <span class="badge ${sel.done ? 'b-success' : sel.priCls}">${sel.done ? '已完成' : esc(sel.pri)}</span>
      </div>
      <div style="font-size:14.5px;font-weight:750;line-height:1.4;">${esc(sel.title)}</div>
      <div style="display:flex;flex-direction:column;gap:6px;font-size:12px;">
        <div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border);"><span style="color:var(--muted);">所属模块</span><strong>${esc(sel.tag)}</strong></div>
        <div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border);"><span style="color:var(--muted);">截止时间</span><span class="mono">${esc(sel.due)}</span></div>
      </div>
      <div>
        <div style="font-size:11.5px;font-weight:600;color:var(--muted);margin-bottom:5px;">备注说明</div>
        <textarea id="tInsNote" style="width:100%;min-height:92px;padding:9px;border-radius:8px;border:1px solid var(--border-strong);background:var(--bg);color:var(--text);font-size:12px;font-family:inherit;resize:vertical;outline:none;">${esc(sel.note)}</textarea>
      </div>
      <div style="display:flex;flex-direction:column;gap:7px;margin-top:auto;">
        <button class="btn btn-primary btn-sm" id="tInsToggle" type="button">${sel.done ? '标为未完成' : '✓ 标记为已完成'}</button>
        <button class="btn btn-outline btn-sm" style="color:var(--danger);" id="tInsDel" type="button">删除该事项</button>
      </div>
    ` : `<div style="color:var(--muted);font-size:12.5px;padding-top:20px;text-align:center;">未选中任务</div>`;

    desktopEl.innerHTML = winChrome(
      '轻舟任务 · Desktop Workspace',
      '<span class="badge b-success"><span class="dot"></span>云端已同步</span>',
      '<span style="color:var(--success);">●</span> 工作区在线 · 延迟 16ms',
      '轻舟 v2.4.0',
      `<div class="win-body">
        <aside class="win-sidebar">
          <div class="sb-section">工作空间</div>
          <button class="sb-nav ${taskState.dtab === 'tasks' ? 'is-active' : ''}" data-dtab="tasks" type="button"><span>✓ 任务清单</span><span class="sb-pill">${todoCount}</span></button>
          <button class="sb-nav ${taskState.dtab === 'board' ? 'is-active' : ''}" data-dtab="board" type="button"><span>📊 迭代看板</span></button>
          <button class="sb-nav ${taskState.dtab === 'settings' ? 'is-active' : ''}" data-dtab="settings" type="button"><span>⚙️ 偏好设置</span></button>
          ${themeCardHtml(theme)}
        </aside>
        <section class="win-main">${mainHtml}</section>
        <aside class="win-inspector">${inspectorHtml}</aside>
      </div>`
    );

    // Desktop bindings
    desktopEl.querySelectorAll('[data-dtab]').forEach((b) => b.addEventListener('click', () => { taskState.dtab = b.dataset.dtab; rerender(); }));
    desktopEl.querySelectorAll('[data-tf]').forEach((b) => b.addEventListener('click', () => { taskState.filter = b.dataset.tf; rerender(); }));
    desktopEl.querySelectorAll('[data-tid]').forEach((el) => el.addEventListener('click', (e) => {
      if (e.target.matches('input[type="checkbox"]')) return;
      taskState.selectedId = Number(el.dataset.tid);
      rerender();
    }));
    desktopEl.querySelectorAll('[data-ttoggle]').forEach((cb) => cb.addEventListener('change', () => {
      const it = taskState.items.find((x) => x.id === Number(cb.dataset.ttoggle));
      if (it) { it.done = !it.done; rerender(); }
    }));
    const addTask = (val) => {
      const clean = val.trim();
      if (!clean) return;
      const item = { id: Date.now(), title: clean, tag: '新建', pri: '中优', priCls: 'b-primary', due: '今天', done: false, note: '刚刚创建的桌移同步任务。' };
      taskState.items.unshift(item);
      taskState.selectedId = item.id;
      toast('已新建任务（桌移同步）');
      rerender();
    };
    const inp = desktopEl.querySelector('#tNewInp');
    desktopEl.querySelector('#tAddBtn')?.addEventListener('click', () => addTask(inp.value));
    inp?.addEventListener('keydown', (e) => { if (e.key === 'Enter') addTask(inp.value); });
    desktopEl.querySelector('#tInsNote')?.addEventListener('input', (e) => { if (sel) sel.note = e.target.value; });
    desktopEl.querySelector('#tInsToggle')?.addEventListener('click', () => { if (sel) { sel.done = !sel.done; rerender(); } });
    desktopEl.querySelector('#tInsDel')?.addEventListener('click', () => {
      if (!sel) return;
      taskState.items = taskState.items.filter((x) => x.id !== sel.id);
      taskState.selectedId = taskState.items[0]?.id || null;
      toast('已移除事项');
      rerender();
    });
    desktopEl.querySelectorAll('[data-sw]').forEach((sw) => sw.addEventListener('click', () => sw.classList.toggle('is-on')));

    // Mobile Tabs & Body
    mobileTabEl.className = 'm-tabbar cols-4';
    mobileTabEl.innerHTML = [
      { id: 'tasks', icon: '✓', label: '任务' },
      { id: 'stats', icon: '📊', label: '统计' },
      { id: 'inbox', icon: '🔔', label: '通知' },
      { id: 'me', icon: '👤', label: '我的' }
    ].map((t) => `<button class="m-tab ${taskState.mtab === t.id ? 'is-active' : ''}" data-mt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-mt]').forEach((b) => b.addEventListener('click', () => { taskState.mtab = b.dataset.mt; rerender(); }));

    if (taskState.mtab === 'tasks') {
      setMobileHeader('今日任务', `剩余 ${todoCount} 项待完成`);
      setFab(true, () => addTask(`移动端快速事项 #${taskState.items.length + 1}`));
      mobileBodyEl.innerHTML = `
        <div class="m-chips">
          <button class="m-chip ${taskState.filter === 'all' ? 'is-active' : ''}" data-mf="all" type="button">全部 (${taskState.items.length})</button>
          <button class="m-chip ${taskState.filter === 'todo' ? 'is-active' : ''}" data-mf="todo" type="button">进行中</button>
          <button class="m-chip ${taskState.filter === 'done' ? 'is-active' : ''}" data-mf="done" type="button">已完成</button>
        </div>
        ${filtered.map((t) => `
          <div class="task-item ${t.done ? 'is-done' : ''}" data-mtid="${t.id}">
            <input class="task-cb" type="checkbox" ${t.done ? 'checked' : ''} data-mtog="${t.id}" />
            <div style="flex:1;min-width:0;">
              <div class="task-title" style="font-size:12.5px;">${esc(t.title)}</div>
              <div class="task-meta">${esc(t.tag)} · ${esc(t.due)}</div>
            </div>
            <span class="badge ${t.priCls}">${esc(t.pri)}</span>
          </div>
        `).join('')}
      `;
      mobileBodyEl.querySelectorAll('[data-mf]').forEach((b) => b.addEventListener('click', () => { taskState.filter = b.dataset.mf; rerender(); }));
      mobileBodyEl.querySelectorAll('[data-mtog]').forEach((cb) => cb.addEventListener('change', () => {
        const it = taskState.items.find((x) => x.id === Number(cb.dataset.mtog));
        if (it) { it.done = !it.done; rerender(); }
      }));
      mobileBodyEl.querySelectorAll('[data-mtid]').forEach((el) => el.addEventListener('click', (e) => {
        if (e.target.matches('input[type="checkbox"]')) return;
        const cur = taskState.items.find((x) => x.id === Number(el.dataset.mtid));
        if (!cur) return;
        openSheet(`
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="badge ${cur.priCls}">${esc(cur.tag)} · ${esc(cur.pri)}</span>
            <span style="font-size:11.5px;color:var(--muted);">${esc(cur.due)}</span>
          </div>
          <strong style="font-size:15px;">${esc(cur.title)}</strong>
          <p style="font-size:12.5px;color:var(--text-2);line-height:1.6;">${esc(cur.note)}</p>
          <button class="btn btn-primary" id="msTaskTog" type="button">${cur.done ? '恢复为进行中' : '✓ 标记为已完成'}</button>
          <button class="btn btn-secondary" id="msCloseBtn" type="button">关闭</button>
        `, (box) => {
          box.querySelector('#msTaskTog').addEventListener('click', () => { cur.done = !cur.done; closeSheet(); rerender(); });
          box.querySelector('#msCloseBtn').addEventListener('click', closeSheet);
        });
      }));
    } else if (taskState.mtab === 'stats') {
      setMobileHeader('数据统计', '本周执行概览');
      setFab(false);
      const done = taskState.items.filter((t) => t.done).length;
      const pct = taskState.items.length ? Math.round((done / taskState.items.length) * 100) : 0;
      mobileBodyEl.innerHTML = `
        <div class="card">
          <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:8px;"><span>任务完成进度</span><strong class="mono">${pct}%</strong></div>
          <div class="prog-track"><div class="prog-fill" style="width:${pct}%;"></div></div>
        </div>
        <div class="grid-2" style="grid-template-columns:1fr 1fr;">
          <div class="card"><div style="font-size:11px;color:var(--muted);">已完成</div><div class="kpi-val mono" style="color:var(--success);">${done}</div></div>
          <div class="card"><div style="font-size:11px;color:var(--muted);">待处理</div><div class="kpi-val mono" style="color:var(--primary);">${todoCount}</div></div>
        </div>
        <div class="alert a-info">ℹ 切换顶部 10 套主题配色，可同时观察桌面与移动端卡片的文字可读性。</div>
      `;
    } else if (taskState.mtab === 'inbox') {
      setMobileHeader('消息通知', '2 条未读提醒');
      setFab(false);
      mobileBodyEl.innerHTML = `
        <div class="m-group">
          <div class="m-cell"><div><div style="font-weight:650;">配色方案同步完成</div><div style="font-size:11px;color:var(--muted);">刚刚 · 桌面端</div></div><span class="badge b-success">已读</span></div>
          <div class="m-cell"><div><div style="font-weight:650;">移动端 Bottom Sheet 评审</div><div style="font-size:11px;color:var(--muted);">10 分钟前 · 设计组</div></div><span class="badge b-danger">未读</span></div>
          <div class="m-cell"><div><div style="font-weight:650;">每周效率周报已生成</div><div style="font-size:11px;color:var(--muted);">昨天 18:00 · 系统</div></div><span class="badge b-neutral">查看</span></div>
        </div>
      `;
    } else {
      setMobileHeader('我的与设置', '原生分组列表');
      setFab(false);
      mobileBodyEl.innerHTML = `
        <div class="m-group">
          <div class="m-cell"><span>🔔 消息推送提醒</span><button class="ui-switch is-on" data-msw="1" type="button"></button></div>
          <div class="m-cell"><span>👆 触感反馈 Haptics</span><button class="ui-switch is-on" data-msw="1" type="button"></button></div>
          <div class="m-cell"><span>💾 离线缓存</span><span class="mono" style="color:var(--muted);">24.6 MB</span></div>
        </div>
      `;
      mobileBodyEl.querySelectorAll('[data-msw]').forEach((sw) => sw.addEventListener('click', () => sw.classList.toggle('is-on')));
    }
  }

  /* ============================================================
     2. 星澜笔记 — 知识库与双链文档
     ============================================================ */
  const noteState = {
    selectedId: 'n1',
    mtab: 'list',
    docs: [
      {
        id: 'n1',
        title: '跨端设计系统色彩规范 v3',
        folder: '设计体系',
        updated: '2 分钟前',
        starred: true,
        tags: ['#设计规范', '#配色'],
        callout: '核心原则：表面层级由 --bg / --surface / --surface-2 区分，避免高饱和纯色面积过大。',
        body: '本文档定义了桌面软件与移动 App 共用的语义化色彩变量，确保在浅色与深色 10 套主题下都保持清晰的信息层级与阅读舒适度。\n\n在卡片、输入框与边栏中统一使用低对比描边（--border）与强调聚焦态（--primary-soft）。',
        checks: [
          { text: '校验正文与背景对比度 >= 7:1', done: true },
          { text: '统一深色模式下的高亮边框透明度', done: false }
        ],
        links: ['2026 Q2 产品路线图', '暗黑模式字体渲染调研']
      },
      {
        id: 'n2',
        title: '2026 Q2 产品路线图',
        folder: '产品规划',
        updated: '今天 11:20',
        starred: true,
        tags: ['#规划', '#里程碑'],
        callout: '本季度核心目标：上线双链图谱、离线优先引擎与多端实时协同编辑。',
        body: '4 月完成桌面端 Markdown 块级编辑器重构；5 月启动移动端离线同步与手势摘录功能；6 月开放社区主题插件市场。',
        checks: [
          { text: '完成本地 SQLite 加密缓存', done: true },
          { text: '评审移动端快速剪藏面板', done: true }
        ],
        links: ['跨端设计系统色彩规范 v3']
      },
      {
        id: 'n3',
        title: '周三设计走查会议纪要',
        folder: '会议记录',
        updated: '昨天',
        starred: false,
        tags: ['#纪要', '#评审'],
        callout: '结论：主页改为多场景软件卡片网格，点击进入后再展示主题配色切换栏。',
        body: '参会人员确认了桌移同屏作为默认预览模式，移除了多余的单端切换按钮，让视觉设计师能够直接在一屏内评估跨端一致性。',
        checks: [
          { text: '补充影音、监控与财务类软件示例', done: true }
        ],
        links: ['跨端设计系统色彩规范 v3']
      }
    ]
  };

  function renderNotesApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, theme, toast, rerender } = ctx;
    const doc = noteState.docs.find((d) => d.id === noteState.selectedId) || noteState.docs[0];

    desktopEl.innerHTML = winChrome(
      '星澜笔记 · Editorial Reading Canvas',
      '<span class="badge b-neutral">杂志衬线 · 双栏纸感</span>',
      `字数 ${doc.body.length} · 自动保存于 ${doc.updated}`,
      '星澜 v1.9.2',
      `<div class="win-body-2col">
        <aside class="win-sidebar" style="background:var(--surface-2);">
          <button class="btn btn-outline btn-sm" id="nNewDocBtn" type="button" style="margin-bottom:8px;">+ 撰写新篇</button>
          <div class="sb-section">文集目录 (${noteState.docs.length})</div>
          ${noteState.docs.map((d) => `
            <button class="sb-nav ${d.id === doc.id ? 'is-active' : ''}" data-nid="${d.id}" type="button">
              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${d.starred ? '★ ' : '— '}${esc(d.title)}</span>
            </button>
          `).join('')}
          <div class="sb-section" style="margin-top:12px;">反向引用</div>
          ${doc.links.map((lk) => `<div style="font-size:11.5px;color:var(--text-2);padding:5px 8px;">↳ ${esc(lk)}</div>`).join('')}
          ${themeCardHtml(theme)}
        </aside>
        <section class="win-main">
          <div class="editorial-sheet">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div class="row">
                <span style="font-size:11.5px;color:var(--muted);letter-spacing:0.06em;">${esc(doc.folder)} / ${esc(doc.updated)}</span>
                ${doc.tags.map((t) => `<span style="font-size:11.5px;color:var(--primary);font-weight:600;">${esc(t)}</span>`).join('')}
              </div>
              <button class="btn btn-ghost btn-xs" id="nStarBtn" type="button">${doc.starred ? '★ 已收藏' : '☆ 收藏'}</button>
            </div>
            <input class="doc-title-input" id="nTitleInp" value="${esc(doc.title)}" />
            <div class="doc-callout">“${esc(doc.callout)}”</div>
            <textarea class="doc-editor-area" id="nBodyInp">${esc(doc.body)}</textarea>
            <div class="card" style="display:flex;flex-direction:column;gap:8px;">
              <div class="editorial-serif" style="font-size:13px;font-weight:700;color:var(--muted);">修订核对清单</div>
              ${doc.checks.map((c, idx) => `
                <label style="display:flex;align-items:center;gap:9px;font-size:13px;cursor:pointer;${c.done ? 'text-decoration:line-through;opacity:0.55;' : ''}">
                  <input type="checkbox" class="task-cb" data-nchk="${idx}" ${c.done ? 'checked' : ''} />
                  <span>${esc(c.text)}</span>
                </label>
              `).join('')}
            </div>
          </div>
        </section>
      </div>`
    );

    const createNote = () => {
      const id = 'n' + Date.now();
      noteState.docs.unshift({
        id,
        title: `灵感速记 #${noteState.docs.length + 1}`,
        folder: '收集箱',
        updated: '刚刚',
        starred: false,
        tags: ['#灵感'],
        callout: '随时记录跨端 UI 配色灵感与交互想法。',
        body: '在此输入正文内容，移动端将实时同步展示。',
        checks: [{ text: '整理为正式文档', done: false }],
        links: ['跨端设计系统色彩规范 v3']
      });
      noteState.selectedId = id;
      toast('已新建文档（桌移同步）');
      rerender();
    };

    desktopEl.querySelector('#nNewDocBtn')?.addEventListener('click', createNote);
    desktopEl.querySelectorAll('[data-nid]').forEach((b) => b.addEventListener('click', () => { noteState.selectedId = b.dataset.nid; rerender(); }));
    desktopEl.querySelector('#nStarBtn')?.addEventListener('click', () => { doc.starred = !doc.starred; rerender(); });
    desktopEl.querySelector('#nTitleInp')?.addEventListener('input', (e) => { doc.title = e.target.value; renderNotesMobile(ctx); });
    desktopEl.querySelector('#nBodyInp')?.addEventListener('input', (e) => { doc.body = e.target.value; renderNotesMobile(ctx); });
    desktopEl.querySelectorAll('[data-nchk]').forEach((cb) => cb.addEventListener('change', () => {
      const idx = Number(cb.dataset.nchk);
      doc.checks[idx].done = !doc.checks[idx].done;
      rerender();
    }));

    renderNotesMobile(ctx, createNote);
  }

  function renderNotesMobile(ctx, createNote) {
    const { mobileBodyEl, mobileTabEl, setMobileHeader, setFab, rerender } = ctx;
    const doc = noteState.docs.find((d) => d.id === noteState.selectedId) || noteState.docs[0];

    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'list', icon: '📚', label: '文档库' },
      { id: 'reader', icon: '📖', label: '阅读' },
      { id: 'starred', icon: '★', label: '收藏' }
    ].map((t) => `<button class="m-tab ${noteState.mtab === t.id ? 'is-active' : ''}" data-nmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-nmt]').forEach((b) => b.addEventListener('click', () => { noteState.mtab = b.dataset.nmt; rerender(); }));

    if (noteState.mtab === 'reader') {
      setMobileHeader('文档阅读器', doc.folder);
      setFab(false);
      mobileBodyEl.innerHTML = `
        <div class="card" style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
            <strong style="font-size:15px;line-height:1.4;">${esc(doc.title)}</strong>
            <button class="btn btn-soft btn-xs" id="mnStar" type="button">${doc.starred ? '★' : '☆'}</button>
          </div>
          <div class="doc-callout" style="font-size:12px;">${esc(doc.callout)}</div>
          <p style="font-size:12.5px;color:var(--text-2);line-height:1.65;white-space:pre-line;">${esc(doc.body)}</p>
          <div style="border-top:1px solid var(--border);padding-top:8px;display:flex;flex-direction:column;gap:6px;">
            ${doc.checks.map((c, idx) => `
              <label style="display:flex;align-items:center;gap:7px;font-size:12px;${c.done ? 'text-decoration:line-through;opacity:0.6;' : ''}">
                <input type="checkbox" class="task-cb" data-mnchk="${idx}" ${c.done ? 'checked' : ''} />
                <span>${esc(c.text)}</span>
              </label>
            `).join('')}
          </div>
        </div>
      `;
      mobileBodyEl.querySelector('#mnStar')?.addEventListener('click', () => { doc.starred = !doc.starred; rerender(); });
      mobileBodyEl.querySelectorAll('[data-mnchk]').forEach((cb) => cb.addEventListener('change', () => {
        doc.checks[Number(cb.dataset.mnchk)].done = !doc.checks[Number(cb.dataset.mnchk)].done;
        rerender();
      }));
    } else {
      const list = noteState.mtab === 'starred' ? noteState.docs.filter((d) => d.starred) : noteState.docs;
      setMobileHeader(noteState.mtab === 'starred' ? '星标收藏' : '全部文档', `共 ${list.length} 篇笔记`);
      setFab(Boolean(createNote), createNote);
      mobileBodyEl.innerHTML = list.map((d) => `
        <div class="task-item ${d.id === doc.id ? 'is-selected' : ''}" data-mnid="${d.id}" style="flex-direction:column;align-items:stretch;gap:6px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <div class="task-title" style="font-size:13px;">${d.starred ? '★ ' : ''}${esc(d.title)}</div>
            <span class="badge b-neutral">${esc(d.folder)}</span>
          </div>
          <div style="font-size:11.5px;color:var(--text-2);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${esc(d.body)}</div>
          <div style="font-size:10.5px;color:var(--muted);">${esc(d.updated)} · ${d.tags.join(' ')}</div>
        </div>
      `).join('') || `<div class="card" style="text-align:center;color:var(--muted);">暂无收藏文档</div>`;
      mobileBodyEl.querySelectorAll('[data-mnid]').forEach((el) => el.addEventListener('click', () => {
        noteState.selectedId = el.dataset.mnid;
        noteState.mtab = 'reader';
        rerender();
      }));
    }
  }

  /* ============================================================
     3. 瞬音云盘 — 音乐与播客播放器
     ============================================================ */
  const mediaState = {
    dtab: 'discover',
    mtab: 'now',
    playing: true,
    currentIdx: 0,
    progress: 42,
    tracks: [
      { id: 1, title: 'Midnight Glass', artist: 'Luna Echo', album: 'Neon Horizons', dur: '03:48', icon: '🌙', liked: true, lyrics: ['城市灯火在窗外轻轻流动', '耳机里的频率刚好与心跳同拍', '深浅光影在屏幕边缘缓缓切换', '这一刻只剩下纯粹的旋律'] },
      { id: 2, title: 'Morning Paper & Coffee', artist: 'Koto Trio', album: 'Warm Daylight', dur: '04:12', icon: '☕', liked: true, lyrics: ['清晨第一缕阳光落在纸页上', '温和的木吉他拨动慢节奏', '无需匆忙，一切都井然有序', '在暖色调里开启专注的一天'] },
      { id: 3, title: 'Emerald Rain', artist: 'Sora Field', album: 'Botanical Lo-Fi', dur: '03:26', icon: '🌿', liked: false, lyrics: ['雨滴轻敲玻璃温室的屋檐', '合成器铺开柔和的绿意回声', '呼吸放慢，思绪渐渐变得清澈', '雨后森林的气息扑面而来'] },
      { id: 4, title: '设计系统漫谈 EP.24', artist: '前端电台', album: '产品与美学播客', dur: '28:15', icon: '🎙️', liked: false, lyrics: ['本期聊聊如何构建多主题色彩令牌', '桌面客户端与移动端的视觉平衡点', '深色模式下如何避免高对比疲劳', '听众问答与实战技巧分享'] }
    ]
  };

  function renderMediaApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, theme, rerender } = ctx;
    const cur = mediaState.tracks[mediaState.currentIdx];
    const list = mediaState.dtab === 'liked' ? mediaState.tracks.filter((t) => t.liked) : mediaState.tracks;

    const playerBarHtml = `
      <div class="player-bar">
        <div style="display:flex;align-items:center;gap:10px;min-width:160px;">
          <div style="width:36px;height:36px;border-radius:8px;background:var(--primary-soft);display:grid;place-items:center;font-size:18px;">${cur.icon}</div>
          <div style="min-width:0;">
            <div style="font-size:12.5px;font-weight:750;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(cur.title)}</div>
            <div style="font-size:11px;color:var(--muted);">${esc(cur.artist)}</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <button class="btn btn-ghost btn-xs" data-mact="prev" type="button">⏮</button>
          <button class="btn btn-primary btn-sm" data-mact="play" type="button" style="width:36px;padding:0;">${mediaState.playing ? '⏸' : '▶'}</button>
          <button class="btn btn-ghost btn-xs" data-mact="next" type="button">⏭</button>
        </div>
        <div style="flex:1;max-width:280px;display:flex;align-items:center;gap:8px;">
          <span class="mono" style="font-size:11px;color:var(--muted);">01:36</span>
          <input type="range" min="0" max="100" value="${mediaState.progress}" id="dMediaProg" style="flex:1;accent-color:var(--primary);" />
          <span class="mono" style="font-size:11px;color:var(--muted);">${cur.dur}</span>
        </div>
      </div>
    `;

    desktopEl.innerHTML = winChrome(
      '瞬音云盘 · Spatial Glass Audio',
      `<span class="badge b-primary">${mediaState.playing ? '● 沉浸播放中' : '已暂停'}</span>`,
      '玻璃拟态 · 空间音频 FLAC 96kHz',
      '瞬音 v3.1.0',
      `<div class="win-body-full">
        <div class="win-top-nav">
          <div class="win-nav-tabs">
            <button class="win-nav-tab ${mediaState.dtab === 'discover' ? 'is-active' : ''}" data-mdtab="discover" type="button">🎧 精选歌单 (${mediaState.tracks.length})</button>
            <button class="win-nav-tab ${mediaState.dtab === 'liked' ? 'is-active' : ''}" data-mdtab="liked" type="button">♥ 我喜欢的 (${mediaState.tracks.filter((t) => t.liked).length})</button>
          </div>
          <span style="font-size:11.5px;color:var(--muted);">当前主题：${esc(theme.name)}</span>
        </div>
        <div class="glass-stage">
          <div class="media-hero">
            <div class="album-art" style="border-radius:18px;">${cur.icon}</div>
            <div style="flex:1;min-width:0;">
              <div style="font-size:11px;opacity:0.86;font-weight:700;">AMBIENT STAGE · 桌移接力播放</div>
              <div style="font-size:22px;font-weight:850;margin:3px 0;">${esc(cur.title)}</div>
              <div style="font-size:12.5px;opacity:0.9;">${esc(cur.artist)} · ${esc(cur.album)}</div>
            </div>
            <button class="btn btn-secondary" data-mact="play" type="button" style="padding:0 18px;">${mediaState.playing ? '⏸ 暂停' : '▶ 播放'}</button>
          </div>
          <div class="grid-2" style="grid-template-columns:1.35fr 0.95fr;align-items:start;">
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${list.map((t) => {
                const idx = mediaState.tracks.indexOf(t);
                const isCur = idx === mediaState.currentIdx;
                return `
                  <div class="track-row ${isCur ? 'is-playing' : ''}" data-tidx="${idx}">
                    <span style="width:26px;text-align:center;font-size:15px;">${isCur && mediaState.playing ? '🔊' : t.icon}</span>
                    <div style="flex:1;min-width:0;">
                      <div style="font-size:13px;font-weight:650;">${esc(t.title)}</div>
                      <div style="font-size:11px;color:var(--muted);">${esc(t.artist)} · ${esc(t.album)}</div>
                    </div>
                    <span class="mono" style="font-size:11.5px;color:var(--muted);">${t.dur}</span>
                    <button class="btn btn-ghost btn-xs" data-tlike="${idx}" type="button" style="color:${t.liked ? 'var(--danger)' : 'var(--muted)'};">${t.liked ? '♥' : '♡'}</button>
                  </div>
                `;
              }).join('')}
            </div>
            <div class="glass-panel" style="display:flex;flex-direction:column;gap:10px;text-align:center;">
              <div style="font-size:11px;font-weight:700;color:var(--muted);letter-spacing:0.06em;">LIVE LYRICS</div>
              <div style="display:flex;flex-direction:column;gap:6px;padding:6px 0;">
                ${cur.lyrics.map((line, i) => `<div class="lyric-line ${i === 1 ? 'is-active' : ''}">${esc(line)}</div>`).join('')}
              </div>
            </div>
          </div>
        </div>
        ${playerBarHtml}
      </div>`
    );

    const handleAction = (act) => {
      if (act === 'play') mediaState.playing = !mediaState.playing;
      if (act === 'prev') mediaState.currentIdx = (mediaState.currentIdx - 1 + mediaState.tracks.length) % mediaState.tracks.length;
      if (act === 'next') mediaState.currentIdx = (mediaState.currentIdx + 1) % mediaState.tracks.length;
      rerender();
    };

    desktopEl.querySelectorAll('[data-mdtab]').forEach((b) => b.addEventListener('click', () => { mediaState.dtab = b.dataset.mdtab; rerender(); }));
    desktopEl.querySelectorAll('[data-mact]').forEach((b) => b.addEventListener('click', () => handleAction(b.dataset.mact)));
    desktopEl.querySelectorAll('[data-tlike]').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(b.dataset.tlike);
      mediaState.tracks[idx].liked = !mediaState.tracks[idx].liked;
      rerender();
    }));
    desktopEl.querySelectorAll('[data-tidx]').forEach((row) => row.addEventListener('click', () => {
      mediaState.currentIdx = Number(row.dataset.tidx);
      mediaState.playing = true;
      rerender();
    }));
    desktopEl.querySelector('#dMediaProg')?.addEventListener('input', (e) => { mediaState.progress = Number(e.target.value); rerender(); });

    // Mobile Player
    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'now', icon: '💿', label: '播放中' },
      { id: 'queue', icon: '📃', label: '歌单' },
      { id: 'liked', icon: '♥', label: '喜欢' }
    ].map((t) => `<button class="m-tab ${mediaState.mtab === t.id ? 'is-active' : ''}" data-mmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-mmt]').forEach((b) => b.addEventListener('click', () => { mediaState.mtab = b.dataset.mmt; rerender(); }));
    setFab(false);

    if (mediaState.mtab === 'now') {
      setMobileHeader('正在播放', '与桌面端实时接力');
      mobileBodyEl.innerHTML = `
        <div class="card" style="display:flex;flex-direction:column;align-items:center;gap:12px;padding:22px 16px;text-align:center;">
          <div style="width:136px;height:136px;border-radius:22px;background:linear-gradient(135deg, var(--primary) 0%, var(--primary-hover) 100%);display:grid;place-items:center;font-size:56px;box-shadow:var(--shadow-sm);">${cur.icon}</div>
          <div>
            <div style="font-size:16px;font-weight:850;">${esc(cur.title)}</div>
            <div style="font-size:12px;color:var(--muted);margin-top:2px;">${esc(cur.artist)} · ${esc(cur.album)}</div>
          </div>
          <div style="width:100%;">
            <input type="range" min="0" max="100" value="${mediaState.progress}" id="mMediaProg" style="width:100%;accent-color:var(--primary);" />
            <div class="mono" style="display:flex;justify-content:space-between;font-size:10.5px;color:var(--muted);margin-top:3px;"><span>01:36</span><span>${cur.dur}</span></div>
          </div>
          <div style="display:flex;align-items:center;gap:14px;">
            <button class="btn btn-outline btn-sm" data-mmact="prev" type="button">⏮</button>
            <button class="btn btn-primary btn-lg" data-mmact="play" type="button" style="width:52px;height:52px;border-radius:50%;padding:0;font-size:18px;">${mediaState.playing ? '⏸' : '▶'}</button>
            <button class="btn btn-outline btn-sm" data-mmact="next" type="button">⏭</button>
          </div>
        </div>
        <div class="card" style="text-align:center;">
          <div style="font-size:11px;color:var(--muted);margin-bottom:4px;">当前歌词</div>
          <div style="font-size:13px;font-weight:700;color:var(--primary);">${esc(cur.lyrics[1])}</div>
        </div>
      `;
      mobileBodyEl.querySelectorAll('[data-mmact]').forEach((b) => b.addEventListener('click', () => handleAction(b.dataset.mmact)));
      mobileBodyEl.querySelector('#mMediaProg')?.addEventListener('input', (e) => { mediaState.progress = Number(e.target.value); rerender(); });
    } else {
      const mList = mediaState.mtab === 'liked' ? mediaState.tracks.filter((t) => t.liked) : mediaState.tracks;
      setMobileHeader(mediaState.mtab === 'liked' ? '我喜欢的' : '播放列表', `共 ${mList.length} 首曲目`);
      mobileBodyEl.innerHTML = mList.map((t) => {
        const idx = mediaState.tracks.indexOf(t);
        const isCur = idx === mediaState.currentIdx;
        return `
          <div class="track-row ${isCur ? 'is-playing' : ''}" data-mtidx="${idx}">
            <span style="font-size:16px;">${isCur && mediaState.playing ? '🔊' : t.icon}</span>
            <div style="flex:1;min-width:0;">
              <div style="font-size:12.5px;font-weight:650;">${esc(t.title)}</div>
              <div style="font-size:11px;color:var(--muted);">${esc(t.artist)}</div>
            </div>
            <span class="mono" style="font-size:11px;color:var(--muted);">${t.dur}</span>
          </div>
        `;
      }).join('');
      mobileBodyEl.querySelectorAll('[data-mtidx]').forEach((row) => row.addEventListener('click', () => {
        mediaState.currentIdx = Number(row.dataset.mtidx);
        mediaState.playing = true;
        mediaState.mtab = 'now';
        rerender();
      }));
    }
  }

  /* ============================================================
     4. 数枢看板 — 数据监控与运维终端
     ============================================================ */
  const analyticsState = {
    range: '24h',
    mtab: 'overview',
    datasets: {
      '24h': { qps: '14,820', p99: '42ms', sla: '99.98%', bars: [{ l: '00时', v: 42 }, { l: '04时', v: 28 }, { l: '08时', v: 64 }, { l: '12时', v: 92 }, { l: '16时', v: 86 }, { l: '20时', v: 74 }] },
      '7d': { qps: '12,410', p99: '38ms', sla: '99.99%', bars: [{ l: '周一', v: 70 }, { l: '周二', v: 82 }, { l: '周三', v: 95 }, { l: '周四', v: 78 }, { l: '周五', v: 88 }, { l: '周末', v: 54 }] },
      '30d': { qps: '11,090', p99: '46ms', sla: '99.95%', bars: [{ l: 'W1', v: 58 }, { l: 'W2', v: 72 }, { l: 'W3', v: 81 }, { l: 'W4', v: 94 }, { l: 'W5', v: 85 }, { l: '本周', v: 90 }] }
    },
    alerts: [
      { id: 'a1', title: '华东网关 P99 延迟短暂抖动', svc: 'edge-gateway-02', level: '警告', cls: 'b-warning', time: '3 分钟前', ack: false },
      { id: 'a2', title: '订单缓存命中率低于阈值 88%', svc: 'redis-cluster-a', level: '高优', cls: 'b-danger', time: '14 分钟前', ack: false },
      { id: 'a3', title: '每日冷备份快照校验通过', svc: 'storage-backup', level: '正常', cls: 'b-success', time: '1 小时前', ack: true }
    ],
    services: [
      { name: 'API 网关集群', region: 'cn-east', cpu: '48%', status: '健康', cls: 'b-success' },
      { name: '实时计算引擎', region: 'cn-north', cpu: '76%', status: '高负载', cls: 'b-warning' },
      { name: '消息队列总线', region: 'cn-south', cpu: '31%', status: '健康', cls: 'b-success' }
    ]
  };

  function renderAnalyticsApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, theme, toast, rerender } = ctx;
    const ds = analyticsState.datasets[analyticsState.range];
    const openAlerts = analyticsState.alerts.filter((a) => !a.ack).length;

    desktopEl.innerHTML = winChrome(
      '数枢看板 · SWISS TELEMETRY MATRIX',
      `<span class="badge ${openAlerts ? 'b-warning' : 'b-success'}"><span class="dot"></span>${openAlerts ? `${openAlerts} OPEN ALERTS` : 'ALL NOMINAL'}</span>`,
      'SWISS GRID · 采样 5S · 18/18 NODES',
      '数枢 v4.0.2',
      `<div class="win-body-full">
        <div class="win-top-nav" style="padding:8px 16px;">
          <div style="display:flex;align-items:center;gap:12px;">
            <span class="swiss-kicker">TELEMETRY WINDOW</span>
            <div class="seg">
              ${[
                { id: '24h', label: '近 24 小时' },
                { id: '7d', label: '近 7 天' },
                { id: '30d', label: '近 30 天' }
              ].map((r) => `<button class="seg-btn ${analyticsState.range === r.id ? 'is-active' : ''}" data-arange="${r.id}" type="button">${r.label}</button>`).join('')}
            </div>
          </div>
          <span class="mono" style="font-size:11px;color:var(--muted);">THEME // ${esc(theme.name)}</span>
        </div>
        <div class="swiss-matrix">
          <div class="swiss-row-4">
            <div class="swiss-cell"><span class="swiss-kicker">PEAK QPS</span><div class="kpi-val mono" style="font-size:24px;">${ds.qps}</div><span class="badge b-primary" style="align-self:flex-start;">+8.4%</span></div>
            <div class="swiss-cell"><span class="swiss-kicker">P99 LATENCY</span><div class="kpi-val mono" style="font-size:24px;">${ds.p99}</div><span class="badge b-success" style="align-self:flex-start;">OPTIMAL</span></div>
            <div class="swiss-cell"><span class="swiss-kicker">UPTIME SLA</span><div class="kpi-val mono" style="font-size:24px;">${ds.sla}</div><span class="badge b-info" style="align-self:flex-start;">PASS</span></div>
            <div class="swiss-cell"><span class="swiss-kicker">ACTIVE INCIDENTS</span><div class="kpi-val mono" style="font-size:24px;color:${openAlerts ? 'var(--danger)' : 'var(--success)'};">${openAlerts}</div><span class="badge ${openAlerts ? 'b-danger' : 'b-success'}" style="align-self:flex-start;">${openAlerts ? 'ACTION REQ' : 'CLEAR'}</span></div>
          </div>
          <div class="swiss-split">
            <div class="swiss-cell" style="gap:14px;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="swiss-kicker">TRAFFIC HISTOGRAM · ${analyticsState.range.toUpperCase()}</span>
                <span class="mono" style="font-size:11px;color:var(--muted);">REQ / SEC</span>
              </div>
              <div class="chart-bars" style="border-bottom:1px solid var(--border);padding-bottom:6px;">
                ${ds.bars.map((b, i) => `
                  <div class="chart-col-wrap">
                    <span class="mono" style="font-size:10px;color:var(--muted);">${b.v}k</span>
                    <div class="chart-col ${i % 2 === 1 ? 'is-soft' : ''}" style="height:${b.v}%;"></div>
                    <span class="chart-lbl mono">${b.l}</span>
                  </div>
                `).join('')}
              </div>
              <div class="table-wrap" style="border:none;">
                <table>
                  <thead><tr><th>SERVICE</th><th>REGION</th><th>CPU</th><th>STATUS</th></tr></thead>
                  <tbody>
                    ${analyticsState.services.map((s) => `
                      <tr><td style="font-weight:650;">${esc(s.name)}</td><td class="mono">${s.region}</td><td class="mono">${s.cpu}</td><td><span class="badge ${s.cls}">${s.status}</span></td></tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
            <div class="swiss-cell" style="gap:10px;">
              <span class="swiss-kicker">LIVE INCIDENT STREAM</span>
              ${analyticsState.alerts.map((a) => `
                <div style="padding:10px;border:1px solid var(--border);background:var(--surface-2);display:flex;flex-direction:column;gap:6px;${a.ack ? 'opacity:0.6;' : ''}">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span class="badge ${a.ack ? 'b-success' : a.cls}">${a.ack ? 'RESOLVED' : a.level}</span>
                    <span class="mono" style="font-size:10.5px;color:var(--muted);">${a.time}</span>
                  </div>
                  <div style="font-size:12.5px;font-weight:700;">${esc(a.title)}</div>
                  <div class="mono" style="font-size:11px;color:var(--muted);">${a.svc}</div>
                  ${!a.ack ? `<button class="btn btn-outline btn-xs" data-ack="${a.id}" type="button" style="align-self:flex-start;">ACK // 确认</button>` : ''}
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>`
    );

    const ackAlert = (id) => {
      const a = analyticsState.alerts.find((x) => x.id === id);
      if (a) { a.ack = true; toast('已确认告警（桌移同步）'); rerender(); }
    };

    desktopEl.querySelectorAll('[data-arange]').forEach((b) => b.addEventListener('click', () => { analyticsState.range = b.dataset.arange; rerender(); }));
    desktopEl.querySelectorAll('[data-ack]').forEach((b) => b.addEventListener('click', () => ackAlert(b.dataset.ack)));

    // Mobile Monitoring
    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'overview', icon: '📊', label: '概览' },
      { id: 'alerts', icon: '🚨', label: `告警(${openAlerts})` },
      { id: 'nodes', icon: '🖥', label: '节点' }
    ].map((t) => `<button class="m-tab ${analyticsState.mtab === t.id ? 'is-active' : ''}" data-amt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-amt]').forEach((b) => b.addEventListener('click', () => { analyticsState.mtab = b.dataset.amt; rerender(); }));
    setFab(false);

    if (analyticsState.mtab === 'overview') {
      setMobileHeader('运维监控', `周期 ${analyticsState.range} · 实时同步`);
      mobileBodyEl.innerHTML = `
        <div class="m-chips">
          ${['24h', '7d', '30d'].map((r) => `<button class="m-chip ${analyticsState.range === r ? 'is-active' : ''}" data-marange="${r}" type="button">${r}</button>`).join('')}
        </div>
        <div class="grid-2" style="grid-template-columns:1fr 1fr;">
          <div class="card"><div style="font-size:11px;color:var(--muted);">QPS</div><div class="kpi-val mono" style="font-size:17px;">${ds.qps}</div></div>
          <div class="card"><div style="font-size:11px;color:var(--muted);">P99 延迟</div><div class="kpi-val mono" style="font-size:17px;color:var(--success);">${ds.p99}</div></div>
        </div>
        <div class="card">
          <div style="font-size:12px;font-weight:700;margin-bottom:4px;">流量趋势</div>
          <div class="chart-bars" style="height:100px;">
            ${ds.bars.map((b) => `<div class="chart-col-wrap"><div class="chart-col" style="height:${b.v}%;"></div><span class="chart-lbl">${b.l}</span></div>`).join('')}
          </div>
        </div>
      `;
      mobileBodyEl.querySelectorAll('[data-marange]').forEach((b) => b.addEventListener('click', () => { analyticsState.range = b.dataset.marange; rerender(); }));
    } else if (analyticsState.mtab === 'alerts') {
      setMobileHeader('告警中心', `${openAlerts} 条待处理`);
      mobileBodyEl.innerHTML = analyticsState.alerts.map((a) => `
        <div class="card" style="display:flex;flex-direction:column;gap:7px;">
          <div style="display:flex;justify-content:space-between;"><span class="badge ${a.ack ? 'b-success' : a.cls}">${a.ack ? '已确认' : a.level}</span><span style="font-size:11px;color:var(--muted);">${a.time}</span></div>
          <strong style="font-size:13px;">${esc(a.title)}</strong>
          <div class="mono" style="font-size:11px;color:var(--muted);">${a.svc}</div>
          ${!a.ack ? `<button class="btn btn-primary btn-xs" data-mack="${a.id}" type="button">移动端一键确认</button>` : ''}
        </div>
      `).join('');
      mobileBodyEl.querySelectorAll('[data-mack]').forEach((b) => b.addEventListener('click', () => ackAlert(b.dataset.mack)));
    } else {
      setMobileHeader('集群节点', '3 个核心服务组');
      mobileBodyEl.innerHTML = `<div class="m-group">${analyticsState.services.map((s) => `
        <div class="m-cell">
          <div><div style="font-weight:650;">${esc(s.name)}</div><div class="mono" style="font-size:11px;color:var(--muted);">${s.region} · CPU ${s.cpu}</div></div>
          <span class="badge ${s.cls}">${s.status}</span>
        </div>
      `).join('')}</div>`;
    }
  }

  /* ============================================================
     5. 灵犀沟通 — 团队即时通讯
     ============================================================ */
  const chatState = {
    activeChannel: 'design',
    mtab: 'room',
    channels: [
      { id: 'design', name: '# 视觉与主题评审', unread: 2, members: ['林知微', '周明轩', '沈书妍', '我'] },
      { id: 'dev', name: '# 前端跨端联调', unread: 0, members: ['周明轩', '陈弈', '我'] },
      { id: 'dm1', name: '林知微（设计主管）', unread: 1, members: ['林知微', '我'] }
    ],
    messages: {
      design: [
        { id: 1, sender: '林知微', avatar: '林', time: '14:22', me: false, text: '大家看看这几套新配色的静谧薰紫和午夜电青，桌移同屏对比非常直观！', likes: 3, liked: true },
        { id: 2, sender: '周明轩', avatar: '周', time: '14:24', me: false, text: '输入框聚焦态和深色卡片边框已经对齐了，移动端底栏也很清爽。', likes: 2, liked: false },
        { id: 3, sender: '我', avatar: '我', time: '14:26', me: true, text: '收到！我把主页改成了 6 种不同功能的软件卡片，点进去直接选主题配色。', likes: 4, liked: true }
      ],
      dev: [
        { id: 4, sender: '陈弈', avatar: '陈', time: '11:05', me: false, text: '所有主题全部走 CSS 自定义属性，零闪烁热切换已验证通过。', likes: 2, liked: false }
      ],
      dm1: [
        { id: 5, sender: '林知微', avatar: '林', time: '15:10', me: false, text: '下午三点半我们一起过一下 6 款软件卡片的最终配色效果~', likes: 1, liked: false }
      ]
    }
  };

  function renderChatApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, theme, toast, rerender } = ctx;
    const ch = chatState.channels.find((c) => c.id === chatState.activeChannel) || chatState.channels[0];
    const msgs = chatState.messages[ch.id] || [];

    const sendMessage = (val) => {
      const clean = val.trim();
      if (!clean) return;
      msgs.push({ id: Date.now(), sender: '我', avatar: '我', time: '刚刚', me: true, text: clean, likes: 0, liked: false });
      toast('消息已发送（桌移同步）');
      rerender();
    };

    desktopEl.innerHTML = winChrome(
      '灵犀沟通 · Soft Bubble Messenger',
      '<span class="badge b-success"><span class="dot"></span>在线 · 双栏气泡</span>',
      `当前会话：${ch.name} · ${ch.members.length} 位成员在线`,
      '灵犀 v5.2.1',
      `<div class="win-body-chat">
        <aside class="win-sidebar" style="gap:6px;padding:12px;">
          <div class="sb-section" style="padding-top:2px;">最近会话</div>
          ${chatState.channels.map((c) => `
            <button class="chat-thread-item ${c.id === ch.id ? 'is-active' : ''}" data-chid="${c.id}" type="button">
              <div class="chat-avatar" style="width:36px;height:36px;font-size:13px;">${esc(c.name.replace(/^#\s*/, '').slice(0, 1))}</div>
              <div style="flex:1;min-width:0;">
                <div style="font-size:12.5px;font-weight:750;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(c.name)}</div>
                <div style="font-size:11px;color:var(--muted);">${c.members.length} 人活跃</div>
              </div>
              ${c.unread ? `<span class="badge b-primary">${c.unread}</span>` : ''}
            </button>
          `).join('')}
          ${themeCardHtml(theme)}
        </aside>
        <section class="win-main" style="justify-content:space-between;padding:0;">
          <div style="padding:12px 18px;background:var(--surface);border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;">
            <div>
              <div style="font-size:14px;font-weight:800;">${esc(ch.name)}</div>
              <div style="font-size:11px;color:var(--muted);">成员：${ch.members.join('、')}</div>
            </div>
            <div class="row">${ch.members.slice(0, 3).map((m) => `<span class="chat-avatar" style="width:26px;height:26px;font-size:11px;">${esc(m.slice(0, 1))}</span>`).join('')}</div>
          </div>
          <div class="chat-stream" style="padding:16px 20px;overflow-y:auto;">
            ${msgs.map((m) => `
              <div class="chat-msg ${m.me ? 'is-me' : ''}">
                <div class="chat-avatar">${esc(m.avatar)}</div>
                <div style="display:flex;flex-direction:column;gap:4px;align-items:${m.me ? 'flex-end' : 'flex-start'};max-width:78%;">
                  <div style="font-size:11px;color:var(--muted);">${esc(m.sender)} · ${m.time}</div>
                  <div class="chat-bubble">${esc(m.text)}</div>
                  <button class="react-btn ${m.liked ? 'is-liked' : ''}" data-mlike="${m.id}" type="button">👍 ${m.likes}</button>
                </div>
              </div>
            `).join('')}
          </div>
          <div style="display:flex;gap:8px;padding:12px 18px;background:var(--surface);border-top:1px solid var(--border);">
            <div class="input-box" style="flex:1;padding:0 14px;"><input id="dChatInp" placeholder="发送气泡消息到 ${esc(ch.name)}…" /></div>
            <button class="btn btn-primary" id="dChatSend" type="button" style="padding:0 18px;">发送</button>
          </div>
        </section>
      </div>`
    );

    desktopEl.querySelectorAll('[data-chid]').forEach((b) => b.addEventListener('click', () => {
      chatState.activeChannel = b.dataset.chid;
      const target = chatState.channels.find((c) => c.id === b.dataset.chid);
      if (target) target.unread = 0;
      rerender();
    }));
    desktopEl.querySelectorAll('[data-mlike]').forEach((b) => b.addEventListener('click', () => {
      const m = msgs.find((x) => x.id === Number(b.dataset.mlike));
      if (m) { m.liked = !m.liked; m.likes += m.liked ? 1 : -1; rerender(); }
    }));
    const dInp = desktopEl.querySelector('#dChatInp');
    desktopEl.querySelector('#dChatSend')?.addEventListener('click', () => sendMessage(dInp.value));
    dInp?.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendMessage(dInp.value); });

    // Mobile Chat
    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'room', icon: '💬', label: '当前聊天' },
      { id: 'list', icon: '📋', label: '会话列表' },
      { id: 'members', icon: '👥', label: '成员' }
    ].map((t) => `<button class="m-tab ${chatState.mtab === t.id ? 'is-active' : ''}" data-cmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-cmt]').forEach((b) => b.addEventListener('click', () => { chatState.mtab = b.dataset.cmt; rerender(); }));
    setFab(false);

    if (chatState.mtab === 'room') {
      setMobileHeader(ch.name, `${ch.members.length} 人在线`);
      mobileBodyEl.innerHTML = `
        <div class="chat-stream">
          ${msgs.map((m) => `
            <div class="chat-msg ${m.me ? 'is-me' : ''}">
              <div class="chat-avatar" style="width:26px;height:26px;font-size:11px;">${esc(m.avatar)}</div>
              <div class="chat-bubble" style="font-size:12px;">${esc(m.text)}</div>
            </div>
          `).join('')}
        </div>
        <div style="display:flex;gap:6px;margin-top:auto;padding-top:8px;">
          <div class="input-box" style="flex:1;height:32px;"><input id="mChatInp" placeholder="手机端快捷回复…" /></div>
          <button class="btn btn-primary btn-sm" id="mChatSend" type="button">发</button>
        </div>
      `;
      const mInp = mobileBodyEl.querySelector('#mChatInp');
      mobileBodyEl.querySelector('#mChatSend')?.addEventListener('click', () => sendMessage(mInp.value));
      mInp?.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendMessage(mInp.value); });
    } else if (chatState.mtab === 'list') {
      setMobileHeader('消息会话', '点击切换频道');
      mobileBodyEl.innerHTML = `<div class="m-group">${chatState.channels.map((c) => `
        <div class="m-cell" data-mchid="${c.id}" style="cursor:pointer;">
          <div><div style="font-weight:700;">${esc(c.name)}</div><div style="font-size:11px;color:var(--muted);">${c.members.length} 位成员</div></div>
          ${c.unread ? `<span class="badge b-primary">${c.unread}</span>` : `<span style="color:var(--muted);">›</span>`}
        </div>
      `).join('')}</div>`;
      mobileBodyEl.querySelectorAll('[data-mchid]').forEach((el) => el.addEventListener('click', () => {
        chatState.activeChannel = el.dataset.mchid;
        chatState.mtab = 'room';
        rerender();
      }));
    } else {
      setMobileHeader('频道成员', ch.name);
      mobileBodyEl.innerHTML = `<div class="m-group">${ch.members.map((m) => `
        <div class="m-cell"><span>${esc(m)}</span><span class="badge b-success">在线</span></div>
      `).join('')}</div>`;
    }
  }

  /* ============================================================
     6. 账语记账 — 个人财务与资产管家
     ============================================================ */
  const finState = {
    filter: 'all',
    mtab: 'bills',
    txs: [
      { id: 1, title: '精品手冲咖啡', cat: '餐饮', type: 'out', amount: 36, date: '今天 09:20', icon: '☕' },
      { id: 2, title: '设计工具年度订阅', cat: '数码', type: 'out', amount: 188, date: '昨天 20:15', icon: '💻' },
      { id: 3, title: '月度薪资入账', cat: '收入', type: 'in', amount: 18500, date: '12月15日', icon: '💰' },
      { id: 4, title: '地铁通勤月卡', cat: '交通', type: 'out', amount: 120, date: '12月12日', icon: '🚇' }
    ]
  };

  function renderFinanceApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, theme, toast, rerender } = ctx;
    const totalIn = finState.txs.filter((t) => t.type === 'in').reduce((s, x) => s + x.amount, 0);
    const totalOut = finState.txs.filter((t) => t.type === 'out').reduce((s, x) => s + x.amount, 0);
    const net = totalIn - totalOut;
    const list = finState.txs.filter((t) => (finState.filter === 'all' ? true : t.type === finState.filter));

    const addTx = (title, amount, type = 'out', cat = '消费', icon = '🧾') => {
      const amt = Number(amount);
      if (!title.trim() || !amt || amt <= 0) return;
      finState.txs.unshift({ id: Date.now(), title: title.trim(), cat, type, amount: amt, date: '刚刚', icon });
      toast(`已记账：${title.trim()} ${type === 'in' ? '+' : '-'}¥${amt}`);
      rerender();
    };

    desktopEl.innerHTML = winChrome(
      '账语记账 · Bento Wealth Studio',
      '<span class="badge b-success">轻奢 Bento · 已加密</span>',
      `净资产结余 ¥${net.toLocaleString()} · 储蓄率 ${totalIn ? Math.round((net / totalIn) * 100) : 0}%`,
      '账语 v2.8.0',
      `<div class="win-body-full">
        <div class="win-top-nav">
          <div class="win-nav-tabs">
            <button class="win-nav-tab ${finState.filter === 'all' ? 'is-active' : ''}" data-ff="all" type="button">📒 全部账单 (${finState.txs.length})</button>
            <button class="win-nav-tab ${finState.filter === 'out' ? 'is-active' : ''}" data-ff="out" type="button">↘ 支出记录</button>
            <button class="win-nav-tab ${finState.filter === 'in' ? 'is-active' : ''}" data-ff="in" type="button">↗ 收入记录</button>
          </div>
          <div style="display:flex;gap:6px;align-items:center;">
            <div class="input-box" style="height:30px;width:160px;"><input id="fTitleInp" placeholder="项目名…" /></div>
            <div class="input-box" style="height:30px;width:88px;"><input id="fAmtInp" type="number" placeholder="¥ 金额" /></div>
            <button class="btn btn-primary btn-sm" id="fAddOutBtn" type="button">- 支出</button>
            <button class="btn btn-secondary btn-sm" id="fAddInBtn" type="button">+ 收入</button>
          </div>
        </div>
        <div class="bento-grid">
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div class="wallet-banner">
              <div style="font-size:11.5px;opacity:0.86;font-weight:600;">本月净结余 · PERSONAL VAULT</div>
              <div class="mono" style="font-size:30px;font-weight:900;letter-spacing:-0.02em;">¥${net.toLocaleString()}</div>
              <div style="display:flex;gap:18px;font-size:12px;opacity:0.92;">
                <span>↗ 收入 +¥${totalIn.toLocaleString()}</span>
                <span>↘ 支出 -¥${totalOut.toLocaleString()}</span>
              </div>
            </div>
            <div class="table-wrap">
              <table>
                <thead><tr><th>账单项目</th><th>分类</th><th>时间</th><th style="text-align:right;">金额</th></tr></thead>
                <tbody>
                  ${list.map((t) => `
                    <tr>
                      <td style="font-weight:650;">${t.icon} ${esc(t.title)}</td>
                      <td><span class="badge b-neutral">${esc(t.cat)}</span></td>
                      <td style="color:var(--muted);">${esc(t.date)}</td>
                      <td class="mono" style="text-align:right;font-weight:750;color:${t.type === 'in' ? 'var(--success)' : 'var(--text)'};">${t.type === 'in' ? '+' : '-'}¥${t.amount}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div class="card" style="display:flex;flex-direction:column;gap:12px;">
              <strong style="font-size:13.5px;">月度预算进度 Bento</strong>
              <div>
                <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;"><span>🍽 餐饮美食</span><span class="mono">62%</span></div>
                <div class="prog-track"><div class="prog-fill" style="width:62%;"></div></div>
              </div>
              <div>
                <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;"><span>💻 数码订阅</span><span class="mono">84%</span></div>
                <div class="prog-track"><div class="prog-fill" style="width:84%;background:var(--warning);"></div></div>
              </div>
              <div>
                <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;"><span>🚇 交通出行</span><span class="mono">35%</span></div>
                <div class="prog-track"><div class="prog-fill" style="width:35%;background:var(--success);"></div></div>
              </div>
            </div>
            <div class="card" style="display:flex;flex-direction:column;gap:8px;">
              <strong style="font-size:13px;">快捷记一笔（同步手机）</strong>
              <button class="btn btn-soft btn-sm" data-qtx="咖啡,32,☕" type="button" style="justify-content:space-between;"><span>☕ 买杯咖啡</span><span class="mono">-¥32</span></button>
              <button class="btn btn-soft btn-sm" data-qtx="工作日午餐,48,🍱" type="button" style="justify-content:space-between;"><span>🍱 工作日午餐</span><span class="mono">-¥48</span></button>
              <button class="btn btn-soft btn-sm" data-qtx="地铁出行,6,🚇" type="button" style="justify-content:space-between;"><span>🚇 地铁出行</span><span class="mono">-¥6</span></button>
            </div>
          </div>
        </div>
      </div>`
    );

    desktopEl.querySelectorAll('[data-ff]').forEach((b) => b.addEventListener('click', () => { finState.filter = b.dataset.ff; rerender(); }));
    desktopEl.querySelector('#fAddOutBtn')?.addEventListener('click', () => addTx(desktopEl.querySelector('#fTitleInp').value, desktopEl.querySelector('#fAmtInp').value, 'out', '日常'));
    desktopEl.querySelector('#fAddInBtn')?.addEventListener('click', () => addTx(desktopEl.querySelector('#fTitleInp').value, desktopEl.querySelector('#fAmtInp').value, 'in', '收入', '💰'));
    desktopEl.querySelectorAll('[data-qtx]').forEach((b) => b.addEventListener('click', () => {
      const [name, amt, ic] = b.dataset.qtx.split(',');
      addTx(name, amt, 'out', '快捷', ic);
    }));

    // Mobile Finance
    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'bills', icon: '🧾', label: '账单' },
      { id: 'budget', icon: '🎯', label: '预算' },
      { id: 'wallet', icon: '💳', label: '资产' }
    ].map((t) => `<button class="m-tab ${finState.mtab === t.id ? 'is-active' : ''}" data-fmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-fmt]').forEach((b) => b.addEventListener('click', () => { finState.mtab = b.dataset.fmt; rerender(); }));

    if (finState.mtab === 'bills') {
      setMobileHeader('本月账单', `结余 ¥${net.toLocaleString()}`);
      setFab(true, () => addTx('移动端快捷消费', 25, 'out', '日常', '🛍️'));
      mobileBodyEl.innerHTML = `
        <div class="wallet-banner">
          <div style="font-size:11px;opacity:0.86;">净资产结余（CNY）</div>
          <div class="mono" style="font-size:24px;font-weight:850;">¥${net.toLocaleString()}</div>
          <div style="display:flex;gap:14px;font-size:11px;opacity:0.9;">
            <span>收入 +¥${totalIn.toLocaleString()}</span>
            <span>支出 -¥${totalOut.toLocaleString()}</span>
          </div>
        </div>
        <div class="m-group">
          ${finState.txs.map((t) => `
            <div class="m-cell">
              <div style="display:flex;align-items:center;gap:8px;">
                <span style="font-size:16px;">${t.icon}</span>
                <div><div style="font-weight:650;">${esc(t.title)}</div><div style="font-size:10.5px;color:var(--muted);">${esc(t.cat)} · ${esc(t.date)}</div></div>
              </div>
              <span class="mono" style="font-weight:750;color:${t.type === 'in' ? 'var(--success)' : 'var(--text)'};">${t.type === 'in' ? '+' : '-'}¥${t.amount}</span>
            </div>
          `).join('')}
        </div>
      `;
    } else if (finState.mtab === 'budget') {
      setMobileHeader('预算追踪', '本月总预算 ¥4,000');
      setFab(false);
      const pct = Math.min(100, Math.round((totalOut / 4000) * 100));
      mobileBodyEl.innerHTML = `
        <div class="card">
          <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:8px;"><span>已用额度</span><strong class="mono">¥${totalOut} / ¥4,000</strong></div>
          <div class="prog-track"><div class="prog-fill" style="width:${pct}%;"></div></div>
        </div>
        <div class="alert a-success">✓ 当前支出节奏健康，预计月底可结余 ¥${net.toLocaleString()}。</div>
      `;
    } else {
      setMobileHeader('资产账户', '3 个关联账户');
      setFab(false);
      mobileBodyEl.innerHTML = `
        <div class="m-group">
          <div class="m-cell"><span>🏦 招商储蓄卡</span><strong class="mono">¥48,200</strong></div>
          <div class="m-cell"><span>📱 移动零钱通</span><strong class="mono">¥12,680</strong></div>
          <div class="m-cell"><span>📈 指数基金组合</span><strong class="mono" style="color:var(--success);">¥35,400</strong></div>
        </div>
      `;
    }
  }

  /* ============================================================
     HOMEPAGE SOFTWARE CARDS CATALOG
     ============================================================ */
  window.SOFTWARE_APPS = [
    {
      id: 'tasks',
      group: 'office',
      styleId: 'minimal',
      styleName: '极简现代风',
      name: '轻舟任务',
      engName: 'TaskFlow Workspace',
      category: '效率协作',
      icon: '✓',
      accent: '#4F46E5',
      desc: '经典三栏式项目管理与待办客户端，检验分段筛选、勾选列表、开关、输入框校验与底部操作表。',
      tags: ['分段器', '勾选列表', '底部抽屉'],
      render: renderTasksApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-bar"><span class="mini-dot"></span><span class="mini-dot"></span><span class="mini-dot"></span></div>
          <div class="mini-win-content">
            <div class="mini-sb"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div><div class="mini-sb-line"></div></div>
            <div class="mini-main">
              <div class="mini-row"><span class="mini-pill"></span><span class="mini-bar"></span></div>
              <div class="mini-row"><span class="mini-pill" style="opacity:0.45;"></span><span class="mini-bar short"></span></div>
              <div class="mini-row"><span class="mini-pill" style="opacity:0.3;"></span><span class="mini-bar"></span></div>
            </div>
          </div>
        </div>
        <div class="mini-phone">
          <div class="mini-phone-notch"></div>
          <div class="mini-phone-card"><div class="mini-bar"></div><div class="mini-bar short"></div></div>
          <div class="mini-phone-card"><div class="mini-bar"></div></div>
          <div class="mini-phone-accent" style="margin-top:auto;"></div>
        </div>`
    },
    {
      id: 'notes',
      group: 'office',
      styleId: 'editorial',
      styleName: '杂志衬线风',
      name: '星澜笔记',
      engName: 'StarNote Knowledge',
      category: '知识文档',
      icon: '📝',
      accent: '#5B6B8C',
      desc: '专注长文阅读与双链知识库设计，展示多行文本域、高亮引用块、标签徽标与大纲侧栏。',
      tags: ['文本域', '高亮块', '标签徽标'],
      render: renderNotesApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-bar"><span class="mini-dot"></span><span class="mini-dot"></span><span class="mini-dot"></span></div>
          <div class="mini-win-content">
            <div class="mini-sb"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div><div class="mini-sb-line"></div></div>
            <div class="mini-main" style="gap:6px;">
              <div class="mini-doc-hero"></div>
              <div class="mini-doc-callout"></div>
              <div class="mini-bar"></div>
              <div class="mini-bar short"></div>
            </div>
          </div>
        </div>
        <div class="mini-phone">
          <div class="mini-phone-notch"></div>
          <div class="mini-doc-hero" style="width:80%;"></div>
          <div class="mini-doc-callout" style="height:28px;"></div>
          <div class="mini-bar"></div>
        </div>`
    },
    {
      id: 'media',
      group: 'creative',
      styleId: 'glass',
      styleName: '玻璃拟态风',
      name: '瞬音云盘',
      engName: 'WavePlay Audio',
      category: '影音娱乐',
      icon: '🎧',
      accent: '#E11D48',
      desc: '沉浸式音乐与播客播放器，检验渐变横幅、进度滑块、媒体控制按钮与高亮播放行。',
      tags: ['进度滑块', '播放控制', '高亮列表'],
      render: renderMediaApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-bar"><span class="mini-dot"></span><span class="mini-dot"></span><span class="mini-dot"></span></div>
          <div class="mini-win-content">
            <div class="mini-sb"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div></div>
            <div class="mini-main">
              <div class="mini-cover"><div class="mini-play-btn"></div><div class="mini-bar" style="background:rgba(255,255,255,0.65);"></div></div>
              <div class="mini-row"><span class="mini-pill"></span><span class="mini-bar"></span></div>
              <div class="mini-row"><span class="mini-bar short"></span></div>
            </div>
          </div>
        </div>
        <div class="mini-phone">
          <div class="mini-phone-notch"></div>
          <div class="mini-phone-accent" style="height:46px;"></div>
          <div class="mini-bar" style="margin-top:4px;"></div>
          <div class="mini-bar short"></div>
        </div>`
    },
    {
      id: 'analytics',
      group: 'data',
      styleId: 'swiss',
      styleName: '瑞士精密网格',
      name: '数枢看板',
      engName: 'MetricHub Telemetry',
      category: '数据监控',
      icon: '📊',
      accent: '#0EA5E9',
      desc: '高信息密度 BI 与云监控控制台，检验 KPI 指标卡片、柱状图表、状态徽标与告警卡片流。',
      tags: ['柱状图表', 'KPI 卡片', '告警状态'],
      render: renderAnalyticsApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-bar"><span class="mini-dot"></span><span class="mini-dot"></span><span class="mini-dot"></span></div>
          <div class="mini-win-content">
            <div class="mini-main">
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;">
                <div class="mini-row" style="height:18px;"></div><div class="mini-row" style="height:18px;"></div><div class="mini-row" style="height:18px;"></div>
              </div>
              <div class="mini-chart">
                <div class="mini-col" style="height:40%;"></div>
                <div class="mini-col" style="height:75%;"></div>
                <div class="mini-col" style="height:55%;"></div>
                <div class="mini-col" style="height:92%;"></div>
                <div class="mini-col" style="height:68%;"></div>
              </div>
            </div>
          </div>
        </div>
        <div class="mini-phone">
          <div class="mini-phone-notch"></div>
          <div class="mini-chart" style="height:56px;flex:none;">
            <div class="mini-col" style="height:50%;"></div>
            <div class="mini-col" style="height:85%;"></div>
            <div class="mini-col" style="height:65%;"></div>
          </div>
          <div class="mini-phone-card"><div class="mini-bar"></div></div>
        </div>`
    },
    {
      id: 'chat',
      group: 'office',
      styleId: 'bubble',
      styleName: '柔和气泡风',
      name: '灵犀沟通',
      engName: 'LinkChat Messenger',
      category: '即时通讯',
      icon: '💬',
      accent: '#4A8B6F',
      desc: '团队频道与私信协作客户端，检验对话气泡、未读角标、头像、表情点赞按钮与快捷输入框。',
      tags: ['消息气泡', '未读角标', '点赞按钮'],
      render: renderChatApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-bar"><span class="mini-dot"></span><span class="mini-dot"></span><span class="mini-dot"></span></div>
          <div class="mini-win-content">
            <div class="mini-sb"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div><div class="mini-sb-line"></div></div>
            <div class="mini-main">
              <div class="mini-bubbles">
                <div class="mini-bub"></div>
                <div class="mini-bub is-me"></div>
                <div class="mini-bub" style="width:60%;"></div>
              </div>
            </div>
          </div>
        </div>
        <div class="mini-phone">
          <div class="mini-phone-notch"></div>
          <div class="mini-bub" style="height:12px;"></div>
          <div class="mini-bub is-me" style="height:12px;"></div>
          <div class="mini-bub" style="height:12px;width:80%;"></div>
        </div>`
    },
    {
      id: 'finance',
      group: 'data',
      styleId: 'bento',
      styleName: '轻奢 Bento 风',
      name: '账语记账',
      engName: 'Ledgerly Finance',
      category: '财务管理',
      icon: '💳',
      accent: '#2F6F4E',
      desc: '个人资产与预算管家软件，重点检验等宽数字表格、预算进度条、正负语义色与快捷按钮。',
      tags: ['进度条', '数字表格', '语义金额'],
      render: renderFinanceApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-bar"><span class="mini-dot"></span><span class="mini-dot"></span><span class="mini-dot"></span></div>
          <div class="mini-win-content">
            <div class="mini-sb"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div></div>
            <div class="mini-main">
              <div class="mini-wallet-card"><div class="mini-wallet-line"></div><div class="mini-wallet-num"></div></div>
              <div class="mini-row"><span class="mini-pill"></span><span class="mini-bar"></span></div>
              <div class="mini-row"><span class="mini-pill" style="opacity:0.4;"></span><span class="mini-bar short"></span></div>
            </div>
          </div>
        </div>
        <div class="mini-phone">
          <div class="mini-phone-notch"></div>
          <div class="mini-wallet-card" style="height:34px;padding:5px;"><div class="mini-wallet-num"></div></div>
          <div class="mini-phone-card"><div class="mini-bar"></div></div>
          <div class="mini-phone-card"><div class="mini-bar short"></div></div>
        </div>`
    }
  ];
})();
