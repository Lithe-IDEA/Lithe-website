---
title: AI management window
description: See agent sessions, usage, the library, and provider settings in one window.
---

The AI management window brings the agents your plugins add into one place: their CLI versions and models, recorded sessions, tokens and cost, reusable library items, and each CLI’s model providers. It is a separate window, and all project tabs share the same data.

## Open the AI management window

Use any of these:

1. Click **Settings…** in the title bar and choose **AI Management**.
2. In the Agent window, click **More Actions** and choose **AI Management**.
3. Press <kbd>⌘⇧A</kbd> to open **Find Action** and run **AI Management**.

## Pages in the sidebar

The sidebar groups the pages into three sections:

| Group | Page | What it holds |
|---|---|---|
| Use | **Agents** | Each agent’s plugin, command, CLI version, models, and requests of the last 30 days; check for updates, update the CLI, install a missing CLI |
| Use | **Sessions** | Session records grouped by folder, with search, details, resume, and export |
| Use | **Library** | Instructions, MCP servers, skills, hooks, subagents, commands, rules, and environment variables, kept once and turned on per agent |
| Models | **Providers** | The model, providers, and profiles each agent CLI uses, where they come from, and the last 30 days of requests to each provider |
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

1. Choose **Agents**.
2. Each row shows the plugin, command, CLI version, and model. Click **Check for updates** to ask for the newest version; opening the page also checks in the background.
3. When an update exists, click **Update CLI**, or **Update all (_N_)** when several do.
4. A missing CLI shows **Install**. When Lithe cannot install it, install it yourself and click **Check for updates** again.

Updates run each CLI’s own update command in the background, one after another. For an update that needs input, use **Update _agent_** under **More Actions** in the Agent window instead.

## Manage providers

1. Choose **Providers**.
2. Use **Search providers, addresses, models or agents** to narrow the list, or turn on **Hide accounts** to show only the first and last characters of each account.
3. Expand an agent to see the model, providers, and profiles it uses and where each comes from.
4. Save a change and Lithe writes it back into that CLI’s own configuration; **Restore Original** returns to the backup taken before the change.

**Test connection** and **List models** make one request through the agent’s plugin, only when you click, and save nothing. Keys can be written but are never shown again.

## Related

- [Get started with agents](/docs/agent-start/)
- [Agent plugins](/docs/agent-plugins/)
- [AI commit messages](/docs/ai-commit/)
