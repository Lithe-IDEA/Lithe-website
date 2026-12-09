---
title: macOS says it can’t verify the developer
description: What to do when macOS blocks a manually downloaded Lithe the first time you open it.
---

Packages you download by hand, and AutoBuild builds that aren’t notarized by Apple, may be blocked the first time you open them: macOS says the app can’t be opened or the developer can’t be verified. Homebrew installs usually don’t run into this.

First make sure the package came from [GitHub Releases](https://github.com/1lck/Lithe-IDEA/releases). Then use any one of these:

1. In Applications, Control-click `Lithe Desktop.app`, choose **Open**, then click **Open** again in the dialog.
2. Open **System Settings → Privacy & Security**, click **Open Anyway** next to the warning, and launch Lithe again.
3. Remove the quarantine attribute in Terminal (only for downloads you trust):

```sh
xattr -dr com.apple.quarantine "/Applications/Lithe Desktop.app"
```

If you installed an older version, the app may be named `Lithe.app`; use that name instead.
