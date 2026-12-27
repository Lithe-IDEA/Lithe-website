# 官网截图

官网首页用到的界面截图放在这个目录。文件不存在时，页面显示一个同样大小的占位框，构建不会失败。本文件不会发布到官网。

## 规格

- **只截新版界面。** 主仓库 `docs/assets` 和旧 README 里的图是测试遗留或旧界面，不要拿来用。
- **比例 16:10**，和标准 Mac 窗口一致。导出为 **1600 × 1000** 像素的 PNG 或 WebP。
- **截真实 Lithe 界面**：直接在 macOS 上截 Lithe 窗口，或用 Lithe 仓库的 `vivahead` 无头视觉测试生成（`make test` 所需环境见主仓库）；不要手写 HTML/CSS mock 或模拟出来的界面：
  1. 把 Lithe 窗口调成 1440 × 900 点（Retina 屏上是 2880 × 1800 像素）：
     `osascript -e 'tell application "System Events" to tell process "Lithe" to set size of window 1 to {1440, 900}'`
     （终端需要在“系统设置 → 隐私与安全性 → 辅助功能”里获得授权）。
  2. 运行 `screencapture -iWo shot.png`，再点一下 Lithe 窗口。`-W` 直接进入选窗口模式，`-o` 去掉窗口阴影，否则比例会变。
  3. 缩放到 1600 × 1000：`sips -z 1000 1600 shot.png --out <文件名>.png`。
- 首页截图用深色主题，文档截图用默认主题即可；都用默认字体，窗口里不要出现个人信息、令牌或私有仓库的内容。
- 文件名必须和下表一致，页面按文件名引用。

## 首页用到的截图

| 文件名 | 内容 |
| --- | --- |
| `agent-chat.png` | Agent 窗口里的一段对话 |
| `agent-diff.png` | Agent 改动后的 Diff 评审 |
| `github-pr.png` | GitHub 工具窗口里的 Pull Request |
| `search.png` | 双击 Shift 打开的全局搜索 |
| `git-worktrees.png` | 提交窗口与多个工作树 |
| `git-history.png` | Git 历史、分支图与 Blame |
| `run.png` | 运行配置、服务面板或 HTML 预览 |
| `debug.png` | 断点、变量和调用栈 |
| `ai-window.png` | AI 管理窗口 |

新增截图时，在 `build/pages/home.mjs` 里引用同样的文件名，并把这张表补上。

## 文档用到的截图

文档截图以 `docs-` 开头，规格和上面相同（16:10、1600 × 1000），在 `content/<语言>/*.md` 里用
`![说明](/static/screenshots/docs-xxx-zh.webp)` 引用。界面语言要和文档语言一致：中文文档用中文界面的图，英文文档没有对应的英文截图时不放图。

| 文件名 | 用在 | 内容 |
| --- | --- | --- |
| `docs-logs-menu-zh.webp` | `zh/logs.md` | 齿轮菜单里的“日志与诊断…” |
| `docs-search-zh.webp` | `zh/search.md` | 搜索工具窗口按文件分组的结果 |
| `docs-search-everywhere-zh.webp` | `zh/search.md` | 全局搜索的“全部”页签 |
| `docs-first-project-trust-zh.webp` | `zh/first-project.md` | 打开项目时的信任提示 |
| `docs-first-project-workbench-zh.webp` | `zh/first-project.md` | 打开项目后的工作台 |
| `docs-editor-find-replace-zh.webp` | `zh/editor.md` | 编辑器顶部的查找替换栏 |
| `docs-terminal-zh.webp` | `zh/terminal.md` | 底部的终端工具窗口 |
| `docs-local-history-file-zh.webp` | `zh/local-history.md` | 文件的本地历史记录对话框 |
| `docs-project-tree-new-zh.webp` | `zh/project-tree.md` | 右键目录后的“新增”子菜单 |
| `docs-html-preview-html-zh.webp` | `zh/html-preview.md` | HTML 源码和预览并排 |
| `docs-html-preview-markdown-zh.webp` | `zh/html-preview.md` | Markdown 源码和渲染页并排 |
| `docs-run-config-menu-zh.webp` | `zh/run.md` | 标题栏的运行配置菜单 |
| `docs-run-new-config-zh.webp` | `zh/run.md` | “运行/调试配置”对话框里新建的 Python 配置 |
| `docs-run-output-zh.webp` | `zh/run.md` | 运行工具窗口里的程序输出 |
| `docs-git-commit-zh.webp` | `zh/git-commit.md` | 提交工具窗口 |
| `docs-git-diff-zh.webp` | `zh/git-diff.md` | 工作区与 HEAD 的并排 Diff |
| `docs-git-history-log-zh.webp` | `zh/git-history.md` | Git 日志与提交详情 |
| `docs-git-history-blame-zh.webp` | `zh/git-history.md` | “注释：文件”对话框 |
| `docs-worktree-zh.webp` | `zh/worktree.md` | Git 工具窗口的工作树页签 |
| `docs-settings-sidebar-zh.webp` | `zh/settings.md` | 设置窗口的侧栏分组 |
| `docs-settings-search-zh.webp` | `zh/settings.md` | 搜索“字体”后的侧栏 |
| `docs-plugins-trust-locations-zh.webp` | `zh/plugins-trust.md` | 设置里的可信位置页 |
| `docs-keymap-search-zh.webp` | `zh/keymap.md` | 搜索“查找”后的快捷键页 |
| `docs-plugins-marketplace-python-zh.webp` | `zh/plugins-manage.md` | 插件市场里的 Python Support |
| `docs-plugins-install-review-zh.webp` | `zh/plugins-manage.md` | 安装前的“审查插件”对话框 |
| `docs-plugins-installed-zh.webp` | `zh/plugins-manage.md` | “已安装”里的 Python Support |
| `docs-plugins-recommend-zh.webp` | `zh/plugins-manage.md` | “推荐安装插件”通知 |
| `docs-logs-filter-zh.webp` | `zh/logs.md` | 用 `level>=info` 筛选日志 |
| `docs-java-run-zh.webp` | `zh/java.md` | Java 示例 · run |
| `docs-java-output-zh.webp` | `zh/java.md` | Java 示例 · output |
| `docs-java-debug-zh.webp` | `zh/java.md` | Java 示例 · debug |
| `docs-java-test-zh.webp` | `zh/java.md` | Java 示例 · test |
| `docs-java-boot-zh.webp` | `zh/java.md` | 在服务中选择 Spring Boot 应用，右边显示启动日志 |
| `docs-java-fx-zh.webp` | `zh/java.md` | JavaFX 向导的可选库和创建按钮 |
| `docs-java-tomcat-zh.webp` | `zh/java.md` | Tomcat 的部署页和应用上下文 /shop |
