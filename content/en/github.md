---
title: GitHub
description: Connect your GitHub account, follow issues, and review or create pull requests in the editor.
---

The bundled GitHub module lists pull requests (PRs), issues, your inbox, notifications, and checks in the right tool window. Open a title to read the details in an editor tab alongside your code.

## Sign in and choose a repository

1. Open a trusted project and choose **GitHub** from the right tool window bar or the command palette.
2. Open the **GitHub account** menu and choose **Sign in with GitHub**.
3. Click **Copy device code**. Enter the code on [GitHub’s device page](https://github.com/login/device), review the requested access, and authorize the connection.
4. Back in Lithe, leave **Repository** blank to detect the repository from your project’s `origin`. To specify a different repository, enter `owner/name` and click **Go**.

The module connects to github.com through browser authorization. Sign in here even if you used the older integration. Confirming **Sign out locally** clears this module’s local sign-in. To revoke access on GitHub, go to **Settings → Applications** on GitHub.

## Find issues and review requests

1. Choose **PRs** or **Issues** and filter by author, repository, or label. To find pull requests awaiting your review, choose **My review requested** in the review filter.
2. Click a title. You can keep tabs such as `PR #73 · owner/repo` and `Issue #88 · owner/repo` open together.
3. Read the description and comments in **Conversation**. Write a reply and click **Comment** to post it.

Use **Inbox** to follow items involving you across repositories. **Notifications** lists GitHub messages, and **Checks** shows check results.

To customize the status icons in the list, open **GitHub account → Status colors**. Select a status, enter a color in `#RRGGBB` format, check the preview, and click **Save color**. To reset it, choose **Restore color**.

## Review, check out, or merge a PR

1. Open a PR and read **Commits** and **Checks**.
2. Choose a file in **Files** to compare changes side by side. Read the discussion in **Review threads**.
3. In **Conversation**, choose **Approve** or **Request changes**. Include a comment explaining any changes you request.

To run the code locally, click **Check out**, review the proposed new branch, and click **Confirm check out**. Resolve any local branch name conflict first. Checking out and publishing branches require a single-folder local workspace and use your local Git configuration and credentials.

For an open PR that GitHub reports as mergeable, click **Merge**. Choose **Create a merge commit**, **Squash and merge**, or **Rebase and merge**. Check the target branch and commit, then click **Confirm merge**.

## Create a PR from your branch

1. Click **New PR**. Check **Head branch** and **Base branch**. Leave the base blank to use the repository default.
2. If the current branch is unpublished, click **Publish branch**. Verify the `origin` repository, branch, and commit before clicking **Confirm push**.
3. Click **Compare remote branches** to inspect the commits and files. The comparison includes only commits already on the remote.
4. Enter a **Title** and **Description**. Select **Create as draft** if needed.
5. Click **Preview** to review the form, then click **Create**.

Publishing updates the remote branch. Creating the PR is a separate step. Return to **PRs** and click **Refresh** to find it.

## Related

- [Commit](/docs/git-commit/)
- [AI commit messages](/docs/ai-commit/)
- [Install and manage plugins](/docs/plugins-manage/)
