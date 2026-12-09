---
title: 从 VS Code 迁移
description: 导入 VS Code 快捷键，找到命令、插件和设置的对应位置。
---

Lithe 也使用命令面板、插件、终端和源代码管理这些概念，但实现和扩展方式与 VS Code 不同。这页帮你导入 VS Code 或 Cursor 的快捷键，并找到常用功能的对应位置。

## 导入 VS Code 快捷键

1. 打开 **设置 → 快捷键**。
2. 在 **快捷键方案** 卡片中点击 **从其他 IDE 导入…**。
3. 在 **来源格式** 中选择 **VS Code / Cursor（JSON）**。
4. 点击 **选择快捷键文件…**，选择 `keybindings.json`。
5. 在 **新方案名称** 中填写方案名称。
6. 检查 **快捷键导入预览**：上方会显示 **可导入 _N_ 项操作 · 跳过 _N_ 条规则 · _N_ 处冲突**。
7. 点击 **创建并使用方案**。

导入会创建一个独立方案并立即启用，来源文件不会被修改。

Lithe 只导入自己支持的显式绑定。VS Code 的默认键、继承来的方案、带 `when` 条件的规则和连续按键都会被跳过，预览会逐条说明原因。

存在冲突时不能导入。按提示修改来源文件或当前方案后，重新选择文件刷新预览。

## 对照常用概念

| VS Code | Lithe | 说明 |
|---|---|---|
| Command Palette | **查找操作** | <kbd>⌘⇧A</kbd>（Windows/Linux：<kbd>Ctrl+Shift+A</kbd>） |
| Quick Open | **随处搜索** | 连按两次 <kbd>Shift</kbd>，在 **文件** 页签打开文件 |
| Extensions | **插件** | 在 **设置 → 插件** 中搜索和安装 |
| Settings | **设置** | <kbd>⌘,</kbd>（Windows/Linux：<kbd>Ctrl+,</kbd>） |
| Integrated Terminal | **终端** | 在项目目录中打开终端 |
| Source Control | **提交**、**Git** | **提交** 管理改动，**Git** 查看分支和历史 |
| Problems | **问题** | 编译器和语言服务报告的问题 |
| Run and Debug | **运行**、**调试** | 运行配置和调试会话 |
| Timeline / Local History | **本地历史** | 不依赖 Git 的文件快照 |

**查找操作** 和 **随处搜索** 的 **操作** 页签列出的是 Lithe 已经实现的命令，不会出现 VS Code 特有的命令。

## 安装对应的 Lithe 插件

VS Code 扩展不能在 Lithe 里直接安装，Lithe 也不承诺兼容 VSIX 格式或完整的 VS Code 扩展 API。

1. 打开 **设置 → 插件**。
2. 在 **插件市场** 中按语言或工具名称搜索。
3. 打开插件详情，确认它提供你需要的功能后安装。

如果找不到对应插件，先查[功能矩阵](/docs/matrix/)。VS Code 里由扩展提供的功能，在 Lithe 里可能由另一类插件提供，也可能还没有对应实现。

## 和 VS Code 不同的地方

- **查找操作** 只列出已经实现的命令，不包含任意扩展注册的命令。
- 快捷键导入只处理显式配置的受支持操作，条件和连续按键规则不会迁移。
- 设置页读取工具自己的配置来源，修改后要明确保存或应用，见[设置](/docs/settings/)。

## 相关内容

- [快捷键](/docs/keymap/)
- [打开第一个项目](/docs/first-project/)
- [安装和管理插件](/docs/plugins-manage/)
- [设置](/docs/settings/)
