// 构建期数据加载。所有内容都在构建时从固定来源读取，页面运行时不再请求 GitHub：
//   - Lithe-IDEA 最新稳定版标签上的 发布说明和图标（.sources/lithe）
//   - Lithe-IDEA main 上的功能矩阵与实验报告（.sources/matrix）
//   - Lithe-store main 上的插件索引和推荐规则（.sources/store）
//   - GitHub API：发布日期与下载文件、插件 README 与更新说明、插件星数与下载量、
//     主仓库和 Core 仓库的星数、提交、已合并 PR 与贡献者
//   - 官网仓库自己的 content/sponsors.json（赞助商）
// 任何一个来源读取失败都让构建失败，不用旧数据或空数据顶替；只有“来源本身就缺”的情况
// （某个版本没有 GitHub Release、插件仓库没有 README）记为警告，页面相应留空。

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { renderMarkdown, stripMd } from './markdown.mjs';
import { MATRIX_PLATFORMS } from './strings.mjs';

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
          const last = link.match(/<([^>]+)>;\s*rel="last"/);
          result.lastPage = last ? Number(new URL(last[1]).searchParams.get('page')) || null : null;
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
    /** 列表接口的总条数：每页 1 条时，Link 头里 rel="last" 的页码就是总数。 */
    async count(url) {
      const r = await request(url + (url.includes('?') ? '&' : '?') + 'per_page=1');
      must(r.status === 200, `GitHub API 404 ${url}`);
      return r.lastPage ?? r.body.length;
    },
    /** GraphQL 查询。没有令牌时 GitHub 不接受匿名 GraphQL，返回 null，由调用方决定怎样处理。 */
    async graphql(query, variables = {}) {
      if (!token) return null;
      const key = crypto.createHash('sha256').update(JSON.stringify({ query, variables })).digest('hex').slice(0, 32);
      const file = cacheDir ? path.join(cacheDir, `gql-${key}.json`) : null;
      if (file && fs.existsSync(file)) return readJSON(file);
      let lastError;
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const res = await fetch('https://api.github.com/graphql', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'User-Agent': 'lithe-website-build', Authorization: `Bearer ${token}` },
            body: JSON.stringify({ query, variables }),
            signal: AbortSignal.timeout(30_000),
          });
          if (res.status >= 500) throw new Error(`HTTP ${res.status}`);
          const body = await res.json();
          if (!res.ok || body.errors) throw new BuildError(`GitHub GraphQL ${res.status}: ${JSON.stringify(body.errors || body).slice(0, 300)}`);
          if (file) fs.writeFileSync(file, JSON.stringify(body.data));
          return body.data;
        } catch (error) {
          if (error instanceof BuildError) throw error;
          lastError = error;
          await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)));
        }
      }
      throw new BuildError(`GitHub GraphQL 请求失败: ${lastError?.message}`);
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

/* ------------------------------------------------------------------ 性能报告 */

// 图表读取同一份实验的第一张结果表，按英文表头定位列。保留报告中的精度和单位。
function firstTable(body, file) {
  const lines = body.match(/^\|.*(?:\n\|.*)+/m)?.[0].split('\n') || [];
  must(lines.length >= 3, file + ' 缺少对比表');
  const [headers, divider, ...rows] = lines.map((line) => splitRow(line).map(stripMd));
  must(divider.length === headers.length && divider.every((cell) => /^:?-+:?$/.test(cell)), file + ' 表格分隔行无效');
  must(rows.every((row) => row.length === headers.length), file + ' 表格列数不一致');
  return { headers, rows };
}

function comparison(chart, articles, file) {
  must(chart.zh && chart.en && Array.isArray(chart.columns) && chart.columns.length, file + ' 缺少图表说明或指标');
  const en = firstTable(articles.en.body, file);
  const zh = firstTable(articles.zh.body, file);
  must(en.headers.length === zh.headers.length && en.rows.length === zh.rows.length, file + ' 中英文对比表行数不一致');
  const metrics = chart.columns.map((column) => {
    const index = en.headers.indexOf(column);
    must(index > 0 && zh.headers[index], file + ' 缺少指标 ' + column);
    const unit = en.rows[0][index].split(' ')[1];
    const rows = en.rows.map((row, i) => {
      const cell = row[index];
      const match = cell.match(/^(\d+(?:\.\d+)?)(?: (s|ms|MB|MiB))?$/);
      must(match && match[2] === unit && zh.rows[i][index] === cell && zh.rows[i][0] === row[0], file + ' 中英文对比表数据不匹配或格式异常 ' + row[0] + ' / ' + column);
      return { label: row[0], name: row[0].split(/\s+\d+\./)[0], value: Number(match[1]), cell };
    });
    return { title: { en: column, zh: zh.headers[index] }, rows };
  });
  return { caption: { zh: chart.zh, en: chart.en }, metrics };
}

