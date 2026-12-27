---
title: Coming from IntelliJ IDEA
description: Import IDEA shortcuts, map common features, and install the Java plugins.
---

Lithe keeps many IntelliJ IDEA names and default keys: Search Everywhere, the Project and Commit tool windows, local history, changelists, and run configurations all have counterparts. This page shows how to import your IDEA shortcuts and which plugins a Java project needs.

## Before you start

Shortcut import handles only explicit, supported actions in the source file. IDEA’s built-in defaults, inherited schemes, conditional rules, and multi-key sequences are not imported.

Java language features, Maven, Gradle, and Tomcat come from plugins and must be installed separately.

## Import IntelliJ IDEA shortcuts

1. Open **Settings → Keymap**.
2. In the **Keymap scheme** card, click **Import from another IDE…**.
3. For **Source format**, choose **IntelliJ IDEA (XML)**.
4. Click **Choose shortcut file…** and select the keymap XML exported from IDEA.
5. Enter a name in **New scheme name**.
6. Check **Shortcut import preview**. The summary reads **Actions to import: _N_ · Rules skipped: _N_ · Conflicts: _N_**, and the list shows what happens to each entry.
7. Click **Create and use scheme**.

The import creates a separate scheme and activates it. Your current scheme and the source file are left unchanged.

Import stops when there are conflicts. Lithe says **Resolve the conflicting shortcuts in the source or current scheme, then choose the file again. No shortcuts will be imported while conflicts remain.** Fix the source or the current scheme, then choose the file again to refresh the preview.

## Map common concepts

| IntelliJ IDEA | Lithe | Notes |
|---|---|---|
| Search Everywhere | **Search Everywhere** | Press <kbd>Shift</kbd> <kbd>Shift</kbd> (<kbd>⇧⇧</kbd> on macOS) |
| Project tool window | **Project** | Project files and Git status |
| Commit tool window | **Commit** | Review, stage, and commit changes |
| Terminal tool window | **Terminal** | Run commands in the project folder |
| Build tool window | **Build** | Build output and build tasks |
| Problems tool window | **Problems** | Compiler and language server problems |
| Run and Debug tool windows | **Run**, **Debug** | Program output while running or debugging |
| Run Configurations | **Run Configuration** | Program arguments, environment variables, and working directory |
| Local History | **Local History** | File snapshots that don’t depend on Git |
| Changelists | **ChangeList** | Group changes in **Commit** |
| Structure tool window | **Structure** | Outline of the current file |
| Find Usages | **References** | Opens when you find usages |

Search results on the **Types** and **Symbols** tabs, navigation, completion, and diagnostics require a language server. For Java, install the plugins below first.

## Work with run configurations

Run configurations correspond to IDEA’s Run/Debug Configurations. Lithe manages them in the **Run/Debug Configurations** dialog.

1. In the title bar, click the button that shows the current file or the selected configuration.
2. Choose **New Run Configuration…** or **Edit Configuration…**.
3. In the **Run/Debug Configurations** dialog, select a configuration and fill in **Program arguments**, **Environment variables**, and **Working directory**.
4. Under **Save to**, choose **This machine (.lithe/run/local.yaml)** or **Project, shared (.lithe/run/configurations.yaml)**.

## Use local history and changelists

**Local History** stores file snapshots without requiring Git. Right-click a file in the editor or project tree, choose **Show Local History**, then review a snapshot and restore the file.

**ChangeList** groups uncommitted changes by purpose. In the **Commit** tool window you can:

- Choose the active changelist from the selector at the top of the **Commit** tool window.
- Click **New ChangeList**.
- Right-click a change and choose **Move to ChangeList**.
- Rename or delete a custom list with **Rename ChangeList** or **Delete ChangeList**.

> [!NOTE]
> IDEA-aligned Git status colors apply to the default theme on Windows: modified and renamed are blue, added is green, deleted is gray, and untracked is warm red. The macOS project tree uses a different palette, so colors may not match IDEA exactly.

## Install the Java plugins

Open **Settings → Plugins**, search for the plugin name, and install it. Java projects usually need these:

| Purpose | Plugin | Requirements |
|---|---|---|
| Java completion, navigation, run, and debug | [Java Support](/plugins/io.github.lithe-idea.java-support/) | Recent versions provision the language server. [Choose a project JDK](/docs/java-jdk/) separately |
| Java navigation and document outline only | [Java Support Lite](/plugins/io.github.lithe-idea.java-navigation/) | No JDT LS, with a smaller memory footprint |
| Maven builds, tests, and dependency trees | [Maven](/plugins/io.github.lithe-idea.maven-build/) | Java features come from Java Support |
| Gradle builds, tests, and dependency trees | [Gradle](/plugins/io.github.lithe-idea.gradle-build/) | Gradle 7.6 or later and a compatible Java |
| Tomcat support | [Tomcat](/plugins/io.github.lithe-idea.tomcat/) | — |

**Java Support** and **Java Support Lite** are mutually exclusive; enabling one disables the other. Maven or Gradle alone does not add Java completion, so install Java Support as well.

Check the project root for [Maven’s `pom.xml`](/docs/java-maven/) or [Gradle’s `build.gradle` or `build.gradle.kts`](/docs/java-gradle/). To set up a launch with VM options and environment variables, see [Choose a main class and pass arguments](/docs/java-run/).

## Check what isn’t covered yet

IDEA has far more features than Lithe implements. Before relying on one, check the [feature matrix](/docs/matrix/) to see whether the counterpart exists; don’t assume a feature is present because IDEA has it.

## Related

- [Keyboard shortcuts](/docs/keymap/)
- [Open your first project](/docs/first-project/)
- [Install and manage plugins](/docs/plugins-manage/)
- [Feature matrix](/docs/matrix/)
