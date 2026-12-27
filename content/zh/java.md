---
title: Java 入门与常用操作
description: 找到 JDK、Maven 和运行设置，创建 Java 项目，调试程序并重跑测试。
---

第一次写 Java？从[创建项目](#创建-java-项目)开始，试着输出 `Hello, World!`。已有项目可以按下面的问题找入口。点击截图可以放大，再按 <kbd>Esc</kbd> 返回。

| 我想做什么 | 从哪里开始 |
| --- | --- |
| 换 JDK 或改默认版本 | [齿轮 → 项目结构 → 项目](/docs/java-jdk/) · [添加本机 JDK](/docs/java-jdk/#添加已安装的-jdk) · [下载 JDK](/docs/java-jdk/#下载新的-jdk) · [全局默认](/docs/java-jdk/#修改全局默认版本) |
| 配 Maven 和仓库 | [指定 mvn](/docs/java-maven/#选择-maven-程序) · [设置 settings.xml 和仓库](/docs/java-maven/#指定-settingsxml-和本地仓库) · [配置镜像](/docs/java-maven/#用镜像地址创建-settingsxml) · [切换 Profile](/docs/java-maven/#切换-maven-profile) |
| 导入已有项目 | [打开 pom.xml](/docs/java-maven/) · [打开 Gradle 项目](/docs/java-gradle/) · [改 Gradle 缓存目录](/docs/java-gradle/#更改缓存目录或关闭离线模式) |
| 写代码、加依赖 | [建包和类](/docs/java-project/) · [查找引用和重命名](/docs/java-project/#找到类跳转到方法和重命名) · [格式化和整理导入](/docs/java-project/#格式化代码和整理导入) · [加 JUnit](/docs/java-project/#给-maven-或-gradle-模块添加依赖) · [加本地 JAR](/docs/java-project/#添加本地-jar) |
| 设置主类和参数 | [选择 main 和模块](/docs/java-run/) · [单独指定 JRE](/docs/java-run/#给这次运行换一个-jre) · [VM 选项、参数、目录和环境变量](/docs/java-run/#传入参数和环境变量) |
| 调试、测试和打包 | [设断点](#在打印前暂停) · [重跑失败用例](#构建项目并重跑失败的测试) · [Maven 打包](/docs/java-maven/#编译运行测试和打包) · [Gradle 打包](/docs/java-gradle/#运行编译测试和打包任务) |
| 做一个应用 | [Spring Boot](#运行-spring-boot-服务) · [切换 Spring 环境](/docs/java-run/#设置-spring-boot-的活动配置) · [JavaFX](#调试-javafx-按钮) · [Tomcat](#在本机-tomcat-上运行-web-项目) |

> [!NOTE]
> 截图来自开发预览版。新版向导需要桌面端和插件都支持。没有 **项目结构** 时先试试[设置里的工具链](/docs/java-jdk/#从工具链切换)。没有新建向导也可以[打开项目文件夹](/docs/first-project/)并[配置运行目标](/docs/run/)。

## 创建 Java 项目

1. 打开 **设置 → 插件 → 插件市场**，搜索 `Java Support`。选中 [Java Support](/plugins/io.github.lithe-idea.java-support/)，点击 **安装**。已安装时，在 **已安装** 中确认它已启用。

![在插件市场搜索 Java Support，选中第一项，在右上角安装](/static/screenshots/docs-java-store-zh.webp)

2. 回到欢迎页，点击 **新建项目**。

![欢迎页右上角的新建项目按钮](/static/screenshots/docs-java-welcome-zh.webp)

3. 左边选 **Java**。在 **名称** 中输入 `console`，选择保存位置。
4. **构建系统** 选 **Lithe**。这个示例用自带的构建方式就能运行。

![左侧选择 Java，名称填 console，构建系统选 Lithe](/static/screenshots/docs-java-wizard-zh.webp)

5. 点开 **JDK**，选择本机的一套 JDK。示例用 JDK 21。列表为空时，先[添加或安装 JDK](/docs/java-jdk/#添加已安装的-jdk)。
6. 保持勾选 **添加示例代码**，点击 **创建**。

![从 JDK 列表选择 21，保留添加示例代码并点击右下角创建](/static/screenshots/docs-java-choose-zh.webp)

7. 点击 **打开已创建的项目**。在编辑器中找到 `src/Main.java`。第一次使用可能需要等待 Java Support 准备语言服务。

## 运行并查看输出

1. 点击第 2 行 `main` 方法左侧的绿色三角。
2. 选择 **运行 'Main.main()'**。

![第 2 行的绿色三角和菜单第一项运行](/static/screenshots/docs-java-run-zh.webp)

3. 在下方 **运行** 窗口找到 `Hello, World!`。
4. 把第 3 行引号里的内容改成自己的名字并保存，再点右上角 **Main.main()** 旁边的绿色三角。检查输出有没有变化。

![右上角再次运行 Main.main()，在下方查看打印结果](/static/screenshots/docs-java-output-zh.webp)

从项目树的 **临时文件和控制台 → 控制台** 打开历史记录可以回看之前的输出。要执行改过的代码，请重新运行。

## 在打印前暂停

1. 点击第 3 行 `System.out.println` 的行号区域，确认出现红点。
2. 点击第 2 行的绿色三角，这次选择 **调试 'Main.main()'**。
3. 等第 3 行高亮，在下方 **调试** 窗口查看 `Main.main(String[])` 和局部变量。

![第 3 行的红色断点、下方的调用栈和局部变量](/static/screenshots/docs-java-debug-zh.webp)

4. 点击调试工具栏的继续按钮，程序会打印消息并退出。再次点击红点可以删除断点。想在这里看到变量值，可以试试[带参数调试](/docs/java-run/#用相同参数调试)。

## 构建项目并重跑失败的测试

上面的 `console` 没有测试。这里使用含 JUnit 的项目。没有测试类时，可以先[给模块添加 JUnit 和测试类](/docs/java-project/#给-maven-或-gradle-模块添加依赖)。

<details>
<summary>展开示例代码，亲手重现这次失败</summary>

在练习项目中创建 `src/test/java/org/example/PriceTest.java`，粘贴下面的代码。保留已有项目中自己的测试文件。这个例子里有一个正常用例、一个故意算错总价的用例和一个跳过的用例。

```java
package org.example;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class PriceTest {
    @Test
    void twoItems() {
        int price = 21;
        int total = price * 2;
        assertEquals(42, total);
    }

    @Test
    void emptyCart() {
        assertEquals(0, cartTotal());
    }

    static int cartTotal(int... prices) {
        int total = 1;
        for (int price : prices) total += price;
        return total;
    }

    @Test
    void offline() {
        org.junit.jupiter.api.Assumptions.assumeTrue(false, "offline");
    }
}
```

</details>

1. 从右侧打开 **Maven** 或 **Gradle**，运行 [Lifecycle → compile](/docs/java-maven/#编译运行测试和打包) 或 [Tasks → build → classes](/docs/java-gradle/#运行编译测试和打包任务)。
2. 打开 `src/test/java` 下的 `PriceTest.java`，点击类名旁边的绿色三角，选择 **运行 'PriceTest'**。只想测一个方法，可以点方法旁边的三角。

![在 PriceTest 类名左边打开菜单，选择运行整个测试类](/static/screenshots/docs-java-test-menu-zh.webp)

3. 在下方 **测试** 窗口选红色的 `emptyCart`，看右侧的预期值和实际值。图中空购物车预期总价为 `0`，实际为 `1`。
4. 双击失败用例，或点击 `PriceTest.java:17`，回到断言。

![选中失败的 emptyCart，右侧显示预期 0、实际 1 和源码行号](/static/screenshots/docs-java-test-zh.webp)

5. 在图中的示例里，`cartTotal` 一开始把总价设成了 `1`。把初始值改成 `0`，保留原来的断言，保存文件。
6. 右键 `emptyCart`，点 **重新运行**。

![修正 total 初始值后，右键 emptyCart，选择重新运行](/static/screenshots/docs-java-test-fix-zh.webp)

7. 确认这次只运行了 `emptyCart` 并且通过。再从类名旁运行整个类，检查其他测试。

![单独重跑后，测试窗口显示一个通过的 emptyCart](/static/screenshots/docs-java-test-pass-zh.webp)

## 创建框架项目

先安装对应的 [Maven](/docs/java-maven/) 或 [Gradle](/docs/java-gradle/) 插件。首次下载模板和构建依赖需要联网。

### 运行 Spring Boot 服务

1. 在 **新建项目 → Spring Boot** 填写名称 `webdemo`，语言选 **Java**，构建系统选 **Maven**。
2. 把 **Group** 设为 `com.example`，**Artifact** 设为 `webdemo`，核对包名 `com.example.webdemo`。选符合项目要求的 JDK 和 Java 版本，点击 **下一步**。

![Spring Boot 向导中的 Maven、包名、JDK 和下一步](/static/screenshots/docs-java-boot-wizard-zh.webp)

3. 在右侧搜索 `Spring Web`，勾选左侧的 **Spring Web**。右侧 **已选择** 中出现它以后，点 **创建**。向导会从 Spring Initializr 下载项目。

![搜索 Spring Web，左侧勾选，右侧确认并点击创建](/static/screenshots/docs-java-boot-web-zh.webp)

4. 打开创建好的项目。要在浏览器验证响应，在 `src/main/java/com/example/webdemo` 下[新建类](/docs/java-project/) `HelloController`，替换为下面的代码并保存。包名应与应用入口类一致。

```java
package com.example.webdemo;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloController {
    @GetMapping("/hello")
    public String hello() {
        return "Hello, Spring Boot!";
    }
}
```

5. 等导入完成，打开 `WebdemoApplication.java`，点击 `main` 左侧的绿色三角运行。也可以在 **服务** 中找到 **WebdemoApplication**，点击旁边的运行按钮。

![服务窗口列出 WebdemoApplication，右侧有运行按钮](/static/screenshots/docs-java-boot-start-zh.webp)

6. 在 **服务** 中选择应用，等日志出现 `Started WebdemoApplication`。确认端口为 `8080` 后，在浏览器打开 `http://localhost:8080/hello`，应看到 `Hello, Spring Boot!`。

![在服务中选择 Spring Boot 应用，右边显示启动日志，红色方块可停止应用](/static/screenshots/docs-java-boot-zh.webp)

7. 如果端口不同，用日志中的端口。根路径 `/` 返回 404 时，检查是否漏掉了 `/hello`。用完点击红色方块停止服务。要加载 `application-dev.yml`，参见[设置活动配置](/docs/java-run/#设置-spring-boot-的活动配置)。

### 调试 JavaFX 按钮

1. 在 **新建项目 → JavaFX** 中选择构建工具和 JDK 17 或更高版本，填写包名。

![在左边选 JavaFX，核对构建系统、包名和 JDK](/static/screenshots/docs-java-fx-general-zh.webp)

2. 点击 **下一步**。图中勾选了 ControlsFX，运行示例可以不选附加库。点击 **创建**。

![JavaFX 向导的可选库和创建按钮](/static/screenshots/docs-java-fx-zh.webp)

3. 在 `HelloController.onHelloButtonClick` 中设置断点，从 `HelloApplication.java` 的 `main` 启动调试。
4. 在应用窗口输入名字，点击 **Say hello**。程序会停在按钮事件的断点上。

### 在本机 Tomcat 上运行 Web 项目

1. 安装 [Tomcat](/plugins/io.github.lithe-idea.tomcat/)。打开 **设置 → 构建、执行、部署 → 构建工具 → Tomcat**。
2. 在 **Tomcat 安装目录** 选择包含 `bin` 和 `conf` 的目录，核对 **HTTP 端口**，点击 **保存**。

![设置中选择 Tomcat，填写安装目录，核对 HTTP 端口并保存](/static/screenshots/docs-java-tomcat-settings-zh.webp)

3. 在 **新建项目 → Jakarta EE** 选择构建工具和 JDK 11 或更高版本。Tomcat 10.1 选 Jakarta EE 10，Tomcat 9 选 Java EE 8。
4. 创建并打开项目，在 **运行/调试配置** 中选择 **Run on Tomcat** 对应的 Web 模块。在 **服务器** 中核对应用服务器和 HTTP 端口。单独设置的端口会覆盖全局端口。

![服务器页中的应用服务器和 HTTP 端口可以按这份配置单独指定](/static/screenshots/docs-java-tomcat-server-zh.webp)

5. 在 **部署** 中将应用上下文设为 `/shop`，确认并运行。

![Tomcat 的部署页和应用上下文 /shop](/static/screenshots/docs-java-tomcat-zh.webp)

6. 若 HTTP 端口为 `8080`，打开 `http://localhost:8080/shop/`，点击 **Hello Servlet**，应看到 `Hello from the servlet!`。用完在 **服务** 中停止应用。

![从服务查看 Tomcat 启动日志，右上角红色方块可以停止服务](/static/screenshots/docs-java-tomcat-run-zh.webp)

## 找不到绿色三角怎么办？

先检查 **Java Support** 是否启用，再[核对项目 JDK](/docs/java-jdk/)。确认文件在[源码目录](/docs/java-project/)里，等项目导入完成。可以用下面的 `Main.java` 对照入口方法。

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
```

## 相关内容

- [切换项目 JDK](/docs/java-jdk/)
- [选择主类和设置运行参数](/docs/java-run/)
- [调试](/docs/debug/)
- [构建与测试](/docs/build-test/)
