---
title: Search and navigation
description: Find files, symbols, and actions with Search Everywhere, and search or replace in a project.
---

Lithe has two search entry points. **Search Everywhere** finds files, types, symbols, actions, and text by name. The **Search** tool window finds and replaces text in project contents. Code navigation jumps directly to a declaration, implementation, usage, or line.

## Search everywhere

1. Press <kbd>Shift</kbd> twice to open **Search Everywhere**. The two presses must be less than 0.35 seconds apart.
2. Type a name or some text.
3. Narrow the results with a tab: **All**, **Types**, **Files**, **Symbols**, **Actions**, or **Text**.
4. Choose a result to open a file or run an action.

**Types** lists classes, interfaces, structs, and enums. **Symbols** lists functions, methods, variables, constants, fields, and other declarations. Both include only results reported by language servers for the current project folder; the standard library, SDKs, and third-party dependencies are not included, and the language plugin must be installed. Results may be incomplete while a language server starts or loads the project.

To run a command, use the **Actions** tab. Recent files, recent edits, scratch files, and plugin commands are all there.

## Quick open a file

1. Press <kbd>Shift</kbd> twice.
2. Switch to the **Files** tab.
3. Type part of the file name and choose the result.

Type part of the file name to filter the results.

## Find in the project

1. Right-click a folder in the project tree and choose **Find in Files**.

You can also right-click in the editor and choose **Find → Find in Files…**, or click **Search** in the left activity bar to open the tool window.

2. Enter the text to find.
3. Add a **File mask:** when needed, such as `*.java` or `*.kt`.
4. Turn on **Match Case**, **Whole Words**, or **Regular Expression**.
5. Use **Include Git-ignored files**, **Include generated directories**, and **Follow symbolic links** to control what is searched.
6. Choose a scope: **In Project**, **Module**, **Directory**, or **Custom Scope**.

Results are grouped by file. Choosing a result opens it at the matching position in the editor.

## Replace in the project

1. Open project search and click **Toggle Replace** to show the replacement field.
2. Enter the new text in **Replace with**.
3. Click **Replace All…**.
4. In the **Replace in Files** preview, review each file and clear the ones you do not want to change.
5. Click **Replace All…** again to apply the changes.

Replacement keeps the original encoding, BOM, and line endings. If a file changes on disk after the preview opens, that file is skipped instead of being overwritten. Lithe records local history for the affected files before replacing.

## Go to a declaration, implementation, or usage

Put the caret on a symbol and use the shortcuts below. You can also right-click in the editor and use the **Go To** menu to choose **Definition**, **Implementations**, or **Super Declaration**.

| Action | macOS | Windows/Linux |
|---|---|---|
| Go to declaration or usages | <kbd>⌘</kbd>+<kbd>B</kbd> or <kbd>F12</kbd> | <kbd>Ctrl</kbd>+<kbd>B</kbd> or <kbd>F12</kbd> |
| Go to implementation | <kbd>⌥</kbd>+<kbd>⌘</kbd>+<kbd>B</kbd> | <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>B</kbd> |
| Go to super declaration | <kbd>⌘</kbd>+<kbd>U</kbd> | <kbd>Ctrl</kbd>+<kbd>U</kbd> |
| Find usages | <kbd>Shift</kbd>+<kbd>F12</kbd> | <kbd>Shift</kbd>+<kbd>F12</kbd> |
| Rename symbol | <kbd>F2</kbd> or <kbd>Shift</kbd>+<kbd>F6</kbd> | <kbd>F2</kbd> or <kbd>Shift</kbd>+<kbd>F6</kbd> |
| Quick documentation | <kbd>F1</kbd> | <kbd>F1</kbd> |
| Back | <kbd>⌃</kbd>+<kbd>⌥</kbd>+<kbd>←</kbd> | <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>←</kbd> |
| Forward | <kbd>⌃</kbd>+<kbd>⌥</kbd>+<kbd>→</kbd> | <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>→</kbd> |

Navigation needs the language plugin and its language server. If nothing is found, check that the plugin is installed and the project has finished loading.

## Go to a line

Right-click in the editor and choose **Go To → Line…**, then enter the line number. You can also click the line and column indicator in the status bar.

## Adjust search settings

1. Open **Settings → Tools → Search**.
2. Under **File size limits (MiB)**, change **Search files up to** or **Replace files up to**.
3. Apply the change.

These settings apply to every project. Raising a limit uses more memory while searching and replacing. File-name search is not affected by the file size limit.

## Related

- [Editor](/docs/editor/)
- [Project tree](/docs/project-tree/)
- [Keymap](/docs/keymap/)
