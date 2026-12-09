---
title: GitHub
description: Sign in, review, create, merge, and check out pull requests from Lithe.
---

The GitHub tool window brings this repository’s pull requests into the IDE: filter the list, read conversations, view file diffs, check reviews, and merge or check out a branch. Sign-in uses GitHub’s device code flow, and the token is kept in the system credential store.

## Sign in to GitHub

1. Open **Settings → Version Control → GitHub**.
2. Under **GitHub Account**, click **Sign In to GitHub**.
3. Lithe shows **Enter this code on GitHub:** and a user code. Click **Copy Code**, then **Open in Browser**.
4. Enter the code on the GitHub page and authorize Lithe.
5. Return to Lithe and wait for **Connected as _username_**.

If the code expires, Lithe says: “The code expired before it was entered on GitHub. Try again.” If authorization is denied, it says: “The authorization was denied on GitHub.”

## Open the GitHub tool window

Click **GitHub** in the tool window bar. At the top, filter by **Pull request state**—**Open**, **Closed**, or **All**—and click **Refresh** to read the list again.

Select a pull request to see its details on the right.

> [!NOTE]
> The GitHub tool window appears only in local workspaces. Remote workspaces do not provide it.

## Review a pull request

The details have three tabs:

- **Conversation**: the description and comments. Use **Edit Markdown** or **Preview Markdown** to switch between editing and preview.
- **Files**: the changed files. Click **View diff** to open a read-only diff; when a text diff is unavailable, Lithe tells you to open the pull request on GitHub.
- **Checks & Reviews**: **Checks** and **Review threads**. An empty state appears when there are no review threads.

On the **Conversation** tab, write a comment and choose **Comment**, **Approve**, or **Request Changes**. **Request Changes** requires text explaining what should change.

## Create a pull request

1. Click **New Pull Request…** on the tool window toolbar.
2. Choose a **Base branch**, then fill in **Title** and **Description (Markdown)**.
3. Select **Create as draft** if needed.
4. Click **Create Pull Request**.

**Generate Description** drafts the title and description from the branch comparison. It only fills the form; nothing is created until you click **Create Pull Request**.

## Merge a pull request

1. In the status panel at the bottom of the pull request, choose a **Merge method**: **Merge commit**, **Squash and merge**, or **Rebase and merge**.
2. Click **Merge…**.
3. Click **Confirm Merge** in the confirmation.

Only an open, non-draft pull request that GitHub reports as mergeable can be merged. Conflicts, drafts, a closed pull request, or a missing sign-in are explained in the status panel.

## Check out a pull request

1. Click **Review Checkout** in the pull request details.
2. Check the branch name under **Local branch: _branch_**.
3. Click **Check Out Branch**.

If a local branch with that name already exists, Lithe refuses the checkout and asks you to rename or remove it, then review again. A successful checkout is confirmed with the branch name.

## Common questions

The GitHub tool window is empty. Make sure you are signed in and the workspace is local; remote workspaces do not show the GitHub tool window.

No pull requests appear. Check whether **Pull request state** hides open or closed items, then click **Refresh**.

A pull request cannot be merged. Read the status panel: drafts, conflicts, a closed pull request, or a missing sign-in all block merging.

## Related

- [Commit](/docs/git-commit/)
- [Git history](/docs/git-history/)
- [AI commit messages](/docs/ai-commit/)
