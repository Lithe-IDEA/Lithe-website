---
title: 导入和构建 Gradle 项目
description: 打开 Gradle 工程，设置缓存和离线模式，运行编译、测试与打包任务。
---

拿到包含 `build.gradle` 或 `build.gradle.kts` 的项目，先找同级或上级的 `settings.gradle`、`settings.gradle.kts`。多模块项目通常从包含这个文件的根目录打开，才能看到所有子项目。

> [!NOTE]
> 截图来自开发预览版。先启用 [Gradle](/plugins/io.github.lithe-idea.gradle-build/) 和 [Java Support](/plugins/io.github.lithe-idea.java-support/)，再[选择项目 JDK](/docs/java-jdk/)。Gradle 插件支持 Gradle 7.6 及以上版本。运行构建所用的 Java 也要与项目的 Gradle 版本兼容。

![在插件市场搜索 Gradle，选择插件并安装](/static/screenshots/docs-java-gradle-store-zh.webp)

## 打开已有项目

1. 在欢迎页点 **打开** 旁的小箭头，选 **打开项目文件…**。

![在欢迎页展开打开菜单，选择打开项目文件](/static/screenshots/docs-java-open-menu-zh.webp)

2. 选中根目录的 `build.gradle.kts` 或 `build.gradle`。
3. 如果弹出 **打开文件或项目**，点击 **作为项目打开**。

![打开 build.gradle.kts 时选择作为项目打开](/static/screenshots/docs-java-open-gradle-zh.webp)

也可以直接[打开项目文件夹](/docs/first-project/)。首次导入会执行构建脚本，可能联网下载 Gradle 和依赖。只对可信项目允许执行。

4. 点击右侧 **Gradle**。等项目名下出现 **Tasks**。

![右侧的 Gradle 窗口显示已识别的项目和 Tasks 分组](/static/screenshots/docs-java-gradle-tree-zh.webp)

### 确认用的是哪个 Gradle

在项目名右侧点齿轮，打开 **Gradle 工作区选项**，查看下方 **运行环境**。插件按下面的顺序查找程序。

1. 项目里的 Gradle Wrapper。常见文件有 `gradlew`、Windows 上的 `gradlew.bat` 和 `gradle/wrapper/gradle-wrapper.properties`。
2. `GRADLE_HOME` 下的 `bin/gradle`。
3. `PATH` 上的 `gradle`。

有 Wrapper 时先看 `gradle-wrapper.properties` 的 `distributionUrl`，它指定要下载的发行版。若项目没有 Wrapper，安装兼容版本的 Gradle，并确保 Lithe 启动时能读到相应环境变量。

## 更改缓存目录或关闭离线模式

1. 在 **Gradle** 窗口找到要改的项目，点击项目名右侧的齿轮。
2. 在 **Gradle 用户主目录** 右侧点文件夹图标，选择可写目录，例如 `D:\GradleCache`。想沿用默认缓存就留空。
3. 首次构建或新加依赖时，请取消勾选 **离线模式**。
4. 点击 **保存**，回到项目行点击 **重新加载**。

![Gradle 工作区选项中的离线模式、Gradle 用户主目录、运行环境和保存](/static/screenshots/docs-java-gradle-options-zh.webp)

**Gradle 用户主目录** 存放缓存和用户配置。留空时会查找绝对路径的 `GRADLE_USER_HOME`，通常使用用户目录下的 `.gradle`。`GRADLE_HOME` 指向程序安装目录。项目根目录里的 `.gradle` 则由项目自己使用。

## 运行编译、测试和打包任务

以下操作以应用了 Java 插件的 Gradle 项目为例。任务列表取决于构建脚本。

1. 展开 **Tasks → build**，或在上方筛选框输入 `classes`。
2. 双击 **classes** 或点击旁边的绿色三角。

![从 Tasks 的 build 分组中运行 classes，下面的 verification 分组包含 test](/static/screenshots/docs-java-gradle-classes-zh.webp)

3. 在下方 **运行** 窗口选择本次任务，确认出现 `BUILD SUCCESSFUL`。

![Gradle 执行 compileJava 和 classes，日志末尾显示 BUILD SUCCESSFUL](/static/screenshots/docs-java-gradle-success-zh.webp)

| 目的 | 在 Tasks 中找 | 如何确认 |
| --- | --- | --- |
| 编译主代码 | **build → classes** | 常规 Java 项目在 `build/classes/java/main` 生成类文件 |
| 运行测试 | **verification → test** | 查看任务结果，或到[测试窗口](/docs/build-test/)查看单个用例 |
| 生成 JAR | **build → jar** | 在模块的 `build/libs` 查看构建产物 |
| 编译、检查并打包 | **build → build** | 查看各个任务的结果和第一条失败原因 |

看到 `UP-TO-DATE` 说明对应任务的输入和输出没有变化。多个子项目都有 `test` 时，在需要的子项目下运行。比如 `:app:test` 只指定 `app` 模块。

## 检查 Gradle 使用的 Java

改了项目 JDK 仍报版本错误时，依次检查以下位置。

1. 打开[项目的工具链设置](/docs/java-jdk/#从工具链切换)，核对 **JDK** 的路径。
2. 在 Gradle 用户主目录和项目根目录的 `gradle.properties` 中查找 `org.gradle.java.home`。同名属性以用户主目录中的值优先，检查它是否还指向旧 JDK。
3. 在模块的 `build.gradle.kts` 或 `build.gradle` 中查找 `java.toolchain` 或 `languageVersion`。构建脚本可以给编译任务指定另一套 JDK。
4. 保存改动后点击项目右侧的 **重新加载**，再运行 **classes**。

如果任务列表里有 **help → javaToolchains**，可以运行它查看 Gradle 找到了哪些 JDK。项目要求的版本缺失时，先安装相应版本。

## 新建 Gradle 项目

1. 打开 **新建项目 → Java**，填写名称和位置。
2. 在 **构建系统** 中选 **Gradle**。
3. 在 **Gradle DSL** 中选 **Kotlin** 或 **Groovy**。前者生成 `build.gradle.kts`，后者生成 `build.gradle`。两者都可以写 Java。
4. 选择 JDK，保留 **添加示例代码**，点击 **创建**。

![选择 Java 项目、Gradle 构建系统和 Kotlin 或 Groovy 脚本](/static/screenshots/docs-java-gradle-new-zh.webp)

打开项目，等任务加载完成后运行 **classes**。要启动程序，打开带有 `main` 的类，点行号旁的绿色三角。

## 常见问题

### 找不到 Tasks 或只有一个子项目？

回到包含 `settings.gradle` 或 `settings.gradle.kts` 的目录重新打开。清空任务筛选框，检查 Gradle 插件是否已启用。必要时点击 **重新检测构建系统**。

### 新依赖一直标红怎么办？

检查依赖加到了使用它的模块，关闭 **离线模式**，重新加载后运行 **classes**。如果构建失败，先看第一条依赖下载错误。如果构建成功，等 Java Support 完成导入再检查编辑器。参见[添加项目依赖](/docs/java-project/#给-maven-或-gradle-模块添加依赖)。

## 相关内容

- [切换项目 JDK](/docs/java-jdk/)
- [创建包和类，管理依赖](/docs/java-project/)
- [选择主类和设置运行参数](/docs/java-run/)
- [构建与测试](/docs/build-test/)
