#!/usr/bin/env node
// 构建整个官网到 dist/。没有任何 npm 依赖，只要 Node 22 及以上。
//
//   node build/build.mjs [--lithe .sources/lithe] [--matrix .sources/matrix] [--store .sources/store] [--core .sources/core]
//                        [--benchmarks DIR] [--out dist] [--cache] [--base-url https://lithe.top] [--allow-missing]
//
// --cache          GitHub API 的响应缓存到 .cache/github，反复本地构建时不再请求。
// --allow-missing  文档目录里还没写的页面显示“正在编写”，不让构建失败（只用于本地预览）。

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { loadAll, warnings, BuildError } from './data.mjs';
import { LANGS, HTML_LANG, tr, ui } from './strings.mjs';
import { makeContext, renderPage, outputPath } from './layout.mjs';
import { renderHome } from './pages/home.mjs';
import { renderPlugins, renderPlugin, pluginsMarkdown, pluginMarkdown } from './pages/plugins.mjs';
import { loadDocs, renderDoc } from './pages/docs.mjs';
import { renderPerformance } from './pages/performance.mjs';
import { renderAPI, apiTarget } from './pages/api.mjs';
import { renderReleases, renderRelease, releaseMarkdown, releaseFeed } from './pages/releases.mjs';
import { renderNotFound } from './pages/notfound.mjs';
import { renderCommunity, renderContributors, renderSponsors } from './pages/community.mjs';
import { pluginPath } from './pages/common.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FOOTER_DOCS = ['install', 'first-project', 'plugins-manage', 'faq'];
const SCREENSHOT_EXT = /\.(png|jpe?g|webp)$/i;

function parseArgs(argv) {
  const opts = { lithe: '.sources/lithe', matrix: '.sources/matrix', store: '.sources/store', core: '.sources/core', out: 'dist', cache: false, baseURL: null, allowMissing: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const value = () => {
      if (i + 1 >= argv.length) throw new BuildError(`${a} 后面缺少参数`);
      return argv[++i];
    };
    if (a === '--lithe') opts.lithe = value();
    else if (a === '--matrix') opts.matrix = value();
    else if (a === '--benchmarks') opts.benchmarks = value();
    else if (a === '--store') opts.store = value();
    else if (a === '--core') opts.core = value();
    else if (a === '--out') opts.out = value();
    else if (a === '--cache') opts.cache = true;
    else if (a === '--base-url') opts.baseURL = value();
    else if (a === '--allow-missing') opts.allowMissing = true;
    else throw new BuildError(`不认识的参数 ${a}`);
  }
  return opts;
}

/** 输出目录会被整个清空，所以不能是仓库根目录、源码目录或仓库外面的路径。 */
function prepareOut(out) {
  const rel = path.relative(ROOT, out);
  if (!rel || rel.startsWith('..') || path.isAbsolute(rel) || ['build', 'content', 'static', 'scripts', '.git', '.sources'].includes(rel.split(path.sep)[0])) {
    throw new BuildError(`输出目录 ${out} 必须是仓库里单独的目录（默认 dist）`);
  }
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
}

