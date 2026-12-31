---
title: 常见问题
description: 收费、平台支持、更新、数据位置和卸载等常见问题。
---

## Lithe 收费吗？

Lithe 使用 Apache License 2.0，可以免费使用和修改。Lithe 本身免费；AI 功能的登录和用量由你使用的 CLI 或模型服务管理。

## 支持哪些系统？

Lithe 支持 macOS 13 及以上、Windows x64，以及 x64 和 arm64 的 Linux。安装包和安装步骤见 [安装](/docs/install/)。

## 为什么 Lithe 比较轻？

工作台和编辑器是原生的，语言服务、构建和调试由插件按需启动，不依赖 Electron 或 WebView 常驻。没用到的工具不会一直占内存。

## 能代替 IntelliJ IDEA 吗？

Lithe 覆盖常用编辑、运行、调试和 Git 工作流，但不承诺与 IntelliJ IDEA 的每个功能一一对应。迁移前先查 [功能矩阵](/docs/matrix/)，确认你要用的能力在目标平台上可用。

## Java 在哪换 JDK，在哪配 Maven？

- [切换项目 JDK](/docs/java-jdk/) 可以从右上角齿轮进入 **项目结构 → 项目 → 项目 SDK**。菜单中没有这个入口时，打开[设置里的工具链](/docs/java-jdk/#从工具链切换)。
- 指定 Maven 程序，打开 **设置 → 构建、执行、部署 → 构建工具 → Maven**。要换 `settings.xml` 或本地仓库，打开右侧的 **Maven 工作区选项**。见[配置 Maven 和本地仓库](/docs/java-maven/)。
- 只给一个程序换 JRE、传参数，见[选择主类和设置运行参数](/docs/java-run/)。更多问题见 [Java 操作索引](/docs/java/)。

## macOS 提示无法验证开发者怎么办？

手动下载的安装包，以及没有经过 Apple 公证的 AutoBuild 构建，第一次打开时可能被 macOS 拦下。按 [macOS 提示“无法验证开发者”](/docs/macos-gatekeeper/) 里的步骤处理。

## AI 会经过 Lithe 的服务器吗？

不会。对话由你安装的 Agent CLI 处理登录和网络请求。[Lithe Agent Manager](/docs/agent-manager/) 可以直接请求你配置的模型供应商来生成行内修改和提交信息。费用按服务商的规定结算。

## 怎么更新？

在 **设置 → 关于** 的 **更新** 卡片里检查。**正式版** 只收到发布过的稳定版本；**AutoBuild** 更新更快，但可能不稳定。

通过 `.deb` 或 `.rpm` 安装的版本归系统的包管理器管理，Lithe 不会替换它：用包管理器更新，或从下载页面安装新版本。

## 设置、插件和日志存在哪里？

| 内容 | macOS | Windows | Linux |
| --- | --- | --- | --- |
| 偏好 | `~/Library/Application Support/Lithe Desktop/` | `%APPDATA%\Lithe Desktop\` | `~/.config/Lithe Desktop/` |
| 已安装插件 | `~/Library/Application Support/Lithe Desktop/plugins/` | `%LOCALAPPDATA%\Lithe Desktop\plugins\` | `~/.config/lithe-desktop/plugins/` |
| 日志 | `~/Library/Logs/Lithe Desktop/` | `%LOCALAPPDATA%\Lithe Desktop\Logs\` | `$XDG_STATE_HOME/lithe-desktop/logs/`，未设置时为 `~/.local/state/lithe-desktop/logs/` |

Linux 的偏好目录和插件目录按 `$XDG_CONFIG_HOME` 解析，表中是未设置该变量时的默认位置。

## 怎么彻底卸载？

1. 退出 Lithe。
2. 按系统的常规方式删除或卸载应用。Linux 可以使用 [安装](/docs/install/) 页里的卸载命令；它只移除程序、菜单项和图标，设置会保留。
3. 要同时删除设置和插件，再删除上表中的偏好目录和插件目录。
4. 不再需要历史日志时，删除上表中的日志目录。

只重装而不清理数据目录时，原有设置和插件会保留。

## 相关内容

- [安装](/docs/install/)
- [日志与诊断](/docs/logs/)
- [反馈问题](/docs/report/)
- [功能矩阵](/docs/matrix/)
