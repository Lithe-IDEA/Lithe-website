---
title: Coming from VS Code
description: Import VS Code shortcuts and find the counterparts for commands, plugins, and settings.
---

Lithe also has a command palette, plugins, a terminal, and source control, but it implements and extends them differently from VS Code. This page helps you import VS Code or Cursor shortcuts and find the counterpart for common features.

## Import VS Code shortcuts

1. Open **Settings → Keymap**.
2. In the **Keymap scheme** card, click **Import from another IDE…**.
3. For **Source format**, choose **VS Code / Cursor (JSON)**.
4. Click **Choose shortcut file…** and select `keybindings.json`.
5. Enter a name in **New scheme name**.
6. Check **Shortcut import preview**. The summary reads **Actions to import: _N_ · Rules skipped: _N_ · Conflicts: _N_**.
7. Click **Create and use scheme**.

The import creates a separate scheme and activates it. The source file is not changed.

Lithe imports only explicit bindings for actions it supports. VS Code defaults, inherited schemes, `when` conditions, and multi-key sequences are skipped, with a reason for each in the preview.

Import stops when there are conflicts. Fix the source file or current scheme as prompted, then choose the file again to refresh the preview.

## Map common concepts

| VS Code | Lithe | Notes |
|---|---|---|
| Command Palette | **Find Action** | <kbd>⌘⇧A</kbd> (<kbd>Ctrl+Shift+A</kbd> on Windows/Linux) |
| Quick Open | **Search Everywhere** | Press <kbd>Shift</kbd> <kbd>Shift</kbd>, then use the **Files** tab |
| Extensions | **Plugins** | Search and install in **Settings → Plugins** |
| Settings | **Settings** | <kbd>⌘,</kbd> (<kbd>Ctrl+,</kbd> on Windows/Linux) |
| Integrated Terminal | **Terminal** | Opens in the project folder |
| Source Control | **Commit**, **Git** | **Commit** manages changes; **Git** shows branches and history |
| Problems | **Problems** | Compiler and language server problems |
| Run and Debug | **Run**, **Debug** | Run configurations and debug sessions |
| Timeline / Local History | **Local History** | File snapshots that don’t depend on Git |

**Find Action** and the **Actions** tab of **Search Everywhere** list the commands Lithe implements, not VS Code-specific commands.

## Install the matching Lithe plugins

VS Code extensions can’t be installed in Lithe directly, and Lithe doesn’t promise compatibility with VSIX packages or the full VS Code extension API.

1. Open **Settings → Plugins**.
2. Search the **Marketplace** by language or tool name.
3. Open the plugin details, confirm that it provides what you need, and install it.

If there is no matching plugin, check the [feature matrix](/docs/matrix/). A feature that came from a VS Code extension may be provided by a different kind of Lithe plugin, or may not exist yet.

## Where Lithe differs from VS Code

- **Find Action** lists implemented commands only, not commands registered by arbitrary extensions.
- Shortcut import migrates explicit bindings for supported actions only; conditional and multi-key rules are left behind.
- Settings read each tool’s own configuration source and must be saved or applied explicitly. See [Settings](/docs/settings/).

## Related

- [Keyboard shortcuts](/docs/keymap/)
- [Open your first project](/docs/first-project/)
- [Install and manage plugins](/docs/plugins-manage/)
- [Settings](/docs/settings/)
