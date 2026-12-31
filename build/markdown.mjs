// 不依赖第三方包的 Markdown 渲染器，覆盖官网用到的 GFM 子集：
// 标题、段落、强调、行内代码、代码块、链接、图片、自动链接、有序/无序列表（可嵌套）、
// 引用、表格、分隔线、删除线和原样 HTML。输出一律经过 sanitizeHTML 的白名单过滤，
// 因为插件 README 来自第三方仓库。

import { highlight } from './highlight.mjs';

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ESC[c]);

export function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z]+;/g, '')
    .replace(/[`*_~[\]()!?.,:;'"“”‘’「」《》（）：；，。、/\\|+=#$%^&@{}<>]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

/* ---------------- 块级 ---------------- */

const RE = {
  fence: /^ {0,3}(`{3,}|~{3,})\s*([\w+#.-]*)[^`]*$/,
  heading: /^ {0,3}(#{1,6})\s+(.*?)(?:\s+#+)?\s*$/,
  hr: /^ {0,3}([-*_])(?:\s*\1){2,}\s*$/,
  quote: /^ {0,3}> ?/,
  bullet: /^( {0,3})([-*+])( +|$)(.*)$/,
  ordered: /^( {0,3})(\d{1,9})([.)])( +|$)(.*)$/,
  html: /^ {0,3}<(?:\/?[a-zA-Z][a-zA-Z0-9-]*(?:\s|\/?>|$)|!--)/,
  tableDelim: /^\s*\|?\s*:?-+:?\s*(?:\|\s*:?-+:?\s*)*\|?\s*$/,
};

const isBlank = (l) => /^\s*$/.test(l);
const indentOf = (l) => l.match(/^ */)[0].length;

function startsBlock(line) {
  return RE.fence.test(line) || RE.heading.test(line) || RE.hr.test(line) || RE.quote.test(line) ||
    RE.bullet.test(line) || /^ {0,3}1[.)] /.test(line) || RE.html.test(line);
}

function splitRow(line) {
  let s = line.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|') && !s.endsWith('\\|')) s = s.slice(0, -1);
  const cells = [];
  let cur = '';
  let code = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '\\' && s[i + 1] === '|') { cur += '|'; i++; continue; }
    if (c === '`') code = !code;
    if (c === '|' && !code) { cells.push(cur.trim()); cur = ''; continue; }
    cur += c;
  }
  cells.push(cur.trim());
  return cells;
}

function parseBlocks(lines) {
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].replace(/\t/g, '    ');
    if (isBlank(line)) { i++; continue; }

    let m;
    if ((m = line.match(RE.fence))) {
      const marker = m[1];
      const lang = m[2] || '';
      const fenceIndent = indentOf(line);
      const body = [];
      i++;
      while (i < lines.length && !new RegExp(`^ {0,3}${marker[0]}{${marker.length},}\\s*$`).test(lines[i])) {
        body.push(lines[i].replace(new RegExp(`^ {0,${fenceIndent}}`), ''));
        i++;
      }
      i++;
      out.push({ t: 'code', lang, text: body.join('\n') });
      continue;
    }
    if ((m = line.match(RE.heading))) {
      out.push({ t: 'heading', level: m[1].length, text: m[2] });
      i++;
      continue;
    }
    if (RE.hr.test(line)) { out.push({ t: 'hr' }); i++; continue; }
    if (RE.quote.test(line)) {
      const body = [];
      while (i < lines.length && !isBlank(lines[i]) && (RE.quote.test(lines[i]) || !startsBlock(lines[i]))) {
        body.push(lines[i].replace(RE.quote, ''));
        i++;
      }
      out.push({ t: 'quote', children: parseBlocks(body) });
      continue;
    }
    if (RE.bullet.test(line) || RE.ordered.test(line)) {
      const r = parseList(lines, i);
      out.push(r.node);
      i = r.next;
      continue;
    }
    if (RE.html.test(line)) {
      const body = [];
      while (i < lines.length && !isBlank(lines[i])) { body.push(lines[i]); i++; }
      out.push({ t: 'html', text: body.join('\n') });
      continue;
    }
    if (line.includes('|') && i + 1 < lines.length && RE.tableDelim.test(lines[i + 1]) && lines[i + 1].includes('-')) {
      const head = splitRow(line);
      const aligns = splitRow(lines[i + 1]).map((c) => (c.startsWith(':') && c.endsWith(':') ? 'center' : c.endsWith(':') ? 'right' : c.startsWith(':') ? 'left' : ''));
      const rows = [];
      i += 2;
      while (i < lines.length && !isBlank(lines[i]) && lines[i].includes('|')) { rows.push(splitRow(lines[i])); i++; }
      out.push({ t: 'table', head, aligns, rows });
      continue;
    }
    const para = [];
    while (i < lines.length && !isBlank(lines[i]) && (para.length === 0 || !startsBlock(lines[i]))) {
      if (para.length && lines[i + 1] !== undefined && /^ {0,3}(=+|-+)\s*$/.test(lines[i])) break;
      para.push(lines[i].trim());
      i++;
    }
    out.push({ t: 'para', text: para.join('\n') });
  }
  return out;
}

