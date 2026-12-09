---
title: Inline edits
description: Select code, let AI rewrite it, and accept or reject the diff.
---

An inline edit lets you describe a change in the editor: the AI returns replacement code, Lithe shows a line-by-line diff, and nothing is written until you click **Accept**. An accepted edit is a single undoable change.

## Before you start

- Open a writable file; read-only files cannot be edited inline.
- Have a provider with a credential in your Codex or Claude configuration. Without one, Lithe reports **No AI provider with a credential was found in the Codex or Claude configuration.**
- To pin a provider, set **Provider** in **Settings → AI → Generation**. Inline edits and commit messages share these options.

## Edit the selection with AI

1. Select the code to change. With no selection, the edit covers the line at the caret.
2. Choose **Inline Edit with AI** from the editor context menu.
3. In **Edit selection with AI**, check the scope shown under the title: **Editing the selection** or **Editing the current line**.
4. Under **Provider**, choose **AI settings default**, **Codex**, or **Claude**.
5. Describe the change. The field suggests **What should change? Leave empty to improve the code.**
6. Press Enter or click **Generate edit**. While it runs, the dialog shows **Generating…** and offers **Cancel**.

## Review and accept the edit

When the answer arrives, the dialog title becomes **Review the AI edit**, and the list marks removed and added lines with `-` and `+`.

1. Read the diff.
2. Click **Accept** to write the result; you can undo it afterwards.
3. Click **Reject** or **Cancel** to discard the result and leave the file unchanged.

If the model returns nothing, the dialog warns **The model returned an empty replacement. Accepting deletes the selection.**, and only **Accept** deletes it. When the model changes nothing, the dialog says **The model changed nothing.**

If the file changes while you review, Lithe writes nothing and reports **The file changed while the edit was reviewed. Nothing was applied.** Start the inline edit again.

## Troubleshooting

If Lithe reports “Select some code first.”, the caret is on an empty line, so there is no text to replace. Select some code or move the caret to a line with content.

If Lithe reports “This file is read-only.”, the file cannot be written from the editor. Make it writable or use another file.

If no AI provider is found, sign in to Codex or Claude, or choose another **Provider** in **Settings → AI → Generation**.

If the edit failed with a single sentence and a code, check the key and model, then try again. Lithe shows only the HTTP status or a stable error code, never the provider’s response body.

## Related

- [Get started with agents](/docs/agent-start/)
- [AI commit messages](/docs/ai-commit/)
- [Editor](/docs/editor/)
