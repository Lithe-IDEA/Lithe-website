---
title: Build a plugin
description: Start from an example plugin, install a plugin locally, troubleshoot it, and prepare a release.
---

A Lithe plugin is a directory. `plugin.json` declares what the plugin provides, and the other files are resources such as language servers, scripts and icons. Lithe starts plugin code as an external process; it does not load that code into its own process, so one package does not need to be rebuilt for every Lithe version.

Plugins can add language services, build systems, debug adapters, version control, project generators, agents and interface features. The workflow below gets a minimal plugin through installation first, then adds a backend and a release.

## Before you start

- Develop the plugin in its own repository. You do not need to clone the main Lithe repository or send plugin code to it.
- Have a project ready where you can exercise the plugin in a real workspace.
- Read [Declarative plugins](/docs/plugins-declarative/) first to see whether your feature can be built from declarations alone. A plugin made only of declarations needs no backend; if you do need one, choose an SDK.

## Start from an example plugin

1. Start from the [LLDB debugging plugin](https://github.com/Lithe-IDEA/lithe-plugin-lldb). It has no backend and provides languages, a debug adapter, settings, a tool definition and an installer for a missing command purely through declarations, so it is a complete plugin you can adapt.
2. Change the ID and name in `plugin.json`, then rewrite its declarations for the tool you are integrating. Use a reverse-domain ID such as `io.github.<your-name>.zig-support`; do not use the `dev.lithe` namespace.
3. Prepare the plugin package during the build. Programs the plugin runs can be bundled with it or be commands already on the user’s machine; for a missing command, declare how to install it, and Lithe installs it once the user confirms.
4. Install the plugin locally with the workflow below and confirm that it starts and provides its feature.
5. Before publishing, create a formal Release in your own repository, add `lithe-plugin-index.json` at the repository root, and run through the real installation path.

In `plugin.json`, set both `schemaVersion` and `pluginAPIVersion` to `0`. List only the capabilities the plugin actually uses in `requires`, and increment `version` yourself. A missing or extra capability is rejected. Use `/` in package paths; do not use `..`, absolute paths or symbolic links.

## Validate plugin.json in your editor

Associate this schema with `plugin.json` in the plugin repository to get field errors while editing:

```text
https://raw.githubusercontent.com/Lithe-IDEA/Lithe-core-rust/main/shared/plugins/contract/v1/plugin-manifest.schema.json
```

Do not add `"$schema"` to `plugin.json`. Lithe rejects unknown manifest fields, so adding it prevents the plugin from installing. Translation files and the plugin index have their own schemas; the development documentation lists all three addresses.

## Choose a backend SDK

Use an official SDK when the plugin needs a build backend, plugin functions or a separate backend process. Prefer Rust or Go for new plugins: both compile the backend into a native executable for each platform, so users do not need an extra Node.js or Java runtime.

| SDK | Runtime |
| --- | --- |
| [Rust](https://github.com/Lithe-IDEA/Lithe-core-rust/tree/main/shared/plugins/sdk/rust) | Rust 1.87 or later |
| [Go](https://github.com/Lithe-IDEA/Lithe-core-rust/tree/main/shared/plugins/sdk/go) | Go 1.27.4 or later |
| [Node.js](https://github.com/Lithe-IDEA/Lithe-core-rust/tree/main/shared/plugins/sdk/node) | Node.js 20.3 or later |
| [Java](https://github.com/Lithe-IDEA/Lithe-core-rust/tree/main/shared/plugins/sdk/java) | Java 8 or later |

Each SDK’s README lists its latest version, how to install it and which backend types it supports.

## Install the plugin locally

1. Open **Settings → Plugins**.
2. Open the gear menu on the Plugins page and choose **Install Plugin from Disk…**.
3. Select a `.zip` package or an unpacked plugin directory.
4. In **Review plugin**, check **Permissions** and **Programs**, then click **Install**.
5. When **Installation complete** appears, open a test project and confirm that the plugin’s feature is available.

Installing from disk takes a snapshot; it does not link to the source directory. After you change plugin files, repeat the steps and select the same directory or a new package.

## Run the real installation path

Once local installation works, verify the path users take from a plugin repository:

1. Add `lithe-plugin-index.json` at the root of the plugin repository, listing the plugin and the download package for each platform.
2. Publish a formal Release and upload each platform’s `.zip` as an asset.
3. Open **Settings → Plugins**, choose **Manage Plugin Repositories…** from the gear menu, and add your repository URL.
4. Return to **Marketplace**, find the plugin and install it. Use **Refresh Plugin Repositories** first if needed.

This path exercises index parsing, download, verification and installation review, so it catches problems with Release asset names or index fields before users see them.

## Troubleshoot

Plugins run in separate processes, so start with the logs:

1. Choose **Logs and Diagnostics…** from the gear menu at the top right of the window, or run **Show Logs** from the command palette.
2. Filter by plugin or channel to find where startup or a request failed.
3. Change the plugin, install it from disk again, and repeat the same action.

See [Logs and diagnostics](/docs/logs/) for the log window. When debugging a backend, use the logs and the behavior after reinstalling to locate the problem.

## Before you publish

- Confirm the `plugin.json` ID is outside the `dev.lithe` namespace.
- Confirm every platform package uses the same `version`, `pluginAPIVersion` and `requires`.
- Confirm Release asset names end with the platform, such as `-darwin-arm64.zip`, `-windows-x64.zip` or `-linux-x64.zip`.
- Confirm the installed package is read-only and the plugin does not write caches or state into its package directory.

The full contract, guides, reference and SDKs live in the [plugin development documentation](https://github.com/Lithe-IDEA/Lithe-core-rust/tree/main/shared/plugins). That documentation is authoritative for interface details; this page covers only the introductory workflow.

## Related

- [Declarative plugins](/docs/plugins-declarative/)
- [Install and manage plugins](/docs/plugins-manage/)
- [Publish to the Marketplace](/docs/plugins-publish/)
- [Logs and diagnostics](/docs/logs/)
- [Plugin safety and trust](/docs/plugins-trust/)
