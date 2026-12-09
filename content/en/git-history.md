---
title: Git history
description: Browse commits, file and line history, blame, branches, rebases, and stashes.
---

The **Log** tab of the Git tool window shows the repository’s commits, branches, and tags, along with each commit’s details. File and line history answer “who changed this line, and when”; blame puts the answer directly in the editor.

## Browse commit history

1. Click **Git** in the tool window bar.
2. Select the **Log** tab.

Branches and tags sit on the left, the commit list and graph in the middle, and **Commit details** with the commit’s changed files on the right.

Narrow the list with the filters at the top:

- **Text or hash**
- **Branch**
- **User**
- **Date**
- **Paths**

Select a commit to see its author, time, message, and changed files. Double-click a file to open its diff in that commit.

## Browse file history

1. Right-click a file in the project tree.
2. Choose **Git → Show History**.

The **Log** tab now lists only commits that changed this file.

## Browse line history

1. Put the caret on a line in the editor, or select several lines.
2. Right-click and choose **Show Line History**.
3. Review the commits that touched those lines in the **Line History** dialog.

Line history uses the editor’s current text, so unsaved edits are included. Click a commit to open the file’s diff in that commit.

## View blame

In the editor:

1. Right-click the editor text and choose **Git → Annotate with Git Blame**.
2. Or right-click the line-number gutter and choose **Annotate with Git Blame** directly.

Result: a column appears beside the line numbers. Lines from the same commit form one block showing the modification date and author, newer blocks are tinted warm and older ones fade toward gray. Hover a block to preview the commit; click it to jump to that commit in **Git Log**. Right-click the column for **Show in Git Log** or **Close Annotations**; the editor’s context menu item also changes to **Close Annotations**.

Without opening the file: right-click it in the project tree or the Commit tool window and choose **Git → Annotate with Git Blame** (in the Commit tool window the item is **Annotate with Git Blame** directly). The **Annotations: _file path_** dialog lists the commit hash, author, and date of every line.

Inline blame is off by default. To show it for the caret line automatically, open **Settings → Version Control → Git** and enable **Show Inline Git Blame**. Lithe reads Git only when you save the file or HEAD moves, and keeps the previous annotation until then.

## Manage branches and remotes

The toolbar on the left of the **Log** tab offers:

- **Find Branch**: search the branch and tag list.
- **Fetch**: fetch from the remote. The Git tool window menu also has **Fetch All Remotes** and **Fetch Options…**.
- **Update Current Branch**: update the current branch from its upstream.
- **Delete Selected Branch**: delete the selected branch.
- **Compare with Working Tree**, **Compare with Current**: compare the selected reference with the working tree or the current branch.

Right-click a branch or tag for **Merge into Current Branch** or **Rebase Current Branch onto…**. These actions ask for confirmation first; Git refuses operations it does not allow.

## Rebase commits

1. Right-click a commit on the **Log** tab and choose **Edit History → Rebase from Here…**.
2. In **Rebase from Here**, choose an action for each commit and use **Up** or **Down** to change the order.
3. Click **Start Rebase**.

If the rebase stops at a conflict, the Commit tool window shows the operation and offers **Continue**, **Skip**, and **Abort**. Resolve the conflicts before continuing.

## Stash changes

A stash keeps uncommitted changes in Git temporarily. It does not create a commit, and it is not the staging area.

1. Open the Commit tool window and select the **Stash** tab.
2. Click **Stash Changes**, write a message, select **Include untracked files** if needed, then confirm.

The stash appears under **Git Stashes**; when there is none, Lithe shows **No stashes**. Right-click a stash to **Apply stash**, **Pop stash**, or **Drop stash**. Apply keeps the stash; pop applies it and then removes it.

## Common questions

A commit is missing. Clear the **Text or hash**, **Branch**, **User**, **Date**, or **Paths** filters, then click **Refresh Log**.

A rebase cannot start. Finish the rebase in progress before starting another one.

## Related

- [Commit](/docs/git-commit/)
- [Diffs](/docs/git-diff/)
- [Worktrees](/docs/worktree/)
