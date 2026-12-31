---
title: Agent 插件
description: Agent 插件如何连接 CLI，以及怎么选择和设置 Agent。
---

[Lithe Agent Manager](/docs/agent-manager/) 提供对话窗口，Agent 插件负责接入具体工具，CLI 负责登录并向模型发出请求。只用行内编辑或生成提交信息时，可以直接配置模型供应商。

## 选择 Agent 插件

| 插件 | 使用的 CLI | 主要能力 |
|---|---|---|
| [Codex](/plugins/io.github.lithe-idea.codex/) | `codex` | 流式回复和思考摘要、审批命令与文件更改、计划和用量与额度、在终端中打开 |
| [Claude Code](/plugins/io.github.lithe-idea.claude-code/) | `claude` | 流式回复、权限提示、计划、文件更改和用量、在终端中打开 |
| [Pi](/plugins/io.github.lithe-idea.pi/) | `pi` | 流式回复和思考、补充运行中的轮次、权限和文字提问、模型与思考等级、供应商配置 |
| [Antigravity](/plugins/io.github.lithe-idea.antigravity/) | `agy` | 流式回复、审批工具调用、计划、模型与模式、在终端中打开或继续会话 |

[Magpie](/plugins/io.github.lithe-idea.magpie/) 也可以接入 AI 管理窗口，用来查看本机 Magpie 网关记录的用量。

## 安装并连接 CLI

1. 在 **设置 → 插件 → 插件市场** 中找到对应插件。检查 **依赖于**，确认 Lithe Agent Manager 已安装并启用。
2. 安装插件和它使用的 CLI。插件详情提供安装入口时，可以从这里安装 CLI。
3. 在[终端](/docs/terminal/)运行对应命令，按工具的提示登录。
4. 打开受信任的本地项目，在 **Agents（Lithe Agent Manager）** 中新建对话。装有多个 Agent 时，从菜单里选一个。

如果 CLI 无法启动，先在终端确认命令能运行。要查看版本，在 **AI 管理（Lithe Agent Manager）** 中打开 **Agent**。使用插件托管的 CLI 时，也可点对话里的 **CLI · _名称_** 检查版本，确认后再更新。

## 设置模型、推理等级和权限模式

1. 在对话输入框下方打开 **会话设置**。
2. 在 **模型** 列表中搜索或选择模型；没有匹配项时显示 **未找到模型**，搜索失败时显示 **无法搜索模型，请重试。**。
3. 在 **推理等级** 中选择该 Agent 提供的档位。
4. 点击盾牌图标查看权限模式并选择。

**模型** 和 **推理等级** 是 Lithe 自己绘制的选项；权限模式等其他设置直接用 Agent 的名字和取值，按钮和名称跟着该 CLI 自己的叫法。不同 Agent 提供的选项不同，插件没有声明时只显示 CLI 报告的模型和推理等级。

## 查看会话记录

启用模块和匹配的插件后，会话历史默认可以读取 CLI 在本机保存的记录。对话窗口的 **历史** 用于继续会话，AI 管理窗口的 **会话** 用于跨文件夹查找和导出。外部客户端的访问由[模块设置里的 MCP 会话搜索](/docs/agent-manager/)控制。

## 相关内容

- [开始使用 Agent](/docs/agent-start/)
- [AI 管理窗口](/docs/ai-window/)
- [安装和管理插件](/docs/plugins-manage/)
