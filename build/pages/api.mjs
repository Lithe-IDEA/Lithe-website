// 插件 API-01–45。文档页“插件 API”里放三个生成块（状态说明、分组列表、上限），每个 API 另有一页详情，
// 地址是 docs/plugin-api/api-NN/。数据来自 data.pluginAPI（插件 API 总表 + API 实施计划的分组）。
// 总表单元格里的 Markdown 原样渲染，相对链接换成这个版本固定的提交上的 GitHub 地址，所以链接永远指向
// 和当前发布版本一致的契约文字。

import { esc, renderMarkdown, stripMd } from '../markdown.mjs';
import { tr, fmt, ui } from '../strings.mjs';
import { API_STATUSES } from '../data.mjs';
import { sidebar, stripTags } from './docs.mjs';

export const API_DOC_ID = 'plugin-api';
export const apiTarget = (api) => `docs/${API_DOC_ID}/${api.slug}/`;

const L = (lang, zh, en) => (lang === 'zh' ? zh : en);
const statusDef = (key) => API_STATUSES.find((s) => s.key === key);
const statusLabel = (lang, key) => statusDef(key)[lang];

/** 总表所在目录在 GitHub 上的地址（固定提交）。相对链接都按它解析。 */
function catalogURL(ctx) {
  const { pluginAPI, config } = ctx.data;
  return `https://github.com/${config.repos.core}/blob/${pluginAPI.coreCommit}/${pluginAPI.catalogPath}`;
}

function absLink(ctx) {
  const base = catalogURL(ctx);
  return (u) => {
    if (!u || /^[a-z][a-z0-9+.-]*:/i.test(u)) return u;
    return new URL(u, base).href;
  };
}

const isEmpty = (md) => !md || /^[—–-]?$/.test(md.trim());

/** 一个总表单元格渲染成行内 HTML；外部链接在新标签页打开。 */
function cellHTML(ctx, md) {
  if (isEmpty(md)) return '';
  const link = absLink(ctx);
  const { html } = renderMarkdown(md, { link, image: link });
  return html
    .replace(/^\s*<p>([\s\S]*)<\/p>\s*$/, '$1')
    .replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener"');
}

/** 单元格给 .md 副本用：相对链接换成绝对地址。 */
function cellMd(ctx, md) {
  if (isEmpty(md)) return '';
  const link = absLink(ctx);
  return md.replace(/\]\(([^)\s]+)\)/g, (m, u) => `](${link(u)})`);
}

/**
 * 总表里“现在能用”等长单元格用分号串起好几件事。按顶层分号拆开：括号、方括号和代码里的分号不拆，
 * 分号以外的原文不改。拆出不到三段或总长不长时仍当一段。
 */
function clauses(md) {
  if (isEmpty(md) || md.length < 240) return [md];
  const parts = [];
  let depth = 0;
  let code = false;
  let start = 0;
  for (let i = 0; i < md.length; i++) {
    const c = md[i];
    if (c === '`') code = !code;
    if (code) continue;
    if ('(（['.includes(c)) depth++;
    else if (')）]'.includes(c)) depth = Math.max(0, depth - 1);
    else if ((c === ';' || c === '；') && depth === 0) {
      parts.push(md.slice(start, i).trim());
      start = i + 1;
    }
  }
  parts.push(md.slice(start).trim());
  const kept = parts.filter(Boolean);
  return kept.length >= 3 ? kept : [md];
}

/** 一段总表文字给详情页用：长的拆成列表，短的一段。 */
function proseHTML(ctx, md) {
  const list = clauses(md);
  if (list.length === 1) return `<p>${cellHTML(ctx, md)}</p>`;
  return `<ul class="api-clauses">${list.map((c) => `<li>${cellHTML(ctx, c)}</li>`).join('')}</ul>`;
}

function proseMd(ctx, md) {
  const list = clauses(md);
  if (list.length === 1) return cellMd(ctx, md);
  return list.map((c) => `- ${cellMd(ctx, c)}`).join('\n');
}

