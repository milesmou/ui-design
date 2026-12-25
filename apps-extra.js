(function () {
  const { esc, winChrome, themeCardHtml } = window.__APP_HELPERS__;

  /* ============================================================
     7. 码境 IDE — 代码编辑器与开发工具
     控件覆盖：折叠文件树、多标签页、代码高亮行号、终端/问题面板、下拉分支、加载态按钮
     ============================================================ */
  const ideState = {
    activeFile: 'theme.ts',
    bottomTab: 'terminal',
    branch: 'feat/multi-theme',
    building: false,
    buildStatus: 'success', // success | running
    folderOpen: true,
    mtab: 'builds',
    files: {
      'theme.ts': [
        { ln: 1, html: '<span class="tok-kw">export interface</span> ThemeToken {' },
        { ln: 2, html: '  surface: <span class="tok-kw">string</span>;' },
        { ln: 3, html: '  primary: <span class="tok-kw">string</span>;' },
        { ln: 4, html: '  contrastRatio: <span class="tok-kw">number</span>;' },
        { ln: 5, html: '}' },
        { ln: 6, html: '<span class="tok-cmt">// 热切换语义令牌，零闪烁更新桌移双端</span>', hl: true },
        { ln: 7, html: '<span class="tok-kw">export const</span> applyTheme = (id: <span class="tok-kw">string</span>) =&gt; {' },
        { ln: 8, html: '  document.documentElement.dataset.theme = id;' },
        { ln: 9, html: '  <span class="tok-kw">return</span> { status: <span class="tok-str">\'applied\'</span>, ms: <span class="tok-num">1.4</span> };' },
        { ln: 10, html: '};' }
      ],
      'tokens.css': [
        { ln: 1, html: '<span class="tok-cmt">/* 语义化色彩变量定义 */</span>' },
        { ln: 2, html: ':root {' },
        { ln: 3, html: '  --radius-md: <span class="tok-num">10px</span>;', hl: true },
        { ln: 4, html: '  --ring-focus: <span class="tok-num">3px</span>;' },
        { ln: 5, html: '  --transition-fast: <span class="tok-str">140ms ease</span>;' },
        { ln: 6, html: '}' }
      ],
      'ci.yml': [
        { ln: 1, html: 'name: <span class="tok-str">Cross-Platform UI Check</span>' },
        { ln: 2, html: 'on: [push, pull_request]' },
        { ln: 3, html: 'jobs:' },
        { ln: 4, html: '  visual-diff:', hl: true },
        { ln: 5, html: '    runs-on: <span class="tok-str">ubuntu-latest</span>' },
        { ln: 6, html: '    timeout-minutes: <span class="tok-num">8</span>' }
      ]
    },
    logs: [
      '✓ 15:40:12 [lint] 0 errors, 1 warning in tokens.css',
      '✓ 15:40:14 [build] Bundle compiled in 312ms (18.4 kB gzip)',
      '● 15:40:15 [ready] Preview server listening on :4173'
    ]
  };

  function renderIdeApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, theme, toast, rerender } = ctx;
    const fileNames = Object.keys(ideState.files);
    const lines = ideState.files[ideState.activeFile];

    const triggerBuild = () => {
      if (ideState.building) return;
      ideState.building = true;
      ideState.buildStatus = 'running';
      rerender();
      setTimeout(() => {
        ideState.building = false;
        ideState.buildStatus = 'success';
        ideState.logs.unshift(`✓ ${new Date().toTimeString().slice(0, 8)} [ci] 构建与配色快照检查通过 (${ideState.branch})`);
        toast('构建成功（已同步至手机端 CI 看板）');
        rerender();
      }, 900);
    };

    desktopEl.innerHTML = winChrome(
      '码境 IDE // TERMINAL WORKBENCH',
      `<div style="display:flex;align-items:center;gap:6px;">
        <span class="badge ${ideState.building ? 'b-warning' : 'b-success'}"><span class="dot"></span>${ideState.building ? 'BUILDING…' : 'BUILD PASS'}</span>
        <button class="btn btn-primary btn-xs" id="ideRunBtn" type="button" ${ideState.building ? 'disabled' : ''}>${ideState.building ? '⏳ RUN…' : '▶ RUN CI'}</button>
      </div>`,
      `⎇ ${ideState.branch} · UTF-8 · TS 5.8 · 128/128 PASS`,
      'CODE v1.12',
      `<div class="win-body-ide">
        <div class="ide-rail">
          <button class="ide-rail-btn is-active" type="button" title="资源管理器">📁</button>
          <button class="ide-rail-btn" type="button" title="全局搜索">⌕</button>
          <button class="ide-rail-btn" type="button" title="源代码管理">⎇</button>
          <button class="ide-rail-btn" id="ideRunBtn2" type="button" title="运行构建">▶</button>
        </div>
        <aside class="win-sidebar" style="padding:8px;">
          <div class="sb-section" style="padding-top:2px;">BRANCH</div>
          <div class="input-box" style="height:28px;margin-bottom:6px;">
            <select id="ideBranchSel">
              <option value="feat/multi-theme" ${ideState.branch === 'feat/multi-theme' ? 'selected' : ''}>feat/multi-theme</option>
              <option value="main" ${ideState.branch === 'main' ? 'selected' : ''}>main</option>
              <option value="release/v2.5" ${ideState.branch === 'release/v2.5' ? 'selected' : ''}>release/v2.5</option>
            </select>
          </div>
          <div class="sb-section">EXPLORER</div>
          <button class="sb-nav" id="ideFolderBtn" type="button" style="padding:5px 6px;"><span>${ideState.folderOpen ? '▾' : '▸'} src/ui</span></button>
          ${ideState.folderOpen ? fileNames.map((fn) => `
            <button class="sb-nav ${ideState.activeFile === fn ? 'is-active' : ''}" data-ifile="${fn}" type="button" style="padding:5px 6px 5px 18px;">
              <span>${fn}</span>
            </button>
          `).join('') : ''}
          <div class="sb-section" style="margin-top:auto;">GIT DIFF</div>
          <div style="font-size:11px;padding:4px 6px;display:flex;justify-content:space-between;"><span>theme.ts</span><span style="color:var(--success);">+24 -6</span></div>
          <div style="font-size:11px;padding:4px 6px;display:flex;justify-content:space-between;"><span>tokens.css</span><span style="color:var(--warning);">M 12</span></div>
        </aside>
        <section style="display:flex;flex-direction:column;min-height:0;background:var(--surface);overflow:hidden;">
          <div class="code-tabs">
            ${fileNames.map((fn) => `
              <button class="code-tab ${ideState.activeFile === fn ? 'is-active' : ''}" data-itab="${fn}" type="button">${fn}</button>
            `).join('')}
          </div>
          <div class="code-pane mono" style="flex:1;border:none;border-radius:0;overflow-y:auto;">
            ${lines.map((l) => `
              <div class="code-line ${l.hl ? 'is-hl' : ''}">
                <span class="code-ln">${l.ln}</span>
                <span>${l.html}</span>
              </div>
            `).join('')}
          </div>
          <div class="ide-term-split">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div class="seg">
                <button class="seg-btn ${ideState.bottomTab === 'terminal' ? 'is-active' : ''}" data-ibtab="terminal" type="button">TERMINAL</button>
                <button class="seg-btn ${ideState.bottomTab === 'problems' ? 'is-active' : ''}" data-ibtab="problems" type="button">PROBLEMS (1)</button>
              </div>
              <span class="badge b-neutral">COV 91.4%</span>
            </div>
            ${ideState.bottomTab === 'terminal'
              ? `<div style="font-size:11.5px;color:var(--text-2);display:flex;flex-direction:column;gap:3px;">${ideState.logs.slice(0, 3).map((l) => `<div>$ ${esc(l)}</div>`).join('')}</div>`
              : `<div class="alert a-warning" style="padding:7px 10px;"><strong>! tokens.css:3</strong> 建议将圆角变量抽离到基础设计令牌层。</div>`
            }
          </div>
        </section>
      </div>`
    );

    desktopEl.querySelector('#ideFolderBtn')?.addEventListener('click', () => { ideState.folderOpen = !ideState.folderOpen; rerender(); });
    desktopEl.querySelectorAll('[data-ifile], [data-itab]').forEach((b) => b.addEventListener('click', () => {
      ideState.activeFile = b.dataset.ifile || b.dataset.itab;
      rerender();
    }));
    desktopEl.querySelectorAll('[data-ibtab]').forEach((b) => b.addEventListener('click', () => { ideState.bottomTab = b.dataset.ibtab; rerender(); }));
    desktopEl.querySelector('#ideBranchSel')?.addEventListener('change', (e) => { ideState.branch = e.target.value; rerender(); });
    desktopEl.querySelector('#ideRunBtn')?.addEventListener('click', triggerBuild);
    desktopEl.querySelector('#ideRunBtn2')?.addEventListener('click', triggerBuild);

    // Mobile CI & Code Review Companion
    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'builds', icon: '⚡', label: '构建' },
      { id: 'diff', icon: '⎇', label: '代码审阅' },
      { id: 'logs', icon: '⌨', label: '日志' }
    ].map((t) => `<button class="m-tab ${ideState.mtab === t.id ? 'is-active' : ''}" data-imt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-imt]').forEach((b) => b.addEventListener('click', () => { ideState.mtab = b.dataset.imt; rerender(); }));
    setFab(false);

    if (ideState.mtab === 'builds') {
      setMobileHeader('CI 构建看板', `分支 ${ideState.branch}`);
      mobileBodyEl.innerHTML = `
        <div class="card" style="display:flex;flex-direction:column;gap:9px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:13.5px;">#482 UI 主题验收</strong>
            <span class="badge ${ideState.building ? 'b-warning' : 'b-success'}">${ideState.building ? '运行中' : '已通过'}</span>
          </div>
          <div style="font-size:11.5px;color:var(--muted);">当前活动文件：${ideState.activeFile}</div>
          <button class="btn btn-primary btn-sm" id="mIdeRun" type="button" ${ideState.building ? 'disabled' : ''}>${ideState.building ? '正在构建…' : '▶ 手机端触发构建'}</button>
        </div>
        <div class="m-group">
          <div class="m-cell"><span>ESLint 静态检查</span><span class="badge b-success">通过</span></div>
          <div class="m-cell"><span>深浅色对比度测试</span><span class="badge b-success">10/10</span></div>
          <div class="m-cell"><span>移动端安全区校验</span><span class="badge b-info">已验证</span></div>
        </div>
      `;
      mobileBodyEl.querySelector('#mIdeRun')?.addEventListener('click', triggerBuild);
    } else if (ideState.mtab === 'diff') {
      setMobileHeader('PR 代码审阅', ideState.activeFile);
      mobileBodyEl.innerHTML = `
        <div class="code-pane mono" style="font-size:11px;">
          ${lines.slice(0, 7).map((l) => `<div class="code-line ${l.hl ? 'is-hl' : ''}"><span class="code-ln">${l.ln}</span><span>${l.html}</span></div>`).join('')}
        </div>
        <div class="row">
          <button class="btn btn-primary btn-sm" style="flex:1;" id="mPrOk" type="button">✓ 批准合并</button>
          <button class="btn btn-outline btn-sm" id="mPrCmt" type="button">批注</button>
        </div>
      `;
      mobileBodyEl.querySelector('#mPrOk')?.addEventListener('click', () => toast('PR 已批准合并'));
      mobileBodyEl.querySelector('#mPrCmt')?.addEventListener('click', () => toast('已添加评审批注'));
    } else {
      setMobileHeader('构建日志', '实时终端流');
      mobileBodyEl.innerHTML = `<div class="card mono" style="font-size:11px;display:flex;flex-direction:column;gap:6px;">${ideState.logs.map((l) => `<div>${esc(l)}</div>`).join('')}</div>`;
    }
  }

  /* ============================================================
     8. 云购商城 — 电商与商品筛选平台
     控件覆盖：多选筛选框、价格滑块、排序下拉、规格单选、数量步进器、星级评分、购物车结算
     ============================================================ */
  const shopState = {
    search: '',
    maxPrice: 1200,
    sort: 'hot',
    cats: { audio: true, desk: true, light: true },
    mtab: 'shop',
    spec: '星耀灰',
    products: [
      { id: 'p1', name: '静噪头戴耳机 Pro', cat: 'audio', price: 899, oldPrice: 1099, rating: '4.9', tag: '热销', icon: '🎧', qty: 1 },
      { id: 'p2', name: '磁吸无线机械键盘', cat: 'desk', price: 549, oldPrice: 649, rating: '4.8', tag: '新品', icon: '⌨️', qty: 1 },
      { id: 'p3', name: '护眼屏幕挂灯 Halo', cat: 'light', price: 299, oldPrice: 369, rating: '4.9', tag: '立减', icon: '💡', qty: 0 },
      { id: 'p4', name: '便携蓝牙音箱 Mini', cat: 'audio', price: 239, oldPrice: 299, rating: '4.7', tag: '精选', icon: '🔊', qty: 0 }
    ]
  };

  function renderShopApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, theme, toast, rerender } = ctx;
    let list = shopState.products.filter((p) =>
      shopState.cats[p.cat] &&
      p.price <= shopState.maxPrice &&
      (!shopState.search || p.name.includes(shopState.search))
    );
    if (shopState.sort === 'asc') list = [...list].sort((a, b) => a.price - b.price);
    if (shopState.sort === 'desc') list = [...list].sort((a, b) => b.price - a.price);

    const cartItems = shopState.products.filter((p) => p.qty > 0);
    const totalCount = cartItems.reduce((s, p) => s + p.qty, 0);
    const totalPrice = cartItems.reduce((s, p) => s + p.qty * p.price, 0);

    const changeQty = (id, delta) => {
      const p = shopState.products.find((x) => x.id === id);
      if (!p) return;
      p.qty = Math.max(0, p.qty + delta);
      rerender();
    };

    desktopEl.innerHTML = winChrome(
      '云购商城 · BOLD STOREFRONT',
      `<span class="badge b-primary">🛒 CART (${totalCount})</span>`,
      `潮流粗描边商城 · 共 ${list.length} 件商品`,
      'STORE v3.6',
      `<div class="win-body-full">
        <div class="win-top-nav" style="border-bottom:2px solid var(--border-strong);">
          <strong style="font-size:15px;letter-spacing:-0.02em;">YUNGOU // 数码精选</strong>
          <div style="display:flex;gap:8px;align-items:center;flex:1;max-width:460px;">
            <div class="input-box" style="flex:1;"><input id="shopSearchInp" value="${esc(shopState.search)}" placeholder="搜索数码好物…" /></div>
            <div class="input-box" style="width:130px;">
              <select id="shopSortSel">
                <option value="hot" ${shopState.sort === 'hot' ? 'selected' : ''}>综合推荐</option>
                <option value="asc" ${shopState.sort === 'asc' ? 'selected' : ''}>价格从低到高</option>
                <option value="desc" ${shopState.sort === 'desc' ? 'selected' : ''}>价格从高到低</option>
              </select>
            </div>
          </div>
        </div>
        <div class="win-body-2col">
          <aside class="win-sidebar" style="gap:12px;border-right:2px solid var(--border-strong);">
            <div class="sb-section" style="padding-top:2px;">品类筛选</div>
            <div class="card" style="padding:10px;display:flex;flex-direction:column;gap:7px;font-size:12px;">
              <label style="display:flex;align-items:center;gap:7px;cursor:pointer;"><input type="checkbox" class="task-cb" data-scat="audio" ${shopState.cats.audio ? 'checked' : ''} /> 音频设备</label>
              <label style="display:flex;align-items:center;gap:7px;cursor:pointer;"><input type="checkbox" class="task-cb" data-scat="desk" ${shopState.cats.desk ? 'checked' : ''} /> 桌面外设</label>
              <label style="display:flex;align-items:center;gap:7px;cursor:pointer;"><input type="checkbox" class="task-cb" data-scat="light" ${shopState.cats.light ? 'checked' : ''} /> 氛围照明</label>
            </div>
            <div class="sb-section">价格上限</div>
            <div class="card" style="padding:10px;display:flex;flex-direction:column;gap:6px;">
              <div style="display:flex;justify-content:space-between;font-size:11.5px;"><span>MAX</span><strong class="mono">¥${shopState.maxPrice}</strong></div>
              <input type="range" id="shopPriceRange" min="200" max="1200" step="50" value="${shopState.maxPrice}" style="width:100%;accent-color:var(--primary);" />
            </div>
            <div class="sb-section">机身规格</div>
            <div class="row" style="padding:0 2px;">
              ${['星耀灰', '极昼白', '森屿绿'].map((sp) => `
                <button class="m-chip ${shopState.spec === sp ? 'is-active' : ''}" data-sspec="${sp}" type="button">${sp}</button>
              `).join('')}
            </div>
          </aside>
          <section class="win-main">
            <div class="prod-grid">
              ${list.map((p) => `
                <div class="prod-card">
                  <div class="prod-thumb">${p.icon}</div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <strong style="font-size:13.5px;">${esc(p.name)}</strong>
                    <span class="badge b-danger">${p.tag}</span>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:var(--muted);">
                    <span>★ ${p.rating} · ${shopState.spec}</span>
                    <span style="text-decoration:line-through;">¥${p.oldPrice}</span>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;">
                    <strong class="mono" style="font-size:17px;color:var(--primary);">¥${p.price}</strong>
                    ${p.qty > 0 ? `
                      <div class="stepper">
                        <button type="button" data-sqty="${p.id}" data-d="-1">−</button>
                        <span class="mono">${p.qty}</span>
                        <button type="button" data-sqty="${p.id}" data-d="1">+</button>
                      </div>
                    ` : `<button class="btn btn-outline btn-xs" data-sqty="${p.id}" data-d="1" type="button">+ 加入购物袋</button>`}
                  </div>
                </div>
              `).join('') || `<div class="card" style="grid-column:1/-1;text-align:center;color:var(--muted);padding:28px;">没有符合当前筛选的商品</div>`}
            </div>
          </section>
        </div>
        <div class="brutal-cart-bar">
          <div style="display:flex;align-items:center;gap:10px;overflow:hidden;">
            <strong style="font-size:12.5px;white-space:nowrap;">已选 ${totalCount} 件：</strong>
            <span style="font-size:12px;color:var(--text-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${cartItems.map((p) => `${p.name}×${p.qty}`).join(' / ') || '暂未加购商品'}</span>
          </div>
          <div style="display:flex;align-items:center;gap:12px;flex-shrink:0;">
            <strong class="mono" style="font-size:18px;color:var(--primary);">¥${totalPrice}</strong>
            <button class="btn btn-primary btn-sm" id="shopCheckoutBtn" type="button" ${totalCount === 0 ? 'disabled' : ''}>立即结算 →</button>
          </div>
        </div>
      </div>`
    );

    desktopEl.querySelectorAll('[data-scat]').forEach((cb) => cb.addEventListener('change', () => { shopState.cats[cb.dataset.scat] = cb.checked; rerender(); }));
    desktopEl.querySelector('#shopPriceRange')?.addEventListener('input', (e) => { shopState.maxPrice = Number(e.target.value); rerender(); });
    desktopEl.querySelectorAll('[data-sspec]').forEach((b) => b.addEventListener('click', () => { shopState.spec = b.dataset.sspec; rerender(); }));
    desktopEl.querySelector('#shopSortSel')?.addEventListener('change', (e) => { shopState.sort = e.target.value; rerender(); });
    desktopEl.querySelector('#shopSearchInp')?.addEventListener('input', (e) => { shopState.search = e.target.value; rerender(); });
    desktopEl.querySelectorAll('[data-sqty]').forEach((b) => b.addEventListener('click', () => changeQty(b.dataset.sqty, Number(b.dataset.d))));
    desktopEl.querySelector('#shopCheckoutBtn')?.addEventListener('click', () => toast(`已提交订单，合计 ¥${totalPrice}`));

    // Mobile Shop
    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'shop', icon: '🛍', label: '商城' },
      { id: 'cart', icon: '🛒', label: `购物袋(${totalCount})` },
      { id: 'orders', icon: '📦', label: '订单' }
    ].map((t) => `<button class="m-tab ${shopState.mtab === t.id ? 'is-active' : ''}" data-smt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-smt]').forEach((b) => b.addEventListener('click', () => { shopState.mtab = b.dataset.smt; rerender(); }));
    setFab(false);

    if (shopState.mtab === 'shop') {
      setMobileHeader('云购精选', `上限 ¥${shopState.maxPrice} · 同步桌面筛选`);
      mobileBodyEl.innerHTML = list.map((p) => `
        <div class="card" style="display:flex;align-items:center;gap:10px;padding:10px;">
          <div style="width:48px;height:48px;border-radius:9px;background:var(--surface-2);display:grid;place-items:center;font-size:24px;flex-shrink:0;">${p.icon}</div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:12.5px;font-weight:700;">${esc(p.name)}</div>
            <div class="mono" style="font-size:13px;font-weight:800;color:var(--primary);margin-top:2px;">¥${p.price} <span style="font-size:10.5px;color:var(--muted);font-weight:500;">★ ${p.rating}</span></div>
          </div>
          <button class="btn btn-primary btn-xs" data-msqty="${p.id}" type="button">${p.qty ? `已选 ${p.qty}` : '+ 加购'}</button>
        </div>
      `).join('');
      mobileBodyEl.querySelectorAll('[data-msqty]').forEach((b) => b.addEventListener('click', () => changeQty(b.dataset.msqty, 1)));
    } else if (shopState.mtab === 'cart') {
      setMobileHeader('购物袋', `共 ${totalCount} 件 · 合计 ¥${totalPrice}`);
      mobileBodyEl.innerHTML = `
        <div class="m-group">
          ${cartItems.map((p) => `
            <div class="m-cell">
              <div><div style="font-weight:700;">${p.icon} ${esc(p.name)}</div><div class="mono" style="font-size:11px;color:var(--muted);">¥${p.price}</div></div>
              <div class="stepper" style="height:24px;">
                <button type="button" data-msd="${p.id}" data-d="-1">−</button>
                <span class="mono">${p.qty}</span>
                <button type="button" data-msd="${p.id}" data-d="1">+</button>
              </div>
            </div>
          `).join('') || `<div class="m-cell" style="justify-content:center;color:var(--muted);">购物袋还是空的</div>`}
        </div>
        <button class="btn btn-primary" id="mShopPay" type="button" ${totalCount === 0 ? 'disabled' : ''}>去结算 ¥${totalPrice}</button>
      `;
      mobileBodyEl.querySelectorAll('[data-msd]').forEach((b) => b.addEventListener('click', () => changeQty(b.dataset.msd, Number(b.dataset.d))));
      mobileBodyEl.querySelector('#mShopPay')?.addEventListener('click', () => toast(`移动端下单成功 ¥${totalPrice}`));
    } else {
      setMobileHeader('我的订单', '物流实时追踪');
      mobileBodyEl.innerHTML = `<div class="alert a-success">✓ 您的数码配件订单已由顺丰揽收，预计明日上午送达。</div>`;
    }
  }

  /* ============================================================
     9. 智绘工坊 — 图形设计与图层编辑器
     控件覆盖：图层显隐/锁定树、画布缩放分段器、圆角/透明度滑块、色板单选、实时同步到手机原型预览
     ============================================================ */
  const designState = {
    radius: 16,
    opacity: 100,
    zoom: '100%',
    fillMode: 'primary', // primary | surface | soft
    shadowOn: true,
    mtab: 'preview',
    layers: [
      { id: 'badge', name: '顶部状态徽标', visible: true, locked: false },
      { id: 'title', name: '主标题文本层', visible: true, locked: false },
      { id: 'cta', name: '行动按钮组件', visible: true, locked: true }
    ]
  };

  function renderDesignApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, theme, rerender } = ctx;
    const isVis = (id) => designState.layers.find((l) => l.id === id)?.visible;
    const cardBg = designState.fillMode === 'primary'
      ? 'var(--primary)'
      : designState.fillMode === 'soft'
        ? 'var(--primary-soft)'
        : 'var(--surface)';
    const cardFg = designState.fillMode === 'primary' ? 'var(--primary-fg)' : 'var(--text)';
    const previewCardHtml = `
      <div style="
        width:248px; max-width:100%; padding:18px;
        border-radius:${designState.radius}px;
        opacity:${designState.opacity / 100};
        background:${cardBg}; color:${cardFg};
        border:1px solid var(--border-strong);
        box-shadow:${designState.shadowOn ? 'var(--shadow)' : 'none'};
        display:flex; flex-direction:column; gap:10px; transition:all 0.16s;
      ">
        ${isVis('badge') ? `<span class="badge ${designState.fillMode === 'primary' ? 'b-neutral' : 'b-primary'}" style="align-self:flex-start;">Design Card · R${designState.radius}</span>` : ''}
        ${isVis('title') ? `<div style="font-size:16px;font-weight:850;line-height:1.3;">响应式组件画板</div><div style="font-size:12px;opacity:0.82;">拖动右侧圆角与透明度滑块，实时联动手机端原型镜像。</div>` : ''}
        ${isVis('cta') ? `<button class="btn ${designState.fillMode === 'primary' ? 'btn-secondary' : 'btn-primary'} btn-sm" type="button" style="align-self:flex-start;">立即体验</button>` : ''}
      </div>
    `;

    desktopEl.innerHTML = winChrome(
      '智绘工坊 · Floating HUD Canvas',
      `<span class="badge b-primary">悬浮画布 · 真机实时镜像</span>`,
      `无限画布 · 缩放 ${designState.zoom} · 圆角 ${designState.radius}px · 不透明度 ${designState.opacity}%`,
      '智绘 v2.1.4',
      `<div class="studio-stage">
        <div class="hud-panel hud-top">
          <span style="font-size:11px;font-weight:700;color:var(--muted);padding:0 6px;">缩放</span>
          <div class="seg" style="border:none;background:transparent;padding:0;">
            ${['75%', '100%', '125%'].map((z) => `<button class="seg-btn ${designState.zoom === z ? 'is-active' : ''}" data-dz="${z}" type="button">${z}</button>`).join('')}
          </div>
        </div>
        <div class="hud-panel hud-left">
          <div style="font-size:11px;font-weight:800;color:var(--muted);letter-spacing:0.05em;">LAYERS</div>
          ${designState.layers.map((l) => `
            <div style="display:flex;align-items:center;gap:4px;padding:6px 8px;border-radius:8px;background:var(--bg);border:1px solid var(--border);">
              <span style="flex:1;min-width:0;font-size:11.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:${l.visible ? 1 : 0.4};">${esc(l.name)}</span>
              <button class="btn btn-ghost btn-xs" data-dvis="${l.id}" type="button" style="padding:0 4px;">${l.visible ? '👁' : '🚫'}</button>
              <button class="btn btn-ghost btn-xs" data-dlock="${l.id}" type="button" style="padding:0 4px;">${l.locked ? '🔒' : '🔓'}</button>
            </div>
          `).join('')}
        </div>
        <div style="transform:scale(${designState.zoom === '75%' ? 0.86 : designState.zoom === '125%' ? 1.08 : 1});transition:transform 0.16s;z-index:2;">
          ${previewCardHtml}
        </div>
        <div class="hud-panel hud-right">
          <div style="font-size:11px;font-weight:800;color:var(--muted);letter-spacing:0.05em;">INSPECTOR</div>
          <div>
            <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:4px;"><span>圆角半径</span><span class="mono">${designState.radius}px</span></div>
            <input type="range" id="dRadius" min="0" max="28" value="${designState.radius}" style="width:100%;accent-color:var(--primary);" />
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:4px;"><span>不透明度</span><span class="mono">${designState.opacity}%</span></div>
            <input type="range" id="dOpacity" min="35" max="100" value="${designState.opacity}" style="width:100%;accent-color:var(--primary);" />
          </div>
          <div>
            <div style="font-size:11.5px;font-weight:600;margin-bottom:5px;">填充风格</div>
            <div class="seg" style="width:100%;display:grid;grid-template-columns:repeat(3,1fr);">
              <button class="seg-btn ${designState.fillMode === 'surface' ? 'is-active' : ''}" data-dfill="surface" type="button">表面</button>
              <button class="seg-btn ${designState.fillMode === 'soft' ? 'is-active' : ''}" data-dfill="soft" type="button">柔和</button>
              <button class="seg-btn ${designState.fillMode === 'primary' ? 'is-active' : ''}" data-dfill="primary" type="button">主色</button>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:11.5px;font-weight:600;">柔和投影</span>
            <button class="ui-switch ${designState.shadowOn ? 'is-on' : ''}" id="dShadowSw" type="button"></button>
          </div>
        </div>
      </div>`
    );

    desktopEl.querySelectorAll('[data-dz]').forEach((b) => b.addEventListener('click', () => { designState.zoom = b.dataset.dz; rerender(); }));
    desktopEl.querySelectorAll('[data-dvis]').forEach((b) => b.addEventListener('click', () => {
      const l = designState.layers.find((x) => x.id === b.dataset.dvis);
      if (l) { l.visible = !l.visible; rerender(); }
    }));
    desktopEl.querySelectorAll('[data-dlock]').forEach((b) => b.addEventListener('click', () => {
      const l = designState.layers.find((x) => x.id === b.dataset.dlock);
      if (l) { l.locked = !l.locked; rerender(); }
    }));
    desktopEl.querySelector('#dRadius')?.addEventListener('input', (e) => { designState.radius = Number(e.target.value); rerender(); });
    desktopEl.querySelector('#dOpacity')?.addEventListener('input', (e) => { designState.opacity = Number(e.target.value); rerender(); });
    desktopEl.querySelectorAll('[data-dfill]').forEach((b) => b.addEventListener('click', () => { designState.fillMode = b.dataset.dfill; rerender(); }));
    desktopEl.querySelector('#dShadowSw')?.addEventListener('click', () => { designState.shadowOn = !designState.shadowOn; rerender(); });

    // Mobile Live Mirror
    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'preview', icon: '📱', label: '真机镜像' },
      { id: 'tokens', icon: '🎨', label: '参数' },
      { id: 'layers', icon: '🗂', label: '图层' }
    ].map((t) => `<button class="m-tab ${designState.mtab === t.id ? 'is-active' : ''}" data-dmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-dmt]').forEach((b) => b.addEventListener('click', () => { designState.mtab = b.dataset.dmt; rerender(); }));
    setFab(false);

    if (designState.mtab === 'preview') {
      setMobileHeader('真机原型镜像', '与桌面画板实时同步');
      mobileBodyEl.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;flex:1;padding:10px 0;">${previewCardHtml}</div>`;
    } else if (designState.mtab === 'tokens') {
      setMobileHeader('当前样式参数', 'Design Tokens');
      mobileBodyEl.innerHTML = `<div class="m-group">
        <div class="m-cell"><span>Border Radius</span><strong class="mono">${designState.radius}px</strong></div>
        <div class="m-cell"><span>Opacity</span><strong class="mono">${designState.opacity}%</strong></div>
        <div class="m-cell"><span>Fill Style</span><strong class="mono">${designState.fillMode}</strong></div>
        <div class="m-cell"><span>Shadow</span><span class="badge ${designState.shadowOn ? 'b-success' : 'b-neutral'}">${designState.shadowOn ? '开启' : '关闭'}</span></div>
      </div>`;
    } else {
      setMobileHeader('图层状态', '点击切换显隐');
      mobileBodyEl.innerHTML = `<div class="m-group">${designState.layers.map((l) => `
        <div class="m-cell">
          <span>${esc(l.name)}</span>
          <button class="ui-switch ${l.visible ? 'is-on' : ''}" data-mdvis="${l.id}" type="button"></button>
        </div>
      `).join('')}</div>`;
      mobileBodyEl.querySelectorAll('[data-mdvis]').forEach((b) => b.addEventListener('click', () => {
        const l = designState.layers.find((x) => x.id === b.dataset.mdvis);
        if (l) { l.visible = !l.visible; rerender(); }
      }));
    }
  }

  /* ============================================================
     10. 医康管家 — 医疗预约与健康档案
     控件覆盖：步骤向导 Stepper、日历日期选择网格、时段单选（含禁用态）、单选卡片、就诊卡同步
     ============================================================ */
  const healthState = {
    step: 2, // 1 | 2 | 3
    dept: '眼科视光中心',
    day: 23,
    slot: '10:30',
    confirmed: false,
    mtab: 'pass',
    medRemind: true
  };

  function renderHealthApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, theme, toast, rerender } = ctx;
    const depts = ['眼科视光中心', '全科体检门诊', '口腔护理科', '康复理疗科'];
    const slots = [
      { t: '09:00', full: true },
      { t: '09:30', full: false },
      { t: '10:30', full: false },
      { t: '14:00', full: false },
      { t: '15:00', full: true },
      { t: '16:30', full: false }
    ];

    let stepContent = '';
    if (healthState.step === 1) {
      stepContent = `
        <div style="font-size:13px;font-weight:750;">请选择就诊科室（单选卡片 Radio Card）</div>
        <div class="grid-2">
          ${depts.map((d) => `
            <div class="task-item ${healthState.dept === d ? 'is-selected' : ''}" data-hdept="${d}">
              <input type="radio" name="hdept" ${healthState.dept === d ? 'checked' : ''} style="accent-color:var(--primary);" />
              <div><div class="task-title">${d}</div><div class="task-meta">今日可约 · 专家号余 6</div></div>
            </div>
          `).join('')}
        </div>
        <div class="row" style="justify-content:flex-end;">
          <button class="btn btn-primary btn-sm" data-hstep="2" type="button">下一步：选择日期与时段 →</button>
        </div>
      `;
    } else if (healthState.step === 2) {
      stepContent = `
        <div class="grid-2">
          <div class="card" style="display:flex;flex-direction:column;gap:8px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-size:13px;">2026 年 12 月</strong>
              <span class="badge b-primary">已选 12/${healthState.day}</span>
            </div>
            <div class="cal-grid">
              ${['一', '二', '三', '四', '五', '六', '日'].map((w) => `<div class="cal-head">${w}</div>`).join('')}
              ${Array.from({ length: 14 }, (_, i) => i + 18).map((d) => `
                <button class="cal-cell ${healthState.day === d ? 'is-selected' : ''}" data-hday="${d}" type="button" ${d < 21 ? 'disabled' : ''}>${d}</button>
              `).join('')}
            </div>
          </div>
          <div class="card" style="display:flex;flex-direction:column;gap:10px;">
            <strong style="font-size:13px;">预约时段（含约满禁用态）</strong>
            <div class="slot-grid">
              ${slots.map((s) => `
                <button class="slot-btn ${healthState.slot === s.t ? 'is-selected' : ''}" data-hslot="${s.t}" type="button" ${s.full ? 'disabled' : ''}>
                  ${s.t}${s.full ? ' 满' : ''}
                </button>
              `).join('')}
            </div>
            <div class="alert a-info" style="font-size:11.5px;">ℹ 提前 15 分钟凭右侧手机电子就诊码签到即可。</div>
          </div>
        </div>
        <div class="row" style="justify-content:space-between;">
          <button class="btn btn-outline btn-sm" data-hstep="1" type="button">← 上一步</button>
          <button class="btn btn-primary btn-sm" id="hConfirmBtn" type="button">确认预约挂号 →</button>
        </div>
      `;
    } else {
      stepContent = `
        <div class="alert a-success"><strong>✓ 预约已确认！</strong>电子就诊凭条已同步推送至右侧手机 App。</div>
        <div class="card" style="display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
          <div style="display:flex;justify-content:space-between;"><span>预约科室</span><strong>${healthState.dept}</strong></div>
          <div style="display:flex;justify-content:space-between;"><span>就诊时间</span><strong class="mono">2026-12-${healthState.day} ${healthState.slot}</strong></div>
          <div style="display:flex;justify-content:space-between;"><span>挂号状态</span><span class="badge b-success">已生效</span></div>
        </div>
        <div class="row"><button class="btn btn-outline btn-sm" data-hstep="2" type="button">修改预约时间</button></div>
      `;
    }

    desktopEl.innerHTML = winChrome(
      '医康管家 · Friendly Care Flow',
      `<span class="badge ${healthState.confirmed ? 'b-success' : 'b-info'}">${healthState.confirmed ? '✓ 已预约 12/' + healthState.day : '温暖亲和 · 引导式预约'}</span>`,
      '医保电子凭证已绑定 · 静息心率 68 bpm · 睡眠 7.6h',
      '医康 v2.3.0',
      `<div class="win-body-full">
        <div class="win-top-nav">
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="badge b-success">❤️ 68 bpm</span>
            <span class="badge b-primary">🌙 7.6h 睡眠</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;font-size:12px;">
            <span style="color:var(--text-2);font-weight:600;">用药定时提醒</span>
            <button class="ui-switch ${healthState.medRemind ? 'is-on' : ''}" id="hMedSw" type="button"></button>
          </div>
        </div>
        <div class="organic-wrap">
          <div class="organic-inner">
            <div style="text-align:center;">
              <h2 style="font-size:20px;font-weight:850;">在线门诊预约</h2>
              <div style="font-size:12.5px;color:var(--text-2);margin-top:3px;">柔和无压迫感流程设计，完成后自动生成右侧手机电子就诊凭条</div>
            </div>
            <div class="wizard-steps">
              <button class="w-step ${healthState.step === 1 ? 'is-active' : 'is-done'}" data-hstep="1" type="button"><span class="w-num">1</span>选择科室</button>
              <button class="w-step ${healthState.step === 2 ? 'is-active' : healthState.step > 2 ? 'is-done' : ''}" data-hstep="2" type="button"><span class="w-num">2</span>日期时段</button>
              <button class="w-step ${healthState.step === 3 ? 'is-active' : ''}" data-hstep="3" type="button"><span class="w-num">3</span>确认凭证</button>
            </div>
            ${stepContent}
          </div>
        </div>
      </div>`
    );

    desktopEl.querySelectorAll('[data-hstep]').forEach((b) => b.addEventListener('click', () => { healthState.step = Number(b.dataset.hstep); rerender(); }));
    desktopEl.querySelectorAll('[data-hdept]').forEach((el) => el.addEventListener('click', () => { healthState.dept = el.dataset.hdept; rerender(); }));
    desktopEl.querySelectorAll('[data-hday]').forEach((b) => b.addEventListener('click', () => { healthState.day = Number(b.dataset.hday); rerender(); }));
    desktopEl.querySelectorAll('[data-hslot]').forEach((b) => b.addEventListener('click', () => { healthState.slot = b.dataset.hslot; rerender(); }));
    desktopEl.querySelector('#hConfirmBtn')?.addEventListener('click', () => {
      healthState.confirmed = true;
      healthState.step = 3;
      toast('挂号预约成功，已同步手机就诊卡');
      rerender();
    });
    desktopEl.querySelector('#hMedSw')?.addEventListener('click', () => { healthState.medRemind = !healthState.medRemind; rerender(); });

    // Mobile Health Pass
    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'pass', icon: '🏥', label: '就诊卡' },
      { id: 'vitals', icon: '❤️', label: '体征' },
      { id: 'remind', icon: '⏰', label: '提醒' }
    ].map((t) => `<button class="m-tab ${healthState.mtab === t.id ? 'is-active' : ''}" data-hmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-hmt]').forEach((b) => b.addEventListener('click', () => { healthState.mtab = b.dataset.hmt; rerender(); }));
    setFab(false);

    if (healthState.mtab === 'pass') {
      setMobileHeader('电子就诊凭条', healthState.confirmed ? '预约已生效' : '待确认预约');
      mobileBodyEl.innerHTML = `
        <div class="wallet-banner">
          <div style="font-size:11px;opacity:0.86;">${esc(healthState.dept)}</div>
          <div class="mono" style="font-size:20px;font-weight:850;">12月${healthState.day}日 ${healthState.slot}</div>
          <div style="font-size:11.5px;opacity:0.9;">状态：${healthState.confirmed ? '✓ 已确认 · 门诊 3F 08 室' : '草稿中 · 请在桌面确认'}</div>
        </div>
        <div class="m-group">
          <div class="m-cell"><span>就诊人</span><strong>陈安</strong></div>
          <div class="m-cell"><span>号源类型</span><span class="badge b-primary">专家号</span></div>
          <div class="m-cell"><span>用药提醒</span><span class="badge ${healthState.medRemind ? 'b-success' : 'b-neutral'}">${healthState.medRemind ? '已开启' : '已关闭'}</span></div>
        </div>
      `;
    } else if (healthState.mtab === 'vitals') {
      setMobileHeader('健康体征', '今日同步数据');
      mobileBodyEl.innerHTML = `
        <div class="grid-2" style="grid-template-columns:1fr 1fr;">
          <div class="card"><div style="font-size:11px;color:var(--muted);">心率</div><div class="kpi-val mono">68</div><span class="badge b-success">正常</span></div>
          <div class="card"><div style="font-size:11px;color:var(--muted);">血氧</div><div class="kpi-val mono">99%</div><span class="badge b-info">优秀</span></div>
        </div>
      `;
    } else {
      setMobileHeader('用药与随访', '定时推送');
      mobileBodyEl.innerHTML = `<div class="m-group">
        <div class="m-cell"><span>维生素 D3（每日 08:30）</span><button class="ui-switch ${healthState.medRemind ? 'is-on' : ''}" id="mhMedSw" type="button"></button></div>
        <div class="m-cell"><span>眼部放松提醒（每 2 小时）</span><button class="ui-switch is-on" type="button"></button></div>
      </div>`;
      mobileBodyEl.querySelector('#mhMedSw')?.addEventListener('click', () => { healthState.medRemind = !healthState.medRemind; rerender(); });
    }
  }

  /* ============================================================
     11. 企帆 CRM — 客户审批与多状态表单
     控件覆盖：表格四态（正常/骨架屏/空态/异常重试）、全状态校验表单（成功/警告/错误/禁用/下拉）、批量勾选审批
     ============================================================ */
  const crmState = {
    viewTab: 'table', // table | form
    tableState: 'normal', // normal | loading | empty | error
    mtab: 'approve',
    deals: [
      { id: 'd1', company: '星河云计算科技', owner: '林知微', amount: '¥128,000', status: '待审批', cls: 'b-warning', checked: true },
      { id: 'd2', company: '未来出行智能硬件', owner: '周明轩', amount: '¥86,500', status: '已通过', cls: 'b-success', checked: false },
      { id: 'd3', company: '青藤在线教育集团', owner: '沈书妍', amount: '¥210,000', status: '待审批', cls: 'b-warning', checked: false }
    ]
  };

  function renderCrmApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, theme, toast, rerender } = ctx;
    const pendingCount = crmState.deals.filter((d) => d.status === '待审批').length;
    const checkedCount = crmState.deals.filter((d) => d.checked).length;

    const updateDeal = (id, status, cls) => {
      const d = crmState.deals.find((x) => x.id === id);
      if (d) { d.status = status; d.cls = cls; toast(`商机「${d.company}」已${status}`); rerender(); }
    };

    let mainHtml = '';
    if (crmState.viewTab === 'table') {
      let tableBody = '';
      if (crmState.tableState === 'loading') {
        tableBody = `<div style="padding:14px;display:flex;flex-direction:column;gap:10px;">
          ${[1, 2, 3].map(() => `<div style="display:grid;grid-template-columns:1.5fr 1fr 1fr 80px;gap:12px;"><div class="skel" style="height:14px;"></div><div class="skel" style="height:14px;"></div><div class="skel" style="height:14px;"></div><div class="skel" style="height:14px;"></div></div>`).join('')}
        </div>`;
      } else if (crmState.tableState === 'empty') {
        tableBody = `<div style="padding:32px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px;">
          <div style="font-size:24px;">📭</div>
          <strong style="font-size:13px;">暂无商机记录 (Empty State)</strong>
          <div style="font-size:11.5px;color:var(--muted);">可切换筛选条件或点击右上角录入新客户</div>
        </div>`;
      } else if (crmState.tableState === 'error') {
        tableBody = `<div style="padding:32px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px;">
          <div style="font-size:22px;color:var(--danger);">⚠ 接口请求超时 (504)</div>
          <button class="btn btn-outline btn-xs" data-cts="normal" type="button">点击重试加载</button>
        </div>`;
      } else {
        tableBody = `<table>
          <thead><tr><th style="width:32px;">选</th><th>客户企业</th><th>金额</th><th>状态</th><th style="text-align:right;">操作</th></tr></thead>
          <tbody>
            ${crmState.deals.map((d) => `
              <tr>
                <td><input type="checkbox" class="task-cb" data-cchk="${d.id}" ${d.checked ? 'checked' : ''} /></td>
                <td style="font-weight:650;">${esc(d.company)}<div style="font-size:10.5px;color:var(--muted);font-weight:500;">负责人：${d.owner}</div></td>
                <td class="mono" style="font-weight:700;">${d.amount}</td>
                <td><span class="badge ${d.cls}">${d.status}</span></td>
                <td style="text-align:right;">
                  ${d.status === '待审批'
                    ? `<button class="btn btn-soft btn-xs" data-cap="${d.id}" type="button">通过</button>`
                    : `<span style="font-size:11px;color:var(--muted);">已归档</span>`}
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>`;
      }

      mainHtml = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <div>
            <h2 style="font-size:16.5px;font-weight:800;">客户合同与表格四态</h2>
            <div style="font-size:11.5px;color:var(--muted);">可切换正常、骨架屏、空态、异常态，评估各配色边界清晰度</div>
          </div>
          <div class="seg">
            <button class="seg-btn ${crmState.tableState === 'normal' ? 'is-active' : ''}" data-cts="normal" type="button">正常</button>
            <button class="seg-btn ${crmState.tableState === 'loading' ? 'is-active' : ''}" data-cts="loading" type="button">骨架屏</button>
            <button class="seg-btn ${crmState.tableState === 'empty' ? 'is-active' : ''}" data-cts="empty" type="button">空态</button>
            <button class="seg-btn ${crmState.tableState === 'error' ? 'is-active' : ''}" data-cts="error" type="button">异常态</button>
          </div>
        </div>
        ${checkedCount > 0 && crmState.tableState === 'normal' ? `
          <div class="alert a-info" style="justify-content:space-between;align-items:center;">
            <span>已勾选 <strong>${checkedCount}</strong> 条商机记录</span>
            <button class="btn btn-primary btn-xs" id="crmBulkOk" type="button">批量审批通过</button>
          </div>
        ` : ''}
        <div class="table-wrap">${tableBody}</div>
      `;
    } else {
      mainHtml = `
        <h2 style="font-size:16.5px;font-weight:800;">全状态表单校验示例</h2>
        <div class="card" style="display:flex;flex-direction:column;gap:12px;">
          <div class="grid-2">
            <div><div style="font-size:11.5px;font-weight:650;margin-bottom:4px;">默认输入框 Default</div><div class="input-box"><input value="星河云计算科技" /></div></div>
            <div><div style="font-size:11.5px;font-weight:650;margin-bottom:4px;color:var(--success);">校验通过 Success</div><div class="input-box is-success"><input value="91310000MA1FL888" /><span style="color:var(--success);font-weight:800;">✓</span></div></div>
            <div><div style="font-size:11.5px;font-weight:650;margin-bottom:4px;color:var(--warning);">弱提醒 Warning</div><div class="input-box is-warning"><input value="折扣 35%（需总监复核）" /><span style="color:var(--warning);font-weight:800;">!</span></div></div>
            <div><div style="font-size:11.5px;font-weight:650;margin-bottom:4px;color:var(--danger);">格式错误 Error</div><div class="input-box is-danger"><input value="finance@" /><span style="color:var(--danger);font-weight:800;">✕</span></div></div>
            <div><div style="font-size:11.5px;font-weight:650;margin-bottom:4px;">签约类型 Select</div><div class="input-box"><select><option>年度企业订阅</option><option>私有化部署</option></select></div></div>
            <div><div style="font-size:11.5px;font-weight:650;margin-bottom:4px;color:var(--muted);">只读禁用 Disabled</div><div class="input-box" style="opacity:0.55;"><input value="CN-2026-0492" disabled /></div></div>
          </div>
          <div class="row">
            <button class="btn btn-primary btn-sm" type="button" id="crmFormSave">提交审核</button>
            <button class="btn btn-secondary btn-sm" type="button">保存草稿</button>
            <button class="btn btn-danger btn-sm" type="button">作废单据</button>
            <button class="btn btn-outline btn-sm" type="button" disabled>禁用按钮</button>
          </div>
        </div>
      `;
    }

    desktopEl.innerHTML = winChrome(
      '企帆 CRM · Classic Enterprise Admin',
      `<span class="badge ${pendingCount ? 'b-warning' : 'b-success'}">${pendingCount} 条待审批</span>`,
      '经典企业后台 · 华东大区总监 · 审计日志开启',
      '企帆 v6.1.0',
      `<div class="win-body-2col">
        <aside class="win-sidebar">
          <div class="sb-section">后台导航</div>
          <button class="sb-nav ${crmState.viewTab === 'table' ? 'is-active' : ''}" data-cv="table" type="button"><span>📋 商机与表格四态</span><span class="sb-pill">${pendingCount}</span></button>
          <button class="sb-nav ${crmState.viewTab === 'form' ? 'is-active' : ''}" data-cv="form" type="button"><span>📝 全状态校验表单</span></button>
          ${themeCardHtml(theme)}
        </aside>
        <section style="display:flex;flex-direction:column;min-height:0;overflow:hidden;">
          <div class="ent-header">
            <div style="font-size:12px;color:var(--muted);">企业后台 / <strong style="color:var(--text);">${crmState.viewTab === 'table' ? '商机审批列表' : '合同录入校验'}</strong></div>
            <span class="badge b-neutral mono">ENV: PROD</span>
          </div>
          <div class="win-main" style="flex:1;">
            ${mainHtml}
            <div class="grid-2" style="gap:8px;">
              <div class="alert a-info">ℹ 信息：合同模板已升级至 v2026。</div>
              <div class="alert a-success">✓ 成功：本月回款率达成 104%。</div>
              <div class="alert a-warning">! 警告：有 2 份合同即将到期。</div>
              <div class="alert a-danger">✕ 风险：请及时补全税务校验项。</div>
            </div>
          </div>
        </section>
      </div>`
    );

    desktopEl.querySelectorAll('[data-cv]').forEach((b) => b.addEventListener('click', () => { crmState.viewTab = b.dataset.cv; rerender(); }));
    desktopEl.querySelectorAll('[data-cts]').forEach((b) => b.addEventListener('click', () => { crmState.tableState = b.dataset.cts; rerender(); }));
    desktopEl.querySelectorAll('[data-cchk]').forEach((cb) => cb.addEventListener('change', () => {
      const d = crmState.deals.find((x) => x.id === cb.dataset.cchk);
      if (d) { d.checked = cb.checked; rerender(); }
    }));
    desktopEl.querySelectorAll('[data-cap]').forEach((b) => b.addEventListener('click', () => updateDeal(b.dataset.cap, '已通过', 'b-success')));
    desktopEl.querySelector('#crmBulkOk')?.addEventListener('click', () => {
      crmState.deals.forEach((d) => { if (d.checked) { d.status = '已通过'; d.cls = 'b-success'; d.checked = false; } });
      toast('批量审批已通过（桌移同步）');
      rerender();
    });
    desktopEl.querySelector('#crmFormSave')?.addEventListener('click', () => toast('表单已提交审核'));

    // Mobile Approval Inbox
    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'approve', icon: '✅', label: `审批(${pendingCount})` },
      { id: 'alerts', icon: '🔔', label: '提示态' },
      { id: 'form', icon: '📝', label: '表单' }
    ].map((t) => `<button class="m-tab ${crmState.mtab === t.id ? 'is-active' : ''}" data-crmmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-crmmt]').forEach((b) => b.addEventListener('click', () => { crmState.mtab = b.dataset.crmmt; rerender(); }));
    setFab(false);

    if (crmState.mtab === 'approve') {
      setMobileHeader('移动审批流', `${pendingCount} 条待你处理`);
      mobileBodyEl.innerHTML = crmState.deals.map((d) => `
        <div class="card" style="display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:13px;">${esc(d.company)}</strong>
            <span class="badge ${d.cls}">${d.status}</span>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--muted);"><span>负责人：${d.owner}</span><strong class="mono" style="color:var(--text);">${d.amount}</strong></div>
          ${d.status === '待审批' ? `
            <div class="row">
              <button class="btn btn-primary btn-xs" style="flex:1;" data-mcap="${d.id}" type="button">✓ 同意</button>
              <button class="btn btn-outline btn-xs" style="flex:1;color:var(--danger);" data-mcrej="${d.id}" type="button">✕ 驳回</button>
            </div>
          ` : ''}
        </div>
      `).join('');
      mobileBodyEl.querySelectorAll('[data-mcap]').forEach((b) => b.addEventListener('click', () => updateDeal(b.dataset.mcap, '已通过', 'b-success')));
      mobileBodyEl.querySelectorAll('[data-mcrej]').forEach((b) => b.addEventListener('click', () => updateDeal(b.dataset.mcrej, '已驳回', 'b-danger')));
    } else if (crmState.mtab === 'alerts') {
      setMobileHeader('语义提示横幅', '4 种反馈状态');
      mobileBodyEl.innerHTML = `
        <div class="alert a-info">ℹ 信息提示：审批流已同步桌面端。</div>
        <div class="alert a-success">✓ 操作成功：合同签署状态已生效。</div>
        <div class="alert a-warning">! 风险预警：折扣超出默认授权范围。</div>
        <div class="alert a-danger">✕ 异常提示：发票抬头税号校验失败。</div>
      `;
    } else {
      setMobileHeader('移动校验表单', '输入态对比');
      mobileBodyEl.innerHTML = `
        <div class="card" style="display:flex;flex-direction:column;gap:9px;">
          <div class="input-box is-success"><input value="校验通过 ✓" /></div>
          <div class="input-box is-warning"><input value="需要复核 !" /></div>
          <div class="input-box is-danger"><input value="格式错误 ✕" /></div>
          <button class="btn btn-primary btn-sm" type="button" onclick="this.textContent='已保存 ✓'">保存信息</button>
        </div>
      `;
    }
  }

  /* ============================================================
     12. 智居物联 — 智能家居中控面板
     控件覆盖：大面积设备开关卡片、空调温度环形表盘与步进器、灯光亮度滑块、场景模式快捷组
     ============================================================ */
  const iotState = {
    room: '客厅',
    scene: '居家办公',
    temp: 24,
    brightness: 78,
    mtab: 'home',
    devices: [
      { id: 'lamp', name: '客厅主灯带', room: '客厅', icon: '💡', on: true, meta: '色温 4200K' },
      { id: 'ac', name: '新风空调', room: '客厅', icon: '❄️', on: true, meta: '制冷 · 自动风' },
      { id: 'curtain', name: '电动窗帘', room: '客厅', icon: '🪟', on: false, meta: '已闭合 100%' },
      { id: 'purifier', name: '空气净化器', room: '卧室', icon: '🍃', on: true, meta: 'PM2.5 · 12 优' }
    ]
  };

  function renderIotApp(ctx) {
    const { desktopEl, mobileBodyEl, mobileTabEl, setMobileHeader, setFab, theme, toast, rerender } = ctx;
    const onCount = iotState.devices.filter((d) => d.on).length;

    const applyScene = (name) => {
      iotState.scene = name;
      if (name === '离家布防') iotState.devices.forEach((d) => { d.on = false; });
      if (name === '居家办公') { iotState.devices[0].on = true; iotState.devices[1].on = true; iotState.brightness = 85; iotState.temp = 24; }
      if (name === '观影模式') { iotState.devices[0].on = false; iotState.devices[2].on = false; iotState.brightness = 25; }
      toast(`已切换场景：${name}`);
      rerender();
    };

    desktopEl.innerHTML = winChrome(
      '智居物联 · Tactile Wall Panel',
      `<span class="badge b-success"><span class="dot"></span>${onCount}/${iotState.devices.length} 运行中</span>`,
      `触控面板 · 室内 24.2°C · 湿度 48% · 场景：${iotState.scene}`,
      '智居 v3.0.1',
      `<div class="win-body-full">
        <div class="win-top-nav">
          <div class="row">
            ${['居家办公', '观影模式', '离家布防'].map((s) => `
              <button class="btn ${iotState.scene === s ? 'btn-primary' : 'btn-secondary'} btn-sm" data-iscene="${s}" type="button" style="border-radius:999px;">✦ ${s}</button>
            `).join('')}
          </div>
          <span class="mono" style="font-size:12px;color:var(--muted);">☀️ 24.2°C · 湿度 48%</span>
        </div>
        <div class="kiosk-stage">
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div class="card" style="display:flex;flex-direction:column;align-items:center;gap:14px;padding:22px 16px;">
              <div style="font-size:12px;font-weight:750;color:var(--muted);">新风温控表盘</div>
              <div class="iot-dial">
                <div class="mono" style="font-size:30px;font-weight:900;">${iotState.temp}°</div>
                <div style="font-size:10.5px;color:var(--muted);">目标温度</div>
              </div>
              <div class="stepper" style="height:36px;border-radius:999px;">
                <button type="button" id="iotTempDown" style="width:40px;">−</button>
                <span class="mono" style="min-width:52px;font-size:14px;">${iotState.temp}°C</span>
                <button type="button" id="iotTempUp" style="width:40px;">+</button>
              </div>
            </div>
            <div class="card" style="display:flex;flex-direction:column;gap:10px;">
              <div style="display:flex;justify-content:space-between;font-size:12.5px;">
                <strong>💡 灯光亮度触控条</strong>
                <span class="mono" style="color:var(--primary);font-weight:800;">${iotState.brightness}%</span>
              </div>
              <input type="range" class="touch-slider" id="iotBright" min="10" max="100" value="${iotState.brightness}" />
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div class="iot-grid">
              ${iotState.devices.map((d) => `
                <div class="iot-tile ${d.on ? 'is-on' : ''}">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-size:28px;">${d.icon}</span>
                    <button class="ui-switch ${d.on ? 'is-on' : ''}" data-idev="${d.id}" type="button"></button>
                  </div>
                  <div style="margin-top:8px;">
                    <div style="font-size:15px;font-weight:800;">${d.name}</div>
                    <div style="font-size:11.5px;color:var(--muted);margin-top:3px;">${d.on ? d.meta : '已关闭'} · ${d.room}</div>
                  </div>
                </div>
              `).join('')}
            </div>
            <div class="card" style="display:flex;align-items:center;gap:14px;">
              <span style="font-size:12.5px;font-weight:700;white-space:nowrap;">⚡ 今日能耗</span>
              <div class="prog-track" style="flex:1;height:10px;"><div class="prog-fill" style="width:46%;background:var(--success);"></div></div>
              <strong class="mono" style="font-size:12.5px;">6.8 kWh</strong>
            </div>
          </div>
        </div>
        <div class="kiosk-dock">
          <div class="win-nav-tabs">
            ${['客厅', '卧室', '全部房间'].map((r) => `
              <button class="win-nav-tab ${iotState.room === r ? 'is-active' : ''}" data-iroom="${r}" type="button">🏠 ${r}</button>
            `).join('')}
          </div>
          <span style="font-size:11.5px;color:var(--muted);">当前主题：${esc(theme.fullName)}</span>
        </div>
      </div>`
    );

    desktopEl.querySelectorAll('[data-iroom]').forEach((b) => b.addEventListener('click', () => { iotState.room = b.dataset.iroom; rerender(); }));
    desktopEl.querySelectorAll('[data-iscene]').forEach((b) => b.addEventListener('click', () => applyScene(b.dataset.iscene)));
    desktopEl.querySelectorAll('[data-idev]').forEach((b) => b.addEventListener('click', () => {
      const d = iotState.devices.find((x) => x.id === b.dataset.idev);
      if (d) { d.on = !d.on; rerender(); }
    }));
    desktopEl.querySelector('#iotBright')?.addEventListener('input', (e) => { iotState.brightness = Number(e.target.value); rerender(); });
    desktopEl.querySelector('#iotTempDown')?.addEventListener('click', () => { iotState.temp = Math.max(16, iotState.temp - 1); rerender(); });
    desktopEl.querySelector('#iotTempUp')?.addEventListener('click', () => { iotState.temp = Math.min(30, iotState.temp + 1); rerender(); });

    // Mobile Remote
    mobileTabEl.className = 'm-tabbar';
    mobileTabEl.innerHTML = [
      { id: 'home', icon: '🏠', label: '设备' },
      { id: 'climate', icon: '❄️', label: '温控' },
      { id: 'scenes', icon: '✦', label: '场景' }
    ].map((t) => `<button class="m-tab ${iotState.mtab === t.id ? 'is-active' : ''}" data-iotmt="${t.id}" type="button"><span>${t.icon}</span><span>${t.label}</span></button>`).join('');
    mobileTabEl.querySelectorAll('[data-iotmt]').forEach((b) => b.addEventListener('click', () => { iotState.mtab = b.dataset.iotmt; rerender(); }));
    setFab(false);

    if (iotState.mtab === 'home') {
      setMobileHeader('全屋智控', `${onCount} 台开启 · 亮度 ${iotState.brightness}%`);
      mobileBodyEl.innerHTML = `
        <div class="m-chips">
          ${['居家办公', '观影模式', '离家布防'].map((s) => `<button class="m-chip ${iotState.scene === s ? 'is-active' : ''}" data-miscene="${s}" type="button">${s}</button>`).join('')}
        </div>
        <div class="iot-grid">
          ${iotState.devices.map((d) => `
            <div class="iot-tile ${d.on ? 'is-on' : ''}" style="padding:10px;gap:8px;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span style="font-size:18px;">${d.icon}</span>
                <button class="ui-switch ${d.on ? 'is-on' : ''}" data-midev="${d.id}" type="button"></button>
              </div>
              <div style="font-size:12px;font-weight:700;">${d.name}</div>
            </div>
          `).join('')}
        </div>
      `;
      mobileBodyEl.querySelectorAll('[data-miscene]').forEach((b) => b.addEventListener('click', () => applyScene(b.dataset.miscene)));
      mobileBodyEl.querySelectorAll('[data-midev]').forEach((b) => b.addEventListener('click', () => {
        const d = iotState.devices.find((x) => x.id === b.dataset.midev);
        if (d) { d.on = !d.on; rerender(); }
      }));
    } else if (iotState.mtab === 'climate') {
      setMobileHeader('空调与灯光', '同步桌面中控');
      mobileBodyEl.innerHTML = `
        <div class="card" style="display:flex;flex-direction:column;align-items:center;gap:12px;padding:18px;">
          <div class="iot-dial"><div class="mono" style="font-size:24px;font-weight:850;">${iotState.temp}°</div><div style="font-size:10px;color:var(--muted);">设定温度</div></div>
          <div class="stepper" style="height:32px;">
            <button type="button" id="mTempDown" style="width:34px;">−</button>
            <span class="mono" style="min-width:44px;">${iotState.temp}°C</span>
            <button type="button" id="mTempUp" style="width:34px;">+</button>
          </div>
        </div>
      `;
      mobileBodyEl.querySelector('#mTempDown')?.addEventListener('click', () => { iotState.temp = Math.max(16, iotState.temp - 1); rerender(); });
      mobileBodyEl.querySelector('#mTempUp')?.addEventListener('click', () => { iotState.temp = Math.min(30, iotState.temp + 1); rerender(); });
    } else {
      setMobileHeader('自动化场景', `当前：${iotState.scene}`);
      mobileBodyEl.innerHTML = `<div class="m-group">${['居家办公', '观影模式', '离家布防'].map((s) => `
        <div class="m-cell" data-miscene="${s}" style="cursor:pointer;">
          <span style="font-weight:700;">✦ ${s}</span>
          <span class="badge ${iotState.scene === s ? 'b-primary' : 'b-neutral'}">${iotState.scene === s ? '运行中' : '执行'}</span>
        </div>
      `).join('')}</div>`;
      mobileBodyEl.querySelectorAll('[data-miscene]').forEach((b) => b.addEventListener('click', () => applyScene(b.dataset.miscene)));
    }
  }

  /* ============================================================
     APPEND 6 NEW SOFTWARE CARDS TO CATALOG
     ============================================================ */
  window.SOFTWARE_APPS.push(
    {
      id: 'ide',
      group: 'office',
      styleId: 'terminal',
      styleName: '硬核极客终端',
      name: '码境 IDE',
      engName: 'Code Studio & CI',
      category: '开发工具',
      icon: '⌨️',
      accent: '#38BDF8',
      desc: '开发者代码工作台，集中检验折叠文件树、多标签栏、语法高亮代码区、终端日志与加载态按钮。',
      tags: ['多标签页', '折叠树', '加载按钮'],
      render: renderIdeApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-bar"><span class="mini-dot"></span><span class="mini-dot"></span><span class="mini-dot"></span></div>
          <div class="mini-win-content">
            <div class="mini-sb"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div><div class="mini-sb-line"></div></div>
            <div class="mini-main">
              <div class="mini-code-lines">
                <div class="mini-bar" style="width:70%;background:var(--card-accent);"></div>
                <div class="mini-bar" style="width:90%;"></div>
                <div class="mini-bar" style="width:55%;"></div>
                <div class="mini-bar" style="width:82%;background:var(--card-accent);opacity:0.5;"></div>
                <div class="mini-bar" style="width:45%;"></div>
              </div>
            </div>
          </div>
        </div>
        <div class="mini-phone">
          <div class="mini-phone-notch"></div>
          <div class="mini-phone-accent" style="height:26px;"></div>
          <div class="mini-phone-card"><div class="mini-bar"></div><div class="mini-bar short"></div></div>
          <div class="mini-phone-card"><div class="mini-bar"></div></div>
        </div>`
    },
    {
      id: 'crm',
      group: 'data',
      styleId: 'enterprise',
      styleName: '经典企业后台',
      name: '企帆 CRM',
      engName: 'Enterprise Forms & Table',
      category: '企业办公',
      icon: '📋',
      accent: '#6366F1',
      desc: '企业审批与全量表单控件集，支持一键切换表格正常/骨架屏/空态/异常态与 4 种输入框校验态。',
      tags: ['骨架屏四态', '表单校验', '告警条'],
      render: renderCrmApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-bar"><span class="mini-dot"></span><span class="mini-dot"></span><span class="mini-dot"></span></div>
          <div class="mini-win-content">
            <div class="mini-sb"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div></div>
            <div class="mini-main">
              <div class="mini-row"><span class="mini-pill"></span><span class="mini-bar"></span><span class="mini-pill" style="opacity:0.4;"></span></div>
              <div class="mini-row"><span class="mini-bar"></span><span class="mini-pill"></span></div>
              <div class="mini-row"><span class="mini-bar short"></span></div>
            </div>
          </div>
        </div>
        <div class="mini-phone">
          <div class="mini-phone-notch"></div>
          <div class="mini-phone-card"><div class="mini-bar"></div><div class="mini-phone-accent" style="height:12px;"></div></div>
          <div class="mini-phone-card"><div class="mini-bar short"></div></div>
        </div>`
    },
    {
      id: 'design',
      group: 'creative',
      styleId: 'studio',
      styleName: '悬浮画布风',
      name: '智绘工坊',
      engName: 'Vector Design Studio',
      category: '创意设计',
      icon: '🎨',
      accent: '#A855F7',
      desc: '图形设计与参数检查器，检验图层显隐/锁定按钮、点阵画板、圆角/透明度滑块与真机镜像联动。',
      tags: ['图层控制', '参数滑块', '真机镜像'],
      render: renderDesignApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-bar"><span class="mini-dot"></span><span class="mini-dot"></span><span class="mini-dot"></span></div>
          <div class="mini-win-content">
            <div class="mini-sb"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div></div>
            <div class="mini-main" style="align-items:center;justify-content:center;">
              <div style="width:68%;height:68%;border-radius:10px;background:var(--card-accent);opacity:0.85;"></div>
            </div>
            <div class="mini-sb" style="border-right:none;border-left:1px solid var(--border);"><div class="mini-sb-line"></div><div class="mini-sb-line is-accent"></div></div>
          </div>
        </div>
        <div class="mini-phone">
          <div class="mini-phone-notch"></div>
          <div style="flex:1;display:grid;place-items:center;"><div style="width:36px;height:44px;border-radius:8px;background:var(--card-accent);opacity:0.85;"></div></div>
        </div>`
    },
    {
      id: 'shop',
      group: 'life',
      styleId: 'brutal',
      styleName: '潮流粗描边风',
      name: '云购商城',
      engName: 'Digital Storefront',
      category: '电商消费',
      icon: '🛍️',
      accent: '#6D5BD0',
      desc: '数码电商与筛选控制台，集中展示复选框组、价格滑块、排序下拉、规格单选与加减步进器。',
      tags: ['复选筛选', '排序下拉', '数量步进器'],
      render: renderShopApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-bar"><span class="mini-dot"></span><span class="mini-dot"></span><span class="mini-dot"></span></div>
          <div class="mini-win-content">
            <div class="mini-sb"><div class="mini-sb-line is-accent"></div><div class="mini-sb-line"></div><div class="mini-sb-line"></div></div>
            <div class="mini-main">
              <div class="mini-grid-2">
                <div class="mini-tile is-on"><div class="mini-pill"></div><div class="mini-bar"></div></div>
                <div class="mini-tile"><div class="mini-pill" style="opacity:0.4;"></div><div class="mini-bar short"></div></div>
                <div class="mini-tile"><div class="mini-bar"></div></div>
                <div class="mini-tile"><div class="mini-bar short"></div></div>
              </div>
            </div>
          </div>
        </div>
        <div class="mini-phone">
          <div class="mini-phone-notch"></div>
          <div class="mini-phone-card"><div class="mini-bar"></div></div>
          <div class="mini-phone-card"><div class="mini-bar short"></div></div>
          <div class="mini-phone-accent" style="margin-top:auto;"></div>
        </div>`
    },
    {
      id: 'health',
      group: 'life',
      styleId: 'organic',
      styleName: '温暖亲和风',
      name: '医康管家',
      engName: 'Health & Appointment',
      category: '医疗健康',
      icon: '🏥',
      accent: '#3F7D63',
      desc: '医疗预约与健康档案软件，重点检验多步向导步骤条、交互日历网格、时段单选（含禁用态）与电子凭条。',
      tags: ['步骤条', '日历选择', '时段禁用态'],
      render: renderHealthApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-bar"><span class="mini-dot"></span><span class="mini-dot"></span><span class="mini-dot"></span></div>
          <div class="mini-win-content">
            <div class="mini-main">
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;">
                <div class="mini-sb-line is-accent" style="height:8px;"></div>
                <div class="mini-sb-line is-accent" style="height:8px;opacity:0.5;"></div>
                <div class="mini-sb-line" style="height:8px;"></div>
              </div>
              <div class="mini-cal">
                <div class="mini-cal-d"></div><div class="mini-cal-d"></div><div class="mini-cal-d is-on"></div><div class="mini-cal-d"></div><div class="mini-cal-d"></div>
                <div class="mini-cal-d"></div><div class="mini-cal-d"></div><div class="mini-cal-d"></div><div class="mini-cal-d"></div><div class="mini-cal-d"></div>
              </div>
            </div>
          </div>
        </div>
        <div class="mini-phone">
          <div class="mini-phone-notch"></div>
          <div class="mini-wallet-card" style="height:36px;padding:5px;"><div class="mini-wallet-num"></div></div>
          <div class="mini-phone-card"><div class="mini-bar"></div></div>
        </div>`
    },
    {
      id: 'iot',
      group: 'life',
      styleId: 'tactile',
      styleName: '触控硬件面板',
      name: '智居物联',
      engName: 'Smart Home Hub',
      category: '智能硬件',
      icon: '🏠',
      accent: '#3B7D7C',
      desc: '智能家居中控面板，集中检验设备状态大卡片、切换开关、环形温控表盘、步进器与亮度滑块。',
      tags: ['大开关卡片', '环形温控', '场景切换'],
      render: renderIotApp,
      previewHtml: `
        <div class="mini-desktop">
          <div class="mini-win-bar"><span class="mini-dot"></span><span class="mini-dot"></span><span class="mini-dot"></span></div>
          <div class="mini-win-content">
            <div class="mini-main">
              <div class="mini-grid-2">
                <div class="mini-tile is-on"><div class="mini-pill"></div><div class="mini-bar"></div></div>
                <div class="mini-tile is-on"><div class="mini-pill"></div><div class="mini-bar short"></div></div>
                <div class="mini-tile"><div class="mini-bar"></div></div>
                <div class="mini-tile is-on"><div class="mini-pill"></div><div class="mini-bar"></div></div>
              </div>
            </div>
          </div>
        </div>
        <div class="mini-phone">
          <div class="mini-phone-notch"></div>
          <div class="mini-grid-2" style="flex:none;height:68px;">
            <div class="mini-tile is-on"></div><div class="mini-tile"></div>
            <div class="mini-tile"></div><div class="mini-tile is-on"></div>
          </div>
          <div class="mini-bar" style="margin-top:4px;"></div>
        </div>`
    }
  );
})();
