---
title: 安装
description: 在 macOS、Windows 和 Linux 上安装 Lithe，以及之后怎么更新和卸载。
---

Lithe 支持 macOS 13 及以上、Windows x64，以及 x64 和 arm64 的 Linux。下面的表格列出当前稳定版的全部安装包，数据在每次构建官网时从 GitHub Release 读取。

@@LITHE_BLOCK_downloads@@

## macOS

推荐用 Homebrew 安装，之后升级也只要一条命令：

@@LITHE_BLOCK_install-homebrew@@

升级：

```sh
brew upgrade --cask lithe
```

也可以从上面的表格手动下载 `.dmg`：Apple Silicon（M 系列芯片）选 `arm64`，Intel 芯片选 `amd64`。打开后把 `Lithe Desktop.app` 拖进“应用程序”。

第一次打开时如果 macOS 提示无法验证开发者，见 [macOS 提示“无法验证开发者”](/docs/macos-gatekeeper/)。

> 以前从 `https://github.com/Lithe-IDEA/Lithe-IDEA.git` 添加过 tap 的话，那个 tap 停在 0.6.1。先换到新地址再升级：
>
> ```sh
> brew tap --custom-remote lithe-idea/lithe https://github.com/1lck/Lithe-IDEA.git
> brew upgrade --cask lithe
> ```
>
> 从 0.6.x 升级时，旧的 `Lithe.app` 会自动换成 `Lithe Desktop.app`。

## Windows

从上面的表格下载 Windows x64 安装程序（`.exe`），双击按提示安装。

Arm 芯片的 Windows 电脑目前没有专用安装包，同样下载 x64 安装程序，由 Windows 自带的转译运行。

## Linux

一条命令为当前用户安装，不需要 `sudo`：

@@LITHE_BLOCK_install-linux@@

这条命令会从更新源下载安装包、校验 SHA-256，把 `lithe` 命令放进 `~/.local/bin`，并把 Lithe 加进应用菜单。卸载：

@@LITHE_BLOCK_install-linux-uninstall@@

其他方式：

- `.deb` 和 `.rpm` 包由系统的包管理器管理，**不会自己更新**，升级时要重新下载安装。
- 想手动安装的话，解压 `.tar.gz`，在解压出的目录里运行 `./install.sh`。

## 更新

除了 `.deb` 和 `.rpm` 包，安装好的 Lithe 都会自己检查更新。能用增量补丁时只下载变化的部分，补丁用不了时自动改为下载完整安装包。

在 **设置 → 更新** 里可以改两项：

- **更新渠道**：“正式版”只收到发布过的稳定版本；“AutoBuild”由 main 上的每次合入自动构建，更新更快但可能不稳定。
- **下载源**：“自动”会同时探测 GitHub 和 CNB 镜像，用更快的那个，失败时换另一个。这个选项也用于插件市场的下载。

每个版本改了什么，见[发布说明](/releases/)。

## 从源码构建

想自己从源码构建，见[主仓库 README](https://github.com/1lck/Lithe-IDEA#develop-lithe) 的“开发 Lithe”一节。
