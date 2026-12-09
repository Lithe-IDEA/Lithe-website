// 文档里的生成块。Markdown 里单独一行写 @@LITHE_BLOCK_<name>@@，构建时换成由数据生成的内容：
// 网页里换成 HTML，.md 副本和 llms-full.txt 里换成 Markdown。这样文档正文由人写，数字只有一个来源。

import { esc } from '../markdown.mjs';
import { tr, fmt, formatBytes, formatNumber, areaName, matrixStatusLabel, matrixPresentStatuses, MATRIX_STATUS_COLORS, MATRIX_IMPL_ORDER, ui } from '../strings.mjs';
import { benchTable } from './home.mjs';
import { matrixBars, releaseRows, copyButton } from './common.mjs';
import { API_BLOCKS } from './api.mjs';

export const BLOCK_RE = /^@@LITHE_BLOCK_([a-z0-9-]+)@@$/;

const LATENCY_ZH = [
  [/^Open to ready/i, '打开到可用'],
  [/^Go to Definition/i, '跳到定义（首次响应 / 画面稳定）'],
  [/^Hover, excluding/i, '悬浮提示（不含编辑器防抖等待）'],
  [/^Hover/i, '悬浮提示'],
  [/^Find References/i, '查找引用（首次响应 / 画面稳定）'],
  [/^Typing/i, '打字（输入 / 退格）'],
  [/^Peak memory/i, '测试期间峰值内存 / 累计 CPU'],
];

function latencyLabel(lang, label) {
  if (lang !== 'zh') return label;
  return (LATENCY_ZH.find(([re]) => re.test(label)) || [null, label])[1];
}

function latencyCell(lang, cell) {
  if (lang !== 'zh') return cell;
  return cell.replace(/\(~?(\d+) ms wait\)/, (m, n) => `（${m.includes('~') ? '约 ' : ''}${n} ms 等待）`);
}

function mdTable(head, rows) {
  const line = (cells) => `| ${cells.map((c) => String(c).replace(/\|/g, '\\|')).join(' | ')} |`;
  return [line(head), line(head.map(() => '---')), ...rows.map(line)].join('\n');
}

const ASSET_ROWS = [
  ['macArm64', { zh: 'macOS · Apple Silicon（DMG）', en: 'macOS · Apple Silicon (DMG)' }],
  ['macX64', { zh: 'macOS · Intel（DMG）', en: 'macOS · Intel (DMG)' }],
  ['windowsX64', { zh: 'Windows x64 安装程序', en: 'Windows x64 installer' }],
  ['debX64', { zh: 'Linux x64 · .deb', en: 'Linux x64 · .deb' }],
  ['debArm64', { zh: 'Linux arm64 · .deb', en: 'Linux arm64 · .deb' }],
  ['rpmX64', { zh: 'Linux x64 · .rpm', en: 'Linux x64 · .rpm' }],
  ['rpmArm64', { zh: 'Linux arm64 · .rpm', en: 'Linux arm64 · .rpm' }],
  ['tarX64', { zh: 'Linux x64 · .tar.gz', en: 'Linux x64 · .tar.gz' }],
  ['tarArm64', { zh: 'Linux arm64 · .tar.gz', en: 'Linux arm64 · .tar.gz' }],
];

