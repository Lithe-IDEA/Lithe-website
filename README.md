# Lithe 官网

[lithe.top](https://lithe.top) 的源码：首页、插件市场、用户文档和发布说明。

页面由一个不依赖任何 npm 包的 Node 脚本生成，构建时读取三处数据，不在本仓库保存副本：

| 数据 | 来源 |
| --- | --- |
| 发布说明、功能矩阵、性能基准、截图、社区与赞助商 | [1lck/Lithe-IDEA](https://github.com/1lck/Lithe-IDEA) 最新稳定版标签 |
| 插件列表、版本、推荐规则 | [Lithe-IDEA/Lithe-store](https://github.com/Lithe-IDEA/Lithe-store) `main` |
| 星数、贡献者、发布日期、插件 README 与更新日志 | GitHub API |

用户文档在 `content/` 下，中英文各一份。工程资料（功能矩阵看板、Agent Note、决策记录）留在主仓库的 notes.lithe.top，不在官网链接。

## 本地预览

需要 Node 22 或更高版本，以及已登录的 `gh`（或设置 `GITHUB_TOKEN`）。

```bash
scripts/export-local-sources.sh            # 导出主仓库最新稳定版标签和 Store main 到 .sources/
node build/build.mjs --cache               # 生成 dist/，GitHub API 结果缓存在 .cache/
node build/serve.mjs                       # http://127.0.0.1:4173
```

## 部署

推到 `main` 后由 `.github/workflows/pages.yml` 构建并发布到 GitHub Pages；每天定时重建一次，让新发布的版本和插件自动上线。

## 许可证

[Apache License 2.0](LICENSE)
