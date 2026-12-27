---
title: Change the project JDK
description: Switch one project to a different JDK, add a local installation and check which Java runs your code.
---

To change one project, open the gear menu and choose **Project Structure → Project**. Pick a **JDK** under **Project SDK**. To launch just one application with a different runtime, [set its JRE](/docs/java-run/#change-the-jre-for-one-configuration).

> [!NOTE]
> These screenshots show a preview build. Open the project and enable [Java Support](/plugins/io.github.lithe-idea.java-support/). If the menu has no **Project Structure** entry, [use Toolchains](#switch-versions-in-toolchains).

## Switch a project from JDK 21 to 17

This example uses a project that requires Java 17. Check your project's README and build files for the version it needs.

1. Click the gear at the top right of the workbench.
2. Choose **Project Structure**.

![The gear menu with Settings and Project Structure](/static/screenshots/docs-java-gear-en.webp)

3. Select **Project** on the left.
4. Open the **JDK** list under **Project SDK**. Here, **Inherit (global default · 21.0.11)** means that this project follows the global selection.

![The Project page shows the inherited JDK and the path to its installation](/static/screenshots/docs-java-jdk-project-en.webp)

5. Choose the version your project needs, here `17.0.18`. Check the path if two rows have the same version. If yours is missing, [add an installation](#add-an-installed-jdk) or [download one](#download-a-jdk).

![Choose JDK 17.0.18 or use the first row to restore inheritance](/static/screenshots/docs-java-jdk-list-en.webp)

6. Check the path under the field and click **Apply**.
7. Click **OK** to close the window.

![The new JDK selection is pending until you click Apply](/static/screenshots/docs-java-jdk-apply-en.webp)

Reopen **Project Structure → Project**. You should still see `17.0.18`. Stop any running instance and launch it again to [check the active runtime](#check-which-java-runs-the-application).

## Add an installed JDK

1. Under **Project Structure → Project**, click **+ Add Installation Directory…**.
2. Select the directory containing `bin`. Check for both `java` and `javac` inside `bin`, or `java.exe` and `javac.exe` on Windows.
3. Confirm the new entry's version and path and click **Apply**.

| System | Example installation directory |
| --- | --- |
| Windows | `C:\Java\jdk-21` |
| macOS | `/Library/Java/JavaVirtualMachines/jdk-21.jdk/Contents/Home` |
| Linux | `/opt/jdk-21` |

If you selected `bin`, go up one level. If the installation has no `javac`, choose a full JDK that includes the compiler.

## Download a JDK

If **Download JDK…** is available, you can install a JDK in Lithe. The list depends on the platform, CPU and plugin version.

1. In **Project Structure → Project**, click **Download JDK…**.
2. Choose a **Version** and **Vendor** compatible with your project.

![Choose the version, vendor and location before downloading a JDK](/static/screenshots/docs-java-jdk-download-en.webp)

3. Open the **Location** list. **Managed with the plugin** removes the JDK when you remove the plugin. To keep it independently, click **Browse…** and choose a new or empty directory outside the project and the Lithe installation.

![Select Managed with the plugin in Location or click Browse to choose a directory](/static/screenshots/docs-java-jdk-location-en.webp)

4. Check the download source and click **Download**.
5. After the version check, confirm the new entry in **JDK** and click **Apply**.

## Switch versions in Toolchains

This view also shows the executable and where the selection came from.

1. Open **Settings… → Build, Execution, Deployment → Toolchains**.
2. Choose **Current Project** and check the project name.
3. Select **JDK** and choose a version under **This Project Uses**.
4. Click **Apply**. Check the executable path and version under **In Effect**.

![Current Project and JDK selected, with the active installation and alternatives on the right](/static/screenshots/docs-java-jdk-toolchains-en.webp)

## Change the global default

1. In **Project Structure**, select **SDKs** under **Platform Settings**. You can also select **Global defaults** in **Toolchains**.
2. Choose the default JDK and click **Apply**.

![Change the default JDK on the SDKs page](/static/screenshots/docs-java-jdk-global-en.webp)

Projects with their own selection keep it. To follow the default again, choose **Inherit** at the top of the project's JDK list and click **Apply**.

## Check which Java runs the application

1. Temporarily add these two lines inside `main` and save the file.

```java
System.out.println(System.getProperty("java.version"));
System.out.println(System.getProperty("java.home"));
```

2. Choose the application in the toolbar and click the green triangle.
3. Check the version and directory in **Run**. Remove the two lines when you're done.

This reports the JVM running your application. To check the build, see **Runtime** in [Maven workspace options](/docs/java-maven/#set-the-user-settings-file-and-local-repository) or [check Gradle's Java settings](/docs/java-gradle/#check-which-java-gradle-uses).

## Common questions

### Why does the application still print the old version?

Choose **Edit Configuration…** and check the **JRE** in your **Application** configuration. Select **Project SDK**, save and run again. A terminal's `java -version` reports the shell environment, which may have a different default.

### Why is Java Support preparing JDK 25 for a Java 17 project?

Recent versions prepare Eclipse JDT Language Server and its runtime for completion, diagnostics and navigation. The server can run on JDK 25 while your project uses 17. Allow setup to finish before checking completion. If you have an older plugin that requires manual setup, follow its version-specific installation instructions.

### What does “release version 21 not supported” mean?

Check the JDK used by the build. JDK 17 cannot compile for Java 21. Choose a suitable project JDK and reload the build before trying again. An application JRE override only affects launches.

## Related

- [Java basics and common tasks](/docs/java/)
- [Configure Maven and its local repository](/docs/java-maven/)
- [Import and build a Gradle project](/docs/java-gradle/)
- [Choose a main class and pass arguments](/docs/java-run/)
