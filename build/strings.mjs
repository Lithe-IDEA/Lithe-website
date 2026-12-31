// 官网界面上的固定文案。页面正文的长段落写在各页面模板里，用 tr({ zh, en }) 成对放在一起，
// 方便同时改两种语言；这里只放多个页面共用的短词。

export const LANGS = ['en', 'zh'];
export const HTML_LANG = { en: 'en', zh: 'zh-CN' };

/** 按语言取成对文案；缺英文时退回中文，保证页面不会出现空白。 */
export function tr(lang, pair) {
  if (pair == null) return '';
  if (typeof pair === 'string') return pair;
  return pair[lang] ?? pair.zh ?? pair.en ?? '';
}

/** 带 {name} 占位符的文案。 */
export function fmt(text, vars) {
  return String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}

const UI = {
  siteName: { zh: 'Lithe', en: 'Lithe' },
  tagline: { zh: '原生、插件化的 IDE', en: 'A native, plugin-first IDE' },
  navDocs: { zh: '文档', en: 'Docs' },
  navPlugins: { zh: '插件', en: 'Plugins' },
  navPerformance: { zh: '性能', en: 'Performance' },
  navReleases: { zh: '发布说明', en: 'Releases' },
  navCommunity: { zh: '社区', en: 'Community' },
  theme: { zh: '网站主题', en: 'Site theme' },
  themeSystem: { zh: '跟随系统', en: 'System' },
  themeLight: { zh: '亮色', en: 'Light' },
  themeDark: { zh: '暗色', en: 'Dark' },
  commGroups: { zh: '交流群', en: 'Chat groups' },
  commContributors: { zh: '贡献者', en: 'Contributors' },
  commSponsors: { zh: '赞助商', en: 'Sponsors' },
  download: { zh: '下载', en: 'Download' },
  search: { zh: '搜索', en: 'Search' },
  searchPlaceholder: { zh: '搜索文档、插件和操作…', en: 'Search docs, plugins and actions…' },
  palAll: { zh: '全部', en: 'All' },
  palDocs: { zh: '文档', en: 'Docs' },
  palPlugins: { zh: '插件', en: 'Plugins' },
  palActions: { zh: '操作', en: 'Actions' },
  palNavigate: { zh: '选择', en: 'Navigate' },
  palOpen: { zh: '打开', en: 'Open' },
  palSwitch: { zh: '切换分类', en: 'Switch tab' },
  palClose: { zh: '关闭', en: 'Close' },
  palEmpty: { zh: '没有找到“{q}”。换个关键词，或者去插件页按项目推荐。', en: 'Nothing matches “{q}”. Try another word, or let the plugins page recommend by project.' },
  palLoading: { zh: '正在加载…', en: 'Loading…' },
  palGc: { zh: '各次实验的内存采样时段和进程范围见性能报告。', en: 'See Performance reports for the memory sampling window and processes included in each experiment.' },
  actDownload: { zh: '下载 Lithe', en: 'Download Lithe' },
  actPerformance: { zh: '查看性能实验报告', en: 'View performance reports' },
  actScan: { zh: '按我的项目推荐插件', en: 'Recommend plugins for my project' },
  actMatrix: { zh: '查看功能矩阵', en: 'Open the feature matrix' },
  actFeedback: { zh: '反馈问题', en: 'Report an issue' },
  copy: { zh: '复制', en: 'Copy' },
  copied: { zh: '已复制', en: 'Copied' },
  copyFailed: { zh: '复制失败', en: 'Copy failed' },
  footProduct: { zh: '产品', en: 'Product' },
  footDocs: { zh: '文档', en: 'Docs' },
  footCommunity: { zh: '社区', en: 'Community' },
  footAI: { zh: '给 AI 读', en: 'For AI' },
  footFeedback: { zh: '反馈问题', en: 'Report an issue' },
  footQQ: { zh: 'QQ 群', en: 'QQ group' },
  footWeChat: { zh: '微信群', en: 'WeChat group' },
  footLicense: { zh: 'Apache-2.0 开源', en: 'Open source under Apache-2.0' },
  footBuilt: { zh: '数据更新于 {date}', en: 'Data as of {date}' },
  footSource: { zh: '官网源码', en: 'Website source' },
  langName: { zh: '中文', en: 'English' },
  langSwitch: { zh: 'English', en: '中文' },
  langBanner: { zh: '这个页面有中文版。', en: 'This page is available in English.' },
  langBannerGo: { zh: '切换到中文', en: 'Switch to English' },
  langBannerClose: { zh: '关闭', en: 'Dismiss' },
  skip: { zh: '跳到正文', en: 'Skip to content' },
  menu: { zh: '菜单', en: 'Menu' },
  stars: { zh: 'GitHub 星标', en: 'GitHub stars' },
  onThisPage: { zh: '本页目录', en: 'On this page' },
  lastUpdated: { zh: '最后更新：{date}', en: 'Last updated: {date}' },
  editPage: { zh: '在 GitHub 上编辑此页', en: 'Edit this page on GitHub' },
  copyMarkdown: { zh: '复制为 Markdown', en: 'Copy as Markdown' },
  prev: { zh: '上一篇', en: 'Previous' },
  next: { zh: '下一篇', en: 'Next' },
  writing: { zh: '这一页正在编写。', en: 'This page is being written.' },
  writingHint: {
    zh: '内容还没写完。可以先在 GitHub 上看源码和讨论。',
    en: 'This page isn’t finished yet. Meanwhile, check the source and discussions on GitHub.',
  },
  latest: { zh: '最新', en: 'Latest' },
  showAll: { zh: '显示全部 {n} 个版本', en: 'Show all {n} versions' },
  notFoundTitle: { zh: '找不到这个页面', en: 'Page not found' },
  notFoundBody: {
    zh: '链接可能已经改了。可以搜一下，或者回到首页。',
    en: 'The link may have changed. Try searching, or go back to the home page.',
  },
  home: { zh: '首页', en: 'Home' },
  enOnlyNote: {
    zh: '',
    en: 'Capability names in this table are maintained in Chinese and shown as written.',
  },
  rss: { zh: '订阅（RSS）', en: 'Subscribe (RSS)' },
};

