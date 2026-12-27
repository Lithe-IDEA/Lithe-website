---
title: 选择主类和设置运行参数
description: 保存 Java 启动配置，指定主类、JRE、虚拟机选项、工作目录和环境变量。
---

要跑一次 `main`，点击方法左侧的绿色三角即可。经常要带同一组参数启动，就新建一份 **应用程序** 配置。以后可以直接从标题栏运行或调试它。

> [!NOTE]
> 以下是开发预览版的界面。请先安装 [Java Support](/plugins/io.github.lithe-idea.java-support/)，打开项目并等导入完成。使用自己的项目时，换成实际的主类、模块和参数。

## 新建应用程序配置

1. 点标题栏中绿色三角左侧的下拉框。它可能显示 **当前文件** 或上次运行的名称。
2. 选择 **编辑运行配置…**。

![在右上角展开当前文件，在菜单底部选择编辑运行配置](/static/screenshots/docs-java-app-menu-zh.webp)

3. 在 **运行/调试配置** 左上角点 **＋**。
4. 选择 **应用程序**。

![点击加号，选择列表中的应用程序](/static/screenshots/docs-java-app-add-zh.webp)

## 选择主类和模块

1. 在 **主类** 右侧点 **…**。即使没打开源文件，也能从这里找入口。

![新配置中的主类输入框和右侧省略号按钮](/static/screenshots/docs-java-app-empty-zh.webp)

2. 输入类名、模块名或路径。图中同一个项目有 `Main` 和 `Tools` 两个入口。
3. 选中 `Main`，按 <kbd>Enter</kbd> 或点击 **确定**。

![在选择主类窗口通过文件路径区分 Main 和 Tools，选中 src/Main.java](/static/screenshots/docs-java-app-picker-zh.webp)

4. 检查 **使用模块的类路径**。有重名主类时，核对它属于哪个模块。
5. 在 **名称** 中填一个容易识别的名字，例如 `Main`。如果无需其他参数，点 **确定** 即可保存。

有包名的类要用完整类名，例如 `org.example.Main`。不要填 `src/org/example/Main.java`。如果重命名、移动过类或换了模块，回来重新选一次。

## 给这次运行换一个 JRE

1. 展开 **JRE**。默认的 **项目 SDK** 会跟着[项目 JDK](/docs/java-jdk/)变化。
2. 需要单独指定版本时，选择列表里的另一套安装。下图项目用 JDK 17，这份配置选择 21。

![项目 SDK 是 17，选择已安装的 21.0.11 只影响这一份配置](/static/screenshots/docs-java-app-jre-zh.webp)

3. 点击 **确定**。这份配置以后运行和调试都使用所选版本，编译仍使用项目 JDK。

如果出现 `UnsupportedClassVersionError`，先检查这个 JRE 是否比编译目标旧。要取消单独指定的版本，回到这里选 **项目 SDK**。

## 传入参数和环境变量

想核对每一项有没有生效，可以用[入门教程](/docs/java/)里的 `console` 示例试一次。下面的代码使用 JDK 11 或更高版本。

1. 在项目树右键 `console` 根目录，选择 **新增 → 新建目录…**，创建 `config` 文件夹。它和 `src` 在同一级。
2. 在这个练习项目的 `src/Main.java` 中输入以下代码并保存。

```java
public class Main {
    public static void main(String[] args) {
        var vm = System.getProperty("mode");
        var cwd = java.nio.file.Path.of("").toAbsolutePath().getFileName();
        var env = System.getenv("RUN_SAMPLE");
        System.out.println("VM=" + vm + " args=" + String.join(",", args)
            + " env=" + env + " cwd=" + cwd + " jdk=" + System.getProperty("java.version"));
    }
}
```

3. 打开 **编辑运行配置…**，选中刚建的 **Main**。
4. 按下表填入三个输入框。请保留英文双引号，它们让中间带空格的内容作为一个参数传入。

