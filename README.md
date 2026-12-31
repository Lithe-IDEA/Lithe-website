# Lithe 官网

[lithe.top](https://lithe.top) 的源码：首页、插件市场、用户文档、性能报告和发布说明。

页面由一个不依赖任何 npm 包的 Node 脚本生成，构建时读取下面这些数据，不在本仓库保存副本：

| 数据 | 来源 |
| --- | --- |
| 发布说明、应用图标 | [1lck/Lithe-IDEA](https://github.com/1lck/Lithe-IDEA) 最新稳定版标签 |
| 功能矩阵、性能实验报告 | [1lck/Lithe-IDEA](https://github.com/1lck/Lithe-IDEA) `main` 分支 |
| 插件 API 总表 | [Lithe-IDEA/Lithe-core-rust](https://github.com/Lithe-IDEA/Lithe-core-rust) 在稳定版标签固定的 Core 提交上的版本 |
| 插件列表、版本、推荐规则 | [Lithe-IDEA/Lithe-store](https://github.com/Lithe-IDEA/Lithe-store) `main` |
| 星数、贡献者（主仓库和 Core 合计）、插件下载量、发布日期、插件 README 与更新日志 | GitHub API |

本仓库自己维护的内容：

| 目录 | 内容 |
| --- | --- |
| `content/` | 用户文档，中英文各一份。写法见 [`content/STYLE.md`](content/STYLE.md)，目录在 `content/docs.json` |
| `static/screenshots/` | 首页和文档用的新版界面截图，规格见 [`static/screenshots/README.md`](static/screenshots/README.md) |
| `content/sponsors.json`、`static/sponsors/` | 赞助商页的数据和图片，赞助商有变动时改这里，不从主仓库 README 读 |
| `static/community/` | 交流群页的 QQ 群二维码；微信群二维码每周更换，不放进来 |
| `build/` | 生成器、页面模板和本地预览服务器 |
| `static/` | 样式、脚本和图标 |

工程资料（功能矩阵看板、Agent Note、决策记录）留在主仓库，由主仓库的 CI 发布到 notes.lithe.top，官网不链接。

## 本地预览

需要 Node 22 或更高版本，以及已登录的 `gh`（或设置 `GITHUB_TOKEN`）。主仓库和 Store 默认取本仓库旁边的 `../Lithe-IDEA`、`../Lithe-store`。

```bash
scripts/export-local-sources.sh            # 导出主仓库稳定版、main 的功能矩阵与实验报告、Store main 和 Core 的 API 总表到 .sources/
node build/build.mjs --cache               # 生成 dist/，GitHub API 结果缓存在 .cache/
node build/serve.mjs                       # http://127.0.0.1:4173
```

还有文档没写完时加 `--allow-missing`，缺的页面显示“正在编写”；正式构建不加，缺页会让构建失败。

## 性能报告

性能页位于 [中文](https://lithe.top/zh/performance/) 和 [English](https://lithe.top/performance/)。`_redirects` 把旧的文档地址重定向到对应语言的性能页。

在主仓库的 [docs/benchmarks](https://github.com/1lck/Lithe-IDEA/tree/main/docs/benchmarks) 新增一份 `*.benchmark.json`、中文和英文报告及样本。网站按实验日期展示，首页图表取最新实验的首张结果表。中英文共用同一组样本。主仓库合入后，下一次网站构建自动更新两个语言的性能页、搜索和 Markdown 副本。

在已有本地导出上预览一篇待合入的报告可运行 `node build/build.mjs --cache --benchmarks ../Lithe-IDEA/docs/benchmarks`。正式构建使用导出的 `.sources/matrix/docs/benchmarks` 和对应的主仓库提交。

## 改文档

1. 改 `content/zh/<id>.md` 和 `content/en/<id>.md`；新页面同时在 `content/docs.json` 登记。
2. 每条事实都要能在 `content/STYLE.md` 列出的来源里找到：界面文字抄主仓库 i18n，快捷键抄 Core 的默认快捷键表，平台差异看功能矩阵。
3. 本地构建预览，确认没有警告后提 PR。

## 部署

推到 `main` 后由 [`.github/workflows/pages.yml`](.github/workflows/pages.yml) 构建并发布到 Cloudflare Pages（项目 `lithe-idea-website`，绑定域名 `lithe.top`，需在仓库 Secrets 中配置 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`）；另外每 6 小时定时重建一次，新发布的版本和插件不用改本仓库也会上线。

## 许可证

[Apache License 2.0](LICENSE)