/** 卡片上的一句话说明：能用的 API 写现在能用什么，计划中的写打算提供什么。 */
function summary(lang, api) {
  const md = api.planned ? api.plan[lang] : api.now[lang];
  return isEmpty(md) ? '' : stripMd(md).replace(/\s+/g, ' ');
}

function statusChip(lang, key) {
  return `<span class="api-st st-${key}"><i aria-hidden="true"></i>${esc(statusLabel(lang, key))}</span>`;
}

const methodCount = (lang, api) => {
  const n = api.methods.length;
  const m = api.notifications.length;
  const parts = [];
  if (n) parts.push(fmt(L(lang, '{n} 个方法', n === 1 ? '{n} method' : '{n} methods'), { n }));
  if (m) parts.push(fmt(L(lang, '{n} 个通知', m === 1 ? '{n} notification' : '{n} notifications'), { n: m }));
  return parts.join(L(lang, '，', ', '));
};

const groupAnchor = (g) => `group-${g.key.replace(/\./g, '-')}`;

/* ------------------------------------------------------------------ 列表页的生成块 */

function counts(ctx) {
  const by = Object.fromEntries(API_STATUSES.map((s) => [s.key, 0]));
  for (const a of ctx.data.pluginAPI.apis) by[a.status]++;
  return by;
}

