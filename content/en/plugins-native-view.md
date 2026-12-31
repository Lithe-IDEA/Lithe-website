---
title: Native View and process views
description: Choose how to draw a plugin window, package a native library, and verify loading and consent.
---

A plugin can combine several UI types. [Lithe Agent Manager](/docs/agent-manager/) draws its own conversations and AI management window, for example, and uses Lithe controls for its settings. Choose one body for each tool window.

## Choose how to draw the view

| What you need | Manifest field | How it works |
|---|---|---|
| Fixed text | `text` | Lithe displays the text directly. |
| A form, buttons, a tree, or a table | `view` | A backend function describes the controls and Lithe renders them. |
| A web page packaged with the plugin | `web` | A WebView displays it inside a tool window. |
| Custom native controls, as in [GitHub](/docs/github/) and [Lithe Dependencies](/docs/dependencies/) | `nativeView` | Lithe loads a native library from the package. |
| A chat panel or standalone window drawn by your backend | `processView` | The backend handles input and sends the rendered frames to Lithe. |

In **Settings → Plugins → Installed**, filter by **UI type** to see **Native UI**, **Own process UI**, **Declarative UI**, or **WebView**. A Native View still counts as **Native UI** when its library runs in a **Separate process**. A `processView` runs in the plugin’s own backend.

## Add a Native View

Start with the [native tool window manifest](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/contract/v1/fixtures/ui/native-panel.plugin.json). Replace its IDs and digest with your own. For community distribution, use the [Marketplace manifest requirements](/docs/plugins-publish/) for the vendor and signature policy.

1. Give the window an ID, title, and placement in `ui.toolWindows`. Add `onView:<window-id>` to `activationEvents`.
2. Declare `ui: 0` and `nativeUI: 0` in `requires` and request `ui.contribute` in `permissions`. A backend is optional. Add one and request `backend.launch` if the view calls backend functions.
3. Implement the `viva_plugin_open` entry point and build the library for your platform. The [GitHub module’s panel](https://github.com/1lck/Lithe-IDEA/blob/main/module/github/frontend/panel.zig) shows how to connect to a backend with `lithe_native_bind_v2`.
4. Set `nativeView.library` to its package-relative path and `nativeView.sha256` to the SHA-256 of the final library bytes. A macOS package might use `lib/panel.dylib`. Use `.so` on Linux and `.dll` on Windows.
5. If a tool window or settings region imports additional packaged libraries, list each path and digest in `nativeView.dependencies`. Omit the field when there are none.
6. [Install the package from disk](/docs/plugins-dev/) on the target platform. Review the programs and permissions, open the tool window, and approve native code when prompted. Change the theme, resize the window, and check text and input.

For a native settings panel, use `settingRegions` and declare `settings: 0` as in the [native settings example](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/contract/v1/fixtures/ui/native-settings.plugin.json). To [build a terminal plugin](/docs/terminal/), use `ui.terminalProviders` and omit `dependencies`. See [native library views](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/contract/v1/README.md#native-library-views) and [terminal providers](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/contract/v1/README.md#native-terminal-providers).

## Draw a process view in your backend

1. Start with the [process view example](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/contract/v1/fixtures/ui/process-view.plugin.json). Declare a `processView` on a tool window or a standalone window in `ui.windows`.
2. Point `function` to your backend’s private opening function and set `protocol` to the picture protocol version it implements. Include the backend, UI permissions, and activation events shown in the example.
3. In the opening function, connect to the local address supplied in `endpoint`. Each open view has its own connection for theme, size, and input events.
4. Open the example’s standalone window from the command palette, then open the tool window. Close one and type in the other to check that their state is independent.

Use `editor/openView` to open a tool window in an editor tab. A process view can pass a different `key` for each conversation to keep several tabs open. For a file type, declare a [custom editor](https://github.com/Lithe-IDEA/Lithe-core-rust/blob/main/shared/plugins/contract/v1/README.md#custom-editors) in `ui.customEditors`. After installation, choose it from **Open With** on the file tab.

## Troubleshoot a view that won’t open

- If installation rejects `nativeUI`, check whether the desktop version supports it. A process view with an incompatible picture protocol displays a message in the window asking for another version of Lithe.
- If a rebuilt library fails to load, check its path, architecture, and digest, then repackage and reinstall it. Filter [Logs and diagnostics](/docs/logs/) by plugin ID and look for `nativeView/open` or `terminalProvider/open`.
- After changing the run mode, close and reopen the view. A separate process isolates crashes. Native code still runs with Lithe’s privileges. See [Plugin safety and trust](/docs/plugins-trust/) for consent and revocation.

## Related

- [Build a plugin](/docs/plugins-dev/)
- [Declarative plugins](/docs/plugins-declarative/)
- [Plugin API](/docs/plugin-api/)
- [Terminal and Motty](/docs/terminal/)
