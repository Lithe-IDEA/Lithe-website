// 文档页。目录在 content/docs.json，正文在 content/<lang>/<id>.md（开头可写 front matter：title、description）。
// 目录里列了但还没写的页，默认让构建失败；本地预览加 --allow-missing 时显示“正在编写”。

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { esc, frontMatter, renderMarkdown } from '../markdown.mjs';
import { tr, ui, LANGS } from '../strings.mjs';
import { expandBlocks } from './blocks.mjs';
import { BuildError } from '../data.mjs';

/** 读取文档目录和每种语言的正文。 */
export function loadDocs(root, { allowMissing }) {
  const tree = JSON.parse(fs.readFileSync(path.join(root, 'content/docs.json'), 'utf8'));
  const groups = tree.groups.map((g) => ({
    title: g.title,
    // Keep one reading order for the sidebar, pagination, search and Markdown exports.
    pages: g.pages.flatMap((p) => {
      if (typeof p === 'string') return { id: p };
      return [p, ...(p.children || []).map((child) => ({ ...child, parent: p }))];
    }),
  }));
  const pages = [];
  const missing = [];
  const seen = new Set();
  for (const g of groups) {
    for (const p of g.pages) {
      if (p.href) continue; // 指向站内其他页面（例如发布说明）的目录项
      if (seen.has(p.id)) throw new BuildError(`content/docs.json 里 ${p.id} 出现了两次`);
      seen.add(p.id);
      const entry = { id: p.id, group: g, parent: p.parent, title: {}, description: {}, source: {}, file: {}, updated: {}, missing: {} };
      for (const lang of LANGS) {
        const rel = `content/${lang}/${p.id}.md`;
        const file = path.join(root, rel);
        if (!fs.existsSync(file)) {
          missing.push(rel);
          entry.missing[lang] = true;
          entry.title[lang] = tr(lang, p.title) || p.id;
          entry.source[lang] = '';
          continue;
        }
        const { data, body } = frontMatter(fs.readFileSync(file, 'utf8'));
        entry.title[lang] = data.title || tr(lang, p.title) || p.id;
        entry.description[lang] = data.description || '';
        entry.source[lang] = body;
        entry.file[lang] = rel;
        entry.updated[lang] = lastCommitDate(root, rel);
      }
      p.titleText = entry.title;
      pages.push(entry);
    }
  }
  if (missing.length && !allowMissing) {
    throw new BuildError(`以下文档还没写（本地预览可加 --allow-missing）：\n  ${missing.join('\n  ')}`);
  }
  for (const lang of LANGS) {
    const dir = path.join(root, 'content', lang);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) {
      if (f.endsWith('.md') && !seen.has(f.slice(0, -3))) throw new BuildError(`content/${lang}/${f} 不在 content/docs.json 的目录里`);
    }
  }
  return { groups, pages, missing };
}

/** 文件最后一次提交的日期；还没提交的文件返回 null。 */
function lastCommitDate(root, rel) {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', rel], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    return out || null;
  } catch {
    return null;
  }
}

