---
title: Get started with agents
description: Chat with agents in the Agent window, approve tool calls, and browse past sessions.
---

[Lithe Agent Manager](/docs/agent-manager/) lets you work with an agent beside your code. Use the sidebar for a single chat or move conversations into separate editor tabs to follow several tasks.

## Open the chat window

1. Check that **Lithe Agent Manager** is enabled under **Settings → Plugins → Installed**.
2. Install or update the [matching agent plugin](/docs/agent-plugins/) in the Marketplace and sign in to its CLI.
3. Open a trusted local project.
4. Choose **Agents (Lithe Agent Manager)** from the right tool window bar or the command palette.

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

## Continue in an editor tab

1. Click **Open in editor** on the chat toolbar.
2. Return to the sidebar and start another conversation. You can move it to its own tab too.
3. Close a conversation tab to return that chat to the sidebar.

Hiding the tool window keeps the conversation running. Closing the workspace ends its conversations and CLI processes.

## Browse past sessions

1. Click **History** and use **Search sessions** to find a conversation.
2. Click **Filter** to narrow the list to a workspace or project, or include all sessions.
3. Click **Resume** on a session that supports it. You can also choose **Open in Editor Tab**.

History comes from local CLI session files. If the list is empty, check that the matching plugin is enabled and up to date and that the CLI saved the session locally. See [AI management window](/docs/ai-window/) to search across projects and export conversations.

## Related

- [Agent plugins](/docs/agent-plugins/)
- [AI management window](/docs/ai-window/)
- [Inline edits](/docs/inline-edit/)
