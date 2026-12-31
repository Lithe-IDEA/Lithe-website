---
title: Plugin API
description: Everything a plugin can ask Lithe to do, grouped as API-01 to API-45. Open an API to see its host methods and notifications.
---

A plugin backend is an external process that Lithe starts. It sends requests to Lithe through **host methods** (read a file, open a panel, start a debug session), and Lithe sends it **host notifications** (a file changed, a debug session stopped). These capabilities are numbered API-01 to API-45 and grouped into six areas below.

Open an API to see what it does today, what is still missing, and every method that belongs to it: its purpose, the permission it needs, and the protocol version that introduced it.

> [!NOTE]
> - Method names omit the shared `lithe/host/` prefix. For example, `workspace/readFile` is `lithe/host/workspace/readFile` in full.
> - A method in this list is not guaranteed to exist in the Lithe that is running. Call `lithe/host/getCapabilities` first and check the `services` it returns.
> - APIs marked "Not started" have no method names yet. Don't call guessed names.

The [plugin contract](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/contract/v1/README.md) defines every parameter, result, and error code. If this is your first plugin, start with [Build a plugin](/docs/plugins-dev/).

For API-13 and API-19, see [Native View and process views](/docs/plugins-native-view/) for window and settings examples. The catalog below comes from the Core revision in the current stable desktop release.

## Statuses

@@LITHE_BLOCK_plugin-api-statuses@@

## All APIs

@@LITHE_BLOCK_plugin-api@@

## Limits

Plugin requests and contributions have limits on count, size, and time. Whether going over a limit is rejected or truncated depends on the method; the plugin contract describes each one.

@@LITHE_BLOCK_plugin-api-limits@@
