---
title: Lithe Agent Manager
description: 选择对话或文本生成的入口，配置模型、会话和 CLI。
---

Lithe Agent Manager 是随桌面版预装的 AI 模块。想让 Agent 在项目里执行任务，需要安装对应的 Agent 插件并登录它的 CLI。只想修改一段代码或起草提交信息，配置好模型供应商就可以直接使用。

## 选择入口

| 想做什么 | 从哪里开始 |
|---|---|
| [和 Agent 对话](/docs/agent-start/) | 右侧的 **Agents（Lithe Agent Manager）**。可以把对话放进编辑器标签 |
| [接入其他 Agent](/docs/agent-plugins/) | 在 **设置 → 插件 → 插件市场** 里安装对应插件 |
| [查看历史、用量和资源库](/docs/ai-window/) | 在命令面板运行 **AI 管理（Lithe Agent Manager）** |
| [让 AI 修改选区](/docs/inline-edit/) | 在 **设置 → AI → 生成** 中为 **AI 行内编辑** 选择 `dev.lithe.agent-manager` |
| [起草提交信息](/docs/ai-commit/) | 暂存更改后，在 **提交** 工具窗口点 **生成提交信息（Lithe Agent Manager）** |

## 配置生成用的模型

1. 在命令面板运行 **AI 管理（Lithe Agent Manager）**。
2. 打开 **供应商**，添加供应商的地址和密钥。
3. 确认供应商已启用，并为它配置可用的模型。
4. 在可写文件中选中一小段代码，按[行内编辑](/docs/inline-edit/)的步骤生成修改。

看到差异就说明请求已经返回。试用时可以点 **拒绝** 保留原文。生成也可以使用本机 Codex 或 Claude Code 的配置。

## 管理会话和密钥

打开 **设置 → 插件 → 已安装**，选择 **Lithe Agent Manager → 设置**。在这里调整会话提醒、闲置多久后关闭 CLI、CLI 更新检查和供应商密钥的存储位置。更改立即生效。闲置的 CLI 退出后，继续对话时会重新连接。

装好模块和兼容的 Agent 插件后，默认就能读取相应 CLI 的本机会话文件。要让外部 MCP 客户端也能搜索和读取会话，打开 **MCP 会话搜索**，将 **MCP 客户端启动命令** 复制到客户端配置中。此选项默认关闭。原来通过 IDE 连接调用 `lithe_sessions_search` 和 `lithe_sessions_read` 的客户端，也需要改用这条命令。

## 升级或移除模块

从旧版内置 AI 升级时，使用默认安装目录的模块会在首次启动时导入原有的供应商、密钥、模型和会话设置。也请在 **已安装** 里把 Agent 插件更新到兼容版本。

> [!WARNING]
> 卸载会删除模块保存的供应商、密钥和设置。各 CLI 自己的记录仍由 CLI 保管。想暂时停用时，选择 **禁用**。

如果命令面板里找不到上面的两个命令，先在 **已安装** 里启用模块。已卸载时，可以[从随包版本恢复](/docs/plugins-manage/)。

## 相关内容

- [开始使用 Agent](/docs/agent-start/)
- [AI 管理窗口](/docs/ai-window/)
- [安装和管理插件](/docs/plugins-manage/)