export const BLOCKS = {
  'benchmarks-startup': {
    html: (ctx) => benchTable(ctx, ctx.data.benchmarks),
    md: (ctx) => {
      const b = ctx.data.benchmarks;
      return mdTable(b.startup.headers, b.startup.rows);
    },
  },
  'benchmarks-latency': {
    html: (ctx) => {
      const { lang } = ctx;
      const t = ctx.data.benchmarks.latency;
      const head = t.headers.map((h, i) => (i === 0 ? tr(lang, { zh: '指标', en: h }) : h));
      const li = t.headers.indexOf('Lithe');
      return `<div class="table-wrap bench latency"><table><thead><tr>${head.map((h, i) => `<th${i === li ? ' class="me"' : ''}>${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.rows
        .map((r) => `<tr>${r.map((c, i) => `<td${i === li ? ' class="me"' : ''}>${esc(i === 0 ? latencyLabel(lang, c) : latencyCell(lang, c))}</td>`).join('')}</tr>`)
        .join('')}</tbody></table></div>`;
    },
    md: (ctx) => {
      const t = ctx.data.benchmarks.latency;
      return mdTable(t.headers, t.rows);
    },
  },
  downloads: {
    html: (ctx) => {
      const { lang, data } = ctx;
      const d = data.downloads;
      const rows = ASSET_ROWS.filter(([k]) => d.assets[k])
        .map(([k, label]) => `<tr><td>${esc(tr(lang, label))}</td><td><a href="${esc(d.assets[k].url)}">${esc(d.assets[k].name)}</a></td><td class="num">${esc(formatBytes(d.assets[k].size))}</td></tr>`)
        .join('');
      return `<p class="small muted">${fmt(tr(lang, { zh: '当前稳定版 <b>v{v}</b>，{date} 发布。', en: 'Current stable release: <b>v{v}</b>, published {date}.' }), { v: esc(d.version), date: esc(d.date) })} <a class="link-arrow" href="${esc(d.url)}" target="_blank" rel="noopener">GitHub Release ↗</a></p>
<div class="table-wrap"><table><thead><tr><th>${tr(lang, { zh: '平台', en: 'Platform' })}</th><th>${tr(lang, { zh: '文件', en: 'File' })}</th><th class="num">${tr(lang, { zh: '大小', en: 'Size' })}</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    },
    md: (ctx) => {
      const { lang, data } = ctx;
      const d = data.downloads;
      return [
        fmt(tr(lang, { zh: '当前稳定版 v{v}，{date} 发布：{url}', en: 'Current stable release: v{v}, published {date}: {url}' }), { v: d.version, date: d.date, url: d.url }),
        '',
        mdTable(
          [tr(lang, { zh: '平台', en: 'Platform' }), tr(lang, { zh: '文件', en: 'File' }), tr(lang, { zh: '大小', en: 'Size' })],
          ASSET_ROWS.filter(([k]) => d.assets[k]).map(([k, label]) => [tr(lang, label), `[${d.assets[k].name}](${d.assets[k].url})`, formatBytes(d.assets[k].size)]),
        ),
      ].join('\n');
    },
  },
  'install-commands': {
    html: (ctx) => {
      const c = ctx.data.config.install;
      const cmd = (text) => `<div class="cmd"><span class="p">$</span><code>${esc(text)}</code>${copyButton(ctx, text)}</div>`;
      return cmd(c.homebrew).replace('class="cmd"', 'class="cmd" data-install="homebrew"') + cmd(c.linux).replace('class="cmd"', 'class="cmd" data-install="linux"');
    },
    md: (ctx) => {
      const c = ctx.data.config.install;
      return ['```sh', c.homebrew, '```', '', '```sh', c.linux, '```'].join('\n');
    },
  },
  'install-homebrew': {
    html: (ctx) => `<div class="cmd"><span class="p">$</span><code>${esc(ctx.data.config.install.homebrew)}</code>${copyButton(ctx, ctx.data.config.install.homebrew)}</div>`,
    md: (ctx) => ['```sh', ctx.data.config.install.homebrew, '```'].join('\n'),
  },
  'install-linux': {
    html: (ctx) => `<div class="cmd"><span class="p">$</span><code>${esc(ctx.data.config.install.linux)}</code>${copyButton(ctx, ctx.data.config.install.linux)}</div>`,
    md: (ctx) => ['```sh', ctx.data.config.install.linux, '```'].join('\n'),
  },
  'install-linux-uninstall': {
    html: (ctx) => `<div class="cmd"><span class="p">$</span><code>${esc(ctx.data.config.install.linuxUninstall)}</code>${copyButton(ctx, ctx.data.config.install.linuxUninstall)}</div>`,
    md: (ctx) => ['```sh', ctx.data.config.install.linuxUninstall, '```'].join('\n'),
  },
  'matrix-summary': {
    html: (ctx) => `<div class="card">${matrixBars(ctx)}</div>`,
    md: (ctx) => matrixSummaryMd(ctx),
  },
  'matrix-statuses': {
    html: (ctx) => {
      const { reviewed, sourceText, commitURL, short } = matrixSourceInfo(ctx);
      return `<ul class="status-list">${matrixStatuses(ctx)
        .map((x) => `<li>${statusCell(ctx, x.key)}<span>${esc(x.description)}</span></li>`)
        .join('')}</ul><p class="small dim">${esc(reviewed)} · ${esc(sourceText)} <a href="${esc(commitURL)}" target="_blank" rel="noopener"><code>${esc(short)}</code></a></p>`;
    },
    md: (ctx) => {
      const { reviewed, sourceText, commitURL, short } = matrixSourceInfo(ctx);
      return [...matrixStatuses(ctx).map((x) => `- ${x.icon} **${x.label}**: ${x.description}`), '', `${reviewed} · ${sourceText} [\`${short}\`](${commitURL})`].join('\n');
    },
  },
  matrix: {
    html: (ctx) => matrixTable(ctx),
    md: (ctx) => matrixMd(ctx),
  },
  'release-list': {
    html: (ctx) => `<div class="rel-list">${releaseRows(ctx, ctx.data.releases, ctx.data.releases.length)}</div>`,
    md: (ctx) => ctx.data.releases.map((r) => `- [${r.version}](${ctx.abs(`releases/${r.version}/`)}) (${r.date || ''}): ${r[ctx.lang].summary || ''}`).join('\n'),
  },
};

