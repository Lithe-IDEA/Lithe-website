---
title: Agent plugins
description: How agent plugins connect a CLI to Lithe, and how to choose and configure agents.
---

An agent plugin connects an agent CLI to the Agent window. The plugin runs the CLI you installed and does not sign you in; it declares the agent’s name, its models and modes, where its session files live, and the window shows what was declared.

## Before you start

- Install the agent CLI you want to use. The plugin runs the CLI you installed.
- Install the matching agent plugin.
- Open a local project and trust it.

## Available agent plugins

Plugins in the Marketplace with the `agent` tag:

| Plugin | CLI | What it adds |
|---|---|---|
| [Codex](/plugins/io.github.lithe-idea.codex/) | `codex` | Streamed replies and reasoning summaries, command and file approvals, plans, usage and limits, and opening Codex in a terminal |
| [Claude Code](/plugins/io.github.lithe-idea.claude-code/) | `claude` | Streamed replies, permission prompts, plans, file changes and usage, and opening Claude Code in a terminal |
| [Pi](/plugins/io.github.lithe-idea.pi/) | `pi` | Streamed replies and thinking, steering a running turn, permission and text prompts, models and thinking levels, and provider settings |
| [Antigravity](/plugins/io.github.lithe-idea.antigravity/) | `agy` | Streamed replies, tool-call approvals, plans, models and modes, and opening or resuming in a terminal |

## How plugins and CLIs fit together

- The CLI handles sign-in, models, and network requests; the plugin shows that CLI’s conversations in the Agent window.
- With no CLI installed, starting a conversation reports **_agent_ CLI not found**. Click **Open Plugins**; when the plugin offers an installer, you can install it there. You can also install the CLI yourself and start again.
- **More Actions** offers **Open _agent_ in Terminal** and **Update _agent_**. The update runs the CLI’s own update command in a terminal; the confirmation **Update _agent_?** has **Update** and **Cancel**.

## Choose which agent to talk to

Each conversation belongs to one agent, chosen when it starts:

- With one agent installed, **New _agent_ conversation** starts it directly.
- With several, **New Conversation** lists the agents, and you pick one.

To talk to another agent, start another conversation. The AI management window’s **Agents** page lists the installed agents and their CLI versions.

## Set the model, reasoning effort, and permission mode

1. Open **Session settings** below the prompt.
2. Search or pick a model under **Model**; **No models found** and **Could not search models. Try again.** cover the empty and failed searches.
3. Pick a level under **Reasoning effort**.
4. Click the shield to see the permission modes and pick one.

**Model** and **Reasoning effort** are drawn by Lithe; permission modes and other settings use the agent’s own names and values, because each CLI names its modes differently. Different agents offer different choices, and a plugin that declares none shows only the model and effort the CLI reports.

## Let a plugin read session records

In **Settings → AI → Agents**, each plugin has a **Read session files** switch. Turning it on lets Lithe read the files in the directories the plugin names; turning it off stops reading and drops what Lithe cached from them.

The same page has **Allow MCP clients to search local sessions**. It lets the MCP clients of a project’s IDE connection search and read the sessions of the allowed agents, without file paths; it applies only while the IDE connection is on in **Settings → Tools → IDE Connection**.

## Troubleshooting

If the permission buttons differ from another agent’s, that is expected. The plugin provides the permission modes and option labels its CLI uses, and the window does not rename them.

If an update fails, choose **Open _agent_ in Terminal** under **More Actions**, run the CLI’s update command there, then start the conversation again.

## Related

- [Get started with agents](/docs/agent-start/)
- [AI management window](/docs/ai-window/)
- [Install and manage plugins](/docs/plugins-manage/)
