---
title: Commit
description: Stage changes, write a message, and commit them from the Commit tool window.
---

The Commit tool window brings the working tree’s changes, the staging area, and the commit area into one place. Lithe commits staged files only; **Commit** stays unavailable when nothing is staged or the commit message is empty.

## Open the Commit tool window

Click **Commit** in the tool window bar. The window has three tabs: **Commit**, **Stash**, and **Shelf**.

The **Commit** tab holds the change list and the commit area. Each file has a checkbox that stages or unstages it; staged files are marked **Staged** and the others **Unstaged**.

## Stage the changes to commit

1. In the change list on the **Commit** tab, select the checkbox of each file you want to commit.
2. To stage every file in the current ChangeList, click **Stage all files in current ChangeList** on the toolbar.
3. To unstage, clear a file’s checkbox or click **Unstage all changes**.

The staged count above the commit area follows your selection, and the commit includes only those files.

## Write a message and commit

1. Type a **Commit message**, or [draft it with Lithe Agent Manager](/docs/ai-commit/) and review the result.
2. Click **Commit**.

Lithe commits the staged files and removes them from the change list.

- To replace the last commit, select **Amend**.
- To push after committing, click **Commit and Push…**.
- If **Commit** is unavailable, check that something is staged and that the message is not empty.

## Work with ChangeLists

ChangeLists group changes so unrelated edits can be committed separately.

1. Select **Default ChangeList** above the changes, or click **New ChangeList**.
2. Right-click a file and choose **Move to ChangeList**.
3. To rename or delete a list, use **Rename ChangeList** or **Delete ChangeList**.

Only one ChangeList can be committed at a time. If another list still has staged files, Lithe asks you to unstage them before committing the current list.

## Commit across repositories or submodules

When the workspace has several Git repositories or the commit touches a submodule, Lithe prepares a plan first. If the plan needs confirmation, **Review repository commits** opens and lists what each repository will commit; nothing runs until you confirm. If some repositories fail, the results offer **Review and Retry…**.

With **Update parent repository references** selected, committing a submodule also commits its new reference in the parent repository. A push sends submodules before their parents.

## Set your commit identity

1. Open **Settings → Version Control → Git**.
2. Under **Commit Identity**, fill in **Author name (user.name)** and **Author email (user.email)**.
3. Choose **Repository (Local)** or **User (Global)**, then save.

The same page sets **Path to Git executable** and **Commit Signing (GPG / SSH)**.

## Complete Git authentication

When a Git operation you started needs a user name, password, token, or passphrase, Lithe shows **Git Authentication**. Type the answer in **Answer** and click **OK**.

The answer goes to this Git process only; Lithe does not save it. If the remote rejects the credentials, you can retry once and type them in Lithe instead of using the credential helper. Background refreshes never open this dialog; they fail instead.

## Common questions

Commit is grayed out. Check that a file is staged and that **Commit message** is not empty.

Lithe says another ChangeList has staged files. Switch to that list, unstage its files, then return to the current list to commit.

## Related

- [Diffs](/docs/git-diff/)
- [Git history](/docs/git-history/)
- [Patches](/docs/patch/)
- [GitHub](/docs/github/)
