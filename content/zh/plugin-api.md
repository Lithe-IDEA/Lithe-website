---
title: 插件 API
description: 按用途查找插件 API，查看方法、通知和所需权限。
---

插件后端是 Lithe 启动的外部进程，它通过**宿主方法**向 Lithe 发请求（比如读文件、打开面板、启动调试），Lithe 也会给它发**宿主通知**（比如文件变化、调试状态）。这些能力统一编号为 API-01 到 API-45，下面按用途分成六组。

点开一个 API，可以看到它现在能做什么、还缺什么，以及属于它的每个方法：用途、需要的权限和首次出现的协议版本。

> [!NOTE]
> - 方法名省略了统一的前缀 `lithe/host/`。比如 `workspace/readFile` 的完整名字是 `lithe/host/workspace/readFile`。
> - 列表里有某个方法，不代表正在运行的 Lithe 一定提供。插件调用前先用 `lithe/host/getCapabilities` 查看返回的 `services`。
> - 状态为“未做”的 API 还没有方法名，不要按猜测的名字调用。

参数、返回值和错误码的完整定义在[插件契约](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/contract/v1/README.md)里。第一次写插件，先看[开发插件](/docs/plugins-dev/)。

API-13 和 API-19 的窗口与设置示例见 [Native View 与进程视图](/docs/plugins-native-view/)。下表来自当前桌面稳定版使用的 Core 修订。

## 状态

@@LITHE_BLOCK_plugin-api-statuses@@

## 全部 API

@@LITHE_BLOCK_plugin-api@@

## 上限

插件的请求和贡献在数量、大小和时间上都有上限。具体超出时是拒绝还是截断，见每个方法在插件契约里的说明。

@@LITHE_BLOCK_plugin-api-limits@@
