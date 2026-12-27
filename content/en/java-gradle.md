---
title: Import and build a Gradle project
description: Open a Gradle build, set Gradle User Home, switch offline mode and run Java compilation, test and packaging tasks.
---

If you have a `build.gradle` or `build.gradle.kts` file, look for `settings.gradle` or `settings.gradle.kts` in the same directory or a parent. Opening that root directory usually brings in all subprojects.

> [!NOTE]
> The screenshots show a preview build. Enable [Gradle](/plugins/io.github.lithe-idea.gradle-build/) and [Java Support](/plugins/io.github.lithe-idea.java-support/), then [select the project JDK](/docs/java-jdk/). The plugin supports Gradle 7.6 and later. Choose a Java version compatible with the project's Gradle version.

![Search for Gradle in Marketplace, select the plugin and click Install](/static/screenshots/docs-java-gradle-store-en.webp)

## Open an existing project

1. On the welcome screen, click the arrow beside **Open** and choose **Open Project File…**.

![Open the dropdown beside Open and choose Open Project File](/static/screenshots/docs-java-open-menu-en.webp)

2. Select the root `build.gradle.kts` or `build.gradle`.
3. In **Open File or Project**, choose **Open as Project**.

![Choose Open as Project for build.gradle.kts](/static/screenshots/docs-java-open-gradle-en.webp)

You can also [open the project directory](/docs/first-project/). Import runs build scripts and may download Gradle and dependencies. Only allow this for trusted projects.

4. Click **Gradle** on the right. Wait for **Tasks** under the project name.

![The Gradle tool window lists the imported project and its Tasks group](/static/screenshots/docs-java-gradle-tree-en.webp)

### Find the Gradle installation

Click the gear on the project row to open **Gradle workspace options**. Check **Runtime** near the bottom. Lithe looks for Gradle in this order.

1. The project's Wrapper. Look for `gradlew`, `gradlew.bat` on Windows and `gradle/wrapper/gradle-wrapper.properties`.
2. `bin/gradle` under `GRADLE_HOME`.
3. `gradle` on `PATH`.

With a Wrapper, check `distributionUrl` in `gradle-wrapper.properties` for the chosen distribution. Without a Wrapper, install a compatible Gradle version and make sure Lithe can see the environment variables when it starts.

## Change the cache directory or turn off offline mode

1. Click the gear on the project row in **Gradle**.
2. Click the folder icon beside **Gradle User Home** and select a writable directory such as `D:\GradleCache`. Leave the field empty to use the default.
3. Clear **Offline** for the first build or when adding a dependency.
4. Click **Save**, then **Reload** on the project row.

![Gradle workspace options with Offline, Gradle User Home, Runtime and Save](/static/screenshots/docs-java-gradle-options-en.webp)

**Gradle User Home** holds caches and user configuration. If the field is empty, Gradle uses an absolute `GRADLE_USER_HOME` path when set, or typically `.gradle` in your home directory. `GRADLE_HOME` points to the Gradle installation. The `.gradle` directory at the root of a project belongs to that build.

## Compile, test and package Java code

This example uses a project with Gradle's Java plugin. Your build scripts determine the available tasks.

1. Expand **Tasks → build**, or type `classes` in the filter.
2. Double-click **classes** or click the green triangle beside it.

![Run classes from the build group. The verification group below contains test.](/static/screenshots/docs-java-gradle-classes-en.webp)

3. Select this task in **Run**. Check the log for `BUILD SUCCESSFUL`.

![The Gradle log shows compileJava, classes and BUILD SUCCESSFUL](/static/screenshots/docs-java-gradle-success-en.webp)

| Goal | Under Tasks | Check |
| --- | --- | --- |
| Compile main sources | **build → classes** | Java classes usually appear under `build/classes/java/main` |
| Run tests | **verification → test** | Inspect the results or [open the test window](/docs/build-test/) to check one case |
| Build a JAR | **build → jar** | Look under `build/libs` in the module |
| Build, verify and package | **build → build** | Check the task outcomes and the first failure |

`UP-TO-DATE` means Gradle saw no relevant input or output changes. If several subprojects have a `test` task, run it under the intended subproject. For example, `:app:test` selects the test task in `app`.

## Check which Java Gradle uses

If a version error persists after changing the project JDK, check these settings.

1. Open [Toolchains](/docs/java-jdk/#switch-versions-in-toolchains) and verify the project **JDK** path.
2. Look for `org.gradle.java.home` in `gradle.properties` in Gradle User Home and in the project root. A user-level value takes precedence over the project value and may point to an old installation.
3. In the module's `build.gradle.kts` or `build.gradle`, look for `java.toolchain` or `languageVersion`. A build can select a different JDK for compilation.
4. Save any changes, click **Reload** on the project row and run **classes** again.

If the project offers **help → javaToolchains**, run it to list the JDKs Gradle found. Install a missing version if the build requires it.

## Create a Gradle project

1. Choose **New Project → Java** and enter a name and location.
2. Under **Build System**, select **Gradle**.
3. Under **Gradle DSL**, choose **Kotlin** for `build.gradle.kts` or **Groovy** for `build.gradle`. Both work with Java source code.
4. Select the JDK, leave **Add sample code** selected and click **Create**.

![Choose Java, Gradle and the Kotlin or Groovy build script language](/static/screenshots/docs-java-gradle-new-en.webp)

Open the project and run **classes** after the tasks load. To launch the program, open the class with `main` and click the triangle in the gutter.

## Common questions

### Why are tasks missing or limited to one subproject?

Open the directory containing `settings.gradle` or `settings.gradle.kts`. Clear the task filter and check that the Gradle plugin is enabled. Use **Detect build systems again** if needed.

### Why is a new import still unresolved?

Check that you added the dependency to the module that uses it. Turn **Offline** off, reload and run **classes**. For a failed build, check the first dependency resolution error. After a successful build, allow Java Support to finish importing before checking the editor. See [Add dependencies](/docs/java-project/#add-a-maven-or-gradle-dependency).

## Related

- [Change the project JDK](/docs/java-jdk/)
- [Packages, classes and dependencies](/docs/java-project/)
- [Choose a main class and pass arguments](/docs/java-run/)
- [Build and test](/docs/build-test/)
