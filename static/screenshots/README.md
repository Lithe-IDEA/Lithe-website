# 官网截图

官网首页和文档用到的界面截图放在这个目录。首页缺图时会显示占位框。带标注的文档截图缺失时，构建会报错。本文件不会发布到官网。

## 规格

- **只截新版界面。** 主仓库 `docs/assets` 和旧 README 里的图是测试遗留或旧界面，不要拿来用。
- **比例 16:10**，和标准 Mac 窗口一致。导出为 **1600 × 1000** 像素的 PNG 或 WebP。
- **截真实 Lithe 界面**：直接在 macOS 上截 Lithe 窗口，或用 Lithe 仓库的 `vivahead` 无头视觉测试生成（`make test` 所需环境见主仓库）；不要手写 HTML/CSS mock 或模拟出来的界面：
  1. 把 Lithe 窗口调成 1440 × 900 点（Retina 屏上是 2880 × 1800 像素）：
     `osascript -e 'tell application "System Events" to tell process "Lithe" to set size of window 1 to {1440, 900}'`
     （终端需要在“系统设置 → 隐私与安全性 → 辅助功能”里获得授权）。
  2. 运行 `screencapture -iWo shot.png`，再点一下 Lithe 窗口。`-W` 直接进入选窗口模式，`-o` 去掉窗口阴影，否则比例会变。
  3. 缩放到 1600 × 1000：`sips -z 1000 1600 shot.png --out <文件名>.png`。
- 首页截图用深色主题，文档截图用默认主题即可；都用默认字体，窗口里不要出现个人信息、令牌或私有仓库的内容。
- 文件名必须和下表一致，页面按文件名引用。

## 首页用到的截图

| 文件名 | 内容 |
| --- | --- |
| `agent-chat.png` | Agent 窗口里的一段对话 |
| `agent-diff.png` | Agent 改动后的 Diff 评审 |
| `github-pr.png` | GitHub 工具窗口里的 Pull Request |
| `search.png` | 双击 Shift 打开的全局搜索 |
| `git-worktrees.png` | 提交窗口与多个工作树 |
| `git-history.png` | Git 历史、分支图与 Blame |
| `run.png` | 运行配置、服务面板或 HTML 预览 |
| `debug.png` | 断点、变量和调用栈 |
| `ai-window.png` | AI 管理窗口 |

新增截图时，在 `build/pages/home.mjs` 里引用同样的文件名，并把这张表补上。

## 文档用到的截图

文档图片的箭头标注使用 `content/screenshots.json` 中的文件名匹配。每条记录依次为标签、横坐标百分比、纵坐标百分比和箭头方向（`left` 或 `right`）。坐标从原图左上角计算。每张需要放大查看的图至少登记一个标注。请检查手机宽度下标签是否遮挡目标，并在正文及替代文字中说明操作。

文档截图以 `docs-` 开头，规格和上面相同（16:10、1600 × 1000），在 `content/<语言>/*.md` 里用
`![说明](/static/screenshots/docs-xxx-zh.webp)` 引用。界面语言要和文档语言一致：中文文档用中文界面的图，英文文档没有对应的英文截图时不放图。

