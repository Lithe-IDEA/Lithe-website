// 插件列表页和插件详情页。数据全部来自 Lithe-store 的索引、推荐规则和各插件仓库的 Release。

import { esc } from '../markdown.mjs';
import { tr, fmt, CATEGORIES, CATEGORY_ORDER, PLATFORMS, OS_FAMILIES, formatNumber } from '../strings.mjs';
import { jsonForScript } from '../layout.mjs';
import { pluginCard, pluginIcon, pluginPath, platformName, copyButton, dateText, authorChip } from './common.mjs';

// 和桌面端 plugin_recommendations.go 保持一致：扫描深度、条目上限、跳过的目录。
export const SCANNER = {
  depth: 3,
  limit: 4000,
  ignored: ['.cache', '.git', '.gradle', '.hg', '.idea', '.lithe', '.next', '.nuxt', '.svn', '.venv', '.vscode', '__pycache__', 'bin', 'build', 'dist', 'node_modules', 'obj', 'out', 'target', 'vendor', 'venv'],
};

function installSteps(ctx, p) {
  const L = (zh, en) => tr(ctx.lang, { zh, en });
  return `<ol class="steps-list">
  <li>${L('还没装 Lithe？先', 'No Lithe yet?')} <a class="link-arrow" href="${ctx.url('')}#download">${L('下载 Lithe', 'Download Lithe')}</a>${L('。', ' first.')}</li>
  <li>${L('在 Lithe 里打开 <b>设置 → 插件 → 插件市场</b>。', 'In Lithe, open <b>Settings → Plugins → Marketplace</b>.')}</li>
  <li>${fmt(L('搜索 <b>{name}</b>，点“安装”。Lithe 会校验下载包的 SHA-256。出现审查提示时，核对权限和程序后再安装。', 'Search for <b>{name}</b> and click Install. Lithe checks the download’s SHA-256. If prompted, review the permissions and programs before installing.'), { name: esc(p.name) })}</li>
</ol>`;
}

