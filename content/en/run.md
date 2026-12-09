---
title: Run configurations
description: Run the current file or a saved configuration, and inspect its process output.
---

In Lithe, a run configuration decides which program the **Run** button starts. Build plugins supply configurations, and Lithe can also run the current file when a build plugin finds a runnable entry point.

The Run window keeps the process output together with its status and exit code. Run configurations use the same build plugins as builds and tests.

## Run the current file or a saved configuration

1. Open the file you want to run, or select a project that a build plugin recognizes.
2. Click the run configuration button on the right of the title bar to open its menu. The button shows the selected configuration, for example **Current File**. **Current File** is at the top of the menu, followed by the **Run configurations** list.
3. Choose **Current File** or a saved configuration.
4. Click **Run** (the green triangle) to the right of the run configuration button.

Lithe opens the **Run** tool window and shows the process output. If the current file has no runnable entry point, the title bar tells you to open a file with one or choose a run configuration instead.

> [!NOTE]
> Lithe has no default shortcut for **Run**. To use the keyboard, assign one in **Settings → Keymap**.

## Create a run configuration

The available configuration types depend on the project’s build system and the installed build plugins.

1. Open the run configuration menu in the title bar and choose **New Run Configuration…**. The **Run/Debug Configurations** dialog opens.
2. Select a configuration type provided by a plugin.
3. Enter a **Name**. Set **Program arguments**, **Working directory** and **Environment variables** as needed.
4. Select **Store as project file** to save the configuration in the project instead of only on this computer.
5. Select **Allow multiple instances** if the same configuration should start in parallel. When it is cleared, running it again stops the current instance before starting the new one.
6. Click **Apply** to save, or **OK** to save and close. Click **Cancel** to discard your changes.

After saving, the title bar shows the configuration name. The next time you click **Run** or **Debug**, Lithe uses that configuration.

### Configure before-launch steps

**Before launch** can run another run configuration or a task from a plugin, in order. Lithe starts the selected configuration only after every step exits with code 0.

1. In **Run/Debug Configurations**, expand **Before launch**.
2. Click **Add task**, then choose **Run Another Configuration** or a task provided by a plugin.
3. Use **Move up** and **Move down** to set the order.
4. Click **Apply** or **OK**.

If a step fails, the configuration does not start. Nested steps can expand to at most 32 tasks.

## Run more than one instance

When **Allow multiple instances** is selected, clicking **Run** while the configuration is active starts another instance beside it.

When it is not selected, Lithe stops the previous instance before starting the new one. To preserve the old output, use **Snapshot output** before running again.

## Inspect process output

The **Run** tool window decodes ANSI colors in the program’s output. Web addresses in the output are clickable and open in your system browser.

- Click **Find** to open the find bar, then type in **Find in output**.
- Click **Soft wrap** to wrap long lines to the window width.
- Click **Scroll to end** to follow the latest output.
- Click **Clear** to remove the displayed output.
- Click **Run again** to start the current run again.
- Click **Stop build task** to end the process.
- Right-click the output and choose **Snapshot output** to save the current buffer in a read-only editor tab. Later output does not change the snapshot.

> [!NOTE]
> Set the output encoding under **Settings → Tools → Console** in **Output encoding**. Every platform uses UTF-8 by default; only Windows tries GBK when a line is not valid UTF-8. Changes apply to programs started afterwards.

## Troubleshooting

### Run says the current file has no entry point

The build plugin does not recognize the current file as an entry point. Open a file it can run, such as a class with a `main` method, or choose a saved configuration from the run configuration menu.

### A run configuration does not start

Check that the build plugin providing the configuration is installed and enabled. In the **Build** tool window, click **Detect build systems again** and check whether the project is recognized.

### The output contains garbled characters

Check **Output encoding** under **Settings → Tools → Console**. If the program uses an encoding other than UTF-8, select it explicitly and run the program again.

## Related

- [Build and test](/docs/build-test/)
- [Debugging](/docs/debug/)
- [Install and manage plugins](/docs/plugins-manage/)