function write(out, rel, content) {
  const file = path.join(out, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

function copyDir(from, to, skip = () => false) {
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const src = path.join(from, entry.name);
    const dst = path.join(to, entry.name);
    if (skip(src, entry)) continue;
    if (entry.isDirectory()) {
      fs.mkdirSync(dst, { recursive: true });
      copyDir(src, dst, skip);
    } else if (entry.isFile()) {
      fs.mkdirSync(path.dirname(dst), { recursive: true });
      fs.copyFileSync(src, dst);
    }
  }
}

/** 样式和脚本内容的短哈希，加在引用地址后面，改了就让浏览器重新下载。 */
function assetVersion() {
  const h = crypto.createHash('sha256');
  for (const f of ['static/style.css', 'static/site.js']) h.update(fs.readFileSync(path.join(ROOT, f)));
  return h.digest('hex').slice(0, 10);
}

function screenshots() {
  const dir = path.join(ROOT, 'static/screenshots');
  if (!fs.existsSync(dir)) return new Set();
  return new Set(fs.readdirSync(dir).filter((f) => SCREENSHOT_EXT.test(f)));
}

/** 站内路径（不带语言前缀）到输出文件的相对路径。 */
const mdPath = (lang, target) => path.join(lang === 'zh' ? 'zh' : '', target, 'index.md');

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const out = path.resolve(ROOT, opts.out);
  const data = await loadAll({
    root: ROOT, litheDir: path.resolve(ROOT, opts.lithe), matrixDir: path.resolve(ROOT, opts.matrix),
    benchmarkDir: opts.benchmarks && path.resolve(ROOT, opts.benchmarks),
    storeDir: path.resolve(ROOT, opts.store), coreDir: path.resolve(ROOT, opts.core), cache: opts.cache,
  });
  if (opts.baseURL) data.config.baseURL = opts.baseURL.replace(/\/$/, '');
  data.builtOn = new Date().toISOString().slice(0, 10);
  data.assetVersion = assetVersion();
  data.screenshots = screenshots();

  const docs = loadDocs(ROOT, { allowMissing: opts.allowMissing });
  data.footerDocs = FOOTER_DOCS.map((id) => docs.pages.find((p) => p.id === id)).filter(Boolean).map((p) => ({ id: p.id, title: p.title }));

  prepareOut(out);
  copyDir(path.join(ROOT, 'static'), path.join(out, 'static'), (src) => path.basename(src) === 'README.md' || path.basename(src) === '.DS_Store');
  fs.copyFileSync(path.join(path.resolve(ROOT, opts.lithe), 'desktop/assets/icon.png'), path.join(out, 'static/icon.png'));
  for (const [file, bytes] of data.benchmarks.samples) write(out, 'static/benchmarks/' + file, bytes);

  const sitemap = []; // { target, langs }
  const search = Object.fromEntries(LANGS.map((l) => [l, []]));
  const llms = Object.fromEntries(LANGS.map((l) => [l, { docs: [], full: [] }]));

  const page = (lang, target, render, { sitemapEntry = true } = {}) => {
    const ctx = makeContext({ lang, target, data });
    const result = render(ctx);
    write(out, outputPath(lang, target), renderPage(ctx, result.page || result));
    if (sitemapEntry && !(result.page || result).noindex && lang === 'en') sitemap.push(target);
    return { ctx, result };
  };

  for (const lang of LANGS) {
    page(lang, '', renderHome);

    // 性能页按实验组织，两个语言版本各有一份完整的 Markdown 归档。
    const performance = page(lang, 'performance/', renderPerformance).result;
    write(out, mdPath(lang, 'performance/'), performance.md);
    search[lang].push(...performance.articles);
    llms[lang].full.push(performance.md);

    // 插件
    const { ctx: pctx } = page(lang, 'plugins/', renderPlugins);
    write(out, mdPath(lang, 'plugins/'), pluginsMarkdown(pctx));
    for (const p of data.store.plugins) {
      const target = pluginPath(p);
      const { ctx } = page(lang, target, (c) => renderPlugin(c, p));
      write(out, mdPath(lang, target), pluginMarkdown(ctx, p));
      search[lang].push({ k: 'plugin', t: p.name, u: ctx.url(target).slice(ctx.root.length), d: p.description[lang] || p.description.en, w: [p.id, p.author, ...p.tags].join(' ') });
    }

    // 文档
    for (const d of docs.pages) {
      const target = `docs/${d.id}/`;
      const { ctx, result } = page(lang, target, (c) => renderDoc(c, docs, d));
      if (result.md) {
        write(out, mdPath(lang, target), result.md);
        llms[lang].docs.push({ title: d.title[lang], url: ctx.abs(`${target}index.md`), description: d.description[lang] });
        llms[lang].full.push(result.md);
      }
      search[lang].push({ k: 'doc', t: d.title[lang], u: ctx.url(target).slice(ctx.root.length), d: d.description[lang] || tr(lang, d.group.title), w: result.searchText });
    }

    // 插件 API：每个 API 一页详情，挂在文档“插件 API”下面
    for (const api of data.pluginAPI.apis) {
      const target = apiTarget(api);
      const { ctx, result } = page(lang, target, (c) => renderAPI(c, docs, api));
      write(out, mdPath(lang, target), result.md);
      llms[lang].docs.push({ title: result.page.title, url: ctx.abs(`${target}index.md`), description: result.page.description });
      llms[lang].full.push(result.md);
      search[lang].push({ k: 'doc', u: ctx.url(target).slice(ctx.root.length), ...result.search });
    }

    // 发布说明
    page(lang, 'releases/', renderReleases);
    data.releases.forEach((r, i) => {
      const target = `releases/${r.version}/`;
      const { ctx } = page(lang, target, (c) => renderRelease(c, r, data.releases[i - 1], data.releases[i + 1]));
      write(out, mdPath(lang, target), releaseMarkdown(ctx, r));
    });
    const fctx = makeContext({ lang, target: 'releases/feed.xml', data, file: true });
    write(out, outputPath(lang, 'releases/feed.xml'), releaseFeed(fctx));
    search[lang].push({ k: 'doc', t: ui(lang, 'navReleases'), u: `${lang === 'zh' ? 'zh/' : ''}releases/`, d: tr(lang, { zh: '每个版本的新功能、改进和修复', en: 'What changed in every release' }), w: data.releases.slice(0, 10).map((r) => r.version).join(' ') });

    // 社区：交流群、贡献者、赞助商
    for (const [target, render, w] of [
      ['community/', renderCommunity, `QQ WeChat Discussions Issues ${data.config.community.qqGroup}`],
      ['contributors/', renderContributors, data.community.people.map((p) => p.login).join(' ')],
      ['sponsors/', renderSponsors, [...data.sponsors.featured, ...data.sponsors.sponsors, ...data.sponsors.thanks].map((s) => s.name[lang]).join(' ')],
    ]) {
      const { ctx, result } = page(lang, target, render);
      search[lang].push({ k: 'doc', t: result.title, u: ctx.url(target).slice(ctx.root.length), d: result.description, w });
    }

    // 搜索面板按需加载；地址相对站点根目录，由 site.js 拼上当前页面的 data-root。
    write(out, `search-${lang}.json`, JSON.stringify(search[lang]));
  }

  // 404：GitHub Pages 对所有找不到的路径返回根目录的 404.html。
  {
    const ctx = makeContext({ lang: 'en', target: '404.html', data, file: true, absoluteRoot: true });
    write(out, '404.html', renderPage(ctx, renderNotFound(ctx)));
  }

  write(out, 'sitemap.xml', sitemapXML(data, sitemap));
  fs.copyFileSync(path.join(ROOT, '_redirects'), path.join(out, '_redirects'));
  write(out, 'robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${data.config.baseURL}/sitemap.xml\n`);
  write(out, 'llms.txt', llmsTxt(data, llms));
  write(out, 'llms-full.txt', llmsFull(data, llms));
  write(out, '.nojekyll', '');
  const host = new URL(data.config.baseURL).hostname;
  if (!host.endsWith('github.io') && host !== 'localhost' && host !== '127.0.0.1') write(out, 'CNAME', `${host}\n`);

  const count = countFiles(out);
  console.log(`built ${count} files into ${path.relative(process.cwd(), out) || out} (${docs.pages.length} docs, ${data.store.plugins.length} plugins, ${data.releases.length} releases${docs.missing.length ? `, ${docs.missing.length} doc files missing` : ''})`);
  if (warnings.length) console.log(`${warnings.length} warning(s)`);
}

function sitemapXML(data, targets) {
  const abs = (lang, t) => `${data.config.baseURL}/${lang === 'zh' ? 'zh/' : ''}${t}`;
  const urls = targets
    .map(
      (t) => `  <url>
    <loc>${abs('en', t)}</loc>
${LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${HTML_LANG[l]}" href="${abs(l, t)}"/>`).join('\n')}
  </url>
  <url>
    <loc>${abs('zh', t)}</loc>
${LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${HTML_LANG[l]}" href="${abs(l, t)}"/>`).join('\n')}
  </url>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="utf-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}

/** https://llmstxt.org/ 格式：标题、一句话简介，再按小节列出 Markdown 副本。 */
function llmsTxt(data, llms) {
  const base = data.config.baseURL;
  const line = (d) => `- [${d.title}](${d.url})${d.description ? `: ${d.description}` : ''}`;
  return `# Lithe

> Lithe is a native, plugin-first IDE for macOS, Windows and Linux. The interface is built with Viva, a native UI framework written in Go, on top of a Rust Core; language servers, build tools and debuggers come from plugins that start on demand. Open source under Apache-2.0.

Every page on this site has a Markdown copy at the same address with \`index.md\` appended. Chinese pages live under ${base}/zh/.

## Docs

${llms.en.docs.map(line).join('\n')}

## Performance

- [Performance reports](${base}/performance/index.md)
- [性能实验报告](${base}/zh/performance/index.md)

## Plugins

- [All plugins](${base}/plugins/index.md): every plugin in the Lithe Store with its latest version and platforms.
${data.store.plugins.map((p) => `- [${p.name}](${base}/${pluginPath(p)}index.md): ${p.description.en}`).join('\n')}

## Releases

${data.releases
  .slice(0, 10)
  .map((r) => `- [Lithe ${r.version}](${base}/releases/${r.version}/index.md)${r.date ? ` (${r.date})` : ''}: ${r.en.summary}`)
  .join('\n')}

## Optional

- [Full docs in one file](${base}/llms-full.txt)
- [中文文档](${base}/zh/docs/install/index.md)
- [Source code](https://github.com/${data.config.repos.lithe})
- [Plugin development guide](${data.config.links.pluginGuide})
`;
}

function llmsFull(data, llms) {
  const sep = '\n\n---\n\n';
  return `# Lithe documentation\n\n> English docs first, then the Chinese docs (中文文档在后半部分). Built ${data.builtOn}.${sep}${llms.en.full.join(sep)}${sep}# Lithe 中文文档${sep}${llms.zh.full.join(sep)}\n`;
}

function countFiles(dir) {
  let n = 0;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) n += e.isDirectory() ? countFiles(path.join(dir, e.name)) : 1;
  return n;
}

main().catch((err) => {
  if (err instanceof BuildError) {
    console.error(`error: ${err.message}`);
  } else {
    console.error(err);
  }
  process.exit(1);
});
