---
title: Configure Maven and its local repository
description: Choose the Maven executable, use a custom settings.xml, change the local repository, switch profiles and build an artifact.
---

Set the **Maven executable** in **Settings → Build, Execution, Deployment → Build Tools → Maven**. For mirrors, a private repository or a different cache, use [Maven workspace options](#set-the-user-settings-file-and-local-repository). Already set up? Jump to [profiles](#switch-maven-profiles) or [building and testing](#compile-test-and-package).

> [!NOTE]
> The screenshots show a preview build. [Install and enable](/docs/plugins-manage/) [Maven](/plugins/io.github.lithe-idea.maven-build/) for builds and [Java Support](/plugins/io.github.lithe-idea.java-support/) for completion, running and debugging. Choose a [project JDK](/docs/java-jdk/) compatible with your build.

![Search for Maven in Marketplace, check the plugin name and click Install](/static/screenshots/docs-java-maven-store-en.webp)

## Open an existing pom.xml

Find the outermost `pom.xml` for the project. In a multi-module build, start with the POM that lists the modules.

1. On the welcome screen, click the arrow beside **Open**.
2. Choose **Open Project File…**.

![The Open menu offers a project file picker](/static/screenshots/docs-java-open-menu-en.webp)

3. Select the root `pom.xml`.
4. If asked whether to open the file or the project, choose **Open as Project**.

![Open the folder containing pom.xml as a project](/static/screenshots/docs-java-open-maven-en.webp)

You can also [open the root directory](/docs/first-project/). Allow build scripts to run only if you trust their source. Maven may need network access to fetch dependencies. Click the blue **m** on the right. Once you see the project name and **Lifecycle**, try [compiling](#compile-test-and-package).

## Choose the Maven executable

If the project includes `mvnw` and `.mvn/wrapper/maven-wrapper.properties`, leaving **Maven executable** blank usually gives you the team's chosen version. To pin a local installation, follow these steps.

1. Click the gear at the top right and choose **Settings…**.

![Settings is the first item on the gear menu](/static/screenshots/docs-java-gear-en.webp)

2. Expand **Build, Execution, Deployment → Build Tools** and select **Maven**.
3. Under **Plugin settings**, select **Project** for this project or **Global** for a shared default. Select the scope before editing.

![The scope menu on the Maven settings page lists Global and Project](/static/screenshots/docs-java-maven-scope-en.webp)

4. Click **Browse…** beside **Maven executable**. Select the program or type its full path. This example uses Homebrew's `/opt/homebrew/bin/mvn`.
5. Click **Save** at the top right of **Plugin settings**.

![Enter the path to mvn and use the Save button above the field](/static/screenshots/docs-java-maven-path-en.webp)

| Platform | Example executable path |
| --- | --- |
| Windows | `C:\Tools\apache-maven\bin\mvn.cmd` |
| macOS | `/opt/homebrew/bin/mvn` |
| Linux | `/opt/apache-maven/bin/mvn` |

Select the executable inside `bin`. The installation directory, `settings.xml` and `.m2/repository` belong in other fields.

**Switch back to the Wrapper.** An explicit path takes precedence, even when the executable is missing. In the scope you edited, click **Reset** on that row and **Save**. Check for a global override too. With no path set, Lithe checks the project Wrapper, then `MAVEN_HOME`, then `mvn` on `PATH`.

## Set the user settings file and local repository

To use a team-provided `settings.xml` for one workspace, override the file in the Maven tool window. Leave the repository override off to keep Maven's usual cache.

1. Click **Maven** on the right.
2. On the row for the correct project, click the gear labelled **Maven workspace options**.

![The blue m opens Maven and the gear on the project row opens workspace options](/static/screenshots/docs-java-maven-gear-en.webp)

3. Scroll down in the dialog to **User settings file (settings.xml)**.
4. Check **Override** on that row and select your existing XML file.
5. To change the cache as well, check **Override** under **Local repository directory** and choose a writable directory.
6. Click **Save**.

![Override the file and directory independently. Runtime shows the Maven and Java paths below the options.](/static/screenshots/docs-java-maven-options-en.webp)

| What you have | Where it goes | Maven equivalent |
| --- | --- | --- |
| XML with mirrors, proxy or private server settings | **User settings file (settings.xml)**, e.g. `D:\maven\settings.xml` | `-s` |
| A directory for downloaded artifacts | **Local repository directory**, e.g. `D:\maven\repository` | `-Dmaven.repo.local` |
| The project's build definition | Edit `pom.xml` in the project | Part of the project |

Click **Reload** on the project row. Reopen the dialog to check the saved paths and the Maven and Java entries under **Runtime**. To undo an override, clear its checkbox and save.

> [!TIP]
> With an empty repository, turn **Offline** off before compiling. Check for newly downloaded files in the chosen directory. Redact credentials and tokens before sharing logs or screenshots.

### Create a settings.xml file from a mirror URL

The default repository works without a user settings file. Maven usually looks for `%USERPROFILE%\.m2\settings.xml` on Windows or `~/.m2/settings.xml` on macOS and Linux. If you already have a settings file, edit a copy and preserve the existing configuration.

If your team provides a mirror for Maven Central, create a separate `settings.xml`. Replace the entire example URL with your team's Maven repository URL. The value `central` limits this rule to Maven Central.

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

Select this file under **User settings file** above. Click **Save**, then **Reload**, and run `compile`. Look for the repository URL or `team-central` in the download log. There may be no downloads if all dependencies are already cached.

## Compile, test and package

1. Expand the project and then **Lifecycle** in the Maven window.
2. Double-click **compile** or click its green triangle.

![Run the compile phase under Lifecycle](/static/screenshots/docs-java-maven-compile-en.webp)

3. Select this `compile` run in **Run**. Look for `BUILD SUCCESS` near the end.

![The Maven compile log ends with BUILD SUCCESS](/static/screenshots/docs-java-maven-success-en.webp)

Choose the phase that matches your goal. Maven runs the preceding phases in the same lifecycle automatically.

| Goal | Double-click | Check |
| --- | --- | --- |
| Compile application code | **compile** | Typically writes to `target/classes` |
| Run unit tests | **test** | Check test and failure counts. [Rerun a failed test](/docs/java/#build-a-project-and-rerun-a-failed-test) from the Tests window. |
| Build a JAR or WAR | **package** | Look in the module's `target` directory. The file type depends on the project. |
| Use this version in another local build | **install** | Look for the version in the local repository. |

## Switch Maven profiles

1. Expand **Profiles** and check an entry such as `dev`. The available profiles depend on the build. A project without profiles might omit this group.
2. Click **Reload** on the project row. Wait for sync to finish.
3. Check for the expected modules or dependencies before running another build.

![The dev profile is selected. Use the circular arrow on the project row to reload.](/static/screenshots/docs-java-maven-profile-en.webp)

Until you reload, the project still shows the previous modules and dependencies. Maven profiles change the build. To load `application-dev.yml` at startup, [set a Spring Boot profile](/docs/java-run/#set-active-spring-boot-profiles).

## Create a Maven project

1. On the welcome screen, click **New Project** and select **Java** on the left.
2. Enter the name and location.
3. Select **Maven** as the build system.
4. Choose the **JDK** and the target Java release. For example, use JDK 21 to compile for Java 17. The compiler must support your target release.
5. Leave **Add sample code** selected and click **Create**.

![Select Java on the left, then Maven, the JDK and the target release on the right](/static/screenshots/docs-java-maven-new-en.webp)

Open the generated project, check for `pom.xml` at the root and run **compile**.

## Common questions

### Why is the Maven tool window missing?

Check that the plugin is enabled and that you opened the folder containing `pom.xml`. If you selected **Open as File**, reopen it as a project. In an existing build window, use **Detect build systems again** or **Add Build Project…** to select a missing `pom.xml`.

### Why does the command line work while the IDE cannot resolve dependencies?

Compare **Runtime** with the Maven and JDK versions in your shell. Check whether the command line passes `-s`, `-P` or `-Dmaven.repo.local` and whether **Offline** is on. For a private server returning `401` or `403`, check the selected settings file and your access rights. Keep passwords out of `pom.xml`.

### Why did the build succeed without running tests?

**compile** compiles the application sources. Turn **Skip Tests** off and double-click **test**. **Skip Tests** passes `-DskipTests`, which still compiles test sources. If the log reports zero tests, check the source directory and test plugin configuration.

Both options are on in the screenshot. To download dependencies and run tests, clear **Offline** and **Skip Tests**, then click **Save**.

![Offline and Skip Tests near the bottom of Maven workspace options](/static/screenshots/docs-java-maven-flags-en.webp)

## Related

- [Change the project JDK](/docs/java-jdk/)
- [Packages, classes and dependencies](/docs/java-project/)
- [Choose a main class and pass arguments](/docs/java-run/)
- [Build and test](/docs/build-test/)
