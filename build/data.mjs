// 构建期数据加载。所有内容都在构建时从固定来源读取，页面运行时不再请求 GitHub：
//   - Lithe-IDEA 最新稳定版标签上的 README、发布说明、功能矩阵和图标（.sources/lithe）
//   - Lithe-store main 上的插件索引和推荐规则（.sources/store）
//   - GitHub API：发布日期与下载文件、插件 README 与更新说明、星数与贡献者
// 任何一个来源读取失败都让构建失败，不用旧数据或空数据顶替；只有“来源本身就缺”的情况
// （某个版本没有 GitHub Release、插件仓库没有 README）记为警告，页面相应留空。

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { renderMarkdown, stripMd } from './markdown.mjs';

export class BuildError extends Error {}

export const warnings = [];
export function warn(message) {
  warnings.push(message);
  console.warn(`warning: ${message}`);
}

const readJSON = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const day = (value) => (value ? String(value).slice(0, 10) : null);

function must(cond, message) {
  if (!cond) throw new BuildError(message);
}

/* ------------------------------------------------------------------ GitHub */

/**
 * 创建 GitHub REST 客户端。令牌依次取 GITHUB_TOKEN、GH_TOKEN、`gh auth token`；
 * cacheDir 非空时把响应（含 404）存盘，本地反复构建不重复请求。
 */
export function createGitHub({ cacheDir = null } = {}) {
  let token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
  if (!token) {
    try {
      token = execFileSync('gh', ['auth', 'token'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    } catch {
      token = '';
    }
  }
  if (!token) warn('没有 GitHub 令牌，按匿名限额请求（每小时 60 次），可能不够用');
  if (cacheDir) fs.mkdirSync(cacheDir, { recursive: true });

  async function request(url) {
    const full = url.startsWith('https://') ? url : `https://api.github.com${url}`;
    const key = crypto.createHash('sha256').update(full).digest('hex').slice(0, 32);
    const file = cacheDir ? path.join(cacheDir, `${key}.json`) : null;
    if (file && fs.existsSync(file)) return readJSON(file);

    let lastError;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const res = await fetch(full, {
          headers: {
            Accept: 'application/vnd.github+json',
            'X-GitHub-Api-Version': '2022-11-28',
            'User-Agent': 'lithe-website-build',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          signal: AbortSignal.timeout(30_000),
        });
        if (res.status >= 500) throw new Error(`HTTP ${res.status}`);
        const result = { status: res.status, body: null, next: null };
        if (res.ok) {
          result.body = await res.json();
          const link = res.headers.get('link') || '';
          const m = link.match(/<([^>]+)>;\s*rel="next"/);
          result.next = m ? m[1] : null;
        } else if (res.status !== 404) {
          const text = await res.text();
          throw new BuildError(`GitHub API ${res.status} ${full}: ${text.slice(0, 300)}`);
        }
        if (file) fs.writeFileSync(file, JSON.stringify(result));
        return result;
      } catch (error) {
        if (error instanceof BuildError) throw error;
        lastError = error;
        await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)));
      }
    }
    throw new BuildError(`GitHub API 请求失败 ${full}: ${lastError?.message}`);
  }

  return {
    /** 读取一个资源；404 视为构建失败。 */
    async get(url) {
      const r = await request(url);
      must(r.status === 200, `GitHub API 404 ${url}`);
      return r.body;
    },
    /** 读取一个可能不存在的资源；404 返回 null。 */
    async optional(url) {
      const r = await request(url);
      return r.status === 200 ? r.body : null;
    },
    /** 按 Link 头逐页读取列表接口。 */
    async paginate(url) {
      let next = url + (url.includes('?') ? '&' : '?') + 'per_page=100';
      const all = [];
      while (next) {
        const r = await request(next);
        must(r.status === 200, `GitHub API 404 ${url}`);
        all.push(...r.body);
        next = r.next;
      }
      return all;
    },
  };
}

/* ------------------------------------------------------------------ 表格 */

