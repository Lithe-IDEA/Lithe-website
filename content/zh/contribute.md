---
title: 参与贡献
description: 了解仓库结构，从源码构建 Lithe，并按 Draft PR 流程提交改动。
---

Lithe 由多个仓库组成，桌面客户端、共享规则、插件、市场索引和官网分开维护。先确定改动属于哪个仓库，再按那里的构建和检查流程提交。

## 仓库结构

| 仓库 | 内容 |
| --- | --- |
| [1lck/Lithe-IDEA](https://github.com/1lck/Lithe-IDEA) | 桌面客户端、安装脚本和发布流程 |
| [Lithe-IDEA/Lithe-core-rust](https://github.com/Lithe-IDEA/Lithe-core-rust) | 共享规则、插件契约和 SDK |
| [Lithe-IDEA/lithe-plugin-*](https://github.com/Lithe-IDEA) | 各语言和工具的插件，在各自仓库维护 |
| [Lithe-IDEA/Lithe-store](https://github.com/Lithe-IDEA/Lithe-store) | 插件市场索引 |
| [Lithe-IDEA/Lithe-website](https://github.com/Lithe-IDEA/Lithe-website) | 官网和帮助文档 |

## 开始之前

从源码构建桌面客户端需要：

- Go 1.27.4。
- Rust 1.100.0，用 rustup 安装，仓库里的工具链文件会固定版本。
- Node.js 20.11 或更新版本，用于词条和脚本检查。
- GNU make 和 Bash。
- 平台 C 工具链。macOS 用 Xcode 命令行工具，Windows 用 MinGW-w64，Linux 用发行版提供的编译器。

首次构建需要访问 GitHub、Go 模块代理和 crates.io。只能在目标系统上构建该系统的程序，不支持跨系统构建。

Windows 还要用 rustup 添加 `x86_64-pc-windows-gnu` 编译目标；Linux 还要安装 XCB、Vulkan、Cairo、Pango 等系统库。各平台的完整安装命令见 [桌面端开发启动指南](https://github.com/1lck/Lithe-IDEA/blob/main/docs/development/desktop-getting-started.md)。

## 从源码构建

macOS 和 Linux：

```bash
git clone https://github.com/1lck/Lithe-IDEA.git
cd Lithe-IDEA
make -C desktop run
```

Windows 在 Git Bash 中执行。克隆时关闭换行转换，再用 MinGW 的 make：

```bash
git clone -c core.autocrlf=false https://github.com/1lck/Lithe-IDEA.git
cd Lithe-IDEA
mingw32-make -C desktop run
```

构建成功后，开发版从 `.artifacts/desktop/bin/lithe` 启动，Windows 上是 `lithe.exe`。

## 提交前检查

在仓库根目录运行与 CI 相同的检查：

```bash
make -C desktop check
node scripts/i18n/verify-app-language-localization.mjs
node scripts/i18n/generate-i18n.mjs --check
./scripts/desktop/verify/verify-runtime-bundle-immutability.sh
```

`make -C desktop check` 包含格式、静态检查和测试。界面文案检查失败时，先补词条或改用统一的文案接口，不要放宽检查。

## 提交 PR

1. 在分支上完成改动，并在 PR 最前面写关联的 Issue。
2. 从 feat、fix、docs、release 中选一种类型。
3. 按 PR 模板只保留所选类型的专属小节，保留“范围检查”和“验证”。
4. 标题写成 `类型(范围): 摘要`，例如 `fix(macos): …`。
5. 默认以 Draft 提交：

   ```bash
   gh pr create --draft --body-file <文件>
   ```

6. Draft 只运行 Linux 检查；本地验证通过后执行 `gh pr ready`，触发完整 CI。
7. 标记 ready 后把修改攒在一起再 push，每次 push 都会重新运行完整 CI。

检查项要如实填写。做了就勾选；不适用时按模板要求写 N/A 和原因，不要为了好看提前全部打勾。

## 修改界面文字和文档

界面文字统一放在 `shared/i18n/` 的中英词条里。先同时补齐两种语言，再运行：

```bash
node scripts/i18n/generate-i18n.mjs
```

不要在 Go 代码里硬编码要显示给用户的文字。

官网帮助文档在 `content/zh/` 和 `content/en/`，每个页面中英文各一份。改文档时保持界面文字与软件一致，站内链接从站点根开始写。

## 相关内容

- [反馈问题](/docs/report/)
- [开发插件](/docs/plugins-dev/)
- [发布到插件市场](/docs/plugins-publish/)