function statusCell(ctx, status) {
  const { lang, data } = ctx;
  const def = data.matrix.definitions.implementation[status];
  return `<span class="st" data-st="${status}"><i style="background:${MATRIX_STATUS_COLORS[status] || '#3a4558'}"></i>${esc(def?.icon || '')} ${esc(matrixStatusLabel(lang, data.matrix.definitions, 'implementation', status))}</span>`;
}

// 状态说明的中文以 metadata.json 为准；英文在这里补。
const MATRIX_STATUS_DESC_EN = {
  implemented: 'The code and the way into it in the product both exist.',
  partial: 'It exists, but its scope, entry points, platform support or experience don’t fully match yet.',
  missing: 'There isn’t enough of an implementation or a way into it yet.',
  'platform-specific': 'Deliberately belongs to some platforms only; matching it on the others isn’t a goal.',
  unassessed: 'Not checked item by item yet, so it can’t be called implemented or missing.',
};

/** 矩阵数据来源：主仓库 main 上的提交和提交日期。 */
function matrixSourceInfo(ctx) {
  const m = ctx.data.matrix;
  const L = (zh, en) => tr(ctx.lang, { zh, en });
  return {
    reviewed: fmt(L('最后一次逐项盘点：{date}', 'Last reviewed item by item: {date}'), { date: m.lastReviewed }),
    sourceText: fmt(L('数据取自主仓库 main 分支 {date} 的提交', 'Data from the main branch of the main repository, commit of {date}'), { date: m.source.date }),
    commitURL: `https://github.com/${ctx.data.config.repos.lithe}/tree/${m.source.commit}/shared/platform-feature-matrix`,
    short: m.source.commit.slice(0, 7),
  };
}

function matrixStatuses(ctx) {
  const { lang, data } = ctx;
  const m = data.matrix;
  const defs = m.definitions.implementation;
  return MATRIX_IMPL_ORDER.filter((k) => defs[k]).map((k) => ({
    key: k,
    icon: defs[k].icon || '',
    label: matrixStatusLabel(lang, m.definitions, 'implementation', k),
    description: lang === 'en' ? MATRIX_STATUS_DESC_EN[k] || '' : defs[k].description || '',
  }));
}

function matrixSummaryMd(ctx) {
  const { lang, data } = ctx;
  const m = data.matrix;
  return mdTable(
    [tr(lang, { zh: '状态', en: 'Status' }), ...m.platforms.map((p) => p.label)],
    matrixPresentStatuses(m).map((k) => [matrixStatusLabel(lang, m.definitions, 'implementation', k), ...m.platforms.map((p) => m.counts[p.key].implementation[k] || 0)]),
  );
}