/** 文档正文里的站内链接写成 /docs/xxx/、/plugins/ 这样的根路径，构建时换成当前页面的相对路径。 */
function siteLink(ctx) {
  return (u) => {
    if (!u || !u.startsWith('/') || u.startsWith('//')) return u;
    const [, p, rest] = u.match(/^\/([^?#]*)(.*)$/);
    if (/^static\//.test(p) || /\.(txt|xml|json)$/.test(p)) return ctx.root + p + rest;
    return ctx.url(p) + rest;
  };
}

// Only annotate standalone images in our documentation. Keep ordinary Markdown
// (including the absolute image link) in copies, search exports and llms-full.txt.
const shotPins = JSON.parse(fs.readFileSync(new URL('../../content/screenshots.json', import.meta.url), 'utf8'));

function annotateScreenshots(html, screenshots) {
  return html.replace(/<p>(<img src="((?:\.\.\/)*static\/screenshots\/([\w.-]+))"[^>]*>)<\/p>/g, (block, image, src, file) => {
    if (!Object.hasOwn(shotPins, file)) return block;
    if (!screenshots.has(file)) throw new BuildError(`Missing annotated screenshot: ${file}`);
    if (!Array.isArray(shotPins[file]) || !shotPins[file].length) {
      throw new BuildError(`Missing screenshot annotations in ${file}`);
    }
    const pins = shotPins[file].map(([label, x, y, direction]) => {
      if (typeof label !== 'string' || !label.trim() || ![x, y].every((n) => Number.isFinite(n) && n >= 0 && n <= 100) || !['left', 'right'].includes(direction)) {
        throw new BuildError(`Invalid screenshot annotation in ${file}`);
      }
      return `<span class="pin ${direction}" style="left:${x}%;top:${y}%" aria-hidden="true">${esc(label)}</span>`;
    });
    return `<p><a class="doc-shot" href="${src}">${image}${pins.join('')}</a></p>`;
  });
}

function screenshotViewer(lang) {
  const open = tr(lang, { zh: '查看原图', en: 'Open original' });
  const close = tr(lang, { zh: '关闭', en: 'Close' });
  return `<dialog class="shot-viewer" aria-labelledby="shot-title">
    <div class="shot-tools"><span id="shot-title"></span><a target="_blank" rel="noopener">${open} ↗</a><button type="button" autofocus>${close} ×</button></div>
    <div class="shot-scroll" tabindex="0"><div class="doc-shot"></div></div>
  </dialog>`;
}

/** 渲染一页文档的正文，返回 HTML、标题列表和展开生成块之后的 Markdown。 */
export function renderDocBody(ctx, page) {
  const { lang } = ctx;
  const src = page.source[lang];
  const blocks = expandBlocks(ctx, src);
  const link = siteLink(ctx);
  const { html, headings } = renderMarkdown(blocks.source, { link, image: link });
  // .md 副本给 AI 和“复制为 Markdown”用：站内链接换成绝对地址。
  const absLink = (u) => (u && u.startsWith('/') && !u.startsWith('//') ? ctx.data.config.baseURL.replace(/\/$/, '') + (lang === 'zh' && !u.startsWith('/static/') ? `/zh${u}` : u) : u);
  const md = blocks.md.replace(/\]\((\/[^)\s]*)\)/g, (m, u) => `](${absLink(u)})`);
  const full = annotateScreenshots(blocks.fill(html), ctx.data.screenshots);
  return { html: full, headings: blocks.toc ? headingsOf(full) : headings, md: `# ${page.title[lang]}\n\n${md.trim()}\n` };
}

/** 从渲染好的 HTML 里按顺序取二、三级标题；生成块里的标题也算。标题里的计数（.cnt）不进目录。 */
function headingsOf(html) {
  return [...html.matchAll(/<h([23]) id="([^"]+)">([\s\S]*?)<\/h\1>/g)].map((m) => ({
    level: Number(m[1]),
    id: m[2],
    text: stripTags(m[3].replace(/<span class="cnt">[\s\S]*?<\/span>/g, '')),
  }));
}

export function sidebar(ctx, docs, current) {
  const { lang } = ctx;
  const filter = tr(lang, { zh: '筛选文档', en: 'Filter docs' });
  return `<button type="button" class="doc-menu" aria-expanded="false" aria-controls="docSidebar" hidden>${tr(lang, { zh: '文档目录', en: 'Browse docs' })}</button>
<nav class="dside" id="docSidebar" aria-label="${esc(ui(lang, 'navDocs'))}">
  <div class="side-search"><label class="search"><span class="dim" aria-hidden="true">⌕</span><input type="search" id="docFilter" placeholder="${esc(filter)}" aria-label="${esc(filter)}"></label></div>
  ${docs.groups
    .map(
      (g) => `<div class="grp-wrap"><div class="grp">${esc(tr(lang, g.title))}</div>${g.pages
        .map((p) => {
          if (p.href) return `<a href="${ctx.url(p.href)}">${esc(tr(lang, p.title))}</a>`;
          const page = docs.pages.find((x) => x.id === p.id);
          const parent = p.parent ? ` data-parent="${esc(p.parent.titleText[lang])}"` : '';
          const on = p.id === current;
          return `<a href="${ctx.url(`docs/${p.id}/`)}"${parent}${on ? ' class="on" aria-current="page"' : ''}>${esc(page.title[lang])}${page.missing[lang] ? `<span class="dim small" title="${esc(ui(lang, 'writing'))}">…</span>` : ''}</a>`;
        })
        .join('')}</div>`,
    )
    .join('\n  ')}
</nav>`;
}

