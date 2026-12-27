---
title: Open your first project
description: Open or create a project, handle the trust prompt, and learn the main window.
---

Lithe works with projects, and a project is a folder. The first launch shows the welcome screen. Once a project is open, the editor, project tree, and tool windows share one window.

## Open a local folder

1. On the welcome screen, click **Open**, or press <kbd>⌘O</kbd> (<kbd>Ctrl+O</kbd> on Windows/Linux).
2. Choose the project folder.
3. If Lithe asks whether to trust the folder, choose **Trust Project**. To browse the code first, choose **Preview in Safe Mode**.

The **Project** tool window appears on the left, and the editor sits in the middle.

When a project is already open, Lithe asks where the new one should go:

- **This Window** adds a project tab to the current window and keeps the open project.
- **New Window** starts another window for the project.
- **Cancel** opens nothing.

## Switch and organize recent projects

The welcome screen lists recent projects. Type in **Search projects** to filter by name or tag. With no history, it shows **No recent projects**.

Right-click a project, or use the more actions button at the end of its row:

- **Pin to Top** or **Unpin** keeps frequently used projects at the top.
- **Edit project tags…** adds tags you can filter by.
- **Show in Finder** (**Show in File Explorer** on Windows, **Show in File Manager** on Linux) reveals the folder in the system file manager.
- **Remove from Recent Projects** removes only the entry, not the folder.

If the folder has moved or been deleted, the row says **Folder no longer exists**.

## Create a project

1. On the welcome screen, click **New Project**.
2. Choose **Empty Project**, or a generator supplied by a plugin.
3. Enter a **Name**, then click **Choose…** next to **Location** to pick the parent folder.
4. Optionally select **Create Git repository**, or expand **Advanced Settings** for the generator’s options.
5. Click **Create**.

The generator shows its progress and output. When it finishes, the button becomes **Open Created Project**; click it to open the new project.

Generators come from plugins. **Get more languages and frameworks from plugins…** opens the plugin settings. If a generator needs a plugin you don’t have, Lithe says **This generator needs _plugin_.** and offers **Enable** or **Find in Marketplace**.

## Handle the trust prompt

The first time you open a folder from an unknown source, Lithe asks whether to trust it, because build scripts and plugins may run code from that folder.

1. Choose **Trust Project** to allow the full feature set.
2. Or choose **Preview in Safe Mode** to browse the code only.
3. To trust every project in the parent folder, select **Trust all projects in the “_folder_” folder**.

In safe mode, a banner above the editor says **Safe mode, limited functionality. Trust the project to access full IDE functionality.** Click **Trust Project…** in the banner whenever you want to trust the project; the same button appears where a tool window can’t show its content. Before loading, running, building, or testing, Lithe asks again; choose **Stay in Safe Mode** to keep the restriction.

The trust decision is stored on this computer, not in the project. To manage folders that are trusted everywhere on the machine, open **Settings → Tools → Trusted Locations**.

## Get to know the workbench

- The editor sits in the middle, with open files in tabs.
- **Project** starts at the top left, **Build** at the top right, and **Terminal** and **Run** at the bottom.
- The buttons on the left and right open other tool windows. **Tool Windows** lists the ones that start hidden, such as **References** and **Security**.

## Search files, symbols, and actions

Press <kbd>Shift</kbd> <kbd>Shift</kbd> (shown as <kbd>⇧⇧</kbd> on macOS) to open **Search Everywhere**. Type a query, then switch between **All**, **Files**, **Types**, **Symbols**, **Actions**, and **Text**.

**Types** and **Symbols** come from language servers, so the project needs a language plugin that is installed and running.

## Install recommended plugins

After you open a project, Lithe recommends plugins based on the files it finds. The notification is titled **Recommended Plugins** and lists what it detected.

- **View Plugins** opens the Marketplace.
- **Don't Show Again** stops recommendations for these plugins in every project.

See [Install and manage plugins](/docs/plugins-manage/) for installation and updates.

## Related

- [Coming from IntelliJ IDEA](/docs/from-idea/)
- [Coming from VS Code](/docs/from-vscode/)
- [Install and manage plugins](/docs/plugins-manage/)
- [Run your first Java program](/docs/java/)
