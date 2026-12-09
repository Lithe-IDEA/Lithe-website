---
title: HTML and Markdown preview
description: Preview HTML, SVG, and Markdown in the editor, or open them in the system browser.
---

Lithe previews HTML, SVG, and Markdown in editor tabs. HTML uses an embedded web view, while SVG and Markdown show a preview inside the editor; Markdown can show source and rendered output side by side. The preview follows your edits without a manual refresh.

## Preview an HTML file

1. Open an `.html`, `.htm`, or `.xhtml` file from the project tree.
2. The file opens with source and preview side by side by default.
3. Use **Editor**, **Editor and Preview**, or **Preview** at the end of the tab strip to change the layout.

The preview toolbar provides **Back**, **Forward**, and **Reload**. The page loads relative styles, scripts, images, and module scripts with the workspace as its root. Hidden files and secret files are never loaded.

After an edit, the page reloads in about 150 milliseconds and returns to its previous scroll position. The embedded preview does not provide an address bar, developer tools, printing, or page zoom. Use the system browser for those.

An HTML file larger than 8 MiB cannot be shown in the embedded preview and reports **This HTML file is too large to preview.** When the page cannot open, Lithe shows **This HTML file can't be previewed.** and the source remains editable.

## Open in the system browser

1. Open the HTML file.
2. Click **Open in Browser** in the preview toolbar.

Lithe saves the file first, then hands the file on disk to the system default browser. This still uses a browser when `.html` files are associated with a text editor.

## Preview SVG

An `.svg` file opens with source on the left and the image on the right. The same **Editor**, **Editor and Preview**, and **Preview** buttons switch the layout. The image updates about 150 milliseconds after an edit; files larger than 4 MiB are not drawn.

## Preview Markdown

1. Open an `.md` file.
2. The file opens with source and rendered page side by side by default.
3. Use **Editor**, **Editor and Preview**, or **Preview** to switch.

The web page shows everything a Markdown file holds, including raw HTML, inline SVG, math, and diagrams. Files larger than 1 MiB are rendered a window at a time, and the preview follows when you scroll to the middle or end of the file.

To use the lighter native renderer:

1. Open **Settings → Appearance & Behavior → General**.
2. On the **Markdown Preview** card, turn on **Render Markdown natively**.

Native rendering shows Markdown only and does not draw HTML in the file. Changes apply to open files at once.

## Understand the security limits

The embedded preview runs in a restricted web host and loads resources only under the workspace rules. Pages cannot read hidden files or key files.

> [!NOTE]
> The embedded preview does not provide camera or microphone access. The related message is **Lithe can’t give pages access to the camera or microphone in this version.**

> [!NOTE]
> macOS uses WKWebView and Windows uses WebView2. On Linux without a web engine, Markdown uses the native renderer. On Windows, absolute paths that begin with `/` do not resolve yet.

## Related

- [Editor](/docs/editor/)
- [Large files](/docs/large-files/)
- [Project tree](/docs/project-tree/)