export function renderDoc(ctx, docs, page) {
  const { lang, data } = ctx;
  const order = docs.pages;
  const i = order.indexOf(page);
  const prev = order[i - 1];
  const next = order[i + 1];
  const missing = page.missing[lang];
  const body = missing ? null : renderDocBody(ctx, page);
  const toc = body ? body.headings.filter((h) => h.level === 2 || h.level === 3) : [];
  const updated = page.updated[lang];
  const parent = page.parent ? `<span>/</span><a href="${ctx.url(`docs/${page.parent.id}/`)}">${esc(page.parent.titleText[lang])}</a>` : '';
  const editURL = `https://github.com/${data.config.repos.website}/edit/main/content/${lang}/${page.id}.md`;

  const article = missing
    ? `<div class="callout"><b>${ui(lang, 'writing')}</b><br>${ui(lang, 'writingHint')}</div>`
    : `<div class="prose">${body.html}</div>`;

  const html = `<div class="docs">
${sidebar(ctx, docs, page.id)}
<article class="dmain">
  <nav class="crumbs" aria-label="${esc(tr(lang, { zh: '位置', en: 'Breadcrumb' }))}"><a href="${ctx.url('docs/install/')}">${ui(lang, 'navDocs')}</a><span>/</span><span>${esc(tr(lang, page.group.title))}</span>${parent}</nav>
  <h1>${esc(page.title[lang])}</h1>
  ${page.description[lang] ? `<p class="lead">${esc(page.description[lang])}</p>` : ''}
  ${article}
  ${body?.html.includes('class="doc-shot"') ? screenshotViewer(lang) : ''}
  <div class="edit-row">
    <span>${updated ? ui(lang, 'lastUpdated', { date: updated }) : ''}</span>
    <span class="edit-links">${missing ? '' : `<button type="button" class="linklike" data-copy-md="${ctx.url(`docs/${page.id}/index.md`)}">${ui(lang, 'copyMarkdown')}</button>`}<a href="${editURL}" target="_blank" rel="noopener">${ui(lang, 'editPage')} ↗</a></span>
  </div>
  <nav class="prevnext" aria-label="${esc(tr(lang, { zh: '翻页', en: 'Pagination' }))}">
    ${prev ? `<a class="prev" href="${ctx.url(`docs/${prev.id}/`)}"><span class="dim small">${ui(lang, 'prev')}</span><b>${esc(prev.title[lang])}</b></a>` : '<span></span>'}
    ${next ? `<a class="next" href="${ctx.url(`docs/${next.id}/`)}"><span class="dim small">${ui(lang, 'next')}</span><b>${esc(next.title[lang])}</b></a>` : '<span></span>'}
  </nav>
</article>
<aside class="dtoc">${toc.length ? `<div class="grp">${ui(lang, 'onThisPage')}</div>${toc.map((h) => `<a href="#${h.id}" class="lv${h.level}">${esc(h.text)}</a>`).join('')}` : ''}</aside>
</div>`;

  return {
    page: {
      title: page.title[lang],
      description: page.description[lang] || '',
      active: 'docs',
      bodyClass: 'docs-page',
      body: html,
      noindex: missing,
    },
    md: body?.md || null,
    // Keep late sections of long tutorials discoverable in the search palette.
    searchText: body ? [tr(lang, page.group.title), page.parent?.titleText[lang], ...toc.map((h) => h.text), stripTags(body.html).slice(0, 1200)].join(' ') : '',
  };
}

export function stripTags(html) {
  return html
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}
