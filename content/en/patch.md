---
title: Patches
description: Export the working tree, staged changes, or a commit as a patch, then apply it.
---

A patch is a text file that records a set of file changes. Lithe can export the working tree, the staged changes, or a single commit as a `.patch`, and can apply a patch to the current repository after checking it. Applying a patch changes files and the index; it does not create a commit.

## Export a patch

From the Commit tool window:

1. Open the Commit tool window.
2. Click **View Options** on the toolbar.
3. Choose **Export Working Tree as Patch…** or **Export Staged Changes as Patch…**.
4. Choose a location in the save dialog and save the file.

From commit history:

1. Right-click a commit on the **Log** tab of the Git tool window.
2. Choose **Export Commit as Patch…**.

Lithe writes the patch to the file you chose and says “Patch exported.” The save dialog suggests `changes.patch`.

The initial commit has no parent to diff against, so it cannot be exported. Lithe says: “Exporting the repository’s initial commit is not supported. Select a later commit to export its changes.”

## Apply a patch

1. From **View Options** in the Commit tool window, choose **Apply Patch…**.
2. Select a `.patch` or `.diff` file.
3. Wait for the check to finish in the **Apply Patch** dialog.
4. Select **Also update staging area** or **Apply in reverse** if needed.
5. Make sure the status is **Check passed · ready to apply**, then click **Apply Patch**.

The patch is written to the working tree; with **Also update staging area**, the index changes too. Lithe then refreshes Git status and open files and says “Patch applied. Git status and open files are being refreshed.”

Nothing changes before the check passes. Changing an option or clicking **Check Again** checks the patch with the new option. The file list shows each path, rename, binary mark, and line counts; when Git refuses the patch, its diagnostics appear there.

## Limits

- The patch must be a UTF-8 file whose original bytes have not been rewritten.
- The patch cannot exceed 32 MiB.
- If the repository has unsaved files, save or close them, then check the patch again before applying it.
- The initial commit cannot be exported as a patch.

## Common questions

Apply Patch is unavailable. The status must be **Check passed · ready to apply**. If the check fails, use the Git diagnostics in the file list to fix the patch or options, then click **Check Again**.

The patch is too large or badly encoded. Generate a UTF-8 patch within the 32 MiB limit.

## Related

- [Commit](/docs/git-commit/)
- [Diffs](/docs/git-diff/)
- [Git history](/docs/git-history/)