function parseList(lines, start) {
  const first = lines[start];
  const ordered = !RE.bullet.test(first);
  const firstM = ordered ? first.match(RE.ordered) : first.match(RE.bullet);
  const startNum = ordered ? parseInt(firstM[2], 10) : 1;
  const items = [];
  let i = start;
  let loose = false;
  while (i < lines.length) {
    const line = lines[i].replace(/\t/g, '    ');
    const m = ordered ? line.match(RE.ordered) : line.match(RE.bullet);
    if (!m) break;
    const markerWidth = ordered ? m[1].length + m[2].length + 1 : m[1].length + 1;
    const gap = (ordered ? m[4] : m[3]).length || 1;
    const contentIndent = markerWidth + Math.min(gap, 4);
    const body = [ordered ? m[5] : m[4]];
    i++;
    let sawBlank = false;
    while (i < lines.length) {
      const l = lines[i].replace(/\t/g, '    ');
      if (isBlank(l)) { sawBlank = true; body.push(''); i++; continue; }
      if (indentOf(l) >= contentIndent) { body.push(l.slice(contentIndent)); i++; continue; }
      if (sawBlank) break;
      if (startsBlock(l) || RE.bullet.test(l) || RE.ordered.test(l)) break;
      body.push(l.trim());
      i++;
    }
    while (body.length && body[body.length - 1] === '') { body.pop(); }
    if (sawBlank && i < lines.length) {
      const nm = ordered ? lines[i]?.match(RE.ordered) : lines[i]?.match(RE.bullet);
      if (nm) loose = true;
    }
    if (body.some((l, n) => l === '' && n < body.length - 1 && body[n + 1] !== '' && !/^\s/.test(body[n + 1]) && !RE.bullet.test(body[n + 1]) && !RE.ordered.test(body[n + 1]))) loose = true;
    let task = null;
    const tm = body[0].match(/^\[( |x|X)\]\s+(.*)$/);
    if (tm) { task = tm[1] !== ' '; body[0] = tm[2]; }
    items.push({ children: parseBlocks(body), task });
    // 列表之间允许一个空行；之后不是同类列表标记就结束
    let j = i;
    while (j < lines.length && isBlank(lines[j])) j++;
    if (j > i) {
      const nm = ordered ? lines[j]?.match(RE.ordered) : lines[j]?.match(RE.bullet);
      if (nm && indentOf(lines[j]) < contentIndent) { loose = true; i = j; continue; }
      break;
    }
  }
  return { node: { t: 'list', ordered, start: startNum, loose, items }, next: i };
}

/* ---------------- 行内 ---------------- */

