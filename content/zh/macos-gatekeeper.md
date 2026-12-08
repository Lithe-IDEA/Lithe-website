---
title: macOS 提示“无法验证开发者”
description: 第一次打开手动下载的 Lithe 时被 macOS 拦下来，按这里放行。
---

手动下载的安装包，以及没有经过 Apple 公证的 AutoBuild 构建，第一次打开时可能被 macOS 拦下，提示无法打开或无法验证开发者。用 Homebrew 安装的通常不会遇到。

先确认安装包是从 [GitHub Releases](https://github.com/1lck/Lithe-IDEA/releases) 下载的，然后任选一种方法：

1. 在“应用程序”里按住 Control 点按 `Lithe Desktop.app`，选“打开”，在弹出的确认框里再点一次“打开”。
2. 打开 **系统设置 → 隐私与安全性**，在提示旁边点“仍要打开”，再启动一次 Lithe。
3. 在终端里去掉隔离属性（只对确认可信的下载这样做）：

```sh
xattr -dr com.apple.quarantine "/Applications/Lithe Desktop.app"
```

以前装过旧版的，应用名可能是 `Lithe.app`，把上面的名字换掉即可。
