---
title: Run your first Java program
description: Create a Java project with sample code, check the output, pause at a breakpoint, and rerun a failed test.
---

Start with a small program that prints `Hello, World!`. Then pause just before it prints the message to see what the debugger shows.

> [!NOTE]
> This walkthrough uses the preview project wizard. It requires matching versions of Lithe and Java Support. If your version lacks the new controls, see [Run configurations](/docs/run/).

## Create a Java project

1. [Install and enable](/docs/plugins-manage/) [Java Support](/plugins/io.github.lithe-idea.java-support/).
2. On the welcome screen, click **New Project** and select **Java**. You can run this example without Maven or Gradle.
3. Enter `console` under **Name** and choose a location.
4. Select an installed **JDK**. Use JDK 11 or later. JDK 21 is a good starting point.
5. Leave **Add sample code** selected and click **Create**.
6. Click **Open Created Project**. The editor opens `src/Main.java`.

Already have a project? [Open its root folder](/docs/first-project/). Install the Maven plugin for `pom.xml` or the Gradle plugin for `build.gradle` or `build.gradle.kts`. Once the project loads, open a class with a `main` method.

## Run the program

1. Click the green triangle beside `main` on line 2.
2. Choose **Run 'Main.main()'**.
3. Look for `Hello, World!` in the **Run** window at the bottom.
4. Replace the message on line 3 with your name and save the file.
5. Click the green triangle next to **Main.main()** in the top toolbar. Check that the output now shows your name.

Opening an earlier console in the project tree lets you read its output without running the program again.

## Pause before printing

1. Click the line number beside `System.out.println` on line 3. A red dot marks the breakpoint.
2. Click the triangle on line 2 and choose **Debug 'Main.main()'**.
3. When line 3 is highlighted, inspect the `Main.main(String[])` frame and local variables in the **Debug** window.
4. Resume execution. The program prints the message and exits. Click the red dot again to remove the breakpoint.

## Build a project and rerun a failed test

Use a project that already contains tests. The sample above has none.

If your project uses Maven profiles, expand **Maven → Profiles**, select the profiles you need, then click **Refresh**. Until you refresh, the project keeps using the previous modules and dependencies.

1. Open **Maven** or **Gradle** on the right. Run **Lifecycle → compile** for Maven or the **classes** task for Gradle.
2. Open a test class and click the green triangle beside the class to run its tests.
3. Select a failed test in the test results. Compare the expected and actual values.
4. Follow the file and line number to inspect the code and assertion.
5. Save your fix and click **Run this test again**. Once it passes, run the full suite.

## Create a framework project

Install the matching Maven or Gradle plugin first. The first build needs a network connection to download dependencies.

### Start a Spring Boot service

1. Under **New Project → Spring Boot**, choose a build tool and JDK, then enter a project name and package.
2. Click **Next**, select dependencies and click **Create**. The wizard downloads the project from Spring Initializr.
3. Once the project imports, run the application’s `main` method.
4. Select the application in **Services** to read its startup log. Click the red square to stop it.

### Debug a JavaFX button

1. Select **New Project → JavaFX**. Choose a build tool and JDK 17 or later and enter a package name.
2. Click **Next** and then **Create**. The example works without extra libraries.
3. Set a breakpoint in `HelloController.onHelloButtonClick` and debug `main` in `HelloApplication.java`.
4. Enter a name in the application window and click **Say hello**. The debugger pauses in the button handler.

### Run a web project on local Tomcat

1. Install the Tomcat plugin and point it to your local Tomcat installation in settings.
2. Under **New Project → Jakarta EE**, choose a build tool and JDK 11 or later. Use Jakarta EE 10 with Tomcat 10.1 or Java EE 8 with Tomcat 9.
3. Open the generated project and select its **Run on Tomcat** configuration.
4. On the deployment tab, set the application context to `/shop` and run the configuration. If the HTTP port is `8080`, open `http://localhost:8080/shop/` and click **Hello Servlet** to check the response.

## What if the green triangle is missing?

Check that Java Support is enabled. Right-click the project root and check the JDK under **Project Structure → Project**. Make sure the class contains a complete entry point like this one.

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
```

## Related topics

- [Run configurations](/docs/run/)
- [Debugging](/docs/debug/)
- [Build and test](/docs/build-test/)
