---
title: Choose a main class and pass arguments
description: Save a Java launch with a main class, JRE, VM options, program arguments, working directory and environment variables.
---

Click the triangle beside `main` for a quick run. If you often launch with the same arguments, save an **Application** configuration. You can then run or debug it from the toolbar.

> [!NOTE]
> The screenshots show a preview build. Enable [Java Support](/plugins/io.github.lithe-idea.java-support/), open a project and let the import finish. Substitute your own main class, module and arguments when following along in an existing project.

## Create an application configuration

1. Open the list beside the green triangle in the toolbar. It can show **Current File** or the previous launch name.
2. Choose **Edit Configuration…**.

![Open the toolbar list and choose Edit Configuration at the bottom](/static/screenshots/docs-java-app-menu-en.webp)

3. In **Run/Debug Configurations**, click **+** at the top left.
4. Choose **Application**.

![Click the plus sign and choose Application](/static/screenshots/docs-java-app-add-en.webp)

## Pick a main class and module

1. Click **…** beside **Main class**. The picker works even when the file is closed.

![The ellipsis beside Main class opens the picker](/static/screenshots/docs-java-app-empty-en.webp)

2. Search by class name, module or path. This example has two entry points, `Main` and `Tools`.
3. Select `Main` and press <kbd>Enter</kbd> or click **OK**.

![The main class picker shows Main and Tools with their source paths](/static/screenshots/docs-java-app-picker-en.webp)

4. Check **Use classpath of module**. If several modules have a class with the same name, confirm the intended module.
5. Give the configuration a **Name**, such as `Main`. Click **OK** to save if you have no other options to set.

For a class in a package, use the fully qualified name, such as `org.example.Main`. A file path such as `src/org/example/Main.java` won't work. Pick the class again after moving or renaming it or changing modules.

## Change the JRE for one configuration

1. Open **JRE**. **Project SDK** follows the [project JDK](/docs/java-jdk/).
2. To override it, pick another installation. Here the project uses JDK 17 and this configuration uses 21.

![The project SDK is 17. Selecting 21.0.11 changes this launch only.](/static/screenshots/docs-java-app-jre-en.webp)

3. Click **OK**. This configuration now runs and debugs on the selected version. Compilation continues to use the project JDK.

For `UnsupportedClassVersionError`, check whether the selected JRE is older than the compilation target. To undo the override, choose **Project SDK** again.

## Pass arguments and environment variables

Use the `console` project from [Java basics and common tasks](/docs/java/) to check what reaches your program. This example uses JDK 11 or later.

1. Right-click the `console` root and choose **New → New Directory…**. Create `config` next to `src`.
2. Save the following code in the practice project's `src/Main.java`.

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

3. Choose **Edit Configuration…** and select **Main**.
4. Fill in these three fields. Keep the double quotes to pass a value containing spaces as a single argument.

| Field | Value | Where to read it |
| --- | --- | --- |
| **VM options** | `"-Dmode=two words"` | `System.getProperty("mode")` |
| **Program arguments** | `one "two words"` | `args[0]` is `one` and `args[1]` is `two words` |
| **Working directory** | `config` | Relative to the project root. The program now resolves relative paths from `config`. |

5. Under **Environment variables**, click **+ Add variable**. Enter `RUN_SAMPLE` on the left and `from-env` on the right.
6. Click **OK** to save.

![Enter VM options, program arguments and working directory on separate rows. The environment variable has separate name and value fields.](/static/screenshots/docs-java-app-form-en.webp)

7. Select **Main** in the toolbar and click the green triangle beside it.

![Run Main from the toolbar and compare VM, args, env, cwd and jdk in the console](/static/screenshots/docs-java-app-result-en.webp)

Look for this line. The last value depends on the selected **JRE**.

```text
VM=two words args=one,two words env=from-env cwd=config jdk=21.0.11
```

If you see `VM=null`, move `-Dmode` to **VM options**. For `env=null`, check the exact spelling and case of the variable name. If the old output persists, check which configuration is selected in the toolbar.

> [!TIP]
> Select **Store as project file** only when you want to share a configuration. Remove passwords and tokens before committing it. Anyone missing the chosen JRE version will need to select one locally.

## Debug with the same arguments

1. Set a breakpoint beside `System.out.println` on line 6 of this example.
2. Keep **Main** selected and click the debug button beside the green triangle.
3. When execution pauses, expand `args` under **Variables** and inspect `vm` and `env`.

![Execution paused at the print statement with args, vm and env in Variables](/static/screenshots/docs-java-app-debug-en.webp)

Resume to print the line and exit. Click the red dot again to remove the breakpoint.

## Set active Spring Boot profiles

For an application with files such as `application-dev.yml`, save the profile names in the Spring Boot run configuration.

1. Open the imported Spring Boot project and choose **Edit Configuration…**.
2. Under **Spring Boot**, select the application, for example **WebdemoApplication**.
3. Enter `dev` in **Active profiles**, or `dev,test` for two profiles. Leave out the `application-` prefix and file extension.

![Active profiles contains dev,test. The Maven Profiles section has separate build settings.](/static/screenshots/docs-java-boot-profiles-en.webp)

4. Click **OK** and restart the application.
5. Select the application in **Services**. Look for the active profiles in its startup log. Stop the service when you're done.

![Choose WebdemoApplication under Services to see its log and stop the process](/static/screenshots/docs-java-boot-service-en.webp)

**Active profiles** sets `SPRING_PROFILES_ACTIVE` for the application. The **Profiles** group lower down controls [Maven build profiles](/docs/java-maven/#switch-maven-profiles) independently.

## Common questions

### Why is Application missing from the add menu?

Check that the full Java Support plugin is enabled. Maven, Gradle and Java Support Lite do not supply this configuration. For older versions, try [running the current file](/docs/run/).

### Why is the main class picker empty?

Allow the language server to finish importing the project. Check that the file is in a source directory and declares `public static void main(String[] args)`. For a Maven or Gradle build, also [check dependency resolution](/docs/java-project/#add-a-maven-or-gradle-dependency).

## Related

- [Java basics and common tasks](/docs/java/)
- [Change the project JDK](/docs/java-jdk/)
- [Run configurations](/docs/run/)
- [Debugging](/docs/debug/)