export function ui(lang, key, vars) {
  const pair = UI[key];
  if (!pair) throw new Error(`缺少界面文案 ${key}`);
  const text = tr(lang, pair);
  return vars ? fmt(text, vars) : text;
}

export const CATEGORIES = {
  agent: { zh: 'AI Agent', en: 'AI agents' },
  lang: { zh: '语言', en: 'Languages' },
  build: { zh: '构建', en: 'Build' },
  debug: { zh: '调试', en: 'Debug' },
  vcs: { zh: '版本控制', en: 'Version control' },
  tool: { zh: '工具', en: 'Tools' },
};
export const CATEGORY_ORDER = ['agent', 'lang', 'build', 'debug', 'vcs', 'tool'];

export const PLATFORMS = {
  'darwin-arm64': { zh: 'macOS Apple Silicon', en: 'macOS Apple Silicon' },
  'darwin-x64': { zh: 'macOS Intel', en: 'macOS Intel' },
  'windows-x64': { zh: 'Windows x64', en: 'Windows x64' },
  'windows-arm64': { zh: 'Windows ARM64', en: 'Windows ARM64' },
  'linux-x64': { zh: 'Linux x64', en: 'Linux x64' },
  'linux-arm64': { zh: 'Linux ARM64', en: 'Linux ARM64' },
};
export const OS_FAMILIES = [
  { key: 'darwin', label: 'macOS' },
  { key: 'windows', label: 'Windows' },
  { key: 'linux', label: 'Linux' },
];

