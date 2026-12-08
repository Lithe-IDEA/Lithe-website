// 多个页面共用的小部件：插件卡片、平台标记、发布列表、功能矩阵完成度条。

import { esc } from '../markdown.mjs';
import { CATEGORIES, PLATFORMS, OS_FAMILIES, MATRIX_IMPL_ORDER, MATRIX_STATUS_COLORS, tr, shortDate, matrixStatusLabel, ui } from '../strings.mjs';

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

export function pluginCard(ctx, p) {
  const { lang } = ctx;
  return `<a class="pcard" href="${ctx.url(pluginPath(p))}" data-plugin="${esc(p.id)}" data-cat="${p.category}" data-os="${[...osOf(p.platforms)].join(' ')}" data-date="${esc(p.latest.date || '')}" data-name="${esc(p.name.toLowerCase())}" data-search="${esc([p.name, p.id, p.author, ...p.tags, p.description.en, p.description.zh].join(' ').toLowerCase())}">
  <div class="top">${pluginIcon(p)}<div><div class="nm">${esc(p.name)}</div><div class="meta">${tr(lang, CATEGORIES[p.category])} · v${esc(p.latest.version)}${p.latest.date ? ` · ${esc(p.latest.date)}` : ''}</div></div></div>
  <div class="desc">${esc(p.description[lang])}</div>
  <div class="foot">${platformMarks(p.platforms)}</div>
</a>`;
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
  const present = MATRIX_IMPL_ORDER.filter((k) => (m.counts.macos.implementation[k] || 0) + (m.counts.windows.implementation[k] || 0) > 0);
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
        `<span><i style="background:${MATRIX_STATUS_COLORS[k]}"></i>${esc(defs[k]?.icon || '')} ${esc(matrixStatusLabel(lang, m.definitions, 'implementation', k))} <b>${m.counts.macos.implementation[k] || 0}</b> / <b>${m.counts.windows.implementation[k] || 0}</b></span>`,
    )
    .join('');
  return `${row('macos', 'macOS')}${row('windows', 'Windows')}<div class="mlegend muted">${legend}<span class="dim">${lang === 'zh' ? '（macOS / Windows）' : '(macOS / Windows)'}</span></div>`;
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