function matrixTable(ctx) {
  const { lang, data } = ctx;
  const m = data.matrix;
  const L = (zh, en) => tr(lang, { zh, en });
  const statuses = matrixPresentStatuses(m);
  const filters = `<div class="filters matrix-filters">
  <label class="search"><span class="dim" aria-hidden="true">⌕</span><input id="matrixQuery" type="search" placeholder="${esc(L('筛选能力…', 'Filter capabilities…'))}" aria-label="${esc(L('筛选能力', 'Filter capabilities'))}"></label>
  <select id="matrixStatus" aria-label="${esc(L('按状态筛选', 'Filter by status'))}"><option value="">${L('全部状态', 'All statuses')}</option>${statuses.map((s) => `<option value="${s}">${esc(matrixStatusLabel(lang, m.definitions, 'implementation', s))}</option>`).join('')}</select>
  <select id="matrixPlatform" aria-label="${esc(L('平台', 'Platform'))}"><option value="">${L('任一平台', 'Any platform')}</option>${m.platforms.map((p) => `<option value="${p.key}">${esc(p.label)}</option>`).join('')}</select>
  <span class="dim small" id="matrixCount" data-fmt="${esc(L('{n} 项', '{n} items'))}">${fmt(L('{n} 项', '{n} items'), { n: m.total })}</span>
</div>`;
  const groups = m.areas
    .map((a) => {
      const rows = m.features.filter((f) => f.area === a.name);
      if (!rows.length) return '';
      return `<tbody data-area>
<tr class="area-row"><th colspan="${2 + m.platforms.length}" scope="colgroup">${esc(areaName(lang, a.name))} <span class="dim">${rows.length}</span></th></tr>
${rows
  .map(
    (f) => `<tr data-q="${esc(`${f.area} ${areaName(lang, f.area)} ${f.group || ''} ${f.title}`.toLowerCase())}" data-states="${m.platforms.map((p) => `${p.key}:${f.status[p.key].impl}`).join(' ')}"><td class="dim">${esc(f.group || '')}</td><td>${esc(f.title)}</td>${m.platforms.map((p) => `<td>${statusCell(ctx, f.status[p.key].impl)}</td>`).join('')}</tr>`,
  )
  .join('\n')}
</tbody>`;
    })
    .join('\n');
  const note = lang === 'en' ? `<p class="small dim">${esc(ui(lang, 'enOnlyNote'))}</p>` : '';
  return `${note}${filters}<div class="table-wrap matrix-table"><table><thead><tr><th>${L('分组', 'Group')}</th><th>${L('能力', 'Capability')}</th>${m.platforms.map((p) => `<th>${esc(p.label)}</th>`).join('')}</tr></thead>${groups}</table></div>`;
}

function matrixMd(ctx) {
  const { lang, data } = ctx;
  const m = data.matrix;
  const out = [];
  if (lang === 'en') out.push(ui(lang, 'enOnlyNote'), '');
  for (const a of m.areas) {
    const rows = m.features.filter((f) => f.area === a.name);
    if (!rows.length) continue;
    out.push(`### ${areaName(lang, a.name)}`, '');
    out.push(
      mdTable(
        [tr(lang, { zh: '分组', en: 'Group' }), tr(lang, { zh: '能力', en: 'Capability' }), ...m.platforms.map((p) => p.label)],
        rows.map((f) => [f.group || '', f.title, ...m.platforms.map((p) => matrixStatusLabel(lang, m.definitions, 'implementation', f.status[p.key].impl))]),
      ),
      '',
    );
  }
  return out.join('\n');
}

// 插件 API 的生成块在 api.mjs。api.mjs 经 docs.mjs 又引用本文件，所以只在调用时查表，不在模块加载时合并。
const blockFor = (name) => BLOCKS[name] || API_BLOCKS[name];

/** 把 Markdown 里的生成块换成占位段落，渲染后再换回 HTML；同时给出 Markdown 版本。 */
export function expandBlocks(ctx, md, { allowUnknown = false } = {}) {
  const used = [];
  const lines = md.split('\n');
  let inFence = false;
  const mdOut = [];
  const htmlSrc = [];
  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    const m = !inFence && line.trim().match(BLOCK_RE);
    if (!m) {
      mdOut.push(line);
      htmlSrc.push(line);
      continue;
    }
    const block = blockFor(m[1]);
    if (!block) {
      if (allowUnknown) {
        mdOut.push(line);
        htmlSrc.push(line);
        continue;
      }
      throw new Error(`未知的生成块 ${m[1]}`);
    }
    used.push(m[1]);
    mdOut.push(block.md(ctx));
    htmlSrc.push('', `LITHEBLOCK${used.length - 1}TOKEN`, '');
  }
  return {
    md: mdOut.join('\n'),
    source: htmlSrc.join('\n'),
    // 有的生成块自带标题（toc: true），这些标题也要进右侧目录。
    toc: used.some((name) => blockFor(name).toc),
    fill: (html) => html.replace(/<p>LITHEBLOCK(\d+)TOKEN<\/p>/g, (s, i) => `<div class="gen-block" data-block="${used[Number(i)]}">${blockFor(used[Number(i)]).html(ctx)}</div>`),
  };
}

export { formatNumber };
