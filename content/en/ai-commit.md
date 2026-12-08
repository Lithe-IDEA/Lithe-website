---
title: AI commit messages
description: Draft a commit message from staged changes, and generate a pull request description.
---

**Generate commit message** in the Commit tool window reads the staged files of the current change list, asks the AI for a draft, and puts it in the **Commit message** field. Generating never stages, commits, or pushes, and it does not change your Git state.

The GitHub tool window uses the same provider settings to draft a pull request title and description.

## Before you start

- The project is a Git repository with files staged for the commit.
- Your Codex or Claude configuration has a provider with a credential. Without one, Lithe reports **No AI provider with a credential was found in the Codex or Claude configuration.**
- To pin a provider or set the language and body, use **Settings → AI → Generation** first.

## Generate a commit message

1. Open the **Commit** tool window and make sure the files to commit are checked and staged.
2. Click **Generate commit message** beside the commit buttons.
3. While it runs, the button becomes **Cancel generation**; click it to stop.
4. When it finishes, the message appears in the **Commit message** field. Review or edit it, then click **Commit**.

Only staged content in the current change list is used; changes in other repositories and unstaged files stay out. If the staged changes change during generation, Lithe reports **The staged changes changed while the message was generated. Generate it again.** and does not apply the old result.

## Replace a message you already typed

When the **Commit message** field is not empty, a generated message does not overwrite it. Lithe asks **Replace the commit message?** instead:

- **Replace** puts the generated message in place of your text.
- **Keep mine** keeps your text and discards the draft.

If you type more while the question is open, Lithe keeps that new text and does not overwrite it with the generated message.

## Match your team’s habits

1. Open **Commit options** in the commit area and expand **AI**.
2. Write requirements in **Generation instructions**, such as tone, format, or what to leave out; empty adds nothing.

You can also set these in **Settings → AI → Generation**:

- **Provider**: **Automatic (Codex, then Claude)**, **Codex only**, or **Claude Code only**.
- **Output language**: **Follow the interface language**, **Simplified Chinese**, or **English**.
- **Generate a commit body**: add a body below the title.

These are Lithe’s own preferences and do not change the Codex or Claude configuration.

## Generate a pull request title and description

1. Open the **GitHub** tool window: click **GitHub** in the tool window bar on the left.
2. Click **New Pull Request…**.
3. Check the current branch shown on the left, and choose the branch to merge into under **Base branch**.
4. Click **Generate Description** beside **Description (Markdown)**.
5. When it finishes, the **Title** and description fill the form and switch to preview. Review them, then click **Create Pull Request**.

Generating only fills the form and does not create the pull request; nothing is submitted until you click **Create Pull Request**. If the branch is detached or has not been pushed, the form blocks creation and explains why.

## Troubleshooting

If the button is unavailable, check that the current change list has staged files, that no other change list has staged files, and that no commit is running. If any of these does not hold, **Generate commit message** is unavailable.

If Lithe reports “The AI provider did not answer within 45 seconds.”, the provider did not respond in time. Try again later or choose another **Provider**.

If Lithe reports “The AI provider response is larger than 2 MiB.”, the answer is too large and Lithe will not use it. Stage less and try again.

If an HTTP status appears, check the key, quota, and model for that status, then try again. Lithe shows the status only and never the provider’s response body.

## Related

- [Commit](/docs/git-commit/)
- [GitHub](/docs/github/)
- [Inline edits](/docs/inline-edit/)
