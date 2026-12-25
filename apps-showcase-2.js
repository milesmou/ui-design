(function () {
  const { esc } = window.__APP_HELPERS__;

  const TL = '<span class="tl-row"><span class="tl-dot tl-r"></span><span class="tl-dot tl-y"></span><span class="tl-dot tl-g"></span></span>';

  /* ============================================================
     19. Figma — 90%+ Authentic Editor (40px Toolbar + Pixel Rulers + Auto Layout)
     ============================================================ */
  const figmaState = {
    tool: 'move',
    gap: 12,
    pad: 16,
    variant: 'Primary',
    mtab: 'mirror'
  };

  function renderFigmaApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, toast, rerender } = ctx;
    const sampleArt = `
      <div class="fig-selection" style="gap:${figmaState.gap}px;padding:${figmaState.pad}px;">
        <span class="fig-handle" style="top:-4px;left:-4px;"></span>
        <span class="fig-handle" style="top:-4px;right:-4px;"></span>
        <span class="fig-handle" style="bottom:-4px;left:-4px;"></span>
        <span class="fig-handle" style="bottom:-4px;right:-4px;"></span>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="badge b-info">❖ Button / ${figmaState.variant}</span>
          <span class="mono" style="font-size:10px;color:var(--muted);">Auto</span>
        </div>
        <div style="font-size:14px;font-weight:800;">设计组件变体卡片</div>
        <div style="font-size:11.5px;color:var(--text-2);">调整右侧 Auto Layout 参数，实时同步手机 Figma Mirror。</div>
        <button class="btn ${figmaState.variant === 'Primary' ? 'btn-primary' : 'btn-outline'} btn-sm" type="button">触发原型交互</button>
        <span class="fig-dim mono">260 × ${132 + figmaState.gap * 2 + figmaState.pad}</span>
      </div>
    `;

    desktopEl.innerHTML = `
      <div class="fig-toolbar">
        <div style="display:flex;align-items:center;gap:4px;">
          <span style="margin-right:8px;">${TL}</span>
          ${[
            { id: 'move', icon: '↖', t: 'Move (V)' },
            { id: 'frame', icon: '#', t: 'Frame (F)' },
            { id: 'rect', icon: '□', t: 'Rectangle (R)' },
            { id: 'pen', icon: '✒', t: 'Pen (P)' },
            { id: 'text', icon: 'T', t: 'Text (T)' }
          ].map((tl) => `<button class="fig-tool-btn ${figmaState.tool === tl.id ? 'is-active' : ''}" data-ftool="${tl.id}" title="${tl.t}" type="button">${tl.icon}</button>`).join('')}
        </div>
        <div style="font-size:12px;color:var(--text-2);font-weight:500;">Drafts / <strong style="color:var(--text);">UI Components v4 ▾</strong></div>
        <div style="display:flex;align-items:center;gap:7px;">
          <span class="chat-avatar" style="width:22px;height:22px;border-radius:50%;font-size:10px;">林</span>
          <button class="btn btn-primary btn-xs" id="figShareBtn" type="button">Share</button>
          <button class="btn btn-ghost btn-xs" id="figPlayBtn" type="button" style="padding:0 5px;">▶</button>
          <span class="mono" style="font-size:11px;color:var(--muted);">100%</span>
        </div>
      </div>
      <div class="fig-shell">
        <aside class="win-sidebar" style="background:var(--surface);padding:10px 8px;">
          <div style="display:flex;gap:12px;padding:0 6px 8px;border-bottom:1px solid var(--border);font-size:11.5px;font-weight:700;">
            <span>Layers</span><span style="color:var(--muted);">Assets</span>
          </div>
          <div style="margin-top:6px;display:flex;flex-direction:column;gap:2px;">
            <button class="sb-nav" type="button"><span># Frame 1 · Desktop</span></button>
            <button class="sb-nav is-active" type="button" style="padding-left:18px;"><span style="color:var(--info);">❖ Button / ${figmaState.variant}</span></button>
            <button class="sb-nav" type="button" style="padding-left:30px;"><span>T 标题与说明</span></button>
            <button class="sb-nav" type="button" style="padding-left:30px;"><span>◇ Action CTA</span></button>
          </div>
        </aside>
        <section class="fig-canvas-wrap">
          <div class="fig-ruler-x mono"><span>0</span><span>100</span><span>200</span><span>300</span><span>400</span></div>
          <div class="fig-ruler-y mono"><span>0</span><span>100</span><span>200</span><span>300</span></div>
          ${sampleArt}
        </section>
        <aside class="win-inspector" style="padding:10px 12px;gap:11px;">
          <div style="display:flex;gap:12px;padding-bottom:8px;border-bottom:1px solid var(--border);font-size:11.5px;font-weight:700;">
            <span>Design</span><span style="color:var(--muted);">Prototype</span>
          </div>
          <div class="fig-prop-grid mono">
            <div class="fig-num-box"><span style="color:var(--muted);">X</span><span>120</span></div>
            <div class="fig-num-box"><span style="color:var(--muted);">Y</span><span>84</span></div>
            <div class="fig-num-box"><span style="color:var(--muted);">W</span><span>260</span></div>
            <div class="fig-num-box"><span style="color:var(--muted);">H</span><span>${132 + figmaState.gap * 2 + figmaState.pad}</span></div>
          </div>
          <div style="border-top:1px solid var(--border);padding-top:10px;display:flex;flex-direction:column;gap:8px;">
            <div style="font-size:11px;font-weight:750;">Auto layout</div>
            <div class="seg" style="width:100%;display:grid;grid-template-columns:1fr 1fr;">
              <button class="seg-btn ${figmaState.variant === 'Primary' ? 'is-active' : ''}" data-fvar="Primary" type="button">Primary</button>
              <button class="seg-btn ${figmaState.variant === 'Outline' ? 'is-active' : ''}" data-fvar="Outline" type="button">Outline</button>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:3px;"><span style="color:var(--muted);">Gap</span><span class="mono">${figmaState.gap}</span></div>
              <input type="range" id="figGap" min="4" max="22" value="${figmaState.gap}" style="width:100%;accent-color:var(--primary);" />
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:3px;"><span style="color:var(--muted);">Padding</span><span class="mono">${figmaState.pad}</span></div>
              <input type="range" id="figPad" min="10" max="26" value="${figmaState.pad}" style="width:100%;accent-color:var(--primary);" />
            </div>
          </div>
          <div style="border-top:1px solid var(--border);padding-top:10px;display:flex;flex-direction:column;gap:6px;">
            <div style="font-size:11px;font-weight:750;">Fill</div>
            <div class="fig-num-box mono"><span>■ #0D99FF</span><span style="color:var(--muted);">100%</span></div>
          </div>
        </aside>
      </div>
    `;

    desktopEl.querySelectorAll('[data-ftool]').forEach((b) => b.addEventListener('click', () => { figmaState.tool = b.dataset.ftool; rerender(); }));
    desktopEl.querySelectorAll('[data-fvar]').forEach((b) => b.addEventListener('click', () => { figmaState.variant = b.dataset.fvar; rerender(); }));
    desktopEl.querySelector('#figGap')?.addEventListener('input', (e) => { figmaState.gap = Number(e.target.value); rerender(); });
    desktopEl.querySelector('#figPad')?.addEventListener('input', (e) => { figmaState.pad = Number(e.target.value); rerender(); });
    desktopEl.querySelector('#figShareBtn')?.addEventListener('click', () => toast('Copied Figma share link'));
    desktopEl.querySelector('#figPlayBtn')?.addEventListener('click', () => toast('Prototype preview started'));

    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'mirror', icon: '📱', label: 'Mirror' },
      { id: 'inspect', icon: '{ }', label: 'Dev Mode' },
      { id: 'comments', icon: '💬', label: 'Comments' }
    ].map((t) => `<button class="m-tab ${figmaState.mtab === t.id ? 'is-active' : ''}" data-fmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-fmt]').forEach((b) => b.addEventListener('click', () => { figmaState.mtab = b.dataset.fmt; rerender(); }));
    setFab(false);

    if (figmaState.mtab === 'inspect') {
      setMobileHeader('Dev Mode CSS', 'Auto Layout Specs');
      mobileBodyEl.innerHTML = `<div class="card mono" style="font-size:11.5px;line-height:1.7;">display: flex;<br>flex-direction: column;<br>gap: ${figmaState.gap}px;<br>padding: ${figmaState.pad}px;<br>border: 1.5px solid #0D99FF;</div>`;
    } else {
      setMobileHeader('Figma Mirror', 'Live Frame Sync');
      mobileBodyEl.innerHTML = `<div style="flex:1;display:grid;place-items:center;padding:12px 0;">${sampleArt}</div>`;
    }
  }

  /* ============================================================
     20. Notion — 90%+ Authentic Workspace & Embedded Database
     ============================================================ */
  const notionState = {
    dbView: 'table',
    toggleOpen: true,
    mtab: 'page',
    rows: [
      { id: 1, name: '梳理 12 款口碑软件双模式原生色板', status: 'In Progress', cls: 'b-primary', owner: '林知微', done: false },
      { id: 2, name: '统一低饱和护眼状态绿与中性灰阶', status: 'Done', cls: 'b-success', owner: '周明轩', done: true },
      { id: 3, name: '还原 Figma 标尺、Spotify 黑壳与 Discord 四栏', status: 'Review', cls: 'b-warning', owner: '沈书妍', done: false }
    ]
  };

  function renderNotionApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, rerender } = ctx;
    desktopEl.innerHTML = `
      <div class="not-shell">
        <aside class="not-sb">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:2px 6px 10px;">
            ${TL}
            <span style="font-size:11px;color:var(--muted);">«</span>
          </div>
          <div style="padding:5px 8px 8px;font-size:12.5px;font-weight:750;display:flex;align-items:center;justify-content:space-between;">
            <span>🧭 Qingzhou HQ ▾</span><span style="color:var(--muted);">✎</span>
          </div>
          <button class="sb-nav" data-open-cmd="1" type="button"><span>⌕ Search</span></button>
          <button class="sb-nav" type="button"><span>⌂ Home</span></button>
          <button class="sb-nav" type="button"><span>📥 Inbox</span><span class="sb-pill">3</span></button>
          <div class="sb-section">Favorites</div>
          <button class="sb-nav is-active" type="button"><span>▾ 📘 2026 设计规范</span></button>
          <button class="sb-nav" type="button" style="padding-left:22px;"><span>🎨 色彩令牌库</span></button>
          <button class="sb-nav" type="button" style="padding-left:22px;"><span>🗂 迭代数据库</span></button>
          <div class="sb-section">Private</div>
          <button class="sb-nav" type="button"><span>▸ 📝 会议纪要</span></button>
        </aside>
        <section style="display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden;background:var(--bg);">
          <div class="not-topbar">
            <span>Qingzhou HQ / <strong>📘 2026 设计规范</strong></span>
            <div style="display:flex;align-items:center;gap:12px;">
              <span>Share</span><span>💬</span><span>🕒</span><span>★</span><span>•••</span>
            </div>
          </div>
          <div style="flex:1;overflow-y:auto;">
            <div class="notion-cover"></div>
            <div class="notion-page">
              <div style="font-size:40px;line-height:1;">📘</div>
              <h2 style="font-size:26px;font-weight:850;letter-spacing:-0.02em;">2026 跨端设计系统手册</h2>
              <div class="not-props">
                <div class="not-prop-row"><span style="color:var(--muted);">◎ Status</span><span class="badge b-primary" style="justify-self:start;">Active</span></div>
                <div class="not-prop-row"><span style="color:var(--muted);">👤 Owner</span><span>林知微, 周明轩</span></div>
                <div class="not-prop-row"><span style="color:var(--muted);">🕒 Updated</span><span style="color:var(--text-2);">Today, 15:08</span></div>
              </div>
              <div class="notion-callout">
                <span>💡</span>
                <div>Notion 标志性的<strong>无边界文档画布 + 顶部页面属性 + 内嵌多视图数据库</strong>，支持在原生浅色与原生深色间一键切换。</div>
              </div>
              <button class="btn btn-ghost btn-sm" id="notToggleBtn" type="button" style="align-self:flex-start;padding-left:2px;">
                <span>${notionState.toggleOpen ? '▾' : '▸'}</span>
                <strong>Toggle · 色彩与可读性原则</strong>
              </button>
              ${notionState.toggleOpen ? `<div style="padding-left:20px;font-size:12.5px;color:var(--text-2);line-height:1.7;">• 浅色采用暖炭墨色 #37352F 取代刺眼纯黑，深色采用 #191919 柔和暗灰。<br>• 状态标签采用低饱和色底，不喧宾夺主。</div>` : ''}
              <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border);padding-bottom:6px;margin-top:4px;">
                <div style="display:flex;align-items:center;gap:10px;">
                  <strong style="font-size:13.5px;">🗂 迭代任务数据库</strong>
                  <div class="seg">
                    <button class="seg-btn ${notionState.dbView === 'table' ? 'is-active' : ''}" data-ndbv="table" type="button">▦ Table</button>
                    <button class="seg-btn ${notionState.dbView === 'board' ? 'is-active' : ''}" data-ndbv="board" type="button">◫ Board</button>
                  </div>
                </div>
                <button class="btn btn-primary btn-xs" id="notNewRow" type="button">New ▾</button>
              </div>
              ${notionState.dbView === 'table' ? `
                <div class="table-wrap" style="border-radius:5px;">
                  <table>
                    <thead><tr><th style="width:34px;">✓</th><th>Aa Name</th><th>◎ Status</th><th>👤 Owner</th></tr></thead>
                    <tbody>
                      ${notionState.rows.map((r) => `
                        <tr>
                          <td><input type="checkbox" class="task-cb" data-nchk="${r.id}" ${r.done ? 'checked' : ''} /></td>
                          <td style="font-weight:550;${r.done ? 'text-decoration:line-through;opacity:0.5;' : ''}">${esc(r.name)}</td>
                          <td><span class="badge ${r.done ? 'b-success' : r.cls}">${r.done ? 'Done' : r.status}</span></td>
                          <td style="color:var(--muted);">${r.owner}</td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              ` : `
                <div class="grid-2" style="grid-template-columns:repeat(3,1fr);">
                  ${notionState.rows.map((r) => `
                    <div class="card" style="padding:10px;border-radius:6px;display:flex;flex-direction:column;gap:6px;">
                      <span class="badge ${r.done ? 'b-success' : r.cls}" style="align-self:flex-start;">${r.done ? 'Done' : r.status}</span>
                      <div style="font-size:12px;font-weight:600;line-height:1.4;">${esc(r.name)}</div>
                      <div style="font-size:10.5px;color:var(--muted);">${r.owner}</div>
                    </div>
                  `).join('')}
                </div>
              `}
            </div>
          </div>
        </section>
      </div>
    `;

    desktopEl.querySelector('#notToggleBtn')?.addEventListener('click', () => { notionState.toggleOpen = !notionState.toggleOpen; rerender(); });
    desktopEl.querySelectorAll('[data-ndbv]').forEach((b) => b.addEventListener('click', () => { notionState.dbView = b.dataset.ndbv; rerender(); }));
    desktopEl.querySelector('#notNewRow')?.addEventListener('click', () => {
      notionState.rows.unshift({ id: Date.now(), name: '新建数据库条目', status: 'In Progress', cls: 'b-primary', owner: '我', done: false });
      rerender();
    });
    desktopEl.querySelectorAll('[data-nchk]').forEach((cb) => cb.addEventListener('change', () => {
      const r = notionState.rows.find((x) => x.id === Number(cb.dataset.nchk));
      if (r) { r.done = !r.done; rerender(); }
    }));

    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'page', icon: '📘', label: 'Page' },
      { id: 'db', icon: '▦', label: 'Database' },
      { id: 'search', icon: '⌕', label: 'Search' }
    ].map((t) => `<button class="m-tab ${notionState.mtab === t.id ? 'is-active' : ''}" data-notmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-notmt]').forEach((b) => b.addEventListener('click', () => { notionState.mtab = b.dataset.notmt; rerender(); }));
    setFab(false);

    setMobileHeader('📘 跨端设计手册', 'Notion iOS Sync');
    mobileBodyEl.innerHTML = `
      <div class="notion-callout"><span>💡</span><span>无边界文档 + 块级数据库，勾选实时同步桌面端。</span></div>
      <div class="m-group">${notionState.rows.map((r) => `
        <label class="m-cell" style="cursor:pointer;"><span style="display:flex;align-items:center;gap:8px;${r.done ? 'text-decoration:line-through;opacity:0.5;' : ''}"><input type="checkbox" class="task-cb" data-mnchk="${r.id}" ${r.done ? 'checked' : ''} />${esc(r.name)}</span></label>
      `).join('')}</div>
    `;
    mobileBodyEl.querySelectorAll('[data-mnchk]').forEach((cb) => cb.addEventListener('change', () => {
      const r = notionState.rows.find((x) => x.id === Number(cb.dataset.mnchk));
      if (r) { r.done = !r.done; rerender(); }
    }));
  }

  /* ============================================================
     21. Spotify — 90%+ Authentic Pure-Black Gaps + Top Search + 3-Col Player Bar
     ============================================================ */
  const spotifyState = {
    playing: true,
    curIdx: 0,
    progress: 38,
    mtab: 'home',
    mixes: [
      { id: 0, icon: '🌌', title: 'Deep Focus Coding', artist: 'Spotify Editorial', sub: 'Playlist · 42 songs', dur: '03:52' },
      { id: 1, icon: '🎷', title: 'Late Night Jazz Bar', artist: 'Blue Note Trio', sub: 'Playlist · 28 songs', dur: '04:18' },
      { id: 2, icon: '🌧', title: 'Rainy Studio Lo-Fi', artist: 'Koto Beats', sub: 'Playlist · 36 songs', dur: '03:15' },
      { id: 3, icon: '⚡', title: 'Synthwave Night Drive', artist: 'Midnight FM', sub: 'Playlist · 50 songs', dur: '04:04' }
    ]
  };

  function renderSpotifyApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, rerender } = ctx;
    const cur = spotifyState.mixes[spotifyState.curIdx];
    const toggleSp = () => { spotifyState.playing = !spotifyState.playing; rerender(); };

    desktopEl.innerHTML = `
      <div class="sp-header">
        <div style="display:flex;align-items:center;gap:12px;">
          ${TL}
          <span style="color:var(--muted);font-size:14px;">‹ &nbsp; ›</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex:1;justify-content:center;">
          <span style="width:32px;height:32px;border-radius:50%;background:var(--surface-2);display:grid;place-items:center;">⌂</span>
          <div class="sp-search" data-open-cmd="1" style="cursor:pointer;"><span>⌕</span><span>What do you want to play?</span></div>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <span style="color:var(--muted);">🔔</span>
          <span class="chat-avatar" style="width:28px;height:28px;border-radius:50%;font-size:11px;">我</span>
        </div>
      </div>
      <div class="sp-shell">
        <aside class="sp-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;"><strong style="font-size:13px;color:var(--text-2);">📚 Your Library</strong><span style="color:var(--muted);">+</span></div>
          <div class="row" style="gap:5px;"><span class="badge b-neutral">Playlists</span><span class="badge b-neutral">Artists</span><span class="badge b-neutral">Albums</span></div>
          ${spotifyState.mixes.map((m, i) => `
            <button class="sb-nav ${i === spotifyState.curIdx ? 'is-active' : ''}" data-spidx="${i}" type="button" style="padding:7px 8px;">
              <span style="display:flex;align-items:center;gap:8px;min-width:0;">
                <span style="width:32px;height:32px;border-radius:5px;background:var(--surface-2);display:grid;place-items:center;flex-shrink:0;">${m.icon}</span>
                <span style="min-width:0;"><div style="font-size:12px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(m.title)}</div><div style="font-size:10px;color:var(--muted);">${esc(m.sub)}</div></span>
              </span>
            </button>
          `).join('')}
        </aside>
        <section class="sp-panel" style="background:linear-gradient(180deg, var(--primary-soft) 0%, var(--surface) 42%);">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div class="row"><span class="badge b-primary">All</span><span class="badge b-neutral">Music</span><span class="badge b-neutral">Podcasts</span></div>
            <button class="sp-play-fab" id="spPlayBtn" type="button">${spotifyState.playing ? '⏸' : '▶'}</button>
          </div>
          <div class="sp-quick-grid">
            ${spotifyState.mixes.map((m, i) => `
              <button class="sp-quick-tile" data-spidx="${i}" type="button" style="${i === spotifyState.curIdx ? 'outline:1.5px solid var(--primary);' : ''}">
                <span class="sp-quick-cover">${m.icon}</span>
                <strong style="font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(m.title)}</strong>
              </button>
            `).join('')}
          </div>
          <strong style="font-size:15px;margin-top:4px;">Made For You</strong>
          <div style="display:flex;flex-direction:column;gap:4px;">
            ${spotifyState.mixes.map((m, i) => `
              <div class="track-row ${i === spotifyState.curIdx ? 'is-playing' : ''}" data-spidx="${i}" style="border:none;background:${i === spotifyState.curIdx ? 'var(--surface-2)' : 'transparent'};">
                <span class="mono" style="width:18px;color:${i === spotifyState.curIdx ? 'var(--primary)' : 'var(--muted)'};font-weight:700;">${i === spotifyState.curIdx && spotifyState.playing ? 'ılı' : i + 1}</span>
                <div style="flex:1;min-width:0;"><div style="font-size:12.5px;font-weight:700;color:${i === spotifyState.curIdx ? 'var(--primary)' : 'var(--text)'};">${esc(m.title)}</div><div style="font-size:11px;color:var(--muted);">${esc(m.artist)}</div></div>
                <span class="mono" style="font-size:11px;color:var(--muted);">${m.dur}</span>
              </div>
            `).join('')}
          </div>
        </section>
      </div>
      <div class="sp-bottom-player">
        <div style="display:flex;align-items:center;gap:10px;min-width:0;">
          <span style="width:42px;height:42px;border-radius:6px;background:var(--surface-2);display:grid;place-items:center;font-size:20px;flex-shrink:0;">${cur.icon}</span>
          <div style="min-width:0;"><div style="font-size:12.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(cur.title)}</div><div style="font-size:10.5px;color:var(--muted);">${esc(cur.artist)}</div></div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:center;gap:5px;">
          <div style="display:flex;align-items:center;gap:14px;">
            <span style="color:var(--muted);font-size:12px;">🔀</span>
            <button class="btn btn-ghost btn-xs" id="spPrev" type="button">⏮</button>
            <button id="spPlayBtn2" type="button" style="width:30px;height:30px;border-radius:50%;border:none;background:var(--text);color:var(--bg);font-weight:900;cursor:pointer;">${spotifyState.playing ? '⏸' : '▶'}</button>
            <button class="btn btn-ghost btn-xs" id="spNext" type="button">⏭</button>
            <span style="color:var(--muted);font-size:12px;">🔁</span>
          </div>
          <div style="width:100%;display:flex;align-items:center;gap:7px;">
            <span class="mono" style="font-size:10px;color:var(--muted);">1:24</span>
            <input type="range" id="spProg" min="0" max="100" value="${spotifyState.progress}" style="flex:1;height:4px;accent-color:var(--primary);" />
            <span class="mono" style="font-size:10px;color:var(--muted);">${cur.dur}</span>
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:flex-end;gap:8px;color:var(--muted);font-size:12px;">
          <span>🎤</span><span>☰</span><span>🔊</span>
          <div class="prog-track" style="width:68px;height:4px;"><div class="prog-fill" style="width:72%;"></div></div>
        </div>
      </div>
    `;

    desktopEl.querySelectorAll('[data-spidx]').forEach((b) => b.addEventListener('click', () => { spotifyState.curIdx = Number(b.dataset.spidx); spotifyState.playing = true; rerender(); }));
    desktopEl.querySelector('#spPlayBtn')?.addEventListener('click', toggleSp);
    desktopEl.querySelector('#spPlayBtn2')?.addEventListener('click', toggleSp);
    desktopEl.querySelector('#spPrev')?.addEventListener('click', () => { spotifyState.curIdx = (spotifyState.curIdx - 1 + spotifyState.mixes.length) % spotifyState.mixes.length; rerender(); });
    desktopEl.querySelector('#spNext')?.addEventListener('click', () => { spotifyState.curIdx = (spotifyState.curIdx + 1) % spotifyState.mixes.length; rerender(); });
    desktopEl.querySelector('#spProg')?.addEventListener('input', (e) => { spotifyState.progress = Number(e.target.value); });

    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'home', icon: '⌂', label: 'Home' },
      { id: 'search', icon: '⌕', label: 'Search' },
      { id: 'lib', icon: '📚', label: 'Library' }
    ].map((t) => `<button class="m-tab ${spotifyState.mtab === t.id ? 'is-active' : ''}" data-spmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-spmt]').forEach((b) => b.addEventListener('click', () => { spotifyState.mtab = b.dataset.spmt; rerender(); }));
    setFab(false);

    setMobileHeader('Good afternoon', 'Spotify Connect');
    mobileBodyEl.innerHTML = `
      <div class="sp-quick-grid">
        ${spotifyState.mixes.map((m, i) => `
          <button class="sp-quick-tile" data-mspidx="${i}" type="button" style="border-radius:6px;${i === spotifyState.curIdx ? 'outline:1.5px solid var(--primary);' : ''}">
            <span class="sp-quick-cover" style="width:38px;height:38px;font-size:16px;">${m.icon}</span>
            <strong style="font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(m.title)}</strong>
          </button>
        `).join('')}
      </div>
      <div class="m-mini-bar" style="margin:auto 0 0;">
        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
          <span style="font-size:20px;">${cur.icon}</span>
          <div style="min-width:0;"><div style="font-size:12px;font-weight:750;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(cur.title)}</div><div style="font-size:10px;color:var(--primary);">${esc(cur.artist)}</div></div>
        </div>
        <button class="sp-play-fab" id="mSpPlay" type="button" style="width:30px;height:30px;font-size:12px;">${spotifyState.playing ? '⏸' : '▶'}</button>
      </div>
    `;
    mobileBodyEl.querySelector('#mSpPlay')?.addEventListener('click', toggleSp);
    mobileBodyEl.querySelectorAll('[data-mspidx]').forEach((el) => el.addEventListener('click', () => { spotifyState.curIdx = Number(el.dataset.mspidx); spotifyState.playing = true; rerender(); }));
  }

  /* ============================================================
     22. Discord — 90%+ Authentic 4-Column Server Rail + Channels + Chat + Members
     ============================================================ */
  const discordState = {
    server: 0,
    channel: 'design-critique',
    muted: false,
    deafened: false,
    mtab: 'chat',
    servers: ['🎨', '💻', '🎮', '📚'],
    channels: ['design-critique', 'color-tokens', 'announcements'],
    msgs: [
      { id: 1, user: 'Luna', role: 'MOD', roleCls: 'b-primary', color: '#7C85F8', time: 'Today at 14:12', text: 'Discord 经典四栏架构：服务器轨道（带左侧白条指示）+ 频道栏 + 主聊天区 + 右侧在线成员栏。', reacts: 5, liked: true },
      { id: 2, user: 'DesignBot', role: 'APP', roleCls: 'b-info', color: '#4DA3FF', time: 'Today at 14:15', text: '左下角麦克风与耳机开关支持与手机端实时同步切换。', reacts: 3, liked: false }
    ]
  };

  function renderDiscordApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, toast, rerender } = ctx;
    const sendDc = (txt) => {
      const clean = txt.trim();
      if (!clean) return;
      discordState.msgs.push({ id: Date.now(), user: 'Designer', role: 'PRO', roleCls: 'b-success', color: 'var(--success)', time: 'Just now', text: clean, reacts: 1, liked: true });
      toast('Message sent');
      rerender();
    };

    desktopEl.innerHTML = `
      <div class="dc-shell">
        <div class="dc-servers">
          <div style="padding-bottom:4px;">${TL}</div>
          ${discordState.servers.map((ic, i) => `
            <div class="dc-srv-wrap">
              ${i === discordState.server ? '<span class="dc-srv-pill"></span>' : ''}
              <button class="dc-srv ${i === discordState.server ? 'is-active' : ''}" data-dsrv="${i}" type="button">${ic}</button>
            </div>
          `).join('')}
        </div>
        <aside class="dc-channels">
          <div style="height:44px;padding:0 14px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;font-weight:800;font-size:13px;">
            <span>Design Guild</span><span style="color:var(--muted);">▾</span>
          </div>
          <div style="padding:8px;display:flex;flex-direction:column;gap:2px;flex:1;overflow-y:auto;">
            <div class="sb-section" style="padding-top:2px;">▾ TEXT CHANNELS</div>
            ${discordState.channels.map((ch) => `<button class="sb-nav ${ch === discordState.channel ? 'is-active' : ''}" data-dch="${ch}" type="button"><span># ${ch}</span></button>`).join('')}
            <div class="sb-section" style="margin-top:8px;">▾ VOICE CHANNELS</div>
            <div style="padding:6px 9px;font-size:12px;color:var(--text-2);font-weight:600;">🔊 Design Critique</div>
            <div style="padding:3px 9px 3px 26px;font-size:11px;color:var(--muted);display:flex;align-items:center;gap:6px;"><span style="width:16px;height:16px;border-radius:50%;background:var(--primary);color:#fff;display:grid;place-items:center;font-size:9px;">L</span><span>Luna</span></div>
          </div>
          <div class="dc-userbar">
            <div style="display:flex;align-items:center;gap:7px;min-width:0;">
              <span style="position:relative;width:28px;height:28px;border-radius:50%;background:var(--primary);color:#fff;display:grid;place-items:center;font-size:11px;font-weight:800;flex-shrink:0;">D<span style="position:absolute;right:-1px;bottom:-1px;width:9px;height:9px;border-radius:50%;background:var(--success);border:2px solid var(--surface-2);"></span></span>
              <div style="min-width:0;"><div style="font-weight:750;font-size:11.5px;">Designer</div><div style="font-size:10px;color:var(--muted);">${discordState.muted ? 'Muted' : 'Online'}</div></div>
            </div>
            <div style="display:flex;gap:2px;">
              <button class="btn ${discordState.muted ? 'btn-danger' : 'btn-ghost'} btn-xs" id="dcMuteBtn" type="button" style="padding:0 5px;">${discordState.muted ? '🔇' : '🎙'}</button>
              <button class="btn ${discordState.deafened ? 'btn-danger' : 'btn-ghost'} btn-xs" id="dcDeafBtn" type="button" style="padding:0 5px;">🎧</button>
            </div>
          </div>
        </aside>
        <section class="dc-chat">
          <div style="height:44px;padding:0 16px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
            <span style="font-weight:750;font-size:13.5px;"><span style="color:var(--muted);">#</span> ${discordState.channel}</span>
            <div style="display:flex;gap:12px;color:var(--muted);font-size:13px;"><span>🔔</span><span>📌</span><span>👥</span><span data-open-cmd="1" style="cursor:pointer;">⌕</span></div>
          </div>
          <div style="flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:16px;">
            ${discordState.msgs.map((m) => `
              <div style="display:flex;gap:12px;align-items:flex-start;">
                <span class="chat-avatar" style="width:38px;height:38px;border-radius:50%;font-size:14px;">${m.user.slice(0, 1)}</span>
                <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:4px;">
                  <div style="display:flex;align-items:center;gap:6px;"><strong style="font-size:13.5px;color:${m.color};">${esc(m.user)}</strong><span class="badge ${m.roleCls}" style="font-size:9.5px;padding:1px 5px;border-radius:4px;">${m.role}</span><span style="font-size:10.5px;color:var(--muted);">${m.time}</span></div>
                  <div style="font-size:13px;color:var(--text);line-height:1.55;">${esc(m.text)}</div>
                  <button class="react-btn ${m.liked ? 'is-liked' : ''}" data-dreact="${m.id}" type="button" style="align-self:flex-start;border-radius:7px;">🔥 ${m.reacts}</button>
                </div>
              </div>
            `).join('')}
          </div>
          <div style="padding:0 16px 14px;">
            <div class="input-box" style="height:40px;background:var(--surface-3);border-color:transparent;border-radius:8px;padding:0 12px;">
              <span style="color:var(--muted);font-size:16px;font-weight:800;">⊕</span>
              <input id="dcMsgInp" placeholder="Message #${discordState.channel}" />
              <button class="btn btn-primary btn-xs" id="dcSendBtn" type="button">Send</button>
            </div>
          </div>
        </section>
        <aside class="dc-members">
          <div style="font-size:10.5px;font-weight:800;color:var(--muted);letter-spacing:0.04em;">ONLINE — 3</div>
          ${[
            { n: 'Luna', r: 'Designing UI', c: '#7C85F8' },
            { n: 'DesignBot', r: 'Watching Figma', c: '#4DA3FF' },
            { n: 'Designer', r: 'Online', c: 'var(--success)' }
          ].map((u) => `
            <div style="display:flex;align-items:center;gap:8px;font-size:12px;">
              <span class="chat-avatar" style="width:26px;height:26px;border-radius:50%;font-size:10.5px;">${u.n[0]}</span>
              <div style="min-width:0;"><div style="font-weight:650;color:${u.c};">${u.n}</div><div style="font-size:10px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${u.r}</div></div>
            </div>
          `).join('')}
        </aside>
      </div>
    `;

    desktopEl.querySelectorAll('[data-dsrv]').forEach((b) => b.addEventListener('click', () => { discordState.server = Number(b.dataset.dsrv); rerender(); }));
    desktopEl.querySelectorAll('[data-dch]').forEach((b) => b.addEventListener('click', () => { discordState.channel = b.dataset.dch; rerender(); }));
    desktopEl.querySelector('#dcMuteBtn')?.addEventListener('click', () => { discordState.muted = !discordState.muted; rerender(); });
    desktopEl.querySelector('#dcDeafBtn')?.addEventListener('click', () => { discordState.deafened = !discordState.deafened; rerender(); });
    desktopEl.querySelectorAll('[data-dreact]').forEach((b) => b.addEventListener('click', () => { const m = discordState.msgs.find((x) => x.id === Number(b.dataset.dreact)); if (m) { m.liked = !m.liked; m.reacts += m.liked ? 1 : -1; rerender(); } }));
    const dInp = desktopEl.querySelector('#dcMsgInp');
    desktopEl.querySelector('#dcSendBtn')?.addEventListener('click', () => sendDc(dInp.value));
    dInp?.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendDc(dInp.value); });

    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'chat', icon: '#', label: 'Channels' },
      { id: 'voice', icon: '🎙', label: 'Voice' },
      { id: 'members', icon: '👥', label: 'Members' }
    ].map((t) => `<button class="m-tab ${discordState.mtab === t.id ? 'is-active' : ''}" data-dcmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-dcmt]').forEach((b) => b.addEventListener('click', () => { discordState.mtab = b.dataset.dcmt; rerender(); }));
    setFab(false);

    setMobileHeader(`# ${discordState.channel}`, discordState.muted ? 'Mic Muted' : 'Voice Connected');
    mobileBodyEl.innerHTML = `
      <div class="card" style="display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:12px;font-weight:700;">🔊 Design Critique</span>
        <button class="btn ${discordState.muted ? 'btn-danger' : 'btn-primary'} btn-xs" id="mDcMute" type="button">${discordState.muted ? 'Muted' : 'Mic On'}</button>
      </div>
      ${discordState.msgs.map((m) => `<div class="card" style="padding:10px;"><div style="font-size:12px;font-weight:750;color:${m.color};">${esc(m.user)} <span style="font-weight:500;color:var(--muted);">${m.time}</span></div><div style="font-size:12px;color:var(--text-2);margin-top:4px;">${esc(m.text)}</div></div>`).join('')}
    `;
    mobileBodyEl.querySelector('#mDcMute')?.addEventListener('click', () => { discordState.muted = !discordState.muted; rerender(); });
  }

  /* ============================================================
     23. Apple Music macOS — 90%+ Authentic Full-Height Sidebar + Top LCD Bar
     ============================================================ */
  const appleState = {
    curIdx: 0,
    playing: true,
    mtab: 'listen',
    albums: [
      { title: '清晨极简钢琴集', artist: 'Aoi Takahashi', sub: 'Spatial Audio · Lossless', icon: '🎹', grad: 'linear-gradient(135deg, #FA233B 0%, #FB7185 100%)' },
      { title: '柏林爱乐空间现场', artist: 'Berliner Phil', sub: 'Classical · 2026', icon: '🎻', grad: 'linear-gradient(135deg, #2563EB 0%, #60A5FA 100%)' },
      { title: '午后冷调电子爵士', artist: 'Sora & Friends', sub: 'Apple Music 精选', icon: '🎸', grad: 'linear-gradient(135deg, #6D5BD0 0%, #9F8DF0 100%)' }
    ]
  };

  function renderAppleApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, rerender } = ctx;
    const cur = appleState.albums[appleState.curIdx];
    const toggleAm = () => { appleState.playing = !appleState.playing; rerender(); };

    desktopEl.innerHTML = `
      <div class="am-shell">
        <aside class="am-sb">
          <div style="padding:2px 4px 12px;">${TL}</div>
          <div class="input-box" style="height:28px;margin-bottom:8px;background:var(--surface);border-radius:7px;" data-open-cmd="1">
            <span style="color:var(--muted);font-size:11px;">⌕</span>
            <input placeholder="Search" readonly style="font-size:11.5px;cursor:pointer;" />
          </div>
          <div class="sb-section" style="padding-top:4px;">Apple Music</div>
          <button class="sb-nav is-active" type="button"><span>▶ Home</span></button>
          <button class="sb-nav" type="button"><span>⊞ New</span></button>
          <button class="sb-nav" type="button"><span>📻 Radio</span></button>
          <div class="sb-section">Library</div>
          <button class="sb-nav" type="button"><span>🕒 Recently Added</span></button>
          <button class="sb-nav" type="button"><span>🎤 Artists</span></button>
          <button class="sb-nav" type="button"><span>💿 Albums</span></button>
          <button class="sb-nav" type="button"><span>🎵 Songs</span></button>
        </aside>
        <section style="display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden;">
          <div class="am-topbar">
            <div style="display:flex;align-items:center;gap:8px;font-size:14px;">
              <button class="btn btn-ghost btn-xs" id="amPrev" type="button">⏮</button>
              <button class="btn btn-ghost btn-sm" id="amPlayBtn" type="button" style="font-size:16px;color:var(--text);">${appleState.playing ? '⏸' : '▶'}</button>
              <button class="btn btn-ghost btn-xs" id="amNext" type="button">⏭</button>
            </div>
            <div class="am-lcd">
              <span style="width:28px;height:28px;border-radius:4px;background:${cur.grad};display:grid;place-items:center;font-size:15px;flex-shrink:0;">${cur.icon}</span>
              <div style="flex:1;min-width:0;text-align:center;">
                <div style="font-size:11.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(cur.title)}</div>
                <div style="font-size:10px;color:var(--muted);">${esc(cur.artist)} — ${esc(cur.sub)}</div>
              </div>
              <div class="am-lcd-prog" style="width:${appleState.playing ? '46%' : '20%'};"></div>
            </div>
            <div style="display:flex;align-items:center;gap:10px;color:var(--muted);font-size:13px;">
              <span>🔊</span><span>💬</span><span>☰</span>
            </div>
          </div>
          <div class="win-main" style="background:var(--surface);padding:22px 26px;">
            <div style="display:flex;justify-content:space-between;align-items:flex-end;border-bottom:1px solid var(--border);padding-bottom:10px;">
              <h2 style="font-size:28px;font-weight:850;letter-spacing:-0.025em;">Home</h2>
              <span class="badge b-primary">Lossless · Dolby Atmos</span>
            </div>
            <div style="font-size:14px;font-weight:750;">Top Picks for You</div>
            <div class="am-grid">
              ${appleState.albums.map((al, i) => `
                <button class="am-album" data-amidx="${i}" type="button">
                  <div class="am-cover" style="background:${al.grad};${i === appleState.curIdx ? 'outline:3px solid var(--primary);outline-offset:2px;' : ''}">${al.icon}</div>
                  <div style="font-size:13px;font-weight:700;">${esc(al.title)}</div>
                  <div style="font-size:11.5px;color:var(--muted);">${esc(al.artist)}</div>
                </button>
              `).join('')}
            </div>
          </div>
        </section>
      </div>
    `;

    desktopEl.querySelector('#amPlayBtn')?.addEventListener('click', toggleAm);
    desktopEl.querySelector('#amPrev')?.addEventListener('click', () => { appleState.curIdx = (appleState.curIdx - 1 + appleState.albums.length) % appleState.albums.length; rerender(); });
    desktopEl.querySelector('#amNext')?.addEventListener('click', () => { appleState.curIdx = (appleState.curIdx + 1) % appleState.albums.length; rerender(); });
    desktopEl.querySelectorAll('[data-amidx]').forEach((b) => b.addEventListener('click', () => { appleState.curIdx = Number(b.dataset.amidx); appleState.playing = true; rerender(); }));

    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'listen', icon: '▶', label: 'Home' },
      { id: 'browse', icon: '⊞', label: 'New' },
      { id: 'lib', icon: '🎵', label: 'Library' }
    ].map((t) => `<button class="m-tab ${appleState.mtab === t.id ? 'is-active' : ''}" data-ammt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-ammt]').forEach((b) => b.addEventListener('click', () => { appleState.mtab = b.dataset.ammt; rerender(); }));
    setFab(false);

    setMobileHeader('Home', 'Apple Music');
    mobileBodyEl.innerHTML = `
      <div class="card" style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px;padding:16px;">
        <div style="width:120px;height:120px;border-radius:14px;background:${cur.grad};display:grid;place-items:center;font-size:48px;box-shadow:0 12px 26px rgba(0,0,0,0.16);">${cur.icon}</div>
        <div><strong style="font-size:14.5px;">${esc(cur.title)}</strong><div style="font-size:11.5px;color:var(--primary);font-weight:650;">${esc(cur.artist)}</div></div>
      </div>
      <div class="m-mini-bar" style="margin:auto 0 0;">
        <div style="display:flex;align-items:center;gap:8px;min-width:0;"><span style="width:26px;height:26px;border-radius:5px;background:${cur.grad};display:grid;place-items:center;font-size:13px;">${cur.icon}</span><strong style="font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(cur.title)}</strong></div>
        <button class="btn btn-ghost btn-xs" id="mAmPlay" type="button" style="color:var(--primary);font-size:14px;">${appleState.playing ? '⏸' : '▶'}</button>
      </div>
    `;
    mobileBodyEl.querySelector('#mAmPlay')?.addEventListener('click', toggleAm);
  }

  /* ============================================================
     24. Craft Docs — 90%+ Authentic Tactile Nested Cards + Right Styling Panel
     ============================================================ */
  const craftState = {
    activeCard: 'c1',
    font: 'sans', // sans | serif | mono
    cardStyle: 'clean', // clean | tinted
    mtab: 'doc',
    cards: [
      { id: 'c1', icon: '✨', title: '视觉质感与微阴影层级', meta: '3 blocks · 2 min read', body: 'Craft 荣获 Apple 设计奖的核心，是将嵌套子文档做成可点击的精致实体白卡，兼具纸感与秩序。' },
      { id: 'c2', icon: '📐', title: '卡片圆角与排版呼吸感', meta: '5 blocks · 4 min read', body: '统一 14px 柔和圆角与右侧实时排版样式面板（字体族/卡片底色），让写文档像设计一本杂志。' },
      { id: 'c3', icon: '🎯', title: '桌移双端卡片流同步', meta: '2 blocks · Synced', body: '切换右侧字体与卡片风格后，手机端文档卡片也会即时呈现同样气质。' }
    ]
  };

  function renderCraftApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, rerender } = ctx;
    const cur = craftState.cards.find((c) => c.id === craftState.activeCard) || craftState.cards[0];
    const fontCss = craftState.font === 'serif' ? 'Georgia, "Songti SC", serif' : craftState.font === 'mono' ? 'ui-monospace, Consolas, monospace' : 'inherit';

    desktopEl.innerHTML = `
      <div class="craft-topbar">
        <div style="display:flex;align-items:center;gap:12px;">
          ${TL}
          <span style="color:var(--muted);">‹ &nbsp; ›</span>
          <strong style="font-size:12.5px;">✦ 视觉工艺指南</strong>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <button class="btn btn-outline btn-xs" data-open-cmd="1" type="button">⌕ Search</button>
          <button class="btn btn-primary btn-xs" type="button">Share</button>
        </div>
      </div>
      <div class="craft-shell">
        <aside class="win-sidebar" style="background:var(--surface-2);">
          <div class="sb-section" style="padding-top:2px;">Spaces</div>
          <button class="sb-nav is-active" type="button"><span>✦ 视觉工艺指南</span></button>
          <button class="sb-nav" type="button"><span>📅 Daily Notes</span></button>
          <button class="sb-nav" type="button"><span>⭐ Starred</span></button>
          <button class="sb-nav" type="button"><span>📁 Design Specs</span></button>
        </aside>
        <section class="craft-canvas" style="font-family:${fontCss};">
          <div>
            <h2 style="font-size:24px;font-weight:850;letter-spacing:-0.02em;">触感文档与嵌套白卡</h2>
            <p style="font-size:13px;color:var(--text-2);margin-top:6px;line-height:1.65;">点击任意嵌套子页卡片，或在右侧 Style 面板切换字体与卡片底色。</p>
          </div>
          ${craftState.cards.map((c) => `
            <div class="craft-subcard ${c.id === cur.id ? 'is-active' : ''}" data-crid="${c.id}" style="${craftState.cardStyle === 'tinted' ? 'background:var(--primary-soft);' : ''}">
              <div style="height:6px;background:linear-gradient(90deg, var(--primary) 0%, var(--primary-soft) 100%);opacity:${c.id === cur.id ? 0.9 : 0.35};"></div>
              <div style="padding:14px 16px;display:flex;align-items:flex-start;gap:12px;">
                <span style="width:38px;height:38px;border-radius:10px;background:var(--surface-2);border:1px solid var(--border);display:grid;place-items:center;font-size:19px;flex-shrink:0;">${c.icon}</span>
                <div style="flex:1;min-width:0;">
                  <div style="font-size:14px;font-weight:750;">${esc(c.title)}</div>
                  <div style="font-size:12px;color:var(--text-2);margin-top:4px;line-height:1.55;">${esc(c.body)}</div>
                  <div style="font-size:10.5px;color:var(--muted);margin-top:6px;">${esc(c.meta)}</div>
                </div>
              </div>
            </div>
          `).join('')}
        </section>
        <aside class="win-inspector" style="padding:14px;">
          <div style="font-size:11.5px;font-weight:750;color:var(--muted);">Page Style</div>
          <div>
            <div style="font-size:11.5px;font-weight:650;margin-bottom:6px;">Typography 字体</div>
            <div class="seg" style="width:100%;display:grid;grid-template-columns:repeat(3,1fr);">
              <button class="seg-btn ${craftState.font === 'sans' ? 'is-active' : ''}" data-cfont="sans" type="button">Sans</button>
              <button class="seg-btn ${craftState.font === 'serif' ? 'is-active' : ''}" data-cfont="serif" type="button">Serif</button>
              <button class="seg-btn ${craftState.font === 'mono' ? 'is-active' : ''}" data-cfont="mono" type="button">Mono</button>
            </div>
          </div>
          <div>
            <div style="font-size:11.5px;font-weight:650;margin-bottom:6px;">Card Backdrop 卡片风格</div>
            <div class="seg" style="width:100%;display:grid;grid-template-columns:1fr 1fr;">
              <button class="seg-btn ${craftState.cardStyle === 'clean' ? 'is-active' : ''}" data-cstyle="clean" type="button">Paper 白卡</button>
              <button class="seg-btn ${craftState.cardStyle === 'tinted' ? 'is-active' : ''}" data-cstyle="tinted" type="button">Tinted 浅染</button>
            </div>
          </div>
          <div class="card" style="margin-top:auto;display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11px;color:var(--muted);">Focused Subpage</span>
            <strong style="font-size:13px;">${cur.icon} ${esc(cur.title)}</strong>
          </div>
        </aside>
      </div>
    `;

    desktopEl.querySelectorAll('[data-crid]').forEach((el) => el.addEventListener('click', () => { craftState.activeCard = el.dataset.crid; rerender(); }));
    desktopEl.querySelectorAll('[data-cfont]').forEach((b) => b.addEventListener('click', () => { craftState.font = b.dataset.cfont; rerender(); }));
    desktopEl.querySelectorAll('[data-cstyle]').forEach((b) => b.addEventListener('click', () => { craftState.cardStyle = b.dataset.cstyle; rerender(); }));

    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'doc', icon: '✦', label: 'Cards' },
      { id: 'focus', icon: '📖', label: 'Focus' },
      { id: 'daily', icon: '📅', label: 'Daily' }
    ].map((t) => `<button class="m-tab ${craftState.mtab === t.id ? 'is-active' : ''}" data-crmt2="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-crmt2]').forEach((b) => b.addEventListener('click', () => { craftState.mtab = b.dataset.crmt2; rerender(); }));
    setFab(false);

    setMobileHeader('✦ 视觉工艺指南', `Craft · ${craftState.font.toUpperCase()}`);
    mobileBodyEl.innerHTML = craftState.cards.map((c) => `
      <div class="craft-subcard ${c.id === cur.id ? 'is-active' : ''}" data-mcrid="${c.id}" style="font-family:${fontCss};${craftState.cardStyle === 'tinted' ? 'background:var(--primary-soft);' : ''}">
        <div style="height:4px;background:var(--primary);opacity:${c.id === cur.id ? 0.85 : 0.25};"></div>
        <div style="padding:11px 12px;display:flex;align-items:center;gap:10px;">
          <span style="font-size:18px;">${c.icon}</span>
          <div style="flex:1;min-width:0;"><div style="font-size:12.5px;font-weight:750;">${esc(c.title)}</div><div style="font-size:10.5px;color:var(--muted);">${esc(c.meta)}</div></div>
        </div>
      </div>
    `).join('');
    mobileBodyEl.querySelectorAll('[data-mcrid]').forEach((el) => el.addEventListener('click', () => { craftState.activeCard = el.dataset.mcrid; rerender(); }));
  }

  /* Insert the 6 additional benchmarks right after the first 6 benchmarks */
  const EXTRA_BENCHMARKS = [
    {
      id: 'bench-figma',
      group: 'showcase',
      styleId: 'figma',
      styleName: 'Figma 风格',
      defaultNative: 'dark',
      nativeThemes: {
        light: { id: 'native-figma-light', group: 'light', name: 'Figma 浅色', fullName: 'Figma 原生浅色 · 浅灰斐格蓝', swatch: '#0D99FF', preview: ['#E5E5E5', '#FFFFFF', '#0D99FF', '#9747FF', '#1E1E1E'] },
        dark: { id: 'native-figma-dark', group: 'dark', name: 'Figma 深色', fullName: 'Figma 原生深色 · 深灰斐格蓝', swatch: '#0D99FF', preview: ['#1E1E1E', '#2C2C2C', '#0D99FF', '#A259FF', '#FFFFFF'] }
      },
      name: '斐格画布',
      engName: 'Figma Editor',
      category: '口碑样板',
      icon: '❖',
      accent: '#0D99FF',
      desc: '高度还原 Figma：40px 顶部工具栏、双轴像素标尺、#0D99FF 蓝框四向句柄、X/Y/W/H 属性格与 Auto Layout。',
      tags: ['原生双模式', '像素标尺', '选中句柄'],
      render: renderFigmaApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-bar"><span class="mini-dot"></span><span class="mini-dot"></span><span class="mini-dot"></span></div>
          <div class="mini-win-content">
            <div class="mini-sb"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div></div>
            <div class="mini-main" style="align-items:center;justify-content:center;"><div style="width:66%;height:62%;border:1.5px solid var(--card-accent);background:var(--surface);padding:5px;display:flex;flex-direction:column;gap:4px;"><div class="mini-bar" style="background:var(--card-accent);width:55%;"></div><div class="mini-bar short"></div></div></div>
            <div class="mini-sb" style="border-right:none;border-left:1px solid var(--border);"><div class="mini-sb-line"></div><div class="mini-sb-line is-accent"></div></div>
          </div>
        </div>
        <div class="mini-phone"><div class="mini-phone-notch"></div><div class="mini-phone-card" style="border-color:var(--card-accent);"><div class="mini-bar"></div><div class="mini-bar short"></div></div></div>`
    },
    {
      id: 'bench-notion',
      group: 'showcase',
      styleId: 'notion',
      styleName: 'Notion 风格',
      defaultNative: 'light',
      nativeThemes: {
        light: { id: 'native-notion-light', group: 'light', name: 'Notion 浅色', fullName: 'Notion 原生浅色 · 暖白墨灰', swatch: '#2383E2', preview: ['#FFFFFF', '#F7F7F5', '#2383E2', '#6940A5', '#37352F'] },
        dark: { id: 'native-notion-dark', group: 'dark', name: 'Notion 深色', fullName: 'Notion 原生深色 · 炭黑柔蓝', swatch: '#4B96E8', preview: ['#191919', '#202020', '#4B96E8', '#9D7CD8', '#E6E6E4'] }
      },
      name: '诺讯空间',
      engName: 'Notion Workspace',
      category: '口碑样板',
      icon: '📘',
      accent: '#2383E2',
      desc: '高度还原 Notion：侧栏页面树、封面条+大图标、页面属性行、折叠说明块与内嵌 Table/Board 双视图数据库。',
      tags: ['原生双模式', '页面属性', '内嵌数据库'],
      render: renderNotionApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-content">
            <div class="mini-sb"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div></div>
            <div class="mini-main" style="padding:0;background:var(--surface);"><div style="height:22px;background:var(--card-accent);opacity:0.22;"></div><div style="padding:7px;display:flex;flex-direction:column;gap:4px;"><div class="mini-doc-hero"></div><div class="mini-row"><span class="mini-bar"></span></div><div class="mini-row"><span class="mini-bar short"></span></div></div></div>
          </div>
        </div>
        <div class="mini-phone"><div class="mini-phone-notch"></div><div class="mini-doc-hero" style="width:76%;"></div><div class="mini-phone-card"><div class="mini-bar"></div></div></div>`
    },
    {
      id: 'bench-spotify',
      group: 'showcase',
      styleId: 'spotify',
      styleName: 'Spotify 风格',
      defaultNative: 'dark',
      nativeThemes: {
        light: { id: 'native-spotify-light', group: 'light', name: 'Spotify 浅色', fullName: 'Spotify 原生浅色 · 雾白松绿', swatch: '#3B8260', preview: ['#F1F3F2', '#FFFFFF', '#3B8260', '#3D74B8', '#161B18'] },
        dark: { id: 'native-spotify-dark', group: 'dark', name: 'Spotify 深色', fullName: 'Spotify 原生深色 · 纯黑哑松绿', swatch: '#45936C', preview: ['#000000', '#121212', '#45936C', '#4687D6', '#FFFFFF'] }
      },
      name: '声破天播',
      engName: 'Spotify Desktop',
      category: '口碑样板',
      icon: '🎵',
      accent: '#45936C',
      desc: '高度还原 Spotify：纯黑顶搜索栏、8px 黑缝分隔圆角资料库与主页卡片、2×2 快捷瓷砖与三栏底栏播放器。',
      tags: ['原生双模式', '纯黑圆角壳', '三栏播放条'],
      render: renderSpotifyApp,
      previewHtml: `
        <div class="mini-desktop" style="background:#000;padding:4px;gap:4px;">
          <div style="flex:1;display:flex;gap:4px;">
            <div style="width:36px;background:var(--surface);border-radius:5px;padding:4px;display:flex;flex-direction:column;gap:3px;"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div></div>
            <div style="flex:1;background:var(--surface);border-radius:5px;padding:5px;display:flex;flex-direction:column;gap:4px;"><div class="mini-grid-2"><div class="mini-tile is-on"></div><div class="mini-tile"></div></div><div class="mini-bar"></div></div>
          </div>
        </div>
        <div class="mini-phone"><div class="mini-phone-notch"></div><div class="mini-phone-accent" style="height:36px;"></div><div class="mini-bar"></div></div>`
    },
    {
      id: 'bench-discord',
      group: 'showcase',
      styleId: 'discord',
      styleName: 'Discord 风格',
      defaultNative: 'dark',
      nativeThemes: {
        light: { id: 'native-discord-light', group: 'light', name: 'Discord 浅色', fullName: 'Discord 原生浅色 · 三阶雾灰紫蓝', swatch: '#5865F2', preview: ['#E3E5E8', '#F2F3F5', '#FFFFFF', '#5865F2', '#1E1F22'] },
        dark: { id: 'native-discord-dark', group: 'dark', name: 'Discord 深色', fullName: 'Discord 原生深色 · 三阶暗灰紫蓝', swatch: '#5865F2', preview: ['#1E1F22', '#2B2D31', '#313338', '#5865F2', '#F2F3F5'] }
      },
      name: '迪斯科社区',
      engName: 'Discord 4-Column',
      category: '口碑样板',
      icon: '🎙',
      accent: '#5865F2',
      desc: '高度还原 Discord 四栏社区：带左白条的服务器轨、文字/语音频道栏与底部语音状态条、主聊天区及右侧成员列表。',
      tags: ['原生双模式', '经典四栏', '语音状态条'],
      render: renderDiscordApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-content">
            <div style="width:16px;background:var(--surface-3);padding:4px 3px;display:flex;flex-direction:column;gap:3px;"><span class="mini-pill" style="border-radius:50%;"></span><span class="mini-pill" style="border-radius:50%;opacity:0.4;"></span></div>
            <div class="mini-sb" style="width:32px;"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div></div>
            <div class="mini-main"><div class="mini-row"><span class="mini-bar"></span></div><div class="mini-row"><span class="mini-bar short"></span></div></div>
          </div>
        </div>
        <div class="mini-phone"><div class="mini-phone-notch"></div><div class="mini-phone-card"><div class="mini-bar"></div></div><div class="mini-phone-card"><div class="mini-bar short"></div></div></div>`
    },
    {
      id: 'bench-apple',
      group: 'showcase',
      styleId: 'apple',
      styleName: 'Apple Music 风格',
      defaultNative: 'light',
      nativeThemes: {
        light: { id: 'native-apple-light', group: 'light', name: 'Apple 浅色', fullName: 'Apple Music 原生浅色 · 极净苹果红', swatch: '#FA233B', preview: ['#FFFFFF', '#F5F5F7', '#FA233B', '#007AFF', '#1D1D1F'] },
        dark: { id: 'native-apple-dark', group: 'dark', name: 'Apple 深色', fullName: 'Apple Music 原生深色 · 深炭苹果红', swatch: '#FA2D48', preview: ['#1C1C1E', '#242426', '#FA2D48', '#0A84FF', '#F5F5F7'] }
      },
      name: '果韵音乐',
      engName: 'Apple Music macOS',
      category: '口碑样板',
      icon: '',
      accent: '#FA233B',
      desc: '高度还原 macOS Apple Music：通高浅灰侧栏、顶栏中央 LCD 播放胶囊（内置进度细线）、大画幅圆角封面墙。',
      tags: ['原生双模式', '顶栏 LCD', '大画幅封面'],
      render: renderAppleApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-content">
            <div class="mini-sb"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div></div>
            <div class="mini-main" style="background:var(--surface);display:grid;grid-template-columns:repeat(3,1fr);gap:4px;align-content:center;"><div style="aspect-ratio:1;border-radius:5px;background:var(--card-accent);opacity:0.85;"></div><div style="aspect-ratio:1;border-radius:5px;background:var(--surface-3);"></div><div style="aspect-ratio:1;border-radius:5px;background:var(--surface-3);"></div></div>
          </div>
        </div>
        <div class="mini-phone"><div class="mini-phone-notch"></div><div class="mini-phone-accent" style="height:44px;"></div><div class="mini-bar short"></div></div>`
    },
    {
      id: 'bench-craft',
      group: 'showcase',
      styleId: 'craft',
      styleName: 'Craft 风格',
      defaultNative: 'light',
      nativeThemes: {
        light: { id: 'native-craft-light', group: 'light', name: 'Craft 浅色', fullName: 'Craft 原生浅色 · 纸白钴蓝', swatch: '#4F6BED', preview: ['#FBFBF9', '#FFFFFF', '#4F6BED', '#3E8062', '#1A1A19'] },
        dark: { id: 'native-craft-dark', group: 'dark', name: 'Craft 深色', fullName: 'Craft 原生深色 · 深墨钴蓝', swatch: '#6E85F7', preview: ['#141519', '#1D1F26', '#6E85F7', '#559478', '#F2F3F7'] }
      },
      name: '工坊文稿',
      engName: 'Craft Docs',
      category: '口碑样板',
      icon: '✦',
      accent: '#4F6BED',
      desc: '高度还原 Craft：顶栏极简导航、带色条的嵌套视觉子页白卡，以及右侧实时切换 Sans/Serif/Mono 字体与卡片底色面板。',
      tags: ['原生双模式', '嵌套白卡', '样式面板'],
      render: renderCraftApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-content">
            <div class="mini-sb"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div></div>
            <div class="mini-main"><div class="mini-row" style="height:22px;border-radius:6px;"><span class="mini-pill"></span><span class="mini-bar"></span></div><div class="mini-row" style="height:22px;border-radius:6px;"><span class="mini-pill" style="opacity:0.45;"></span><span class="mini-bar short"></span></div></div>
          </div>
        </div>
        <div class="mini-phone"><div class="mini-phone-notch"></div><div class="mini-phone-card" style="height:26px;"><div class="mini-bar"></div></div><div class="mini-phone-card" style="height:26px;"><div class="mini-bar short"></div></div></div>`
    }
  ];

  window.SOFTWARE_APPS.splice(6, 0, ...EXTRA_BENCHMARKS);
})();