// 功能矩阵的状态名以 metadata.json 的中文为准；英文在这里补。
export const MATRIX_STATUS_EN = {
  implemented: 'Implemented',
  partial: 'Partial',
  missing: 'Missing',
  'platform-specific': 'Platform-specific',
  unassessed: 'Not assessed',
  verified: 'Verified',
  pending: 'Pending',
  'not-applicable': 'Not applicable',
};
export const MATRIX_STATUS_COLORS = {
  implemented: '#3ddc84',
  partial: '#f2b84b',
  missing: '#ef6461',
  'platform-specific': '#6b778c',
  unassessed: '#3a4558',
};
export const MATRIX_IMPL_ORDER = ['implemented', 'partial', 'missing', 'platform-specific', 'unassessed'];
// 功能矩阵可能出现的平台，按显示顺序。实际显示哪些由矩阵数据里出现的平台决定（loadMatrix）。
export const MATRIX_PLATFORMS = [
  { key: 'macos', label: 'macOS' },
  { key: 'windows', label: 'Windows' },
  { key: 'linux', label: 'Linux' },
];
/** 矩阵里出现过的状态，按 MATRIX_IMPL_ORDER 排序。 */
export const matrixPresentStatuses = (m) => MATRIX_IMPL_ORDER.filter((k) => m.platforms.some((p) => m.counts[p.key].implementation[k]));
/** 平台名连成一句：中文用顿号，英文用逗号和 and。 */
export function platformList(lang, platforms) {
  const names = platforms.map((p) => p.label);
  if (lang === 'zh' || names.length < 2) return names.join('、');
  return `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
}

// 功能矩阵的领域名是中文；英文页按这张表翻译，表里没有的保留中文。
const AREA_EN = {
  AI: 'AI',
  协作: 'Collaboration',
  设置: 'Settings',
  扩展: 'Extensions',
  运行与调试: 'Run & debug',
  应用与设置: 'App & settings',
  工作台: 'Workbench',
  插件: 'Plugins',
  工作区: 'Workspace',
  可观测性: 'Observability',
  编辑器: 'Editor',
  版本控制: 'Version control',
  插件与扩展: 'Plugins & extensions',
  语言支持: 'Language support',
  语言智能: 'Language intelligence',
  界面: 'Interface',
  发行: 'Distribution',
  通用: 'General',
  启动与窗口: 'Startup & windows',
  搜索: 'Search',
  发行与更新: 'Distribution & updates',
  'Windows 专属': 'Windows only',
};

export function areaName(lang, area) {
  return lang === 'en' ? AREA_EN[area] || area : area;
}

export function matrixStatusLabel(lang, definitions, kind, status) {
  if (lang === 'en') return MATRIX_STATUS_EN[status] || status;
  return definitions?.[kind]?.[status]?.label || status;
}

const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** 2026-12-08 → “12 月 8 日” / “Dec 8”；跨年时带年份。 */
export function shortDate(lang, iso, withYear = false) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  if (lang === 'zh') return `${withYear ? `${y} 年 ` : ''}${m} 月 ${d} 日`;
  return `${MONTHS_EN[m - 1]} ${d}${withYear ? `, ${y}` : ''}`;
}

export function formatNumber(lang, n) {
  return Number(n).toLocaleString(lang === 'zh' ? 'zh-CN' : 'en-US');
}

/** 紧凑写法：1234 → 1.2k，用于卡片角落的星数和下载量；完整数字放在 title 里。 */
export function compactNumber(n) {
  if (n < 1000) return String(n);
  if (n < 1_000_000) return `${(n / 1000).toFixed(n < 10_000 ? 1 : 0).replace(/\.0$/, '')}k`;
  return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
}

export function formatBytes(n) {
  if (!n && n !== 0) return '';
  const mb = n / 1024 / 1024;
  return mb >= 1 ? `${mb.toFixed(mb >= 100 ? 0 : 1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;
}
