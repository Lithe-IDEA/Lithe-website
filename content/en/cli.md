---
title: Command line
description: Register the lithe command, open projects or single files from a terminal, and set file associations.
---

Once the command-line launcher is registered, `lithe` opens a project folder or a single file from a terminal. If Lithe is already running, a new launch is handed to that copy instead of starting another instance on the same user data.

## Register the lithe command

1. Open **Settings → General**.
2. Find the **CLI** card. It starts as **Not registered**.
3. Click **Register lithe command**.
4. Check the **Configuration: _config file path_** line and the launcher path shown on the card.
5. When the status changes to **Registered**, open a new terminal.

The card then says **Open a new terminal for the change to take effect.** Registration is off by default. It writes only the shell configuration or user PATH shown on the card, plus a launcher in your user data folder.

On Unix, Lithe writes to the configuration for your default shell:

| Shell | Configuration file |
|---|---|
| zsh | `$ZDOTDIR/.zshrc` (default `~/.zshrc`) |
| bash | The first login profile found, in this order: `.bash_profile`, `.bash_login`, `.profile` |
| sh | `~/.profile` |
| fish | `$XDG_CONFIG_HOME/fish/config.fish` (default `~/.config/fish/config.fish`) |

On Windows, it writes to the user PATH and creates `lithe.cmd`.

## Open a project or file from the terminal

The command format:

```sh
lithe [--new-window] [--] [file-or-folder]
```

Common uses:

```sh
lithe ~/code/my-app          # open a project folder
lithe README.md              # open a file in Single File Mode
lithe --new-window ~/code/my-app
lithe -- -folder-starting-with-a-dash
```

- A folder opens as a project.
- A file opens in Single File Mode.
- With no path, Lithe opens the start screen; if an instance is already running, it brings that window forward.
- `--new-window` forces a new window even when an instance is running.
- Put `--` before a path that starts with `-` so it isn’t read as an option.

If Lithe is already running on the same user data, the new launch hands its folder or file to that copy and activates the existing window. `--new-window` skips the handoff and starts a separate window.

## Use Single File Mode

Single File Mode provides bundled syntax highlighting and text editing, with an optional terminal. Project indexing, Git, and all plugins remain inactive, which is useful for a quick look at one file without loading a project.

In Single File Mode:

- **Open Folder as Project** opens the containing folder in a new project window, where project services and enabled plugins become available.
- **Open File…** opens another file.

## Fix registration problems

- For an unsupported default shell, Lithe says **This default shell is not supported yet. Use zsh, bash, sh or fish, then refresh.** Switch to a supported shell and click **Refresh status**.
- If another program changed the shell configuration, Lithe says **The shell configuration changed. Refresh its status before applying again.** Click **Refresh status** and register again.
- If another command already exists at the launcher path, Lithe says **Another command already exists at the launcher path. Move it aside, then refresh and register again.**
- If Lithe can’t read or update the configuration, check the file permissions, click **Refresh status**, and try again. For an incomplete registration, the card offers **Repair registration**.

Click **Remove registration** to undo the registration.

## Set up file associations

File associations make text files open in Lithe when you double-click them. The **File associations** card is on **Settings → General**.

1. Under **Supported text formats**, select the formats Lithe should open. Use **Select all**, **Clear selection**, and **Refresh** to manage the list.
2. On macOS, click **Set selected defaults**. macOS may ask for confirmation for each content type.
3. On Windows, click **Register and choose defaults…**.

Once confirmed, double-clicking a file in Finder or File Explorer opens it in Single File Mode and keeps your open projects.

> [!NOTE]
> On Windows, registration is only the first step: choose Lithe as the default for those formats in Windows Settings. **Candidate registered** means registration succeeded but Lithe is not the default yet. You can also use **Open with Lithe** from the context menu.

Clearing a checkbox does not restore a previous default application. When you return to this page, Lithe rereads the actual defaults.

## Related

- [Open your first project](/docs/first-project/)
- [Settings](/docs/settings/)
- [Install](/docs/install/)
