---
title: Keyboard shortcuts
description: Find the default shortcuts, rebind actions, manage schemes, and import another IDE’s keys.
---

The Keymap page lists every action you can bind in Lithe. The defaults follow IntelliJ IDEA conventions, and you can change a few keys or keep several independent schemes and switch between them.

## Find and change a shortcut

1. Open **Settings → Keymap**.
2. Type an action name or key in **Search actions**. While the field is empty, it shows **Filter by name or key**.
3. Click **+** (**Add Shortcut**) at the end of an action’s row.
4. Press the new key combination. You can also hold a modifier and click the middle or a side mouse button.
5. The change applies at once; there is no need to close Settings.

Press <kbd>Esc</kbd> to cancel recording. A letter or symbol needs Command, Control, or Option so ordinary typing never runs an action. The middle and side mouse buttons need Command, Control, Option, or Shift.

To remove a binding, click **×** (**Remove Shortcut**) next to it. To restore one action’s defaults, click **Reset**; to clear every custom binding in the current scheme, click **Restore All Defaults**.

## Default shortcuts

These are the common defaults. Where macOS and Windows/Linux differ, both are listed.

### Search and navigation

| Action | macOS | Windows/Linux |
|---|---|---|
| **Search Everywhere** | <kbd>⇧</kbd><kbd>⇧</kbd>, or <kbd>⌘⇧O</kbd> | <kbd>Shift</kbd> <kbd>Shift</kbd>, or <kbd>Ctrl+Shift+O</kbd> |
| **Find Action** | <kbd>⌘⇧A</kbd> | <kbd>Ctrl+Shift+A</kbd> |
| **Find in Files…** | <kbd>⌘⇧F</kbd> | <kbd>Ctrl+Shift+F</kbd> |
| **Recent files** | <kbd>⌘E</kbd> | <kbd>Ctrl+E</kbd> |
| **Recent edits** | <kbd>⌘⇧E</kbd> | <kbd>Ctrl+Shift+E</kbd> |
| **Go to Line** | <kbd>⌘L</kbd> | <kbd>Ctrl+G</kbd> |
| **Back** | <kbd>⌃⌥←</kbd> | <kbd>Ctrl+Alt+←</kbd> |
| **Forward** | <kbd>⌃⌥→</kbd> | <kbd>Ctrl+Alt+→</kbd> |
| **Go to Declaration or Usages** | <kbd>⌘B</kbd> or <kbd>F12</kbd> | <kbd>Ctrl+B</kbd> or <kbd>F12</kbd> |
| **Go to Implementation** | <kbd>⌥⌘B</kbd> | <kbd>Ctrl+Alt+B</kbd> |
| **Go to Super Declaration** | <kbd>⌘U</kbd> | <kbd>Ctrl+U</kbd> |
| **Find Usages** | <kbd>Shift+F12</kbd> | <kbd>Shift+F12</kbd> |

### Editing

| Action | macOS | Windows/Linux |
|---|---|---|
| **Find** | <kbd>⌘F</kbd> | <kbd>Ctrl+F</kbd> |
| **Replace** | <kbd>⌘R</kbd> | <kbd>Ctrl+R</kbd> |
| **Save As…** | <kbd>⌘⇧S</kbd> | <kbd>Ctrl+Shift+S</kbd> |
| **Rename Symbol** | <kbd>F2</kbd> or <kbd>Shift+F6</kbd> | <kbd>F2</kbd> or <kbd>Shift+F6</kbd> |
| **Quick Documentation** | <kbd>F1</kbd> | <kbd>F1</kbd> |
| **Fold** | <kbd>⌘-</kbd> | <kbd>Ctrl+-</kbd> |
| **Unfold** | <kbd>⌘=</kbd> | <kbd>Ctrl+=</kbd> |
| **Fold All** | <kbd>⌘⇧-</kbd> | <kbd>Ctrl+Shift+-</kbd> |
| **Unfold All** | <kbd>⌘⇧=</kbd> | <kbd>Ctrl+Shift+=</kbd> |
| **Add Next Occurrence** | <kbd>⌃G</kbd> | <kbd>Alt+J</kbd> |
| **Unselect Occurrence** | <kbd>⌃⇧G</kbd> | <kbd>Alt+Shift+J</kbd> |
| **Select All Occurrences** | <kbd>⌃⌘G</kbd> | <kbd>Ctrl+Alt+Shift+J</kbd> |

