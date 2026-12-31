---
title: AI management window
description: See agent sessions, usage, the library, and provider settings in one window.
---

The AI management window in [Lithe Agent Manager](/docs/agent-manager/) brings together sessions, usage, library items, and model settings across project tabs.

## Open the AI management window

Choose **AI Management (Lithe Agent Manager)** in the settings menu at the top right or run the same command from the command palette. To start a conversation, choose **Agents (Lithe Agent Manager)**.

## Pages in the sidebar

The sidebar groups the pages into three sections:

| Group | Page | What it holds |
|---|---|---|
| Use | **Agents** | Each agent’s plugin, command, CLI version, models, and requests of the last 30 days; check for updates, update the CLI, install a missing CLI |
| Use | **Sessions** | Session records grouped by folder, with search, details, resume, and export |
| Use | **Library** | Instructions, MCP servers, skills, hooks, subagents, commands, rules, and environment variables, kept once and turned on per agent |
| Models | **Providers** | Reusable providers, endpoints, keys, and model lists |
| Insights | **Usage** | Overview, requests, and sessions, with tokens, cost, and speed |

## Read a session and resume it

1. Choose **Sessions**. The list is grouped by folder, and the root, temporary, and hidden directories sit under **Other folders**.
2. Type in **Search sessions**, or open a folder to see its sessions.
3. Pick a session to see its folder, agent, model, message count, tokens, cost, and a copyable **Terminal command**.
4. Click **Resume** to open it in the Agent window, or copy the **Terminal command** and continue in your own terminal.
5. Click **Export Markdown** to save the session to a file.

## Keep agent configuration in the library

The **Library** keeps one copy of an item, then turns it on for each agent. Lithe writes it into the agent’s folder in that CLI’s own format; when a plugin does not support a field, that agent cannot take the item.

What each page keeps:

| Page | What it holds |
|---|---|
| **Instructions** | Instruction sets an agent reads when it starts, optionally limited to some agents |
| **MCP Servers** | Servers that give agents tools, added once and turned on per agent |
| **Skills** | Folders of instructions and files an agent loads when a task needs them |
| **Hooks** | Commands that run when an agent reaches an event |
| **Subagents** | Helpers with their own prompt and tools |
| **Commands** | Prompts that run when you type `/name` in an agent |
| **Rules** | Guidance an agent follows for every file or named paths |
| **Environment** | Values the CLI hands to the processes it starts, such as API tokens |

For example, to add an MCP server:

1. Choose **Library → MCP Servers**.
2. Click **Add Server**, enter a name and the command that starts it, or switch to pasting a configuration.
3. Save, then turn it on for each agent that should use it.

Values are stored once and keys are never shown again. **Show Library Folder** opens the directory that holds the library and its backups.

## Check usage

1. Choose **Usage**.
2. **Overview** shows summary cards and charts, **Requests** lists every request, and **Sessions** totals them by conversation.
3. Pick a period, or click a bar in a chart to narrow to that interval; click it again to clear the focus.
4. Click **Export CSV** to save the current figures.

Cost comes from tokens and prices; requests without a price are marked separately. The figures come from what each agent plugin reports, so anything a plugin does not report is absent.

## Check CLI versions and update

Select an agent under **Agents** to see its plugin, CLI version, and model. Update and installation options depend on the [agent plugin](/docs/agent-plugins/). To change automatic checks, open **Settings → Plugins → Installed → Lithe Agent Manager → Settings**.

## Add a model provider

1. Choose **Providers → Custom provider**.
2. Enter the service endpoint and key. Click **Fetch models** to retrieve the provider’s list or **Add model** to enter a model ID.
3. Select the models you need and click **Test models** to check the connection. Fetching and testing both send requests to the provider.
4. Save your configuration. You can choose a model for each agent separately under **Agents**.

The provider can also generate commit messages and inline edits. For inline edits, [select a generation plugin](/docs/inline-edit/) in **Settings → AI → Generation**.

## Related

- [Get started with agents](/docs/agent-start/)
- [Agent plugins](/docs/agent-plugins/)
- [AI commit messages](/docs/ai-commit/)
