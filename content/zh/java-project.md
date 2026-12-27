---
title: 创建包和类，管理依赖
description: 新建包和主类，查找引用，添加 JUnit 或本地 JAR，排查导入标红。
---

想写第一个带包名的类，可以直接在源码目录新建 `org.example.Main`。Lithe 会创建对应的子目录和 `Main.java`。已有项目缺少库时，先看它用的是 [Maven 或 Gradle](#给-maven-或-gradle-模块添加依赖)，还是[本地 JAR](#添加本地-jar)。

> [!NOTE]
> 截图来自开发预览版。先启用 [Java Support](/plugins/io.github.lithe-idea.java-support/)，打开项目并[选好 JDK](/docs/java-jdk/)。图中的普通 Java 项目叫 `inventory`。

## 创建带 main 方法的类

1. 在左侧 **项目** 中找到源码目录。普通 Java 示例用 `src`，Maven 和 Gradle 的常规布局用模块下的 `src/main/java`。测试类放在 `src/test/java`。
2. 右键源码目录，选 **新增 → Java 类**。

![右键 src，展开新增，子菜单第一项是 Java 类，第二项是包](/static/screenshots/docs-java-class-menu-zh.webp)

3. 输入 `org.example.Main`，不用写 `.java`。
4. 选择 **包含 main() 的类**，点击 **创建**。只想定义一个普通类就选 **类**。

![在新建 Java 类窗口输入 org.example.Main，选择包含 main() 的类，再点创建](/static/screenshots/docs-java-class-new-zh.webp)

5. 在项目树找到 `src/org/example/Main.java`。文件开头应当是 `package org.example;`。
6. 点击 `main` 左边的绿色三角，选择 **运行**，在下方查看 `Hello, World!`。有多个入口时，可以[指定主类和模块](/docs/java-run/#选择主类和模块)。

![项目树中出现 org.example 下的 Main.java，编辑器生成了包名、main 方法和打印语句](/static/screenshots/docs-java-class-created-zh.webp)

## 单独新建包

1. 右键源码目录，选 **新增 → 包**。
2. 输入 `org.example.service`，点击 **创建**。

![新建包的输入框中填写 org.example.service](/static/screenshots/docs-java-package-new-zh.webp)

3. 右键新建的 `service` 目录，选 **新增 → Java 类**，这次只输入 `OrderService`。
4. 确认第一行是 `package org.example.service;`。如果包名重复，检查是否在已有包下又输入了完整包名。

多个目录连成一行时，在项目树顶部打开 **视图选项**，取消[压缩中间文件夹](/docs/project-tree/#压缩中间文件夹)。这只影响显示，磁盘上的目录不会改动。

## 找到类、跳转到方法和重命名

| 想做什么 | 从哪里操作 |
| --- | --- |
| 找项目里的类 | 连按两次 <kbd>Shift</kbd>，在 **类型** 输入 `OrderService`。只记得文件名就选 **文件** |
| 找方法或字段 | 连按两次 <kbd>Shift</kbd>，选 **符号**，输入名称 |
| 看调用的方法在哪里定义 | 把光标放到方法名上，右键选 **转到 → 定义**，或按 <kbd>F12</kbd> |
| 看谁调用了这个方法 | 在方法名上按 <kbd>Shift</kbd>+<kbd>F12</kbd> |
| 同时修改声明和引用 | 在符号上按 <kbd>Shift</kbd>+<kbd>F6</kbd>，输入新名字，确认后检查改动 |

这些是默认快捷键，可以在 **设置 → 快捷键** 中修改。**类型** 和 **符号** 搜索的是当前项目。刚打开项目时先等语言服务完成加载。找第三方库的类时，可以从代码里的类名[跳转到定义](/docs/search/)。

### 按类名搜索

下面用测试教程中的 [PriceTest 示例](/docs/java/#构建项目并重跑失败的测试)演示。也可以换成你自己项目里的类。

1. 连按两次 <kbd>Shift</kbd>，切到 **类型**。
2. 输入 `PriceTest`，选中包名匹配的结果，按 <kbd>Enter</kbd> 打开。想按路径找 `PriceTest.java`，切到 **文件**。

![在全局搜索中切到类型，输入 PriceTest 并核对结果](/static/screenshots/docs-java-editor-search-zh.webp)

### 从调用跳到定义，再查看用法

1. 在 `emptyCart()` 中找到 `assertEquals(0, cartTotal());`。
2. 右键点击 `cartTotal`，选择 **转到 → 定义**，或把光标放在方法名上按 <kbd>F12</kbd>。

![在 cartTotal 调用处右键，展开转到，选择定义](/static/screenshots/docs-java-editor-goto-zh.webp)

3. 光标会跳到 `static int cartTotal(int... prices)` 这一行。这里可以看出空购物车为什么会返回 1。

![跳转后光标位于第 20 行 cartTotal 的声明，第 17 行是调用处](/static/screenshots/docs-java-editor-method-zh.webp)

4. 右键方法名，选择 **查找用法**，或按 <kbd>Shift</kbd>+<kbd>F12</kbd>。在下方结果里单击第 17 行可以预览调用，双击它就能回到断言。

![用法列表中可以找到 PriceTest.java 里的调用位置](/static/screenshots/docs-java-editor-uses-zh.webp)

### 同时修改方法名和调用处

1. 在 `cartTotal` 上右键，选 **重命名符号**。同一个菜单里还有 **查找用法** 和 **格式化代码**。

![方法名的右键菜单中有查找用法、重命名符号和格式化代码](/static/screenshots/docs-java-editor-menu-zh.webp)

2. 输入 `sumPrices`，点击 **重命名**。

![重命名符号窗口中输入 sumPrices，右下角点击重命名](/static/screenshots/docs-java-editor-rename-zh.webp)

3. 核对方法声明和 `emptyCart()` 中的调用都已变成 `sumPrices`。保存并重新运行测试。如果还没修正示例中的初始值，重命名后测试仍会失败，按[重跑失败用例](/docs/java/#构建项目并重跑失败的测试)里的步骤继续。

![声明和断言里的调用都变成了 sumPrices](/static/screenshots/docs-java-editor-renamed-zh.webp)

## 格式化代码和整理导入

- **调整缩进和空格**。在文件中右键选择 **格式化代码**。要只整理一段，先选中代码，在选区内右键操作。选区格式化需要语言服务支持。
- **整理 import**。在 Java 文件中右键选择 **代码 → 整理导入…**。如果出现多个候选类，核对完整包名后再选。
- **修复某处报错**。把光标放在标红的名称上，右键选择 **代码 → 快速修复…**，查看语言服务提供的操作。

![在代码子菜单中，快速修复处理光标所在位置的问题，整理导入处理文件里的 import](/static/screenshots/docs-java-editor-code-zh.webp)

检查改动并保存。找不到可导入的类时，先确认对应的库已加到当前模块，再重新加载项目。

## 给 Maven 或 Gradle 模块添加依赖

下面给测试代码加 JUnit Jupiter。先找到包含测试文件的模块，只按它使用的构建工具操作。已有 JUnit 的项目可以[直接验证](#验证依赖能否使用)。如果父工程、BOM 或版本目录已经管理版本，沿用项目的配置。

### Maven 项目

1. 打开模块的 `pom.xml`，找到 `<project>` 下的 `<dependencies>`。没有就先建一对 `<dependencies></dependencies>`。
2. 在里面加入下面的依赖。`test` 表示只有测试代码能使用它。

```xml
<dependency>
    <groupId>org.junit.jupiter</groupId>
    <artifactId>junit-jupiter</artifactId>
    <version>5.13.4</version>
    <scope>test</scope>
</dependency>
```

3. 保存文件。在右侧 **Maven** 窗口，将鼠标移到项目名上，点击圆形箭头 **重新加载**。
4. 展开 **依赖**，查看 `org.junit.jupiter:junit-jupiter`，右侧应标有 `test`。

![Maven 项目行上的重新加载按钮和依赖树中的 junit-jupiter 测试依赖](/static/screenshots/docs-java-maven-deps-zh.webp)

### Gradle 项目

1. 打开模块的 `build.gradle.kts` 或 `build.gradle`。下面的项目已应用 `java` 插件，且仓库包含 `mavenCentral()`。
2. 按文件后缀选择写法，把内容并入已有的 `dependencies` 和测试任务中。已有相同配置的行不用重复加。

**Kotlin 脚本**（`build.gradle.kts`）

```kotlin
dependencies {
    testImplementation(platform("org.junit:junit-bom:5.13.4"))
    testImplementation("org.junit.jupiter:junit-jupiter")
    testRuntimeOnly("org.junit.platform:junit-platform-launcher")
}

tasks.test {
    useJUnitPlatform()
}
```

**Groovy 脚本**（`build.gradle`）

```groovy
dependencies {
    testImplementation platform('org.junit:junit-bom:5.13.4')
    testImplementation 'org.junit.jupiter:junit-jupiter'
    testRuntimeOnly 'org.junit.platform:junit-platform-launcher'
}

test {
    useJUnitPlatform()
}
```

3. 保存，在右侧 **Gradle** 窗口的项目行点击 **重新加载**。展开 **Tasks → verification**，找到 **test**。

![Gradle 窗口中展开 Tasks，verification 下有 test 任务](/static/screenshots/docs-java-gradle-classes-zh.webp)

### 验证依赖能否使用

1. 在 `src/test/java` 下创建 `org.example.CartSumTest`，选普通的 **类**。在这个新文件中写入下面的内容。

```java
package org.example;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class CartSumTest {
    @Test
    void emptyCart() {
        int[] prices = {};
        assertEquals(0, java.util.Arrays.stream(prices).sum());
    }
}
```

2. 保存，运行 [Maven 的 test 阶段](/docs/java-maven/#编译运行测试和打包)或 [Gradle 的 test 任务](/docs/java-gradle/#运行编译测试和打包任务)。也可以点击 `CartSumTest` 左侧的绿色三角。
3. 确认结果里有 `emptyCart` 且已通过。构建成功但测试数为 0 时，检查是否跳过测试、Maven Surefire 是否支持 JUnit 5，或 Gradle 是否启用了 `useJUnitPlatform()`。

如果 Gradle 的 **依赖** 节点加载失败，仍可从 **Tasks** 运行 **test**。也可以在项目根目录用项目自带的 `./gradlew test`（Windows 用 `.\gradlew.bat test`）确认能否解析依赖并运行测试。

## 添加本地 JAR

先看 **项目结构 → 模块** 右上角标出的配置文件。Maven 和 Gradle 模块的类路径由构建工具提供，在这里是只读的。下面以有 `.classpath` 的 Eclipse 项目为例。

1. 点击右上角齿轮，打开 **项目结构 → 模块**。
2. 选中要修改的模块，在 **源** 中核对源码文件夹。要查编译输出目录，切换到 **路径**。

![在模块列表选 wtp-demo，源页显示 src，旁边是路径和依赖](/static/screenshots/docs-java-module-source-zh.webp)

3. 切到 **依赖**，点击依赖列表上方的 **＋**，选择 **JAR 或 ZIP…**。
4. 选中本地文件，核对列表后点 **应用**。只给测试使用的库可标为 **仅测试**。

![模块的依赖页，上方是 JRE，下方加号用于添加依赖](/static/screenshots/docs-java-module-jar-zh.webp)

保存会修改模块的 `.classpath`。团队共享项目时，优先选模块内的文件并检查提交的路径。普通 Java 文件夹若显示 `.vscode/settings.json`，可在可编辑的依赖列表中选 **JAR 文件** 或 **JAR 库目录**。

## 为什么 import 还是红色的？

- **只有主代码报错**。示例中的 JUnit 仅供测试使用。把测试移到 `src/test/java`。业务代码需要的其他库要放进对应模块的编译依赖。
- **构建也报错**。从日志找第一条下载或版本错误，核对 [Maven 的镜像和仓库](/docs/java-maven/#指定-settingsxml-和本地仓库)或 [Gradle 的离线模式](/docs/java-gradle/#更改缓存目录或关闭离线模式)。
- **测试通过但编辑器还标红**。检查打开的是项目根目录，等待 Java Support 完成导入，再检查 **项目结构 → 模块** 下的源码目录和依赖。

## 相关内容

- [配置 Maven 和本地仓库](/docs/java-maven/)
- [导入和构建 Gradle 项目](/docs/java-gradle/)
- [构建项目并重跑失败的测试](/docs/java/#构建项目并重跑失败的测试)
- [搜索与跳转](/docs/search/)
