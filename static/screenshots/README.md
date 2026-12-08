# 官网截图

官网首页用到的界面截图放在这个目录。文件不存在时，页面显示一个同样大小的占位框，构建不会失败。本文件不会发布到官网。

## 规格

- **只截新版界面。** 主仓库 `docs/assets` 和旧 README 里的图是测试遗留或旧界面，不要拿来用。
- **比例 16:10**，和标准 Mac 窗口一致。导出为 **1600 × 1000** 像素的 PNG 或 WebP。
- **在 macOS 上截真实的 Lithe 窗口**，不要用无头浏览器或模拟出来的界面：
  1. 把 Lithe 窗口调成 1440 × 900 点（Retina 屏上是 2880 × 1800 像素）：
     `osascript -e 'tell application "System Events" to tell process "Lithe" to set size of window 1 to {1440, 900}'`
     （终端需要在“系统设置 → 隐私与安全性 → 辅助功能”里获得授权）。
  2. 运行 `screencapture -iWo shot.png`，再点一下 Lithe 窗口。`-W` 直接进入选窗口模式，`-o` 去掉窗口阴影，否则比例会变。
  3. 缩放到 1600 × 1000：`sips -z 1000 1600 shot.png --out <文件名>.png`。
- 用深色主题和默认字体，窗口里不要出现个人信息、令牌或私有仓库的内容。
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
