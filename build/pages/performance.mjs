// 每种语言共用一个性能页。片段标识定位实验和章节，Markdown 副本包含完整历史。
import { esc, renderMarkdown, stripMd } from '../markdown.mjs';
import { tr, ui } from '../strings.mjs';
import { BuildError } from '../data.mjs';

const target = 'performance/';
const anchor = (report) => 'report-' + report.id;

function comparison(ctx, report) {
  const { lang } = ctx;
  const { metrics, caption } = report.chart;
  const options = metrics.map((m, i) => `<option value="${i}">${esc(m.title[lang])}</option>`);
  const panels = metrics.map((metric, i) => {
    const largest = Math.max(...metric.rows.map((row) => row.value)) || 1;
    const bars = metric.rows.map((row) => `<div class="lane" aria-label="${esc(row.label)}" data-tip="${esc(row.label)}">
      <span class="name">${esc(row.name)}</span>
      <span class="track" aria-hidden="true"><span class="bar" style="width:${(100 * row.value / largest).toFixed(2)}%"></span></span>
      <span class="t">${esc(row.cell)}</span>
    </div>`);
    return `<div data-measure="${i}"${i ? ' hidden' : ''}>${bars.join('')}</div>`;
  });
  return `<div class="comparison">
    <div class="compare-heading">
      <strong>${esc(report.project)}</strong>
      <select aria-label="${lang === 'zh' ? '对比指标' : 'Compare metric'}" hidden>${options.join('')}</select>
      <noscript>${esc(metrics[0].title[lang])}</noscript>
    </div>
    ${panels.join('')}
    <p class="compare-note">${esc(caption[lang])}</p>
  </div>`;
}

export function homeBenchmark(ctx) {
  const report = ctx.data.benchmarks.reports[0];
  const { lang } = ctx;
  return `<div class="home-benchmark" id="perf">
    <div class="compare-meta"><span>Lithe ${esc(report.version)}</span><span>${esc(report.date)}</span></div>
    ${report.chart ? comparison(ctx, report) : `<strong>${esc(report.articles[lang].title)}</strong>`}
    <div class="compare-links">
      <a class="link-arrow" href="${ctx.url(target)}#${anchor(report)}">${lang === 'zh' ? '结果与复现步骤' : 'Results and reproduction'} →</a>
      <a href="${ctx.url(target)}">${lang === 'zh' ? '所有实验报告' : 'All reports'}</a>
    </div>
  </div>`;
}

// JSON 由构建直接复制，脚本指向同一次主仓库检出。跨报告链接留在当前性能页。
function reportBody(ctx, article, markdown) {
  const { data, lang } = ctx;
  const { samples, reports } = data.benchmarks;
  const repo = `https://github.com/${data.config.repos.lithe}/blob/${data.matrix.source.commit}`;
  function link(href) {
    if (/^(https?:\/\/|#)/.test(href)) return href;
    if (samples.has(href)) return markdown ? ctx.abs('static/benchmarks/' + href, 'en') : ctx.asset('benchmarks/' + href);
    if (href.startsWith('../../scripts/')) return repo + '/' + href.slice(6);
    for (const report of reports) {
      for (const [locale, other] of Object.entries(report.articles)) {
        if (other.file !== href) continue;
        const page = markdown ? ctx.abs(target, locale) : locale === lang ? '' : ctx.url(target, locale);
        return page + '#' + anchor(report);
      }
    }
    throw new BuildError(article.file + ' 中的链接缺少来源 ' + href);
  }
  return article.body.replace(/\]\(([^\s)]+)\)/g, (_, href) => '](' + link(href) + ')');
}

export function renderPerformance(ctx) {
  const { lang, data } = ctx;
  const title = tr(lang, { zh: '性能实验报告', en: 'Performance reports' });
  const description = tr(lang, {
    zh: '按项目和版本查看 Lithe 与其他 IDE 的实测结果、实验环境和复现步骤。',
    en: 'Compare Lithe and other IDEs by project and release, with measurements, test conditions and reproduction steps.',
  });
  const articles = [];
  const menu = [];
  const contents = [];
  const md = ['# ' + title, description];
  const reports = data.benchmarks.reports.map((report) => {
    const id = anchor(report);
    const article = report.articles[lang];
    const body = reportBody(ctx, article, false);
    const { html, headings } = renderMarkdown(body, { headingPrefix: id + '-' });
    const date = report.date || tr(lang, { zh: '历史归档', en: 'Archive' });
    const meta = `Lithe ${report.version} · ${date}`;
    menu.push(`<a href="#${id}" data-report-link="${id}"><strong>${esc(report.project)}</strong><span>${esc(meta)}</span></a>`);
    const firstMain = headings.findIndex((h) => h.level === 2);
    const toc = headings.filter((h, i) => h.level === 2 || i < firstMain).map((h) => `<a href="#${esc(h.id)}">${esc(h.text)}</a>`);
    contents.push(`<nav data-report-toc="${id}"><strong>${ui(lang, 'onThisPage')}</strong>${toc.join('')}</nav>`);
    articles.push({
      k: 'performance',
      u: ctx.url(target).slice(ctx.root.length) + '#' + id,
      t: article.title,
      d: report.project + ' · ' + meta,
      w: stripMd(body),
    });
    md.push('## ' + article.title, meta, reportBody(ctx, article, true).replace(/^(##+ )/gm, '#$1'));
    // 简介和样本链接之后插入图表，完整数据表保留在原章节。
    const firstSection = html.search(/<h[23] /);
    return `<article id="${id}" class="experiment" tabindex="-1">
      <div class="compare-meta"><span>${esc(report.project)}</span><span>${esc(date)}</span></div>
      <h2>${esc(article.title)}</h2>
      <div class="prose">${html.slice(0, firstSection)}</div>
      ${report.chart ? comparison(ctx, report) : ''}
      <div class="prose">${html.slice(firstSection)}</div>
      <a href="#reports" class="link-arrow">↑ ${esc(title)}</a>
    </article>`;
  });
  const body = `<div class="wrap performance" id="reports">
    <aside>
      <h1>${esc(title)}</h1>
      <nav class="report-list" aria-label="${esc(title)}">${menu.join('')}</nav>
      <div class="report-toc">${contents.join('')}</div>
      <button type="button" class="linklike" data-copy-md="${ctx.url(target + 'index.md')}">${lang === 'zh' ? '复制全部报告为 Markdown' : 'Copy all reports as Markdown'}</button>
    </aside>
    <div class="experiments">${reports.join('\n')}</div>
  </div>`;
  return {
    page: { title, description, active: 'performance', bodyClass: 'performance-page', body },
    md: md.join('\n\n') + '\n', articles,
  };
}
