---
title: Local history
description: Review file snapshots, compare changes, and restore deleted files with local history.
---

Local history keeps snapshots that Lithe takes as you edit, save, rename, or delete a file. It does not depend on Git, so you can recover earlier content or a deleted file even when the project has no commits.

Snapshots are stored in the user application data folder. They are not written into the project or the installation folder.

## View a file’s history

1. Right-click the file in the project tree and choose **Show Local History**.
2. The window title shows **Local History: _file_**, with snapshots listed by time on the left.
3. Select a snapshot to compare it side by side with the current content on the right.

When there are no snapshots, the window shows **No local history for this file yet.**

## Restore file content

1. Select the snapshot to restore in the file history.
2. Click **Restore**.

The restore becomes a normal edit in the editor and can be undone. Lithe records another snapshot before restoring, so the restore itself does not lose the previous state.

## Label or delete a snapshot

- Select a snapshot, enter a name in the **Label** field, and click **Label**.
- To delete a snapshot, select it and click **Delete**.

Labels mark important versions. Deleting a snapshot does not change the current file.

## Review folder or project changes

1. Right-click a folder or the project root in the project tree and choose **Show Local History**.
2. Select a change in the **Changes** column.
3. Select a file in the **Files** column to see that version in a side-by-side diff on the right.

The filter at the top switches between **All** and **Deleted**. Files that no longer exist carry a **Deleted** badge. When there are many changes, the window shows only recent records and displays **Showing the most recent changes only.**

## Restore a deleted file

1. Open the local history of the folder that contained the file.
2. Click **Deleted**.
3. Select the change that deleted the file.
4. In **Files**, select the entry marked **Deleted**.
5. Click **Restore**.

The file returns to its original relative path, and missing parent folders are created again.

## See when snapshots are taken

Lithe records snapshots around these operations:

- Saving a file
- Renaming or deleting a file
- A change to the file on disk by another program
- Before Replace in Files
- When discarding unsaved changes or resolving a file conflict
- Before a Git update, checkout, hard reset, or rollback
- Before deleting a file from the project tree

> [!NOTE]
> Remote SSH workspaces do not keep local history yet.

## Related

- [Diffs](/docs/git-diff/)
- [Project tree](/docs/project-tree/)
- [Git history](/docs/git-history/)
