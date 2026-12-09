---
title: Large files
description: See what Lithe keeps and turns off when it opens a large file.
---

Large files are often logs, exported data, or generated sources. Reading the whole file at once takes a lot of memory, and language servers cannot always process it in reasonable time. Lithe opens these files in a separate large-document mode: you can still edit and save them, but features that need the whole file are turned off.

## Open a large file

Open the file as usual. A local text file above the whole-file budget (16 MiB by default) and up to 2 GiB opens in large-document mode and shows a notification that lists what is available and what is off.

Large-document mode keeps:

- Syntax colors
- Editing, undo, and saving
- Find in the file
- Replacing matches one at a time

## See which features are off

The following features are not available in a large file:

- **Replace all**
- Language features such as completion, diagnostics, and the outline
- Auto-save
- Local history
- Git gutter marks and inline blame
- HTML and SVG previews

These features need to read or analyze the whole file. Turning them off avoids holding a huge file in memory and keeps language servers from stalling.

When a single line is longer than 20,000 bytes, only the first 20,000 bytes are colored. The rest is drawn as plain text so that scrolling and typing stay responsive.

## Find and replace in a large file

1. Right-click in the editor and choose **Find → Find** or **Find → Replace**.
2. Enter the text to find.
3. Use **Previous match** and **Next match** to move through matches.
4. Use **Replace current** when you want to replace a match.

The find bar explains that matches are located one at a time. **Replace all** is unavailable, and the message explains that it is disabled for large files. Individual replacements can still be undone.

## Save and keep the encoding

Saving streams the file to disk and compares it with the disk contents first. If another program changed the file, Lithe reports a conflict instead of overwriting it.

UTF-8 with a BOM, UTF-16, GBK, and other encodings are detected automatically. The encoding menu in the status bar still offers **Reopen with Encoding** and **Save with Encoding**, and the file keeps the chosen encoding after saving.

> [!NOTE]
> Large files in remote SSH workspaces do not open yet. On both macOS and Windows, large-file support covers local files only.

## Related

- [Editor](/docs/editor/)
- [Local history](/docs/local-history/)
- [Diffs](/docs/git-diff/)
