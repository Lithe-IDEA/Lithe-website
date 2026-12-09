---
title: 反馈问题
description: 在 GitHub 上搜索重复、选择模板并提交可复现的问题或功能建议。
---

Lithe 的问题和功能建议都提交到 GitHub。仓库关闭了空白 Issue，必须选择一个模板并填写必填字段。

## 先搜索重复

1. 打开 [Lithe 的 Issue 列表](https://github.com/1lck/Lithe-IDEA/issues)。
2. 用报错信息、功能名称或操作路径搜索已有 Issue。
3. 找到重复时在现有 Issue 中补充信息，不要另开一条。

## 选择模板

打开 [新建 Issue](https://github.com/1lck/Lithe-IDEA/issues/new/choose)，选择“Bug report / 问题报告”或“Feature request / 功能建议”。

## 提交问题报告

问题报告要求填写这些字段：

- “Platform / 平台”：macOS、Windows 或“Other / 其他”；Linux 选“Other / 其他”，并在“OS and architecture / 操作系统与架构”里写明发行版。
- “Area / 模块”：问题所在的编辑器、语言服务、运行、调试、终端、Git 等区域。
- “Lithe version / Lithe 版本”：发布版本号或 commit SHA，版本号可以在 **设置 → 关于** 里看到。点那里的 **复制**，会一次复制版本、平台、构建和运行时，可以直接粘贴到“Environment / 环境信息”。
- “Priority / 优先级”：按对使用的影响选择 P0、P1 或 P2。
- “Checklist / 提交前检查”：确认已搜索重复，并已移除敏感信息和个人数据。

建议再填写“OS and architecture / 操作系统与架构”、“Environment / 环境信息”、“Steps to reproduce / 复现步骤”、“Expected behavior / 预期行为”、“Actual behavior / 实际行为”和“Screenshots or recordings / 截图或录屏”。

1. 写最小且稳定的复现步骤，说明预期结果和实际结果。
2. 在“Logs or diagnostic output / 日志或诊断输出”中用代码块粘贴相关输出，并删掉敏感信息和个人数据。
3. 有截图或录屏时附上，帮助说明界面问题。
4. 勾选提交前检查，然后提交。

日志可以从 [日志与诊断](/docs/logs/) 里导出。导出包已经脱敏，适合直接附在 Issue 中。

## 提交功能建议

功能建议要求填写：

- “Problem to solve / 要解决的问题”：当前哪个工作流不方便，影响是什么。
- “Proposed solution / 建议方案”：希望看到的行为或操作流程。
- “Target platform / 目标平台”：macOS、Windows、跨平台或其他。
- “Area / 模块”：建议涉及的编辑器、语言服务、Git、AI 等区域。
- “Priority / 优先级”：按影响选择 P0、P1 或 P2。
- “Checklist / 提交前检查”：确认已搜索重复建议。

还可以填写“Alternatives considered / 已考虑的替代方案”和“Additional context / 补充信息”，说明当前的替代做法、其他工具的处理方式、示例或链接。

写建议时先描述用户问题，再描述期望的行为。只写“希望加一个功能”通常不够，维护者需要知道它解决什么工作流问题。

## 相关内容

- [日志与诊断](/docs/logs/)
- [常见问题](/docs/faq/)
- [参与贡献](/docs/contribute/)