function splitRow(line) {
  const cells = [];
  let cur = '';
  let code = false;
  const body = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  for (let i = 0; i < body.length; i++) {
    const c = body[i];
    if (c === '\\' && body[i + 1] === '|') {
      cur += '|';
      i++;
    } else if (c === '`') {
      code = !code;
      cur += c;
    } else if (c === '|' && !code) {
      cells.push(cur.trim());
      cur = '';
    } else cur += c;
  }
  cells.push(cur.trim());
  return cells;
}

/** 取某个标题下的第一张 Markdown 表格，单元格去掉强调标记。 */
function tableAfter(markdown, headingRe) {
  const lines = markdown.split('\n');
  const start = lines.findIndex((l) => headingRe.test(l));
  must(start >= 0, `README 里找不到标题 ${headingRe}`);
  let i = start + 1;
  while (i < lines.length && !lines[i].trim().startsWith('|')) {
    must(!/^#{1,6}\s/.test(lines[i]), `README 标题 ${headingRe} 下没有表格`);
    i++;
  }
  const rows = [];
  for (; i < lines.length && lines[i].trim().startsWith('|'); i++) rows.push(splitRow(lines[i]));
  must(rows.length >= 3, `README 标题 ${headingRe} 下的表格为空`);
  const clean = (s) => stripMd(s).replace(/\s+/g, ' ').trim();
  return {
    title: stripMd(lines[start].replace(/^#+\s*/, '')),
    headers: rows[0].map(clean),
    rows: rows.slice(2).map((r) => r.map(clean)),
  };
}

/* ------------------------------------------------------------------ 性能 */

const num = (s) => {
  const m = String(s).replace(/,/g, '').match(/-?\d+(?:\.\d+)?/);
  return m ? Number(m[0]) : null;
};

/**
 * 读取 README 的两张性能表。原表格原样保留给性能页；首页用到的数字按列名定位，
 * 列名或行名对不上时构建失败，避免首页悄悄显示错位的数据。
 */
export function loadBenchmarks(readme) {
  const startup = tableAfter(readme, /^###\s+Layer 1\b/);
  const latency = tableAfter(readme, /^###\s+Layer 2\b/);
  const col = (re) => {
    const i = startup.headers.findIndex((h) => re.test(h));
    must(i >= 0, `性能表缺少列 ${re}`);
    return i;
  };
  const c = {
    shown: col(/window shown/i),
    idle: col(/startup to idle/i),
    steady: col(/steady memory/i),
    peak: col(/peak memory/i),
    cpu: col(/idle cpu/i),
    cpuTime: col(/cumulative cpu/i),
    procs: col(/processes/i),
  };
  const editors = startup.rows.map((r) => {
    const [, name, version] = r[0].match(/^(.*?)\s+([\d.]+)$/) || [null, r[0], ''];
    return {
      name,
      version,
      label: r[0],
      shown: num(r[c.shown]),
      idle: num(r[c.idle]),
      steady: num(r[c.steady]),
      peak: num(r[c.peak]),
      cpu: num(r[c.cpu]),
      cpuTime: num(r[c.cpuTime]),
      procs: r[c.procs],
    };
  });
  const lithe = editors.find((e) => e.name === 'Lithe');
  must(lithe, '性能表里没有 Lithe 这一行');

  const li = latency.headers.findIndex((h) => h === 'Lithe');
  must(li > 0, '交互延迟表缺少 Lithe 列');
  const metric = (re) => {
    const row = latency.rows.find((r) => re.test(r[0]));
    must(row, `交互延迟表缺少 ${re} 这一行`);
    const others = latency.headers
      .map((h, i) => ({ name: h, value: row[i] }))
      .filter((x, i) => i > 0 && i !== li);
    return { label: row[0], lithe: row[li], others };
  };
  // “首次响应 / 画面稳定”取后一个数，“输入 / 退格”取前一个数。
  const pick = (cell, which) => num(String(cell).split('/')[which]);
  const definition = metric(/^Go to Definition/i);
  const typing = metric(/^Typing/i);
  const highlight = {
    definition: {
      lithe: pick(definition.lithe, 1),
      others: definition.others.map((o) => ({ name: o.name, value: pick(o.value, 1) })),
    },
    typing: {
      lithe: pick(typing.lithe, 0),
      others: typing.others.map((o) => ({ name: o.name, value: pick(o.value, 0) })),
    },
  };
  return { startup, latency, editors, lithe, highlight };
}

/* ------------------------------------------------------------------ 发布说明 */

function semverKey(v) {
  const [core, pre] = v.split('-');
  const parts = core.split('.').map(Number);
  return { parts, pre: pre || null };
}
export function compareVersions(a, b) {
  const x = semverKey(a);
  const y = semverKey(b);
  for (let i = 0; i < 3; i++) if (x.parts[i] !== y.parts[i]) return x.parts[i] - y.parts[i];
  if (x.pre === y.pre) return 0;
  if (!x.pre) return 1;
  if (!y.pre) return -1;
  return x.pre < y.pre ? -1 : 1;
}

const RE_ZH = /^##\s+中文\s*$/;
const RE_EN = /^##\s+English\s*$/;
const RE_THANKS_ZH = /^###\s+🙌\s*感谢贡献者/;
const RE_THANKS_EN = /^###\s+🙌\s*Contributors/;

/** 把发布说明按 中文 / English / 两个致谢块切开，致谢块各归各的语言。 */
export function splitRelease(src) {
  const lines = src.replace(/\r\n/g, '\n').split('\n');
  const marks = [];
  lines.forEach((l, i) => {
    if (RE_ZH.test(l)) marks.push({ i, kind: 'zh' });
    else if (RE_EN.test(l)) marks.push({ i, kind: 'en' });
    else if (RE_THANKS_ZH.test(l)) marks.push({ i, kind: 'thanksZh' });
    else if (RE_THANKS_EN.test(l)) marks.push({ i, kind: 'thanksEn' });
  });
  const has = (k) => marks.some((m) => m.kind === k);
  if (!has('zh') || !has('en')) {
    // 早期版本只有英文正文：中英文页面共用同一份。
    const body = trimBlock(lines);
    return { bilingual: false, zh: body, en: body };
  }
  const section = (kind) => {
    const k = marks.findIndex((m) => m.kind === kind);
    if (k < 0) return [];
    const end = k + 1 < marks.length ? marks[k + 1].i : lines.length;
    // 语言块的标题行本身不要；致谢块保留标题。
    const from = kind === 'zh' || kind === 'en' ? marks[k].i + 1 : marks[k].i;
    return lines.slice(from, end);
  };
  const zh = trimBlock([...trimBlock(section('zh')).split('\n'), '', ...section('thanksZh')]);
  const en = trimBlock([...trimBlock(section('en')).split('\n'), '', ...section('thanksEn')]);
  return { bilingual: true, zh: shiftHeadings(zh), en: shiftHeadings(en) };
}

function trimBlock(lines) {
  const out = [...lines];
  const blank = (l) => l === undefined || /^\s*$/.test(l) || /^\s*(-{3,}|\*{3,})\s*$/.test(l);
  while (out.length && blank(out[0])) out.shift();
  while (out.length && blank(out[out.length - 1])) out.pop();
  return out.join('\n');
}

/** 去掉语言标题后，### 升为 ##、#### 升为 ###，让每页的标题层级从 h2 开始。 */
function shiftHeadings(md) {
  let fence = false;
  return md
    .split('\n')
    .map((l) => {
      if (/^\s*(```|~~~)/.test(l)) fence = !fence;
      return !fence && /^#{3,6}\s/.test(l) ? l.slice(1) : l;
    })
    .join('\n');
}

/** 摘要：正文开头第一段文字；早期只有列表的版本取第一条。 */
function summaryOf(md) {
  const lines = md.split('\n');
  let para = [];
  for (const l of lines) {
    if (/^\s*$/.test(l)) {
      if (para.length) break;
      continue;
    }
    if (/^#{1,6}\s|^\s*(```|>|\|)/.test(l)) {
      if (para.length) break;
      continue;
    }
    if (/^\s*([-*+]|\d+\.)\s/.test(l)) {
      // 正文以列表开头（早期版本）时取第一条。
      if (!para.length) para = [l.replace(/^\s*([-*+]|\d+\.)\s+/, '')];
      break;
    }
    para.push(l.trim());
  }
  return stripMd(para.join(' ')).replace(/\s+/g, ' ').trim();
}

/** 数 ✨ / ⚡ / 🛠 三个小节各有几条顶层列表项。 */
function countChanges(md) {
  const counts = { feat: 0, improve: 0, fix: 0 };
  let cur = null;
  for (const l of md.split('\n')) {
    const h = l.match(/^#{2,6}\s+(.*)$/);
    if (h) {
      cur = h[1].includes('✨') ? 'feat' : h[1].includes('⚡') ? 'improve' : h[1].includes('🛠') ? 'fix' : null;
      continue;
    }
    if (cur && /^[-*+]\s/.test(l)) counts[cur]++;
  }
  return counts.feat + counts.improve + counts.fix ? counts : null;
}

const RE_RELEASE_TAG = /^(?:desktop-)?v(\d+\.\d+\.\d+)$/;

/**
 * 读取 docs/releases 下的全部发布说明，日期取对应 GitHub Release 的发布时间。
 * @returns {{list: object[], byTag: Map<string, object>}}
 */
export function loadReleases(litheDir, ghReleases) {
  const dir = path.join(litheDir, 'docs/releases');
  const published = new Map();
  for (const r of ghReleases) {
    if (r.draft || r.prerelease) continue;
    const m = r.tag_name.match(RE_RELEASE_TAG);
    if (!m) continue;
    // 同一版本既有 vX 又有 desktop-vX 时取较早发布的那个。
    const prev = published.get(m[1]);
    if (!prev || r.published_at < prev.published_at) published.set(m[1], r);
  }
  const list = [];
  for (const file of fs.readdirSync(dir)) {
    const m = file.match(/^v(\d+\.\d+\.\d+)\.md$/);
    if (!m) continue;
    const version = m[1];
    const src = fs.readFileSync(path.join(dir, file), 'utf8');
    const parts = splitRelease(src);
    const gh = published.get(version);
    if (!gh) warn(`发布说明 ${file} 没有对应的 GitHub 正式版 Release，页面不显示日期`);
    list.push({
      version,
      file: `docs/releases/${file}`,
      tag: gh?.tag_name || null,
      url: gh?.html_url || null,
      date: day(gh?.published_at),
      bilingual: parts.bilingual,
      zh: { md: parts.zh, summary: summaryOf(parts.zh) },
      en: { md: parts.en, summary: summaryOf(parts.en) },
      counts: countChanges(parts.zh) || countChanges(parts.en),
    });
  }
  must(list.length, 'docs/releases 下没有发布说明');
  list.sort((a, b) => compareVersions(b.version, a.version));
  return list;
}

/* ------------------------------------------------------------------ 下载 */

const ASSET_KINDS = [
  ['macArm64', /-darwin-arm64\.dmg$/],
  ['macX64', /-darwin-amd64\.dmg$/],
  ['windowsX64', /-windows-amd64-setup\.exe$/],
  ['debX64', /_amd64\.deb$/],
  ['debArm64', /_arm64\.deb$/],
  ['rpmX64', /\.x86_64\.rpm$/],
  ['rpmArm64', /\.aarch64\.rpm$/],
  ['tarX64', /-linux-amd64\.tar\.gz$/],
  ['tarArm64', /-linux-arm64\.tar\.gz$/],
];

/** 当前稳定版的下载文件，按平台分好。 */
export function loadDownloads(tag, ghReleases) {
  const rel = ghReleases.find((r) => r.tag_name === tag);
  must(rel, `GitHub 上找不到稳定版 Release ${tag}`);
  must(!rel.draft && !rel.prerelease, `${tag} 不是正式版`);
  const assets = {};
  for (const a of rel.assets) {
    const kind = ASSET_KINDS.find(([, re]) => re.test(a.name));
    if (kind) assets[kind[0]] = { name: a.name, url: a.browser_download_url, size: a.size };
  }
  for (const k of ['macArm64', 'macX64', 'windowsX64']) {
    if (!assets[k]) warn(`${tag} 缺少下载文件 ${k}`);
  }
  const m = tag.match(RE_RELEASE_TAG);
  return { tag, version: m ? m[1] : tag, date: day(rel.published_at), url: rel.html_url, assets };
}

/* ------------------------------------------------------------------ 功能矩阵 */

export function loadMatrix(litheDir) {
  const dir = path.join(litheDir, 'shared/platform-feature-matrix');
  const meta = readJSON(path.join(dir, 'metadata.json'));
  must(meta.statusDefinitions?.implementation && meta.statusDefinitions?.verification, '功能矩阵 metadata.json 缺少状态定义');
  const features = fs
    .readdirSync(path.join(dir, 'features'))
    .filter((f) => f.endsWith('.json'))
    .map((f) => readJSON(path.join(dir, 'features', f)));
  must(features.length, '功能矩阵没有能力项');
  const counts = {};
  for (const p of ['macos', 'windows']) {
    counts[p] = { implementation: {}, verification: {} };
    for (const f of features) {
      const s = f[p] || {};
      const impl = s.implementationStatus || 'unassessed';
      const ver = s.verificationStatus || 'pending';
      counts[p].implementation[impl] = (counts[p].implementation[impl] || 0) + 1;
      counts[p].verification[ver] = (counts[p].verification[ver] || 0) + 1;
    }
  }
  const areaCount = new Map();
  for (const f of features) areaCount.set(f.area, (areaCount.get(f.area) || 0) + 1);
  const areas = [...areaCount].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh')).map(([name, count]) => ({ name, count }));
  const order = new Map(areas.map((a, i) => [a.name, i]));
  features.sort((a, b) => order.get(a.area) - order.get(b.area) || String(a.group).localeCompare(String(b.group), 'zh') || a.id.localeCompare(b.id));
  return {
    lastReviewed: meta.lastReviewed,
    review: meta.review,
    definitions: meta.statusDefinitions,
    features: features.map((f) => ({
      id: f.id,
      area: f.area,
      group: f.group,
      capability: f.capability,
      title: String(f.capability || f.id).split(/[：:]/)[0],
      macos: { impl: f.macos?.implementationStatus || 'unassessed', verify: f.macos?.verificationStatus || 'pending' },
      windows: { impl: f.windows?.implementationStatus || 'unassessed', verify: f.windows?.verificationStatus || 'pending' },
      notes: f.notes || '',
    })),
    total: features.length,
    counts,
    areas,
  };
}

/* ------------------------------------------------------------------ 插件 */

// 按顺序取第一个命中的标签作为分类；都没有就算“工具”。
const CATEGORY_TAGS = [
  ['agent', 'agent'],
  ['language', 'lang'],
  ['build', 'build'],
  ['debug', 'debug'],
  ['vcs', 'vcs'],
];
export const categoryOf = (tags = []) => (CATEGORY_TAGS.find(([t]) => tags.includes(t)) || [null, 'tool'])[1];

function parseRepo(url) {
  const m = String(url || '').match(/^https:\/\/github\.com\/([^/]+)\/([^/#?]+)/);
  return m ? { owner: m[1], repo: m[2].replace(/\.git$/, '') } : null;
}

/** README 所在目录：多插件仓库的 homepage 形如 …/tree/<ref>/<dir>#readme。 */
function readmeDir(plugin, repo) {
  const m = String(plugin.homepage || '').match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/tree\/[^/]+\/([^#?]+)/);
  if (m && m[1].toLowerCase() === repo.owner.toLowerCase() && m[2].toLowerCase() === repo.repo.toLowerCase()) {
    return m[3].replace(/\/+$/, '');
  }
  return '';
}

/** 图标地址里固定的提交；README 按同一个提交取，不跟 main 漂。 */
function pinnedRef(plugin, repo) {
  const m = String(plugin.icon || '').match(/^https:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\/([0-9a-f]{40})\//);
  if (m && m[1].toLowerCase() === repo.owner.toLowerCase() && m[2].toLowerCase() === repo.repo.toLowerCase()) return m[3];
  return null;
}

const releaseTagOf = (url) => {
  const m = String(url || '').match(/\/releases\/download\/([^/]+)\//);
  return m ? decodeURIComponent(m[1]) : null;
};

/** 仓库内相对路径改写为 GitHub 上固定提交的地址。 */
function repoResolver({ owner, repo }, ref, baseDir) {
  const resolve = (href) => {
    const [, p, rest] = href.match(/^([^?#]*)(.*)$/);
    const joined = p.startsWith('/') ? p.slice(1) : path.posix.join(baseDir || '.', p);
    const norm = path.posix.normalize(joined).replace(/^(\.\.\/)+/, '').replace(/^\.\/?/, '');
    return { norm, rest };
  };
  const external = (u) => /^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(u);
  return {
    link(u) {
      if (!u || external(u)) return u;
      const { norm, rest } = resolve(u);
      return `https://github.com/${owner}/${repo}/blob/${ref}/${norm}${rest}`;
    },
    image(u) {
      if (!u || external(u)) {
        const m = String(u).match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/(.+)$/);
        return m ? `https://raw.githubusercontent.com/${m[1]}/${m[2]}/${m[3]}` : u;
      }
      const { norm, rest } = resolve(u);
      return `https://raw.githubusercontent.com/${owner}/${repo}/${ref}/${norm}${rest.replace(/^#.*/, '')}`;
    },
  };
}

const decode64 = (s) => Buffer.from(String(s).replace(/\n/g, ''), 'base64').toString('utf8');

async function loadReadme(gh, repo, ref, dir, plugin) {
  const q = ref ? `?ref=${ref}` : '';
  const doc = dir
    ? await gh.optional(`/repos/${repo.owner}/${repo.repo}/readme/${dir}${q}`)
    : await gh.optional(`/repos/${repo.owner}/${repo.repo}/readme${q}`);
  if (!doc) {
    warn(`插件 ${plugin.id} 的仓库在 ${ref || '默认分支'} 上没有 README`);
    return null;
  }
  const readmePath = doc.path;
  const base = path.posix.dirname(readmePath);
  const usedRef = ref || (await gh.get(`/repos/${repo.owner}/${repo.repo}`)).default_branch;
  const resolver = repoResolver(repo, usedRef, base === '.' ? '' : base);
  const render = (md) => renderMarkdown(md, { ...resolver, headingPrefix: 'readme-' }).html;
  const out = {
    url: `https://github.com/${repo.owner}/${repo.repo}/blob/${usedRef}/${readmePath}`,
    en: { md: decode64(doc.content), html: render(decode64(doc.content)) },
    zh: null,
  };
  // 有中文 README 就给中文页用，没有就用同一份。
  for (const name of ['README.zh-CN.md', 'README.zh-Hans.md', 'README.zh.md']) {
    const p = base === '.' ? name : `${base}/${name}`;
    const zh = await gh.optional(`/repos/${repo.owner}/${repo.repo}/contents/${p}?ref=${usedRef}`);
    if (zh?.content) {
      out.zh = { md: decode64(zh.content), html: render(decode64(zh.content)) };
      break;
    }
  }
  return out;
}

/**
 * 读取 Store 索引和推荐规则，再补上每个插件的 README 与各版本的更新说明。
 */
export async function loadStore(storeDir, gh) {
  const index = readJSON(path.join(storeDir, 'lithe-plugin-index.json'));
  must(Array.isArray(index.plugins) && index.plugins.length, 'Store 索引没有插件');
  const recFile = readJSON(path.join(storeDir, 'lithe-plugin-recommendations.json'));
  must(Array.isArray(recFile.recommendations), 'Store 推荐规则缺少 recommendations 数组');

  const repoReleases = new Map();
  const releasesOf = async (repo) => {
    const key = `${repo.owner}/${repo.repo}`.toLowerCase();
    if (!repoReleases.has(key)) {
      const list = await gh.paginate(`/repos/${repo.owner}/${repo.repo}/releases`);
      repoReleases.set(key, new Map(list.filter((r) => !r.draft).map((r) => [r.tag_name, r])));
    }
    return repoReleases.get(key);
  };

  const plugins = [];
  for (const p of index.plugins) {
    const repo = parseRepo(p.repository);
    must(repo, `插件 ${p.id} 的 repository 不是 GitHub 仓库地址`);
    const releases = await releasesOf(repo);
    const resolver = repoResolver(repo, 'HEAD', '');
    const versions = [...p.versions]
      .sort((a, b) => compareVersions(b.version, a.version))
      .map((v) => {
        const tag = releaseTagOf(v.downloads?.[0]?.downloadURL);
        const rel = tag ? releases.get(tag) : null;
        if (!rel) warn(`插件 ${p.id} ${v.version} 找不到 GitHub Release ${tag || '(下载地址里没有标签)'}`);
        const notes = rel?.body?.trim() ? renderMarkdown(rel.body, { ...resolver, headingPrefix: `v${v.version}-` }).html : null;
        return {
          version: v.version,
          date: day(v.releaseDate) || day(rel?.published_at),
          pluginAPIVersion: v.pluginAPIVersion,
          requires: v.requires || {},
          platforms: [...new Set((v.downloads || []).flatMap((d) => d.platforms || []))],
          tag,
          releaseURL: rel?.html_url || null,
          notes,
        };
      });
    must(versions.length, `插件 ${p.id} 没有版本`);
    const ref = pinnedRef(p, repo) || versions[0].tag;
    const readme = await loadReadme(gh, repo, ref, readmeDir(p, repo), p);
    plugins.push({
      id: p.id,
      name: p.name,
      author: p.author || '',
      repository: p.repository,
      homepage: p.homepage || p.repository,
      license: p.license || '',
      icon: p.icon || '',
      tags: p.tags || [],
      category: categoryOf(p.tags),
      description: { en: p.description || '', zh: p.localizedDescriptions?.['zh-Hans'] || p.description || '' },
      latest: versions[0],
      platforms: versions[0].platforms,
      versions,
      readme,
    });
  }

  const ids = new Set(plugins.map((p) => p.id));
  const recommendations = [];
  for (const r of recFile.recommendations) {
    if (!ids.has(r.pluginID)) {
      warn(`推荐规则引用了索引里没有的插件 ${r.pluginID}，已跳过`);
      continue;
    }
    recommendations.push({
      pluginID: r.pluginID,
      markers: r.markers || [],
      extensions: (r.extensions || []).map((e) => e.toLowerCase()),
      coveredBy: (r.coveredBy || []).filter((id) => ids.has(id)),
    });
  }
  plugins.sort((a, b) => String(b.latest.date || '').localeCompare(String(a.latest.date || '')) || a.name.localeCompare(b.name));
  return { plugins, recommendations };
}

/* ------------------------------------------------------------------ 社区 */

export async function loadCommunity(gh, repoFullName) {
  const repo = await gh.get(`/repos/${repoFullName}`);
  const contributors = (await gh.paginate(`/repos/${repoFullName}/contributors`))
    .filter((c) => c.type === 'User' && !/\[bot\]$/i.test(c.login))
    .map((c) => ({ login: c.login, avatar: c.avatar_url, url: c.html_url, contributions: c.contributions }));
  return { stars: repo.stargazers_count, contributors };
}

/* ------------------------------------------------------------------ 汇总 */

export async function loadAll({ root, litheDir, storeDir, cache }) {
  const config = readJSON(path.join(root, 'site.config.json'));
  const source = readJSON(path.join(litheDir, '.source.json'));
  const storeSource = readJSON(path.join(storeDir, '.source.json'));
  must(source.tag, '.sources/lithe/.source.json 缺少 tag');
  const gh = createGitHub({ cacheDir: cache ? path.join(root, '.cache/github') : null });

  const readme = fs.readFileSync(path.join(litheDir, 'README.md'), 'utf8');
  const ghReleases = await gh.paginate(`/repos/${config.repos.lithe}/releases`);
  const releases = loadReleases(litheDir, ghReleases);
  const downloads = loadDownloads(source.tag, ghReleases);
  const benchmarks = loadBenchmarks(readme);
  const matrix = loadMatrix(litheDir);
  const store = await loadStore(storeDir, gh);
  const community = await loadCommunity(gh, config.repos.lithe);

  return { config, source: { lithe: source, store: storeSource }, releases, downloads, benchmarks, matrix, store, community };
}
