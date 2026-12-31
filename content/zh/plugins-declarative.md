---
title: 声明式插件
description: 用 plugin.json 声明插件功能，判断何时需要后端。
---

Lithe 插件的大部分能力都是声明式的：插件在 `plugin.json` 里用数据说明“是什么、去哪里找、怎么运行”，Lithe 负责检查声明、查找程序、启动进程、显示界面和收尾清理。插件不写 Lithe 的代码，也没有 `activate()`、`deactivate()` 这类回调。Lithe 不按插件或工具的名字做特殊处理，官方的 Java、Go 插件和你写的插件走的是同一套规则。

这样做有几个直接的好处：

- 不用维护后端进程。一个插件包可以只有 `plugin.json` 和几个资源文件。
- 安装前，用户可以在 **审查插件** 中查看清单声明的程序和权限。
- 清单在安装时就按同一套规则检查。字段写错，插件直接装不上，而不是用到一半才出错。

## 能声明哪些功能

| 功能 | 清单字段 | 你写什么 | Lithe 做什么 |
| --- | --- | --- | --- |
| 语言与语法高亮 | `languages` | 扩展名、文件名、TextMate 语法、注释符号和括号 | 检查语法后注册到编辑器；语法有错时，这种文件按纯文本打开 |
| 语言服务器 | `languageServers` | 启动哪个程序、参数、初始化选项、工作区配置 | 查找程序、启动、维持 LSP 会话，插件停用时停止进程 |
| 控制台里的链接 | `outputLinkMatchers` | 一条正则，捕获 `path`，可选 `line`、`column` | 把构建、运行和测试控制台里匹配的文字变成可点击的链接 |
| 构建系统 | `buildSystems` | 用来识别项目的文件、可执行文件、构建选项、项目模型从哪里来、任务、运行入口、测试、诊断、依赖 | 检测项目、拼出每条命令、解析输出，并为它打开一个构建工具窗口 |
| 运行配置类型 | `runConfigurationTypes` | 配置编辑器里的字段，以及这些字段拼成的命令行 | 在 **运行/调试配置** 里画出编辑器，检查并保存填写的值 |
| 工具与工具链 | `toolDefinitions` | 可执行文件名、安装目录的形状、环境变量、读取版本的参数和正则 | 扫描本机的安装、判断版本，让用户在设置里选择 |
| 安装缺少的命令 | `commandInstallers` | 用哪个工具、带什么参数安装缺少的命令 | 提示缺少的命令，用户确认命令行、网络访问和安装位置后再安装 |
| 调试适配器 | `debugAdapters` | 怎样启动和连接适配器、默认参数、调试目标的路径和工作目录填进哪些参数 | 启动适配器，提供断点、变量、调试控制台等全部调试界面 |
| 新建项目 | `projectGenerators` | 表单字段、包里的模板文件、要运行的命令或要下载的压缩包 | 显示表单，在临时目录里生成项目；失败或取消时整个删掉 |
| 设置 | `settings` | 类型、默认值、全局还是按项目、什么时候生效、放在哪个设置页 | 画控件，保存全局和项目两层的值，合并后填进启动参数或配置 |

一个插件可以同时声明其中几项。`requires` 要恰好列出用到的能力和版本，多写或漏写，清单都会被拒绝。

## 一个只有声明的插件

