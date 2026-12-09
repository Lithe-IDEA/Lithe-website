// 多个页面共用的小部件：插件卡片、平台标记、发布列表、功能矩阵完成度条。

import { esc } from '../markdown.mjs';
import { CATEGORIES, PLATFORMS, OS_FAMILIES, MATRIX_STATUS_COLORS, tr, fmt, shortDate, matrixStatusLabel, matrixPresentStatuses, ui, formatNumber, compactNumber } from '../strings.mjs';
import { icon } from '../layout.mjs';

export const pluginPath = (p) => `plugins/${p.id}/`;

export function osOf(platforms) {
  return new Set(platforms.map((p) => p.split('-')[0]));
}

export function platformMarks(platforms) {
  const os = osOf(platforms);
  return `<span class="plat">${OS_FAMILIES.map((o) => `<i class="${os.has(o.key) ? '' : 'off'}" title="${o.label}">${o.label === 'Windows' ? 'Win' : o.label}</i>`).join('')}</span>`;
}

export function pluginIcon(p, cls = 'picon') {
  return `<div class="${cls}">${p.icon ? `<img src="${esc(p.icon)}" alt="" loading="lazy" decoding="async">` : ''}</div>`;
}

/** 作者标签：仓库所有者的头像加 Store 索引里写的作者名。 */
export function authorChip(p, cls = 'author') {
  const name = p.author || p.owner.login;
  return `<span class="${cls}" title="${esc(name)}"><img src="${esc(avatarURL(p.owner.avatar, 32))}" alt="" width="16" height="16" loading="lazy" decoding="async"><span class="an">${esc(name)}</span></span>`;
}

/** GitHub 头像按显示尺寸的两倍取图。 */
export function avatarURL(url, size) {
  return `${url}${url.includes('?') ? '&' : '?'}s=${size}`;
}

/**
 * 插件卡片。整张卡可点进详情页（标题链接铺满卡片）；右上角是单独可点的 GitHub 链接（仓库星数）
 * 和累计下载量，完整数字放在 title 里。底部是作者标签和支持的平台。
 */
export function pluginCard(ctx, p) {
  const { lang } = ctx;
  const L = (zh, en) => (lang === 'zh' ? zh : en);
  const stars = fmt(L('{n} 颗星', '{n} stars'), { n: formatNumber(lang, p.stars) });
  const dl = p.downloads == null ? '' : fmt(L('累计下载 {n} 次', '{n} downloads'), { n: formatNumber(lang, p.downloads) });
  const meta = [tr(lang, CATEGORIES[p.category]), `v${esc(p.latest.version)}`, p.latest.date && esc(p.latest.date)].filter(Boolean);
  return `<article class="pcard" data-plugin="${esc(p.id)}" data-cat="${p.category}" data-os="${[...osOf(p.platforms)].join(' ')}" data-date="${esc(p.latest.date || '')}" data-name="${esc(p.name.toLowerCase())}" data-dl="${p.downloads ?? 0}" data-search="${esc([p.name, p.id, p.author, p.owner.login, ...p.tags, p.description.en, p.description.zh].join(' ').toLowerCase())}">
  <div class="top">${pluginIcon(p)}
    <div class="pstats">
      <a class="gh" href="${esc(p.repository)}" target="_blank" rel="noopener" title="${esc(`GitHub · ${stars}`)}" aria-label="${esc(`GitHub · ${stars}`)}">${icon('github')}<span aria-hidden="true">★ ${compactNumber(p.stars)}</span></a>
      ${dl ? `<span class="dl" title="${esc(dl)}"><span class="sr">${esc(dl)}</span><span aria-hidden="true">↓ ${compactNumber(p.downloads)}</span></span>` : ''}
    </div>
  </div>
  <div class="ttl"><a class="nm" href="${ctx.url(pluginPath(p))}">${esc(p.name)}</a><div class="meta">${meta.map((m) => `<span>${m}</span>`).join('')}</div></div>
  <div class="desc">${esc(p.description[lang])}</div>
  <div class="foot">${authorChip(p)}${platformMarks(p.platforms)}</div>
</article>`;
}

export function releaseRows(ctx, releases, n) {
  const { lang } = ctx;
  return releases
    .slice(0, n)
    .map(
      (r) => `<div class="rel"><a class="ver" href="${ctx.url(`releases/${r.version}/`)}">${esc(r.version)}<small>${esc(r.date || '')}</small></a><p>${esc(r[lang].summary || '')}</p></div>`,
    )
    .join('\n');
}

/** 功能矩阵完成度：每个平台一条按状态分段的条，旁边给出带图标和文字的图例（不只靠颜色区分）。 */
export function matrixBars(ctx) {
  const { lang, data } = ctx;
  const m = data.matrix;
  const defs = m.definitions.implementation;
  const present = matrixPresentStatuses(m);
  const row = (key, label) => {
    const counts = m.counts[key].implementation;
    return `<div class="mrow"><span class="muted">${label}</span><div class="matrix-bar">${present
      .filter((k) => counts[k])
      .map((k) => {
        const text = `${label} · ${matrixStatusLabel(lang, m.definitions, 'implementation', k)} ${counts[k]}`;
        return `<span style="flex:${counts[k]};background:${MATRIX_STATUS_COLORS[k]}" data-tip="${esc(text)}" aria-label="${esc(text)}"></span>`;
      })
      .join('')}</div></div>`;
  };
  const legend = present
    .map(
      (k) =>
        `<span><i style="background:${MATRIX_STATUS_COLORS[k]}"></i>${esc(defs[k]?.icon || '')} ${esc(matrixStatusLabel(lang, m.definitions, 'implementation', k))} ${m.platforms.map((p) => `<b>${m.counts[p.key].implementation[k] || 0}</b>`).join(' / ')}</span>`,
    )
    .join('');
  const order = m.platforms.map((p) => p.label).join(' / ');
  return `${m.platforms.map((p) => row(p.key, p.label)).join('')}<div class="mlegend muted">${legend}<span class="dim">${lang === 'zh' ? `（${order}）` : `(${order})`}</span></div>`;
}

export function copyButton(ctx, text) {
  return `<button class="copy" type="button" data-copy="${esc(text)}">${ui(ctx.lang, 'copy')}</button>`;
}

export function dateText(ctx, iso) {
  return shortDate(ctx.lang, iso, !iso?.startsWith(ctx.data.builtOn.slice(0, 4)));
}

export function platformName(lang, key) {
  return tr(lang, PLATFORMS[key]) || key;
}
