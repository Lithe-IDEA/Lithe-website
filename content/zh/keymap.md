---
title: 快捷键
description: 查看默认快捷键，修改绑定，管理方案并导入其他 IDE 的键位。
---

快捷键页列出 Lithe 中所有可以绑定按键的操作。默认绑定沿用 IntelliJ IDEA 的习惯；你可以只改几个键，也可以保存多套独立的快捷键方案并在它们之间切换。

## 查看和修改快捷键

1. 打开 **设置 → 快捷键**。
2. 在 **搜索操作** 中输入操作名称或按键。输入框为空时会显示 **按名称或按键筛选**。
3. 在操作行末尾点击 **+**（**添加快捷键**）。
4. 按下新的组合键。也可以按住修饰键再按鼠标中键或侧键。
5. 修改立即生效，不需要关闭设置窗口。

![设置 → 快捷键：搜索“查找”后列出 查找操作、在文件中查找…、查找 和 查找用法，每行末尾是 添加快捷键](/static/screenshots/docs-keymap-search-zh.webp)

按 <kbd>Esc</kbd> 取消录制。字母或符号必须配合 Command、Control 或 Option，避免普通输入触发操作；鼠标中键和侧键必须配合 Command、Control、Option 或 Shift。

要移除一个绑定，点击快捷键旁的 **×**（**移除快捷键**）。要恢复单个操作的默认键，点击 **恢复默认**；要清空当前方案的全部自定义绑定，点击 **全部恢复默认**。

## 默认快捷键

下表列出默认方案中的常用绑定。macOS 和 Windows/Linux 的键位不同的，分两列写出。

### 搜索与导航

| 操作 | macOS | Windows/Linux |
|---|---|---|
| **随处搜索** | <kbd>⇧</kbd><kbd>⇧</kbd>，或 <kbd>⌘⇧O</kbd> | <kbd>Shift</kbd> <kbd>Shift</kbd>，或 <kbd>Ctrl+Shift+O</kbd> |
| **查找操作** | <kbd>⌘⇧A</kbd> | <kbd>Ctrl+Shift+A</kbd> |
| **在文件中查找…** | <kbd>⌘⇧F</kbd> | <kbd>Ctrl+Shift+F</kbd> |
| **最近文件** | <kbd>⌘E</kbd> | <kbd>Ctrl+E</kbd> |
| **最近编辑** | <kbd>⌘⇧E</kbd> | <kbd>Ctrl+Shift+E</kbd> |
| **跳转到行** | <kbd>⌘L</kbd> | <kbd>Ctrl+G</kbd> |
| **后退** | <kbd>⌃⌥←</kbd> | <kbd>Ctrl+Alt+←</kbd> |
| **前进** | <kbd>⌃⌥→</kbd> | <kbd>Ctrl+Alt+→</kbd> |
| **跳到声明或用法** | <kbd>⌘B</kbd> 或 <kbd>F12</kbd> | <kbd>Ctrl+B</kbd> 或 <kbd>F12</kbd> |
| **跳转到实现** | <kbd>⌥⌘B</kbd> | <kbd>Ctrl+Alt+B</kbd> |
| **跳转到父声明** | <kbd>⌘U</kbd> | <kbd>Ctrl+U</kbd> |
| **查找用法** | <kbd>Shift+F12</kbd> | <kbd>Shift+F12</kbd> |

### 编辑

| 操作 | macOS | Windows/Linux |
|---|---|---|
| **查找** | <kbd>⌘F</kbd> | <kbd>Ctrl+F</kbd> |
| **替换** | <kbd>⌘R</kbd> | <kbd>Ctrl+R</kbd> |
| **另存为…** | <kbd>⌘⇧S</kbd> | <kbd>Ctrl+Shift+S</kbd> |
| **重命名符号** | <kbd>F2</kbd> 或 <kbd>Shift+F6</kbd> | <kbd>F2</kbd> 或 <kbd>Shift+F6</kbd> |
| **快速文档** | <kbd>F1</kbd> | <kbd>F1</kbd> |
| **折叠** | <kbd>⌘-</kbd> | <kbd>Ctrl+-</kbd> |
| **展开** | <kbd>⌘=</kbd> | <kbd>Ctrl+=</kbd> |
| **全部折叠** | <kbd>⌘⇧-</kbd> | <kbd>Ctrl+Shift+-</kbd> |
| **全部展开** | <kbd>⌘⇧=</kbd> | <kbd>Ctrl+Shift+=</kbd> |
| **添加下一处匹配** | <kbd>⌃G</kbd> | <kbd>Alt+J</kbd> |
| **取消上一处匹配** | <kbd>⌃⇧G</kbd> | <kbd>Alt+Shift+J</kbd> |
| **选择所有匹配** | <kbd>⌃⌘G</kbd> | <kbd>Ctrl+Alt+Shift+J</kbd> |

