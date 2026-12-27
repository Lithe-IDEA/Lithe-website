---
title: Java basics and common tasks
description: Find Java settings, create and run a project, pause at a breakpoint and rerun a failed test.
---

New to Java? [Create a project](#create-a-java-project) and run it until you see `Hello, World!`. For an existing project, pick a task below. Click a screenshot to enlarge it and press <kbd>Esc</kbd> to return.

| Goal | Where to start |
| --- | --- |
| Switch JDKs or change the default | [Gear → Project Structure → Project](/docs/java-jdk/) · [Add an installed JDK](/docs/java-jdk/#add-an-installed-jdk) · [Download a JDK](/docs/java-jdk/#download-a-jdk) · [Global default](/docs/java-jdk/#change-the-global-default) |
| Set up Maven | [Choose mvn](/docs/java-maven/#choose-the-maven-executable) · [Set up settings.xml and the local repository](/docs/java-maven/#set-the-user-settings-file-and-local-repository) · [Add a mirror](/docs/java-maven/#create-a-settingsxml-file-from-a-mirror-url) · [Switch profiles](/docs/java-maven/#switch-maven-profiles) |
| Import an existing build | [Open a POM](/docs/java-maven/) · [Open a Gradle build](/docs/java-gradle/) · [Change the Gradle cache directory](/docs/java-gradle/#change-the-cache-directory-or-turn-off-offline-mode) |
| Write code and add libraries | [Create packages and classes](/docs/java-project/) · [Find usages and rename](/docs/java-project/#find-a-class-follow-a-call-or-rename-a-symbol) · [Reformat and organize imports](/docs/java-project/#reformat-code-and-organize-imports) · [Add JUnit](/docs/java-project/#add-a-maven-or-gradle-dependency) · [Add a local JAR](/docs/java-project/#add-a-local-jar) |
| Set launch options | [Pick a main class and module](/docs/java-run/) · [Override the JRE](/docs/java-run/#change-the-jre-for-one-configuration) · [Set VM options, arguments, working directory and environment](/docs/java-run/#pass-arguments-and-environment-variables) |
| Debug, test or package | [Breakpoints](#pause-before-printing) · [Rerun a test](#build-a-project-and-rerun-a-failed-test) · [Package with Maven](/docs/java-maven/#compile-test-and-package) · [Build with Gradle](/docs/java-gradle/#compile-test-and-package-java-code) |
| Build an application | [Spring Boot](#start-a-spring-boot-service) · [Spring profiles](/docs/java-run/#set-active-spring-boot-profiles) · [JavaFX](#debug-a-javafx-button) · [Tomcat](#run-a-web-project-on-local-tomcat) |

> [!NOTE]
> The screenshots show a preview build. The new wizard needs matching versions of Lithe and its plugins. If **Project Structure** is missing, try [Toolchains](/docs/java-jdk/#switch-versions-in-toolchains). Without the new wizard you can [open a project folder](/docs/first-project/) and [configure a run target](/docs/run/).

## Create a Java project

1. Open **Settings → Plugins → Marketplace** and search for `Java Support`. Select [Java Support](/plugins/io.github.lithe-idea.java-support/) and click **Install**. If you already have it, check that it's enabled under **Installed**.

![Search for Java Support in Marketplace, select the first result and click Install in the upper right](/static/screenshots/docs-java-store-en.webp)

2. Return to the welcome screen and click **New Project**.

![New Project in the top right of the welcome screen](/static/screenshots/docs-java-welcome-en.webp)

3. Select **Java** on the left. Enter `console` under **Name** and choose where to save it.
4. Choose **Lithe** under **Build System**. The built-in option can run this sample.

![Select Java, name the project console and choose the Lithe build system](/static/screenshots/docs-java-wizard-en.webp)

5. Open the **JDK** list and select an installed JDK. The example uses JDK 21. If the list is empty, [add or install a JDK](/docs/java-jdk/#add-an-installed-jdk).
6. Leave **Add sample code** selected and click **Create**.

![Choose JDK 21, keep Add sample code selected and click Create at the bottom right](/static/screenshots/docs-java-choose-en.webp)

7. Click **Open Created Project** and look for `src/Main.java` in the editor. On first use, allow Java Support time to prepare its language server.

## Run the program

1. Click the green triangle beside `main` on line 2.
2. Choose **Run 'Main.main()'**.

![Open the triangle on line 2 and choose Run at the top of the menu](/static/screenshots/docs-java-run-en.webp)

3. Look for `Hello, World!` in the **Run** window at the bottom.
4. Replace the message on line 3 with your name and save. Click the green triangle next to **Main.main()** in the top toolbar. Check that the output shows your name.

![Run Main.main() again from the toolbar and check the printed line below](/static/screenshots/docs-java-output-en.webp)

Open a console under **Scratches and Consoles → Consoles** in the project tree to review earlier output. Run the program again to execute your edits.

## Pause before printing

1. Click the line number beside `System.out.println` on line 3. A red dot marks the breakpoint.
2. Click the triangle on line 2 and choose **Debug 'Main.main()'**.
3. When line 3 is highlighted, inspect the `Main.main(String[])` frame and local variables in **Debug**.

![Breakpoint on line 3, the Main.main frame and the local variables panel](/static/screenshots/docs-java-debug-en.webp)

4. Resume execution. The program prints the message and exits. Click the red dot again to remove the breakpoint. To see some values here, try [debugging with arguments](/docs/java-run/#debug-with-the-same-arguments).

## Build a project and rerun a failed test

The `console` example has no tests. Use a project with JUnit tests or [add JUnit and a test class](/docs/java-project/#add-a-maven-or-gradle-dependency).

<details>
<summary>Show the example code to reproduce this failure</summary>

In a practice project, create `src/test/java/org/example/PriceTest.java` and paste this code. Keep your own tests intact. This example has one passing test, a deliberate error in the cart total and one skipped test.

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

1. Open **Maven** or **Gradle** on the right and run [Lifecycle → compile](/docs/java-maven/#compile-test-and-package) or [Tasks → build → classes](/docs/java-gradle/#compile-test-and-package-java-code).
2. Open `PriceTest.java` under `src/test/java`. Click the green triangle beside the class and choose **Run 'PriceTest'**. Use the triangle beside a method to run just that test.

![Open the menu next to the PriceTest class and run all its tests](/static/screenshots/docs-java-test-menu-en.webp)

3. Select the red `emptyCart` row in **Tests**. Compare the expected and actual values. The empty cart should total `0` but the example returned `1`.
4. Double-click the failed test or click `PriceTest.java:17` to inspect the assertion.

![Select emptyCart to compare expected 0 with actual 1 and open the source link](/static/screenshots/docs-java-test-en.webp)

5. In the example, `cartTotal` starts at `1`. Change the initial value to `0`, keep the assertion and save.
6. Right-click `emptyCart` and choose **Rerun**.

![After correcting the initial total, right-click emptyCart and choose Rerun](/static/screenshots/docs-java-test-fix-en.webp)

7. Confirm that only `emptyCart` ran and passed. Then run the entire class again to check the other tests.

![The results show one passing test named emptyCart](/static/screenshots/docs-java-test-pass-en.webp)

## Create a framework project

Install the matching [Maven](/docs/java-maven/) or [Gradle](/docs/java-gradle/) plugin. The first download and build require a network connection.

### Start a Spring Boot service

1. Choose **New Project → Spring Boot** and name the project `webdemo`. Select **Java** and **Maven**.
2. Enter `com.example` for **Group** and `webdemo` for **Artifact**. Check that the package is `com.example.webdemo`. Select a JDK and Java version compatible with your project, then click **Next**.

![Maven, package name, JDK and Next in the Spring Boot wizard](/static/screenshots/docs-java-boot-wizard-en.webp)

3. Search for `Spring Web` on the right and check **Spring Web** on the left. Once it appears under **Selected**, click **Create** to download the project from Spring Initializr.

![Search for Spring Web, select the checkbox, check the selection and click Create](/static/screenshots/docs-java-boot-web-en.webp)

4. Open the generated project. To test it in a browser, [create a class](/docs/java-project/) called `HelloController` under `src/main/java/com/example/webdemo`. Replace its contents with the following code and save. Use the same package as the application class.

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

5. Once import finishes, open `WebdemoApplication.java` and run `main` using the green triangle. You can also select **WebdemoApplication** under **Services** and click Run.

![Select WebdemoApplication under Services and use its run button](/static/screenshots/docs-java-boot-start-en.webp)

6. In **Services**, select the application and wait for `Started WebdemoApplication`. If the port is `8080`, open `http://localhost:8080/hello` in a browser and look for `Hello, Spring Boot!`.

![Select the Spring Boot application to see its log and the red stop button](/static/screenshots/docs-java-boot-service-en.webp)

7. Use the port from the log if it differs. If `/` returns 404, check the `/hello` path. Click the red square to stop the service. To load `application-dev.yml`, see [Set active Spring Boot profiles](/docs/java-run/#set-active-spring-boot-profiles).

### Debug a JavaFX button

1. Select **New Project → JavaFX**. Choose a build tool and JDK 17 or later and enter a package name.

![Select JavaFX on the left, then check the build system, package and JDK](/static/screenshots/docs-java-fx-general-en.webp)

2. Click **Next** and then **Create**. The screenshot includes ControlsFX. The example also works without extra libraries.

![Optional libraries and the Create button in the JavaFX wizard](/static/screenshots/docs-java-fx-en.webp)

3. Set a breakpoint in `HelloController.onHelloButtonClick` and debug `main` in `HelloApplication.java`.
4. Enter a name in the application window and click **Say hello**. The debugger pauses in the button handler.

### Run a web project on local Tomcat

1. Install [Tomcat](/plugins/io.github.lithe-idea.tomcat/) and open **Settings → Build, Execution, Deployment → Build Tools → Tomcat**.
2. Select the Tomcat installation directory containing `bin` and `conf`. Check the HTTP port and click **Save**.

![Select Tomcat in Settings, choose the installation directory, check the HTTP port and save](/static/screenshots/docs-java-tomcat-settings-en.webp)

3. Under **New Project → Jakarta EE**, choose a build tool and JDK 11 or later. Use Jakarta EE 10 with Tomcat 10.1 or Java EE 8 with Tomcat 9.
4. Open the generated project and select its **Run on Tomcat** configuration. On **Server**, check the application server and HTTP port. A port set here overrides the global value.

![The Server tab can override the application server and HTTP port for this configuration](/static/screenshots/docs-java-tomcat-server-en.webp)

5. On the **Deployment** tab, set the application context to `/shop` and run the configuration.

![Set the Tomcat application context to /shop on the Deployment tab](/static/screenshots/docs-java-tomcat-en.webp)

6. If the HTTP port is `8080`, open `http://localhost:8080/shop/` and click **Hello Servlet** and look for `Hello from the servlet!`. Stop the application in **Services** when finished.

![View Tomcat startup output in Services and stop the server using the red square](/static/screenshots/docs-java-tomcat-run-en.webp)

## What if the green triangle is missing?

Check that **Java Support** is enabled and [verify the project JDK](/docs/java-jdk/). Open a file in a [source directory](/docs/java-project/) and let the project finish importing. Compare the entry point with this `Main.java`.

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
```

## Related

- [Change the project JDK](/docs/java-jdk/)
- [Choose a main class and pass arguments](/docs/java-run/)
- [Debugging](/docs/debug/)
- [Build and test](/docs/build-test/)
