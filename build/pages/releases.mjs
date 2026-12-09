// 发布说明：列表页、每个版本一页、RSS。正文来自主仓库 docs/releases/v*.md，按中文 / English 切开。

import { esc, renderMarkdown } from '../markdown.mjs';
import { tr, fmt, ui } from '../strings.mjs';
import { dateText } from './common.mjs';

const FEED_SIZE = 30;

function countBadges(lang, counts) {
  if (!counts) return '';
  const items = [
    ['feat', '✨', { zh: '新功能', en: 'new' }],
    ['improve', '⚡', { zh: '改进', en: 'improved' }],
    ['fix', '🛠', { zh: '修复', en: 'fixed' }],
  ].filter(([k]) => counts[k]);
  return `<span class="rel-counts">${items.map(([k, e, label]) => `<span class="badge" title="${esc(tr(lang, label))}">${e} ${counts[k]}</span>`).join('')}</span>`;
}

/** 早期发布说明里的相对链接指向主仓库里的文件。 */
function releaseLink(ctx, r) {
  const repo = ctx.data.config.repos.lithe;
  const ref = r.tag || 'main';
  return (u) => {
    if (!u || /^([a-z][a-z0-9+.-]*:|#|\/\/)/i.test(u)) return u;
    const base = `https://github.com/${repo}/blob/${ref}/docs/releases/`;
    try {
      return new URL(u, base).href;
    } catch {
      return u;
    }
  };
}

function renderNotes(ctx, r) {
  return renderMarkdown(r[ctx.lang].md, { link: releaseLink(ctx, r), image: releaseLink(ctx, r) });
}

export function renderReleases(ctx) {
  const { lang, data } = ctx;
  const list = data.releases;
  const groups = [];
  for (const r of list) {
    const minor = r.version.split('.').slice(0, 2).join('.');
    let g = groups[groups.length - 1];
    if (!g || g.minor !== minor) groups.push((g = { minor, items: [] }));
    g.items.push(r);
  }
  const body = `<section class="page-hero tight"><div class="wrap">
  <h1>${ui(lang, 'navReleases')}</h1>
  <p class="lead">${fmt(tr(lang, { zh: '共 {n} 个正式版，最新是 <b>{v}</b>（{date}）。每个版本都写清了新功能、改进和修复。', en: '{n} stable releases so far. The latest is <b>{v}</b> ({date}). Each one lists what’s new, what improved and what got fixed.' }), {
    n: list.length,
    v: esc(list[0].version),
    date: esc(dateText(ctx, list[0].date)),
  })}</p>
  <div class="btn-row"><a class="btn btn-ghost btn-sm" href="${ctx.url('releases/feed.xml')}">${ui(lang, 'rss')}</a><a class="btn btn-ghost btn-sm" href="https://github.com/${data.config.repos.lithe}/releases" target="_blank" rel="noopener">GitHub Releases ↗</a></div>
</div></section>
<section class="wrap rel-index">
${groups
  .map(
    (g) => `<h2 class="h3">${esc(g.minor)}.x <span class="dim small">${fmt(tr(lang, { zh: '{n} 个版本', en: '{n} releases' }), { n: g.items.length })}</span></h2>
<div class="rel-list">${g.items
      .map(
        (r) => `<div class="rel"><a class="ver" href="${ctx.url(`releases/${r.version}/`)}">${esc(r.version)}<small>${esc(dateText(ctx, r.date))}</small></a><p>${esc(r[lang].summary || '')}</p>${countBadges(lang, r.counts)}</div>`,
      )
      .join('\n')}</div>`,
  )
  .join('\n')}
</section>`;
  return {
    title: ui(lang, 'navReleases'),
    description: tr(lang, { zh: 'Lithe 每个版本的新功能、改进和修复。', en: 'What’s new, improved and fixed in every Lithe release.' }),
    active: 'releases',
    bodyClass: 'releases-page',
    body,
  };
}

export function renderRelease(ctx, r, newer, older) {
  const { lang } = ctx;
  const { html } = renderNotes(ctx, r);
  const onlyEn = !r.bilingual && lang === 'zh';
  const title = `Lithe ${r.version}`;
  const body = `<div class="wrap narrow release">
  <nav class="crumbs" aria-label="${esc(tr(lang, { zh: '位置', en: 'Breadcrumb' }))}"><a href="${ctx.url('releases/')}">${ui(lang, 'navReleases')}</a><span>/</span><span>${esc(r.version)}</span></nav>
  <h1>${esc(title)}</h1>
  <p class="muted">${r.date ? fmt(tr(lang, { zh: '{date} 发布', en: 'Released {date}' }), { date: esc(dateText(ctx, r.date)) }) : ''}${countBadges(lang, r.counts)}${r.url ? ` <a class="link-arrow" href="${esc(r.url)}" target="_blank" rel="noopener">${tr(lang, { zh: '下载与校验文件', en: 'Downloads and checksums' })} ↗</a>` : ''}</p>
  ${onlyEn ? `<div class="callout small">${tr(lang, { zh: '这个版本的发布说明只有英文。', en: '' })}</div>` : ''}
  <div class="prose"${onlyEn ? ' lang="en"' : ''}>${html}</div>
  <nav class="prevnext" aria-label="${esc(tr(lang, { zh: '翻页', en: 'Pagination' }))}">
    ${older ? `<a class="prev" href="${ctx.url(`releases/${older.version}/`)}"><span class="dim small">${tr(lang, { zh: '上一个版本', en: 'Older' })}</span><b>${esc(older.version)}</b></a>` : '<span></span>'}
    ${newer ? `<a class="next" href="${ctx.url(`releases/${newer.version}/`)}"><span class="dim small">${tr(lang, { zh: '下一个版本', en: 'Newer' })}</span><b>${esc(newer.version)}</b></a>` : '<span></span>'}
  </nav>
</div>`;
  return {
    title,
    description: r[lang].summary || '',
    active: 'releases',
    bodyClass: 'release-page',
    body,
  };
}

export function releaseMarkdown(ctx, r) {
  return `# Lithe ${r.version}\n\n${r.date ? `${fmt(tr(ctx.lang, { zh: '{date} 发布', en: 'Released {date}' }), { date: r.date })}\n\n` : ''}${r[ctx.lang].md.trim()}\n`;
}

function xml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** 每种语言一个 RSS：releases/feed.xml 和 zh/releases/feed.xml。 */
export function releaseFeed(ctx) {
  const { lang, data } = ctx;
  const items = data.releases
    .filter((r) => r.date)
    .slice(0, FEED_SIZE)
    .map((r) => {
      const link = ctx.abs(`releases/${r.version}/`);
      // RSS 阅读器不认识相对路径，正文里的链接都换成绝对地址。
      const { html } = renderMarkdown(r[lang].md, { link: releaseLink(ctx, r), image: releaseLink(ctx, r) });
      return `  <item>
    <title>Lithe ${xml(r.version)}</title>
    <link>${xml(link)}</link>
    <guid isPermaLink="true">${xml(link)}</guid>
    <pubDate>${new Date(`${r.date}T00:00:00Z`).toUTCString()}</pubDate>
    <description>${xml(html)}</description>
  </item>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${xml(`Lithe ${ui(lang, 'navReleases')}`)}</title>
  <link>${xml(ctx.abs('releases/'))}</link>
  <atom:link href="${xml(ctx.abs('releases/feed.xml'))}" rel="self" type="application/rss+xml"/>
  <description>${xml(tr(lang, { zh: 'Lithe 每个版本的新功能、改进和修复。', en: 'What’s new, improved and fixed in every Lithe release.' }))}</description>
  <language>${lang === 'zh' ? 'zh-CN' : 'en'}</language>
${items}
</channel>
</rss>
`;
}
