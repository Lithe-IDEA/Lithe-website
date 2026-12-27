# 文档写作规范

官网文档的目标只有一个：读者照着做，就能在 Lithe 里完成一件事。写法对标 IntelliJ IDEA、VS Code 的官方帮助文档：按任务组织，步骤编号，界面文字与软件里一字不差，做完告诉读者怎么确认结果。

本文件不在文档目录里，不会发布到官网。

## 文件与目录

- 每页一个 id，在 `content/docs.json` 登记标题和所属分组。
- 正文放 `content/zh/<id>.md` 和 `content/en/<id>.md`，中英文都要写。英文页按英文读者的习惯重写，不逐字翻译。
- 文件开头写 front matter：

  ```markdown
  ---
  title: 页面标题
  description: 一句话说明这页教什么，中文不超过 40 字，英文不超过 160 个字符。
  ---
  ```

- 正文不写一级标题，页面标题由模板根据 `title` 生成。

## 页面结构

按这个顺序写，没有内容的部分省略：

1. **开头一到两段**：这个功能是什么，什么时候用。不写宣传语。
2. **开始之前**（可选，`## 开始之前`）：前提条件，例如需要先安装哪个插件、哪些平台还不支持。
3. **任务**：每个任务一个二级标题，标题用动词开头，例如“打开项目”“切换分支”“导入 IntelliJ IDEA 快捷键”。子任务用三级标题。
4. **参考表格**（可选）：选项、设置项、快捷键这类需要查的内容放表格。
5. **常见问题**（可选，`## 常见问题`）：只写真实会遇到的问题和解决办法。
6. **相关内容**（`## 相关内容`）：两到四个相关页面的链接。

## 任务怎么写

- 先用一句话说这个任务达到什么目的，再写编号步骤。
- 一步只做一个动作。步骤里先写在哪里，再写做什么：“在项目树中右键文件夹，选择 **新建 → 文件**。”
- 界面元素用粗体，文字必须和界面完全一致；菜单和设置路径用 ` → ` 连接，例如 **设置 → 编辑器 → 字体**。
- 界面文字里随情况变化的部分（插件名、文件名、数量等）用斜体词代替，例如 **卸载 _插件名_？**、**全部更新（_N_）**；英文页写 **Uninstall _plugin_?**。不要照抄 i18n 里的 `{name}`、`{arg1}`，读者看不懂。
- 只写读者在界面上看得到的东西，不写 Core、宿主、Viva、i18n 键名等内部名词。
- 步骤之后写结果：“项目会在新窗口中打开，项目树显示在左侧。”
- 有多种做法时，先写最常用的一种，其他做法放在步骤后面用一句话或提示块说明。

## 快捷键

- 用 `<kbd>` 标出，例如 <kbd>⌘K</kbd>、<kbd>Shift</kbd> <kbd>Shift</kbd>（连按两次）。
- 第一次出现时同时写 macOS 和 Windows/Linux：<kbd>⌘K</kbd>（Windows/Linux：<kbd>Ctrl+K</kbd>）。之后同一页可以只写 macOS 的。
- 只写默认快捷键方案里的组合键，并提醒读者可以在 **设置 → 快捷键** 里修改（以界面实际名称为准）。

## 提示块

用 GitHub 的提示块语法，官网会渲染成带颜色的方框：

```markdown
> [!TIP]
> 技巧：能让读者更快完成任务的做法。

> [!NOTE]
> 补充：平台差异、前提条件、和其他功能的关系。

> [!WARNING]
> 警告：会丢数据、不可撤销或有安全影响的操作。
```

一页里提示块不超过三四个。普通说明直接写在正文里。

## 语言

- 中文：短句、主动语态，称读者为“你”，不用“您”。中文与英文、数字之间加一个空格。标点用全角，引号用“”。
- 英文：简明英语，第二人称，标题只有首字母大写（sentence case），美式拼写，撇号用 ’。
- 不用“轻松”“强大”“极致”“一键搞定”这类宣传词。界面上本来就叫“一键”的按钮除外。
- 不写版本号和日期，除非是在说明某个功能从哪个版本开始有。

## 事实来源

文档里每一条事实都必须能在下面的来源中找到。找不到的不写，不要根据别的 IDE 的习惯去猜。

| 内容 | 来源 |
|---|---|
| 菜单、按钮、设置项、提示文字 | 主仓库 `shared/i18n/locales/zh-CN.json`、`en-US.json` 和 `shared/i18n/features/*.json`。中文页抄 zh-CN，英文页抄 en-US 中同一个键的值。 |
| 设置页在哪个分组 | 主仓库 `.agents/notes/implemented/feature/2026-10-15-macos-settings-hierarchy.md`，以及 `desktop/internal/settingswindow/` |
| 默认快捷键 | Core 仓库 `rust/crates/core-rules/src/keymap/`（`bindings.rs`、`schemes.rs`、`workbench.rs`） |
| 功能做到哪一步、哪个平台支持 | 主仓库 `shared/platform-feature-matrix/features/*.json`。macOS 和 Windows 状态不同时，用 `> [!NOTE]` 说明。 |
| 功能的行为和设计原因 | 主仓库 `docs/releases/v*.md`、`.agents/notes/implemented/**`、`desktop/internal/**` 的代码 |
| 插件名称和功能 | Store 仓库 `lithe-plugin-index.json`，链接写 `/plugins/<插件 id>/` |
| 插件开发 | Core 仓库 `shared/plugins/`。官网只做入门导读，接口细节链接到那里，不复制。 |

## 链接

- 站内链接从站点根开始写，构建时会自动换成正确的相对路径：`/docs/install/`、`/plugins/io.github.lithe-idea.java-support/`、`/releases/`。中英文页都这样写，不加 `/zh/`。
- 站外链接写完整地址。
- 不链接工程看板。

## 截图

使用新版界面的真实截图，按标准 Mac 窗口比例 16:10 截取。图片单独成段，前后各留一个空行。为关键步骤加箭头时，在 `content/screenshots.json` 按文件名登记坐标。规格和标注格式见 `static/screenshots/README.md`。

## 构建时生成的内容

需要随数据变化的内容不要手写，用生成块，单独占一行：

| 生成块 | 内容 |
|---|---|
| `@@LITHE_BLOCK_downloads@@` | 当前稳定版的全部安装包 |
| `@@LITHE_BLOCK_install-commands@@` | 各平台安装命令 |
| `@@LITHE_BLOCK_install-homebrew@@` | Homebrew 安装命令 |
| `@@LITHE_BLOCK_install-linux@@` / `@@LITHE_BLOCK_install-linux-uninstall@@` | Linux 安装与卸载命令 |
| `@@LITHE_BLOCK_benchmarks-startup@@` / `@@LITHE_BLOCK_benchmarks-latency@@` | 性能基准表 |
| `@@LITHE_BLOCK_matrix-summary@@` / `@@LITHE_BLOCK_matrix-statuses@@` / `@@LITHE_BLOCK_matrix@@` | 功能矩阵 |
| `@@LITHE_BLOCK_release-list@@` | 最近的发布说明 |