| 文件名 | 用在 | 内容 |
| --- | --- | --- |
| `docs-logs-menu-zh.webp` | `zh/logs.md` | 齿轮菜单里的“日志与诊断…” |
| `docs-search-zh.webp` | `zh/search.md` | 搜索工具窗口按文件分组的结果 |
| `docs-search-everywhere-zh.webp` | `zh/search.md` | 全局搜索的“全部”页签 |
| `docs-first-project-trust-zh.webp` | `zh/first-project.md` | 打开项目时的信任提示 |
| `docs-first-project-workbench-zh.webp` | `zh/first-project.md` | 打开项目后的工作台 |
| `docs-editor-find-replace-zh.webp` | `zh/editor.md` | 编辑器顶部的查找替换栏 |
| `docs-terminal-zh.webp` | `zh/terminal.md` | 底部的终端工具窗口 |
| `docs-local-history-file-zh.webp` | `zh/local-history.md` | 文件的本地历史记录对话框 |
| `docs-project-tree-new-zh.webp` | `zh/project-tree.md` | 右键目录后的“新增”子菜单 |
| `docs-html-preview-html-zh.webp` | `zh/html-preview.md` | HTML 源码和预览并排 |
| `docs-html-preview-markdown-zh.webp` | `zh/html-preview.md` | Markdown 源码和渲染页并排 |
| `docs-run-config-menu-zh.webp` | `zh/run.md` | 标题栏的运行配置菜单 |
| `docs-run-new-config-zh.webp` | `zh/run.md` | “运行/调试配置”对话框里新建的 Python 配置 |
| `docs-run-output-zh.webp` | `zh/run.md` | 运行工具窗口里的程序输出 |
| `docs-git-commit-zh.webp` | `zh/git-commit.md` | 提交工具窗口 |
| `docs-git-diff-zh.webp` | `zh/git-diff.md` | 工作区与 HEAD 的并排 Diff |
| `docs-git-history-log-zh.webp` | `zh/git-history.md` | Git 日志与提交详情 |
| `docs-git-history-blame-zh.webp` | `zh/git-history.md` | “注释：文件”对话框 |
| `docs-worktree-zh.webp` | `zh/worktree.md` | Git 工具窗口的工作树页签 |
| `docs-settings-sidebar-zh.webp` | `zh/settings.md` | 设置窗口的侧栏分组 |
| `docs-settings-search-zh.webp` | `zh/settings.md` | 搜索“字体”后的侧栏 |
| `docs-plugins-trust-locations-zh.webp` | `zh/plugins-trust.md` | 设置里的可信位置页 |
| `docs-keymap-search-zh.webp` | `zh/keymap.md` | 搜索“查找”后的快捷键页 |
| `docs-plugins-marketplace-python-zh.webp` | `zh/plugins-manage.md` | 插件市场里的 Python Support |
| `docs-plugins-install-review-zh.webp` | `zh/plugins-manage.md` | 安装前的“审查插件”对话框 |
| `docs-plugins-installed-zh.webp` | `zh/plugins-manage.md` | “已安装”里的 Python Support |
| `docs-plugins-recommend-zh.webp` | `zh/plugins-manage.md` | “推荐安装插件”通知 |
| `docs-logs-filter-zh.webp` | `zh/logs.md` | 用 `level>=info` 筛选日志 |