export function renderPlugins(ctx) {
  const { lang, data } = ctx;
  const L = (zh, en) => tr(lang, { zh, en });
  const P = data.store.plugins;
  const counts = {};
  for (const p of P) counts[p.category] = (counts[p.category] || 0) + 1;
  const latestDate = P.map((p) => p.latest.date || '').sort().pop();

  const rules = data.store.recommendations.map((r) => {
    const p = P.find((x) => x.id === r.pluginID);
    return { id: r.pluginID, name: p.name, version: p.latest.version, icon: p.icon, url: ctx.url(pluginPath(p)), markers: r.markers, extensions: r.extensions };
  });
  const chips = [...new Set(rules.flatMap((r) => [...r.markers, ...r.extensions.map((e) => `*.${e}`)]))];

  const hero = `<section class="first page-hero">
  <div class="wrap">
    <div class="eyebrow">Lithe Store</div>
    <h1>${L('给 Lithe 装上<br><span class="grad-text">你需要的那部分。</span>', 'Add the parts<br><span class="grad-text">you actually need.</span>')}</h1>
    <p class="lead">${L('为项目添加语言支持、构建工具、调试器和 AI Agent。也可以换用社区提供的终端。', 'Add language support, build tools, debuggers and AI agents for your project, or switch to a community terminal plugin.')}</p>
    <div class="btn-row">
      <span class="pill">${fmt(L('<b>{n}</b> 个插件', '<b>{n}</b> plugins'), { n: P.length })}</span>
      <span class="pill">${fmt(L('<b>{n}</b> 个 AI Agent', '<b>{n}</b> AI agents'), { n: counts.agent || 0 })}</span>
      <span class="pill">${fmt(L('<b>{n}</b> 个语言插件', '<b>{n}</b> language plugins'), { n: counts.lang || 0 })}</span>
      ${latestDate ? `<span class="pill">${fmt(L('最近更新 <b>{d}</b>', 'Last update <b>{d}</b>'), { d: esc(dateText(ctx, latestDate)) })}</span>` : ''}
      <a class="link-arrow" href="${ctx.url('docs/plugins-manage/')}">${L('管理插件和内置模块 →', 'Manage plugins and bundled modules →')}</a>
    </div>
  </div>
</section>`;

  const scan = `<section id="scan" class="tight">
  <div class="wrap">
    <div class="scanner">
      <div class="scan-in">
        <h2 class="h3">${L('我的项目该装什么？', 'What should my project use?')}</h2>
        <p class="muted small">${L('选一个项目文件夹。页面只在你的浏览器里看文件名，不读取文件内容，也不上传。Lithe 打开项目时用的是同一套规则。', 'Pick a project folder. This page only looks at file names in your browser; it reads no file contents and uploads nothing. Lithe uses the same rules when you open a project.')}</p>
        <label class="drop" id="drop" tabindex="0">
          <input type="file" id="dirInput" webkitdirectory directory multiple hidden>
          <b>${L('选择项目文件夹', 'Choose a project folder')}</b>
          <span class="dim">${L('或把文件夹拖到这里', 'or drop a folder here')}</span>
        </label>
        <p class="dim small" style="margin:14px 0 6px">${L('或者点几个文件试试：', 'Or try a few files:')}</p>
        <div class="markers" id="markers">${chips.map((c) => `<button type="button" class="marker" data-m="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join('')}</div>
      </div>
      <div class="scan-out" aria-live="polite">
        <div class="card-head"><h3>${L('推荐安装', 'Recommended')}</h3><span class="dim small" id="scanInfo">${L('还没选项目', 'No project yet')}</span></div>
        <div id="recs"><p class="dim small">${L('点左边的文件名试试。', 'Click a file name on the left to try it.')}</p></div>
      </div>
    </div>
    <script type="application/json" id="scanData">${jsonForScript({
      rules,
      scanner: SCANNER,
      strings: {
        none: L('还没选项目', 'No project yet'),
        picked: L('选了 {n} 个文件', '{n} files selected'),
        scanned: L('看了 {n} 个条目', 'Looked at {n} entries'),
        limited: L('（已到 {n} 条上限，和 Lithe 一致）', ' (hit the {n}-entry limit, same as Lithe)'),
        hint: L('点左边的文件名试试。', 'Click a file name on the left to try it.'),
        empty: L('没有匹配的推荐。可以在下方按名称搜索插件。', 'No recommendations for these files. Search for a plugin by name below.'),
        marker: L('找到 {m}', 'Found {m}'),
        ext: L('有 .{e} 文件', 'Has .{e} files'),
        reading: L('正在读取文件名…', 'Reading file names…'),
      },
    })}</script>
  </div>
</section>`;

  const catTabs = [`<button type="button" class="tab on" data-cat="" aria-pressed="true">${L('全部', 'All')}<span class="cnt">${P.length}</span></button>`]
    .concat(CATEGORY_ORDER.filter((k) => counts[k]).map((k) => `<button type="button" class="tab" data-cat="${k}" aria-pressed="false">${tr(lang, CATEGORIES[k])}<span class="cnt">${counts[k]}</span></button>`))
    .join('');

  const list = `<section id="all">
  <div class="wrap">
    <div class="filters">
      <label class="search"><span class="dim" aria-hidden="true">⌕</span><input id="pluginQuery" type="search" placeholder="${esc(L('搜索插件名、语言、工具…', 'Search by name, language or tool…'))}" aria-label="${esc(L('搜索插件', 'Search plugins'))}"></label>
      <div class="seg" id="platFilter" role="group" aria-label="${esc(L('平台', 'Platform'))}"><button type="button" class="on" data-os="" aria-pressed="true">${L('全部平台', 'All platforms')}</button>${OS_FAMILIES.map((o) => `<button type="button" data-os="${o.key}" aria-pressed="false">${o.label}</button>`).join('')}</div>
      <div class="seg" id="sortFilter" role="group" aria-label="${esc(L('排序', 'Sort'))}"><button type="button" class="on" data-sort="date" aria-pressed="true">${L('最近更新', 'Recently updated')}</button><button type="button" data-sort="dl" aria-pressed="false">${L('下载最多', 'Most downloaded')}</button><button type="button" data-sort="name" aria-pressed="false">${L('名称', 'Name')}</button></div>
    </div>
    <div class="tabs" id="catFilter">${catTabs}</div>
    <div class="pgrid" id="pluginGrid">${P.map((p) => pluginCard(ctx, p)).join('')}</div>
    <p class="dim empty" id="pluginEmpty" hidden>${L('没有符合条件的插件。', 'No plugins match.')} <a class="link-arrow" href="#publish">${L('要不要自己写一个？', 'Why not write one?')}</a></p>
  </div>
</section>`;

  const publish = `<section id="publish">
  <div class="wrap">
    <div class="sec-head"><div class="eyebrow">${L('写插件', 'Write a plugin')}</div><h2>${L('把你的工具接进 Lithe。', 'Bring your tools to Lithe.')}</h2>
      <p class="lead">${L('插件后端可以用 Rust、Go、Node 或 Java 写，四种语言都有官方 SDK 和示例。', 'Write the backend in Rust, Go, Node or Java. Each has an official SDK and examples.')}</p></div>
    <div class="grid four">
      <div class="card"><div class="eyebrow">1</div><h3>${L('照指南写插件', 'Follow the guide')}</h3><p class="muted small">${L('契约、SDK 和教程都在 Lithe Core 仓库的 shared/plugins。', 'The contract, SDKs and tutorials live in shared/plugins in the Lithe Core repository.')}</p></div>
      <div class="card"><div class="eyebrow">2</div><h3>${L('发 GitHub Release', 'Publish a GitHub release')}</h3><p class="muted small">${L('改好 plugin.json 里的版本，打包 zip，发到你仓库的 Release。', 'Bump the version in plugin.json, package a zip and attach it to a release in your repository.')}</p></div>
      <div class="card"><div class="eyebrow">3</div><h3>${L('收录进 Store', 'Get listed in the Store')}</h3><p class="muted small">${L('提交 PR 申请进入主索引，或给符合条件的仓库添加 lithe-idea 主题，先以“未审核”状态上架。', 'Open a pull request for the main index, or add the lithe-idea topic to an eligible repository for an unreviewed listing.')}</p></div>
      <div class="card"><div class="eyebrow">4</div><h3>${L('安装和更新', 'Installs and updates')}</h3><p class="muted small">${L('Lithe 校验安装包的 SHA-256。权限或程序有变时，用户需要重新确认。未审核插件需手动更新。', 'Lithe checks each download’s SHA-256 and asks for approval when permissions or programs change. Unreviewed plugins require manual updates.')}</p></div>
    </div>
    <div class="btn-row" style="margin-top:22px"><a class="link-arrow" href="${ctx.url('docs/plugins-dev/')}">${L('插件开发 →', 'Plugin development →')}</a><a class="link-arrow" href="${ctx.url('docs/plugins-native-view/')}">Native View →</a><a class="link-arrow" href="${ctx.url('docs/plugins-publish/')}">${L('发布流程 →', 'Publishing →')}</a></div>
  </div>
</section>`;

  return {
    title: L('插件', 'Plugins'),
    description: fmt(L('Lithe Store 里的 {n} 个插件：AI Agent、语言、构建、调试和版本控制。按你的项目推荐该装哪些。', '{n} plugins in the Lithe Store: AI agents, languages, build tools, debuggers and version control. Get recommendations for your project.'), { n: P.length }),
    active: 'plugins',
    bodyClass: 'plugins-page',
    body: [hero, scan, list, publish].join('\n'),
  };
}

/** 能力版本只显示大于 0 的；为 0 的折叠成“N 项基础能力”。 */
function requiresText(ctx, requires) {
  const L = (zh, en) => tr(ctx.lang, { zh, en });
  const entries = Object.entries(requires || {});
  if (!entries.length) return '';
  const raised = entries.filter(([, v]) => Number(v) > 0);
  const base = entries.filter(([, v]) => !(Number(v) > 0));
  const parts = raised.map(([k, v]) => `<code>${esc(k)} ${esc(String(v))}</code>`);
  if (base.length) {
    parts.push(`<span class="dim" data-tip="${esc(base.map(([k, v]) => `${k} ${v}`).join(', '))}">${fmt(L('{n} 项基础能力', '{n} base capabilities'), { n: base.length })}</span>`);
  }
  return parts.join(' ');
}

export function renderPlugin(ctx, p) {
  const { lang, data } = ctx;
  const L = (zh, en) => tr(lang, { zh, en });
  const cfg = data.config;
  const v = p.latest;
  const readme = p.readme ? (lang === 'zh' && p.readme.zh ? p.readme.zh : p.readme.en) : null;
  const related = data.store.plugins.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 3);
  const deepLink = `lithe://plugins/${p.id}`;

  const versions = p.versions
    .map((ver, i) => {
      const req = requiresText(ctx, ver.requires);
      return `<div class="ver-row"${i >= 5 ? ' data-extra hidden' : ''}>
  <div class="ver-head"><b>v${esc(ver.version)}</b>${i === 0 ? `<span class="badge">${L('最新', 'Latest')}</span>` : ''}<span class="dim">${esc(ver.date || '')}</span>${ver.releaseURL ? `<a class="dim" href="${esc(ver.releaseURL)}" target="_blank" rel="noopener">GitHub Release ↗</a>` : ''}</div>
  ${req ? `<div class="small muted">${L('需要宿主能力：', 'Requires host capabilities: ')}${req}</div>` : ''}
  ${ver.notes ? `<details class="notes"><summary>${L('更新说明', 'Release notes')}</summary><div class="prose">${ver.notes}</div></details>` : ''}
</div>`;
    })
    .join('\n');

  const platRows = Object.keys(PLATFORMS)
    .map((k) => `<li class="${p.platforms.includes(k) ? '' : 'off'}"><span>${p.platforms.includes(k) ? '✓' : '—'}</span>${esc(platformName(lang, k))}</li>`)
    .join('');

  const body = `<section class="first page-hero tight">
  <div class="wrap">
    <nav class="crumbs" aria-label="${esc(L('位置', 'Breadcrumb'))}"><a href="${ctx.url('plugins/')}">${L('插件', 'Plugins')}</a><span>/</span><span>${esc(tr(lang, CATEGORIES[p.category]))}</span></nav>
    <div class="pd-head">
      ${pluginIcon(p, 'picon big')}
      <div class="pd-title">
        <h1>${esc(p.name)}</h1>
        <p class="muted">${[p.author && esc(p.author), `v${esc(v.version)}`, v.date && esc(dateText(ctx, v.date)), p.license && esc(p.license)].filter(Boolean).join(' · ')}</p>
        <p class="lead">${esc(p.description[lang])}</p>
      </div>
      <div class="pd-actions">
        ${cfg.deepLink ? `<a class="btn btn-primary" href="${esc(deepLink)}">${L('在 Lithe 中打开', 'Open in Lithe')}</a>` : `<a class="btn btn-primary" href="#install">${L('如何安装', 'How to install')}</a>`}
        <a class="btn btn-ghost" href="${esc(p.repository)}" target="_blank" rel="noopener">${L('源码仓库', 'Source')} ↗</a>
      </div>
    </div>
  </div>
</section>
<section class="tight">
  <div class="wrap pd-grid">
    <div class="pd-main">
      <div class="card install-box" id="install">
        <div class="card-head"><h2 class="h3">${L('安装', 'Install')}</h2><span class="small dim">${L('插件 ID', 'Plugin ID')} <code>${esc(p.id)}</code> ${copyButton(ctx, p.id)}</span></div>
        ${installSteps(ctx, p)}
        ${p.tags.includes('terminal') ? `<p class="small">${L('从 Lithe 0.9.0 起，可以同时启用多个终端插件，在终端标签栏 + 旁的菜单中切换。', 'In Lithe 0.9.0 and later, keep multiple terminal plugins enabled and switch from the menu beside + in the terminal tab bar.')} <a class="link-arrow" href="${ctx.url('docs/terminal/')}">${L('切换默认终端 →', 'Change the default terminal →')}</a></p>` : ''}
      </div>
      <article class="prose readme">${readme ? readme.html : `<p class="dim">${L('这个插件的仓库还没有 README。', 'This plugin’s repository has no README yet.')}</p>`}</article>
      ${p.readme ? `<p class="small dim"><a href="${esc(p.readme.url)}" target="_blank" rel="noopener">${L('在 GitHub 上查看 README ↗', 'View the README on GitHub ↗')}</a></p>` : ''}
      <h2 class="h3" id="versions" style="margin-top:40px">${L('版本历史', 'Version history')}</h2>
      <div class="versions">${versions}</div>
      ${p.versions.length > 5 ? `<button type="button" class="btn btn-ghost btn-sm" data-show-extra>${fmt(L('显示全部 {n} 个版本', 'Show all {n} versions'), { n: p.versions.length })}</button>` : ''}
    </div>
    <aside class="pd-aside">
      <div class="card">
        <dl class="kv">
          <dt>${L('版本', 'Version')}</dt><dd>v${esc(v.version)}</dd>
          ${v.date ? `<dt>${L('更新于', 'Updated')}</dt><dd>${esc(v.date)}</dd>` : ''}
          ${p.license ? `<dt>${L('许可证', 'License')}</dt><dd>${esc(p.license)}</dd>` : ''}
          <dt>${L('作者', 'Author')}</dt><dd>${authorChip(p, 'author author-lg')}</dd>
          <dt>${L('星数', 'Stars')}</dt><dd><a class="link-arrow" href="${esc(p.repository)}" target="_blank" rel="noopener">★ ${formatNumber(lang, p.stars)}</a></dd>
          ${p.downloads == null ? '' : `<dt>${L('下载量', 'Downloads')}</dt><dd>${formatNumber(lang, p.downloads)}</dd>`}
          <dt>${L('插件 ID', 'Plugin ID')}</dt><dd><code class="wrap-any">${esc(p.id)}</code></dd>
          ${p.tags.length ? `<dt>${L('标签', 'Tags')}</dt><dd>${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join(' ')}</dd>` : ''}
        </dl>
      </div>
      <div class="card"><h3 class="h4">${L('平台', 'Platforms')}</h3><ul class="plat-list">${platRows}</ul></div>
      <div class="card"><h3 class="h4">${L('安全', 'Safety')}</h3><ul class="plain small muted">
        <li>${L('下载包按 Store 索引里的 SHA-256 校验。', 'Downloads are checked against the SHA-256 in the Store index.')}</li>
        <li>${L('权限或程序变更时需要重新确认。', 'Changes to permissions or programs require your approval.')}</li>
        <li>${L('源码公开，Store 收录记录在 GitHub 上可查。', 'The source is public, and Store listings are tracked on GitHub.')}</li>
      </ul></div>
      ${related.length ? `<div class="card"><h3 class="h4">${fmt(L('同类插件', 'More {cat}'), { cat: tr(lang, CATEGORIES[p.category]).toLowerCase() })}</h3>${related.map((r) => `<a class="mini-plugin" href="${ctx.url(pluginPath(r))}">${pluginIcon(r, 'picon sm')}<span><b>${esc(r.name)}</b><span class="dim small">v${esc(r.latest.version)}</span></span></a>`).join('')}</div>` : ''}
    </aside>
  </div>
</section>`;

  return {
    title: p.name,
    description: p.description[lang] || p.description.en,
    active: 'plugins',
    bodyClass: 'plugin-page',
    body,
  };
}