### 运行与调试

| 操作 | macOS | Windows/Linux |
|---|---|---|
| **单步跳过** | <kbd>F8</kbd> | <kbd>F8</kbd> |
| **单步进入** | <kbd>F7</kbd> | <kbd>F7</kbd> |
| **单步跳出** | <kbd>Shift+F8</kbd> | <kbd>Shift+F8</kbd> |
| **继续** | <kbd>⌥⌘R</kbd> | <kbd>F9</kbd> |
| **停止调试** | <kbd>⌘F2</kbd> | <kbd>Ctrl+F2</kbd> |

**运行**、**调试**、**切换行断点**、**暂停** 和 **提交…** 默认没有快捷键。需要的话，在快捷键页给它们添加绑定。

### 版本控制

| 操作 | macOS | Windows/Linux |
|---|---|---|
| **推送** | <kbd>⌘⇧K</kbd> | <kbd>Ctrl+Shift+K</kbd> |
| **更新当前分支** | <kbd>⌘T</kbd> | <kbd>Ctrl+T</kbd> |

### 窗口

| 操作 | macOS | Windows/Linux |
|---|---|---|
| **设置…** | <kbd>⌘,</kbd> | <kbd>Ctrl+,</kbd> |
| **切换全屏** | <kbd>⌃⌘F</kbd> | <kbd>F11</kbd> |
| **关闭标签页** | <kbd>⌘W</kbd> | 无默认 |
| **新建临时草稿** | <kbd>⌘N</kbd> | <kbd>Ctrl+N</kbd> |

> [!NOTE]
> **关闭标签页** 在 macOS 上默认是 <kbd>⌘W</kbd>，Windows/Linux 没有默认绑定。需要在快捷键页为它添加一个键。

## 管理快捷键方案

快捷键方案保存一套独立的绑定。默认方案不能重命名或删除。

1. 在 **快捷键方案** 卡片中点击 **保存为新方案…**。
2. 在 **方案名称** 中填写名称，点击 **好**。
3. 用方案下拉框切换。
4. 需要改名时点击 **重命名方案…**；不再需要的自定义方案可以点击 **删除方案**。

方案名称需要 1–64 个字符，且不能与已有方案重名（不区分大小写）。最多可保存 16 套快捷键方案。输入不合法时，Lithe 会提示 **请输入 1–64 个字符的方案名称。** 或 **此方案名称已存在。**；保存失败时会保留原方案并提示 **无法更新快捷键方案，原方案仍然保留。**。

## 导入其他 IDE 的快捷键

1. 在 **快捷键方案** 卡片中点击 **从其他 IDE 导入…**。
2. 选择 **来源格式**：**IntelliJ IDEA（XML）** 或 **VS Code / Cursor（JSON）**。
3. 点击 **选择快捷键文件…** 选择来源文件。
4. 填写 **新方案名称**，检查 **快捷键导入预览**。
5. 点击 **创建并使用方案**。

导入只处理 Lithe 支持的显式绑定，不导入来源 IDE 的默认键、继承方案、条件规则和连续按键。预览不会修改设置；确认后创建并启用一个独立方案，来源文件保持不变。

有冲突时不能导入。按提示修改来源文件或当前方案，再重新选择文件刷新预览。

## 常见问题

### 按键被拒绝

这个组合已经被另一个操作使用，Lithe 会提示 **_组合键_ 已被“_操作名_”使用。** 先移除原绑定，或换一个组合键。

### 字母键不能直接绑定

单个字母或符号需要配合 Command、Control 或 Option，否则普通输入会触发操作。

### Windows/Linux 上没有关闭标签页的默认键

需要的话，在快捷键页为 **关闭标签页** 添加一个组合键。

## 相关内容

- [从 IntelliJ IDEA 迁移](/docs/from-idea/)
- [从 VS Code 迁移](/docs/from-vscode/)
- [设置](/docs/settings/)
