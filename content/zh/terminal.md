---
title: 终端与 Motty
description: 使用预装的 Motty、切换到 Ghostty，或接入自己的终端插件。
---

使用集成终端需要至少启用一个兼容的终端插件。桌面版预装了 Motty（`terminal-motty`）。你可以换用社区插件，也可以自己维护一套实现。

使用 Motty 或 Ghostty 时，Lithe 负责启动 Shell 和管理本地或远程连接，插件负责解释输出、绘制画面和接收输入。

## 打开终端

点击窗口底部活动栏中的 **终端**。

## 换用 Ghostty 终端

[Ghostty 终端](/plugins/io.github.xiaoyumuxi.terminal-ghostty/) 是基于 `libghostty-vt` 的社区插件，支持 Kitty 图片和键盘协议。可用于 macOS 13 及以上版本（Apple 芯片和 Intel）、Linux x64 和 Windows x64。

1. 在 **设置 → 插件 → 插件市场** 搜索 `Ghostty`，安装并启用插件。可以同时启用 Motty 和 Ghostty。
2. 打开 **终端**，点标签栏 `+` 旁的下拉箭头。
3. 在 **使用终端插件新建** 下选择 **Ghostty**。
4. 如果出现 **允许运行原生代码？**，核对插件来源，选择[授权范围](/docs/plugins-trust/)。

新标签启动成功后，Ghostty 成为之后新建终端的默认插件。再次展开菜单，默认插件旁有勾。已打开的标签继续使用原来的插件。要切回 Motty，在同一菜单选择 **terminal-motty**。

只有启用了多个终端插件时，菜单才会列出插件。看到“没有可用的终端提供者”时，在 **已安装** 中启用一个兼容插件，或[恢复随包的 Motty](/docs/plugins-manage/)。

## 新建终端

1. 在终端工具窗口点击 **新建终端**，或点击标签栏中的 `+`。
2. 要换一个 Shell，点 `+` 旁的下拉箭头，选择已安装的 Shell，例如 zsh 或 PowerShell。

新终端会在当前项目目录中启动。macOS/Linux 会列出 `/etc/shells`、常用路径和 `PATH` 中找到的不同 Shell；Windows 每个 Shell 家族只列一项。

![底部的终端工具窗口，运行 git log --oneline --graph](/static/screenshots/docs-terminal-zh.webp)

## 选择默认 Shell

1. 打开 **设置 → 工具 → 终端**。
2. 在 **默认 Shell** 中选择终端默认运行的 Shell。

这个设置也会影响终端工具窗口自动打开的新终端。标签栏 `+` 旁的 `⌄` 菜单可以临时使用其他已安装的 Shell。

## 设置回滚行数

1. 打开 **设置 → 工具 → 终端**。
2. 在 **回滚行数** 中设置保留的历史行数，范围是 100 到 50000。

默认保留 2000 行。修改只影响之后新建的终端；已打开的终端保持原来的上限。

## 使用 Shell 集成

Shell 集成让 Shell 把提示符、命令和当前文件夹报告给 Lithe。依赖它的功能包括在调整终端大小时保持提示符完整，以及 **单击移动光标**。

1. 打开 **设置 → 工具 → 终端**。
2. 在 **行为** 中确认 **Shell 集成** 已开启。
3. 使用 Motty 时，打开 **单击移动光标**，就能在命令行中点击定位。Ghostty 的设置页没有这个选项。

关闭 Shell 集成后，Shell 按原样启动，上述功能停止工作；新开或重新启动的终端才会应用修改。macOS 上还可以打开 **Option 键当作 Meta 键**，让 <kbd>Option</kbd> 加字母发送 Escape 加字母，便于按词移动。

> [!NOTE]
> Windows 的 Shell 集成只实现了部分功能：`cmd` 不上报命令开始，因此在 `cmd` 中单击移动光标不生效。PowerShell 通过 PSReadLine 上报命令开始。

## 复制和粘贴

