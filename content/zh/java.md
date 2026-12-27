---
title: 运行第一个 Java 程序
description: 用示例代码创建 Java 项目，查看输出、命中断点并重跑失败测试。
---

第一次写 Java，可以先用自带的示例代码。看到 `Hello, World!` 后，再让程序停在打印这一行，看看它是怎么运行的。

> [!NOTE]
> 图中是开发预览版。桌面端和 Java 插件都需要支持新版项目向导。如果你用的版本没有图中的入口，可以先[配置运行目标](/docs/run/)。

## 创建 Java 项目

1. 在[插件市场](/docs/plugins-manage/)安装并启用 [Java Support](/plugins/io.github.lithe-idea.java-support/)。
2. 在欢迎页点击 **新建项目**，选择 **Java**。这个示例不需要 Maven 或 Gradle。
3. 在 **名称** 中输入 `console`，选择项目的保存位置。
4. 在 **JDK** 中选择本机的 JDK。示例需要 JDK 11 或更高版本，建议用 JDK 21。
5. 保持勾选 **添加示例代码**，点击 **创建**。
6. 点击 **打开已创建的项目**。编辑器会打开 `src/Main.java`。

已有项目可以直接[打开项目文件夹](/docs/first-project/)。有 `pom.xml` 时安装 Maven 插件，有 `build.gradle` 或 `build.gradle.kts` 时安装 Gradle 插件。等项目加载完成，再打开带有 `main` 方法的类。

## 运行并查看输出

1. 点击第 2 行 `main` 方法左侧的绿色三角。
2. 在弹出的菜单中选择 **运行 'Main.main()'**。

<span class="java-shot java-run"><a href="/static/screenshots/docs-java-run-zh.webp"><img src="/static/screenshots/docs-java-run-zh.webp" alt="第 2 行的绿色三角和菜单第一项“运行”" loading="lazy"></a><span class="pin">1</span><span class="pin">2</span></span>

下方的 **运行** 窗口会显示 `Hello, World!`。试着把第 3 行的字符串改成自己的名字并保存，再点击右上角 **Main.main()** 旁的绿色三角。确认下方出现了新内容。

<span class="java-shot java-output"><a href="/static/screenshots/docs-java-output-zh.webp"><img src="/static/screenshots/docs-java-output-zh.webp" alt="右上角再次运行 Main.main()，在下方查看打印结果" loading="lazy"></a><span class="pin">再运行</span><span class="pin">看输出</span></span>

从左侧 **临时文件和控制台 → 控制台** 打开已有记录可以回看输出。要执行改过的代码，请重新运行。

## 在打印前暂停

1. 点击第 3 行 `System.out.println` 的行号区域，确认出现红点。
2. 点击第 2 行的绿色三角，这次选择 **调试 'Main.main()'**。
3. 等第 3 行高亮，在下方 **调试** 窗口查看 `Main.main(String[])` 和局部变量。
4. 点击调试工具栏的继续按钮，程序会打印消息并退出。再次点击红点可以删除断点。

<span class="java-shot java-debug"><a href="/static/screenshots/docs-java-debug-zh.webp"><img src="/static/screenshots/docs-java-debug-zh.webp" alt="第 3 行的红色断点、下方的调用栈和局部变量" loading="lazy"></a><span class="pin">断点</span><span class="pin">调用栈</span><span class="pin">变量</span></span>

## 构建项目并重跑失败的测试

这一节使用已有测试的项目。上面的 `console` 示例没有测试。

如果项目使用 Maven Profile，先展开 **Maven → Profiles**，勾选要启用的配置，再点击 **刷新**。刷新前，项目仍使用原来的模块和依赖。

1. 从右侧打开 **Maven** 或 **Gradle**。在 Maven 的 **Lifecycle** 中运行 **compile**，或在 Gradle 任务中运行 **classes**。
2. 打开测试类，点击类名旁的绿色三角，运行这个类中的测试。
3. 在 **测试** 窗口选择红色的失败用例。图中的 `emptyCart` 预期得到 `0`，实际得到 `1`。
4. 点击右侧带行号的源码链接，检查代码和断言。
5. 修复并保存后，点击 **重新运行此用例**。确认用例变绿，再运行全部测试。

<span class="java-shot java-test"><a href="/static/screenshots/docs-java-test-zh.webp"><img src="/static/screenshots/docs-java-test-zh.webp" alt="左侧选择 emptyCart，右侧打开 PriceTest.java 第 17 行，底部重跑该用例" loading="lazy"></a><span class="pin">选用例</span><span class="pin">看源码</span><span class="pin">重跑</span></span>

## 创建框架项目

先安装对应的 Maven 或 Gradle 插件。首次构建需要联网下载依赖。

### 运行 Spring Boot 服务

1. 在 **新建项目 → Spring Boot** 中选择构建工具和 JDK，填写项目名称和包名。
2. 点击 **下一步**，选择需要的依赖，点击 **创建**。向导会从 Spring Initializr 下载项目。
3. 打开项目，等待导入完成，在应用入口类的 `main` 旁点击绿色三角运行。
4. 在 **服务** 中选择应用，查看启动日志。用完后点击红色方块停止服务。

<span class="java-shot java-boot"><a href="/static/screenshots/docs-java-boot-zh.webp"><img src="/static/screenshots/docs-java-boot-zh.webp" alt="在服务中选择 Spring Boot 应用，右边显示启动日志" loading="lazy"></a><span class="pin">停止</span><span class="pin">选应用</span></span>

### 调试 JavaFX 按钮

1. 在 **新建项目 → JavaFX** 中选择构建工具和 JDK 17 或更高版本，填写包名。
2. 点击 **下一步**。图中勾选了 ControlsFX，运行示例可以不选附加库。点击 **创建**。
3. 在 `HelloController.onHelloButtonClick` 中设置断点，从 `HelloApplication.java` 的 `main` 启动调试。
4. 在应用窗口输入名字，点击 **Say hello**。程序会停在按钮事件的断点上。

<span class="java-shot java-fx"><a href="/static/screenshots/docs-java-fx-zh.webp"><img src="/static/screenshots/docs-java-fx-zh.webp" alt="JavaFX 向导的可选库和创建按钮" loading="lazy"></a><span class="pin">创建</span><span class="pin">可选库</span></span>

### 在本机 Tomcat 上运行 Web 项目

1. 安装 Tomcat 插件，在插件设置中指定本机 Tomcat 安装目录。
2. 在 **新建项目 → Jakarta EE** 中选择构建工具和 JDK 11 或更高版本。Tomcat 10.1 选 Jakarta EE 10，Tomcat 9 选 Java EE 8。
3. 创建并打开项目，在 **运行/调试配置** 中选择 **Run on Tomcat** 对应的 Web 模块。
4. 在 **部署** 中将应用上下文设为 `/shop`，确认并运行。若 HTTP 端口为 `8080`，打开 `http://localhost:8080/shop/`，点击 **Hello Servlet** 验证响应。

<span class="java-shot java-tomcat"><a href="/static/screenshots/docs-java-tomcat-zh.webp"><img src="/static/screenshots/docs-java-tomcat-zh.webp" alt="Tomcat 的部署页和应用上下文 /shop" loading="lazy"></a><span class="pin">部署</span><span class="pin">上下文</span></span>

## 找不到绿色三角怎么办？

先检查 Java Support 是否启用，再右键项目树的项目根目录，打开 **项目结构 → 项目**，检查 JDK。最后确认打开的类里有完整的入口方法，例如下面的 `main`。

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
```

## 相关内容

- [运行配置](/docs/run/)
- [调试](/docs/debug/)
- [构建与测试](/docs/build-test/)