export function loadBenchmarks(dir) {
  const suffix = '.benchmark.json';
  must(fs.existsSync(dir), '找不到实验报告目录 ' + dir + '，请重新导出主仓库 main 或用 --benchmarks 指定本地报告目录');
  const files = fs.readdirSync(dir).filter((name) => name.endsWith(suffix));
  must(files.length, dir + ' 缺少性能报告');
  const samples = new Map();
  const reports = files.map((file) => {
    const id = file.slice(0, -suffix.length);
    const { version, project, date = '', files: sources, chart } = readJSON(path.join(dir, file));
    must(/^[a-z0-9][a-z0-9.-]*$/.test(id) && /^\d+\.\d+\.\d+$/.test(version) && project, file + ' 缺少有效的实验标识、版本或项目');
    must(!date || /^\d{4}-\d{2}-\d{2}$/.test(date), file + ' 日期应为 YYYY-MM-DD');
    const articles = {};
    for (const lang of ['zh', 'en']) {
      const names = sources?.[lang];
      must(Array.isArray(names) && names.length, file + ' 缺少 ' + lang + ' 报告');
      const text = names.map((name) => {
        must(/^[\w.-]+\.md$/.test(name), file + ' 报告文件名无效');
        return fs.readFileSync(path.join(dir, name), 'utf8').trim();
      }).join('\n\n');
      const heading = text.match(/^# (.+)\n/);
      must(heading && /^#{2,3} /m.test(text), file + ' 缺少文章标题或章节');
      const body = text.slice(heading[0].length).trim();
      for (const [, name] of body.matchAll(/\]\(([\w.-]+\.json)\)/g)) {
        if (samples.has(name)) continue;
        const bytes = fs.readFileSync(path.join(dir, name));
        JSON.parse(bytes.toString());
        samples.set(name, bytes);
      }
      articles[lang] = { title: heading[1], body, file: names[0] };
    }
    return { id, version, project, date, articles, chart: chart && comparison(chart, articles, file) };
  });
  reports.sort((a, b) => b.date.localeCompare(a.date) || compareVersions(b.version, a.version) || a.id.localeCompare(b.id));
  return { reports, samples };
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

/**
 * 功能矩阵读主仓库 main 的最新提交（.sources/matrix），不读稳定版标签：
 * 矩阵是工程盘点记录，盘点 PR 合入后下一次构建就显示，不等发版。
 */
export function loadMatrix(matrixDir) {
  const source = readJSON(path.join(matrixDir, '.source.json'));
  must(/^[0-9a-f]{40}$/.test(source.commit || ''), '.sources/matrix/.source.json 缺少主仓库提交');
  const dir = path.join(matrixDir, 'shared/platform-feature-matrix');
  const meta = readJSON(path.join(dir, 'metadata.json'));
  must(meta.statusDefinitions?.implementation && meta.statusDefinitions?.verification, '功能矩阵 metadata.json 缺少状态定义');
  const features = fs
    .readdirSync(path.join(dir, 'features'))
    .filter((f) => f.endsWith('.json'))
    .map((f) => readJSON(path.join(dir, 'features', f)));
  must(features.length, '功能矩阵没有能力项');
  // 显示矩阵数据里实际出现的平台：主仓库加了新平台，官网下次构建就跟着显示。
  const platforms = MATRIX_PLATFORMS.filter((p) => features.some((f) => f[p.key]));
  must(platforms.length, '功能矩阵没有任何平台的状态');
  const counts = {};
  for (const { key: p } of platforms) {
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
    source,
    lastReviewed: meta.lastReviewed,
    review: meta.review,
    definitions: meta.statusDefinitions,
    features: features.map((f) => ({
      id: f.id,
      area: f.area,
      group: f.group,
      capability: f.capability,
      title: String(f.capability || f.id).split(/[：:]/)[0],
      status: Object.fromEntries(
        platforms.map(({ key }) => [key, { impl: f[key]?.implementationStatus || 'unassessed', verify: f[key]?.verificationStatus || 'pending' }]),
      ),
      notes: f.notes || '',
    })),
    total: features.length,
    platforms,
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

/** 旧版本的发布标签可能没有 README，回退到索引固定的图标提交。 */
function pinnedRef(plugin, repo) {
  const m = String(plugin.icon || '').match(/^https:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\/([0-9a-f]{40})\//);
  if (m && m[1].toLowerCase() === repo.owner.toLowerCase() && m[2].toLowerCase() === repo.repo.toLowerCase()) return m[3];
  return null;
}

const releaseTagOf = (url) => {
  const m = String(url || '').match(/\/releases\/download\/([^/]+)\//);
  return m ? decodeURIComponent(m[1]) : null;
};

/**
 * 插件累计下载量：同一仓库里属于这个插件的全部 Release 上、插件包资源的下载次数之和。
 * 一个仓库发布多个插件时用标签前缀区分（如 codex-v1.2.0），前缀取自最新版本的标签；
 * 插件包按索引里下载地址的扩展名认，校验文件等其它资源不算。
 */
function pluginDownloads(plugin, latestTag, releases) {
  if (!latestTag) return null;
  const prefix = latestTag.replace(/\d+\.\d+\.\d+.*$/, '');
  const tagRe = new RegExp(`^${prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\d+\\.\\d+\\.\\d+`);
  const exts = new Set(plugin.versions.flatMap((v) => (v.downloads || []).map((d) => (String(d.downloadURL).match(/(\.[a-z0-9]+)$/i) || [])[1]?.toLowerCase())).filter(Boolean));
  let total = 0;
  for (const [tag, rel] of releases) {
    if (!tagRe.test(tag)) continue;
    for (const a of rel.assets || []) {
      const ext = (a.name.match(/(\.[a-z0-9]+)$/i) || [])[1]?.toLowerCase();
      if (exts.has(ext)) total += a.download_count;
    }
  }
  return total;
}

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
    const fallback = pinnedRef(plugin, repo);
    if (fallback && fallback !== ref) return loadReadme(gh, repo, fallback, dir, plugin);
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
  const repoInfo = new Map();
  const infoOf = async (repo) => {
    const key = `${repo.owner}/${repo.repo}`.toLowerCase();
    if (!repoInfo.has(key)) repoInfo.set(key, await gh.get(`/repos/${repo.owner}/${repo.repo}`));
    return repoInfo.get(key);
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
    const ref = versions[0].tag || pinnedRef(p, repo);
    const readme = await loadReadme(gh, repo, ref, readmeDir(p, repo), p);
    const info = await infoOf(repo);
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
      stars: info.stargazers_count,
      owner: { login: info.owner.login, avatar: info.owner.avatar_url, url: info.owner.html_url },
      downloads: pluginDownloads(p, versions[0].tag, releases),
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

const MERGED_PRS = `query($owner: String!, $name: String!, $after: String) {
  repository(owner: $owner, name: $name) {
    pullRequests(states: MERGED, first: 100, after: $after) {
      totalCount
      pageInfo { hasNextPage endCursor }
      nodes { author { __typename login avatarUrl url } }
    }
  }
}`;

const isBot = (type, login) => type === 'Bot' || /\[bot\]$/i.test(login);

/**
 * 社区数据：主仓库和 Core 仓库合起来算。
 *   - 星数、默认分支提交数、已合并 PR 数按仓库相加；
 *   - 贡献者按 GitHub 账号合并，提交数取贡献者接口（默认分支），已合并 PR 数取 GraphQL；
 *   - 机器人账号不进名单，但仓库的已合并 PR 总数照实计入。
 * 没有令牌时 GitHub 不允许匿名 GraphQL，PR 数记为 null，页面不显示，不估算。
 */
export async function loadCommunity(gh, repoNames) {
  const people = new Map();
  const person = (login, avatar, url) => {
    const key = login.toLowerCase();
    if (!people.has(key)) people.set(key, { login, avatar, url, commits: 0, prs: 0 });
    return people.get(key);
  };
  const repos = [];
  let prsKnown = true;
  for (const full of repoNames) {
    const [owner, name] = full.split('/');
    const info = await gh.get(`/repos/${full}`);
    const commits = await gh.count(`/repos/${full}/commits?sha=${encodeURIComponent(info.default_branch)}`);
    for (const c of await gh.paginate(`/repos/${full}/contributors`)) {
      if (isBot(c.type, c.login)) continue;
      person(c.login, c.avatar_url, c.html_url).commits += c.contributions;
    }
    let mergedPRs = null;
    let after = null;
    for (;;) {
      const data = await gh.graphql(MERGED_PRS, { owner, name, after });
      if (!data) {
        prsKnown = false;
        warn(`没有 GitHub 令牌，无法统计 ${full} 的已合并 PR，页面不显示 PR 数`);
        break;
      }
      const prs = data.repository.pullRequests;
      mergedPRs = prs.totalCount;
      for (const n of prs.nodes) {
        if (!n.author || isBot(n.author.__typename, n.author.login)) continue;
        person(n.author.login, n.author.avatarUrl, n.author.url).prs += 1;
      }
      if (!prs.pageInfo.hasNextPage) break;
      after = prs.pageInfo.endCursor;
    }
    repos.push({ name: full, url: info.html_url, stars: info.stargazers_count, commits, mergedPRs });
  }
  const sum = (k) => repos.reduce((n, r) => n + r[k], 0);
  const list = [...people.values()]
    .map((p) => (prsKnown ? p : { ...p, prs: null }))
    .sort((a, b) => (b.prs ?? 0) - (a.prs ?? 0) || b.commits - a.commits || a.login.localeCompare(b.login));
  return {
    repos,
    stars: sum('stars'),
    commits: sum('commits'),
    mergedPRs: prsKnown ? sum('mergedPRs') : null,
    people: list,
  };
}

/* ------------------------------------------------------------------ 赞助商 */

/**
 * 赞助商只读官网仓库自己的 content/sponsors.json 和 static/sponsors/ 下的图片，
 * 不解析主仓库 README。缺字段、缺图片都让构建失败。
 */
export function loadSponsors(root) {
  const file = path.join(root, 'content/sponsors.json');
  const data = readJSON(file);
  const dir = path.join(root, 'static/sponsors');
  const pair = (v, what) => must(v && typeof v.zh === 'string' && typeof v.en === 'string' && v.zh && v.en, `sponsors.json: ${what} 缺少中英文`);
  const image = (f, what) => must(typeof f === 'string' && fs.existsSync(path.join(dir, f)), `sponsors.json: ${what} 的图片 static/sponsors/${f} 不存在`);
  const ids = new Set();
  for (const group of ['featured', 'sponsors', 'thanks']) {
    must(Array.isArray(data[group]), `sponsors.json 缺少 ${group} 数组`);
    for (const s of data[group]) {
      must(s.id && !ids.has(s.id), `sponsors.json: id ${s.id} 为空或重复`);
      ids.add(s.id);
      pair(s.name, `${s.id}.name`);
      pair(s.description, `${s.id}.description`);
      must(/^https:\/\//.test(s.url || ''), `sponsors.json: ${s.id}.url 必须是 https 地址`);
      if (group === 'sponsors') image(s.logo, s.id);
      else {
        pair(s.alt, `${s.id}.alt`);
        image(s.image?.zh, `${s.id}.image.zh`);
        image(s.image?.en, `${s.id}.image.en`);
      }
    }
  }
  must(/^(mailto:|https:\/\/)/.test(data.contact || ''), 'sponsors.json: contact 必须是 mailto: 或 https 地址');
  return { contact: data.contact, featured: data.featured, sponsors: data.sponsors, thanks: data.thanks };
}

/* ------------------------------------------------------------------ 插件 API */

// 状态名按 Core 的插件 API 总表；英文半边和中文半边必须对得上，不然构建失败。
// alias 是总表里实际出现过的同义写法（英文半边有一行把“已公开”写成 Published）。
export const API_STATUSES = [
  { key: 'public', zh: '已公开', en: 'Public', alias: { en: ['Published'] } },
  { key: 'existing', zh: '既有能力', en: 'Existing' },
  { key: 'partial', zh: '部分完成', en: 'Partial' },
  { key: 'progress', zh: '进行中', en: 'In progress' },
  { key: 'planned', zh: '未做', en: 'Not started' },
];

// 插件 API 列表页的展示分组。上游 desktop-v0.8.36 起，macos-plugin-api-plan.md 只保留
// API-01–45 的编号与领域索引，不再有原来的六组任务清单；分组由官网自己维护，
// 编号、名称和状态仍从 Core 的插件 API 总表读取。
const API_GROUPS = [
  { key: '3.1', title: { zh: '激活、命令与事件', en: 'Activation, commands, and events' }, ids: ['API-01', 'API-02', 'API-03', 'API-04', 'API-41'] },
  { key: '3.2', title: { zh: '工作区、文件、搜索与文档', en: 'Workspace, files, search, and documents' }, ids: ['API-05', 'API-06', 'API-07', 'API-08', 'API-09', 'API-10', 'API-11', 'API-12', 'API-40', 'API-43'] },
  { key: '3.3', title: { zh: '原生 UI、网页与浏览器', en: 'Native UI, web pages, and browser' }, ids: ['API-13', 'API-14', 'API-15', 'API-16', 'API-17', 'API-18'] },
  { key: '3.4', title: { zh: '配置、状态、工具与语言能力', en: 'Settings, state, tools, and language features' }, ids: ['API-19', 'API-20', 'API-21', 'API-22', 'API-23', 'API-24', 'API-25', 'API-26', 'API-27', 'API-28'] },
  { key: '3.5', title: { zh: '领域工作流与可选扩展', en: 'Domain workflows and optional extensions' }, ids: ['API-29', 'API-30', 'API-31', 'API-32', 'API-33', 'API-34', 'API-35', 'API-36', 'API-42', 'API-44', 'API-45'] },
  { key: '3.6', title: { zh: '通用配套能力', en: 'Common supporting services' }, ids: ['API-37', 'API-38', 'API-39'] },
];

const API_TOTAL = 45;

// 总表两种语言各自的标题和表头。表头对不上就说明总表改了结构，构建失败比悄悄漏数据好。
const CATALOG = {
  zh: {
    half: /^## 中文\s*$/,
    statuses: ['状态', '含义'],
    usable: [/^### 现在能用的 API\s*$/, ['ID', '名称', '状态', '现在能用', '尚未提供', '功能页']],
    planned: [/^### 计划中的 API\s*$/, ['ID', '名称', '状态', '计划提供']],
    methods: [/^### 已公开的宿主方法\s*$/, ['API', '方法', '用途', '权限', '协议']],
    notifications: [/^### 已公开的宿主方法\s*$/, ['API', '通知', '用途', '授予条件']],
    limits: [/^### 限制\s*$/, ['项目', '上限']],
  },
  en: {
    half: /^## English\s*$/,
    statuses: ['Status', 'Meaning'],
    usable: [/^### APIs usable now\s*$/, ['ID', 'Name', 'Status', 'Usable now', 'Not yet', 'Domain page']],
    planned: [/^### Planned APIs\s*$/, ['ID', 'Name', 'Status', 'Planned']],
    methods: [/^### Public host methods\s*$/, ['API', 'Method', 'Purpose', 'Permission', 'Protocol']],
    notifications: [/^### Public host methods\s*$/, ['API', 'Notification', 'Purpose', 'Granted by']],
    limits: [/^### Limits\s*$/, ['Item', 'Limit']],
  },
};

/** 一段 Markdown 里所有的表格，单元格保留原样的 Markdown。 */
function rawTables(lines) {
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].trim().startsWith('|')) continue;
    const rows = [];
    for (; i < lines.length && lines[i].trim().startsWith('|'); i++) rows.push(splitRow(lines[i]));
    out.push({ head: rows[0], rows: rows.slice(2) });
  }
  return out;
}

/** 某个标题下（到下一个同级或更高标题为止）表头正好是 head 的表格的行。 */
function catalogTable(lines, [headingRe, head], where) {
  const start = lines.findIndex((l) => headingRe.test(l));
  must(start >= 0, `插件 API 总表（${where}）里找不到标题 ${headingRe}`);
  let end = lines.findIndex((l, i) => i > start && /^#{1,3}\s/.test(l));
  if (end < 0) end = lines.length;
  const table = rawTables(lines.slice(start + 1, end)).find((t) => t.head.join('|') === head.join('|'));
  must(table, `插件 API 总表（${where}）的 ${headingRe} 下找不到表头为 ${head.join(' | ')} 的表格`);
  return table.rows;
}

const apiIDs = (cell) => [...cell.matchAll(/API-(\d+)/g)].map((m) => `API-${m[1].padStart(2, '0')}`);

function catalogHalf(lines, lang) {
  const L = CATALOG[lang];
  const start = lines.findIndex((l) => L.half.test(l));
  must(start >= 0, `插件 API 总表里找不到 ${L.half}`);
  let end = lines.findIndex((l, i) => i > start && /^## /.test(l));
  if (end < 0) end = lines.length;
  const half = lines.slice(start, end);
  const where = lang === 'zh' ? '中文' : 'English';
  const statusOf = (cell, id) => {
    const v = stripMd(cell).trim();
    const s = API_STATUSES.find((x) => x[lang] === v || x.alias?.[lang]?.includes(v));
    must(s, `插件 API 总表（${where}）里 ${id} 的状态“${cell}”不认识`);
    return s.key;
  };
  const statusTable = rawTables(half).find((t) => t.head.join('|') === L.statuses.join('|'));
  must(statusTable, `插件 API 总表（${where}）里找不到状态说明表`);
  return {
    statusMeaning: Object.fromEntries(statusTable.rows.map(([name, meaning]) => [statusOf(name, name), meaning])),
    usable: catalogTable(half, L.usable, where).map(([id, name, status, now, gaps, domain]) => ({ id, name, status: statusOf(status, id), now, gaps, domain })),
    planned: catalogTable(half, L.planned, where).map(([id, name, status, plan]) => ({ id, name, status: statusOf(status, id), plan })),
    methods: catalogTable(half, L.methods, where).map(([apis, name, purpose, permission, protocol]) => ({ apis: apiIDs(apis), name, purpose, permission, protocol })),
    notifications: catalogTable(half, L.notifications, where).map(([apis, name, purpose, granted]) => ({ apis: apiIDs(apis), name, granted, purpose })),
    limits: catalogTable(half, L.limits, where).map(([item, limit]) => ({ item, limit })),
  };
}

/** 按 id（方法名、通知名或 API 编号）把两种语言的行配对；只在一边出现的行记警告，用另一边的文字。 */
function pairRows(zh, en, key, what) {
  const enBy = new Map(en.map((r) => [key(r), r]));
  const zhKeys = new Set(zh.map(key));
  for (const r of en) if (!zhKeys.has(key(r))) warn(`插件 API 总表的${what} ${key(r)} 只在英文半边出现`);
  return zh.map((r) => {
    const other = enBy.get(key(r));
    if (!other) warn(`插件 API 总表的${what} ${key(r)} 只在中文半边出现`);
    return { zh: r, en: other || r };
  });
}

/**
 * 插件 API-01–45：编号、名称、状态和说明来自 Core 的插件 API 总表（这个版本固定的 Core 提交），
 * 分组来自官网的 API_GROUPS。45 个编号必须在总表和分组里都恰好出现一次。
 */
export function loadPluginAPI(coreDir) {
  const coreSource = readJSON(path.join(coreDir, '.source.json'));
  must(/^[0-9a-f]{40}$/.test(coreSource.commit || ''), '.sources/core/.source.json 缺少 Core 提交');
  const catalog = fs.readFileSync(path.join(coreDir, 'shared/plugins/reference/api-catalog.md'), 'utf8').split('\n');
  const half = { zh: catalogHalf(catalog, 'zh'), en: catalogHalf(catalog, 'en') };

  const rows = (lang) => [...half[lang].usable.map((r) => ({ ...r, planned: false })), ...half[lang].planned.map((r) => ({ ...r, planned: true }))];
  const byID = new Map();
  for (const { zh, en } of pairRows(rows('zh'), rows('en'), (r) => r.id, '编号')) {
    must(/^API-\d{2}$/.test(zh.id), `插件 API 总表里的编号 ${zh.id} 格式不对`);
    must(!byID.has(zh.id), `插件 API 总表里 ${zh.id} 出现了两次`);
    must(zh.status === en.status && zh.planned === en.planned, `插件 API 总表里 ${zh.id} 的中英文状态不一致`);
    byID.set(zh.id, {
      id: zh.id,
      num: Number(zh.id.slice(4)),
      slug: zh.id.toLowerCase(),
      status: zh.status,
      planned: zh.planned,
      name: { zh: zh.name, en: en.name },
      now: { zh: zh.now || '', en: en.now || '' },
      gaps: { zh: zh.gaps || '', en: en.gaps || '' },
      domain: { zh: zh.domain || '', en: en.domain || '' },
      plan: { zh: zh.plan || '', en: en.plan || '' },
      methods: [],
      notifications: [],
    });
  }
  must(byID.size === API_TOTAL, `插件 API 总表应列出 ${API_TOTAL} 个编号，实际 ${byID.size} 个`);

  const attach = (list, field, what) => {
    // 方法名后面可能跟着说明（如“（提供者方法）”），两种语言写法不同，只按反引号里的名字配对。
    const nameKey = (r) => (r.name.match(/`([^`]+)`/) || [, r.name])[1];
    for (const { zh, en } of pairRows(list('zh'), list('en'), nameKey, what)) {
      must(zh.apis.length, `插件 API 总表的${what} ${zh.name} 没写 API 编号`);
      const entry = { key: nameKey(zh), name: { zh: zh.name, en: en.name }, apis: zh.apis, protocol: zh.protocol, purpose: { zh: zh.purpose, en: en.purpose }, permission: { zh: zh.permission || '', en: en.permission || '' }, granted: { zh: zh.granted || '', en: en.granted || '' } };
      for (const id of zh.apis) {
        must(byID.has(id), `插件 API 总表的${what} ${zh.name} 写的 ${id} 不在编号表里`);
        byID.get(id)[field].push(entry);
      }
    }
  };
  attach((l) => half[l].methods, 'methods', '宿主方法');
  attach((l) => half[l].notifications, 'notifications', '宿主通知');

  const groups = API_GROUPS.map((g) => ({ ...g, ids: [...g.ids] }));
  const grouped = new Set();
  for (const g of groups) {
    for (const id of g.ids) {
      must(byID.has(id), `插件 API 分组“${g.title.zh}”里的 ${id} 不在总表里`);
      must(!grouped.has(id), `插件 API 分组里 ${id} 出现了两次`);
      grouped.add(id);
      byID.get(id).group = g.key;
    }
  }
  for (const id of byID.keys()) must(grouped.has(id), `${id} 不在插件 API 分组的任何一组里`);

  const apis = groups.flatMap((g) => g.ids.map((id) => byID.get(id)));
  // 限制表的两种语言没有共同的键，按行号配对。
  if (half.zh.limits.length !== half.en.limits.length) warn(`插件 API 总表的限制表中文 ${half.zh.limits.length} 行、英文 ${half.en.limits.length} 行`);
  const limits = half.zh.limits.map((zh, i) => {
    const en = half.en.limits[i] || zh;
    return { item: { zh: zh.item, en: en.item }, limit: { zh: zh.limit, en: en.limit } };
  });
  return {
    coreCommit: coreSource.commit,
    catalogPath: 'shared/plugins/reference/api-catalog.md',
    statusMeaning: { zh: half.zh.statusMeaning, en: half.en.statusMeaning },
    groups: groups.map((g) => ({ key: g.key, title: g.title, apis: g.ids.map((id) => byID.get(id)) })),
    apis,
    limits,
  };
}

/* ------------------------------------------------------------------ 汇总 */

export async function loadAll({ root, litheDir, matrixDir, benchmarkDir, storeDir, coreDir, cache }) {
  const config = readJSON(path.join(root, 'site.config.json'));
  const source = readJSON(path.join(litheDir, '.source.json'));
  const storeSource = readJSON(path.join(storeDir, '.source.json'));
  must(source.tag, '.sources/lithe/.source.json 缺少 tag');
  const gh = createGitHub({ cacheDir: cache ? path.join(root, '.cache/github') : null });

  const benchmarks = loadBenchmarks(benchmarkDir || path.join(matrixDir, 'docs/benchmarks'));
  const ghReleases = await gh.paginate(`/repos/${config.repos.lithe}/releases`);
  const releases = loadReleases(litheDir, ghReleases);
  const downloads = loadDownloads(source.tag, ghReleases);
  const matrix = loadMatrix(matrixDir);
  const pluginAPI = loadPluginAPI(coreDir);
  const store = await loadStore(storeDir, gh);
  const community = await loadCommunity(gh, [config.repos.lithe, config.repos.core]);
  const sponsors = loadSponsors(root);

  return { config, source: { lithe: source, store: storeSource }, releases, downloads, benchmarks, matrix, pluginAPI, store, community, sponsors };
}
