---
title: Terminal and Motty
description: Use the bundled Motty terminal, switch to Ghostty, or maintain your own terminal plugin.
---

The integrated terminal needs at least one compatible terminal plugin enabled. The desktop app comes with Motty (`terminal-motty`). You can switch to a community plugin or maintain your own implementation.

With Motty or Ghostty, Lithe starts the shell and manages local or remote connections. The plugin interprets output, draws the screen, and handles input.

## Open the terminal

Click **Terminal** in the activity bar at the bottom of the window.

## Switch to Ghostty Terminal

[Ghostty Terminal](/plugins/io.github.xiaoyumuxi.terminal-ghostty/) is a community plugin built on `libghostty-vt`. It supports Kitty graphics and keyboard protocols on macOS 13 or later (Apple silicon and Intel), Linux x64, and Windows x64.

1. Search for `Ghostty` in **Settings → Plugins → Marketplace** and install and enable the plugin. You can keep Motty enabled alongside it.
2. In **Terminal**, click the arrow beside `+` in the tab bar.
3. Under **New terminal with**, choose **Ghostty**.
4. If **Allow native code to run?** appears, check the source and choose [how long to grant access](/docs/plugins-trust/).

Once the tab starts successfully, Ghostty becomes the default for new terminals. Open the menu again to see the checkmark. Existing tabs keep their original plugin. To switch back, choose **terminal-motty** in the same menu.

The menu lists plugins when more than one is enabled. If you see “No terminal provider is available,” enable a compatible plugin under **Installed** or [restore the bundled Motty plugin](/docs/plugins-manage/).

## Start a new terminal

1. In the Terminal tool window, click **New Terminal**, or click `+` in the tab bar.
2. To use another shell, click the arrow beside `+` and pick an installed shell such as zsh or PowerShell.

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
3. With Motty, turn on **Click to move cursor** to position the cursor on the command line. Ghostty omits this option.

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

Right-click in the terminal and choose **Find**. With Motty or Ghostty, Lithe searches a snapshot of the text available when you opened the find bar. Close and reopen the bar to include new output.

Choose **Clear** to remove the current screen and scrollback. After a session ends, choose **Restart** to start the shell again in the same tab or **Close Terminal** to close the tab.

## Open links from the terminal

Hold <kbd>⌘</kbd> on macOS or <kbd>Ctrl</kbd> on Windows/Linux and click a link in the terminal. Only `http` and `https` links open in the system default browser. Other protocols are not opened, so local paths and custom protocols are not handed to external programs.

## Run an editor selection in the terminal

1. Select the text to run in the editor.
2. Open the **Terminal** menu and choose **Run Selection in Terminal**.
3. Lithe opens a new terminal and sends the selection as one command.

Windows `cmd` and PowerShell limit the length of one command. When the text is longer than 8,000 characters, Lithe writes it to a temporary script and runs that instead, then removes the script when the terminal closes.

## Adjust the terminal appearance

To change the font size quickly, right-click the terminal and choose **Increase Terminal Font Size**, **Decrease Terminal Font Size**, or **Reset Terminal Font Size**.

Open **Settings → Tools → Terminal**. If several plugins are enabled, choose one at the top of the page. Motty offers font family, size, weight, line spacing, ligatures, and cursor controls. Ghostty also uses this settings page. The available options vary by plugin.

> [!NOTE]
> macOS reads the 16 ANSI colors from the default Terminal.app profile and checks each one against the editor background. Colors below a 4.5 contrast ratio fall back to Lithe’s own ANSI palette. Windows uses the ConPTY bundled with the client.

## Maintain your own terminal plugin

You can develop and release a terminal plugin in your own repository. The [Ghostty plugin](https://github.com/xiaoyumuxi/lithe-terminal-ghostty) and Motty both read a stream from Lithe and implement their own parsing and rendering.

1. Start with the [native terminal manifest](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/contract/v1/fixtures/ui/native-terminal.plugin.json). Under `ui.terminalProviders`, point `nativeView` to your library and list supported session types, surfaces, and connections in `variants`.
2. Declare the `ui` and `nativeUI` capabilities, request `ui.contribute` and `terminal.provide`, and add `onTerminalProvider:<provider-id>` for each provider. See the [native terminal provider contract](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/contract/v1/README.md#native-terminal-providers).
3. [Install your package from disk](/docs/plugins-dev/) and start a terminal from the menu beside `+`. Run a command and check output, copying, and resizing.

To run an interactive command using Lithe’s existing terminal, request `terminal.create`. See [Open a native Lithe terminal from a plugin](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/guides/native-terminals.md#english) for SDK examples.

## Related

- [Ghostty Terminal](/plugins/io.github.xiaoyumuxi.terminal-ghostty/)
- [Native View and process views](/docs/plugins-native-view/)
- [Editor](/docs/editor/)
- [Build and test](/docs/build-test/)
