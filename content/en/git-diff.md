---
title: Diffs
description: Open a diff, review and stage change blocks, and resolve merge conflicts.
---

The diff view compares the staging area (the Git index) with your working files, side by side or in one column, and marks every change. You can review changes block by block and stage only the parts you need before committing.

## Open a diff

From the Commit tool window:

1. Double-click a file in the Commit tool window.
2. Or right-click it and choose **Show Diff**.

From the project tree:

1. Right-click a file in the project tree.
2. Choose **Git → Show Git Diff**.

The diff opens in the editor and names both versions and the file path at the top.

## Move through a diff

The toolbar offers these actions:

| Button | What it does |
|---|---|
| **Previous Difference**, **Next Difference** | Jump within the current file |
| **Previous File**, **Next File** | Switch between changed files |
| **Collapse unchanged fragments** | Hide lines that did not change |
| **Find in Diff** | Search inside the diff |
| **Side-by-side**, **Unified** | Change the layout |
| **Diff settings** | Open whitespace and close options |

**Diff settings** contains **Do not ignore whitespace**, **Ignore Whitespace**, **Collapse unchanged fragments**, and **Close diff**. Added or deleted files have content on one side only, so side-by-side is unavailable; Lithe says “Split view is unavailable for added or deleted files”.

## Stage or roll back a change block

Each block has controls between the line numbers:

- **Include block in commit**: stage just this block.
- **Exclude block from commit**: remove this block from the staging area.
- **Rollback Change Block**: discard the unstaged edits in this block.

**Rollback Change Block** asks for confirmation first and warns that the action cannot be undone. Click **Rollback** to confirm.

## Work with changes in the gutter

The editor gutter marks added, changed, and deleted lines against the Git index.

1. Click a change marker in the gutter to see the earlier text.
2. Choose **Stage This Change** or **Revert This Change**.

You cannot stage a file with unsaved edits; Lithe asks you to save it first: “Save the file to stage this change”. **Revert This Change** opens the diff and uses its rollback confirmation instead of discarding content directly.

To hide the markers, open **Settings → Version Control → Git** and turn off **Show Git Change Markers**.

## Resolve conflicts

When a merge, rebase, cherry-pick, or revert stops at conflicts, the Commit tool window shows the conflict count and **Resolve…**.

1. Click **Resolve…** to open **Resolve Conflicts**.
2. Select a file on the **Unmerged Files** tab.
3. Edit the conflict in the editor on the right and click **Save**.
4. Return to the Commit tool window and stage the file in the change list.

If a staged file still contains conflict markers, it appears on the **Staged Markers** tab. Save your resolution and stage the file again.

At a conflict, the editor shows the conflict count, with **Previous** and **Next** to move between conflicts.

## Common questions

Side-by-side is unavailable. An added or deleted file has content on one side only. Switch to **Unified**.

The stage action is unavailable. Save the file, then click the gutter marker again.

## Related

- [Commit](/docs/git-commit/)
- [Git history](/docs/git-history/)
- [Patches](/docs/patch/)
