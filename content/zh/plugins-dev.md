---
title: 开发插件
description: 从示例插件起步，在本地试装和排错，再准备发布。
---

Lithe 的插件是一个目录，里面用 `plugin.json` 声明插件提供的能力，其余文件是语言服务器、脚本、图标等资源。可以先用清单注册语言服务、构建系统、调试适配器或项目模板。需要动态处理请求时，再加入独立运行的插件后端。

## 选择界面和插件间的协作方式

- 只显示文字或常规控件，从[声明式插件](/docs/plugins-declarative/)开始。自定义工具窗口、编辑器标签和独立窗口见 [Native View 与进程视图](/docs/plugins-native-view/)。原生库还需要为每个目标平台构建和验证。
- 在提交区添加操作，用 [`ui.commitActions`](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/contract/v1/README.md#staged-changes-and-commit-actions)。例如 Lithe Agent Manager 读取暂存差异并返回提交信息草稿。
- 只需要查询一次时，用 [`pluginFunctions` 跨插件调用](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/contract/v1/README.md#cross-plugin-calls)。例如依赖浏览器向语言插件请求项目清单。
- 需要声明依赖并持续通信时，先用 [`pluginExtensions`](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/contract/v1/README.md#extension-points) 声明扩展点和依赖，再由后端打开[双向通道](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/contract/v1/README.md#plugin-channels)。Agent 插件通过这种方式接入 Lithe Agent Manager。

## 开始之前

- 插件在自己的仓库里开发。不需要克隆 Lithe 主仓库，也不需要向主仓库提交插件代码。
- 准备一个可以打开的项目，用来验证插件在真实工作区里的行为。
- 先看 [声明式插件](/docs/plugins-declarative/)，确认要做的功能能不能只用声明完成。只用声明的插件不需要后端；需要后端时，再确定用哪种 SDK。

## 从示例插件起步

1. 参照 [LLDB 调试插件](https://github.com/Lithe-IDEA/lithe-plugin-lldb) 起步。它没有后端，只用声明提供了语言、调试适配器、设置、工具定义和缺少命令时的安装方式，是可以照着改的完整插件。
2. 修改 `plugin.json` 里的 ID 和名称，再按你要接入的工具改写其中的声明。ID 使用自己的反向域名，例如 `io.github.<你的用户名>.zig-support`，不要使用 `dev.lithe` 开头的命名空间。
3. 在构建阶段准备插件包。插件要运行的程序可以随包提供，也可以使用用户机器上已有的命令；缺少的命令可以声明安装方式，用户确认后由 Lithe 安装。
4. 用下面的本地试装流程安装插件，确认它能启动并提供功能。
5. 发布前在自己的仓库发一个正式 Release，并在仓库根目录放 `lithe-plugin-index.json`，再按发布页走一遍真实安装。

写 `plugin.json` 时，`schemaVersion` 和 `pluginAPIVersion` 都写 `0`，`requires` 只列实际用到的能力，`version` 由你自己递增。`requires` 漏写或多写都会被拒绝。包内路径只用 `/`，不能包含 `..`、绝对路径或符号链接。

## 在编辑器里校验 plugin.json

把下面的 Schema 关联到插件仓库里的 `plugin.json`，编辑时就能提示字段错误：

```text
https://raw.githubusercontent.com/Lithe-IDEA/Lithe-core-rust/main/shared/plugins/contract/v1/plugin-manifest.schema.json
```

不要在 `plugin.json` 里写 `"$schema"`。Lithe 会拒绝清单中的未知字段，加了以后插件反而装不上。翻译文件和索引文件也有各自的 Schema，完整地址见下方开发文档。

## 选择后端 SDK

需要构建后端、插件函数或独立后端进程时，用官方 SDK。新插件优先选 Rust 或 Go，这两个 SDK 会把后端编译成每个平台各一份的原生可执行文件，用户机器上不需要额外的 Node.js 或 Java 运行时。

| SDK | 运行时 |
| --- | --- |
| [Rust](https://github.com/Lithe-IDEA/Lithe-core-rust/tree/main/shared/plugins/sdk/rust) | Rust 1.87 及以上 |
| [Go](https://github.com/Lithe-IDEA/Lithe-core-rust/tree/main/shared/plugins/sdk/go) | Go 1.27.4 及以上 |
| [Node.js](https://github.com/Lithe-IDEA/Lithe-core-rust/tree/main/shared/plugins/sdk/node) | Node.js 20.3 及以上 |
| [Java](https://github.com/Lithe-IDEA/Lithe-core-rust/tree/main/shared/plugins/sdk/java) | Java 8 及以上 |

各 SDK 的最新版本、安装方式和支持的后端类型见它们各自的 README。

## 在本地试装

1. 打开 **设置 → 插件**。
2. 在插件页打开齿轮菜单，选择 **从磁盘安装插件…**。
3. 选择一个 `.zip` 包，或选择已经解包的插件目录。
4. 在 **审查插件** 中检查 **权限** 和 **程序**，确认后点 **安装**。
5. 看到 **安装完成** 后，打开一个测试项目，确认插件提供的功能出现。

从磁盘安装的是一份快照，不是指向源目录的链接。修改插件文件后，要重新执行上面的步骤，选择同一目录或新的包。

## 走一遍真实安装流程

本地试装通过后，用插件仓库验证用户实际看到的安装路径：

1. 在插件仓库根目录放一个 `lithe-plugin-index.json`，列出插件和每个平台的下载包。
2. 发布一个正式 Release，把各平台的 `.zip` 作为资产上传。
3. 打开 **设置 → 插件**，在齿轮菜单中选择 **管理插件仓库…**，加入你的仓库地址。
4. 回到 **插件市场**，找到插件并安装。必要时先点 **刷新插件仓库**。

这一步会经过索引解析、下载、校验和安装审查，能提前发现 Release 资产命名或索引字段的问题。

## 排错

先从日志确认失败发生在后端启动、原生库加载还是请求处理阶段。

1. 在窗口右上角的齿轮菜单中选择 **日志与诊断…**，也可以按 <kbd>⌘⇧L</kbd>。
2. 按插件或通道筛选，找到插件启动和请求失败的位置。
3. 修改插件后重新从磁盘安装，再重复触发同一个操作。

日志窗口的用法见 [日志与诊断](/docs/logs/)。调试后端时，用日志和重新安装后的行为定位问题。

## 发布之前

- 确认 `plugin.json` 的 ID 不是 `dev.lithe` 命名空间。
- 确认每个平台的包使用相同的 `version`、`pluginAPIVersion` 和 `requires`。
- 确认 Release 资产名以平台结尾，例如 `-darwin-arm64.zip`、`-windows-x64.zip`、`-linux-x64.zip`。
- 确认安装包安装后是只读的，插件没有往包目录写缓存或状态。

完整的契约、指南、参考和 SDK 都在 [插件开发文档](https://github.com/Lithe-IDEA/Lithe-core-rust/tree/main/shared/plugins)。接口细节以那里为准，本页只覆盖入门流程。

## 相关内容

- [声明式插件](/docs/plugins-declarative/)
- [安装和管理插件](/docs/plugins-manage/)
- [发布到插件市场](/docs/plugins-publish/)
- [日志与诊断](/docs/logs/)
- [插件的安全与信任](/docs/plugins-trust/)
