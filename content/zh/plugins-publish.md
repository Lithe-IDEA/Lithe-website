---
title: 发布到插件市场
description: 打包插件、发布 Release，并让 Lithe 用户能在插件市场安装和更新。
---

插件在自己的仓库里开发和发布，插件市场只保存索引、版本信息和每个安装包的 SHA-256。用户安装时，Lithe 按索引下载你发布的 Release 资产，不会把插件代码复制到市场仓库。

## 开始之前

确认插件包满足这些条件：

- `plugin.json` 的 `id` 使用自己的反向域名，不能使用 `dev.lithe` 或 `dev.lithe.*`。
- `vendor.signatureRequirement` 是 `"none"`。
- `schemaVersion` 和 `pluginAPIVersion` 都是 `0`。
- `requires` 准确列出实际使用的能力，不能为空，也不能多列或漏列。
- `version` 是 `MAJOR.MINOR.PATCH`，每次发布都递增。
- 每个平台一个 `.zip`，包内只能有一个 `plugin.json`，它的 `id` 等于插件 ID。

## 发布第一个版本

1. 在 `plugin.json` 中写好版本号，构建每个平台的包。同一版本的所有平台包必须使用相同的 `version`、`pluginAPIVersion` 和 `requires`。
2. 给资产名加上平台后缀，例如 `-darwin-arm64.zip`、`-windows-x64.zip`、`-linux-x64.zip`。同一个包同时服务某系统的 arm64 和 x64 时，可以用 `-darwin.zip`、`-windows.zip` 或 `-linux.zip`。
3. 在插件仓库发布一个正式 Release，不要用 draft 或 pre-release，把各平台的 `.zip` 上传为资产。
4. Release 标签写成 `<前缀>MAJOR.MINOR.PATCH`，结尾版本与包内 `version` 相同。前缀可以为空，也可以用 `v`，但不能以数字或 `.` 结尾；同一个插件的所有版本使用同一个前缀。

索引只接受 `https://github.com/<仓库>/releases/download/<tag>/<资产>.zip` 形式的下载地址，不能指向其他仓库、源码压缩包或其他网站。

## 选择收录方式

要先让用户试用，在公开仓库的 GitHub 主题里加入 `lithe-idea`。仓库需有简介和可识别的许可证，未归档且非 Fork。插件 ID 使用 `io.github.<小写仓库所有者>.<名称>`。发布正式版后，机器人每小时收集符合条件的包，用户会在市场看到 **未审核** 标记，后续版本由用户手动更新。

要进入主索引、参与项目推荐并支持自动更新，按下方流程提交。通过后，插件会从未审核列表移至主索引。完整条件见 [Store 发布指南](https://github.com/Lithe-IDEA/Lithe-store/blob/main/docs/publishing.md)。

## 收录进主索引

Lithe-IDEA 组织下名为 `lithe-plugin-*` 的公开仓库，发布正式 Release 后会自动首次收录。自动追踪发现仓库还没有条目，并且已经有带插件包的正式 Release 时，会生成收录 PR；Store Bot 可用时自动合入，否则由维护者合并。

其他仓库按下面的步骤提交收录：

1. Fork [Lithe Store](https://github.com/Lithe-IDEA/Lithe-store)。
2. 在 `lithe-plugin-index.json` 的 `plugins` 中按 `id` 字母序插入条目，填写版本、`requires`、各平台下载地址和 SHA-256。
3. 运行本地校验：

   ```sh
   node scripts/validate-index.mjs --write-format
   node scripts/validate-index.mjs --verify-archives
   ```

4. 提交 PR，按模板填写。CI 会下载新增或变化的包，核对 SHA-256、包内 `plugin.json` 的 ID、版本、能力和签名声明。
5. 如果不想自己提 PR，也可以开一个“插件收录申请” Issue，请维护者代为提交。

一个 PR 只改一个插件。已经发布的版本不要修改 `downloadURL` 或 `sha256`，也不要删除历史版本。

## 一个仓库发布多个插件

一个仓库可以发布多个插件，每个插件使用自己的标签前缀。例如同一个仓库里的 `codex-v0.0.1` 和 `claude-code-v0.0.1`。

- 每个插件的前缀不能重复，否则索引校验失败。
- 如果仓库属于 Lithe-IDEA 组织且名为 `lithe-plugin-*`，第一个插件按自动规则收录；其他仓库的第一个插件也要按“其他仓库”的步骤提交首次收录 PR。第二个及以后的插件同样需要首次收录 PR。
- 收录后，自动追踪只认领带该插件前缀的 Release，其他插件的 Release 会被忽略。

## 添加图标和本地化描述

图标填在索引条目的 `icon` 字段，指向插件仓库里固定到某个提交的 raw SVG 或 PNG 文件。没有填写时，README 的插件总览使用默认图标。

`localizedDescriptions` 可以按语言提供描述；没有对应翻译时显示默认描述。`homepage`、`tags` 和 `license` 也来自索引条目。

## 发布新版本

插件收录后，新版本不需要重复提交收录 PR：

1. 在 `plugin.json` 中递增 `version`，重新打包并发布新的正式 Release。
2. 自动追踪每 6 小时扫描一次已收录插件，把新版本写进索引并开 PR。
3. Lithe-IDEA 组织的插件 PR 由 Store Bot 尝试合并；其他插件的 PR 由维护者审查后合并。
4. 合并后，用户刷新插件市场就能看到更新。

自动追踪只处理正式 Release，继续跳过 draft 和 pre-release。预发布版本需要手工提交索引条目，并接受同样的校验。

> [!WARNING]
> Release 发布后不要替换或删除资产。索引固定了 SHA-256，替换后用户会安装失败。需要修复时发布一个新的补丁版本。

## 相关内容

- [开发插件](/docs/plugins-dev/)
- [安装和管理插件](/docs/plugins-manage/)
- [插件的安全与信任](/docs/plugins-trust/)
