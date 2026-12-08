---
title: Terminal
description: Open terminals in Lithe, manage sessions, choose a shell, and copy or paste text.
---

The Terminal tool window runs a local shell inside the project. Use it for build commands, Git operations, and short scripts. Each terminal tab is a separate session, and you can switch between tabs.

## Open the terminal

Click **Terminal** in the activity bar at the bottom of the window.

## Start a new terminal

1. In the Terminal tool window, click **New Terminal**, or click `+` in the tab bar.
2. To use another shell, click `⌄` beside `+`, choose **New terminal with shell**, and pick an installed shell.

The new terminal starts in the current project folder. On macOS/Linux, Lithe lists the shells in `/etc/shells`, common locations, and each different executable found on `PATH`. On Windows, each shell family is listed once.

## Choose the default shell

1. Open **Settings → Tools → Terminal**.
2. Choose the shell under **Default Shell**.

The setting also applies to terminals that the Terminal tool window opens by itself. The `⌄` menu beside `+` lets you use another installed shell for one terminal.

## Set the scrollback

1. Open **Settings → Tools → Terminal**.
2. Set **Scrollback** to the number of history lines to keep, from 100 to 50,000.

The default is 2,000 lines. The change applies to new terminals; open terminals keep their current limit.

## Use shell integration

Shell integration lets the shell report its prompt, commands, and current folder to Lithe. Features that depend on it include keeping the prompt intact when the terminal is resized and **Click to move cursor**.

1. Open **Settings → Tools → Terminal**.
2. Under **Behavior**, make sure **Shell integration** is on.
3. To move the cursor by clicking on the command line, turn on **Click to move cursor**.

With shell integration off, the shell starts as it is and those features stop working. The change applies to terminals opened or restarted afterward. On macOS, you can also turn on **Use Option as Meta key** so that <kbd>Option</kbd> plus a letter sends Escape plus the letter, which moves by word in many shells.

> [!NOTE]
> Shell integration on Windows is partial: `cmd` does not report when a command starts, so clicking to move the cursor does not work in `cmd`. PowerShell reports command starts through PSReadLine.

## Copy and paste

Right-click in the terminal to use **Copy**, **Paste**, or **Select All**. You can also use the terminal’s platform shortcuts:

- macOS: <kbd>⌘</kbd>+<kbd>C</kbd> and <kbd>⌘</kbd>+<kbd>V</kbd>.
- Windows/Linux: <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd> and <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd>; <kbd>Ctrl</kbd>+<kbd>Insert</kbd> and <kbd>Shift</kbd>+<kbd>Insert</kbd> also work.

> [!NOTE]
> In a Windows terminal, <kbd>Ctrl</kbd>+<kbd>C</kbd> copies when text is selected. With no selection, it still sends the interrupt to the running program.

## Find and clear

Right-click in the terminal and choose **Find** to open the find bar. Choose **Clear** to remove the current screen and scrollback. After a session ends, **Restart** starts the shell again in the same tab; **Close Terminal** closes the current tab.

## Open links from the terminal

Hold <kbd>⌘</kbd> on macOS or <kbd>Ctrl</kbd> on Windows/Linux and click a link in the terminal. Only `http` and `https` links open in the system default browser. Other protocols are not opened, so local paths and custom protocols are not handed to external programs.

## Run an editor selection in the terminal

1. Select the text to run in the editor.
2. Open the **Terminal** menu and choose **Run Selection in Terminal**.
3. Lithe opens a new terminal and sends the selection as one command.

Windows `cmd` and PowerShell limit the length of one command. When the text is longer than 8,000 characters, Lithe writes it to a temporary script and runs that instead, then removes the script when the terminal closes.

## Adjust the terminal appearance

Change terminal fonts in **Settings → Appearance & Behavior → Fonts**. You can change only the terminal, or share a font with the editor. Change the cursor shape and thickness under **Cursor** in **Settings → Tools → Terminal**; open terminals update immediately.

> [!NOTE]
> macOS reads the 16 ANSI colors from the default Terminal.app profile and checks each one against the editor background. Colors below a 4.5 contrast ratio fall back to Lithe’s own ANSI palette. Windows uses the ConPTY bundled with the client.

## Related

- [Search and navigation](/docs/search/)
- [Editor](/docs/editor/)
- [Build and test](/docs/build-test/)
