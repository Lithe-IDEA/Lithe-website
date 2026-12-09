---
title: Editor
description: Use multiple cursors, find and replace, navigation, and editor settings in Lithe.
---

The editor is the main workspace for an open file. Changes are saved automatically. This page covers everyday editing tasks and the settings that change how the editor behaves.

## Add multiple cursors and select occurrences

Use multiple cursors when you need to change several places at once.

1. Hold <kbd>Alt</kbd> (<kbd>Option</kbd> on macOS) and <kbd>Shift</kbd>, then click to add or remove a cursor.
2. Hold <kbd>Alt</kbd> (<kbd>Option</kbd> on macOS) and drag to select a column.
3. Press <kbd>Escape</kbd> to return to a single cursor.

You can also select a word, right-click in the editor, choose **Select**, and then choose **Add Next Occurrence**, **Unselect Occurrence**, or **Select All Occurrences**. New selections accept typing together.

## Move, copy, and delete lines

1. Put the caret on the line.
2. Right-click in the editor and choose **Code**.
3. Choose **Duplicate Line**, **Delete Line**, **Move Line Up**, or **Move Line Down**.

To comment out the current line, choose **Toggle Line Comment** in the same menu. Repeat it to remove the comment.

## Find and replace in the file

1. Right-click in the editor and choose **Find**.
2. Choose **Find** or **Replace**.
3. Type the text. Turn on **Match case**, **Whole words**, or **Regular expression** as needed, and turn on **In selection** to search only the selection.
4. Move between results with **Previous match** and **Next match**.
5. To replace, choose **Replace current**, or choose **Replace all** to replace every match.

In a large file, **Replace all** is disabled and you replace matches one at a time. See [Large files](/docs/large-files/).

## Go to a line, back, and forward

To jump to a line, right-click in the editor, choose **Go To → Line…**, and enter the line number. You can also click the line and column indicator in the status bar.

Choose **Back** or **Forward** in the **Go To** menu to return to the previous or next caret position. The default shortcuts are <kbd>⌃</kbd>+<kbd>⌥</kbd>+<kbd>←</kbd> and <kbd>⌃</kbd>+<kbd>⌥</kbd>+<kbd>→</kbd> on macOS, and <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>←</kbd> and <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>→</kbd> on Windows/Linux.

## Open a recent file

1. Press <kbd>Shift</kbd> twice to open **Search Everywhere**.
2. Switch to the **Actions** tab.
3. Choose **Recent files** or **Recent edits**.
4. Type in **Search recent files** to filter the list, then choose a file.

## Adjust indent guides and rainbow colors

1. Open **Settings → Appearance & Behavior → Editor**.
2. Under **Editor display**, turn on **Indent guides**.
3. To color by nesting depth, also turn on **Rainbow brackets**, **Rainbow variables**, or **Rainbow guides**.

The same card controls **Show line numbers**, **Show whitespace**, **Show inlay hints**, **Auto completion**, **Caret style**, **Blink caret**, and **Auto-save delay (ms)**. Changes apply to open editors immediately.

Change fonts in **Settings → Appearance & Behavior → Fonts**. You can set the font and size for the editor and the terminal separately.

## Set the tab layout

1. Open **Settings → Appearance & Behavior → Editor**.
2. Find **Editor Tabs**.
3. Under **Show tabs in:** choose where tabs appear. Then choose **Multiple rows**, or choose **One row, if tabs don't fit:** and use **Squeeze tabs** or **Scroll tab panel**.

The layout applies only when the tabs do not fit in one row.

## Handle file encoding

The encoding of the open file is shown in the status bar. If it was detected incorrectly:

1. Click the encoding in the status bar.
2. Choose the correct encoding under **Reopen with Encoding**.

The file is not reopened while it has unsaved changes; Lithe reports **Save or discard your changes before reopening with another encoding.** To save in another encoding, click the encoding in the status bar and choose one under **Save with Encoding**.

UTF-8 with a BOM, UTF-16, GBK, and other encodings are detected and reopened automatically.

## Map a file type

When a file is highlighted as the wrong language, map it to another one.

1. Open **Settings → Appearance & Behavior → File Type Mappings**.
2. Add a rule under **Global** or **Current Project**.
3. In the pattern field, enter a file name, a wildcard such as `*.lock`, or a relative path, then choose a **Language**.

Mappings are applied in this order: project, global, plugin, built-in. Project rules are stored in the project’s `.lithe/file-type-mappings.json`.

## Render documentation comments

For languages with documentation comments, Lithe can render the comment as formatted text.

1. Right-click in the editor and choose **Doc Comments**.
2. Choose **Render Documentation Comment** for one comment, or **Render All Doc Comments** for the whole file.
3. To edit the source again, choose **Edit Documentation Comment** or **Show Source for All Doc Comments**.

Turn on **Render documentation comments** under **Settings → Appearance & Behavior → Editor** to show rendered comments instead of their source. Use **Auto-render documentation comments in read-only files** to control read-only files separately.

## Use scratch files

Scratch files hold text that does not belong in a project file yet.

1. Press <kbd>Shift</kbd> twice and switch to the **Actions** tab.
2. Choose **New scratch file**.
3. When you are done, use **Save As…** to save it as a file, or **Discard draft** to delete it.

Choose **Scratch files** again to recover unsaved scratch files. An empty list shows **No scratch files.**

## Copy a source location

1. Right-click in the editor and choose **Copy / Paste Special**.
2. Choose **Copy Source Location**.

The copied reference contains a file path or symbol name plus a line number in `#L` form, so you can paste it into a chat, an issue, or a commit message.

## See context highlights

When the caret is next to a bracket, the editor highlights its pair. When you select a symbol such as a variable or method, references to it in the current file are highlighted as well. With a language server, references are matched by symbol; otherwise the whole word is matched.

## Use an input method on macOS

With a Chinese or other input method on macOS, the editor keeps the candidate text and focus during composition, and external edits do not interrupt it.

> [!NOTE]
> This composition layer is macOS-only; Windows does not use it.

## Related

- [Large files](/docs/large-files/)
- [Search and navigation](/docs/search/)
- [Local history](/docs/local-history/)
- [Keymap](/docs/keymap/)