| 填在这里 | 示例值 | 程序如何读取 |
| --- | --- | --- |
| **虚拟机选项** | `"-Dmode=two words"` | `System.getProperty("mode")` |
| **程序参数** | `one "two words"` | `args[0]` 是 `one`，`args[1]` 是 `two words` |
| **工作目录** | `config` | 相对项目根目录。此时程序打开相对路径会从 `config` 开始 |

5. 在 **环境变量** 下点 **＋ 添加变量**，左边填 `RUN_SAMPLE`，右边填 `from-env`。
6. 点击 **确定** 保存。

![虚拟机选项、程序参数和工作目录分行填写，环境变量的名称和值各占一栏](/static/screenshots/docs-java-app-form-zh.webp)

7. 在标题栏选中 **Main**，点击旁边的绿色三角。

![从标题栏运行 Main，在底部核对 VM、args、env、cwd 和 jdk](/static/screenshots/docs-java-app-result-zh.webp)

应当看到下面这行。最后的版本号取决于你的 **JRE**。

```text
VM=two words args=one,two words env=from-env cwd=config jdk=21.0.11
```

如果 `VM=null`，确认 `-Dmode` 写在 **虚拟机选项**。如果 `env=null`，核对变量名大小写。若输出仍是旧内容，检查标题栏是否选中了另一份配置。

> [!TIP]
> 需要和同事共享配置时才勾选 **存为项目文件**。共享前移除密码和令牌。对方机器缺少指定的 JRE 版本时，需要重新选择。

## 用相同参数调试

1. 在上面代码的第 6 行 `System.out.println` 左侧点一下，设置断点。
2. 保持标题栏选中 **Main**，点击绿色三角旁的调试按钮。
3. 暂停后在下方 **变量** 中展开 `args`，查看 `vm` 和 `env`。

![在打印行暂停，变量里能看到 args 数组、vm 和 env 的值](/static/screenshots/docs-java-app-debug-zh.webp)

点击继续按钮可让程序打印并退出。再次点击红点可以移除断点。

## 设置 Spring Boot 的活动配置

如果项目使用 `application-dev.yml` 等分环境配置，可以把启动时要激活的名称保存在 Spring Boot 运行配置里。

1. 打开已导入的 Spring Boot 项目，选择 **编辑运行配置…**。
2. 展开左侧 **Spring Boot**，选中应用，例如 **WebdemoApplication**。
3. 在 **活动配置文件** 填 `dev`。要同时启用两组，可像图中一样填 `dev,test`。这里填配置名，不带 `application-` 前缀或文件扩展名。

![Spring Boot 运行配置中的活动配置文件已填写 dev,test，下方另有 Maven Profiles](/static/screenshots/docs-java-boot-profiles-zh.webp)

4. 点击 **确定**，重新启动应用。
5. 在 **服务** 中选中应用，查看启动日志列出的活动配置。用完后点击停止按钮。

![在服务中选中 WebdemoApplication，右侧显示启动日志，工具栏可以停止服务](/static/screenshots/docs-java-boot-service-zh.webp)

**活动配置文件** 会传给应用的 `SPRING_PROFILES_ACTIVE`。同一页下面的 **Profiles** 是 [Maven 构建选项](/docs/java-maven/#切换-maven-profile)，这两处可以分别设置。

## 常见问题

### 加号菜单里没有应用程序？

检查 **Java Support** 是否安装并启用。仅安装 Maven、Gradle 或 Java Support Lite 时，先启用完整的 Java Support。旧版桌面端或插件缺少这个入口时，可从[当前文件运行](/docs/run/)。

### 主类列表为空怎么办？

首次启动先等语言服务导入完成。检查文件是否在对应模块的源码目录里，类是否有 `public static void main(String[] args)`。构建项目还要确认[依赖能正常加载](/docs/java-project/#给-maven-或-gradle-模块添加依赖)。

## 相关内容

- [Java 入门与常用操作](/docs/java/)
- [切换项目 JDK](/docs/java-jdk/)
- [运行配置](/docs/run/)
- [调试](/docs/debug/)
