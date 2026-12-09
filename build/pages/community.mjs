// 社区三页：交流群、贡献者、赞助商。三页顶部共用一组页签，导航里都算“社区”。
// 贡献者统计主仓库和 Rust Core 两个仓库（data.community，由 data.mjs 的 loadCommunity 汇总）；
// 赞助商只读官网仓库的 content/sponsors.json（data.sponsors）。

import { esc } from '../markdown.mjs';
import { fmt, ui, formatNumber } from '../strings.mjs';
import { icon } from '../layout.mjs';
import { copyButton, avatarURL } from './common.mjs';

const TABS = [
  { key: 'groups', target: 'community/', label: 'commGroups' },
  { key: 'contributors', target: 'contributors/', label: 'commContributors' },
  { key: 'sponsors', target: 'sponsors/', label: 'commSponsors' },
];

const say = (lang) => (zh, en) => (lang === 'zh' ? zh : en);

function tabs(ctx, active) {
  return `<nav class="tabs ctabs" aria-label="${esc(ui(ctx.lang, 'navCommunity'))}">${TABS.map(
    (t) => `<a class="tab${t.key === active ? ' on' : ''}" href="${ctx.url(t.target)}"${t.key === active ? ' aria-current="page"' : ''}>${ui(ctx.lang, t.label)}</a>`,
  ).join('')}</nav>`;
}

function hero(ctx, active, title, lead, extra = '') {
  return `<section class="page-hero tight"><div class="wrap">
  ${tabs(ctx, active)}
  <h1>${title}</h1>
  <p class="lead">${lead}</p>${extra}
</div></section>`;
}

const ext = (href, text, cls = 'btn btn-ghost btn-sm', rel = 'noopener') => `<a class="${cls}" href="${esc(href)}" target="_blank" rel="${rel}">${text}</a>`;

/* ------------------------------------------------------------------ 交流群 */

export function renderCommunity(ctx) {
  const { lang, data } = ctx;
  const L = say(lang);
  const c = data.config.community;
  const group = c.qqGroup;
  const cards = [
    `<article class="card ccard ccard-qq">
      <div class="ccard-body">
        <div class="ccard-head">${icon('qq', 'ico ico-color ccard-ico')}<h2 class="h3">${L('QQ 交流群', 'QQ group')}</h2></div>
        <p class="muted">${L('提问、反馈问题、交流插件开发，开发者都在群里。', 'Ask questions, report problems and talk about plugin development. The developers are in the group.')}</p>
        <p class="qq-num"><span class="dim">${L('群号', 'Group number')}</span> <b>${esc(group)}</b> ${copyButton(ctx, group)}</p>
        <div class="btn-row">${ext(c.qq, `${L('加入 QQ 群', 'Join the QQ group')} ↗`, 'btn btn-primary btn-sm')}</div>
      </div>
      <img class="qr" src="${ctx.asset('community/qq-group-qr.webp')}" alt="${esc(fmt(L('QQ 群 {n} 的二维码', 'QR code for QQ group {n}'), { n: group }))}" width="160" height="162" decoding="async">
    </article>`,
    `<article class="card ccard">
      <div class="ccard-head">${icon('wechat', 'ico ccard-ico')}<h2 class="h3">${L('微信交流群', 'WeChat group')}</h2></div>
      <p class="muted">${L('微信群的二维码每周更换，所以这里不放二维码。点下面的链接，通过飞书加入群聊。', 'The WeChat group QR code changes every week, so it isn’t shown here. Use the link below to join the group chat through Feishu.')}</p>
      <div class="btn-row">${ext(c.wechat, `${L('通过飞书加入', 'Join through Feishu')} ↗`)}</div>
    </article>`,
    `<article class="card ccard">
      <div class="ccard-head">${icon('github', 'ico ccard-ico')}<h2 class="h3">GitHub Discussions</h2></div>
      <p class="muted">${L('分享用法、提想法、讨论设计。适合需要留档、方便以后搜索的话题。', 'Share how you use Lithe, suggest ideas and discuss design. Good for topics worth keeping and finding again later.')}</p>
      <div class="btn-row">${ext(c.discussions, `${L('参与讨论', 'Join the discussion')} ↗`)}</div>
    </article>`,
    `<article class="card ccard">
      <div class="ccard-head">${icon('github', 'ico ccard-ico')}<h2 class="h3">GitHub Issues</h2></div>
      <p class="muted">${L('遇到问题或想要新功能，按模板提交 Issue。写清系统、版本和复现步骤，处理起来最快。', 'Found a bug or want a feature? Open an issue from a template. Including your system, version and steps to reproduce gets it handled fastest.')}</p>
      <div class="btn-row">${ext(data.config.links.issues, `${L('提交 Issue', 'Open an issue')} ↗`)}</div>
    </article>`,
  ];
  const body = `${hero(ctx, 'groups', ui(lang, 'commGroups'), L('欢迎加入 Lithe 社区，分享使用体验、交流性能与插件开发，获取项目最新动态。', 'Join the Lithe community to share feedback, discuss performance and plugins, and follow the latest updates.'))}
<section class="wrap csec">
  <div class="cgrid">
    ${cards.join('\n    ')}
  </div>
  <div class="card dev-card">
    <div><h2 class="h3">${L('想参与开发？', 'Want to contribute?')}</h2><p class="muted" style="margin:0">${L('代码、文档、插件都欢迎。先看看怎么搭开发环境和提交 PR。', 'Code, docs and plugins are all welcome. Start with how to set up a development environment and open a PR.')}</p></div>
    <div class="btn-row" style="margin:0">
      <a class="btn btn-ghost btn-sm" href="${ctx.url('docs/contribute/')}">${L('参与开发', 'Contribute')}</a>
      <a class="btn btn-ghost btn-sm" href="${ctx.url('contributors/')}">${ui(lang, 'commContributors')}</a>
      <a class="btn btn-ghost btn-sm" href="${ctx.url('sponsors/')}">${ui(lang, 'commSponsors')}</a>
    </div>
  </div>
</section>`;
  return {
    title: ui(lang, 'commGroups'),
    description: L('加入 Lithe 的 QQ 群、微信群和 GitHub Discussions，反馈问题、交流插件开发。', 'Join the Lithe QQ group, WeChat group and GitHub Discussions to give feedback and talk about plugin development.'),
    active: 'community',
    body,
  };
}

