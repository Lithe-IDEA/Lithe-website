---
title: Lithe Agent Manager
description: Set up chat, choose a model for inline edits and commit messages, and manage local sessions.
---

Lithe Agent Manager ships with the desktop app. To have an agent work in your project, install its plugin and sign in to its CLI. For inline edits and commit messages, you can use a model provider directly, without installing an agent plugin.

## Choose a starting point

| Task | Where to start |
|---|---|
| [Chat with an agent](/docs/agent-start/) | Open **Agents (Lithe Agent Manager)** on the right. You can move a chat into an editor tab. |
| [Connect another agent](/docs/agent-plugins/) | Install its plugin under **Settings → Plugins → Marketplace**. |
| [Browse sessions, usage, and the library](/docs/ai-window/) | Run **AI Management (Lithe Agent Manager)** from the command palette. |
| [Edit selected code](/docs/inline-edit/) | Under **Settings → AI → Generation**, set **Inline Edit with AI** to `dev.lithe.agent-manager`. |
| [Draft a commit message](/docs/ai-commit/) | Stage your changes and click **Generate Commit Message (Lithe Agent Manager)** in the **Commit** tool window. |

## Set up a model for text generation

1. Run **AI Management (Lithe Agent Manager)** from the command palette.
2. Open **Providers** and add your provider’s address and API key.
3. Enable the provider and configure a model it offers.
4. Select a few lines in a writable file and [generate an inline edit](/docs/inline-edit/).

A diff shows that the request succeeded. To keep the original code after the test, click **Reject**. The module can also use your local Codex or Claude Code configuration.

## Manage sessions and keys

Open **Settings → Plugins → Installed**, select **Lithe Agent Manager**, and open **Settings**. Changes to notifications, the idle timeout, CLI update checks, and provider key storage take effect immediately. When you resume a conversation after an idle timeout, the module reconnects to the CLI.

With the module and a compatible agent plugin installed, local CLI session files are readable by default. To let an external MCP client search and read those sessions, turn on **MCP session search** and copy the **MCP client command** into the client’s configuration. This option is off by default. Clients that used `lithe_sessions_search` and `lithe_sessions_read` through IDE Connection also need to switch to this command.

## Upgrade or remove the module

If you use the default installation directory, the module imports your providers, keys, models, and session settings on first launch after upgrading from a version with built-in AI. Update your agent plugins under **Installed** so they can connect to the module.

> [!WARNING]
> Uninstalling deletes the providers, keys, and settings saved by the module. Each CLI keeps its own records. Choose **Disable** to turn the module off temporarily.

If the commands are missing from the palette, enable the module under **Installed** or [restore the bundled version](/docs/plugins-manage/) if you removed it.

## Related

- [Get started with agents](/docs/agent-start/)
- [AI management window](/docs/ai-window/)
- [Install and manage plugins](/docs/plugins-manage/)
