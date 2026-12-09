// 首页。所有数字都来自构建时读到的数据（README 基准、发布说明、功能矩阵、Store 索引、GitHub），不手写。

import { esc } from '../markdown.mjs';
import { tr, fmt, formatNumber, shortDate, platformList } from '../strings.mjs';
import { screenshot, jsonForScript } from '../layout.mjs';
import { pluginCard, releaseRows, matrixBars, copyButton, pluginPath, dateText, avatarURL } from './common.mjs';

const RACE_MAX = 10;

export function renderHome(ctx) {
  const { lang, data } = ctx;
  const L = (zh, en) => tr(lang, { zh, en });
  const b = data.benchmarks;
  const lithe = b.lithe;
  const others = b.editors.filter((e) => e !== lithe);
  const latest = data.releases[0];
  const dl = data.downloads;
  const cfg = data.config;
  const num = (n) => formatNumber(lang, n);

  /* ---------------- hero ---------------- */
  const winExe = dl.assets.windowsX64;
  const cmds = {
    mac: { label: 'Homebrew', text: cfg.install.homebrew, copy: true },
    linux: { label: 'Linux', text: cfg.install.linux, copy: true },
    win: { label: 'Windows', text: winExe ? winExe.name : '', href: winExe?.url, copy: false },
  };
  // 按“系统 → 架构”给出推荐。site.js 识别出架构就用对应一项；认不出时用 fallback 指定的那一项。
  // Safari 和 Firefox 分不出 Apple Silicon 和 Intel，所以 Mac 默认推荐 Apple Silicon，另一种芯片的链接始终在旁边。
  // Windows 只发布 x64 包，Arm 电脑上由系统转译运行。
  const a = dl.assets;
  const links = (...pairs) => pairs.filter(([asset]) => asset).map(([asset, label]) => ({ label, href: asset.url }));
  const macLabel = L('下载 macOS 版', 'Download for macOS');
  const winPick = (note) => ({ label: L('下载 Windows 版', 'Download for Windows'), href: winExe?.url || dl.url, note, alts: [] });
  const linuxLabel = L('Linux 一行安装', 'Install on Linux');
  const linuxPick = (arch, deb, rpm, tar) => ({
    label: linuxLabel,
    href: '#install-cmd',
    note: fmt(L('Linux {arch} · 一行安装不需要 sudo', 'Linux {arch} · one-line install, no sudo'), { arch }),
    alts: links([deb, '.deb'], [rpm, '.rpm'], [tar, '.tar.gz']),
  });
  const downloadsJSON = {
    mac: {
      fallback: 'arm64',
      arm64: { label: macLabel, href: a.macArm64?.url || dl.url, note: 'macOS 13+ · Apple Silicon', alts: links([a.macX64, L('Intel 芯片的 Mac 用这个', 'Intel Mac? Get this one')]) },
      x64: { label: macLabel, href: a.macX64?.url || dl.url, note: 'macOS 13+ · Intel', alts: links([a.macArm64, L('Apple Silicon 版', 'Apple Silicon build')]) },
    },
    win: {
      fallback: 'x64',
      x64: winPick('Windows x64'),
      arm64: winPick(L('Windows x64 · 这台电脑是 Arm 芯片，由系统转译运行', 'Windows x64 · this PC has an Arm chip; Windows runs it under emulation')),
    },
    linux: {
      fallback: 'any',
      any: { label: linuxLabel, href: '#install-cmd', note: L('x64 / arm64 · 脚本自动选架构，不需要 sudo', 'x64 / arm64 · the script picks the architecture, no sudo needed'), alts: [] },
      x64: linuxPick('x64', a.debX64, a.rpmX64, a.tarX64),
      arm64: linuxPick('arm64', a.debArm64, a.rpmArm64, a.tarArm64),
    },
  };
  const macDefault = downloadsJSON.mac.arm64;
  // 和 site.js 的 renderPick 拼法一致：说明 · 其他架构或格式的链接 · 版本号。
  const noteHTML = (pick) => [esc(pick.note), ...pick.alts.map((x) => `<a class="link-arrow" href="${esc(x.href)}">${esc(x.label)}</a>`), `v${esc(dl.version)}`].join(' · ');

  const lanes = b.editors
    .map((e) => {
      const me = e === lithe;
      return `<div class="lane${me ? ' me' : ''}" data-name="${esc(e.name)}" data-shown="${e.shown}" data-idle="${e.idle}"><span class="name">${esc(e.name)}</span><div class="track"><div class="win-mark" style="left:${((e.shown / RACE_MAX) * 100).toFixed(2)}%"></div><div class="bar" style="width:${((Math.min(e.idle, RACE_MAX) / RACE_MAX) * 100).toFixed(2)}%"></div></div><span class="t">${e.idle.toFixed(2)}s</span></div>`;
    })
    .join('\n');

  const hero = `<section class="hero first">
  <div class="wrap hero-grid">
    <div>
      <div class="badges">
        <a class="pill" href="${ctx.url(`releases/${latest.version}/`)}"><span class="dot-live"></span><b>v${esc(latest.version)}</b> ${esc(fmt(L('{date}发布 · 看看更新了什么 →', 'released {date} · see what’s new →'), { date: shortDate(lang, latest.date) }))}</a>
      </div>
      <h1>${L('AI 写得飞快，<br><span class="grad-text">你得审得更快。</span>', 'AI writes fast.<br><span class="grad-text">Review faster.</span>')}</h1>
      <p class="lead">${esc(
        fmt(
          L(
            'Lithe 是原生、插件化的 IDE。{idle} 秒启动，空闲 {mem} MB。让 Codex、Claude Code 在旁边写代码，你在 Lithe 里读懂工程、跑通调试、逐行审完每一处改动。',
            'Lithe is a native, plugin-first IDE. Idle in {idle} s at {mem} MB. Let Codex and Claude Code write the code while you read the project, debug it and review every change, line by line.',
          ),
          { idle: lithe.idle, mem: lithe.steady },
        ),
      )}</p>
      <div class="cta-row" id="download">
        <a class="btn btn-primary" id="dlMain" href="${esc(macDefault.href)}">${esc(macDefault.label)}</a>
        <a class="btn btn-ghost" href="${ctx.url('docs/install/')}">${L('其他平台与安装方式', 'Other platforms and options')}</a>
      </div>
      <p class="dl-note dim" id="dlNote" data-version="${esc(dl.version)}">${noteHTML(macDefault)}</p>
      <div class="os-tabs" id="osTabs" role="tablist">${Object.entries(cmds)
        .map(([k, c], i) => `<button type="button" role="tab" data-os="${k}"${i === 0 ? ' class="on" aria-selected="true"' : ' aria-selected="false"'}>${c.label}</button>`)
        .join('')}</div>
      <div id="install-cmd">${Object.entries(cmds)
        .map(
          ([k, c], i) =>
            `<div class="cmd" data-cmd="${k}"${i ? ' hidden' : ''}>${
              c.copy
                ? `<span class="p">$</span><code>${esc(c.text)}</code>${copyButton(ctx, c.text)}`
                : `<span class="p">›</span><span>${c.href ? `${L('下载并运行', 'Download and run')} <a class="link-arrow" href="${esc(c.href)}">${esc(c.text)}</a>` : `<a class="link-arrow" href="${esc(dl.url)}">GitHub Releases</a>`}</span>`
            }</div>`,
        )
        .join('')}</div>
      <script type="application/json" id="dlData">${jsonForScript(downloadsJSON)}</script>
    </div>

    <div class="race" id="race" data-max="${RACE_MAX}" aria-label="${esc(L('冷启动竞速，按真实时长播放', 'Cold-start race, played at real speed'))}">
      <div class="race-top">
        <div><div class="race-title">${L('冷启动竞速', 'Cold-start race')}</div><div class="dim" style="font-size:12.5px">${L('按真实时长播放 · 终点是“启动完成并空闲”', 'Real-time playback · finish line is “startup to idle”')}</div></div>
        <div class="race-clock" id="clock">${Math.max(...b.editors.map((e) => e.idle)).toFixed(2)}s</div>
      </div>
      <div id="lanes">${lanes}</div>
      <div class="axis"><span></span><div class="ticks"><span>0s</span><span>2</span><span>4</span><span>6</span><span>8</span><span>10s</span></div><span></span></div>
      <div class="race-foot">
        <div class="legend-inline"><span><i style="background:var(--muted);width:2px;height:10px"></i>${L('项目窗口出现', 'Project window shown')}</span><span><i style="background:var(--accent)"></i>${L('启动到空闲', 'Startup to idle')}</span></div>
        <div><a href="${ctx.url('docs/performance/')}" class="dim" style="margin-right:10px">${L('数据与复现方法', 'Data and method')}</a><button type="button" id="replay">${L('重放', 'Replay')}</button></div>
      </div>
    </div>
  </div>
</section>`;

  /* ---------------- stats ---------------- */
  const byName = (n) => others.find((e) => e.name === n);
  const compare = (key, unit, names) =>
    names
      .map(byName)
      .filter(Boolean)
      .map((e) => `${esc(e.name)} ${num(e[key])}${unit}`)
      .join(' · ');
  const h = b.highlight;
  const stats = `<section id="perf" class="tight">
  <div class="wrap">
    <div class="stats">
      <div class="stat"><div class="v">${lithe.idle}<small>s</small></div><div class="k">${L('启动到空闲', 'Startup to idle')}</div><div class="c">${compare('idle', ' s', ['GoLand', 'VS Code'])}</div></div>
      <div class="stat"><div class="v">${num(lithe.steady)}<small>MB</small></div><div class="k">${L('稳定内存', 'Steady memory')}</div><div class="c">${compare('steady', ' MB', ['GoLand', 'VS Code'])}</div></div>
      <div class="stat"><div class="v">${lithe.cpu}<small>%</small></div><div class="k">${L('空闲 CPU', 'Idle CPU')}</div><div class="c">${compare('cpu', ' %', ['VS Code', 'Zed'])}</div></div>
      <div class="stat"><div class="v">${h.typing.lithe}<small>ms</small></div><div class="k">${L('打字延迟', 'Typing latency')}</div><div class="c">${h.typing.others.map((o) => `${esc(o.name)} ${o.value} ms`).join(' · ')}</div></div>
      <div class="stat"><div class="v">${h.definition.lithe}<small>ms</small></div><div class="k">${L('跳到定义（画面稳定）', 'Go to definition (frame settled)')}</div><div class="c">${h.definition.others.map((o) => `${esc(o.name)} ${o.value} ms`).join(' · ')}</div></div>
    </div>
    <p class="dim caption">${esc(
      fmt(
        L(
          '冷启动数据：{versions}。交互延迟在 Lithe-IDEA 仓库的 app.go 上测量，每项取 5 轮中位数。数据取自 Lithe 仓库 README 的性能基准。',
          'Cold start: {versions}. Interaction latency was measured on app.go in the Lithe-IDEA repository, median of 5 runs. Numbers come from the benchmarks in the Lithe README.',
        ),
        { versions: b.editors.map((e) => e.label).join(L('、', ', ')) },
      ),
    )} <a href="${ctx.url('docs/performance/')}" class="link-arrow">${L('测试方法、全部数据 →', 'Method and full data →')}</a></p>
  </div>
</section>`;

  /* ---------------- memory waffle ---------------- */
  const mem = b.editors.map((e) => ({ name: e.name, v: e.steady, me: e === lithe }));
  const waffles = mem
    .map((m) => {
      const cells = Math.round(m.v / 10);
      const tipText = fmt(L('{name}：稳定内存 {v} MB，约 {c} 格', '{name}: {v} MB steady memory, about {c} cells'), { name: m.name, v: num(m.v), c: cells });
      return `<div class="waffle${m.me ? ' me' : ''}" data-tip="${esc(tipText)}"><div class="cells" aria-hidden="true">${'<span class="cell"></span>'.repeat(cells)}</div><div class="lbl"><span>${esc(m.name)}</span><b>${num(m.v)} MB</b></div></div>`;
    })
    .join('');
  const memory = `<section>
  <div class="wrap">
    <div class="sec-head">
      <div class="eyebrow">${L('空闲时真的空闲', 'Idle means idle')}</div>
      <h2>${L('一格 10 MB，数一数。', 'One cell is 10 MB. Count them.')}</h2>
      <p class="lead">${L('语言服务、构建、调试都是插件，用到才启动。没打开 Java 项目，就没有 JVM 在后台转。', 'Language servers, builds and debuggers are plugins that start only when you need them. No Java project open, no JVM running in the background.')}</p>
    </div>
    <div class="waffles" role="img" aria-label="${esc(mem.map((m) => `${m.name} ${m.v} MB`).join(', '))}">${waffles}</div>
    <p class="dim caption"><button type="button" class="linklike" data-toggle="memTable">${L('查看数据表', 'Show the data table')}</button></p>
    <div id="memTable" hidden>${benchTable(ctx, b)}</div>
  </div>
</section>`;

  /* ---------------- AI ---------------- */
  const agents = data.store.plugins.filter((p) => p.category === 'agent');
  const aiSteps = [
    {
      t: L('在 Agent 窗口交代任务', 'Brief the agent in its window'),
      d: L('用 @ 引用文件、/ 调用指令、$ 选技能和 MCP；看得到它跑了哪些命令、上下文用了多少。', 'Reference files with @, run commands with /, pick skills and MCP with $. See every command it runs and how much context it uses.'),
      shot: 'agent-chat.png',
      cap: L('Agent 对话：运行过的命令、上下文占用和用量。', 'Agent chat: commands it ran, context use and token usage.'),
    },
    {
      t: L('每一处改动都进 Diff', 'Every change lands in a diff'),
      d: L('工具调用逐个批准，改动按文件进入原生 Diff 和冲突解决；配合多工作树，几个 Agent 可以各干各的。', 'Approve tool calls one by one. Changes land file by file in the native diff and conflict resolver; with worktrees, several agents can work side by side.'),
      shot: 'agent-diff.png',
      cap: L('改动进入原生 Diff，多个工作树并排管理。', 'Changes in the native diff, with worktrees side by side.'),
    },
    {
      t: L('提交、开 PR、合并', 'Commit, open a PR, merge'),
      d: L('AI 生成提交信息和 PR 描述，在 GitHub 工具窗口里筛选、创建、合并 Pull Request。', 'AI drafts commit messages and PR descriptions. Filter, create and merge pull requests in the GitHub tool window.'),
      shot: 'github-pr.png',
      cap: L('GitHub 工具窗口：筛选、创建、合并 Pull Request。', 'GitHub tool window: filter, create and merge pull requests.'),
    },
  ];
  const pending = L('截图待补（新版界面，16:10 Mac 窗口）', 'Screenshot coming soon');
  const ai = `<section id="ai">
  <div class="wrap ai-grid">
    <div>
      <div class="eyebrow">${L('Agent 写，你来审', 'Agents write, you review')}</div>
      <h2>${L('你已经在用的 Agent，<br>搬进一个看得清改动的 IDE。', 'The agents you already use,<br>in an IDE that shows every change.')}</h2>
      <p class="lead" style="font-size:17px">${L('用你自己安装、自己登录的 CLI。对话、工具审批、计划、用量都在 Lithe 里，没有 Lithe 的中转服务器。', 'Use the CLIs you installed and signed in to yourself. Chat, tool approvals, plans and usage all live in Lithe, with no Lithe relay server in between.')}</p>
      <div class="steps" id="aiSteps">${aiSteps
        .map((s, i) => `<button type="button" class="step${i ? '' : ' on'}" data-i="${i}" aria-pressed="${i ? 'false' : 'true'}"><span class="n">${i + 1}</span><span><h3>${s.t}</h3><p>${s.d}</p></span></button>`)
        .join('')}</div>
      <div class="agents">${agents.map((p) => `<a class="agent-chip" href="${ctx.url(pluginPath(p))}">${p.icon ? `<img src="${esc(p.icon)}" alt="">` : ''}${esc(p.name)}</a>`).join('')}</div>
    </div>
    <div>${aiSteps.map((s, i) => `<figure class="ai-shot" data-i="${i}"${i ? ' hidden' : ''}>${screenshot(ctx, s.shot, s.cap, pending)}<figcaption class="shot-cap">${s.cap}</figcaption></figure>`).join('')}</div>
  </div>
</section>`;

  /* ---------------- tour ---------------- */
  const tour = [
    [L('搜索一切', 'Search everything'), 'search.png', L('双击 ⇧，一个框搜文件、符号、操作和设置。', 'Press ⇧ twice to search files, symbols, actions and settings from one box.'), [L('文件、符号、操作分标签搜索', 'Separate tabs for files, symbols and actions'), L('Markdown 预览与源码并排', 'Markdown preview beside the source'), L('可导入 IntelliJ IDEA、VS Code 快捷键', 'Import IntelliJ IDEA or VS Code keymaps')], 'search'],
    [L('Git 与多工作树', 'Git and worktrees'), 'git-worktrees.png', L('变更列表、Diff、提交和工作树放在一起。', 'Changes, diffs, commits and worktrees in one place.'), [L('原生 Diff 与冲突解决', 'Native diff and conflict resolution'), L('多个工作树并排，适合让几个 Agent 并行', 'Worktrees side by side, so several agents can run in parallel'), L('补丁导出、预览与应用', 'Export, preview and apply patches')], 'worktree'],
    [L('历史与分支', 'History and branches'), 'git-history.png', L('分支、提交历史和 Blame 一眼看清。', 'Branches, commit history and blame at a glance.'), [L('分支图与提交详情', 'Branch graph and commit details'), L('编辑器内 Git Blame', 'Git blame in the editor'), L('本地历史与误删恢复', 'Local history and recovery of deleted files')], 'git-history'],
    [L('运行与预览', 'Run and preview'), 'run.png', L('运行配置、服务面板和 HTML 预览。', 'Run configurations, services and HTML preview.'), [L('运行服务集中管理', 'Manage running services in one panel'), L('HTML 实时预览', 'Live HTML preview'), L('控制台查找与高亮', 'Find and highlight in the console')], 'run'],
    [L('插件与调试', 'Plugins and debugging'), 'debug.png', L('语言、构建、调试按需安装。', 'Install languages, build tools and debuggers as you need them.'), [L('断点、变量、调用栈', 'Breakpoints, variables, call stacks'), L('通过插件接入 DAP 与原生调试器', 'DAP and native debuggers through plugins'), L('插件在插件市场里统一管理', 'Manage every plugin in the marketplace')], 'debug'],
    [L('AI 管理', 'AI management'), 'ai-window.png', L('Agent、MCP、技能和用量在一个窗口里管理。', 'Agents, MCP, skills and usage in one window.'), [L('MCP 服务器管理', 'Manage MCP servers'), L('技能与资源库', 'Skills and library'), L('用量与会话历史', 'Usage and session history')], 'ai-window'],
  ];
  const tourHTML = `<section id="tour">
  <div class="wrap">
    <div class="sec-head">
      <div class="eyebrow">${L('该有的都在', 'The essentials are here')}</div>
      <h2>${L('从 IDEA 换过来，手不用重新学。', 'Coming from IDEA? Your hands already know it.')}</h2>
      <p class="lead">${L('双击 ⇧ 搜一切、原生 Git 和多工作树、运行调试、本地历史。IntelliJ IDEA 和 VS Code 的快捷键可以一键导入。', 'Double-⇧ search, native Git and worktrees, run and debug, local history. Import your IntelliJ IDEA or VS Code keymap in one step.')}<span class="dim"> ${L('试试在这个页面上连按两下 Shift。', 'Try pressing Shift twice on this page.')}</span></p>
    </div>
    <div class="tabs" id="tourTabs" role="tablist">${tour.map((t, i) => `<button type="button" role="tab" class="tab${i ? '' : ' on'}" data-i="${i}" aria-selected="${i ? 'false' : 'true'}">${t[0]}</button>`).join('')}</div>
    ${tour
      .map(
        ([name, shot, head, pts, doc], i) => `<div class="tour" data-i="${i}" role="tabpanel"${i ? ' hidden' : ''}>
      <div><h3 style="font-size:24px;margin-bottom:8px">${name}</h3><p class="muted" style="margin:0">${head}</p><ul>${pts.map((p) => `<li>${p}</li>`).join('')}</ul><a class="link-arrow" href="${ctx.url(`docs/${doc}/`)}">${L('阅读文档 →', 'Read the docs →')}</a></div>
      <div>${screenshot(ctx, shot, name, pending)}</div>
    </div>`,
      )
      .join('\n    ')}
  </div>
</section>`;

  /* ---------------- plugins ---------------- */
  const featured = cfg.featuredPlugins.map((id) => data.store.plugins.find((p) => p.id === id)).filter(Boolean);
  const plugins = `<section id="plugins">
  <div class="wrap">
    <div class="sec-head split">
      <div>
        <div class="eyebrow">Lithe Store</div>
        <h2>${L('本体只放核心，<br>其余随用随装。', 'A small core.<br>Everything else is a plugin.')}</h2>
        <p class="lead">${L('语言支持、构建工具、调试器、AI Agent 都是插件。下载包都做 SHA-256 校验，安装前让你确认。', 'Language support, build tools, debuggers and AI agents are all plugins. Every download is checked against its SHA-256, and nothing installs without your confirmation.')}</p>
      </div>
      <div class="btn-row"><a class="btn btn-ghost" href="${ctx.url('plugins/')}#scan">${L('按我的项目推荐', 'Recommend for my project')}</a><a class="btn btn-primary" href="${ctx.url('plugins/')}">${fmt(L('浏览全部 {n} 个插件', 'Browse all {n} plugins'), { n: data.store.plugins.length })}</a></div>
    </div>
    <div class="pgrid">${featured.map((p) => pluginCard(ctx, p)).join('')}</div>
    <div class="card dev-card">
      <div style="flex:1;min-width:280px"><h3>${L('写一个插件', 'Write a plugin')}</h3><p class="muted" style="margin:0;font-size:14.5px">${L('用 Rust、Go、Node 或 Java 写后端。Lithe-IDEA 组织下的 lithe-plugin-* 仓库发 Release 后自动收录；组织外的插件提一个 PR 即可上架。', 'Write the backend in Rust, Go, Node or Java. lithe-plugin-* repositories in the Lithe-IDEA organization are listed automatically when they publish a release; anyone else opens a pull request to get listed.')}</p></div>
      <a class="link-arrow" href="${ctx.url('docs/plugins-dev/')}">${L('插件开发文档 →', 'Plugin development →')}</a>
      <a class="link-arrow" href="${ctx.url('docs/plugins-publish/')}">${L('发布到 Store →', 'Publish to the Store →')}</a>
    </div>
  </div>
</section>`;

  /* ---------------- shipping ---------------- */
  const cad = cadence(data);
  const bars = cad.days
    .map((d) => {
      const tipText = fmt(L('{date}：发布 {n} 个版本', '{date}: {n} releases'), { date: d.date, n: d.versions.length }) + (d.versions.length ? ` (${d.versions.join(', ')})` : '');
      return `<i class="${d.versions.length ? 'r' : ''}" style="height:${d.versions.length ? (d.versions.length / cad.peak) * 100 : 4}%" data-tip="${esc(tipText)}"></i>`;
    })
    .join('');
  const tickDates = [0, 1, 2, 3].map((k) => cad.days[Math.round((k / 3) * (cad.days.length - 1))]?.date.slice(5) || '');
  const ship = `<section id="ship">
  <div class="wrap ship">
    <div>
      <div class="eyebrow">${L('几乎每天都在变好', 'Better almost every day')}</div>
      <div class="big"><span class="grad-text">${cad.count}</span></div>
      <p class="lead" style="margin-top:8px">${esc(
        fmt(L('个桌面版本：从 {from}（{fromDate}）到 {to}（{toDate}），{days} 天。', 'desktop releases, from {from} ({fromDate}) to {to} ({toDate}): {days} days.'), {
          from: cad.from.version,
          fromDate: shortDate(lang, cad.from.date),
          to: cad.to.version,
          toDate: shortDate(lang, cad.to.date),
          days: cad.days.length,
        }),
      )}</p>
      <div class="cadence" role="img" aria-label="${esc(L('每天发布的版本数', 'Releases per day'))}">${bars}</div>
      <div class="axis" style="grid-template-columns:1fr;margin:0"><div class="ticks">${tickDates.map((d) => `<span>${d}</span>`).join('')}</div></div>
      <div class="card" style="margin-top:26px">
        <div class="card-head"><h3>${L('功能完成度全部公开', 'Feature completeness, in the open')}</h3><a class="link-arrow" href="${ctx.url('docs/matrix/')}">${L('功能矩阵 →', 'Feature matrix →')}</a></div>
        <p class="muted" style="margin:4px 0 8px;font-size:14px">${fmt(L('{n} 项能力，每项都写着 {platforms} 各自做到哪一步。', '{n} capabilities, each showing how far {platforms} have come.'), { n: data.matrix.total, platforms: platformList(lang, data.matrix.platforms) })}</p>
        ${matrixBars(ctx)}
      </div>
    </div>
    <div>
      ${releaseRows(ctx, data.releases, 4)}
      <div style="padding-top:16px"><a class="link-arrow" href="${ctx.url('releases/')}">${fmt(L('全部 {n} 篇发布说明 →', 'All {n} release notes →'), { n: data.releases.length })}</a></div>
    </div>
  </div>
</section>`;

  /* ---------------- community ---------------- */
  // 和贡献者页同一份数据：主仓库加 Rust Core 两个仓库合计。
  const cm = data.community;
  const people = cm.people;
  const personTip = (c) => [c.login, c.prs != null && fmt(L('{n} 个已合并 PR', '{n} merged PRs'), { n: num(c.prs) }), fmt(L('{n} 次 Commit', '{n} commits'), { n: num(c.commits) })].filter(Boolean).join(' · ');
  const community = `<section id="community">
  <div class="wrap">
    <div class="sec-head">
      <div class="eyebrow">${L('社区', 'Community')}</div>
      <h2>${esc(fmt(L('{c} 位贡献者，{s} 颗星。', '{c} contributors, {s} stars.'), { c: num(people.length), s: num(cm.stars) }))}</h2>
      <p class="lead">${L('Lithe 在 GitHub 上开发，主仓库和 Rust Core 都开源。问题、需求和代码都欢迎。', 'Lithe is built in the open on GitHub, both the main repository and the Rust Core. Issues, ideas and code are all welcome.')}</p>
    </div>
    <div class="avatars">${people
      .map((c) => `<a href="${esc(c.url)}" target="_blank" rel="noopener" data-tip="${esc(personTip(c))}"><img src="${esc(avatarURL(c.avatar, 88))}" alt="${esc(c.login)}" width="44" height="44" loading="lazy" decoding="async"></a>`)
      .join('')}</div>
    <div class="btn-row" style="margin-top:22px">
      <a class="btn btn-ghost btn-sm" href="${ctx.url('contributors/')}">${L('全部贡献者', 'All contributors')}</a>
      <a class="btn btn-ghost btn-sm" href="${ctx.url('community/')}">${L('加入交流群', 'Join the community')}</a>
      <a class="btn btn-ghost btn-sm" href="${esc(cfg.links.issues)}" target="_blank" rel="noopener">${L('反馈问题', 'Report an issue')}</a>
      <a class="btn btn-ghost btn-sm" href="${ctx.url('docs/contribute/')}">${L('参与开发', 'Contribute')}</a>
    </div>
  </div>
</section>`;

  /* ---------------- faq ---------------- */
  const faq = [
    [L('Lithe 收费吗？', 'Is Lithe free?'), L('免费，Apache-2.0 开源。AI 功能用的是你自己安装和登录的 CLI，费用按你和模型厂商之间的约定。', 'Yes. Lithe is open source under Apache-2.0. AI features use the CLIs you install and sign in to yourself, so any cost is between you and the model provider.')],
    [
      L('支持哪些系统？', 'Which systems are supported?'),
      fmt(L('macOS 13+（Apple Silicon 和 Intel）、Windows x64、Linux x64 / arm64。{platforms} 各自做到哪一步，在<a class="link-arrow" href="{href}">功能矩阵</a>里逐项公开。', 'macOS 13+ (Apple Silicon and Intel), Windows x64, and Linux x64 / arm64. How far {platforms} have each come is listed item by item in the <a class="link-arrow" href="{href}">feature matrix</a>.'), { href: ctx.url('docs/matrix/'), platforms: platformList(lang, data.matrix.platforms) }),
    ],
    [L('为什么这么轻？', 'Why is it so light?'), L('界面用 Viva（一个用 Go 写的原生界面框架），不基于 Electron；通用逻辑在 Rust Core；语言服务、构建、调试都是插件，用到才启动。', 'The interface is built with Viva, a native UI framework written in Go, not Electron. Shared logic lives in a Rust core, and language servers, builds and debuggers are plugins that start only when needed.')],
    [
      L('能代替 IntelliJ IDEA 吗？', 'Can it replace IntelliJ IDEA?'),
      fmt(L('要看你用到 IDEA 的哪些部分。Java、Go、Python、Rust 有语言插件，Maven、Gradle、Tomcat 和 LLDB 调试也有插件；IDEA 里更深的重构和框架支持还在补。先看看<a class="link-arrow" href="{href}">功能矩阵</a>，再决定要不要换。', 'It depends on which parts of IDEA you rely on. There are plugins for Java, Go, Python and Rust, plus Maven, Gradle, Tomcat and LLDB debugging; IDEA’s deeper refactorings and framework support are still being filled in. Check the <a class="link-arrow" href="{href}">feature matrix</a> before you switch.'), { href: ctx.url('docs/matrix/') }),
    ],
    [L('macOS 提示“无法验证开发者”怎么办？', 'macOS says it can’t verify the developer'), fmt(L('用 Homebrew 安装一般不会遇到。手动下载的安装包请看<a class="link-arrow" href="{href}">这篇说明</a>。', 'Installing with Homebrew usually avoids this. For manual downloads, see <a class="link-arrow" href="{href}">this guide</a>.'), { href: ctx.url('docs/macos-gatekeeper/') })],
  ];
  const faqHTML = `<section>
  <div class="wrap narrow">
    <h2 style="margin-bottom:20px">${L('常见问题', 'FAQ')}</h2>
    ${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n    ')}
    <p class="caption"><a class="link-arrow" href="${ctx.url('docs/faq/')}">${L('更多问题 →', 'More questions →')}</a></p>
  </div>
</section>`;

  const final = `<section class="final">
  <div class="wrap">
    <h2>${L('不到一秒，打开你的项目。', 'Open your project in under a second.')}</h2>
    <p class="lead" style="margin:0 auto 28px">${L('免费、开源，macOS、Windows、Linux 都能用。', 'Free and open source, on macOS, Windows and Linux.')}</p>
    <div class="btn-row center"><a class="btn btn-primary" href="#download">${L('下载 Lithe', 'Download Lithe')}</a><a class="btn btn-ghost" href="${ctx.url('docs/first-project/')}">${L('五分钟上手', 'Get started')}</a></div>
  </div>
</section>`;

  return {
    title: '',
    description: L('Lithe 是原生、插件化的 IDE：启动快、空闲占用低，让 AI Agent 写代码，你来审。', 'Lithe is a native, plugin-first IDE: fast to start, light when idle, built for reviewing what AI agents write.'),
    active: '',
    bodyClass: 'home',
    body: [hero, stats, memory, ai, tourHTML, plugins, ship, community, faqHTML, final].join('\n'),
  };
}