function renderInline(src, ctx) {
  let out = '';
  let i = 0;
  const s = src;
  while (i < s.length) {
    const c = s[i];
    const rest = s.slice(i);
    let m;
    if (c === '\\' && /[\\`*_{}[\]()#+\-.!|<>~"']/.test(s[i + 1] || '')) { out += esc(s[i + 1]); i += 2; continue; }
    if (c === '\\' && s[i + 1] === '\n') { out += '<br>'; i += 2; continue; }
    if (c === '`') {
      const run = rest.match(/^`+/)[0];
      const end = s.indexOf(run, i + run.length);
      if (end > -1) {
        let code = s.slice(i + run.length, end).replace(/\n/g, ' ');
        if (/^ .* $/.test(code)) code = code.slice(1, -1);
        out += `<code>${esc(code)}</code>`;
        i = end + run.length;
        continue;
      }
      out += esc(run);
      i += run.length;
      continue;
    }
    if (c === '<') {
      if ((m = rest.match(/^<((?:https?|mailto):[^\s<>]+)>/))) {
        const href = ctx.link(m[1]);
        out += `<a href="${esc(href)}">${esc(m[1].replace(/^mailto:/, ''))}</a>`;
        i += m[0].length;
        continue;
      }
      if ((m = rest.match(/^<\/?[a-zA-Z][a-zA-Z0-9-]*(?:\s+[a-zA-Z_:][-a-zA-Z0-9_:.]*(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*\s*\/?>/)) || (m = rest.match(/^<!--[\s\S]*?-->/))) {
        out += m[0];
        i += m[0].length;
        continue;
      }
    }
    if (c === '!' && s[i + 1] === '[') {
      const r = parseLinkLike(s, i + 1);
      if (r) {
        const src2 = ctx.image(r.href);
        out += `<img src="${esc(src2)}" alt="${esc(stripMd(r.text))}"${r.title ? ` title="${esc(r.title)}"` : ''} loading="lazy">`;
        i = r.end;
        continue;
      }
    }
    if (c === '[') {
      const r = parseLinkLike(s, i);
      if (r) {
        const href = ctx.link(r.href);
        const ext = /^https?:/.test(href);
        out += `<a href="${esc(href)}"${r.title ? ` title="${esc(r.title)}"` : ''}${ext ? ' target="_blank" rel="noopener"' : ''}>${renderInline(r.text, ctx)}</a>`;
        i = r.end;
        continue;
      }
    }
    if ((c === '*' || c === '_') && (m = rest.match(c === '*' ? /^\*\*(?=\S)([\s\S]*?\S)\*\*/ : /^__(?=\S)([\s\S]*?\S)__(?![a-zA-Z0-9])/))) {
      if (c === '*' || !/[a-zA-Z0-9]/.test(s[i - 1] || '')) {
        out += `<strong>${renderInline(m[1], ctx)}</strong>`;
        i += m[0].length;
        continue;
      }
    }
    if ((c === '*' || c === '_') && (m = rest.match(c === '*' ? /^\*(?=[^\s*])([\s\S]*?[^\s*])\*(?!\*)/ : /^_(?=\S)([\s\S]*?\S)_(?![a-zA-Z0-9])/))) {
      if (c === '*' || !/[a-zA-Z0-9]/.test(s[i - 1] || '')) {
        out += `<em>${renderInline(m[1], ctx)}</em>`;
        i += m[0].length;
        continue;
      }
    }
    if (c === '~' && (m = rest.match(/^~~(?=\S)([\s\S]*?\S)~~/))) {
      out += `<del>${renderInline(m[1], ctx)}</del>`;
      i += m[0].length;
      continue;
    }
    if ((c === 'h' || c === 'H') && !/[\w/]/.test(s[i - 1] || '') && (m = rest.match(/^https?:\/\/[^\s<>()]+(?:\([^\s<>()]*\))?[^\s<>()]*/i))) {
      let url = m[0];
      const trail = url.match(/[.,;:!?'"*_~）。，、；：]+$/);
      if (trail) url = url.slice(0, -trail[0].length);
      out += `<a href="${esc(ctx.link(url))}" target="_blank" rel="noopener">${esc(url)}</a>`;
      i += url.length;
      continue;
    }
    if (c === '\n') {
      out += /  $/.test(s.slice(0, i)) ? '<br>\n' : '\n';
      i++;
      continue;
    }
    out += esc(c);
    i++;
  }
  return out;
}

function parseLinkLike(s, open) {
  // s[open] === '['
  let depth = 0;
  let j = open;
  for (; j < s.length; j++) {
    if (s[j] === '\\') { j++; continue; }
    if (s[j] === '`') { const e = s.indexOf('`', j + 1); if (e > -1) j = e; continue; }
    if (s[j] === '[') depth++;
    else if (s[j] === ']') { depth--; if (depth === 0) break; }
  }
  if (depth !== 0 || s[j + 1] !== '(') return null;
  const text = s.slice(open + 1, j);
  let k = j + 2;
  while (s[k] === ' ') k++;
  let href = '';
  if (s[k] === '<') {
    const e = s.indexOf('>', k);
    if (e < 0) return null;
    href = s.slice(k + 1, e);
    k = e + 1;
  } else {
    let paren = 0;
    while (k < s.length && !/\s/.test(s[k])) {
      if (s[k] === '(') paren++;
      else if (s[k] === ')') { if (paren === 0) break; paren--; }
      href += s[k];
      k++;
    }
  }
  while (s[k] === ' ') k++;
  let title = '';
  if (s[k] === '"' || s[k] === "'") {
    const q = s[k];
    const e = s.indexOf(q, k + 1);
    if (e < 0) return null;
    title = s.slice(k + 1, e);
    k = e + 1;
    while (s[k] === ' ') k++;
  }
  if (s[k] !== ')') return null;
  return { text, href, title, end: k + 1 };
}

export function stripMd(s) {
  return String(s)
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/[`*_~]/g, '')
    .trim();
}

/* ---------------- 输出 ---------------- */

function renderBlocks(blocks, ctx, tight = false) {
  return blocks.map((b) => {
    switch (b.t) {
      case 'heading': {
        const html = renderInline(b.text, ctx);
        const id = ctx.headingId(b.text, b.level);
        ctx.headings.push({ level: b.level, id, text: stripMd(b.text) });
        return `<h${b.level} id="${esc(id)}">${html}</h${b.level}>`;
      }
      case 'para':
        return tight ? renderInline(b.text, ctx) : `<p>${renderInline(b.text, ctx)}</p>`;
      case 'code':
        return `<pre${b.lang ? ` data-lang="${esc(b.lang)}"` : ''}><code${b.lang ? ` class="language-${esc(b.lang)}"` : ''}>${highlight(b.lang, b.text)}</code></pre>`;
      case 'hr':
        return '<hr>';
      case 'quote': {
        // GitHub 的提示块：> [!NOTE] / [!TIP] / [!IMPORTANT] / [!WARNING] / [!CAUTION]。
        // 文档和插件 README 都会用到；标题文字交给 CSS，渲染器不需要知道页面语言。
        const first = b.children[0];
        const m = first?.t === 'para' && first.text.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*(?:\n|$)/i);
        if (m) {
          const rest = first.text.slice(m[0].length);
          const children = rest.trim() ? [{ ...first, text: rest }, ...b.children.slice(1)] : b.children.slice(1);
          return `<div class="callout callout-${m[1].toLowerCase()}">${renderBlocks(children, ctx)}</div>`;
        }
        return `<blockquote>${renderBlocks(b.children, ctx)}</blockquote>`;
      }
      case 'html':
        return ctx.html(b.text);
      case 'table': {
        const al = (n) => (b.aligns[n] ? ` style="text-align:${b.aligns[n]}"` : '');
        return `<div class="table-wrap"><table><thead><tr>${b.head.map((h, n) => `<th${al(n)}>${renderInline(h, ctx)}</th>`).join('')}</tr></thead><tbody>${b.rows
          .map((r) => `<tr>${b.head.map((_, n) => `<td${al(n)}>${renderInline(r[n] ?? '', ctx)}</td>`).join('')}</tr>`)
          .join('')}</tbody></table></div>`;
      }
      case 'list': {
        const tag = b.ordered ? 'ol' : 'ul';
        const startAttr = b.ordered && b.start !== 1 ? ` start="${b.start}"` : '';
        const items = b.items.map((it) => {
          const inner = renderBlocks(it.children, ctx, !b.loose);
          const box = it.task === null ? '' : `<input type="checkbox" disabled${it.task ? ' checked' : ''}> `;
          return `<li${it.task === null ? '' : ' class="task"'}>${box}${inner}</li>`;
        });
        return `<${tag}${startAttr}>${items.join('')}</${tag}>`;
      }
      default:
        return '';
    }
  }).join(tight ? '\n' : '\n');
}

/**
 * 渲染 Markdown。
 * @param {string} md
 * @param {{link?:(u:string)=>string, image?:(u:string)=>string, headingPrefix?:string, sanitize?:boolean}} opts
 * @returns {{html:string, headings:{level:number,id:string,text:string}[]}}
 */
export function renderMarkdown(md, opts = {}) {
  const used = new Map();
  const ctx = {
    link: opts.link || ((u) => u),
    image: opts.image || ((u) => u),
    headings: [],
    html: (h) => h,
    headingId(text) {
      const base = (opts.headingPrefix || '') + (slugify(stripMd(text)) || 'section');
      const n = used.get(base) || 0;
      used.set(base, n + 1);
      return n ? `${base}-${n}` : base;
    },
  };
  const lines = String(md).replace(/\r\n?/g, '\n').split('\n');
  let html = renderBlocks(parseBlocks(lines), ctx);
  if (opts.sanitize !== false) {
    // README 和更新日志共用一个页面，文内链接也要指向各自带前缀的标题。
    const link = (href) => {
      if (opts.headingPrefix && href.startsWith('#')) {
        const id = opts.headingPrefix + href.slice(1);
        if (ctx.headings.some((heading) => heading.id === id)) return '#' + id;
      }
      return ctx.link(href);
    };
    html = sanitizeHTML(html, { link, image: ctx.image });
  }
  return { html, headings: ctx.headings };
}

/* ---------------- 白名单过滤 ---------------- */

const ALLOWED = {
  a: ['href', 'title', 'target', 'rel', 'id', 'name'],
  abbr: ['title'], b: [], blockquote: [], br: [], code: ['class'], dd: [], del: [], details: ['open'],
  div: ['align', 'class'], dl: [], dt: [], em: [], h1: ['id', 'align'], h2: ['id', 'align'], h3: ['id', 'align'],
  h4: ['id', 'align'], h5: ['id', 'align'], h6: ['id', 'align'], hr: [], i: [], img: ['src', 'alt', 'title', 'width', 'height', 'align', 'loading'],
  input: ['type', 'disabled', 'checked'], kbd: [], li: ['class'], ol: ['start'], p: ['align'], picture: [], pre: ['data-lang'],
  s: [], source: ['srcset', 'media', 'type'], span: ['class'], strong: [], sub: [], summary: [], sup: [],
  table: [], tbody: [], td: ['align', 'colspan', 'rowspan', 'style'], th: ['align', 'colspan', 'rowspan', 'style'], thead: [], tr: [], ul: [],
};
const DROP_WITH_CONTENT = new Set(['script', 'style', 'iframe', 'object', 'embed', 'template', 'noscript', 'textarea', 'select', 'form', 'svg', 'math']);
const URL_ATTRS = new Set(['href', 'src', 'srcset']);

function safeURL(u) {
  const v = String(u).trim().replace(/[\u0000-\u001f]/g, '');
  if (/^(https?:|mailto:|#|\.{0,2}\/|[^:/?#]+(?:[/?#]|$))/i.test(v) && !/^\s*(javascript|data|vbscript):/i.test(v)) return v;
  return null;
}

/** 只保留白名单里的标签和属性；链接只允许 http(s)、mailto、站内相对路径和锚点。 */
export function sanitizeHTML(html, hooks = {}) {
  let out = '';
  let i = 0;
  const tagRe = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9-]*)((?:\s+[a-zA-Z_:][-a-zA-Z0-9_:.]*(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>/g;
  let m;
  while ((m = tagRe.exec(html))) {
    out += html.slice(i, m.index);
    i = tagRe.lastIndex;
    if (m[0].startsWith('<!--')) continue;
    const closing = m[1] === '/';
    const name = m[2].toLowerCase();
    if (DROP_WITH_CONTENT.has(name)) {
      if (!closing && !m[4]) {
        const end = new RegExp(`</${name}\\s*>`, 'i');
        const rest = html.slice(i);
        const e = rest.search(end);
        if (e > -1) { i += e + rest.slice(e).match(end)[0].length; tagRe.lastIndex = i; }
      }
      continue;
    }
    const allowed = ALLOWED[name];
    if (!allowed) continue; // 不认识的标签去掉，保留里面的文字
    if (closing) { out += `</${name}>`; continue; }
    const attrs = [];
    const attrRe = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*("[^"]*"|'[^']*'|[^\s"'=<>`]+))?/g;
    let a;
    while ((a = attrRe.exec(m[3]))) {
      const an = a[1].toLowerCase();
      if (!allowed.includes(an)) continue;
      let v = a[2] === undefined ? '' : a[2].replace(/^["']|["']$/g, '');
      v = v.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
      if (an === 'style') {
        const ta = v.match(/text-align\s*:\s*(left|right|center)/i);
        if (!ta) continue;
        v = `text-align:${ta[1].toLowerCase()}`;
      }
      if (URL_ATTRS.has(an)) {
        if (an === 'srcset') {
          v = v.split(',').map((part) => {
            const [u, d] = part.trim().split(/\s+/);
            const su = safeURL(u);
            return su ? [hooks.image ? hooks.image(su) : su, d].filter(Boolean).join(' ') : null;
          }).filter(Boolean).join(', ');
          if (!v) continue;
        } else {
          const su = safeURL(v);
          if (su === null) continue;
          v = an === 'src' && hooks.image ? hooks.image(su) : an === 'href' && hooks.link && name === 'a' ? hooks.link(su) : su;
        }
      }
      if (an === 'type' && name === 'input' && v !== 'checkbox') continue;
      if (an === 'class' && !/^[\w\s-]*$/.test(v)) continue;
      attrs.push(v === '' && (an === 'disabled' || an === 'checked' || an === 'open') ? an : `${an}="${esc(v)}"`);
    }
    if (name === 'a' && attrs.some((x) => /^href="https?:/.test(x)) && !attrs.some((x) => x.startsWith('target='))) {
      attrs.push('target="_blank"', 'rel="noopener"');
    }
    if (name === 'input' && !attrs.includes('type="checkbox"')) continue;
    out += `<${name}${attrs.length ? ' ' + attrs.join(' ') : ''}>`;
  }
  out += html.slice(i);
  // 剩下的孤立尖括号转义，避免拼出新标签
  return out.replace(/<(?!\/?(?:[a-z][a-z0-9-]*)(?:\s|>|\/))/gi, '&lt;');
}

/** 拆出文件开头 --- 之间的简单 key: value 头部。 */
export function frontMatter(src) {
  const m = String(src).match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { data: {}, body: src };
  const data = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([\w-]+):\s*(.*)$/);
    if (kv) data[kv[1]] = kv[2].replace(/^["']|["']$/g, '');
  }
  return { data, body: src.slice(m[0].length) };
}