在终端里右键，使用 **复制**、**粘贴** 或 **全选**。选中文本后也可以用平台的终端快捷键：

- macOS：<kbd>⌘</kbd>+<kbd>C</kbd> 和 <kbd>⌘</kbd>+<kbd>V</kbd>。
- Windows/Linux：<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd> 和 <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd>；<kbd>Ctrl</kbd>+<kbd>Insert</kbd> 和 <kbd>Shift</kbd>+<kbd>Insert</kbd> 也可用。

> [!NOTE]
> Windows 终端有选中内容时，<kbd>Ctrl</kbd>+<kbd>C</kbd> 会复制；没有选中内容时仍然把中断信号交给正在运行的程序。

## 查找和清空终端内容

在终端里右键，选择 **查找**。使用 Motty 或 Ghostty 时，Lithe 搜索的是打开查找栏那一刻保留的文本。要包含后续输出，关闭查找栏再打开。

选择 **清空** 清除当前屏幕和回滚内容。会话结束后，选择 **重新启动** 在同一标签里重新启动 Shell，或选择 **关闭终端** 关闭当前标签。

## 打开终端链接

按住 <kbd>⌘</kbd>（Windows/Linux：<kbd>Ctrl</kbd>）点击终端中的链接。只有 `http` 和 `https` 链接会用系统默认浏览器打开；其他协议不会打开，避免把本地路径或自定义协议交给外部程序。

## 运行编辑器选区

1. 在编辑器中选中要执行的文本。
2. 打开 **终端** 菜单，选择 **在终端运行选中内容**。
3. Lithe 会新建一个终端，并把选中文本作为一条命令发送进去。

Windows 的 `cmd` 和 PowerShell 对单条命令有长度限制。超过 8000 个字符时，Lithe 会把命令写入临时脚本再执行，并在关闭终端时清理脚本。

## 调整终端外观

要快速调整字号，在终端里右键，选择 **放大终端字体**、**缩小终端字体** 或 **重置终端字体大小**。

打开 **设置 → 工具 → 终端**。启用了多个插件时，先在页面顶部选择要配置的插件。Motty 可以调整字体、字号、字重、行距、连字和光标。各插件提供的选项可能不同，Ghostty 使用这里的设置。

> [!NOTE]
> macOS 会读取 Terminal.app 默认描述文件的 16 色 ANSI 配色，并逐项检查与编辑器背景的对比度；对比度低于 4.5 的颜色会回退到 Lithe 自带的 ANSI 配色。Windows 使用随客户端携带的 ConPTY。

## 维护自己的终端插件

可以在自己的仓库独立开发和发布终端插件。以 [Ghostty 插件源码](https://github.com/xiaoyumuxi/lithe-terminal-ghostty) 为例，它和 Motty 都接收 Lithe 提供的会话数据流，各自实现终端解析和绘制。

1. 对照[原生终端清单示例](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/contract/v1/fixtures/ui/native-terminal.plugin.json)填写 `ui.terminalProviders`。用 `nativeView` 指向动态库，在 `variants` 里声明支持的会话、画面和连接类型。
2. 声明 `ui` 和 `nativeUI` 能力，申请 `ui.contribute` 和 `terminal.provide` 权限，并为每个提供者添加 `onTerminalProvider:<提供者 ID>`。具体要求见[原生终端契约](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/contract/v1/README.md#native-terminal-providers)。
3. [从磁盘试装](/docs/plugins-dev/)，用 `+` 旁的菜单新建终端。输入一条命令，检查输出、复制和调整窗口大小时的表现。

如果只想在已有终端里运行交互命令，可以用 `terminal.create`。各语言示例见[从插件打开终端](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/guides/native-terminals.md#中文)。

## 相关内容

- [Ghostty 终端](/plugins/io.github.xiaoyumuxi.terminal-ghostty/)
- [Native View 与进程视图](/docs/plugins-native-view/)
- [编辑器](/docs/editor/)
- [构建与测试](/docs/build-test/)