/** 从 config.cadenceSince 那个版本到最新版本，每天发了哪些版本。 */
export function cadence(data) {
  const since = data.config.cadenceSince;
  const list = data.releases.filter((r) => r.date && compareLoose(r.version, since) >= 0).slice().reverse();
  const from = list[0];
  const to = list[list.length - 1];
  const byDay = new Map();
  for (const r of list) byDay.set(r.date, [...(byDay.get(r.date) || []), r.version]);
  const days = [];
  for (let d = new Date(`${from.date}T00:00:00Z`); d <= new Date(`${to.date}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + 1)) {
    const iso = d.toISOString().slice(0, 10);
    days.push({ date: iso, versions: byDay.get(iso) || [] });
  }
  return { from, to, count: list.length, days, peak: Math.max(...days.map((d) => d.versions.length)) };
}

function compareLoose(a, b) {
  const pa = a.split('.').map(Number);
  const pb = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0);
  return 0;
}

export function benchTable(ctx, b) {
  const L = (zh, en) => tr(ctx.lang, { zh, en });
  const head = [L('编辑器', 'Editor'), L('项目窗口出现', 'Project window shown'), L('启动到空闲', 'Startup to idle'), L('稳定内存', 'Steady memory'), L('峰值内存', 'Peak memory'), L('空闲 CPU', 'Idle CPU'), L('累计 CPU 时间', 'Cumulative CPU time'), L('进程 / 线程', 'Processes / threads')];
  const rows = b.editors.map((e) => [e.label, `${e.shown} s`, `${e.idle} s`, `${formatNumber(ctx.lang, e.steady)} MB`, `${formatNumber(ctx.lang, e.peak)} MB`, `${e.cpu}%`, `${e.cpuTime} s`, e.procs]);
  return `<div class="table-wrap bench"><table><thead><tr>${head.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map((r, i) => `<tr${b.editors[i] === b.lithe ? ' class="me"' : ''}>${r.map((c) => `<td>${esc(String(c))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

export { dateText };
