---
title: Get started with agents
description: Chat with agents in the Agent window, approve tool calls, and browse past sessions.
---

The Agent window puts the agents your plugins declare next to the editor. Ask a question here, follow streamed replies, plans, and changed files, and approve or deny commands and edits.

The agent itself is a CLI you installed, such as `codex` or `claude`. Lithe provides the window, the session history, and the handoff from the editor. Lithe does not sign you in and runs no proxy server; the CLI handles its own sign-in and network requests. To switch model providers, see [AI management window](/docs/ai-window/).

## Before you start

- Install and sign in to the agent CLI you want to use.
- Install its plugin from the Marketplace. See [Agent plugins](/docs/agent-plugins/).
- Open a local project and trust it. Agents run only in local workspaces; an untrusted workspace cannot start a conversation.

## Open the Agent window

1. Click **Agents** in the tool window bar on the right.
2. If no installed plugin provides an agent, the panel says **No installed plugin provides an agent. Install an agent plugin, such as one for Claude Code or Codex, from the marketplace.** Click **Open Marketplace**.

The header has **History** and **New Conversation**, plus **More Actions** when it has something to offer. With no project open, the panel says **Open a project to talk to an agent.**

## Start a conversation

1. Click **New Conversation**. With one agent installed, the button is named **New _agent_ conversation**, and the conversation starts at once; with several, choose one from the menu first.
2. Type a prompt. When the agent shares a plan, it appears above the prompt as **Plan**.
3. Click **Send**.

The reply streams in, tool calls appear one per line, and you can expand a line to see its **Output**. Click **Stop** while a turn runs; when it ends, the transcript says **Stopped.**

## Reference files, commands, and skills

In the prompt field:

- Type `@` to pick files. Open files come first, and workspace files are searched too.
- Type `/` to open **/ Commands**.
- Type `$` to open **$ Skills & MCP**, grouped into **Skills** and **MCP**.
- Click **Attach files**, or drag files into the conversation, to attach them to this prompt. The file picker is titled **Attach to Prompt**.

## Approve tool calls

When an agent wants to run a command, edit a file, or reach another resource, a permission card appears above the prompt. It is titled **_agent_ requests permission** and lists what the agent wants to do.

- Click **Allow** or **Always Allow** to continue.
- Click **Deny** or **Always Deny** to block the action.
- Other choices show the agent’s own labels. Each plugin provides the permission names and meanings its CLI uses.

## Check the plan and usage

- **Plan** lists completed, current, and waiting steps. Click the heading to unfold every step; click again to fold them and keep only the heading and current step.
- Rings below the prompt show the percentage of the **Context window** and **Usage limits**. Hover over them to see **_N_% used**, **Tokens: _used_ / _limit_**, and when a limit resets.

## Stop, regenerate, and close

- Click **Stop** while a turn runs. Lithe waits for the turn to end and shows **Stopping…** meanwhile.
- Below a reply is **Copy reply**; the last turn also offers **Regenerate**, which sends the original prompt again.
- Choose **Close Conversation** from **More Actions** to end the conversation and stop its CLI process.

## Browse past sessions

1. Click **History**.
2. The first time, allow reading session files: in **Settings → AI → Agents**, turn on **Read session files** for that agent. Until you do, the page says **Lithe reads the session files of an agent's CLI only after you allow it in Settings.** Click **Open Settings**.
3. Use **Search sessions**, or click **Filter** and choose a **Show sessions of** value: **Workspace**, **Project**, or **All**.
4. Choose **Resume** on a session to open it in the Agent window. Sessions that cannot continue can only be read.

## Troubleshooting

If Lithe reports “_agent_ CLI not found.”, the CLI is missing or not on the program search path. Click **Open Plugins**; when the plugin offers an installer, you can install it there. Otherwise install the CLI yourself and start the conversation again.

If Lithe reports “This agent cannot hold a conversation here: its plugin offers no native conversation, or it is not allowed to run programs.”, the agent works only in a terminal. Choose **More Actions → Open _agent_ in Terminal**.

If a session you just had is missing from History, check that reading session files is allowed. History reads the files the CLI writes; turning **Read session files** off stops the reading and drops what Lithe cached from those files.

## Related

- [Agent plugins](/docs/agent-plugins/)
- [AI management window](/docs/ai-window/)
- [Inline edits](/docs/inline-edit/)
