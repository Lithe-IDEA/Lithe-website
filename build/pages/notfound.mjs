// 404 页。GitHub Pages 会在任意找不到的路径上返回 /404.html，所以链接从站点根开始写（makeContext 的 absoluteRoot）。
// 英文页放在 /404.html；中文访问者由 site.js 按路径前缀 /zh/ 换成中文文案。

import { esc } from '../markdown.mjs';
import { ui } from '../strings.mjs';

export function renderNotFound(ctx) {
  const { data } = ctx;
  const docs = data.footerDocs || [];
  // 两种语言都写进页面，site.js 看地址是不是 /zh/ 开头来决定显示哪一种。
  const block = (lang) => `<div class="nf" data-nf="${lang}"${lang === 'zh' ? ' hidden lang="zh-CN"' : ''}>
  <div class="nf-code">404</div>
  <h1>${ui(lang, 'notFoundTitle')}</h1>
  <p class="lead">${ui(lang, 'notFoundBody')}</p>
  <div class="btn-row center">
    <button class="btn btn-primary" type="button" data-palette>${ui(lang, 'search')}</button>
    <a class="btn btn-ghost" href="${ctx.url('', lang)}">${ui(lang, 'home')}</a>
  </div>
  <p class="nf-links">${[{ t: 'plugins/', l: ui(lang, 'navPlugins') }, { t: 'releases/', l: ui(lang, 'navReleases') }, ...docs.map((d) => ({ t: `docs/${d.id}/`, l: d.title[lang] }))]
    .map((x) => `<a href="${ctx.url(x.t, lang)}">${esc(x.l)}</a>`)
    .join('')}</p>
</div>`;
  return {
    title: ui('en', 'notFoundTitle'),
    description: ui('en', 'notFoundBody'),
    active: '',
    bodyClass: 'notfound',
    noindex: true,
    alternates: false,
    body: `<section class="wrap">${block('en')}${block('zh')}</section>`,
  };
}