export const API_BLOCKS = {
  'plugin-api-statuses': {
    html: (ctx) => {
      const { lang } = ctx;
      const by = counts(ctx);
      const meaning = ctx.data.pluginAPI.statusMeaning[lang];
      return `<ul class="status-list api-status-list" id="api-statuses">${API_STATUSES.filter((s) => by[s.key] || meaning[s.key])
        .map((s) => `<li><span>${statusChip(lang, s.key)}<span class="api-n">${by[s.key]}</span></span><span>${esc(stripMd(meaning[s.key] || ''))}</span></li>`)
        .join('')}</ul>`;
    },
    md: (ctx) => {
      const { lang } = ctx;
      const by = counts(ctx);
      const meaning = ctx.data.pluginAPI.statusMeaning[lang];
      return API_STATUSES.filter((s) => by[s.key] || meaning[s.key])
        .map((s) => `- **${statusLabel(lang, s.key)}**${L(lang, `（${by[s.key]}）：`, ` (${by[s.key]}): `)}${meaning[s.key] || ''}`)
        .join('\n');
    },
  },
  'plugin-api': {
    // 分组标题是三级标题，要进右侧目录（见 docs.mjs 的 renderDocBody）。
    toc: true,
    html: (ctx) => {
      const { lang } = ctx;
      const api = ctx.data.pluginAPI;
      const by = counts(ctx);
      const label = L(lang, '按编号、名称或方法名筛选', 'Filter by number, name, or method');
      const filters = `<div class="filters api-filters">
  <label class="search"><span class="dim" aria-hidden="true">⌕</span><input type="search" id="apiQuery" placeholder="${esc(label)}" aria-label="${esc(label)}"></label>
  <select id="apiStatus" aria-label="${esc(L(lang, '按状态筛选', 'Filter by status'))}"><option value="">${esc(L(lang, '全部状态', 'All statuses'))}</option>${API_STATUSES.filter((s) => by[s.key])
    .map((s) => `<option value="${s.key}">${esc(s[lang])}（${by[s.key]}）</option>`)
    .join('')}</select>
  <span class="cnt" id="apiCount" data-fmt="${esc(L(lang, '{n} 个 API', '{n} APIs'))}">${esc(fmt(L(lang, '{n} 个 API', '{n} APIs'), { n: api.apis.length }))}</span>
</div>`;
      const groups = api.groups
        .map((g) => {
          const cards = g.apis
            .map((a) => {
              const q = [a.id, a.name.zh, a.name.en, ...a.methods.map((m) => m.key), ...a.notifications.map((m) => m.key)].join(' ').toLowerCase();
              return `<a class="api-card" href="${ctx.url(apiTarget(a))}" data-status="${a.status}" data-q="${esc(q)}">
  <span class="api-id">${a.id}</span>
  <span class="api-body"><b class="api-name">${esc(a.name[lang])}</b><span class="api-desc">${esc(summary(lang, a))}</span></span>
  <span class="api-meta">${statusChip(lang, a.status)}<span class="dim small">${esc(methodCount(lang, a))}</span></span>
</a>`;
            })
            .join('\n');
          return `<div class="api-group" data-group="${esc(g.key)}">
<h3 id="${groupAnchor(g)}">${esc(g.title[lang])}<span class="cnt">${g.apis.length}</span></h3>
<div class="api-list">${cards}</div>
</div>`;
        })
        .join('\n');
      return `${filters}\n${groups}\n<p class="empty dim" id="apiEmpty" hidden>${esc(L(lang, '没有符合条件的 API。', 'No API matches.'))}</p>`;
    },
    md: (ctx) => {
      const { lang } = ctx;
      return ctx.data.pluginAPI.groups
        .map((g) => {
          const items = g.apis.map((a) => {
            const meta = [statusLabel(lang, a.status), methodCount(lang, a)].filter(Boolean).join(L(lang, '，', ', '));
            const desc = summary(lang, a);
            return `- [${a.id} ${a.name[lang]}](${ctx.abs(apiTarget(a))})${L(lang, `（${meta}）`, ` (${meta})`)}${desc ? L(lang, '：', ': ') + desc : ''}`;
          });
          return [`### ${g.title[lang]}`, '', ...items].join('\n');
        })
        .join('\n\n');
    },
  },
  'plugin-api-limits': {
    html: (ctx) => {
      const { lang } = ctx;
      const rows = ctx.data.pluginAPI.limits.map((r) => `<tr><td>${cellHTML(ctx, r.item[lang])}</td><td>${cellHTML(ctx, r.limit[lang])}</td></tr>`).join('');
      return `<div class="table-wrap"><table><thead><tr><th>${esc(L(lang, '项目', 'Item'))}</th><th>${esc(L(lang, '上限', 'Limit'))}</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    },
    md: (ctx) => {
      const { lang } = ctx;
      return mdTable(
        [L(lang, '项目', 'Item'), L(lang, '上限', 'Limit')],
        ctx.data.pluginAPI.limits.map((r) => [cellMd(ctx, r.item[lang]), cellMd(ctx, r.limit[lang])]),
      );
    },
  },
};

function mdTable(head, rows) {
  // 单元格本来就是总表里的 Markdown，里面的竖线已经转义过，原样放回。
  const line = (cells) => `| ${cells.join(' | ')} |`;
  return [line(head), line(head.map(() => '---')), ...rows.map(line)].join('\n');
}

/* ------------------------------------------------------------------ 详情页 */

function sections(ctx, api) {
  const { lang } = ctx;
  const out = [];
  if (api.planned) {
    out.push({ id: 'planned', title: L(lang, '计划提供', 'Planned'), html: proseHTML(ctx, api.plan[lang]), md: proseMd(ctx, api.plan[lang]) });
  } else {
    out.push({ id: 'usable-now', title: L(lang, '现在能用', 'Usable now'), html: proseHTML(ctx, api.now[lang]), md: proseMd(ctx, api.now[lang]) });
    if (!isEmpty(api.gaps[lang])) out.push({ id: 'not-yet', title: L(lang, '尚未提供', 'Not yet'), html: proseHTML(ctx, api.gaps[lang]), md: proseMd(ctx, api.gaps[lang]) });
  }

  const others = (entry) => entry.apis.filter((id) => id !== api.id);
  const alsoHTML = (entry) => {
    const ids = others(entry);
    if (!ids.length) return '';
    const links = ids.map((id) => {
      const a = ctx.data.pluginAPI.apis.find((x) => x.id === id);
      return `<a href="${ctx.url(apiTarget(a))}">${id}</a>`;
    });
    return `<div class="small dim">${L(lang, '也属于 ', 'Also under ')}${links.join(L(lang, '、', ', '))}</div>`;
  };
  const alsoMd = (entry) => (others(entry).length ? L(lang, `（也属于 ${others(entry).join('、')}）`, ` (also under ${others(entry).join(', ')})`) : '');

  if (api.methods.length) {
    const head = [L(lang, '方法', 'Method'), L(lang, '用途', 'Purpose'), L(lang, '权限', 'Permission'), L(lang, '协议', 'Protocol')];
    const rows = api.methods
      .map((m) => `<tr><td class="api-method">${cellHTML(ctx, m.name[lang])}${alsoHTML(m)}</td><td>${cellHTML(ctx, m.purpose[lang])}</td><td>${cellHTML(ctx, m.permission[lang])}</td><td>${cellHTML(ctx, m.protocol)}</td></tr>`)
      .join('');
    out.push({
      id: 'host-methods',
      title: L(lang, '宿主方法', 'Host methods'),
      html: `<p class="small muted">${L(lang, '插件后端向 Lithe 发送的请求。方法名省略了前缀 <code>lithe/host/</code>；调用前先用 <code>getCapabilities</code> 确认当前版本提供了这个方法。', 'Requests a plugin backend sends to Lithe. Method names omit the <code>lithe/host/</code> prefix; call <code>getCapabilities</code> first to confirm the running version provides the method.')}</p>
<div class="table-wrap api-table"><table><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`,
      md: mdTable(head, api.methods.map((m) => [cellMd(ctx, m.name[lang]) + alsoMd(m), cellMd(ctx, m.purpose[lang]), cellMd(ctx, m.permission[lang]) || '—', cellMd(ctx, m.protocol)])),
    });
  }

  if (api.notifications.length) {
    const head = [L(lang, '通知', 'Notification'), L(lang, '用途', 'Purpose'), L(lang, '授予条件', 'Granted by')];
    const rows = api.notifications
      .map((m) => `<tr><td class="api-method">${cellHTML(ctx, m.name[lang])}${alsoHTML(m)}</td><td>${cellHTML(ctx, m.purpose[lang])}</td><td>${cellHTML(ctx, m.granted[lang])}</td></tr>`)
      .join('');
    out.push({
      id: 'host-notifications',
      title: L(lang, '宿主通知', 'Host notifications'),
      html: `<p class="small muted">${L(lang, 'Lithe 发给插件后端的通知，后端不回复。名字同样省略了前缀 <code>lithe/host/</code>。', 'Notifications Lithe sends to a plugin backend, which does not reply. Names omit the <code>lithe/host/</code> prefix too.')}</p>
<div class="table-wrap api-table"><table><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`,
      md: mdTable(head, api.notifications.map((m) => [cellMd(ctx, m.name[lang]) + alsoMd(m), cellMd(ctx, m.purpose[lang]), cellMd(ctx, m.granted[lang]) || '—'])),
    });
  }

  if (!api.planned && !isEmpty(api.domain[lang])) {
    out.push({ id: 'related', title: L(lang, '相关文档', 'Related docs'), html: `<p>${cellHTML(ctx, api.domain[lang])}</p>`, md: cellMd(ctx, api.domain[lang]) });
  }
  return out;
}

function sourceLine(ctx) {
  const { lang, data } = ctx;
  const version = data.source.lithe.tag.replace(/^desktop-/, '');
  return {
    html: fmt(L(lang, '内容来自<a href="{url}" target="_blank" rel="noopener">插件 API 总表 ↗</a>，对应 Lithe {v}。', 'From the <a href="{url}" target="_blank" rel="noopener">plugin API catalog ↗</a> as of Lithe {v}.'), { url: esc(catalogURL(ctx)), v: esc(version) }),
    md: fmt(L(lang, '内容来自插件 API 总表（{url}），对应 Lithe {v}。', 'From the plugin API catalog ({url}) as of Lithe {v}.'), { url: catalogURL(ctx), v: version }),
  };
}

/** 一个 API 的详情页。docs 是文档目录，用来画左侧栏；“插件 API”那一页在侧栏里高亮。 */
export function renderAPI(ctx, docs, api) {
  const { lang, data } = ctx;
  const all = data.pluginAPI.apis;
  const i = all.indexOf(api);
  const prev = all[i - 1];
  const next = all[i + 1];
  const group = data.pluginAPI.groups.find((g) => g.key === api.group);
  const indexDoc = docs.pages.find((p) => p.id === API_DOC_ID);
  const indexTitle = indexDoc ? indexDoc.title[lang] : L(lang, '插件 API', 'Plugin API');
  const secs = sections(ctx, api);
  const src = sourceLine(ctx);
  const title = `${api.id} ${api.name[lang]}`;
  const description = summary(lang, api).slice(0, 160);

  const html = `<div class="docs">
${sidebar(ctx, docs, API_DOC_ID)}
<article class="dmain api-detail">
  <nav class="crumbs" aria-label="${esc(tr(lang, { zh: '位置', en: 'Breadcrumb' }))}"><a href="${ctx.url('docs/install/')}">${ui(lang, 'navDocs')}</a><span>/</span><a href="${ctx.url(`docs/${API_DOC_ID}/`)}">${esc(indexTitle)}</a><span>/</span><a href="${ctx.url(`docs/${API_DOC_ID}/`)}#${groupAnchor(group)}">${esc(group.title[lang])}</a></nav>
  <div class="api-head"><span class="api-id big">${api.id}</span><a class="api-st-link" href="${ctx.url(`docs/${API_DOC_ID}/`)}#api-statuses" title="${esc(L(lang, '各状态的含义', 'What each status means'))}">${statusChip(lang, api.status)}</a></div>
  <h1>${esc(api.name[lang])}</h1>
  <div class="prose">
${secs.map((s) => `<h2 id="${s.id}">${esc(s.title)}</h2>\n${s.html}`).join('\n')}
  <p class="small dim api-source">${src.html}</p>
  </div>
  <div class="edit-row">
    <span></span>
    <span class="edit-links"><button type="button" class="linklike" data-copy-md="${ctx.url(`${apiTarget(api)}index.md`)}">${ui(lang, 'copyMarkdown')}</button></span>
  </div>
  <nav class="prevnext" aria-label="${esc(tr(lang, { zh: '翻页', en: 'Pagination' }))}">
    ${prev ? `<a class="prev" href="${ctx.url(apiTarget(prev))}"><span class="dim small">${ui(lang, 'prev')}</span><b>${esc(`${prev.id} ${prev.name[lang]}`)}</b></a>` : '<span></span>'}
    ${next ? `<a class="next" href="${ctx.url(apiTarget(next))}"><span class="dim small">${ui(lang, 'next')}</span><b>${esc(`${next.id} ${next.name[lang]}`)}</b></a>` : '<span></span>'}
  </nav>
</article>
<aside class="dtoc">
  <div class="grp">${ui(lang, 'onThisPage')}</div>${secs.map((s) => `<a href="#${s.id}" class="lv2">${esc(s.title)}</a>`).join('')}
  <div class="grp api-toc-grp">${esc(group.title[lang])}</div>${group.apis
    .map((a) => `<a href="${ctx.url(apiTarget(a))}" class="api-toc${a === api ? ' on" aria-current="page' : ''}"><span class="api-id">${a.id}</span> ${esc(a.name[lang])}</a>`)
    .join('')}
</aside>
</div>`;

  const md = [
    `# ${title}`,
    '',
    `${L(lang, '状态', 'Status')}: ${statusLabel(lang, api.status)}`.replace(': ', L(lang, '：', ': ')),
    `${L(lang, '分组', 'Group')}: ${group.title[lang]}`.replace(': ', L(lang, '：', ': ')),
    '',
    ...secs.flatMap((s) => [`## ${s.title}`, '', s.md, '']),
    src.md,
    '',
  ].join('\n');

  const words = [api.id, api.name.zh, api.name.en, ...api.methods.map((m) => m.key), ...api.notifications.map((m) => m.key)].join(' ');
  return {
    page: { title, description, active: 'docs', bodyClass: 'docs-page', body: html },
    md,
    search: { t: title, d: `${group.title[lang]} · ${statusLabel(lang, api.status)}${description ? ` · ${description}` : ''}`, w: `${words} ${stripTags(secs.map((s) => s.html).join(' '))}`.slice(0, 1500) },
  };
}
