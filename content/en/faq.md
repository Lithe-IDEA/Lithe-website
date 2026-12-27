---
title: FAQ
description: Answers about pricing, platforms, updates, data locations and uninstalling.
---

## Is Lithe free?

Lithe is licensed under Apache License 2.0, so you can use and modify it for free. Lithe itself is free; the CLI or model service you use manages login and usage for AI features.

## Which systems are supported?

Lithe supports macOS 13 or later, Windows x64, and Linux on x64 and arm64. See [Install](/docs/install/) for packages and steps.

## Why is Lithe lightweight?

The workbench and editor are native. Language services, builds and debugging start on demand from plugins instead of running in Electron or a WebView all the time, so tools you are not using do not keep consuming memory.

## Can it replace IntelliJ IDEA?

Lithe covers common editing, run, debug and Git workflows, but it does not promise a one-to-one match for every IntelliJ IDEA feature. Before migrating, check the [feature matrix](/docs/matrix/) for the capabilities and platforms you need.

## Where do I change the JDK or configure Maven?

- To [change the project JDK](/docs/java-jdk/), open **Project Structure → Project → Project SDK** from the gear menu. If that entry is missing, [use Toolchains](/docs/java-jdk/#switch-versions-in-toolchains).
- To [configure Maven](/docs/java-maven/), open **Settings → Build, Execution, Deployment → Build Tools → Maven**. For `settings.xml` and the local repository, use the workspace options in the Maven tool window.
- To override the JRE for one launch, see [Choose a main class and pass arguments](/docs/java-run/). See the [Java guide](/docs/java/) for other tasks.

## macOS says it cannot verify the developer. What should I do?

A manually downloaded package, or an AutoBuild build without Apple notarization, may be blocked the first time you open it. Follow [macOS says it can’t verify the developer](/docs/macos-gatekeeper/).

## Does AI traffic go through a Lithe server?

No. Lithe has no relay server of its own. The agent CLI you installed handles its own login and network requests; Lithe does not provide an AI account login and does not forward your credentials. The model and CLI provider charges for usage.

## How do I update?

Check the **Updates** card under **Settings → About**. **Stable** receives published stable versions only; **AutoBuild** updates faster but may be unstable.

Versions installed from `.deb` or `.rpm` belong to the system package manager, and Lithe does not replace them: update through the package manager, or install the new version from the downloads page.

## Where are settings, plugins and logs stored?

| Content | macOS | Windows | Linux |
| --- | --- | --- | --- |
| Preferences | `~/Library/Application Support/Lithe Desktop/` | `%APPDATA%\Lithe Desktop\` | `~/.config/Lithe Desktop/` |
| Installed plugins | `~/Library/Application Support/Lithe Desktop/plugins/` | `%LOCALAPPDATA%\Lithe Desktop\plugins\` | `~/.config/lithe-desktop/plugins/` |
| Logs | `~/Library/Logs/Lithe Desktop/` | `%LOCALAPPDATA%\Lithe Desktop\Logs\` | `$XDG_STATE_HOME/lithe-desktop/logs/`, or `~/.local/state/lithe-desktop/logs/` when unset |

On Linux, the preferences and plugin directories follow `$XDG_CONFIG_HOME`; the table shows the defaults when it is unset.

## How do I remove Lithe completely?

1. Quit Lithe.
2. Remove or uninstall the app the usual way for your system. On Linux, you can use the uninstall command on the [Install](/docs/install/) page; it removes the program, menu entry and icon but keeps settings.
3. To remove settings and plugins too, delete the preferences and plugin directories from the table above.
4. Delete the log directory from the table when you no longer need older logs.

If you reinstall without deleting the data directories, your settings and plugins remain.

## Related

- [Install](/docs/install/)
- [Logs and diagnostics](/docs/logs/)
- [Report a problem](/docs/report/)
- [Feature matrix](/docs/matrix/)
