---
title: 从 IntelliJ IDEA 迁移
description: 导入 IDEA 快捷键，找到常用功能和 Java 插件。
---

Lithe 的许多操作沿用 IntelliJ IDEA 的叫法和默认键位：随处搜索、项目与提交工具窗口、本地历史、变更列表和运行配置都能找到对应位置。这页帮你导入 IDEA 的快捷键，并说明 Java 项目需要安装哪些插件。

## 开始之前

快捷键导入只处理来源文件里明确写出的、Lithe 支持的操作。IDEA 自带的默认键、继承来的方案、条件规则和连续按键不会导入。

Java 语言功能、Maven、Gradle 和 Tomcat 都由插件提供，需要另外安装。

## 导入 IntelliJ IDEA 快捷键

1. 打开 **设置 → 快捷键**。
2. 在 **快捷键方案** 卡片中点击 **从其他 IDE 导入…**。
3. 在 **来源格式** 中选择 **IntelliJ IDEA（XML）**。
4. 点击 **选择快捷键文件…**，选择 IDEA 导出的键位 XML。
5. 在 **新方案名称** 中填写方案名称。
6. 检查 **快捷键导入预览**：上方会显示 **可导入 _N_ 项操作 · 跳过 _N_ 条规则 · _N_ 处冲突**，列表中标出每一项的去向。
7. 点击 **创建并使用方案**。

导入会创建一个独立方案并立即启用。原来的方案和来源文件都不会被修改。

存在冲突时不能导入。Lithe 会提示 **请先在来源文件或当前方案中解决冲突，再重新选择文件。存在冲突时不会导入任何快捷键。**；调整来源文件或当前方案后，重新选择文件刷新预览。

## 对照常用概念

| IntelliJ IDEA | Lithe | 说明 |
|---|---|---|
| Search Everywhere | **随处搜索** | 连按两次 <kbd>Shift</kbd>（macOS 显示为 <kbd>⇧⇧</kbd>） |
| Project 工具窗口 | **项目** | 显示项目文件和 Git 状态 |
| Commit 工具窗口 | **提交** | 查看改动、暂存和提交 |
| Terminal 工具窗口 | **终端** | 在项目目录中运行命令 |
| Build 工具窗口 | **构建** | 构建输出和构建任务 |
| Problems 工具窗口 | **问题** | 编译器和语言服务报告的问题 |
| Run、Debug 工具窗口 | **运行**、**调试** | 运行和调试输出 |
| Run Configurations | **运行配置** | 保存程序参数、环境变量和工作目录 |
| Local History | **本地历史** | 不依赖 Git 的文件快照 |
| Changelists | **更改列表** | 在 **提交** 中按列表组织改动 |
| Structure 工具窗口 | **结构** | 当前文件的结构大纲 |
| Find Usages | **引用** | 查找用法时打开 |

**类型** 和 **符号** 的搜索结果、跳转、补全和诊断需要语言服务；Java 项目要先安装下面列出的插件。

## 使用运行配置

运行配置对应 IDEA 的 Run/Debug Configurations。Lithe 在 **运行/调试配置** 对话框中管理它们。

1. 在标题栏点击显示当前文件或所选配置名称的按钮。
2. 选择 **新建运行配置…** 或 **编辑运行配置…**。
3. 在 **运行/调试配置** 对话框中选择配置，填写 **程序参数**、**环境变量** 和 **工作目录**。
4. 在 **保存到** 中选择 **仅本机（.lithe/run/local.yaml）** 或 **项目共享（.lithe/run/configurations.yaml）**。

## 使用本地历史和更改列表

**本地历史** 保存文件快照，不要求项目使用 Git。在编辑器或项目树中右键文件，选择 **显示本地历史**，可以查看快照并恢复文件。

**更改列表** 把未提交的改动按用途分组。在 **提交** 工具窗口中可以：

- 在 **提交** 工具窗口顶部的列表选择器中选择当前更改列表。
- 点击 **新建更改列表**。
- 右键改动，选择 **移到更改列表**。
- 对自定义列表执行 **重命名更改列表** 或 **删除更改列表**。

> [!NOTE]
> 在 Windows 默认主题下，Lithe 按 IDEA 对齐 Git 状态颜色：修改和重命名为蓝色，新增为绿色，删除为灰色，未跟踪为暖红色。macOS 的项目树使用另一套配色，颜色可能和 IDEA 不完全一致。

## 安装 Java 相关插件

在 **设置 → 插件** 中搜索插件名称并安装。Java 项目通常需要下面几项：

| 用途 | 插件 | 要求 |
|---|---|---|
| Java 补全、导航、运行和调试 | [Java Support](/plugins/io.github.lithe-idea.java-support/) | 新版插件会准备语言服务。另为代码[选择项目 JDK](/docs/java-jdk/) |
| 只要 Java 跳转和文档结构 | [Java Support Lite](/plugins/io.github.lithe-idea.java-navigation/) | 不需要 JDT LS，常驻内存更少 |
| Maven 构建、测试和依赖树 | [Maven](/plugins/io.github.lithe-idea.maven-build/) | Java 功能由 Java Support 提供 |
| Gradle 构建、测试和依赖树 | [Gradle](/plugins/io.github.lithe-idea.gradle-build/) | Gradle 7.6 或更新版本，以及兼容的 Java |
| Tomcat 支持 | [Tomcat](/plugins/io.github.lithe-idea.tomcat/) | — |

**Java Support** 和 **Java Support Lite** 二选一，启用其中一个会自动停用另一个。只安装 Maven 或 Gradle 插件不会带来 Java 补全，仍要安装 Java Support。

接手现有项目时，先看根目录。找到 `pom.xml` 就按 [Maven 教程](/docs/java-maven/)导入，找到 `build.gradle` 或 `build.gradle.kts` 就按 [Gradle 教程](/docs/java-gradle/)导入。需要重新指定启动类、VM 选项或环境变量，见[选择主类和设置运行参数](/docs/java-run/)。

## 查看还没有对应上的能力

IDEA 的功能很多，Lithe 没有为每一项都提供等价实现。使用前先查[功能矩阵](/docs/matrix/)，确认对应功能是否已经可用；矩阵里没有的项目不要假定存在。

## 相关内容

- [快捷键](/docs/keymap/)
- [打开第一个项目](/docs/first-project/)
- [安装和管理插件](/docs/plugins-manage/)
- [功能矩阵](/docs/matrix/)
