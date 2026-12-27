---
title: Build and test
description: Run build tasks and inspect or rerun test results in Lithe.
---

Build plugins provide Lithe’s builds and tests. A plugin declares how to recognize a project, run tasks, prepare run targets and discover tests; Lithe lists those tasks, starts the processes and presents the results.

When a workspace has no usable build system, the Build window lists no project tasks and the Tests window explains that no build system declares tests.

For a Java project, follow the [Maven](/docs/java-maven/) or [Gradle](/docs/java-gradle/) guide from import through the first successful build.

## Before you begin

Install and enable a plugin that supports your project’s build tool. A build system appears only when its plugin can recognize files in the workspace.

## Run a build task

1. Open the **Build** tool window.
2. Enter a name in **Filter build systems, tasks and targets** to narrow the list.
3. Expand **Build systems** and the project, then select a task or **Targets**.
4. Click **Run selected task**, or click the green triangle beside the task. Double-clicking the task also runs it.

Build output appears in the build console of the **Run** tool window. A successful build ends with a success message; a failed build shows its exit code or the error returned by the plugin.

### Detect build systems again

After build files or the project structure change, click **Detect build systems again**. Lithe asks the build plugins to recognize the workspace again.

### Add a build project manually

If automatic detection misses a project, or a workspace contains several independent build roots, click **Add Build Project…** and choose the build file. Manually linked roots are stored on this computer only; team-shared links cannot be removed locally.

### Manage the tree and dependencies

- **Expand All** and **Collapse All** open or close every build group.
- The build tool reads the dependency tree only when you first expand it, so it may take a moment. The tree stays loaded until build systems are detected again or reloaded.
- Click **Ignored Paths** in the toolbar to edit detection rules. Each rule goes on its own line, uses `.gitignore` syntax relative to the project root and matches folders only.

Workspace rules take precedence over plugin defaults, and later rules take precedence over earlier ones. You can define at most 256 rules. A rule that starts with `!` brings a folder back into detection.

## Run tests

1. Open the **Tests** tool window.
2. Click **Run tests** to run tests. After a run, the button becomes **Run tests again** and repeats the last selection. If the last run covered only part of the workspace, click **Run All Tests** to run all tests.
3. Expand suites or cases in the result tree to inspect status, duration and failure messages. You can open the source location of a failed test.

When the run ends, the header shows the number of passed, failed and skipped tests.

### Filter and sort results

- **Show passed tests** and **Show skipped tests** control which cases appear in the result tree.
- The sort menu offers **Report order**, **By name** and **By duration**.
- **Expand all** and **Collapse all** open or close the result tree.

When the build plugin supports case or suite filters, selecting a test shows **Run this test again** or **Run this suite again** in the detail footer. Right-clicking a result row also offers **Rerun**. While tests are running, click **Stop the running tests** to end the process.

## Troubleshooting

### The Build window has no tasks

Check that the build plugin is installed and enabled, then choose **Detect build systems again**. If the workspace contains multiple build roots, use **Add Build Project…** to link them individually.

### Tests says no build system declares tests

No build plugin in this workspace reported any tests. Check that the project files belong to a supported build system and that the plugin is enabled.

### Build output does not appear

Build output appears in the **Run** tool window. Check whether another run tab is covering it, or expand the build console.

## Related

- [Run configurations](/docs/run/)
- [Debugging](/docs/debug/)
- [Install and manage plugins](/docs/plugins-manage/)
