(function () {
  const { esc } = window.__APP_HELPERS__;

  const TL = '<span class="tl-row"><span class="tl-dot tl-r"></span><span class="tl-dot tl-y"></span><span class="tl-dot tl-g"></span></span>';

  /* ============================================================
     25. Slack — 90%+ Authentic Aubergine Sidebar + Thread Drawer + Composer
     ============================================================ */
  const slackState = {
    channel: 'design-system',
    mtab: 'home',
    msgs: [
      { id: 1, user: 'Lin Zhiwei', time: '10:24 AM', text: '新版 20 款口碑软件样板已经全部接入各自原生浅色/深色双模式，Slack 的深茄紫侧栏与右侧 Thread 抽屉也已对齐。', replies: 3, react: '🎉 4' },
      { id: 2, user: 'Zhou Mingxuan', time: '10:28 AM', text: '刚验证完移动端同步回复，底部富文本工具栏的层次感非常接近 Slack 原版！', replies: 0, react: '👀 2' }
    ],
    threadReplies: [
      { user: 'Shen Shuyan', time: '10:25 AM', text: '浅色模式下深茄紫侧栏配纯白聊天区太经典了！' },
      { user: 'Chen Yi', time: '10:26 AM', text: '暗黑模式自动切到 #19171D + #1A1D21，非常柔和护眼。' }
    ]
  };

  function renderSlackApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, toast, rerender } = ctx;
    const sendMsg = (txt) => {
      const clean = txt.trim();
      if (!clean) return;
      slackState.msgs.push({ id: Date.now(), user: 'You', time: 'Just now', text: clean, replies: 0, react: '👍 1' });
      toast('Posted to #' + slackState.channel);
      rerender();
    };

    desktopEl.innerHTML = `
      <div class="slk-top">
        <div style="display:flex;align-items:center;gap:12px;">${TL}<span style="opacity:0.75;font-size:12px;">← &nbsp; → &nbsp; 🕒</span></div>
        <div class="slk-search" data-open-cmd="1"><span>Search Qingzhou Workspace</span><span>⌘K</span></div>
        <span style="font-size:12px;opacity:0.8;">?</span>
      </div>
      <div class="slk-shell">
        <div class="slk-rail">
          <button class="slk-ws is-active" type="button">Q</button>
          <button class="slk-ws" type="button">D</button>
          <button class="slk-ws" type="button" style="opacity:0.55;">+</button>
        </div>
        <aside class="slk-sb">
          <div style="padding:4px 8px 10px;font-weight:800;font-size:13.5px;color:#fff;display:flex;justify-content:space-between;align-items:center;">
            <span>Qingzhou HQ ▾</span><span style="font-size:13px;">✎</span>
          </div>
          <button class="slk-nav" type="button"><span>💬 Threads</span></button>
          <button class="slk-nav" type="button"><span>📥 Huddles</span></button>
          <div style="font-size:10.5px;font-weight:700;opacity:0.65;padding:10px 8px 4px;">▾ Channels</div>
          ${['general', 'design-system', 'releases'].map((c) => `
            <button class="slk-nav ${slackState.channel === c ? 'is-active' : ''}" data-slkch="${c}" type="button">
              <span># ${c}</span>${c === 'design-system' ? '<span style="font-size:10px;opacity:0.85;">2</span>' : ''}
            </button>
          `).join('')}
          <div style="font-size:10.5px;font-weight:700;opacity:0.65;padding:10px 8px 4px;">▾ Direct messages</div>
          <button class="slk-nav" type="button"><span><span style="color:#4F8F72;">●</span> Lin Zhiwei</span></button>
          <button class="slk-nav" type="button"><span><span style="color:#4F8F72;">●</span> Zhou Mingxuan</span></button>
        </aside>
        <section class="slk-main">
          <div style="height:44px;padding:0 16px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
            <strong style="font-size:14px;"># ${slackState.channel}</strong>
            <span class="badge b-neutral">👥 24 members</span>
          </div>
          <div style="flex:1;overflow-y:auto;padding:14px 16px;display:flex;flex-direction:column;gap:14px;">
            ${slackState.msgs.map((m) => `
              <div style="display:flex;gap:10px;align-items:flex-start;">
                <span class="chat-avatar" style="width:34px;height:34px;border-radius:7px;">${m.user[0]}</span>
                <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:4px;">
                  <div style="display:flex;align-items:baseline;gap:7px;"><strong style="font-size:13px;">${esc(m.user)}</strong><span style="font-size:10.5px;color:var(--muted);">${m.time}</span></div>
                  <div style="font-size:12.5px;line-height:1.55;">${esc(m.text)}</div>
                  <div style="display:flex;align-items:center;gap:8px;margin-top:2px;">
                    <span class="react-btn is-liked">${m.react}</span>
                    ${m.replies ? `<span style="font-size:11.5px;color:var(--primary);font-weight:700;">${m.replies} replies · View thread ›</span>` : ''}
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="slk-composer">
            <div class="slk-fmt-bar"><span>B</span><i>I</i><span style="text-decoration:line-through;">S</span><span>🔗</span><span class="mono">&lt;/&gt;</span></div>
            <div style="padding:8px 10px;display:flex;align-items:center;gap:8px;">
              <input id="slkInp" placeholder="Message #${slackState.channel}" style="flex:1;border:none;outline:none;background:transparent;color:var(--text);font-size:12.5px;font-family:inherit;" />
              <button class="btn btn-primary btn-xs" id="slkSend" type="button">➤</button>
            </div>
          </div>
        </section>
        <aside class="slk-thread">
          <div style="height:44px;padding:0 12px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
            <strong style="font-size:13px;">Thread</strong><span style="font-size:11px;color:var(--muted);">#${slackState.channel}</span>
          </div>
          <div style="padding:12px;display:flex;flex-direction:column;gap:12px;">
            ${slackState.threadReplies.map((r) => `
              <div style="display:flex;gap:8px;align-items:flex-start;">
                <span class="chat-avatar" style="width:26px;height:26px;border-radius:6px;font-size:11px;">${r.user[0]}</span>
                <div style="font-size:12px;line-height:1.5;"><strong>${esc(r.user)}</strong> <span style="font-size:10px;color:var(--muted);">${r.time}</span><div style="color:var(--text-2);margin-top:2px;">${esc(r.text)}</div></div>
              </div>
            `).join('')}
          </div>
        </aside>
      </div>
    `;

    desktopEl.querySelectorAll('[data-slkch]').forEach((b) => b.addEventListener('click', () => { slackState.channel = b.dataset.slkch; rerender(); }));
    const inp = desktopEl.querySelector('#slkInp');
    desktopEl.querySelector('#slkSend')?.addEventListener('click', () => sendMsg(inp.value));
    inp?.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendMsg(inp.value); });

    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'home', icon: '⌂', label: 'Home' },
      { id: 'dms', icon: '💬', label: 'DMs' },
      { id: 'act', icon: '🔔', label: 'Activity' }
    ].map((t) => `<button class="m-tab ${slackState.mtab === t.id ? 'is-active' : ''}" data-slkmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-slkmt]').forEach((b) => b.addEventListener('click', () => { slackState.mtab = b.dataset.slkmt; rerender(); }));
    setFab(false);

    setMobileHeader(`# ${slackState.channel}`, 'Slack Mobile Sync');
    mobileBodyEl.innerHTML = slackState.msgs.map((m) => `
      <div class="card" style="padding:10px 12px;display:flex;flex-direction:column;gap:4px;">
        <div style="display:flex;justify-content:space-between;font-size:12px;"><strong>${esc(m.user)}</strong><span style="color:var(--muted);font-size:10.5px;">${m.time}</span></div>
        <div style="font-size:12px;color:var(--text-2);line-height:1.5;">${esc(m.text)}</div>
      </div>
    `).join('');
  }

  /* ============================================================
     26. Telegram — 90%+ Authentic Patterned Wallpaper + Read-Receipt Bubbles
     ============================================================ */
  const tgState = {
    activeId: 'tg1',
    mtab: 'chats',
    chats: [
      { id: 'tg1', name: 'Design Systems Channel', sub: 'UI 风格库已更新至 32 款', time: '15:20', unread: 2, avatar: '🎨' },
      { id: 'tg2', name: 'Alex Chen', sub: 'Telegram 原生气泡太干净了', time: '14:55', unread: 0, avatar: 'A' },
      { id: 'tg3', name: 'Saved Messages', sub: '配色参考与截图收藏', time: '昨天', unread: 0, avatar: '🔖' }
    ],
    msgs: [
      { id: 1, me: false, text: 'Telegram 桌面端最具辨识度的，是微妙底纹壁纸上的圆角气泡与右下角内置时间戳。', time: '15:18' },
      { id: 2, me: true, text: '浅色是清透天蓝气泡，深色自动切换标志性的 #2B5278 午夜蓝气泡 + 双钩已读 ✓✓', time: '15:19' },
      { id: 3, me: false, text: '下方输入框发送新消息，手机端也会同步显示。', time: '15:20' }
    ]
  };

  function renderTelegramApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, rerender } = ctx;
    const cur = tgState.chats.find((c) => c.id === tgState.activeId) || tgState.chats[0];
    const sendTg = (txt) => {
      const clean = txt.trim();
      if (!clean) return;
      tgState.msgs.push({ id: Date.now(), me: true, text: clean, time: '15:24' });
      rerender();
    };

    desktopEl.innerHTML = `
      <div class="tg-shell">
        <aside class="tg-sb">
          <div style="padding:10px 12px;display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--border);">
            ${TL}
            <div class="input-box" style="flex:1;height:28px;border-radius:999px;background:var(--surface-2);border-color:transparent;" data-open-cmd="1">
              <span style="color:var(--muted);font-size:11px;">⌕</span>
              <input placeholder="Search" readonly style="font-size:11.5px;cursor:pointer;" />
            </div>
          </div>
          <div style="flex:1;overflow-y:auto;padding:6px;">
            ${tgState.chats.map((c) => `
              <button data-tgid="${c.id}" type="button" style="width:100%;border:none;border-radius:10px;padding:9px 10px;display:flex;align-items:center;gap:10px;cursor:pointer;text-align:left;background:${c.id === cur.id ? 'var(--primary)' : 'transparent'};color:${c.id === cur.id ? 'var(--primary-fg)' : 'var(--text)'};">
                <span style="width:38px;height:38px;border-radius:50%;background:${c.id === cur.id ? 'rgba(255,255,255,0.22)' : 'var(--primary-soft)'};color:${c.id === cur.id ? '#fff' : 'var(--primary)'};display:grid;place-items:center;font-weight:800;flex-shrink:0;">${c.avatar}</span>
                <div style="flex:1;min-width:0;">
                  <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;"><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(c.name)}</span><span style="font-size:10px;opacity:0.75;">${c.time}</span></div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:2px;">
                    <span style="font-size:11px;opacity:0.78;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(c.sub)}</span>
                    ${c.unread && c.id !== cur.id ? `<span class="badge b-primary" style="font-size:10px;padding:1px 6px;">${c.unread}</span>` : ''}
                  </div>
                </div>
              </button>
            `).join('')}
          </div>
        </aside>
        <section class="tg-chat-bg">
          <div style="height:48px;padding:0 16px;background:var(--surface);border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
            <div><div style="font-size:13.5px;font-weight:750;">${esc(cur.name)}</div><div style="font-size:11px;color:var(--primary);">last seen recently</div></div>
            <div style="display:flex;gap:14px;color:var(--muted);font-size:14px;"><span>⌕</span><span>📞</span><span>⋮</span></div>
          </div>
          <div style="flex:1;overflow-y:auto;padding:16px 20px;display:flex;flex-direction:column;gap:10px;">
            <span class="badge b-neutral" style="align-self:center;font-size:10.5px;">December 25</span>
            ${tgState.msgs.map((m) => `
              <div class="tg-bub ${m.me ? 'is-me' : ''}">
                <div>${esc(m.text)}</div>
                <div class="mono" style="text-align:right;font-size:9.5px;opacity:0.65;margin-top:3px;">${m.time} ${m.me ? '✓✓' : ''}</div>
              </div>
            `).join('')}
          </div>
          <div style="padding:10px 16px;background:var(--surface);border-top:1px solid var(--border);display:flex;align-items:center;gap:10px;">
            <span style="color:var(--muted);font-size:16px;">📎</span>
            <input id="tgInp" placeholder="Write a message…" style="flex:1;border:none;outline:none;background:transparent;color:var(--text);font-size:13px;font-family:inherit;" />
            <button class="btn btn-primary btn-sm" id="tgSend" type="button" style="border-radius:999px;">➤</button>
          </div>
        </section>
      </div>
    `;

    desktopEl.querySelectorAll('[data-tgid]').forEach((b) => b.addEventListener('click', () => { tgState.activeId = b.dataset.tgid; rerender(); }));
    const inp = desktopEl.querySelector('#tgInp');
    desktopEl.querySelector('#tgSend')?.addEventListener('click', () => sendTg(inp.value));
    inp?.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendTg(inp.value); });

    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'chats', icon: '💬', label: 'Chats' },
      { id: 'contacts', icon: '👤', label: 'Contacts' },
      { id: 'settings', icon: '⚙', label: 'Settings' }
    ].map((t) => `<button class="m-tab ${tgState.mtab === t.id ? 'is-active' : ''}" data-tgmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-tgmt]').forEach((b) => b.addEventListener('click', () => { tgState.mtab = b.dataset.tgmt; rerender(); }));
    setFab(false);

    setMobileHeader(cur.name, 'Telegram Mobile');
    mobileBodyEl.innerHTML = `<div style="display:flex;flex-direction:column;gap:8px;">${tgState.msgs.map((m) => `
      <div class="tg-bub ${m.me ? 'is-me' : ''}" style="max-width:86%;font-size:12px;">
        <div>${esc(m.text)}</div>
        <div class="mono" style="text-align:right;font-size:9px;opacity:0.65;margin-top:2px;">${m.time} ${m.me ? '✓✓' : ''}</div>
      </div>
    `).join('')}</div>`;
  }

  /* ============================================================
     27. Obsidian — 90%+ Authentic Ribbon + Markdown + Interactive SVG Graph
     ============================================================ */
  const obsState = {
    activeNote: 'tokens',
    mtab: 'note',
    notes: {
      tokens: { title: 'Design Tokens', links: ['Color Contrast', 'Dark Mode'], body: '# Design Tokens\n\n通过语义化 CSS 变量连接 [[Color Contrast]] 与 [[Dark Mode]]，在双链图谱中点击右侧任意节点即可直接跳转对应笔记。' },
      contrast: { title: 'Color Contrast', links: ['Design Tokens', 'Typography'], body: '# Color Contrast\n\n克制高饱和荧光色，正文与表面容器维持清晰可读性，并反向链接到 [[Design Tokens]]。' },
      dark: { title: 'Dark Mode', links: ['Design Tokens'], body: '# Dark Mode\n\n使用分层暗灰阶（#1E1E1E / #262626）代替生硬纯黑描边，呼应 [[Design Tokens]] 规范。' },
      typo: { title: 'Typography', links: ['Color Contrast'], body: '# Typography\n\n结合等宽数字与清晰标题比例，服务长文写作与知识图谱检索。' }
    }
  };

  function renderObsidianApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, rerender } = ctx;
    const note = obsState.notes[obsState.activeNote] || obsState.notes.tokens;
    const nodes = [
      { id: 'tokens', label: 'Design Tokens', x: 130, y: 110 },
      { id: 'contrast', label: 'Color Contrast', x: 220, y: 190 },
      { id: 'dark', label: 'Dark Mode', x: 64, y: 205 },
      { id: 'typo', label: 'Typography', x: 155, y: 280 }
    ];

    desktopEl.innerHTML = `
      <div class="obs-shell">
        <div class="obs-ribbon">
          <span style="color:var(--primary);font-weight:900;">❖</span>
          <span>⌕</span><span>🕸</span><span>📅</span><span>⚡</span>
          <span style="margin-top:auto;">⚙</span>
        </div>
        <aside class="win-sidebar" style="background:var(--surface-2);padding:10px 8px;">
          <div style="padding:0 4px 10px;">${TL}</div>
          <div class="sb-section" style="padding-top:2px;">Vault · Knowledge</div>
          ${Object.entries(obsState.notes).map(([k, n]) => `
            <button class="sb-nav ${obsState.activeNote === k ? 'is-active' : ''}" data-obsn="${k}" type="button"><span>📄 ${esc(n.title)}</span></button>
          `).join('')}
        </aside>
        <section style="background:var(--bg);padding:20px 24px;overflow-y:auto;display:flex;flex-direction:column;gap:12px;">
          <div style="font-size:11px;color:var(--muted);">Vault / ${esc(note.title)}.md</div>
          <h2 style="font-size:22px;font-weight:850;color:var(--text);">${esc(note.title)}</h2>
          <p style="font-size:13px;color:var(--text-2);line-height:1.75;white-space:pre-line;">${esc(note.body).replace(/\[\[([^\]]+)\]\]/g, '<span class="obs-wikilink">[[$1]]</span>')}</p>
          <div style="margin-top:auto;border-top:1px solid var(--border);padding-top:10px;font-size:11.5px;color:var(--muted);">
            Linked mentions: ${note.links.map((l) => `<span class="badge b-primary" style="margin-left:5px;">[[${l}]]</span>`).join('')}
          </div>
        </section>
        <section style="background:var(--surface);border-left:1px solid var(--border);padding:12px;display:flex;flex-direction:column;">
          <div style="font-size:11.5px;font-weight:750;color:var(--muted);display:flex;justify-content:space-between;"><span>Graph View · 点击节点跳转</span><span style="color:var(--primary);">● Live</span></div>
          <svg viewBox="0 0 280 340" style="width:100%;flex:1;">
            <line x1="130" y1="110" x2="220" y2="190" stroke="var(--border-strong)" stroke-width="1.5" />
            <line x1="130" y1="110" x2="64" y2="205" stroke="var(--border-strong)" stroke-width="1.5" />
            <line x1="220" y1="190" x2="155" y2="280" stroke="var(--border-strong)" stroke-width="1.5" />
            ${nodes.map((nd) => {
              const act = nd.id === obsState.activeNote;
              return `
                <g class="obs-graph-node" data-obsn="${nd.id}">
                  <circle cx="${nd.x}" cy="${nd.y}" r="${act ? 11 : 7}" fill="${act ? 'var(--primary)' : 'var(--muted)'}" />
                  <text x="${nd.x}" y="${nd.y + 22}" text-anchor="middle" fill="${act ? 'var(--text)' : 'var(--text-2)'}" font-size="11" font-weight="${act ? 750 : 500}">${nd.label}</text>
                </g>
              `;
            }).join('')}
          </svg>
        </section>
      </div>
    `;

    desktopEl.querySelectorAll('[data-obsn]').forEach((el) => el.addEventListener('click', () => { obsState.activeNote = el.dataset.obsn; rerender(); }));

    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'note', icon: '📄', label: 'Note' },
      { id: 'graph', icon: '🕸', label: 'Graph' },
      { id: 'vault', icon: '📁', label: 'Vault' }
    ].map((t) => `<button class="m-tab ${obsState.mtab === t.id ? 'is-active' : ''}" data-obsmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-obsmt]').forEach((b) => b.addEventListener('click', () => { obsState.mtab = b.dataset.obsmt; rerender(); }));
    setFab(false);

    setMobileHeader(note.title, 'Obsidian Mobile');
    mobileBodyEl.innerHTML = `
      <div class="card" style="display:flex;flex-direction:column;gap:8px;">
        <strong style="font-size:15px;">${esc(note.title)}</strong>
        <p style="font-size:12px;color:var(--text-2);line-height:1.65;">${esc(note.body)}</p>
      </div>
      <div class="m-group">${Object.entries(obsState.notes).map(([k, n]) => `
        <div class="m-cell" data-mobsn="${k}" style="cursor:pointer;"><span>📄 ${esc(n.title)}</span><span class="badge ${k === obsState.activeNote ? 'b-primary' : 'b-neutral'}">${k === obsState.activeNote ? 'Open' : '›'}</span></div>
      `).join('')}</div>
    `;
    mobileBodyEl.querySelectorAll('[data-mobsn]').forEach((el) => el.addEventListener('click', () => { obsState.activeNote = el.dataset.mobsn; rerender(); }));
  }

  /* ============================================================
     28. Vercel Dashboard — 90%+ Authentic Stark Monochrome Swiss Web UI
     ============================================================ */
  const vercelState = {
    tab: 'overview',
    redeploying: false,
    mtab: 'prod',
    deploys: [
      { sha: '9f4a21c', msg: 'feat: add 20 acclaimed software benchmarks', branch: 'main', env: 'Production', time: '2m ago', ok: true },
      { sha: '4c8e10b', msg: 'style: native light & dark palettes', branch: 'feat/native', env: 'Preview', time: '28m ago', ok: true },
      { sha: '1b02d9a', msg: 'fix: split view min-width overflow', branch: 'main', env: 'Production', time: '2h ago', ok: true }
    ]
  };

  function renderVercelApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, toast, rerender } = ctx;
    const redeploy = () => {
      if (vercelState.redeploying) return;
      vercelState.redeploying = true;
      rerender();
      setTimeout(() => {
        vercelState.redeploying = false;
        vercelState.deploys.unshift({ sha: 'a7d91e0', msg: 'chore: manual production redeploy', branch: 'main', env: 'Production', time: 'Just now', ok: true });
        toast('Production deployment Ready');
        rerender();
      }, 850);
    };

    desktopEl.innerHTML = `
      <div class="vc-top">
        <div style="display:flex;align-items:center;gap:9px;font-weight:700;">
          <span style="font-size:15px;">▲</span>
          <span style="color:var(--border-strong);">/</span>
          <span>qingzhou-team</span>
          <span style="color:var(--border-strong);">/</span>
          <span>ui-design</span>
          <span class="badge b-neutral">Hobby</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <button class="btn btn-outline btn-xs" id="vcRedeploy" type="button" ${vercelState.redeploying ? 'disabled' : ''}>${vercelState.redeploying ? 'Building…' : 'Redeploy'}</button>
          <button class="btn btn-primary btn-xs" type="button" data-open-cmd="1">Visit ↗</button>
        </div>
      </div>
      <div class="vc-tabs">
        ${['Overview', 'Deployments', 'Analytics', 'Logs', 'Settings'].map((t) => `
          <button class="vc-tab ${vercelState.tab === t.toLowerCase() ? 'is-active' : ''}" data-vct="${t.toLowerCase()}" type="button">${t}</button>
        `).join('')}
      </div>
      <section style="flex:1;overflow-y:auto;padding:20px 24px;display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h2 style="font-size:20px;font-weight:800;letter-spacing:-0.02em;">Production Deployment</h2>
          <span class="badge ${vercelState.redeploying ? 'b-warning' : 'b-success'}"><span class="dot"></span>${vercelState.redeploying ? 'Building' : 'Ready'}</span>
        </div>
        <div class="vc-deploy-card">
          <div style="height:132px;border-radius:7px;border:1px solid var(--border);background:linear-gradient(135deg, var(--surface-2) 0%, var(--surface-3) 100%);display:flex;flex-direction:column;justify-content:space-between;padding:12px;">
            <span class="badge b-neutral" style="align-self:flex-start;">Live Preview</span>
            <div class="mono" style="font-size:11px;color:var(--text-2);">ui-design.vercel.app</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;font-size:12px;">
            <div><div style="color:var(--muted);font-size:11px;">Domains</div><strong class="mono">ui-design.vercel.app</strong></div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
              <div><div style="color:var(--muted);font-size:11px;">Status</div><span style="color:var(--success);font-weight:700;">● Ready</span></div>
              <div><div style="color:var(--muted);font-size:11px;">Build Time</div><span class="mono">14s (Edge)</span></div>
            </div>
            <div><div style="color:var(--muted);font-size:11px;">Source</div><span class="mono">⎇ main · ${vercelState.deploys[0].sha} — ${esc(vercelState.deploys[0].msg)}</span></div>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Commit</th><th>Branch</th><th>Environment</th><th>Status</th><th>Age</th></tr></thead>
            <tbody>
              ${vercelState.deploys.slice(0, 4).map((d) => `
                <tr>
                  <td><span class="mono" style="font-weight:700;">${d.sha}</span> <span style="color:var(--text-2);">${esc(d.msg)}</span></td>
                  <td class="mono">${d.branch}</td>
                  <td><span class="badge b-neutral">${d.env}</span></td>
                  <td><span style="color:var(--success);font-weight:700;">● Ready</span></td>
                  <td style="color:var(--muted);">${d.time}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;

    desktopEl.querySelectorAll('[data-vct]').forEach((b) => b.addEventListener('click', () => { vercelState.tab = b.dataset.vct; rerender(); }));
    desktopEl.querySelector('#vcRedeploy')?.addEventListener('click', redeploy);

    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'prod', icon: '▲', label: 'Overview' },
      { id: 'deploys', icon: '⎇', label: 'Deploys' },
      { id: 'logs', icon: '⌨', label: 'Edge' }
    ].map((t) => `<button class="m-tab ${vercelState.mtab === t.id ? 'is-active' : ''}" data-vcmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-vcmt]').forEach((b) => b.addEventListener('click', () => { vercelState.mtab = b.dataset.vcmt; rerender(); }));
    setFab(false);

    setMobileHeader('▲ ui-design', vercelState.redeploying ? 'Building Edge…' : 'Production · Ready');
    mobileBodyEl.innerHTML = `
      <div class="card" style="display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;justify-content:space-between;"><strong class="mono">ui-design.vercel.app</strong><span class="badge ${vercelState.redeploying ? 'b-warning' : 'b-success'}">${vercelState.redeploying ? 'Building' : 'Ready'}</span></div>
        <div class="mono" style="font-size:11px;color:var(--muted);">${vercelState.deploys[0].sha} · main</div>
        <button class="btn btn-primary btn-sm" id="mVcDep" type="button" ${vercelState.redeploying ? 'disabled' : ''}>Redeploy Production</button>
      </div>
    `;
    mobileBodyEl.querySelector('#mVcDep')?.addEventListener('click', redeploy);
  }

  /* ============================================================
     29. GitHub — 90%+ Authentic Primer Repo + Coral Tab Underline + Diff
     ============================================================ */
  const ghState = {
    starred: true,
    stars: 4281,
    tab: 'pr',
    merged: false,
    mtab: 'pr'
  };

  function renderGitHubApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, toast, rerender } = ctx;
    const toggleStar = () => { ghState.starred = !ghState.starred; ghState.stars += ghState.starred ? 1 : -1; rerender(); };

    desktopEl.innerHTML = `
      <div class="gh-header">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:7px;font-size:14px;">
            <span style="font-weight:800;">🐙</span>
            <span style="color:var(--primary);">qingzhou</span>
            <span style="color:var(--muted);">/</span>
            <strong>ui-design</strong>
            <span class="badge b-neutral">Public</span>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-outline btn-xs" id="ghStarBtn" type="button">${ghState.starred ? '★ Starred' : '☆ Star'} <span class="mono">${ghState.stars}</span></button>
            <button class="btn btn-outline btn-xs" type="button">⎇ Fork <span class="mono">318</span></button>
          </div>
        </div>
        <div class="gh-tabs">
          <button class="gh-tab ${ghState.tab === 'code' ? 'is-active' : ''}" data-ght="code" type="button"><span>&lt;&gt; Code</span></button>
          <button class="gh-tab ${ghState.tab === 'issues' ? 'is-active' : ''}" data-ght="issues" type="button"><span>⊙ Issues</span><span class="sb-pill">12</span></button>
          <button class="gh-tab ${ghState.tab === 'pr' ? 'is-active' : ''}" data-ght="pr" type="button"><span>⎇ Pull requests</span><span class="sb-pill">4</span></button>
          <button class="gh-tab ${ghState.tab === 'actions' ? 'is-active' : ''}" data-ght="actions" type="button"><span>▶ Actions</span></button>
        </div>
      </div>
      <section style="flex:1;overflow-y:auto;padding:18px 20px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
          <div>
            <h2 style="font-size:18px;font-weight:750;">feat: add 20 acclaimed software UI templates <span style="color:var(--muted);font-weight:500;">#142</span></h2>
            <div style="display:flex;align-items:center;gap:8px;margin-top:6px;font-size:12px;color:var(--text-2);">
              <span class="badge ${ghState.merged ? 'b-info' : 'b-success'}">${ghState.merged ? '⎇ Merged' : '⎇ Open'}</span>
              <span><strong>linzhiwei</strong> wants to merge 3 commits into <code class="mono">main</code></span>
            </div>
          </div>
        </div>
        <div class="table-wrap" style="border-radius:7px;">
          <div style="padding:8px 12px;background:var(--surface-2);border-bottom:1px solid var(--border);font-size:11.5px;display:flex;justify-content:space-between;">
            <strong class="mono">styles.css</strong>
            <span class="mono"><span style="color:var(--success);">+193</span> <span style="color:var(--danger);">-37</span></span>
          </div>
          <div class="mono" style="font-size:11.5px;line-height:1.75;">
            <div style="padding:0 12px;color:var(--muted);">@@ -305,6 +305,12 @@ Native Light &amp; Dark Palettes</div>
            <div class="gh-diff-del" style="padding:0 12px;">- --primary: #22C55E; /* overly bright green */</div>
            <div class="gh-diff-add" style="padding:0 12px;">+ --primary: #45936C; /* refined low-glare studio moss */</div>
            <div class="gh-diff-add" style="padding:0 12px;">+ [data-theme="native-github-dark"] { --bg: #0D1117; }</div>
          </div>
        </div>
        <div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
          <div>
            <strong style="font-size:13px;color:var(--success);">✓ All checks have passed</strong>
            <div style="font-size:11.5px;color:var(--muted);">3 successful checks · 40 native CSS palettes verified</div>
          </div>
          <button class="btn btn-primary btn-sm" id="ghMergeBtn" type="button" ${ghState.merged ? 'disabled' : ''}>${ghState.merged ? 'Merged ✓' : 'Merge pull request'}</button>
        </div>
      </section>
    `;

    desktopEl.querySelector('#ghStarBtn')?.addEventListener('click', toggleStar);
    desktopEl.querySelectorAll('[data-ght]').forEach((b) => b.addEventListener('click', () => { ghState.tab = b.dataset.ght; rerender(); }));
    desktopEl.querySelector('#ghMergeBtn')?.addEventListener('click', () => { ghState.merged = true; toast('Pull request #142 merged'); rerender(); });

    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'pr', icon: '⎇', label: 'PR #142' },
      { id: 'diff', icon: '±', label: 'Files' },
      { id: 'repo', icon: '★', label: 'Repo' }
    ].map((t) => `<button class="m-tab ${ghState.mtab === t.id ? 'is-active' : ''}" data-ghmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-ghmt]').forEach((b) => b.addEventListener('click', () => { ghState.mtab = b.dataset.ghmt; rerender(); }));
    setFab(false);

    setMobileHeader('qingzhou/ui-design', `★ ${ghState.stars} · PR #142`);
    mobileBodyEl.innerHTML = `
      <div class="card" style="display:flex;flex-direction:column;gap:8px;">
        <span class="badge ${ghState.merged ? 'b-info' : 'b-success'}" style="align-self:flex-start;">${ghState.merged ? 'Merged' : 'Open · Ready'}</span>
        <strong style="font-size:13.5px;">feat: add 20 acclaimed software UI templates</strong>
        <button class="btn btn-outline btn-xs" id="mGhStar" type="button">${ghState.starred ? '★ Starred' : '☆ Star'} (${ghState.stars})</button>
      </div>
    `;
    mobileBodyEl.querySelector('#mGhStar')?.addEventListener('click', toggleStar);
  }

  /* ============================================================
     30. Cursor AI IDE — 90%+ Authentic 3-Pane Editor + Right AI Composer
     ============================================================ */
  const cursorState = {
    applied: false,
    mtab: 'composer'
  };

  function renderCursorApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, toast, rerender } = ctx;
    const applyPatch = () => { cursorState.applied = !cursorState.applied; toast(cursorState.applied ? 'Applied Cursor AI diff' : 'Reverted diff'); rerender(); };

    desktopEl.innerHTML = `
      <div style="height:34px;padding:0 12px;background:var(--surface);border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;font-size:11.5px;flex-shrink:0;">
        <div style="display:flex;align-items:center;gap:10px;">${TL}<span style="color:var(--text-2);">ui-design — Cursor</span></div>
        <span class="kbd mono" data-open-cmd="1" style="cursor:pointer;">⌘K Edit · ⌘L Chat</span>
      </div>
      <div class="cur-shell">
        <aside class="win-sidebar" style="background:var(--surface);padding:8px;">
          <div class="sb-section" style="padding-top:2px;">EXPLORER</div>
          <button class="sb-nav is-active" type="button"><span>TS theme.ts</span></button>
          <button class="sb-nav" type="button"><span># styles.css</span></button>
          <button class="sb-nav" type="button"><span>JS app.js</span></button>
          <button class="sb-nav" type="button"><span>&lt;&gt; index.html</span></button>
        </aside>
        <section style="background:var(--bg);display:flex;flex-direction:column;min-width:0;overflow:hidden;">
          <div style="height:32px;background:var(--surface);border-bottom:1px solid var(--border);display:flex;align-items:center;padding:0 12px;font-size:11.5px;">
            <span style="color:var(--primary);font-weight:700;">theme.ts</span>
          </div>
          <div style="flex:1;overflow-y:auto;padding:12px 0;font-size:12px;line-height:1.75;">
            <div class="code-line"><span class="code-ln">1</span><span><span class="tok-kw">export function</span> applyNativeMode(app, mode) {</span></div>
            <div class="code-line"><span class="code-ln">2</span><span>  <span class="tok-kw">const</span> id = app.nativeThemes[mode].id;</span></div>
            <div class="code-line ${cursorState.applied ? '' : 'gh-diff-del'}"><span class="code-ln">3</span><span>  ${cursorState.applied ? '// ✓ Low-glare palette applied' : '- document.body.style.accent = "#22C55E";'}</span></div>
            <div class="code-line gh-diff-add"><span class="code-ln">4</span><span>  + document.documentElement.dataset.theme = id;</span></div>
            <div class="code-line"><span class="code-ln">5</span><span>}</span></div>
          </div>
          <div style="margin:0 12px 12px;padding:8px 10px;border-radius:8px;background:var(--surface-2);border:1px solid var(--primary);display:flex;justify-content:space-between;align-items:center;font-size:11.5px;">
            <span>✨ <strong>⌘K Inline Diff</strong> · 1 file changed</span>
            <button class="btn btn-primary btn-xs" id="curApplyBtn" type="button">${cursorState.applied ? '✓ Applied (Undo)' : 'Accept ⌘↵'}</button>
          </div>
        </section>
        <aside class="cur-composer">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:750;">
            <span>Composer · Agent</span><span class="badge b-info">Claude / Gemini</span>
          </div>
          <div class="row" style="gap:5px;"><span class="cur-ctx-chip">@theme.ts</span><span class="cur-ctx-chip">@styles.css</span></div>
          <div class="card" style="padding:10px;font-size:12px;line-height:1.6;color:var(--text-2);">
            已为你将全部口碑软件切换为原生浅色 / 深色双模式，并移除了刺眼荧光绿。点击下方即可实时应用变更。
          </div>
          <button class="btn btn-primary btn-sm" id="curApplyBtn2" type="button" style="margin-top:auto;">${cursorState.applied ? '✓ Changes Applied' : 'Apply Diff to theme.ts'}</button>
        </aside>
      </div>
    `;

    desktopEl.querySelector('#curApplyBtn')?.addEventListener('click', applyPatch);
    desktopEl.querySelector('#curApplyBtn2')?.addEventListener('click', applyPatch);

    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'composer', icon: '✨', label: 'Agent' },
      { id: 'diff', icon: '±', label: 'Diff' },
      { id: 'files', icon: '📁', label: 'Files' }
    ].map((t) => `<button class="m-tab ${cursorState.mtab === t.id ? 'is-active' : ''}" data-curmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-curmt]').forEach((b) => b.addEventListener('click', () => { cursorState.mtab = b.dataset.curmt; rerender(); }));
    setFab(false);

    setMobileHeader('Cursor Agent', cursorState.applied ? 'Diff Applied ✓' : '1 pending edit');
    mobileBodyEl.innerHTML = `
      <div class="card" style="display:flex;flex-direction:column;gap:8px;">
        <span class="cur-ctx-chip" style="align-self:flex-start;">@theme.ts</span>
        <div style="font-size:12px;color:var(--text-2);">原生深浅模式切换补丁已就绪。</div>
        <button class="btn btn-primary btn-sm" id="mCurApply" type="button">${cursorState.applied ? '✓ Applied' : 'Accept Edit'}</button>
      </div>
    `;
    mobileBodyEl.querySelector('#mCurApply')?.addEventListener('click', applyPatch);
  }

  /* ============================================================
     31. Bear Notes — 90%+ Authentic 3-Col Tag Sidebar + Red Markdown H1/H2
     ============================================================ */
  const bearState = {
    activeTag: '#design',
    activeId: 'b1',
    mtab: 'notes',
    notes: [
      { id: 'b1', tag: '#design', title: 'Bear 极简排版美学', sub: '苹果设计奖双冠王，标志性的绯红标题标记与三栏标签树。', time: '今天', body: 'Bear 将 Markdown 符号弱化在行首左侧，搭配极具识别度的绯红强调色（#D94848），让长文写作既纯粹又有呼吸感。', tags: ['#design', '#typography'] },
      { id: 'b2', tag: '#design', title: '深浅模式字体对比笔记', sub: '暗黑模式下采用柔和石墨灰而非绝对纯黑。', time: '昨天', body: '石墨灰画布（#1F2124）能有效减轻夜间阅读光晕，搭配淡绯红标签胶囊保持克制优雅。', tags: ['#design', '#darkmode'] },
      { id: 'b3', tag: '#ideas', title: '周末书单与咖啡摘录', sub: '手冲水温与研磨度记录…', time: '周三', body: '浅烘水洗耶加雪菲，91°C 分段注水，口感清澈明亮。', tags: ['#ideas'] }
    ]
  };

  function renderBearApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, rerender } = ctx;
    const list = bearState.activeTag === 'all' ? bearState.notes : bearState.notes.filter((n) => n.tag === bearState.activeTag);
    const cur = list.find((n) => n.id === bearState.activeId) || list[0] || bearState.notes[0];

    desktopEl.innerHTML = `
      <div class="bear-shell">
        <aside class="bear-tags">
          <div style="padding:2px 4px 12px;">${TL}</div>
          <button class="sb-nav ${bearState.activeTag === 'all' ? 'is-active' : ''}" data-btag="all" type="button"><span>📝 Notes</span><span class="sb-pill">${bearState.notes.length}</span></button>
          <button class="sb-nav" type="button"><span>✓ Todo</span></button>
          <div class="sb-section">Tags</div>
          <button class="sb-nav ${bearState.activeTag === '#design' ? 'is-active' : ''}" data-btag="#design" type="button"><span># design</span></button>
          <button class="sb-nav ${bearState.activeTag === '#ideas' ? 'is-active' : ''}" data-btag="#ideas" type="button"><span># ideas</span></button>
        </aside>
        <section class="bear-list">
          <div style="height:40px;padding:0 12px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:750;">
            <span>${bearState.activeTag === 'all' ? 'All Notes' : bearState.activeTag}</span>
            <span style="color:var(--primary);cursor:pointer;" data-open-cmd="1">✎</span>
          </div>
          ${list.map((n) => `
            <div class="bear-note-row ${n.id === cur.id ? 'is-active' : ''}" data-bnid="${n.id}">
              <div style="font-size:13px;font-weight:750;margin-bottom:4px;">📌 ${esc(n.title)}</div>
              <div style="font-size:11.5px;color:var(--text-2);line-height:1.45;">${esc(n.sub)}</div>
              <div style="font-size:10px;color:var(--muted);margin-top:5px;">${n.time}</div>
            </div>
          `).join('')}
        </section>
        <section class="bear-editor">
          <div style="display:flex;align-items:baseline;gap:10px;">
            <span class="mono" style="font-size:12px;font-weight:800;color:var(--primary);">H1</span>
            <h2 style="font-size:22px;font-weight:850;letter-spacing:-0.02em;">${esc(cur.title)}</h2>
          </div>
          <div class="row">${cur.tags.map((t) => `<span class="badge b-primary">${t}</span>`).join('')}</div>
          <p style="font-size:13.5px;color:var(--text-2);line-height:1.8;">${esc(cur.body)}</p>
          <div style="display:flex;align-items:baseline;gap:10px;margin-top:6px;">
            <span class="mono" style="font-size:11px;font-weight:800;color:var(--primary);">H2</span>
            <strong style="font-size:15px;">视觉节奏要点</strong>
          </div>
          <p style="font-size:13px;color:var(--text-2);line-height:1.75;">三栏层次由浅入深：左栏标签索引、中栏卡片摘要、右栏纯净写作纸面。</p>
        </section>
      </div>
    `;

    desktopEl.querySelectorAll('[data-btag]').forEach((b) => b.addEventListener('click', () => { bearState.activeTag = b.dataset.btag; rerender(); }));
    desktopEl.querySelectorAll('[data-bnid]').forEach((el) => el.addEventListener('click', () => { bearState.activeId = el.dataset.bnid; rerender(); }));

    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'notes', icon: '📝', label: 'Notes' },
      { id: 'tags', icon: '#', label: 'Tags' },
      { id: 'read', icon: '📖', label: 'Editor' }
    ].map((t) => `<button class="m-tab ${bearState.mtab === t.id ? 'is-active' : ''}" data-bmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-bmt]').forEach((b) => b.addEventListener('click', () => { bearState.mtab = b.dataset.bmt; rerender(); }));
    setFab(false);

    setMobileHeader(cur.title, 'Bear iOS');
    mobileBodyEl.innerHTML = `
      <div class="card" style="display:flex;flex-direction:column;gap:8px;">
        <div class="row">${cur.tags.map((t) => `<span class="badge b-primary">${t}</span>`).join('')}</div>
        <strong style="font-size:15px;">${esc(cur.title)}</strong>
        <p style="font-size:12.5px;color:var(--text-2);line-height:1.65;">${esc(cur.body)}</p>
      </div>
    `;
  }

  /* ============================================================
     32. macOS Finder — 90%+ Authentic Translucent Sidebar + View Switcher + Quick Look
     ============================================================ */
  const finderState = {
    folder: 'Documents',
    viewMode: 'grid', // grid | list
    selected: 'f1',
    mtab: 'browse',
    files: [
      { id: 'f1', icon: '📁', name: 'UI-Design-System', kind: 'Folder', size: '24 items', date: 'Today, 15:10', tag: 'Blue' },
      { id: 'f2', icon: '🎨', name: 'Native-Palettes.fig', kind: 'Figma File', size: '18.4 MB', date: 'Today, 14:40', tag: 'Purple' },
      { id: 'f3', icon: '📄', name: 'Typography-Spec.pdf', kind: 'PDF Document', size: '4.2 MB', date: 'Yesterday', tag: 'Red' },
      { id: 'f4', icon: '🖼', name: 'Hero-Preview@2x.png', kind: 'PNG Image', size: '2.8 MB', date: 'Dec 23', tag: 'Blue' },
      { id: 'f5', icon: '📦', name: 'Release-v3.2.zip', kind: 'ZIP Archive', size: '64.1 MB', date: 'Dec 21', tag: 'None' },
      { id: 'f6', icon: '📝', name: 'CHANGELOG.md', kind: 'Markdown', size: '12 KB', date: 'Dec 20', tag: 'None' }
    ]
  };

  function renderFinderApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, rerender } = ctx;
    const sel = finderState.files.find((f) => f.id === finderState.selected) || finderState.files[0];

    desktopEl.innerHTML = `
      <div class="fnd-shell">
        <aside class="fnd-sb">
          <div style="padding:2px 4px 12px;">${TL}</div>
          <div class="sb-section" style="padding-top:2px;">Favorites</div>
          ${[
            { id: 'Recents', ic: '🕒' },
            { id: 'Desktop', ic: '🖥' },
            { id: 'Documents', ic: '📄' },
            { id: 'Downloads', ic: '⬇' }
          ].map((fd) => `<button class="sb-nav ${finderState.folder === fd.id ? 'is-active' : ''}" data-fndf="${fd.id}" type="button"><span>${fd.ic} ${fd.id}</span></button>`).join('')}
          <div class="sb-section">Tags</div>
          <div style="padding:4px 8px;display:flex;flex-direction:column;gap:6px;font-size:12px;color:var(--text-2);">
            <span><span style="color:#FF3B30;">●</span> Red</span>
            <span><span style="color:#007AFF;">●</span> Blue</span>
            <span><span style="color:#5856D6;">●</span> Purple</span>
          </div>
        </aside>
        <section style="display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden;background:var(--bg);">
          <div class="fnd-toolbar">
            <div style="display:flex;align-items:center;gap:10px;">
              <span style="color:var(--muted);font-size:14px;">‹ &nbsp; ›</span>
              <strong style="font-size:13.5px;">${finderState.folder}</strong>
            </div>
            <div class="seg">
              <button class="seg-btn ${finderState.viewMode === 'grid' ? 'is-active' : ''}" data-fndv="grid" type="button">⊞ Icons</button>
              <button class="seg-btn ${finderState.viewMode === 'list' ? 'is-active' : ''}" data-fndv="list" type="button">☰ List</button>
            </div>
          </div>
          <div style="flex:1;overflow-y:auto;">
            ${finderState.viewMode === 'grid' ? `
              <div class="fnd-icon-grid">
                ${finderState.files.map((f) => `
                  <button class="fnd-item-card ${f.id === sel.id ? 'is-active' : ''}" data-fndid="${f.id}" type="button">
                    <span style="font-size:36px;">${f.icon}</span>
                    <span style="font-size:11.5px;font-weight:600;word-break:break-word;">${esc(f.name)}</span>
                  </button>
                `).join('')}
              </div>
            ` : `
              <table>
                <thead><tr><th>Name</th><th>Kind</th><th>Size</th><th>Modified</th></tr></thead>
                <tbody>
                  ${finderState.files.map((f) => `
                    <tr data-fndid="${f.id}" style="cursor:pointer;${f.id === sel.id ? 'background:var(--primary-soft);' : ''}">
                      <td style="font-weight:600;">${f.icon} ${esc(f.name)}</td>
                      <td style="color:var(--muted);">${f.kind}</td>
                      <td class="mono">${f.size}</td>
                      <td style="color:var(--muted);">${f.date}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            `}
          </div>
        </section>
        <aside class="win-inspector" style="padding:14px;background:var(--surface);">
          <div style="height:108px;border-radius:10px;background:var(--surface-2);border:1px solid var(--border);display:grid;place-items:center;font-size:48px;">${sel.icon}</div>
          <div style="font-size:13.5px;font-weight:750;word-break:break-word;">${esc(sel.name)}</div>
          <div style="font-size:11.5px;color:var(--muted);">${sel.kind} — ${sel.size}</div>
          <div style="border-top:1px solid var(--border);padding-top:10px;display:flex;flex-direction:column;gap:6px;font-size:11.5px;">
            <div style="display:flex;justify-content:space-between;"><span style="color:var(--muted);">Modified</span><span>${sel.date}</span></div>
            <div style="display:flex;justify-content:space-between;"><span style="color:var(--muted);">Folder</span><span>${finderState.folder}</span></div>
            <div style="display:flex;justify-content:space-between;"><span style="color:var(--muted);">Tag</span><span class="badge b-primary">${sel.tag}</span></div>
          </div>
        </aside>
      </div>
    `;

    desktopEl.querySelectorAll('[data-fndf]').forEach((b) => b.addEventListener('click', () => { finderState.folder = b.dataset.fndf; rerender(); }));
    desktopEl.querySelectorAll('[data-fndv]').forEach((b) => b.addEventListener('click', () => { finderState.viewMode = b.dataset.fndv; rerender(); }));
    desktopEl.querySelectorAll('[data-fndid]').forEach((el) => el.addEventListener('click', () => { finderState.selected = el.dataset.fndid; rerender(); }));

    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'browse', icon: '📁', label: 'Browse' },
      { id: 'recents', icon: '🕒', label: 'Recents' },
      { id: 'shared', icon: '☁', label: 'iCloud' }
    ].map((t) => `<button class="m-tab ${finderState.mtab === t.id ? 'is-active' : ''}" data-fndmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-fndmt]').forEach((b) => b.addEventListener('click', () => { finderState.mtab = b.dataset.fndmt; rerender(); }));
    setFab(false);

    setMobileHeader(finderState.folder, 'Files iOS · iCloud Drive');
    mobileBodyEl.innerHTML = `<div class="m-group">${finderState.files.map((f) => `
      <div class="m-cell" data-mfndid="${f.id}" style="cursor:pointer;${f.id === sel.id ? 'background:var(--primary-soft);' : ''}">
        <div style="display:flex;align-items:center;gap:9px;"><span style="font-size:20px;">${f.icon}</span><div><div style="font-weight:650;">${esc(f.name)}</div><div style="font-size:10.5px;color:var(--muted);">${f.size} · ${f.date}</div></div></div>
      </div>
    `).join('')}</div>`;
    mobileBodyEl.querySelectorAll('[data-mfndid]').forEach((el) => el.addEventListener('click', () => { finderState.selected = el.dataset.mfndid; rerender(); }));
  }

  /* Insert 8 additional acclaimed benchmarks right after the first 12 benchmarks */
  const MORE_BENCHMARKS = [
    {
      id: 'bench-slack',
      group: 'showcase',
      styleId: 'slack',
      styleName: 'Slack 风格',
      defaultNative: 'light',
      nativeThemes: {
        light: { id: 'native-slack-light', group: 'light', name: 'Slack 浅色', fullName: 'Slack 原生浅色 · 茄紫配纯白', swatch: '#3F0E40', preview: ['#3F0E40', '#FFFFFF', '#1264A3', '#E01E5A', '#1D1C1D'] },
        dark: { id: 'native-slack-dark', group: 'dark', name: 'Slack 深色', fullName: 'Slack 原生深色 · 深茄炭黑', swatch: '#1D9BD1', preview: ['#19171D', '#1A1D21', '#1D9BD1', '#E84A7A', '#D1D2D3'] }
      },
      name: '松弛协作',
      engName: 'Slack Workspace',
      category: '口碑样板',
      icon: '#',
      accent: '#3F0E40',
      desc: '高度还原 Slack：招牌深茄紫工作区侧栏、四栏布局含右侧 Thread 讨论抽屉与顶部富文本格式栏输入框。',
      tags: ['原生双模式', '茄紫侧栏', 'Thread 抽屉'],
      render: renderSlackApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-content">
            <div style="width:14px;background:#350D36;"></div>
            <div style="width:36px;background:#3F0E40;padding:5px 4px;display:flex;flex-direction:column;gap:3px;"><div class="mini-sb-line" style="background:rgba(255,255,255,0.5);"></div><div class="mini-sb-line" style="background:rgba(255,255,255,0.22);"></div></div>
            <div class="mini-main"><div class="mini-row"><span class="mini-bar"></span></div><div class="mini-row"><span class="mini-bar short"></span></div></div>
          </div>
        </div>
        <div class="mini-phone"><div class="mini-phone-notch"></div><div class="mini-phone-card"><div class="mini-bar"></div></div><div class="mini-phone-card"><div class="mini-bar short"></div></div></div>`
    },
    {
      id: 'bench-telegram',
      group: 'showcase',
      styleId: 'telegram',
      styleName: 'Telegram 风格',
      defaultNative: 'dark',
      nativeThemes: {
        light: { id: 'native-telegram-light', group: 'light', name: 'Telegram 浅色', fullName: 'Telegram 原生浅色 · 晴蓝气泡', swatch: '#3390EC', preview: ['#E6EEF6', '#FFFFFF', '#3390EC', '#DCEEFF', '#1B2430'] },
        dark: { id: 'native-telegram-dark', group: 'dark', name: 'Telegram 深色', fullName: 'Telegram 原生深色 · 午夜蓝夜', swatch: '#5288C1', preview: ['#0E1621', '#17212B', '#5288C1', '#2B5278', '#F2F6FA'] }
      },
      name: '电报通讯',
      engName: 'Telegram Desktop',
      category: '口碑样板',
      icon: '✈',
      accent: '#3390EC',
      desc: '高度还原 Telegram：左栏蓝色高亮会话列表、右栏微妙底纹壁纸、招牌天蓝/午夜蓝气泡与内置双钩已读时间戳。',
      tags: ['原生双模式', '底纹壁纸', '双钩气泡'],
      render: renderTelegramApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-content">
            <div class="mini-sb" style="width:42px;"><div class="mini-sb-line is-accent" style="height:10px;"></div><div class="mini-sb-line"></div></div>
            <div class="mini-main"><div class="mini-bubbles"><div class="mini-bub"></div><div class="mini-bub is-me"></div><div class="mini-bub" style="width:62%;"></div></div></div>
          </div>
        </div>
        <div class="mini-phone"><div class="mini-phone-notch"></div><div class="mini-bub" style="height:12px;"></div><div class="mini-bub is-me" style="height:12px;"></div></div>`
    },
    {
      id: 'bench-obsidian',
      group: 'showcase',
      styleId: 'obsidian',
      styleName: 'Obsidian 风格',
      defaultNative: 'dark',
      nativeThemes: {
        light: { id: 'native-obsidian-light', group: 'light', name: 'Obsidian 浅色', fullName: 'Obsidian 原生浅色 · 纸白晶紫', swatch: '#7C3AED', preview: ['#FFFFFF', '#F6F6F8', '#7C3AED', '#3E8064', '#222222'] },
        dark: { id: 'native-obsidian-dark', group: 'dark', name: 'Obsidian 深色', fullName: 'Obsidian 原生深色 · 黑曜晶紫', swatch: '#8B6CEF', preview: ['#1E1E1E', '#262626', '#8B6CEF', '#A78BFA', '#DADADA'] }
      },
      name: '黑曜知识',
      engName: 'Obsidian Graph PKM',
      category: '口碑样板',
      icon: '🕸',
      accent: '#8B6CEF',
      desc: '高度还原 Obsidian：最左窄工具带 Ribbon、双链 Markdown 编辑区与可点击跳转的交互式 SVG 知识图谱。',
      tags: ['原生双模式', 'SVG 知识图谱', '双向链接'],
      render: renderObsidianApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-content">
            <div class="mini-sb" style="width:28px;"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div></div>
            <div class="mini-main" style="display:grid;grid-template-columns:1fr 1fr;gap:5px;">
              <div style="display:flex;flex-direction:column;gap:4px;"><div class="mini-doc-hero"></div><div class="mini-bar"></div><div class="mini-bar short"></div></div>
              <svg viewBox="0 0 60 60" style="width:100%;height:100%;background:var(--surface);border-radius:5px;border:1px solid var(--border);"><line x1="20" y1="20" x2="44" y2="38" stroke="var(--border-strong)" /><line x1="20" y1="20" x2="18" y2="46" stroke="var(--border-strong)" /><circle cx="20" cy="20" r="5" fill="var(--card-accent)" /><circle cx="44" cy="38" r="3.5" fill="var(--muted)" /><circle cx="18" cy="46" r="3.5" fill="var(--muted)" /></svg>
            </div>
          </div>
        </div>
        <div class="mini-phone"><div class="mini-phone-notch"></div><div class="mini-phone-card"><div class="mini-bar"></div></div><div class="mini-phone-card"><div class="mini-bar short"></div></div></div>`
    },
    {
      id: 'bench-vercel',
      group: 'showcase',
      styleId: 'vercel',
      styleName: 'Vercel 风格',
      defaultNative: 'dark',
      nativeThemes: {
        light: { id: 'native-vercel-light', group: 'light', name: 'Vercel 浅色', fullName: 'Vercel 原生浅色 · 极简黑白', swatch: '#171717', preview: ['#FAFAFA', '#FFFFFF', '#171717', '#0070F3', '#171717'] },
        dark: { id: 'native-vercel-dark', group: 'dark', name: 'Vercel 深色', fullName: 'Vercel 原生深色 · 纯黑高对比', swatch: '#EDEDED', preview: ['#000000', '#0A0A0A', '#EDEDED', '#3291FF', '#EDEDED'] }
      },
      name: '极光部署',
      engName: 'Vercel Dashboard',
      category: '口碑样板',
      icon: '▲',
      accent: '#171717',
      desc: '高度还原 Vercel 极简黑白单色美学：▲ 标志面包屑、底线导航标签、生产预览卡片与边缘构建流水。',
      tags: ['原生双模式', '极简黑白', '部署预览卡'],
      render: renderVercelApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-bar"><span style="font-size:8px;">▲</span><span class="mini-bar short"></span></div>
          <div class="mini-win-content"><div class="mini-main"><div class="mini-row" style="height:28px;"><span class="mini-pill"></span><span class="mini-bar"></span></div><div class="mini-row"><span class="mini-bar short"></span></div></div></div>
        </div>
        <div class="mini-phone"><div class="mini-phone-notch"></div><div class="mini-phone-card"><div class="mini-bar"></div></div><div class="mini-phone-accent" style="height:18px;"></div></div>`
    },
    {
      id: 'bench-github',
      group: 'showcase',
      styleId: 'github',
      styleName: 'GitHub 风格',
      defaultNative: 'dark',
      nativeThemes: {
        light: { id: 'native-github-light', group: 'light', name: 'GitHub 浅色', fullName: 'GitHub 原生浅色 · Primer 亮白', swatch: '#0969DA', preview: ['#FFFFFF', '#F6F8FA', '#0969DA', '#FD8C73', '#1F2328'] },
        dark: { id: 'native-github-dark', group: 'dark', name: 'GitHub 深色', fullName: 'GitHub 原生深色 · Dark Default', swatch: '#2F81F7', preview: ['#0D1117', '#161B22', '#2F81F7', '#F78166', '#E6EDF3'] }
      },
      name: '代码托管',
      engName: 'GitHub Primer UI',
      category: '口碑样板',
      icon: '🐙',
      accent: '#2F81F7',
      desc: '高度还原 GitHub Primer：Star/Fork 计数条、标志性珊瑚橙底线仓库标签、统一红绿 +/- Diff 视图与合并检查卡。',
      tags: ['原生双模式', '珊瑚橙下划线', 'Code Diff'],
      render: renderGitHubApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-bar" style="border-bottom:2px solid #F78166;"><span class="mini-bar short"></span></div>
          <div class="mini-win-content"><div class="mini-main"><div class="mini-row" style="background:var(--success-soft);"><span class="mini-bar"></span></div><div class="mini-row" style="background:var(--danger-soft);"><span class="mini-bar short"></span></div><div class="mini-row"><span class="mini-bar"></span></div></div></div>
        </div>
        <div class="mini-phone"><div class="mini-phone-notch"></div><div class="mini-phone-card"><div class="mini-bar"></div></div><div class="mini-phone-card"><div class="mini-bar short"></div></div></div>`
    },
    {
      id: 'bench-cursor',
      group: 'showcase',
      styleId: 'cursor',
      styleName: 'Cursor 风格',
      defaultNative: 'dark',
      nativeThemes: {
        light: { id: 'native-cursor-light', group: 'light', name: 'Cursor 浅色', fullName: 'Cursor 原生浅色 · 极净浅灰蓝', swatch: '#2563EB', preview: ['#FFFFFF', '#F7F7F9', '#2563EB', '#7C3AED', '#1B1D22'] },
        dark: { id: 'native-cursor-dark', group: 'dark', name: 'Cursor 深色', fullName: 'Cursor 原生深色 · 暗黑极客蓝', swatch: '#60A5FA', preview: ['#181818', '#141414', '#60A5FA', '#A78BFA', '#E8E8EC'] }
      },
      name: '游标代码',
      engName: 'Cursor AI IDE',
      category: '口碑样板',
      icon: '⌘',
      accent: '#60A5FA',
      desc: '高度还原 Cursor AI IDE：三栏代码编辑 + 内联 ⌘K 差异接受条 + 右侧 Composer 智能体与 @文件上下文标签。',
      tags: ['原生双模式', 'AI Composer', '内联 Diff'],
      render: renderCursorApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-content">
            <div class="mini-sb" style="width:28px;"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div></div>
            <div class="mini-main"><div class="mini-bar" style="width:76%;"></div><div class="mini-bar" style="background:var(--card-accent);width:85%;"></div><div class="mini-bar short"></div></div>
            <div class="mini-sb" style="width:36px;border-right:none;border-left:1px solid var(--border);"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div></div>
          </div>
        </div>
        <div class="mini-phone"><div class="mini-phone-notch"></div><div class="mini-phone-accent" style="height:26px;"></div><div class="mini-phone-card"><div class="mini-bar"></div></div></div>`
    },
    {
      id: 'bench-bear',
      group: 'showcase',
      styleId: 'bear',
      styleName: 'Bear 风格',
      defaultNative: 'light',
      nativeThemes: {
        light: { id: 'native-bear-light', group: 'light', name: 'Bear 浅色', fullName: 'Bear 原生浅色 · 纸白绯红', swatch: '#D94848', preview: ['#FFFFFF', '#F5F5F6', '#D94848', '#4C7DC4', '#2B2B2E'] },
        dark: { id: 'native-bear-dark', group: 'dark', name: 'Bear 深色', fullName: 'Bear 原生深色 · 石墨绯红', swatch: '#E05D5D', preview: ['#1F2124', '#1A1C1F', '#E05D5D', '#6CA0E8', '#E6E7EA'] }
      },
      name: '小熊笔记',
      engName: 'Bear Notes macOS',
      category: '口碑样板',
      icon: '🐻',
      accent: '#D94848',
      desc: '高度还原 Apple 设计奖 Bear：三栏 #标签树 + 绯红左边框笔记卡 + 行首 H1/H2 绯红标记的纯净写作纸面。',
      tags: ['原生双模式', '绯红标记', '三栏标签树'],
      render: renderBearApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-content">
            <div class="mini-sb" style="width:28px;"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div></div>
            <div class="mini-sb" style="width:40px;background:var(--surface);"><div class="mini-row" style="height:14px;border-left:2px solid var(--card-accent);"></div><div class="mini-row" style="height:14px;"></div></div>
            <div class="mini-main" style="background:var(--surface);"><div class="mini-doc-hero"></div><div class="mini-bar"></div><div class="mini-bar short"></div></div>
          </div>
        </div>
        <div class="mini-phone"><div class="mini-phone-notch"></div><div class="mini-phone-card"><div class="mini-bar" style="background:var(--card-accent);width:55%;"></div><div class="mini-bar"></div></div></div>`
    },
    {
      id: 'bench-finder',
      group: 'showcase',
      styleId: 'finder',
      styleName: 'Finder 风格',
      defaultNative: 'light',
      nativeThemes: {
        light: { id: 'native-finder-light', group: 'light', name: 'Finder 浅色', fullName: 'macOS Finder 浅色 · 极净系统蓝', swatch: '#007AFF', preview: ['#FFFFFF', '#F2F2F6', '#007AFF', '#5856D6', '#1D1D1F'] },
        dark: { id: 'native-finder-dark', group: 'dark', name: 'Finder 深色', fullName: 'macOS Finder 深色 · 深灰系统蓝', swatch: '#0A84FF', preview: ['#1E1E1F', '#2A2A2E', '#0A84FF', '#7D7AFF', '#F5F5F7'] }
      },
      name: '访达文件',
      engName: 'macOS Finder',
      category: '口碑样板',
      icon: '☺',
      accent: '#007AFF',
      desc: '高度还原 macOS Finder：浅灰/深灰通透边栏与彩色文件标签、图标/列表视图实时切换及右侧 Quick Look 预览。',
      tags: ['原生双模式', '图标/列表切换', 'Quick Look'],
      render: renderFinderApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-content">
            <div class="mini-sb" style="width:36px;"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div><div class="mini-sb-line"></div></div>
            <div class="mini-main" style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;align-content:center;background:var(--surface);"><div class="mini-tile is-on" style="height:24px;"></div><div class="mini-tile" style="height:24px;"></div><div class="mini-tile" style="height:24px;"></div></div>
          </div>
        </div>
        <div class="mini-phone"><div class="mini-phone-notch"></div><div class="mini-phone-card"><div class="mini-bar"></div></div><div class="mini-phone-card"><div class="mini-bar short"></div></div></div>`
    }
  ];

  window.SOFTWARE_APPS.splice(12, 0, ...MORE_BENCHMARKS);
})();