| `docs-java-app-add-en.webp` | `en/java-run.md` | Click the plus sign and choose Application |
| `docs-java-app-add-zh.webp` | `zh/java-run.md` | 点击加号，选择列表中的应用程序 |
| `docs-java-app-debug-en.webp` | `en/java-run.md` | Execution paused at the print statement with args, vm and env in Variables |
| `docs-java-app-debug-zh.webp` | `zh/java-run.md` | 在打印行暂停，变量里能看到 args 数组、vm 和 env 的值 |
| `docs-java-app-empty-en.webp` | `en/java-run.md` | The ellipsis beside Main class opens the picker |
| `docs-java-app-empty-zh.webp` | `zh/java-run.md` | 新配置中的主类输入框和右侧省略号按钮 |
| `docs-java-app-form-en.webp` | `en/java-run.md` | Enter VM options, program arguments and working directory on separate rows. The environment variable has separate name and value fields. |
| `docs-java-app-form-zh.webp` | `zh/java-run.md` | 虚拟机选项、程序参数和工作目录分行填写，环境变量的名称和值各占一栏 |
| `docs-java-app-jre-en.webp` | `en/java-run.md` | The project SDK is 17. Selecting 21.0.11 changes this launch only. |
| `docs-java-app-jre-zh.webp` | `zh/java-run.md` | 项目 SDK 是 17，选择已安装的 21.0.11 只影响这一份配置 |
| `docs-java-app-menu-en.webp` | `en/java-run.md` | Open the toolbar list and choose Edit Configuration at the bottom |
| `docs-java-app-menu-zh.webp` | `zh/java-run.md` | 在右上角展开当前文件，在菜单底部选择编辑运行配置 |
| `docs-java-app-picker-en.webp` | `en/java-run.md` | The main class picker shows Main and Tools with their source paths |
| `docs-java-app-picker-zh.webp` | `zh/java-run.md` | 在选择主类窗口通过文件路径区分 Main 和 Tools，选中 src/Main.java |
| `docs-java-app-result-en.webp` | `en/java-run.md` | Run Main from the toolbar and compare VM, args, env, cwd and jdk in the console |
| `docs-java-app-result-zh.webp` | `zh/java-run.md` | 从标题栏运行 Main，在底部核对 VM、args、env、cwd 和 jdk |
| `docs-java-boot-profiles-en.webp` | `en/java-run.md` | Active profiles contains dev,test. The Maven Profiles section has separate build settings. |
| `docs-java-boot-profiles-zh.webp` | `zh/java-run.md` | Spring Boot 运行配置中的活动配置文件已填写 dev,test，下方另有 Maven Profiles |
| `docs-java-boot-service-en.webp` | `en/java-run.md`, `en/java.md` | Choose WebdemoApplication under Services to see its log and stop the process |
| `docs-java-boot-service-zh.webp` | `zh/java-run.md` | 在服务中选中 WebdemoApplication，右侧显示启动日志，工具栏可以停止服务 |
| `docs-java-boot-start-en.webp` | `en/java.md` | Select WebdemoApplication under Services and use its run button |
| `docs-java-boot-start-zh.webp` | `zh/java.md` | 服务窗口列出 WebdemoApplication，右侧有运行按钮 |
| `docs-java-boot-web-en.webp` | `en/java.md` | Search for Spring Web, select the checkbox, check the selection and click Create |
| `docs-java-boot-web-zh.webp` | `zh/java.md` | 搜索 Spring Web，左侧勾选，右侧确认并点击创建 |
| `docs-java-boot-wizard-en.webp` | `en/java.md` | Maven, package name, JDK and Next in the Spring Boot wizard |
| `docs-java-boot-wizard-zh.webp` | `zh/java.md` | Spring Boot 向导中的 Maven、包名、JDK 和下一步 |
| `docs-java-boot-zh.webp` | `zh/java.md` | 在服务中选择 Spring Boot 应用，右边显示启动日志，红色方块可停止应用 |
| `docs-java-choose-en.webp` | `en/java.md` | Choose JDK 21, keep Add sample code selected and click Create at the bottom right |
| `docs-java-choose-zh.webp` | `zh/java.md` | 从 JDK 列表选择 21，保留添加示例代码并点击右下角创建 |
| `docs-java-class-created-en.webp` | `en/java-project.md` | Main.java under org.example opens with the package declaration, main method and print statement |
| `docs-java-class-created-zh.webp` | `zh/java-project.md` | 项目树中出现 org.example 下的 Main.java，编辑器生成了包名、main 方法和打印语句 |
| `docs-java-class-menu-en.webp` | `en/java-project.md` | The New submenu on src has Java Class and Package at the top |
| `docs-java-class-menu-zh.webp` | `zh/java-project.md` | 右键 src，展开新增，子菜单第一项是 Java 类，第二项是包 |
| `docs-java-class-new-en.webp` | `en/java-project.md` | Enter org.example.Main in New Java Class, select Class with main() and click Create |
| `docs-java-class-new-zh.webp` | `zh/java-project.md` | 在新建 Java 类窗口输入 org.example.Main，选择包含 main() 的类，再点创建 |
| `docs-java-debug-en.webp` | `en/java.md` | Breakpoint on line 3, the Main.main frame and the local variables panel |
| `docs-java-debug-zh.webp` | `zh/java.md` | 第 3 行的红色断点、下方的调用栈和局部变量 |
| `docs-java-editor-code-en.webp` | `en/java-project.md` | The Code submenu contains Quick Fix for the current location and Organize Imports for the file |
| `docs-java-editor-code-zh.webp` | `zh/java-project.md` | 在代码子菜单中，快速修复处理光标所在位置的问题，整理导入处理文件里的 import |
| `docs-java-editor-goto-en.webp` | `en/java-project.md` | Right-click the cartTotal call and choose Definition under Go To |
| `docs-java-editor-goto-zh.webp` | `zh/java-project.md` | 在 cartTotal 调用处右键，展开转到，选择定义 |
| `docs-java-editor-menu-en.webp` | `en/java-project.md` | The editor menu includes Find Usages, Rename Symbol and Reformat Code |
| `docs-java-editor-menu-zh.webp` | `zh/java-project.md` | 方法名的右键菜单中有查找用法、重命名符号和格式化代码 |
| `docs-java-editor-method-en.webp` | `en/java-project.md` | The caret lands on the cartTotal declaration on line 20, below its call on line 17 |
| `docs-java-editor-method-zh.webp` | `zh/java-project.md` | 跳转后光标位于第 20 行 cartTotal 的声明，第 17 行是调用处 |
| `docs-java-editor-rename-en.webp` | `en/java-project.md` | Enter sumPrices in the Rename Symbol dialog and click Rename |
| `docs-java-editor-rename-zh.webp` | `zh/java-project.md` | 重命名符号窗口中输入 sumPrices，右下角点击重命名 |
| `docs-java-editor-renamed-en.webp` | `en/java-project.md` | Both the declaration and the call in the assertion now use sumPrices |
| `docs-java-editor-renamed-zh.webp` | `zh/java-project.md` | 声明和断言里的调用都变成了 sumPrices |
| `docs-java-editor-search-en.webp` | `en/java-project.md` | Select Types, search for PriceTest and check the matching result |
| `docs-java-editor-search-zh.webp` | `zh/java-project.md` | 在全局搜索中切到类型，输入 PriceTest 并核对结果 |
| `docs-java-editor-uses-en.webp` | `en/java-project.md` | The usages list includes the call in PriceTest.java |
| `docs-java-editor-uses-zh.webp` | `zh/java-project.md` | 用法列表中可以找到 PriceTest.java 里的调用位置 |
| `docs-java-fx-en.webp` | `en/java.md` | Optional libraries and the Create button in the JavaFX wizard |
| `docs-java-fx-general-en.webp` | `en/java.md` | Select JavaFX on the left, then check the build system, package and JDK |
| `docs-java-fx-general-zh.webp` | `zh/java.md` | 在左边选 JavaFX，核对构建系统、包名和 JDK |
| `docs-java-fx-zh.webp` | `zh/java.md` | JavaFX 向导的可选库和创建按钮 |
| `docs-java-gear-en.webp` | `en/java-jdk.md`, `en/java-maven.md` | The gear menu with Settings and Project Structure |
| `docs-java-gear-zh.webp` | `zh/java-jdk.md`, `zh/java-maven.md` | 打开项目后，右上角齿轮菜单里有设置和项目结构两个入口 |
| `docs-java-gradle-classes-en.webp` | `en/java-gradle.md`, `en/java-project.md` | Run classes from the build group. The verification group below contains test. |
| `docs-java-gradle-classes-zh.webp` | `zh/java-gradle.md`, `zh/java-project.md` | 从 Tasks 的 build 分组中运行 classes，下面的 verification 分组包含 test |
| `docs-java-gradle-new-en.webp` | `en/java-gradle.md` | Choose Java, Gradle and the Kotlin or Groovy build script language |
| `docs-java-gradle-new-zh.webp` | `zh/java-gradle.md` | 选择 Java 项目、Gradle 构建系统和 Kotlin 或 Groovy 脚本 |
| `docs-java-gradle-options-en.webp` | `en/java-gradle.md` | Gradle workspace options with Offline, Gradle User Home, Runtime and Save |
| `docs-java-gradle-options-zh.webp` | `zh/java-gradle.md` | Gradle 工作区选项中的离线模式、Gradle 用户主目录、运行环境和保存 |
| `docs-java-gradle-store-en.webp` | `en/java-gradle.md` | Search for Gradle in Marketplace, select the plugin and click Install |
| `docs-java-gradle-store-zh.webp` | `zh/java-gradle.md` | 在插件市场搜索 Gradle，选择插件并安装 |
| `docs-java-gradle-success-en.webp` | `en/java-gradle.md` | The Gradle log shows compileJava, classes and BUILD SUCCESSFUL |
| `docs-java-gradle-success-zh.webp` | `zh/java-gradle.md` | Gradle 执行 compileJava 和 classes，日志末尾显示 BUILD SUCCESSFUL |
| `docs-java-gradle-tree-en.webp` | `en/java-gradle.md` | The Gradle tool window lists the imported project and its Tasks group |
| `docs-java-gradle-tree-zh.webp` | `zh/java-gradle.md` | 右侧的 Gradle 窗口显示已识别的项目和 Tasks 分组 |
| `docs-java-jdk-apply-en.webp` | `en/java-jdk.md` | The new JDK selection is pending until you click Apply |
| `docs-java-jdk-apply-zh.webp` | `zh/java-jdk.md` | 选择 JDK 17 后左下角显示有一项未应用，点击右下角应用保存 |
| `docs-java-jdk-download-en.webp` | `en/java-jdk.md` | Choose the version, vendor and location before downloading a JDK |
| `docs-java-jdk-download-zh.webp` | `zh/java-jdk.md` | 下载 JDK 窗口中的版本、供应商和位置，选择位置后才能下载 |
| `docs-java-jdk-global-en.webp` | `en/java-jdk.md` | Change the default JDK on the SDKs page |
| `docs-java-jdk-global-zh.webp` | `zh/java-jdk.md` | 项目结构的 SDK 页可以更改全局默认使用的 JDK |
| `docs-java-jdk-list-en.webp` | `en/java-jdk.md` | Choose JDK 17.0.18 or use the first row to restore inheritance |
| `docs-java-jdk-list-zh.webp` | `zh/java-jdk.md` | 在 JDK 列表里找到 17.0.18，顶部的继承选项可以恢复全局默认 |
| `docs-java-jdk-location-en.webp` | `en/java-jdk.md` | Select Managed with the plugin in Location or click Browse to choose a directory |
| `docs-java-jdk-location-zh.webp` | `zh/java-jdk.md` | 位置下拉框可选随插件管理，右侧浏览可以自己选目录 |
| `docs-java-jdk-project-en.webp` | `en/java-jdk.md` | The Project page shows the inherited JDK and the path to its installation |
| `docs-java-jdk-project-zh.webp` | `zh/java-jdk.md` | 项目结构的项目页，JDK 下拉框显示继承的版本，下面显示完整安装目录 |
| `docs-java-jdk-toolchains-en.webp` | `en/java-jdk.md` | Current Project and JDK selected, with the active installation and alternatives on the right |
| `docs-java-jdk-toolchains-zh.webp` | `zh/java-jdk.md` | 工具链页选中当前项目和 JDK，右侧上半部分是当前生效的程序，下半部分可改版本 |
| `docs-java-maven-compile-en.webp` | `en/java-maven.md` | Run the compile phase under Lifecycle |
| `docs-java-maven-compile-zh.webp` | `zh/java-maven.md` | 展开 Lifecycle，在 compile 行点击绿色三角即可编译 |
| `docs-java-maven-deps-en.webp` | `en/java-project.md` | Reload on the Maven project row and the junit-jupiter test dependency in the tree |
| `docs-java-maven-deps-zh.webp` | `zh/java-project.md` | Maven 项目行上的重新加载按钮和依赖树中的 junit-jupiter 测试依赖 |
| `docs-java-maven-flags-en.webp` | `en/java-maven.md` | Offline and Skip Tests near the bottom of Maven workspace options |
| `docs-java-maven-flags-zh.webp` | `zh/java-maven.md` | Maven 工作区选项下方的 Offline 和 Skip Tests 开关 |
| `docs-java-maven-gear-en.webp` | `en/java-maven.md` | The blue m opens Maven and the gear on the project row opens workspace options |
| `docs-java-maven-gear-zh.webp` | `zh/java-maven.md` | 右侧蓝色 m 打开 Maven，项目名右侧的齿轮打开工作区选项 |
| `docs-java-maven-new-en.webp` | `en/java-maven.md` | Select Java on the left, then Maven, the JDK and the target release on the right |
| `docs-java-maven-new-zh.webp` | `zh/java-maven.md` | 左边选择 Java，右边在构建系统里选 Maven，再指定 JDK 和 Java 版本 |
| `docs-java-maven-options-en.webp` | `en/java-maven.md` | Override the file and directory independently. Runtime shows the Maven and Java paths below the options. |
| `docs-java-maven-options-zh.webp` | `zh/java-maven.md` | 用户设置文件选 XML 文件，本地仓库选目录，每行的覆盖开关各自生效，底部显示 Maven 和 Java 的实际路径 |
| `docs-java-maven-path-en.webp` | `en/java-maven.md` | Enter the path to mvn and use the Save button above the field |
| `docs-java-maven-path-zh.webp` | `zh/java-maven.md` | Maven 程序一栏填写 mvn 的完整路径，用页面右上方的保存提交改动 |
| `docs-java-maven-profile-en.webp` | `en/java-maven.md` | The dev profile is selected. Use the circular arrow on the project row to reload. |
| `docs-java-maven-profile-zh.webp` | `zh/java-maven.md` | Profiles 下 dev 已选中，点击项目行的圆形箭头重新加载 |
| `docs-java-maven-scope-en.webp` | `en/java-maven.md` | The scope menu on the Maven settings page lists Global and Project |
| `docs-java-maven-scope-zh.webp` | `zh/java-maven.md` | 设置侧栏里的 Maven 页和插件设置下的全局、项目范围 |
| `docs-java-maven-store-en.webp` | `en/java-maven.md` | Search for Maven in Marketplace, check the plugin name and click Install |
| `docs-java-maven-store-zh.webp` | `zh/java-maven.md` | 在插件市场搜索 Maven，核对名称并点击安装 |
| `docs-java-maven-success-en.webp` | `en/java-maven.md` | The Maven compile log ends with BUILD SUCCESS |
| `docs-java-maven-success-zh.webp` | `zh/java-maven.md` | 本次 Maven compile 日志的末尾显示 BUILD SUCCESS |
| `docs-java-module-jar-en.webp` | `en/java-project.md` | The Dependencies tab has a JRE selector and a plus button above the list |
| `docs-java-module-jar-zh.webp` | `zh/java-project.md` | 模块的依赖页，上方是 JRE，下方加号用于添加依赖 |
| `docs-java-module-source-en.webp` | `en/java-project.md` | Select wtp-demo in Modules to see src under Sources beside Paths and Dependencies |
| `docs-java-module-source-zh.webp` | `zh/java-project.md` | 在模块列表选 wtp-demo，源页显示 src，旁边是路径和依赖 |
| `docs-java-open-gradle-en.webp` | `en/java-gradle.md` | Choose Open as Project for build.gradle.kts |
| `docs-java-open-gradle-zh.webp` | `zh/java-gradle.md` | 打开 build.gradle.kts 时选择作为项目打开 |
| `docs-java-open-maven-en.webp` | `en/java-maven.md` | Open the folder containing pom.xml as a project |
| `docs-java-open-maven-zh.webp` | `zh/java-maven.md` | 选择作为项目打开，Lithe 会加载 pom.xml 所在目录 |
| `docs-java-open-menu-en.webp` | `en/java-gradle.md`, `en/java-maven.md` | Open the dropdown beside Open and choose Open Project File |
| `docs-java-open-menu-zh.webp` | `zh/java-gradle.md`, `zh/java-maven.md` | 在欢迎页展开打开菜单，选择打开项目文件 |
| `docs-java-output-en.webp` | `en/java.md` | Run Main.main() again from the toolbar and check the printed line below |
| `docs-java-output-zh.webp` | `zh/java.md` | 右上角再次运行 Main.main()，在下方查看打印结果 |
| `docs-java-package-new-en.webp` | `en/java-project.md` | Enter org.example.service in the New Package dialog |
| `docs-java-package-new-zh.webp` | `zh/java-project.md` | 新建包的输入框中填写 org.example.service |
| `docs-java-run-en.webp` | `en/java.md` | Open the triangle on line 2 and choose Run at the top of the menu |
| `docs-java-run-zh.webp` | `zh/java.md` | 第 2 行的绿色三角和菜单第一项运行 |
| `docs-java-store-en.webp` | `en/java.md` | Search for Java Support in Marketplace, select the first result and click Install in the upper right |
| `docs-java-store-zh.webp` | `zh/java.md` | 在插件市场搜索 Java Support，选中第一项，在右上角安装 |
| `docs-java-test-en.webp` | `en/java.md` | Select emptyCart to compare expected 0 with actual 1 and open the source link |
| `docs-java-test-fix-en.webp` | `en/java.md` | After correcting the initial total, right-click emptyCart and choose Rerun |
| `docs-java-test-fix-zh.webp` | `zh/java.md` | 修正 total 初始值后，右键 emptyCart，选择重新运行 |
| `docs-java-test-menu-en.webp` | `en/java.md` | Open the menu next to the PriceTest class and run all its tests |
| `docs-java-test-menu-zh.webp` | `zh/java.md` | 在 PriceTest 类名左边打开菜单，选择运行整个测试类 |
| `docs-java-test-pass-en.webp` | `en/java.md` | The results show one passing test named emptyCart |
| `docs-java-test-pass-zh.webp` | `zh/java.md` | 单独重跑后，测试窗口显示一个通过的 emptyCart |
| `docs-java-test-zh.webp` | `zh/java.md` | 选中失败的 emptyCart，右侧显示预期 0、实际 1 和源码行号 |
| `docs-java-tomcat-en.webp` | `en/java.md` | Set the Tomcat application context to /shop on the Deployment tab |
| `docs-java-tomcat-run-en.webp` | `en/java.md` | View Tomcat startup output in Services and stop the server using the red square |
| `docs-java-tomcat-run-zh.webp` | `zh/java.md` | 从服务查看 Tomcat 启动日志，右上角红色方块可以停止服务 |
| `docs-java-tomcat-server-en.webp` | `en/java.md` | The Server tab can override the application server and HTTP port for this configuration |
| `docs-java-tomcat-server-zh.webp` | `zh/java.md` | 服务器页中的应用服务器和 HTTP 端口可以按这份配置单独指定 |
| `docs-java-tomcat-settings-en.webp` | `en/java.md` | Select Tomcat in Settings, choose the installation directory, check the HTTP port and save |
| `docs-java-tomcat-settings-zh.webp` | `zh/java.md` | 设置中选择 Tomcat，填写安装目录，核对 HTTP 端口并保存 |
| `docs-java-tomcat-zh.webp` | `zh/java.md` | Tomcat 的部署页和应用上下文 /shop |
| `docs-java-welcome-en.webp` | `en/java.md` | New Project in the top right of the welcome screen |
| `docs-java-welcome-zh.webp` | `zh/java.md` | 欢迎页右上角的新建项目按钮 |
| `docs-java-wizard-en.webp` | `en/java.md` | Select Java, name the project console and choose the Lithe build system |
| `docs-java-wizard-zh.webp` | `zh/java.md` | 左侧选择 Java，名称填 console，构建系统选 Lithe |