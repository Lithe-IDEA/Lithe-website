---
title: Native View 与进程视图
description: 为工具窗口、编辑器和设置选择界面实现，验证加载与授权。
---

同一个插件可以用几种方式绘制界面。例如 [Lithe Agent Manager](/docs/agent-manager/) 自己绘制对话和 AI 管理窗口，在插件设置页则用 Lithe 的控件显示开关。每个工具窗口只能选择一种内容类型。

## 选择界面实现

| 需要的界面 | 清单中的字段 | 谁来绘制 |
|---|---|---|
| 一段固定文本 | `text` | Lithe 直接显示 |
| 表单、按钮、树或表格 | `view` | 后端函数返回控件描述，Lithe 绘制 |
| 插件自带的网页 | `web` | 工具窗口中的 WebView |
| 自定义原生界面，例如 [GitHub](/docs/github/) 和 [Lithe Dependencies](/docs/dependencies/) | `nativeView` | Lithe 加载插件随包提供的动态库 |
| 在自己的后端进程中绘制对话或独立窗口 | `processView` | 插件处理输入并把绘制结果传给 Lithe |

在 **设置 → 插件 → 已安装** 中，按 **UI 类型** 可以看到 **原生 UI**、**独立进程 UI**、**声明式 UI** 和 **WebView**。将原生库的运行方式改成 **独立进程** 后，它仍属于 **原生 UI**。`processView` 的绘制进程由插件后端提供。

## 接入 Native View

从 [原生工具窗口清单示例](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/contract/v1/fixtures/ui/native-panel.plugin.json) 开始。示例里的 ID 和摘要要换成你自己的值。发布社区插件时，按[插件市场的要求](/docs/plugins-publish/)填写发布者和签名策略。

1. 在 `ui.toolWindows` 声明工具窗口的 ID、标题和位置。给 `activationEvents` 添加 `onView:<窗口 ID>`。
2. 在 `requires` 声明 `ui: 0` 和 `nativeUI: 0`，在 `permissions` 申请 `ui.contribute`。界面可以单独工作。要调用自己的后端函数，再声明后端和 `backend.launch`。
3. 实现 `viva_plugin_open` 入口，针对目标平台构建动态库。可以参考 [GitHub 模块的原生面板](https://github.com/1lck/Lithe-IDEA/blob/main/module/github/frontend/panel.zig)怎样通过 `lithe_native_bind_v2` 调用自己的后端。
4. 把包内相对路径写进 `nativeView.library`，把最终库文件的 SHA-256 写进 `nativeView.sha256`。例如 macOS 包可以使用 `lib/panel.dylib`，Linux 和 Windows 分别使用 `.so` 和 `.dll`。
5. 工具窗口或设置区域用到了随包的其他动态库时，在 `nativeView.dependencies` 逐个声明路径和摘要。没有依赖时省略此字段。
6. [从磁盘安装](/docs/plugins-dev/)对应平台的包，审查程序和权限，打开工具窗口并确认原生代码授权。切换主题、改变窗口大小，检查文字和输入是否正常。

要在设置页嵌入原生界面，使用 `settingRegions` 并声明 `settings: 0`，可参考[设置区域示例](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/contract/v1/fixtures/ui/native-settings.plugin.json)。要实现[自己的终端](/docs/terminal/)，使用 `ui.terminalProviders`，这里不接受 `dependencies`。详见[原生库视图](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/contract/v1/README.md#native-library-views)和[终端提供者](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/contract/v1/README.md#native-terminal-providers)。

## 用后端绘制进程视图

1. 打开[进程视图示例](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/contract/v1/fixtures/ui/process-view.plugin.json)，为工具窗口或 `ui.windows` 中的独立窗口声明 `processView`。
2. 让 `function` 指向本插件后端的打开函数，`protocol` 填后端实现的画面协议版本。保留示例中的后端、界面权限和窗口激活事件。
3. 在打开函数里连接这次调用提供的本地端点 `endpoint`。每个打开的视图有自己的连接，主题、尺寸和输入都会随连接传递。
4. 从命令面板打开示例中的独立窗口，再打开工具窗口。关闭其中一个，在另一个窗口输入，确认两个视图的状态互相独立。

工具窗口也可以通过 `editor/openView` 在编辑器标签里打开。进程视图可用不同的 `key` 同时显示多个会话。要接管某类文件的编辑，在 `ui.customEditors` 中声明[自定义编辑器](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/contract/v1/README.md#custom-editors)，安装后从文件标签的 **打开方式** 选择它。

## 排查无法打开的视图

- 安装时拒绝 `nativeUI`，先确认桌面版本支持它。进程视图的画面协议版本不匹配时，窗口会提示需要其他版本的 Lithe。
- 重新构建后加载失败，检查包内的库路径、架构和摘要，重新打包并试装。打开[日志与诊断](/docs/logs/)，按插件 ID 查找 `nativeView/open` 或 `terminalProvider/open`。
- 更改运行方式后，关闭再打开视图。独立进程可以隔离崩溃，原生代码仍拥有 Lithe 的权限。授权期限与撤销步骤见[插件的安全与信任](/docs/plugins-trust/)。

## 相关内容

- [开发插件](/docs/plugins-dev/)
- [声明式插件](/docs/plugins-declarative/)
- [插件 API](/docs/plugin-api/)
- [终端与 Motty](/docs/terminal/)
