// 官网的全部交互。没有依赖，没有构建步骤；页面不跑脚本时内容也完整可读。
// 文案全部来自页面里的 #siteData / #scanData / #dlData，脚本里不写翻译。

(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const readJSON = (id) => {
    const el = document.getElementById(id);
    if (!el) return null;
    try {
      return JSON.parse(el.textContent);
    } catch {
      return null;
    }
  };
  const fmt = (s, vars) => String(s).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  // 「换JDK」「配置Maven」也能找到中英文之间留有空格的标题。
  const searchTerms = (query) => query.toLowerCase().match(/\p{Script=Han}+|[^\s\p{Script=Han}]+/gu) || [];
  const byName = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
  const press = (buttons, on, attr = 'aria-pressed') => {
    for (const b of buttons) {
      b.classList.toggle('on', b === on);
      b.setAttribute(attr, b === on ? 'true' : 'false');
    }
  };

  const site = readJSON('siteData') || { strings: {}, links: {} };
  const S = site.strings || {};
  const ROOT = document.documentElement.dataset.root || './';
  const rootURL = new URL(ROOT, location.href);

  function platform() {
    const p = (navigator.userAgentData?.platform || navigator.platform || '').toLowerCase();
    const ua = navigator.userAgent.toLowerCase();
    if (/iphone|ipad|android/.test(ua)) return 'other';
    if (/mac/.test(p) || /mac os x/.test(ua)) return 'mac';
    if (/win/.test(p) || /windows/.test(ua)) return 'win';
    if (/linux|x11/.test(p) || /linux/.test(ua)) return 'linux';
    return 'other';
  }
  const OS = platform();

  /* ---------- 修饰键：非 Mac 显示 Ctrl ---------- */
  if (OS !== 'mac') for (const k of $$('kbd[data-mod]')) k.textContent = 'Ctrl';

  // Keep arrows and labels visible while reading a screenshot at a larger size.
  const viewer = $('.shot-viewer');
  if (viewer?.showModal) {
    const scroll = $('.shot-scroll', viewer);
    const picture = $('.doc-shot', viewer);
    for (const link of $$('.prose a.doc-shot')) {
      link.setAttribute('aria-haspopup', 'dialog');
      link.addEventListener('click', (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        const bounds = link.getBoundingClientRect();
        const pin = $('.pin', link);
        const x = event.detail ? (event.clientX - bounds.left) / bounds.width : pin.offsetLeft / bounds.width;
        const y = event.detail ? (event.clientY - bounds.top) / bounds.height : pin.offsetTop / bounds.height;
        $('#shot-title', viewer).textContent = $('img', link).alt;
        $('.shot-tools a', viewer).href = link.href;
        picture.replaceChildren(...Array.from(link.children, (child) => child.cloneNode(true)));
        viewer.showModal();
        scroll.scrollLeft = x * picture.offsetWidth - scroll.clientWidth / 2;
        scroll.scrollTop = y * picture.offsetHeight - scroll.clientHeight / 2;
      });
    }
    $('button', viewer).addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', (event) => {
      if (event.target === viewer) viewer.close();
    });
    viewer.addEventListener('close', () => picture.replaceChildren());
  }

  /* ---------- 复制 ---------- */
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      ta.remove();
      return ok;
    }
  }
  function flash(btn, ok) {
    if (!btn.dataset.label) btn.dataset.label = btn.textContent;
    btn.textContent = ok ? S.copied : S.copyFailed;
    btn.classList.toggle('done', ok);
    clearTimeout(btn._t);
    btn._t = setTimeout(() => {
      btn.textContent = btn.dataset.label;
      btn.classList.remove('done');
    }, 1400);
  }
  document.addEventListener('click', async (e) => {
    const c = e.target.closest('[data-copy]');
    if (c) {
      e.preventDefault();
      flash(c, await copyText(c.dataset.copy));
      return;
    }
    const md = e.target.closest('[data-copy-md]');
    if (md) {
      e.preventDefault();
      try {
        const res = await fetch(md.dataset.copyMd);
        if (!res.ok) throw new Error(String(res.status));
        flash(md, await copyText(await res.text()));
      } catch {
        flash(md, false);
      }
    }
  });

  /* ---------- 悬停提示 ---------- */
  const tip = $('#tip');
  if (tip) {
    let owner = null;
    const show = (el) => {
      owner = el;
      tip.textContent = el.dataset.tip;
      tip.classList.add('on');
      const r = el.getBoundingClientRect();
      const w = tip.offsetWidth;
      const h = tip.offsetHeight;
      const left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left + r.width / 2 - w / 2));
      const top = r.top - h - 8 < 8 ? r.bottom + 8 : r.top - h - 8;
      tip.style.left = `${left}px`;
      tip.style.top = `${top}px`;
    };
    const hide = (el) => {
      if (owner === el) {
        owner = null;
        tip.classList.remove('on');
      }
    };
    document.addEventListener('mouseover', (e) => {
      const el = e.target.closest('[data-tip]');
      if (el && el !== owner) show(el);
    });
    document.addEventListener('mouseout', (e) => {
      const el = e.target.closest('[data-tip]');
      if (el && !el.contains(e.relatedTarget)) hide(el);
    });
    document.addEventListener('focusin', (e) => {
      const el = e.target.closest('[data-tip]');
      if (el) show(el);
    });
    document.addEventListener('focusout', (e) => {
      const el = e.target.closest('[data-tip]');
      if (el) hide(el);
    });
    window.addEventListener('scroll', () => owner && hide(owner), { passive: true });
  }

  /* ---------- 窄屏菜单 ---------- */
  const menuBtn = $('.menu-btn');
  const navLinks = $('#navLinks');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const open = !navLinks.classList.contains('open');
      navLinks.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const store = {
    get: (k) => {
      try {
        return localStorage.getItem(k);
      } catch {
        return null;
      }
    },
    set: (k, v) => {
      try {
        localStorage.setItem(k, v);
      } catch {
        /* 隐私模式下不记也没关系 */
      }
    },
  };

  /* ---------- 网站主题 ---------- */
  const theme = $('#theme');
  if (theme) {
    const root = document.documentElement;
    const system = matchMedia('(prefers-color-scheme: dark)');
    const browserColor = $('meta[name="theme-color"]');
    function applyTheme(value) {
      theme.value = value === 'light' || value === 'dark' ? value : 'system';
      if (theme.value === 'system') delete root.dataset.theme;
      else root.dataset.theme = theme.value;
      // WebKit can report a transparent body while a background tab is changing theme.
      const dark = theme.value === 'system' ? system.matches : theme.value === 'dark';
      browserColor.content = dark ? '#0a0e16' : '#ffffff';
    }
    applyTheme(root.dataset.theme);
    theme.parentElement.hidden = false;
    theme.addEventListener('change', () => {
      applyTheme(theme.value);
      store.set('lithe.theme', theme.value);
    });
    system.addEventListener('change', () => applyTheme(theme.value));
    window.addEventListener('storage', (event) => {
      if (event.key === 'lithe.theme' || event.key === null) applyTheme(event.newValue);
    });
  }

  /* ---------- 语言 ---------- */
  const LANG_KEY = 'lithe.lang';
  const otherLang = site.lang === 'zh' ? 'en' : 'zh';
  for (const a of $$('[data-lang-switch]')) a.addEventListener('click', () => store.set(LANG_KEY, otherLang));

  // 404 页两种语言都在页面里，按地址是不是 /zh/ 开头决定显示哪一种。
  const nf = $$('.nf[data-nf]');
  if (nf.length) {
    const zh = location.pathname.startsWith(`${rootURL.pathname}zh/`);
    for (const el of nf) el.hidden = (el.dataset.nf === 'zh') !== zh;
    if (zh) document.documentElement.lang = 'zh-CN';
  }

  // 浏览器首选另一种语言、用户也没选过当前语言时，在导航下面提示一次。
  (function langBanner() {
    if (nf.length || !site.links?.other || !site.lang) return;
    const saved = store.get(LANG_KEY);
    if (saved === site.lang) return;
    const first = (navigator.languages?.[0] || navigator.language || '').toLowerCase();
    const prefersOther = first.startsWith('zh') !== (site.lang === 'zh');
    if (!prefersOther && saved !== otherLang) return;
    const bar = document.createElement('div');
    bar.className = 'lang-banner';
    bar.lang = otherLang === 'zh' ? 'zh-CN' : 'en';
    bar.innerHTML = `<div class="wrap"><span>${esc(S.langBanner)}</span><a href="${esc(site.links.other)}">${esc(S.langBannerGo)}</a><button type="button" aria-label="${esc(S.langBannerClose)}" title="${esc(S.langBannerClose)}">×</button></div>`;
    bar.querySelector('a').addEventListener('click', () => store.set(LANG_KEY, otherLang));
    bar.querySelector('button').addEventListener('click', () => {
      store.set(LANG_KEY, site.lang);
      bar.remove();
    });
    $('.nav')?.after(bar);
  })();

  /* ---------- 搜索面板（双击 Shift 或 ⌘K） ---------- */
  const palBack = $('#palBack');
  if (palBack) {
    const input = $('#palIn');
    const list = $('#palList');
    const tabs = $$('.pal-tabs [data-tab]', palBack);
    const KIND = { doc: S.palDocs, performance: S.navPerformance, plugin: S.palPlugins, act: S.palActions };
    const actions = [
      { k: 'act', t: S.actDownload, u: site.links.download, w: 'download install brew 下载 安装' },
      { k: 'act', t: S.actPerformance, u: site.links.performance, w: 'startup performance benchmark 启动 性能 测试' },
      { k: 'act', t: S.actScan, u: site.links.scan, w: 'recommend scan project plugin 推荐 扫描 项目 插件' },
      { k: 'act', t: S.actMatrix, u: site.links.matrix, w: 'matrix feature platform windows macos linux 功能 矩阵 平台' },
      { k: 'act', t: S.actFeedback, u: site.links.feedback, w: 'issue bug feedback github 反馈 问题', ext: true },
    ];
    let index = null;
    let loading = null;
    let tab = 'all';
    let items = [];
    let sel = 0;
    let lastFocus = null;

    const load = () => {
      if (!loading) {
        loading = fetch(site.links.search)
          .then((r) => (r.ok ? r.json() : []))
          .catch(() => [])
          .then((entries) => {
            index = entries.map((x) => ({ ...x, u: new URL(x.u, rootURL).href }));
            if (!palBack.hidden) render();
          });
      }
      return loading;
    };

    const norm = (s) => String(s || '').toLowerCase();
    function score(item, words) {
      const t = norm(item.t);
      const d = norm(item.d);
      const w = norm(item.w);
      let total = 0;
      for (const word of words) {
        let s = 0;
        if (t.startsWith(word)) s = 8;
        else if (t.includes(word)) s = 5;
        else if (d.includes(word)) s = 2;
        else if (w.includes(word)) s = 1;
        if (!s) return 0;
        total += s;
      }
      return total;
    }

    function render() {
      const q = input.value.trim();
      const words = searchTerms(q);
      // 程序员彩蛋：输入 gc 或 System.gc()。
      if (/^(system\.)?gc(\(\))?;?$/i.test(q)) {
        items = [];
        list.innerHTML = `<div class="pal-msg">${esc(S.palGc)}</div>`;
        return;
      }
      const pool = (index || []).concat(actions).filter((x) => tab === 'all' || x.k === tab);
      if (words.length) {
        items = pool
          .map((x) => ({ x, s: score(x, words) }))
          .filter((r) => r.s > 0)
          .sort((a, b) => b.s - a.s)
          .slice(0, 50)
          .map((r) => r.x);
      } else if (tab === 'all') {
        items = actions.concat((index || []).filter((x) => x.k === 'doc').slice(0, 8));
      } else {
        items = pool.slice(0, 50);
      }
      if (!items.length) {
        list.innerHTML = `<div class="pal-msg">${esc(!index && tab !== 'act' ? S.palLoading : fmt(S.palEmpty, { q }))}</div>`;
        input.removeAttribute('aria-activedescendant');
        return;
      }
      sel = Math.min(sel, items.length - 1);
      list.innerHTML = items
        .map(
          (x, i) =>
            `<a class="pal-item${i === sel ? ' sel' : ''}" role="option" id="pal-${i}" aria-selected="${i === sel}" href="${esc(x.u)}"${x.ext ? ' target="_blank" rel="noopener"' : ''} data-i="${i}"><span class="pt">${esc(x.t)}</span>${x.d ? `<span class="pd">${esc(x.d)}</span>` : ''}<span class="k">${esc(KIND[x.k] || '')}</span></a>`,
        )
        .join('');
      input.setAttribute('aria-activedescendant', `pal-${sel}`);
    }

    function select(next) {
      if (!items.length) return;
      sel = (next + items.length) % items.length;
      for (const el of $$('.pal-item', list)) {
        const on = Number(el.dataset.i) === sel;
        el.classList.toggle('sel', on);
        el.setAttribute('aria-selected', on ? 'true' : 'false');
        if (on) el.scrollIntoView({ block: 'nearest' });
      }
      input.setAttribute('aria-activedescendant', `pal-${sel}`);
    }

    function setTab(next) {
      tab = next;
      sel = 0;
      for (const t of tabs) t.classList.toggle('on', t.dataset.tab === tab);
      render();
    }

    function open() {
      if (!palBack.hidden) return;
      lastFocus = document.activeElement;
      palBack.hidden = false;
      palBack.classList.add('open');
      document.body.classList.add('pal-open');
      input.value = '';
      setTab('all');
      input.focus();
      load();
    }
    function close() {
      if (palBack.hidden) return;
      palBack.hidden = true;
      palBack.classList.remove('open');
      document.body.classList.remove('pal-open');
      lastFocus?.focus?.();
    }
    function go(i) {
      const x = items[i];
      if (!x) return;
      close();
      if (x.ext) window.open(x.u, '_blank', 'noopener');
      else location.href = x.u;
    }

    input.addEventListener('input', () => {
      sel = 0;
      render();
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        select(sel + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        select(sel - 1);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        go(sel);
      } else if (e.key === 'Tab') {
        e.preventDefault();
        const i = tabs.findIndex((t) => t.dataset.tab === tab);
        setTab(tabs[(i + (e.shiftKey ? -1 : 1) + tabs.length) % tabs.length].dataset.tab);
      }
    });
    list.addEventListener('mousemove', (e) => {
      const el = e.target.closest('.pal-item');
      if (el && Number(el.dataset.i) !== sel) select(Number(el.dataset.i));
    });
    list.addEventListener('click', (e) => {
      const el = e.target.closest('.pal-item');
      if (!el || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      go(Number(el.dataset.i));
    });
    for (const t of tabs) t.addEventListener('click', () => setTab(t.dataset.tab));
    palBack.addEventListener('mousedown', (e) => {
      if (e.target === palBack) close();
    });
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-palette]')) {
        e.preventDefault();
        open();
      }
    });

    // 双击 Shift：两次单独按下的 Shift 间隔不超过 350 毫秒，中间没有按别的键。
    let lastShift = 0;
    let shiftClean = false;
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (palBack.hidden) open();
        else close();
        return;
      }
      if (e.key === 'Escape' && !palBack.hidden) {
        e.preventDefault();
        close();
        return;
      }
      shiftClean = e.key === 'Shift' && !e.repeat;
      if (e.key !== 'Shift') lastShift = 0;
    });
    document.addEventListener('keyup', (e) => {
      if (e.key !== 'Shift' || !shiftClean) return;
      const now = performance.now();
      if (now - lastShift < 350) {
        lastShift = 0;
        open();
      } else {
        lastShift = now;
      }
    });
  }

  /* ---------- 首页：下载 ---------- */
  // CPU 架构：Chromium 系浏览器用用户代理提示（Client Hints）拿到真实架构；Linux 的 UA 自带 x86_64 / aarch64。
  // Safari 和 Firefox 在 Mac 上一律报 Intel，分不出 Apple Silicon，所以这里返回空串，交给 dlData 的 fallback。
  async function cpuArch() {
    try {
      const h = await navigator.userAgentData?.getHighEntropyValues?.(['architecture', 'bitness']);
      if (h?.architecture === 'arm') return 'arm64';
      if (h?.architecture === 'x86' && h.bitness !== '32') return 'x64';
    } catch {
      // 浏览器拒绝提供提示时退回 UA。
    }
    const ua = navigator.userAgent.toLowerCase();
    if (OS === 'mac') return '';
    if (/aarch64|arm64/.test(ua)) return 'arm64';
    if (/x86_64|x64|amd64|win64|wow64/.test(ua)) return 'x64';
    return '';
  }

  const dl = readJSON('dlData');
  if (dl) {
    const tabs = $$('#osTabs [data-os]');
    const cmds = $$('#install-cmd [data-cmd]');
    const selectOS = (key) => {
      const btn = tabs.find((b) => b.dataset.os === key);
      if (!btn) return;
      press(tabs, btn, 'aria-selected');
      for (const c of cmds) c.hidden = c.dataset.cmd !== key;
    };
    for (const b of tabs) b.addEventListener('click', () => selectOS(b.dataset.os));
    const main = $('#dlMain');
    const note = $('#dlNote');
    // 和 home.mjs 的 noteHTML 拼法一致：说明 · 其他架构或格式的链接 · 版本号。
    const renderPick = (pick) => {
      main.textContent = pick.label;
      main.href = pick.href;
      const version = note.dataset.version ? [`v${esc(note.dataset.version)}`] : [];
      const alts = (pick.alts || []).map((x) => `<a class="link-arrow" href="${esc(x.href)}">${esc(x.label)}</a>`);
      note.innerHTML = [esc(pick.note), ...alts, ...version].join(' · ');
    };
    const byOS = dl[OS];
    if (byOS && main && note) {
      renderPick(byOS[byOS.fallback]);
      selectOS(OS);
      cpuArch().then((arch) => {
        if (arch && byOS[arch]) renderPick(byOS[arch]);
      });
    }
  }

  /* ---------- 首页和性能页共用按实验分组的指标 ---------- */
  for (const chart of $$('.comparison')) {
    const select = $('select', chart);
    const bars = $$('[data-measure]', chart);
    select.hidden = false;
    select.addEventListener('change', () => {
      for (const panel of bars) panel.hidden = panel.dataset.measure !== select.value;
    });
  }

  // 无脚本时所有文章顺次可读。切换语言、浏览器前进后退和搜索结果都定位到同一篇实验。
  const reports = $$('.experiment');
  if (reports.length) {
    function safeFragment(hash) {
      try {
        return decodeURIComponent(hash);
      } catch {
        return hash;
      }
    }
    function showReport() {
      // defer 脚本执行时浏览器可能尚未设置 :target。按片段直接匹配文章或章节。
      const hash = location.hash.slice(1);
      const target = document.getElementById(safeFragment(hash));
      const current = target?.closest('.experiment') || (hash === 'reports' && reports.find((r) => !r.hidden)) || reports[0];
      const reveal = current.hidden;
      for (const report of reports) report.hidden = report !== current;
      for (const toc of $$('[data-report-toc]')) toc.hidden = toc.dataset.reportToc !== current.id;
      for (const link of $$('[data-report-link]')) {
        if (link.dataset.reportLink === current.id) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      }
      for (const link of $$('[data-lang-switch], .lang-banner a')) link.hash = current.id;
      if (reveal && target) {
        target.scrollIntoView();
        current.focus({ preventScroll: true });
      }
    }
    showReport();
    window.addEventListener('hashchange', showReport);
  }

  /* ---------- 首页：AI 步骤与功能导览 ---------- */
  function linkedPanels(buttonSel, panelSel, attr) {
    const buttons = $$(buttonSel);
    const panels = $$(panelSel);
    for (const b of buttons) {
      b.addEventListener('click', () => {
        press(buttons, b, attr);
        for (const p of panels) p.hidden = p.dataset.i !== b.dataset.i;
      });
    }
  }
  linkedPanels('#aiSteps .step', '.ai-shot', 'aria-pressed');
  linkedPanels('#tourTabs .tab', '.tour', 'aria-selected');

  /* ---------- 插件页：筛选 ---------- */
  const grid = $('#pluginGrid');
  if (grid) {
    const cards = $$('.pcard', grid);
    const query = $('#pluginQuery');
    const platBtns = $$('#platFilter [data-os]');
    const sortBtns = $$('#sortFilter [data-sort]');
    const catBtns = $$('#catFilter [data-cat]');
    const empty = $('#pluginEmpty');
    const state = { q: '', os: '', cat: '', sort: 'date' };
    const apply = () => {
      const words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
      let shown = 0;
      for (const c of cards) {
        const ok =
          (!state.cat || c.dataset.cat === state.cat) &&
          (!state.os || c.dataset.os.split(' ').includes(state.os)) &&
          words.every((w) => c.dataset.search.includes(w));
        c.hidden = !ok;
        if (ok) shown++;
      }
      if (empty) empty.hidden = shown > 0;
    };
    const sort = () => {
      const by =
        state.sort === 'name'
          ? (a, b) => a.dataset.name.localeCompare(b.dataset.name)
          : state.sort === 'dl'
            ? (a, b) => Number(b.dataset.dl) - Number(a.dataset.dl) || a.dataset.name.localeCompare(b.dataset.name)
            : (a, b) => b.dataset.date.localeCompare(a.dataset.date) || a.dataset.name.localeCompare(b.dataset.name);
      for (const c of cards.slice().sort(by)) grid.appendChild(c);
    };
    query?.addEventListener('input', () => {
      state.q = query.value.trim();
      apply();
    });
    for (const b of platBtns)
      b.addEventListener('click', () => {
        press(platBtns, b);
        state.os = b.dataset.os;
        apply();
      });
    for (const b of catBtns)
      b.addEventListener('click', () => {
        press(catBtns, b);
        state.cat = b.dataset.cat;
        apply();
      });
    for (const b of sortBtns)
      b.addEventListener('click', () => {
        press(sortBtns, b);
        state.sort = b.dataset.sort;
        sort();
      });
  }

  /* ---------- 插件详情：更早的版本 ---------- */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-show-extra]');
    if (!b) return;
    for (const el of $$('[data-extra]')) el.hidden = false;
    b.remove();
  });

  /* ---------- 插件页：按项目推荐 ---------- */
  const scan = readJSON('scanData');
  if (scan) {
    const T = scan.strings;
    const MAX_DEPTH = scan.scanner.depth;
    const MAX_ENTRIES = scan.scanner.limit;
    const IGNORED = new Set(scan.scanner.ignored);
    const drop = $('#drop');
    const dirInput = $('#dirInput');
    const info = $('#scanInfo');
    const recs = $('#recs');
    const chips = $$('#markers .marker');

    // 和 Core 的匹配规则一致：标记文件按文件名精确匹配；扩展名取最后一个点之后、转小写，点前后都不能为空。
    const baseName = (p) => p.slice(Math.max(p.lastIndexOf('/'), p.lastIndexOf('\\')) + 1);
    const extOf = (name) => {
      const i = name.lastIndexOf('.');
      return i > 0 && i < name.length - 1 ? name.slice(i + 1).toLowerCase() : '';
    };

    // 有标记文件命中的排在前面，其余按插件名排序。
    function recommend(paths) {
      const names = new Set();
      const exts = new Set();
      for (const p of paths) {
        const n = baseName(p);
        names.add(n);
        const e = extOf(n);
        if (e) exts.add(e);
      }
      return scan.rules
        .map((r) => ({ r, markers: r.markers.filter((m) => names.has(m)), exts: r.extensions.filter((e) => exts.has(e)) }))
        .filter((x) => x.markers.length || x.exts.length)
        .sort((a, b) => (b.markers.length > 0) - (a.markers.length > 0) || byName(a.r.name, b.r.name));
    }

    function show(paths, infoText) {
      info.textContent = infoText;
      const found = recommend(paths);
      if (!found.length) {
        recs.innerHTML = `<p class="dim small">${esc(paths.length ? T.empty : T.hint)}</p>`;
        return;
      }
      recs.innerHTML = found
        .map(({ r, markers, exts }) => {
          const why = [...markers.map((m) => fmt(T.marker, { m })), ...exts.map((e) => fmt(T.ext, { e }))].join(' · ');
          return `<a class="rec" href="${esc(r.url)}"><span class="picon">${r.icon ? `<img src="${esc(r.icon)}" alt="" loading="lazy">` : ''}</span><span class="rec-body"><span><b>${esc(r.name)}</b> <span class="dim small">v${esc(r.version)}</span></span><span class="why">${esc(why)}</span></span></a>`;
        })
        .join('');
    }

    // 点文件名试试：*.java 这类芯片代表“有这种扩展名的文件”。
    const picked = new Set();
    const clearChips = () => {
      picked.clear();
      for (const c of chips) {
        c.classList.remove('on');
        c.setAttribute('aria-pressed', 'false');
      }
    };
    for (const chip of chips) {
      chip.addEventListener('click', () => {
        const m = chip.dataset.m;
        if (picked.has(m)) picked.delete(m);
        else picked.add(m);
        chip.classList.toggle('on', picked.has(m));
        chip.setAttribute('aria-pressed', picked.has(m) ? 'true' : 'false');
        const paths = [...picked].map((x) => (x.startsWith('*.') ? `example${x.slice(1)}` : x));
        show(paths, picked.size ? fmt(T.picked, { n: picked.size }) : T.none);
      });
    }
    const scannedText = (visited) => fmt(T.scanned, { n: visited }) + (visited >= MAX_ENTRIES ? fmt(T.limited, { n: MAX_ENTRIES }) : '');

    // 按桌面端 scanWorkspaceRecommendationFiles 的顺序走目录：广度优先，每层按名字排序，
    // 每个条目都计入上限（包括被跳过的目录），忽略名单里的目录不进入，深度到上限的目录不再展开。
    // readDir(node) 返回 [{name, dir, node}]，文件夹选择框和拖放各有一种实现。
    async function walk(rootNode, readDir) {
      const queue = [{ node: rootNode, rel: '', depth: 0 }];
      const files = [];
      let visited = 0;
      while (queue.length && visited < MAX_ENTRIES) {
        const item = queue.shift();
        let entries;
        try {
          entries = await readDir(item.node);
        } catch {
          continue;
        }
        entries.sort((a, b) => byName(a.name, b.name));
        for (const entry of entries) {
          if (visited >= MAX_ENTRIES) break;
          visited++;
          const rel = item.rel ? `${item.rel}/${entry.name}` : entry.name;
          if (entry.dir) {
            if (!IGNORED.has(entry.name) && item.depth < MAX_DEPTH) queue.push({ node: entry.node, rel, depth: item.depth + 1 });
            continue;
          }
          files.push(rel);
        }
      }
      return { files, visited };
    }

    // 文件夹选择框只给出文件列表，先还原成目录树。浏览器不列出空目录，
    // 所以空目录不计入条目数；只有空目录多到碰上限时，结果才会和 Lithe 略有不同。
    function treeFromFileList(fileList) {
      const root = new Map();
      for (const f of fileList) {
        const parts = (f.webkitRelativePath || f.name).split('/').filter(Boolean);
        if (parts.length > 1) parts.shift(); // 第一段是所选文件夹本身
        let dir = root;
        for (let i = 0; i < parts.length - 1; i++) {
          let next = dir.get(parts[i]);
          if (!(next instanceof Map)) {
            next = new Map();
            dir.set(parts[i], next);
          }
          dir = next;
        }
        const leaf = parts[parts.length - 1];
        if (!dir.has(leaf)) dir.set(leaf, true);
      }
      return root;
    }
    const readMap = async (map) => [...map].map(([name, v]) => ({ name, dir: v instanceof Map, node: v }));

    // 拖放用 File System Entry API 一层一层读；readEntries 每次只返回一部分，要读到空为止。
    const toItem = (e) => ({ name: e.name, dir: e.isDirectory, node: e });
    const readEntryDir = (node) => {
      if (Array.isArray(node)) return Promise.resolve(node.map(toItem));
      return new Promise((resolve, reject) => {
        const reader = node.createReader();
        const all = [];
        const next = () =>
          reader.readEntries((batch) => {
            if (!batch.length) resolve(all.map(toItem));
            else {
              all.push(...batch);
              next();
            }
          }, reject);
        next();
      });
    };

    async function scanFrom(rootNode, readDir) {
      clearChips();
      info.textContent = T.reading;
      const { files, visited } = await walk(rootNode, readDir);
      show(files, scannedText(visited));
    }

    dirInput?.addEventListener('change', () => {
      if (!dirInput.files?.length) return;
      scanFrom(treeFromFileList(dirInput.files), readMap);
      dirInput.value = '';
    });
    if (drop) {
      drop.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          dirInput?.click();
        }
      });
      drop.addEventListener('dragover', (e) => {
        e.preventDefault();
        drop.classList.add('over');
      });
      drop.addEventListener('dragleave', () => drop.classList.remove('over'));
      drop.addEventListener('drop', (e) => {
        e.preventDefault();
        drop.classList.remove('over');
        const entries = Array.from(e.dataTransfer?.items || [])
          .map((it) => it.webkitGetAsEntry?.())
          .filter(Boolean);
        if (!entries.length) return;
        // 拖进一个文件夹就把它当项目根目录；拖进几个文件时，把它们当成根目录下的条目。
        scanFrom(entries.length === 1 && entries[0].isDirectory ? entries[0] : entries, readEntryDir);
      });
    }
  }

  /* ---------- 功能矩阵筛选 ---------- */
  const mq = $('#matrixQuery');
  if (mq) {
    const status = $('#matrixStatus');
    const plat = $('#matrixPlatform');
    const count = $('#matrixCount');
    const bodies = $$('tbody[data-area]');
    const apply = () => {
      const words = mq.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const st = status?.value || '';
      const p = plat?.value || '';
      let n = 0;
      for (const body of bodies) {
        let any = false;
        for (const row of $$('tr[data-q]', body)) {
          // data-states 形如“macos:implemented windows:partial linux:partial”，平台由矩阵数据决定。
          const tokens = (row.dataset.states || '').split(' ');
          const statusOK = !st || (p ? tokens.includes(`${p}:${st}`) : tokens.some((t) => t.endsWith(`:${st}`)));
          const ok = statusOK && words.every((w) => row.dataset.q.includes(w));
          row.hidden = !ok;
          if (ok) {
            any = true;
            n++;
          }
        }
        body.hidden = !any;
      }
      if (count?.dataset.fmt) count.textContent = fmt(count.dataset.fmt, { n });
    };
    mq.addEventListener('input', apply);
    status?.addEventListener('change', apply);
    plat?.addEventListener('change', apply);
  }

  /* ---------- 插件 API 筛选 ---------- */
  const aq = $('#apiQuery');
  if (aq) {
    const status = $('#apiStatus');
    const count = $('#apiCount');
    const empty = $('#apiEmpty');
    const groups = $$('.api-group');
    const apply = () => {
      const words = aq.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const st = status?.value || '';
      let n = 0;
      for (const group of groups) {
        let any = false;
        for (const card of $$('.api-card', group)) {
          const ok = (!st || card.dataset.status === st) && words.every((w) => card.dataset.q.includes(w));
          card.hidden = !ok;
          if (ok) {
            any = true;
            n++;
          }
        }
        group.hidden = !any;
      }
      if (count?.dataset.fmt) count.textContent = fmt(count.dataset.fmt, { n });
      if (empty) empty.hidden = n > 0;
    };
    aq.addEventListener('input', apply);
    status?.addEventListener('change', apply);
  }

  /* ---------- 贡献者筛选 ---------- */
  const pq = $('#peopleQuery');
  if (pq) {
    const people = $$('#peopleGrid .person');
    const count = $('#peopleCount');
    const empty = $('#peopleEmpty');
    pq.addEventListener('input', () => {
      const q = pq.value.trim().toLowerCase().replace(/^@/, '');
      let n = 0;
      for (const p of people) {
        const ok = !q || p.dataset.login.includes(q);
        p.hidden = !ok;
        if (ok) n++;
      }
      if (count?.dataset.fmt) count.textContent = fmt(count.dataset.fmt, { n });
      if (empty) empty.hidden = n > 0;
    });
  }

  /* ---------- 文档侧栏筛选 ---------- */
  const docFilter = $('#docFilter');
  if (docFilter) {
    const groups = $$('.dside .grp-wrap');
    const current = $('.dside a.on');
    const sidebar = $('#docSidebar');
    const menu = $('.doc-menu');
    function revealCurrentPage() {
      if (current && current.offsetTop + current.offsetHeight > sidebar.clientHeight) {
        sidebar.scrollTop = current.offsetTop - sidebar.clientHeight / 2;
      }
    }
    revealCurrentPage();
    menu.hidden = false;
    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') === 'false';
      menu.setAttribute('aria-expanded', String(open));
      if (open) revealCurrentPage();
    });
    docFilter.addEventListener('input', () => {
      const words = searchTerms(docFilter.value);
      sidebar.scrollTop = 0;
      for (const g of groups) {
        let any = false;
        const group = $('.grp', g).textContent.toLowerCase();
        for (const a of $$('a', g)) {
          const title = `${a.dataset.parent || ''} ${a.textContent}`.toLowerCase();
          const ok = words.every((w) => group.includes(w) || title.includes(w));
          a.hidden = !ok;
          if (ok) any = true;
        }
        g.hidden = !any;
      }
      if (!words.length) revealCurrentPage();
    });
  }
})();
