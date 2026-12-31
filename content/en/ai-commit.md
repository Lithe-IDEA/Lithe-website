---
title: AI commit messages
description: Draft a commit message from staged text changes and review it before committing.
---

[Lithe Agent Manager](/docs/agent-manager/) sends staged text diffs to a model to draft a single commit subject in English or Simplified Chinese, following the interface language. Configure a provider and model in the [AI management window](/docs/ai-window/). You can generate a message without starting an agent conversation.

## Generate a commit message

1. Open **Commit**, check the files you want to include, and review the staged changes.
2. Click **Generate Commit Message (Lithe Agent Manager)** above **Commit message**. If several actions are available, look under **More commit message actions**.
3. If you already typed a message, review the draft in **Replace the commit message?** and click **Replace** or **Keep mine**.
4. Read and edit the **Commit message**, then click **Commit** when ready.

Generation fills in a draft. If the staged changes change during generation, Lithe discards the outdated result. Check the staged files and generate again.

## Troubleshoot generation

- If the action is missing, check the module under **Settings → Plugins → Installed**. If the action is disabled, [stage some changes](/docs/git-commit/) first.
- The module skips binary files and needs at least one text diff. A potentially sensitive file stops the request. Check the staged files before trying again.
- If the model request fails, check the key and available models in **AI Management (Lithe Agent Manager) → Providers**.

## Related

- [Commit](/docs/git-commit/)
- [GitHub](/docs/github/)
- [Inline edits](/docs/inline-edit/)