export function pluginsMarkdown(ctx) {
  const { lang, data } = ctx;
  const L = (zh, en) => tr(lang, { zh, en });
  const lines = [`# ${L('Lithe 插件', 'Lithe plugins')}`, '', fmt(L('Lithe Store 共 {n} 个插件。', 'The Lithe Store lists {n} plugins.'), { n: data.store.plugins.length }), ''];
  for (const k of CATEGORY_ORDER) {
    const list = data.store.plugins.filter((p) => p.category === k);
    if (!list.length) continue;
    lines.push(`## ${tr(lang, CATEGORIES[k])}`, '');
    for (const p of list) lines.push(`- [${p.name}](${ctx.abs(pluginPath(p))}) v${p.latest.version}: ${p.description[lang]}`);
    lines.push('');
  }
  return lines.join('\n');
}

export function pluginMarkdown(ctx, p) {
  const { lang } = ctx;
  const L = (zh, en) => tr(lang, { zh, en });
  const md = p.readme ? (lang === 'zh' && p.readme.zh ? p.readme.zh.md : p.readme.en.md) : '';
  return [
    `# ${p.name}`,
    '',
    p.description[lang],
    '',
    `- ${L('插件 ID', 'Plugin ID')}: \`${p.id}\``,
    `- ${L('最新版本', 'Latest version')}: ${p.latest.version}${p.latest.date ? ` (${p.latest.date})` : ''}`,
    `- ${L('源码', 'Source')}: ${p.repository}`,
    `- ${L('平台', 'Platforms')}: ${p.platforms.join(', ')}`,
    '',
    md,
  ].join('\n');
}

export { formatNumber };
