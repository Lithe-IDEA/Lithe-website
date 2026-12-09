---
title: Debugging
description: Use plugin-provided debug adapters to set breakpoints, step and inspect variables.
---

Lithe starts and connects debuggers through adapters supplied by plugins. Breakpoints, stepping, call stacks, variables, disassembly and memory views depend on the capabilities the current adapter declares.

**Debug** in the title bar starts the selected run configuration, or debugs the current file with the selected adapter. Lithe opens the **Debug** tool window for the session.

## Before you begin

Install and enable a plugin that provides a debug adapter. If no suitable adapter is available, the window says, “The installed plugins declare no debug adapter this client can start.”

## Start debugging

1. Open the run configuration menu in the title bar and choose **Current File** or a run configuration.
2. Click **Debug**.
3. If Lithe asks you to choose a **Debug adapter**, select the adapter supplied by the plugin.

If no runnable target is found, build the program first, then start debugging again. Once the session starts, use **Stop debugging**, **Pause**, **Continue** and the step buttons in the **Debug** tool window.

## Set breakpoints

1. Click the line number of the target line in the editor, or place the caret on the line and click **Toggle breakpoint at caret**.
2. Click **View Breakpoints** to open the list, grouped by type such as **Line Breakpoints**.
3. Right-click a breakpoint and choose **Edit breakpoint…** to set a **Condition**, **Hit count** or **Log message**.

A log point records a message without pausing the program. Use **Disable breakpoint**, **Enable breakpoint** and **Remove breakpoint** to change a breakpoint’s state.

## Control execution

While the session is paused, the toolbar provides **Continue**, **Step Over**, **Step Into** and **Step Out**; while it runs, it provides **Pause**.

| Action | macOS | Windows/Linux |
| --- | --- | --- |
| Continue | <kbd>⌥⌘R</kbd> | <kbd>F9</kbd> |
| Step over | <kbd>F8</kbd> | <kbd>F8</kbd> |
| Step into | <kbd>F7</kbd> | <kbd>F7</kbd> |
| Step out | <kbd>⇧F8</kbd> | <kbd>Shift+F8</kbd> |
| Stop debugging | <kbd>⌘F2</kbd> | <kbd>Ctrl+F2</kbd> |

**Pause** and starting a debug session have no default shortcuts. You can change these bindings in **Settings → Keymap**.

## Inspect threads, variables and the call stack

**Threads & Variables** shows the current thread, call stack and variables in scope. Selecting a frame loads that frame’s variables.

- Right-click a variable and choose **Add to Watches** to add it to the watch list. Double-click a watch to edit it in **Evaluate expression**. Watches are evaluated again at each pause.
- Switch between **Tree** and **JSON** to change how variables are displayed.
- Select **Collapse filtered frames** to merge consecutive frames excluded by stepping filters.

**Console** shows debug output. If the adapter supports disassembly, **Disassembly** shows instructions for the selected frame; choose **Go to current instruction** from **More actions** there to return to the current instruction. If it supports memory reads, the **Memory** view is also available.

## Troubleshooting

### The Debug window has no usable adapter

Install and enable a plugin that contains a debug adapter. If it is already installed, check that it supports the current language and run type.

### Debug does not find a target

Build the program first, check that the run configuration starts the same target, then start debugging again. The plugin must supply both a runnable target and an adapter.

### Stepping buttons are unavailable

The session may still be running, or the current thread may already have resumed. Pause first, then use the step buttons. Resuming an individual thread may also disable other stepping actions.

## Related

- [Run configurations](/docs/run/)
- [Build and test](/docs/build-test/)
- [Install and manage plugins](/docs/plugins-manage/)
