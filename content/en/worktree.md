---
title: Worktrees
description: Create, open, and remove Git worktrees for parallel tasks and agents.
---

A Git worktree is another checkout of the same repository. Each worktree has its own working files and current branch, while sharing the repository’s objects and branch references. When several tasks touch the same repository, worktrees save you from switching branches back and forth and keep two agents from editing the same checkout.

## Open the worktree list

1. Click **Git** in the tool window bar.
2. Select the **Worktrees** tab.

The list shows every worktree in the repository with its branch and state. The search box filters by worktree name or path, and **Refresh worktrees** reads the list again.

## Create a worktree

1. Click **New Worktree**.
2. Choose a **Worktree mode**:
   - **Create a new branch**
   - **Use an existing local branch**
   - **Detached HEAD**
3. Choose a **Starting reference**; for a new branch, enter a **New branch name**. For a detached HEAD, you can name a commit in **Commit revision (optional)**; leave it empty to use the selected reference.
4. Choose the new checkout folder in **Destination directory**.
5. Under **After creating**, choose **Stay in this workspace** or **Open in the current window**.
6. Click **Create**.

To register a worktree without populating its files, select **Do not populate files yet (--no-checkout)**.

The create dialog has no option to open a new window. Create the worktree, then use its context menu in the list.

## Open a worktree

1. Right-click a worktree in the list.
2. Choose **Open in Current Window** or **Open in New Window**.

The current worktree cannot be opened again; **Current** marks it in the list. The primary worktree cannot be removed or locked.

## Remove a worktree

1. Right-click a worktree and choose **Remove Worktree…**.
2. In the **Remove worktree?** dialog, confirm **Remove Worktree**.

Lithe checks the worktree’s state before removing it. If Git refuses because files have changed, Lithe opens a review; choose **Review Force Remove…**, then confirm **Force Remove**. A forced removal permanently deletes uncommitted and untracked files in that worktree, but keeps the branch.

## Lock a worktree

Right-click a worktree and choose **Lock Worktree** to protect it from removal; choose **Unlock Worktree** to reverse that.

## Check states and clean up records

The list shows **Current**, **Modified**, **Locked**, **Path Missing**, or **Available**.

- **Path Missing**: the checkout directory was moved or deleted.
- **Prune Stale Records**: remove Git registrations whose checkout directories no longer exist. Branches are not deleted.
- **Repair Worktree Records**: repair the links between the repository and its worktrees.

> [!NOTE]
> Worktrees are partially implemented on both macOS and Windows. See the [feature matrix](/docs/matrix/) for the current state.

## Work in parallel with several agents

Give each agent its own worktree and open it in its own window. Each agent then has a separate checkout and current branch, so their edits do not overwrite each other; committing in a window commits only the files staged in that checkout.

## Related

- [Commit](/docs/git-commit/)
- [Git history](/docs/git-history/)
- [Get started with agents](/docs/agent-start/)
