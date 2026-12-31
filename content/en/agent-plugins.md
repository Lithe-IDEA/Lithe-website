---
title: Agent plugins
description: How agent plugins connect a CLI to Lithe, and how to choose and configure agents.
---

[Lithe Agent Manager](/docs/agent-manager/) provides the chat window. An agent plugin connects a particular tool, and its CLI handles sign-in and model requests. For inline edits and commit messages, you can configure a model provider directly.

## Choose an agent plugin

| Plugin | CLI | What it adds |
|---|---|---|
| [Codex](/plugins/io.github.lithe-idea.codex/) | `codex` | Streamed replies and reasoning summaries, command and file approvals, plans, usage and limits, and opening Codex in a terminal |
| [Claude Code](/plugins/io.github.lithe-idea.claude-code/) | `claude` | Streamed replies, permission prompts, plans, file changes and usage, and opening Claude Code in a terminal |
| [Pi](/plugins/io.github.lithe-idea.pi/) | `pi` | Streamed replies and thinking, steering a running turn, permission and text prompts, models and thinking levels, and provider settings |
| [Antigravity](/plugins/io.github.lithe-idea.antigravity/) | `agy` | Streamed replies, tool-call approvals, plans, models and modes, and opening or resuming in a terminal |

[Magpie](/plugins/io.github.lithe-idea.magpie/) also connects to AI Management to display usage recorded by your local Magpie gateway.

## Install and connect the CLI

1. Find the plugin in **Settings → Plugins → Marketplace**. Under **Depends on**, check that Lithe Agent Manager is installed and enabled.
2. Install the plugin and its CLI. Some plugins offer a CLI installer on their details page.
3. Run the command in a [terminal](/docs/terminal/) and follow the tool’s sign-in instructions.
4. Open a trusted local project. Start a conversation in **Agents (Lithe Agent Manager)** and choose an agent if you have several.

If the CLI won’t start, check that its command runs in a terminal. To check its version, open **Agents** in **AI Management (Lithe Agent Manager)**. For a plugin-managed CLI, click **CLI · _name_** in the conversation to check its version and confirm an available update.

## Set the model, reasoning effort, and permission mode

1. Open **Session settings** below the prompt.
2. Search or pick a model under **Model**; **No models found** and **Could not search models. Try again.** cover the empty and failed searches.
3. Pick a level under **Reasoning effort**.
4. Click the shield to see the permission modes and pick one.

**Model** and **Reasoning effort** are drawn by Lithe; permission modes and other settings use the agent’s own names and values, because each CLI names its modes differently. Different agents offer different choices, and a plugin that declares none shows only the model and effort the CLI reports.

## Find session records

With the module and its matching plugin enabled, history can read the CLI’s local session files by default. Use **History** in a chat to resume a conversation or **Sessions** in AI Management to search folders and export sessions. To control external client access, see [MCP session search in the module settings](/docs/agent-manager/).

## Related

- [Get started with agents](/docs/agent-start/)
- [AI management window](/docs/ai-window/)
- [Install and manage plugins](/docs/plugins-manage/)
