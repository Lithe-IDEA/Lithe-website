---
title: Logs and diagnostics
description: Open the log window, filter and export logs, and check memory and notifications.
---

The log window brings together records from Lithe, language services, plugins and background operations. When you report a problem, use it to find the error and export a diagnostic bundle.

## Open the log window

1. Open the gear menu at the top right of the window and choose **Logs and Diagnostics…**.
2. Or press <kbd>⌘⇧L</kbd> (<kbd>Ctrl+Shift+L</kbd> on Windows and Linux), or press <kbd>⌘⇧A</kbd> to open **Find Action** and run **Show Logs**.

The window is titled **Logs** and opens on the current session.

## Filter logs

Enter conditions in the filter box at the top of the log window:

- Spaces combine conditions with AND.
- `level>=warn` includes WARN and ERROR; `level:info` matches the level exactly.
- `event:`, `channel:` and `op:` match prefixes.
- `server:gopls` and `key:value` match text in fields.
- `/regex/` searches messages, ignoring case.
- A leading `-` excludes a condition. Use double quotes around values containing spaces.

The channel, level and time-range controls intersect with the expression. An invalid expression keeps the last valid results.

## Follow the latest logs

Click **tail -f** to append new records in order and scroll to the latest one. Scrolling up shows **Paused (scrolled up)** while collection continues; return to the latest position to resume following.

## Export diagnostic logs

1. Click **Export**.
2. In **Export diagnostic logs**, choose a **Range**: **Current session**, **Last 3 sessions** or **Last 24 hours**.
3. Under **Channels**, choose **all channels** or **Only the current filter**.
4. Select **Include environment summary** when you want the environment details.
5. Click **Export…** and choose where to save the file.

Opening the dialog or changing a choice freezes the log snapshot at that moment. Saving packs only that snapshot; it does not read the logs again, and nothing is uploaded automatically. **Packing…** appears while the archive is built.

Logs are redacted before they are written to disk, so the export is redacted too: paths, URLs, tokens and user content appear as `‹redacted›`.

For broader troubleshooting information, click **Detailed diagnostics**. It covers all channels and turns itself off after 15 minutes.

## Manage the log directory and disk use

1. Open the **Log directory and cleanup** menu in the log window toolbar.
2. The top of the menu shows the current log directory.
3. Use **Change Log Directory…** to choose another directory, or **Restore Default Directory** to return to the default. **Reveal Log Directory in Finder** opens the current directory in your system’s file manager.
4. To delete logs on disk, click **Clear Logs (used _size_)…**.
5. Confirm in **Clear collected logs?** and click **Clear Logs**.

Clearing deletes all Lithe-managed logs for every module and session in the current directory. Filters do not limit the clear, and new events continue to be recorded.

**clear view** only clears the current view; it does not delete log files on disk.

## Check memory use

1. Click the memory item in the status bar.
2. In the **Memory** panel, compare **Lithe main process**, **Language servers**, **Plugin services**, **System helpers** and **Other child processes**.
3. Use the **CPU**, **GPU**, **In memory** and **Swapped out** columns.

The panel samples every 10 seconds while closed and every 2 seconds while open. GPU use is read only while the panel is open.

> [!NOTE]
> On macOS and Linux, one fully used CPU core is 100%, as in Activity Monitor and top; on Windows, all logical processors fully used is 100%, as in Task Manager, and **GPU memory** is also shown. **In memory** and **Swapped out** are calculated differently on each platform; the panel’s help text explains the values for your system.

## Check notifications

1. Click the notification icon in the status bar.
2. Review recent notices in **Notifications**. When there are none, **No notifications** appears.
3. Click **Clear** to clear the history.

A failed notice with an operation record can offer **View Logs**, which opens the logs for that operation. Notices with the same text and type merge into one entry with a count; the history keeps up to 100 entries. With unread notices, the status bar shows **Notifications, _N_ unread**.

## What to attach when reporting a problem

1. Reproduce the problem, then export a diagnostic bundle as described above.
2. In the issue, describe the steps, expected result and actual result.
3. Attach the exported `.zip` to the issue.

The bundle is not uploaded automatically and its contents are already redacted. See [Report a problem](/docs/report/) for the submission requirements.

## Related

- [Report a problem](/docs/report/)
- [Install](/docs/install/)
- [FAQ](/docs/faq/)