### Run and debug

| Action | macOS | Windows/Linux |
|---|---|---|
| **Step Over** | <kbd>F8</kbd> | <kbd>F8</kbd> |
| **Step Into** | <kbd>F7</kbd> | <kbd>F7</kbd> |
| **Step Out** | <kbd>Shift+F8</kbd> | <kbd>Shift+F8</kbd> |
| **Continue** | <kbd>⌥⌘R</kbd> | <kbd>F9</kbd> |
| **Stop debugging** | <kbd>⌘F2</kbd> | <kbd>Ctrl+F2</kbd> |

**Run**, **Debug**, **Toggle Line Breakpoint**, **Pause**, and **Commit…** have no default shortcut. Add a binding on the Keymap page if you want one.

### Version control

| Action | macOS | Windows/Linux |
|---|---|---|
| **Push** | <kbd>⌘⇧K</kbd> | <kbd>Ctrl+Shift+K</kbd> |
| **Update Current Branch** | <kbd>⌘T</kbd> | <kbd>Ctrl+T</kbd> |

### Window

| Action | macOS | Windows/Linux |
|---|---|---|
| **Settings…** | <kbd>⌘,</kbd> | <kbd>Ctrl+,</kbd> |
| **Toggle Full Screen** | <kbd>⌃⌘F</kbd> | <kbd>F11</kbd> |
| **Close Tab** | <kbd>⌘W</kbd> | None |
| **New scratch file** | <kbd>⌘N</kbd> | <kbd>Ctrl+N</kbd> |

> [!NOTE]
> **Close Tab** is <kbd>⌘W</kbd> on macOS. Windows/Linux has no default; add a binding for it on the Keymap page.

## Manage schemes

A keymap scheme holds an independent set of bindings. The default scheme can’t be renamed or deleted.

1. In the **Keymap scheme** card, click **Save as new scheme…**.
2. Enter a **Scheme name** and click **OK**.
3. Switch schemes with the dropdown.
4. Use **Rename scheme…** to change a name, or **Delete scheme** to remove a custom scheme.

Names must be 1–64 characters and unique regardless of case. Up to 16 keymap schemes can be saved. Invalid input shows **Enter a scheme name of 1–64 characters.** or **A scheme with this name already exists.** If saving fails, Lithe keeps the original scheme and says **Could not update keymap schemes. The original scheme is preserved.**

## Import another IDE’s shortcuts

1. In the **Keymap scheme** card, click **Import from another IDE…**.
2. Choose a **Source format**: **IntelliJ IDEA (XML)** or **VS Code / Cursor (JSON)**.
3. Click **Choose shortcut file…** and select the source file.
4. Enter a **New scheme name** and review **Shortcut import preview**.
5. Click **Create and use scheme**.

Import handles explicit bindings for supported actions only. It does not import the source IDE’s defaults, inherited schemes, conditional rules, or multi-key sequences. The preview changes nothing; confirming creates and activates a separate scheme and leaves the source file unchanged.

Conflicts block the import. Fix the source file or current scheme as prompted, then choose the file again to refresh the preview.

## Common questions

### A key combination is rejected

Another action already uses it, and Lithe says **_shortcut_ is already used by “_action_”.** Remove the old binding or choose another combination.

### A letter key can’t be bound on its own

A single letter or symbol needs Command, Control, or Option; otherwise typing would run the action.

### Windows/Linux has no default for Close Tab

Add a combination on the Keymap page if you want one.

## Related

- [Coming from IntelliJ IDEA](/docs/from-idea/)
- [Coming from VS Code](/docs/from-vscode/)
- [Settings](/docs/settings/)
