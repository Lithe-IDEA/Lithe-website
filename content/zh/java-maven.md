---
title: 配置 Maven 和本地仓库
description: 设置 Maven 路径、settings.xml 和本地仓库，切换镜像。
---

**配 Maven 程序**，走 **设置 → 构建、执行、部署 → 构建工具 → Maven**。**配镜像、私服或本地仓库**，从右侧 Maven 窗口打开[工作区选项](#指定-settingsxml-和本地仓库)。已经能编译的项目可以直接看[切换 Profile](#切换-maven-profile)或[运行测试和打包](#编译运行测试和打包)。

> [!NOTE]
> 图中使用开发预览版。先在[插件市场](/docs/plugins-manage/)启用 [Maven](/plugins/io.github.lithe-idea.maven-build/) 和 [Java Support](/plugins/io.github.lithe-idea.java-support/)。Maven 插件负责构建，Java Support 提供补全、运行和调试。项目还需要[合适的 JDK](/docs/java-jdk/)。

![在插件市场搜索 Maven，核对名称并点击安装](/static/screenshots/docs-java-maven-store-zh.webp)

## 打开已有的 pom.xml

如果公司发给你的是一个代码目录，先找最外层的 `pom.xml`。多模块项目通常从列出各个模块的父工程打开。

1. 在欢迎页点击 **打开** 右边的小箭头。
2. 选择 **打开项目文件…**。

![欢迎页展开打开菜单，第二项可以选择项目文件](/static/screenshots/docs-java-open-menu-zh.webp)

3. 选中根目录的 `pom.xml`。
4. 如出现 **打开文件或项目**，选择 **作为项目打开**。

![选择作为项目打开，Lithe 会加载 pom.xml 所在目录](/static/screenshots/docs-java-open-maven-zh.webp)

也可以直接[打开根文件夹](/docs/first-project/)。仅在确认来源可信后允许执行项目里的构建脚本。首次加载可能需要联网下载依赖。点击右侧的蓝色 **m**，看到项目名和 **Lifecycle** 就可以[试编译](#编译运行测试和打包)。

## 选择 Maven 程序

项目有 `mvnw` 和 `.mvn/wrapper/maven-wrapper.properties` 时，通常让 **Maven 程序** 保持空白就能用团队指定的版本。如果要固定本机安装，按下面的步骤操作。

1. 在主窗口右上角点齿轮，选 **设置…**。

![在齿轮菜单选择第一项设置](/static/screenshots/docs-java-gear-zh.webp)

2. 展开 **构建、执行、部署 → 构建工具**，点击 **Maven**。
3. 在 **插件设置** 下先选范围。只给当前项目指定路径就选 **项目**。要供多个项目使用就选 **全局**。

![设置侧栏里的 Maven 页和插件设置下的全局、项目范围](/static/screenshots/docs-java-maven-scope-zh.webp)

4. 在 **Maven 程序** 右侧点 **浏览…**，选择实际执行文件，也可以输入完整路径。图中是用 Homebrew 安装的 `/opt/homebrew/bin/mvn`。
5. 点击 **插件设置** 右上方的 **保存**。

![Maven 程序一栏填写 mvn 的完整路径，用页面右上方的保存提交改动](/static/screenshots/docs-java-maven-path-zh.webp)

| 本机安装位置示例 | 在 Maven 程序中填 |
| --- | --- |
| Windows | `C:\Tools\apache-maven\bin\mvn.cmd` |
| macOS | `/opt/homebrew/bin/mvn` |
| Linux | `/opt/apache-maven/bin/mvn` |

这里要选可执行文件。`apache-maven` 目录、`settings.xml` 和 `.m2/repository` 都不能用来启动 Maven。

**怎么切回 Wrapper？** 手填路径优先级最高，即便路径失效也会报错。回到设置过的范围，点该行的 **重置** 并 **保存**。如果还在用全局固定路径，也检查 **全局** 范围。没有显式路径时依次查找项目 Wrapper、`MAVEN_HOME` 下的程序、`PATH` 中的 `mvn`。

## 指定 settings.xml 和本地仓库

比如同事给了你一份配好公司镜像的 `settings.xml`，只想给这个工作区用，就改这里。只换设置文件时，让本地仓库继续使用默认值。

1. 在右侧点击 **Maven** 图标。
2. 在项目名这一行点击右边的齿轮 **Maven 工作区选项**。有多个构建项目时先核对项目名。

![右侧蓝色 m 打开 Maven，项目名右侧的齿轮打开工作区选项](/static/screenshots/docs-java-maven-gear-zh.webp)

3. 在对话框内向下滚动，找到 **用户设置文件（settings.xml）**。
4. 勾选该行的 **覆盖**，点文件夹图标选中现有的 `settings.xml` 文件。
5. 要单独换缓存位置，再勾选 **本地仓库目录** 这一行的 **覆盖**，选一个可写的目录。
6. 点击 **保存**。

![用户设置文件选 XML 文件，本地仓库选目录，每行的覆盖开关各自生效，底部显示 Maven 和 Java 的实际路径](/static/screenshots/docs-java-maven-options-zh.webp)

| 你手里的内容 | 该放在哪里 | 对应 Maven 参数 |
| --- | --- | --- |
| 带镜像、代理或私服配置的 XML 文件 | **用户设置文件（settings.xml）**，例如 `D:\maven\settings.xml` | `-s` |
| 存放已下载依赖的文件夹 | **本地仓库目录**，例如 `D:\maven\repository` | `-Dmaven.repo.local` |
| 本项目的构建文件 | 项目根目录的 `pom.xml` | 在项目中编辑 |

回到 Maven 窗口，点击项目名右侧的 **重新加载**。再次打开选项，核对勾选状态和路径，在底部 **运行环境** 查看 Maven 程序和 Java 版本。想恢复 Maven 自己的设置时，取消对应的 **覆盖** 并保存。

> [!TIP]
> 换到空仓库后，先关闭 **Offline**，再运行一次 `compile`。看到新目录里出现依赖文件，就能确认缓存写到了这里。分享日志或截图前请遮住账号、令牌和私服凭据。

### 用镜像地址创建 settings.xml

只用 Maven 默认仓库时可以不建 `settings.xml`。用户设置文件通常放在 Windows 的 `%USERPROFILE%\.m2\settings.xml` 或 macOS、Linux 的 `~/.m2/settings.xml`。已有文件时先复制一份再改，保留原来的配置。

如果团队让你给中央仓库配镜像，新建一个单独的 `settings.xml`，把示例中的整个网址换成团队提供的 Maven 仓库地址。`central` 表示这条规则只匹配中央仓库。

```xml
<settings>
  <mirrors>
    <mirror>
      <id>team-central</id>
      <mirrorOf>central</mirrorOf>
      <url>https://maven.example.org/repository/public/</url>
    </mirror>
  </mirrors>
</settings>
```

保存文件，在上面的 **用户设置文件** 中选中它，点 **保存 → 重新加载**，再运行一次 `compile`。有新依赖需要下载时，在输出中核对下载地址或镜像名 `team-central`。如果依赖已缓存，日志中可能没有下载记录。

## 编译、运行测试和打包

1. 展开 **Maven → 项目名 → Lifecycle**。
2. 双击 **compile**，也可以点击它左侧的绿色三角。

![展开 Lifecycle，在 compile 行点击绿色三角即可编译](/static/screenshots/docs-java-maven-compile-zh.webp)

3. 在下方 **运行** 窗口选中本次 `compile` 记录，确认末尾出现 `BUILD SUCCESS`。

![本次 Maven compile 日志的末尾显示 BUILD SUCCESS](/static/screenshots/docs-java-maven-success-zh.webp)

接下来按目的选一个阶段。Maven 会顺序执行它前面的生命周期阶段，无需逐个双击。

| 想做什么 | 双击 | 在哪确认 |
| --- | --- | --- |
| 编译主代码 | **compile** | 常规项目会生成 `target/classes` |
| 运行单元测试 | **test** | 核对测试数量和失败数。单个失败用例可在[测试窗口重跑](/docs/java/#构建项目并重跑失败的测试) |
| 生成 JAR 或 WAR | **package** | 查看对应模块的 `target`，文件类型取决于项目打包方式 |
| 让本机另一个工程引用该版本 | **install** | 构建成功后检查本地仓库中对应的版本目录 |

## 切换 Maven Profile

1. 展开 **Profiles**，勾选要启用的项，例如 `dev`。列表来自当前项目，项目没有定义时可能看不到这一组。
2. 点击同一项目右侧的 **重新加载**，等同步完成。
3. 展开对应模块或 **依赖**，核对这个 Profile 应该引入的内容，再执行构建。

![Profiles 下 dev 已选中，点击项目行的圆形箭头重新加载](/static/screenshots/docs-java-maven-profile-zh.webp)

勾选后、重新加载前，项目仍显示上次导入的模块和依赖。Maven Profile 控制构建。想让 Spring Boot 启动时读取 `application-dev.yml`，请看[设置 Spring Boot 的活动配置](/docs/java-run/#设置-spring-boot-的活动配置)。

## 新建 Maven 项目

1. 在欢迎页点 **新建项目**，左侧选 **Java**。
2. 填写 **名称** 和 **位置**。
3. 在 **构建系统** 选择 **Maven**。
4. 选择 **JDK** 和 **Java 版本**。例如用 JDK 21 编译面向 Java 17 的代码。目标版本不能高于所选编译器支持的版本。
5. 保留 **添加示例代码**，点击 **创建**。

![左边选择 Java，右边在构建系统里选 Maven，再指定 JDK 和 Java 版本](/static/screenshots/docs-java-maven-new-zh.webp)

打开生成的项目，检查根目录有 `pom.xml`，再按上面的步骤运行 **compile**。

## 常见问题

### 右侧没有 Maven 图标怎么办？

确认 Maven 插件已启用，当前打开的是包含 `pom.xml` 的项目文件夹。选了 **作为文件打开** 时，请重新打开项目。已有构建窗口时，可用 **重新检测构建系统** 扫描工作区，或通过 **添加构建项目…** 选择遗漏的 `pom.xml`。

### 命令行能构建，Lithe 却下载不到依赖？

先比对 **运行环境** 中的 Maven 和 JDK，再比对命令行是否传了 `-s`、`-P` 或 `-Dmaven.repo.local`。检查 **Offline** 是否开启。若私服返回 `401` 或 `403`，核对选中的设置文件和账号权限，不要把密码写进 `pom.xml`。

### 为什么构建成功却没跑测试？

**compile** 只编译主代码。先关闭 **Skip Tests**，再双击 **test**。**Skip Tests** 会传入 `-DskipTests`，测试源码仍会编译。若日志显示运行了 0 个测试，再核对测试目录和项目的测试插件配置。

图中两个选项都已勾选。要下载依赖并运行测试，请取消 **Offline** 和 **Skip Tests**，点击 **保存**。

![Maven 工作区选项下方的 Offline 和 Skip Tests 开关](/static/screenshots/docs-java-maven-flags-zh.webp)

## 相关内容

- [切换项目 JDK](/docs/java-jdk/)
- [创建包和类，管理依赖](/docs/java-project/)
- [选择主类和设置运行参数](/docs/java-run/)
- [构建与测试](/docs/build-test/)