/* ------------------------------------------------------------------ 贡献者 */

export function renderContributors(ctx) {
  const { lang, data } = ctx;
  const L = say(lang);
  const cm = data.community;
  const num = (n) => formatNumber(lang, n);
  const prsKnown = cm.mergedPRs != null;
  const stats = [
    [cm.people.length, L('位贡献者', 'contributors')],
    prsKnown && [cm.mergedPRs, L('个已合并 PR', 'merged PRs')],
    [cm.commits, L('次仓库 Commit', 'commits')],
    [cm.stars, L('个 GitHub Star', 'GitHub stars')],
  ].filter(Boolean);
  const repoName = (full) => full.split('/')[1];
  const repos = cm.repos
    .map((r) => {
      const parts = [fmt(L('{n} 颗星', '{n} stars'), { n: num(r.stars) }), fmt(L('{n} 次 Commit', '{n} commits'), { n: num(r.commits) })];
      if (r.mergedPRs != null) parts.splice(1, 0, fmt(L('{n} 个已合并 PR', '{n} merged PRs'), { n: num(r.mergedPRs) }));
      return `<a class="repo-chip" href="${esc(r.url)}" target="_blank" rel="noopener">${icon('github')}<b>${esc(repoName(r.name))}</b><span class="dim">${parts.join(' · ')}</span></a>`;
    })
    .join('');
  const personLine = (p) => {
    const bits = [];
    if (p.prs != null) bits.push(fmt(L('{n} 个已合并 PR', '{n} merged PRs'), { n: num(p.prs) }));
    bits.push(fmt(L('{n} 次 Commit', '{n} commits'), { n: num(p.commits) }));
    return bits.join(' · ');
  };
  const cards = cm.people
    .map(
      (p) => `<a class="person" href="${esc(p.url)}" target="_blank" rel="noopener" data-login="${esc(p.login.toLowerCase())}">
      <img src="${esc(avatarURL(p.avatar, 88))}" alt="" width="44" height="44" loading="lazy" decoding="async">
      <span class="pn"><b>@${esc(p.login)}</b><span class="dim">${personLine(p)}</span></span><span class="go" aria-hidden="true">↗</span>
    </a>`,
    )
    .join('\n    ');
  const countFmt = L('{n} 位', '{n} people');
  const body = `${hero(
    ctx,
    'contributors',
    ui(lang, 'commContributors'),
    fmt(L('感谢每一位为 Lithe 写代码、修问题的人。这里合计主仓库和 Rust Core 两个仓库，数据在 {date} 构建网站时从 GitHub 读取，不含机器人账号。', 'Thanks to everyone who has written code or fixed problems for Lithe. These figures add up the main repository and the Rust Core, read from GitHub when the site was built on {date}, excluding bot accounts.'), { date: esc(data.builtOn) }),
  )}
<section class="wrap csec">
  <div class="stats stats-${stats.length}">${stats.map(([v, k]) => `<div class="stat"><div class="v">${num(v)}</div><div class="k">${k}</div></div>`).join('')}</div>
  <div class="repo-chips">${repos}</div>
  <div class="filters" style="margin-top:34px">
    <label class="search"><span class="dim" aria-hidden="true">⌕</span><input id="peopleQuery" type="search" placeholder="${esc(L('按 GitHub 用户名搜索…', 'Search by GitHub username…'))}" aria-label="${esc(L('搜索贡献者', 'Search contributors'))}"></label>
    <span class="cnt" id="peopleCount" data-fmt="${esc(countFmt)}">${esc(fmt(countFmt, { n: cm.people.length }))}</span>
  </div>
  <div class="people" id="peopleGrid">
    ${cards}
  </div>
  <p class="dim empty" id="peopleEmpty" hidden>${L('没有找到这个用户名。', 'No contributor matches that name.')}</p>
  <div class="btn-row">
    <a class="btn btn-ghost btn-sm" href="${ctx.url('docs/contribute/')}">${L('参与开发', 'Contribute')}</a>
    ${ext(`https://github.com/${data.config.repos.lithe}/graphs/contributors`, `${L('在 GitHub 上查看', 'View on GitHub')} ↗`)}
  </div>
</section>`;
  return {
    title: ui(lang, 'commContributors'),
    description: fmt(L('{n} 位贡献者参与了 Lithe 主仓库和 Rust Core 的开发。', '{n} people have contributed to the Lithe main repository and Rust Core.'), { n: cm.people.length }),
    active: 'community',
    body,
  };
}

/* ------------------------------------------------------------------ 赞助商 */

/** 赞助商简介只支持 **加粗** 和 [文字](https 链接)，其余内容都按纯文本转义。 */
function inline(text) {
  return esc(text)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, (m, t, u) => `<a href="${u}" target="_blank" rel="noopener sponsored">${t}</a>`);
}

export function renderSponsors(ctx) {
  const { lang, data } = ctx;
  const L = say(lang);
  const sp = data.sponsors;
  const visit = `${L('访问', 'Visit')} →`;
  const visitLink = (s) => `<a class="link-arrow" href="${esc(s.url)}" target="_blank" rel="noopener sponsored">${visit}</a>`;
  const featured = sp.featured
    .map(
      (s) => `<article class="card sp-feat">
      <a class="sp-banner" href="${esc(s.url)}" target="_blank" rel="noopener sponsored"><img src="${ctx.asset(`sponsors/${s.image[lang]}`)}" alt="${esc(s.alt[lang])}" width="1440" height="720" decoding="async"></a>
      <div class="card-head"><h2 class="h3">${esc(s.name[lang])}</h2>${visitLink(s)}</div>
      <p class="muted">${inline(s.description[lang])}</p>
    </article>`,
    )
    .join('\n    ');
  const list = sp.sponsors
    .map(
      (s) => `<article class="card sp-card">
      <a class="sp-logo${s.wide ? ' wide' : ''}" href="${esc(s.url)}" target="_blank" rel="noopener sponsored" tabindex="-1" aria-hidden="true"><img src="${ctx.asset(`sponsors/${s.logo}`)}" alt="" loading="lazy" decoding="async"></a>
      <div class="sp-text">
        <div class="card-head"><h3 class="h3">${esc(s.name[lang])}</h3>${visitLink(s)}</div>
        <p class="muted">${inline(s.description[lang])}</p>
      </div>
    </article>`,
    )
    .join('\n    ');
  const thanks = sp.thanks
    .map(
      (s) => `<article class="card sp-thanks">
      <a class="sp-thanks-img" href="${esc(s.url)}" target="_blank" rel="noopener"><img src="${ctx.asset(`sponsors/${s.image[lang]}`)}" alt="${esc(s.alt[lang])}" loading="lazy" decoding="async"></a>
      <div><div class="card-head"><h3 class="h3">${esc(s.name[lang])}</h3><a class="link-arrow" href="${esc(s.url)}" target="_blank" rel="noopener">${visit}</a></div>
      <p class="muted">${inline(s.description[lang])}</p></div>
    </article>`,
    )
    .join('\n    ');
  const contact = `<div class="btn-row"><a class="btn btn-ghost btn-sm" href="${esc(sp.contact)}">${L('想出现在这里？联系我们', 'Want to be featured here? Get in touch')}</a></div>`;
  const body = `${hero(ctx, 'sponsors', ui(lang, 'commSponsors'), L('感谢以下伙伴对 Lithe 的赞助与支持。', 'Thank you to the partners below for sponsoring and supporting Lithe.'), contact)}
<section class="wrap csec">
  <div class="sp-feats">
    ${featured}
  </div>
  <h2 class="h4 sp-h">${ui(lang, 'commSponsors')}</h2>
  <div class="sp-grid">
    ${list}
  </div>
  <h2 class="h4 sp-h">${L('特别感谢', 'Special thanks')}</h2>
  ${thanks}
</section>`;
  return {
    title: ui(lang, 'commSponsors'),
    description: L('赞助和支持 Lithe 的伙伴。', 'The partners who sponsor and support Lithe.'),
    active: 'community',
    body,
  };
}
