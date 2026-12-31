// 所有页面共用的外壳：<head>、导航、页脚、搜索面板和语言提示。
// 链接一律写成相对路径（按页面深度加 ../），这样本地直接打开 dist/ 和部署到任意路径都能用。

import fs from 'node:fs';
import path from 'node:path';
import { esc } from './markdown.mjs';
import { HTML_LANG, LANGS, ui, formatNumber } from './strings.mjs';

const ICON_DIR = new URL('../static/icons/', import.meta.url);
const iconCache = new Map();

/** 读取 static/icons 下的 SVG 内联进页面（需要跟随文字颜色）。 */
export function icon(name, cls = 'ico') {
  if (!iconCache.has(name)) {
    const raw = fs.readFileSync(new URL(`${name}.svg`, ICON_DIR), 'utf8');
    iconCache.set(name, raw.replace(/\s(width|height|stroke-width)="[^"]*"/g, '').trim());
  }
  return iconCache.get(name).replace('<svg ', `<svg class="${cls}" aria-hidden="true" focusable="false" `);
}

/**
 * 一个页面的位置。target 是去掉语言前缀后的站内路径（目录以 / 结尾，首页是空串）。
 * 英文在根目录，中文在 /zh/ 下。
 */
export function makeContext({ lang, target, data, file, absoluteRoot = false }) {
  const dir = (lang === 'zh' ? 'zh/' : '') + target;
  const depth = file ? dir.split('/').filter(Boolean).length - 1 : dir.split('/').filter(Boolean).length;
  // 404.html 会被 GitHub Pages 用在任意路径上，相对路径算不准，只能从站点根开始写。
  const root = absoluteRoot ? '/' : '../'.repeat(Math.max(0, depth));
  return {
    lang,
    target,
    otherTarget: target === '404.html' ? '' : target,
    data,
    root,
    /** 同语言的站内链接。 */
    url: (t = '', l = lang) => root + (l === 'zh' ? 'zh/' : '') + t,
    /** static/ 下的资源。 */
    asset: (f) => `${root}static/${f}`,
    /** 绝对地址，用于 canonical、hreflang、RSS 和 sitemap。 */
    abs: (t = '', l = lang) => absoluteURL(data.config.baseURL, l, t),
  };
}

export function absoluteURL(baseURL, lang, target) {
  return `${baseURL.replace(/\/$/, '')}/${lang === 'zh' ? 'zh/' : ''}${target}`;
}

export function outputPath(lang, target) {
  const dir = (lang === 'zh' ? 'zh/' : '') + target;
  return dir.endsWith('/') || dir === '' ? path.join(dir, 'index.html') : dir;
}

const NAV = [
  { key: 'docs', target: 'docs/install/', label: 'navDocs' },
  { key: 'plugins', target: 'plugins/', label: 'navPlugins' },
  { key: 'performance', target: 'performance/', label: 'navPerformance' },
  { key: 'releases', target: 'releases/', label: 'navReleases' },
  { key: 'community', target: 'community/', label: 'navCommunity' },
];

function nav(ctx, active) {
  const { lang, data } = ctx;
  const other = lang === 'zh' ? 'en' : 'zh';
  const repo = `https://github.com/${data.config.repos.lithe}`;
  return `<a class="skip" href="#main">${ui(lang, 'skip')}</a>
<header class="nav">
  <div class="wrap">
    <a class="brand" href="${ctx.url('')}"><img src="${ctx.asset('icon.png')}" alt="" width="28" height="28">Lithe</a>
    <nav class="nav-links" id="navLinks" aria-label="${esc(ui(lang, 'menu'))}">
      ${NAV.map((n) => `<a href="${ctx.url(n.target)}"${n.key === active ? ' class="on" aria-current="page"' : ''}>${ui(lang, n.label)}</a>`).join('\n      ')}
    </nav>
    <div class="nav-right">
      <button class="kbd-hint" type="button" data-palette aria-label="${esc(ui(lang, 'search'))}">${ui(lang, 'search')} <kbd data-mod>⌘</kbd><kbd>K</kbd></button>
      <a class="pill stars" href="${repo}" target="_blank" rel="noopener" aria-label="${esc(ui(lang, 'stars'))}">${icon('github')}<b>${formatNumber(lang, data.community.repos[0].stars)}</b></a>
      <label class="theme-picker" hidden title="${ui(lang, 'theme')}">
        <select id="theme" aria-label="${ui(lang, 'theme')}">
          <option value="system">${ui(lang, 'themeSystem')}</option>
          <option value="light">${ui(lang, 'themeLight')}</option>
          <option value="dark">${ui(lang, 'themeDark')}</option>
        </select>
      </label>
      <a class="lang-link" href="${ctx.url(ctx.otherTarget, other)}" hreflang="${HTML_LANG[other]}" lang="${HTML_LANG[other]}" data-lang-switch="${other}">${ui(lang, 'langSwitch')}</a>
      <a class="btn btn-primary btn-sm nav-dl" href="${ctx.url('')}#download">${ui(lang, 'download')}</a>
      <button class="menu-btn" type="button" aria-controls="navLinks" aria-expanded="false" aria-label="${esc(ui(lang, 'menu'))}"><span></span><span></span></button>
    </div>
  </div>
</header>`;
}

function footer(ctx) {
  const { lang, data } = ctx;
  const c = data.config;
  const repo = `https://github.com/${c.repos.lithe}`;
  const store = `https://github.com/${c.repos.store}`;
  const site = `https://github.com/${c.repos.website}`;
  const ext = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
  return `<footer>
  <div class="wrap fgrid">
    <div>
      <a class="brand" href="${ctx.url('')}"><img src="${ctx.asset('icon.png')}" alt="" width="28" height="28">Lithe</a>
      <p class="muted" style="margin:12px 0 4px">${ui(lang, 'tagline')}</p>
      <p style="margin:0">${ui(lang, 'footLicense')} · ${ui(lang, 'footBuilt', { date: data.builtOn })}</p>
      <div class="social">
        <a href="${repo}" target="_blank" rel="noopener" aria-label="GitHub" title="GitHub">${icon('github')}</a>
        <a href="${esc(c.community.qq)}" target="_blank" rel="noopener" aria-label="${esc(ui(lang, 'footQQ'))}" title="${esc(ui(lang, 'footQQ'))}">${icon('qq', 'ico ico-color')}</a>
        <a href="${esc(c.community.wechat)}" target="_blank" rel="noopener" aria-label="${esc(ui(lang, 'footWeChat'))}" title="${esc(ui(lang, 'footWeChat'))}">${icon('wechat')}</a>
      </div>
    </div>
    <div>
      <h4>${ui(lang, 'footProduct')}</h4>
      <a href="${ctx.url('')}#download">${ui(lang, 'download')}</a>
      <a href="${ctx.url('plugins/')}">${ui(lang, 'navPlugins')}</a>
      <a href="${ctx.url('performance/')}">${ui(lang, 'navPerformance')}</a>
      <a href="${ctx.url('releases/')}">${ui(lang, 'navReleases')}</a>
      <a href="${ctx.url('docs/matrix/')}">${lang === 'zh' ? '功能矩阵' : 'Feature matrix'}</a>
    </div>
    <div>
      <h4>${ui(lang, 'footDocs')}</h4>
      ${(data.footerDocs || []).map((d) => `<a href="${ctx.url(`docs/${d.id}/`)}">${esc(d.title[lang])}</a>`).join('\n      ')}
    </div>
    <div>
      <h4>${ui(lang, 'footCommunity')}</h4>
      <a href="${ctx.url('community/')}">${ui(lang, 'commGroups')}</a>
      <a href="${ctx.url('contributors/')}">${ui(lang, 'commContributors')}</a>
      <a href="${ctx.url('sponsors/')}">${ui(lang, 'commSponsors')}</a>
      ${ext(repo, 'GitHub')}
      ${ext(c.links.issues, ui(lang, 'footFeedback'))}
      ${ext(store, 'Lithe Store')}
      ${ext(site, ui(lang, 'footSource'))}
    </div>
    <div>
      <h4>${ui(lang, 'footAI')}</h4>
      <a href="${ctx.root}llms.txt">llms.txt</a>
      <a href="${ctx.root}llms-full.txt">llms-full.txt</a>
      <a href="${ctx.url('releases/feed.xml')}">${ui(lang, 'rss')}</a>
    </div>
  </div>
</footer>`;
}

function palette(ctx) {
  const { lang } = ctx;
  return `<div class="pal-back" id="palBack" hidden>
  <div class="pal" role="dialog" aria-modal="true" aria-label="${esc(ui(lang, 'search'))}">
    <div class="pal-tabs" role="tablist">
      <span data-tab="all" class="on">${ui(lang, 'palAll')}</span><span data-tab="doc">${ui(lang, 'palDocs')}</span><span data-tab="performance">${ui(lang, 'navPerformance')}</span><span data-tab="plugin">${ui(lang, 'palPlugins')}</span><span data-tab="act">${ui(lang, 'palActions')}</span>
    </div>
    <input id="palIn" type="search" autocomplete="off" spellcheck="false" placeholder="${esc(ui(lang, 'searchPlaceholder'))}" aria-label="${esc(ui(lang, 'search'))}">
    <div class="pal-list" id="palList" role="listbox"></div>
    <div class="pal-foot"><span><kbd>↑</kbd><kbd>↓</kbd> ${ui(lang, 'palNavigate')}</span><span><kbd>↵</kbd> ${ui(lang, 'palOpen')}</span><span><kbd>Tab</kbd> ${ui(lang, 'palSwitch')}</span><span><kbd>Esc</kbd> ${ui(lang, 'palClose')}</span></div>
  </div>
</div>`;
}

/** 页面里给 site.js 用的文案和数据，放在一个 JSON 里，避免脚本里再写一份翻译。 */
function clientStrings(ctx) {
  const { lang, data } = ctx;
  const other = lang === 'zh' ? 'en' : 'zh';
  const keys = ['copy', 'copied', 'copyFailed', 'palEmpty', 'palLoading', 'palGc', 'palDocs', 'navPerformance', 'palPlugins', 'palActions', 'actDownload', 'actPerformance', 'actScan', 'actMatrix', 'actFeedback'];
  const strings = Object.fromEntries(keys.map((k) => [k, ui(lang, k)]));
  // 语言提示条是给“浏览器偏好另一种语言”的人看的，所以用另一种语言写。
  for (const k of ['langBanner', 'langBannerGo', 'langBannerClose']) strings[k] = ui(other, k);
  return {
    lang,
    strings,
    links: {
      download: `${ctx.url('')}#download`,
      performance: ctx.url('performance/'),
      scan: `${ctx.url('plugins/')}#scan`,
      matrix: ctx.url('docs/matrix/'),
      feedback: data.config.links.issues,
      search: `${ctx.root}search-${lang}.json`,
      other: ctx.url(ctx.otherTarget, other),
    },
  };
}

export function renderPage(ctx, { title, description, body, active, bodyClass = '', head = '', noindex = false, alternates = true }) {
  const { lang, data } = ctx;
  const fullTitle = title ? `${title} · Lithe` : `Lithe · ${ui(lang, 'tagline')}`;
  const desc = description || ui(lang, 'tagline');
  const canonical = ctx.abs(ctx.target);
  const alt = alternates
    ? LANGS.map((l) => `<link rel="alternate" hreflang="${HTML_LANG[l]}" href="${ctx.abs(ctx.target, l)}">`).join('\n') +
      `\n<link rel="alternate" hreflang="x-default" href="${ctx.abs(ctx.target, 'en')}">`
    : '';
  return `<!doctype html>
<html lang="${HTML_LANG[lang]}" data-root="${ctx.root}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#0a0e16">
<script>
  // Apply the saved choice before the stylesheet paints the page.
  (() => {
    let theme;
    try { theme = localStorage.getItem('lithe.theme'); } catch {}
    const root = document.documentElement;
    if (theme === 'light' || theme === 'dark') root.dataset.theme = theme;
  })();
</script>
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}
${alt}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Lithe">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${data.config.baseURL.replace(/\/$/, '')}/static/icon.png">
<link rel="icon" type="image/png" href="${ctx.asset('icon.png')}">
<link rel="alternate" type="application/rss+xml" title="Lithe ${esc(ui(lang, 'navReleases'))}" href="${ctx.abs('releases/feed.xml')}">
<link rel="stylesheet" href="${ctx.asset('style.css')}?v=${data.assetVersion}">
${head}
</head>
<body class="${bodyClass}">
${nav(ctx, active)}
<main id="main">
${body}
</main>
${footer(ctx)}
${palette(ctx)}
<div class="tip" id="tip" role="tooltip"></div>
<script type="application/json" id="siteData">${jsonForScript(clientStrings(ctx))}</script>
<script src="${ctx.asset('site.js')}?v=${data.assetVersion}" defer></script>
</body>
</html>
`;
}

/** 放进 <script type="application/json"> 的 JSON，转义掉能提前结束标签的字符。 */
export function jsonForScript(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}

/** 16:10 的 Mac 窗口截图；static/screenshots/ 下没有这张图时画占位框。 */
export function screenshot(ctx, name, alt, placeholder) {
  const has = ctx.data.screenshots?.has(name);
  if (has) {
    return `<div class="shot"><img src="${ctx.asset(`screenshots/${name}`)}" alt="${esc(alt)}" width="1600" height="1000" loading="lazy" decoding="async"></div>`;
  }
  return `<div class="shot ph" role="img" aria-label="${esc(alt)}"><div class="ph-bar"><i></i><i></i><i></i></div><div class="ph-body">${esc(placeholder)}</div></div>`;
}
