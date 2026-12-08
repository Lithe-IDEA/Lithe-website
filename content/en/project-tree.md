---
title: Project tree
description: Create, rename, and delete files, copy paths, and exclude folders in the project tree.
---

The project tree shows the project’s workspace folder and the files inside it. It sits beside the editor after you open a project and is used to browse files, run file operations, and hand files to other programs.

## Reveal the active file

1. Open the file you want to find.
2. Click **Reveal Active File in Project Tree** at the top of the project tree.

The tree expands to the file and selects it.

## Refresh the tree

Click **Refresh** at the top of the project tree. Lithe rereads the expanded folders and keeps the current expansion and selection, so you do not need to expand the tree from the root again.

## Create, rename, and delete items

To create an item inside a folder:

1. Right-click the folder in the project tree and choose **New**.
2. Choose **New File…** or **New Directory…**.
3. Enter a name and confirm.

To rename or delete an item, right-click it and choose **Rename…** or **Delete…**.

The delete dialog offers two choices:

- **Move to Trash** keeps the item recoverable from the system trash.
- **Delete Permanently** cannot be undone.

Before deleting an item, Lithe saves local snapshots of the affected files. See [Local history](/docs/local-history/).

## Select several items

On macOS, hold <kbd>⌘</kbd> and click to add items one by one. On Windows/Linux, hold <kbd>Ctrl</kbd> and click. Hold <kbd>Shift</kbd> and click to extend the selection.

Right-click the selection and choose a batch delete command such as **Delete 3 Items…**. The number follows the selection. Confirmation applies the same trash or permanent-delete rules.

## Copy a path

1. Right-click a file or folder and choose **Copy Path / Reference**.
2. Choose **Copy Path** for the full path, or **Copy Relative Path** for the path relative to the project root.

## Open with another program

Right-click a file to:

- Choose **Open In → Finder** on macOS or **Open In → File Explorer** on Windows to show it in the system file manager.
- Choose **Open In → Terminal** to open a terminal in the file’s folder.
- Choose **Open in Browser** to open HTML and other browser-viewable files in the default browser.
- Choose **Open With** to pick a registered program, or **Other…** to browse for one.

## Compact middle folders

A folder that contains only one subfolder is shown on a single row, such as `a/b/c`.

1. Click **View Options** at the top of the project tree.
2. Turn **Compact Middle Folders** on or off.

The option is on by default.

## Read the file icons

The project tree shows dedicated icons for common files, including `.gitignore` and `.gitattributes`, `go.mod` and `go.sum`, Makefile, `package.json` and common lock files, README, LICENSE, and Java, Lua, Zig, Protobuf, GraphQL, CMake, and Gradle files.

## Exclude a folder from indexing

When a generated or third-party folder does not need indexing, exclude it:

1. Right-click the folder and choose **Mark Directory as**.
2. Choose **Excluded**.

To index it again, right-click it and choose **Cancel Exclusion**.

## Expand and collapse all

Click **Expand All** at the top of the project tree to open the tree, and **Collapse All** to close it. Expanding all stops after 512 folders. When the project has more, Lithe shows **Some folders were not expanded: the project has too many.**

> [!NOTE]
> Lithe hides `.git`, `.worktree`, `.worktrees`, `.DS_Store`, and `.lithe` by default. Build and cache folders are hidden only when the relevant plugin declares them.

## Related

- [Search and navigation](/docs/search/)
- [Local history](/docs/local-history/)
- [Large files](/docs/large-files/)
