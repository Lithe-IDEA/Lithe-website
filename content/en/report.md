---
title: Report a problem
description: Search for duplicates, choose an issue form, and submit a reproducible problem or feature request.
---

Report problems and suggest features on GitHub. The repository disables blank issues, so you must choose a form and fill in its required fields.

## Search for duplicates first

1. Open the [Lithe issue list](https://github.com/1lck/Lithe-IDEA/issues).
2. Search existing issues by error text, feature name or the path you took.
3. If an issue already exists, add your information there instead of opening another one.

## Choose a form

Open [New issue](https://github.com/1lck/Lithe-IDEA/issues/new/choose) and choose “Bug report / 问题报告” or “Feature request / 功能建议”.

## Submit a bug report

The bug report asks for:

- “Platform / 平台”: macOS, Windows or “Other / 其他”. On Linux, choose “Other / 其他” and name your distribution under “OS and architecture / 操作系统与架构”.
- “Area / 模块”: the editor, language support, run, debug, terminal, Git or another area.
- “Lithe version / Lithe 版本”: the release version or commit SHA. You can find the version under **Settings → About**. Its **Copy** button copies the version, platform, build and runtime at once, ready to paste into “Environment / 环境信息”.
- “Priority / 优先级”: P0, P1 or P2, based on the impact on your work.
- “Checklist / 提交前检查”: confirm that you searched for duplicates and removed secrets and personal data.

Also fill in “OS and architecture / 操作系统与架构”, “Environment / 环境信息”, “Steps to reproduce / 复现步骤”, “Expected behavior / 预期行为”, “Actual behavior / 实际行为” and “Screenshots or recordings / 截图或录屏” when they apply.

1. Give the smallest reliable reproduction, the expected result and the actual result.
2. Paste relevant output into “Logs or diagnostic output / 日志或诊断输出” in a code fence, and remove secrets and personal data.
3. Attach screenshots or recordings when they help explain an interface problem.
4. Tick the checklist and submit.

You can export logs from [Logs and diagnostics](/docs/logs/). The exported bundle is already redacted and can be attached directly.

## Submit a feature request

The feature request asks for:

- “Problem to solve / 要解决的问题”: which workflow is difficult today, and what impact it has.
- “Proposed solution / 建议方案”: the behavior or workflow you would like.
- “Target platform / 目标平台”: macOS, Windows, cross-platform or other.
- “Area / 模块”: the editor, language support, Git, AI or another area.
- “Priority / 优先级”: P0, P1 or P2, based on the impact.
- “Checklist / 提交前检查”: confirm that you searched for duplicate suggestions.

You can also fill in “Alternatives considered / 已考虑的替代方案” and “Additional context / 补充信息” with workarounds, how other tools handle it, examples or links.

Describe the user problem before the proposed behavior. “Please add a feature” alone usually is not enough; maintainers need to understand the workflow it solves.

## Related

- [Logs and diagnostics](/docs/logs/)
- [FAQ](/docs/faq/)
- [Contribute](/docs/contribute/)