[LLDB 调试插件](https://github.com/Lithe-IDEA/lithe-plugin-lldb) 让 C、C++、Rust 和 Swift 程序可以用 LLDB 调试，整个插件没有后端代码。下面是它的 `plugin.json` 的节选，省略了语言列表、调试控制台的命令提示和工具定义：

```json
{
  "requires": {
    "commandInstallers": 0,
    "debugAdapters": 0,
    "languages": 0,
    "settings": 0,
    "toolDefinitions": 0
  },
  "permissions": ["commands.install", "debug.launch"],
  "activationEvents": ["onDebug:lldb"],
  "debugAdapters": [
    {
      "id": "lldb",
      "displayName": "LLDB",
      "requests": ["launch"],
      "selectors": [
        { "targetKinds": ["file"], "languageIDs": ["clangd", "rust", "swift"] }
      ],
      "launch": {
        "process": {
          "launch": { "kind": "systemCommand", "commands": ["lldb-dap"] }
        },
        "transport": "stdio"
      },
      "configurations": {
        "launch": {
          "targetBindings": {
            "program": "target.executable",
            "cwd": "target.workingDirectory"
          },
          "executable": {
            "setting": "program",
            "candidates": [
              "${fileDirectory}/${fileBasenameNoExtension}",
              "${workspaceFolder}/${fileBasenameNoExtension}",
              "${workspaceFolder}/build/${fileBasenameNoExtension}"
            ]
          }
        }
      }
    }
  ],
  "settings": [
    {
      "id": "program",
      "type": "file",
      "title": "Program",
      "default": "",
      "scope": "project",
      "effect": "nextRun"
    }
  ],
  "commandInstallers": [
    {
      "id": "lldb-dap",
      "commands": ["lldb-dap"],
      "tool": "io.github.lithe-idea.lldb-debug:homebrew",
      "arguments": ["install", "lldb"],
      "mayUseNetwork": true
    }
  ]
}
```

这几段分别做了这些事：

- `debugAdapters` 说明用系统里的 `lldb-dap` 作为调试适配器，通过标准输入输出通信。`selectors` 说明它负责这几种语言的文件。
- 调试目标是源文件时，Lithe 先用设置 `program` 里用户选的程序；用户没选，就按 `candidates` 的顺序找和源文件同名的可执行文件。用户选的文件不能运行时直接报错，不会改用候选路径。找到的路径会显示在这个设置里。
- `settings` 声明了 `program` 这个文件设置。它可以按项目设置，下一次调试时生效。它没有写放在哪个页面，所以出现在这个插件自己的设置页里。
- 机器上找不到 `lldb-dap` 时，`commandInstallers` 告诉 Lithe 可以用 Homebrew 安装，用户确认后才执行。去哪里找 Homebrew，由同一个插件的 `toolDefinitions` 描述：PATH 里的 `brew`，以及 `/opt/homebrew`、`/usr/local` 下的 `bin/brew`。

## 一项功能只有一种实现

有些功能既可以写成声明，也可以交给插件自己的进程回答。以构建系统的项目模型为例，`model` 的 `source` 有三种取值：

| `source` | 项目模型从哪里来 |
| --- | --- |
| `static` | 检测项目时读取项目里的一个 TOML 文件，例如 `Cargo.toml`，不启动任何进程 |
| `command` | 运行一条命令，由 Lithe 解析它的输出 |
| `provider` | 由插件自己的构建提供者进程回答 |

每项功能只选一种，Lithe 也只按选中的那一种执行。声明的方式失败了，Lithe 不会自动改用插件进程，反过来也一样：两种实现的结果不一定相同，悄悄回退只会把真正的错误藏起来。

同一个插件可以给不同的功能选不同的方式。[Gradle 插件](https://github.com/Lithe-IDEA/lithe-plugin-gradle) 用命令读取项目模型和依赖，用模板拼出任务和测试命令；只有运行 Java 入口这一项，交给它自己的提供者进程。

## 声明里的命令怎样执行

- 参数写成一个个独立的命令行参数，不经过 shell，所以不用处理引号和转义，也不会被拼接成意料之外的命令。
- 用变量写路径，不写本机路径。`${pluginDir}` 是插件的安装目录，安装后只读；要写缓存、索引或状态，用 Lithe 分配的 `${stateDir}`、`${workspaceStateDir}`。
- 设置用 `${setting:<id>}` 填进参数或配置。设置的值只能是数字、布尔值、声明过的选项，或不以 `-` 开头的文本和路径，所以用户填的值不会变成额外的命令行选项。
- 会运行项目代码的命令，要用 `executesProjectCode` 说明。在没有信任的项目里，Lithe 不运行任务、测试和运行配置，也不运行声明会执行项目代码的模型命令和语言服务器。只有确实不运行项目里任何代码的命令，才写 `executesProjectCode: false`。项目信任见 [插件的安全与信任](/docs/plugins-trust/)。

## 界面也是一份描述

使用声明式界面时，插件把绘制交给 Lithe。最简单的工具窗口只显示一段纯文本，只写声明就够了。需要按钮、表格这类交互时，由后端函数返回一份界面描述：行、分组、输入框、按钮、表格、树等控件，以及画布里的矢量图形。Lithe 用自己的原生控件和当前主题把它画出来。

同一种描述可以放进工具窗口，也可以放进设置页的设置区域，但设置区域里不能放树。设置窗口不嵌网页；插件自带的网页只能放在工具窗口里。只写搜索关键词的设置区域不需要后端，它让设置搜索也能找到插件的设置。

需要直接绘制自定义控件时，工具窗口还可以使用 `nativeView` 或 `processView`。选择方式和示例见 [Native View 与进程视图](/docs/plugins-native-view/)。

## 什么时候需要写后端

声明式写法覆盖的是常见、形状固定的情况。遇到下面这些情况，再加上插件进程：

| 遇到的情况 | 改用 |
| --- | --- |
| 语言服务器的命令行要到启动时才能确定 | 由后端决定启动方式：`launch.kind` 写 `backend` |
| 工具装在注册表、版本管理器的数据库等不是固定目录形状的地方 | 工具链提供者 `toolchainProviders` |
| 没有命令能直接打印构建模型 | 构建提供者，`model` 的 `source` 写 `provider` |
| 控制台里的文字要经过换算才能定位到文件 | 链接匹配器的 `resolve` 函数 |
| 由后端动态描述的设置区域或交互式工具窗口 | 插件函数 |
| 接入一种版本控制系统 | 版本控制提供者 `vcsProviders` |

描述安装目录的写法已经固定：起点只有用户主目录、环境变量和绝对路径三种，通配只能是一段目录名里的 `*`。其他形状的安装交给工具链提供者回答。

后端用哪种 SDK、怎样试装，见 [开发插件](/docs/plugins-dev/)。

## 新字段和旧版本

- 当前版本的 Lithe 不支持的能力，插件市场不会提供安装。桌面版支持用 `executionProviders` 声明运行和测试，用 `keymapImportProviders` 提供快捷键导入。
- 有些字段是在已有能力版本里追加的，旧版 Lithe 会拒绝用到它们的清单。发布前，在当前正式版的 Lithe 上从磁盘试装一次。

## 详细参考

每个字段的完整规则、上限和错误码见插件开发参考：

- [语言、语言服务器与控制台链接](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/reference/domains/languages.md)
- [构建系统](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/reference/domains/build-systems.md)
- [工具链](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/reference/domains/toolchains.md)
- [调试适配器](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/reference/domains/debug-adapters.md)
- [项目生成器](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/reference/domains/project-generators.md)
- [插件设置](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/reference/domains/settings.md)
- [界面](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/reference/domains/ui.md)

## 相关内容

- [开发插件](/docs/plugins-dev/)
- [插件 API](/docs/plugin-api/)
- [插件的安全与信任](/docs/plugins-trust/)
